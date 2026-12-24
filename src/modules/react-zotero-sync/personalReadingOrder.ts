import { useAtomValue } from "jotai";
import {
  getPersonalReadingDoneKeys,
  getPersonalReadingOrderDescription,
  getPersonalReadingOrderGeneration,
  getPersonalReadingOrderKeys,
  hasPersonalReadingOrder,
  isAssignmentReadingDone,
  isItemReadingDone,
  subscribePersonalReadingOrderChanges,
} from "../personalReadingOrder";
import { isClassDone } from "../classDone";
import {
  getCollectionDocument,
  subscribeToSyllabusDocumentChanges,
} from "../syllabusNote";
import { findClassIdByNumber } from "../../utils/schemas";
import { getCachedCollectionById } from "@janbaykara/zotero-cache";
import {
  atomFamilyFromExternal,
  atomFromExternal,
  subscribeNotifier,
} from "@janbaykara/zotero-jotai-state";

const personalReadingOrderGenerationAtom = atomFromExternal({
  getSnapshot: () => getPersonalReadingOrderGeneration(),
  subscribe: subscribePersonalReadingOrderChanges,
  initial: 0,
});

export function usePersonalReadingOrderGeneration(): number {
  return useAtomValue(personalReadingOrderGenerationAtom) ?? 0;
}

function sameKeys(a: string[], b: string[]): boolean {
  return a.length === b.length && a.every((key, i) => key === b[i]);
}

/**
 * Personal Reading Order changes plus collection membership: order and done
 * keys are pruned to the items currently in the collection.
 */
function subscribePersonalReadingOrderKeySources(
  onStoreChange: () => void,
): () => void {
  const unsubPro = subscribePersonalReadingOrderChanges(onStoreChange);
  const unsubMembers = subscribeNotifier(["item", "collection-item"], () =>
    onStoreChange(),
  );
  return () => {
    unsubPro();
    unsubMembers();
  };
}

function readOrderKeys(collectionId: number): string[] {
  if (!collectionId) {
    return [];
  }
  const collection =
    getCachedCollectionById(collectionId) ||
    Zotero.Collections.get(collectionId) ||
    null;
  return collection ? getPersonalReadingOrderKeys(collection) : [];
}

const personalReadingOrderKeysAtomFamily = atomFamilyFromExternal(
  (collectionId: number) => ({
    getSnapshot: () => readOrderKeys(collectionId),
    subscribe: subscribePersonalReadingOrderKeySources,
    equal: sameKeys,
    initial: [],
  }),
);

const personalReadingDoneKeysAtomFamily = atomFamilyFromExternal(
  (collectionId: number) => ({
    getSnapshot: () =>
      collectionId ? getPersonalReadingDoneKeys(collectionId) : [],
    subscribe: subscribePersonalReadingOrderKeySources,
    equal: sameKeys,
    initial: [],
  }),
);

/** Reactive ordered keys for a collection (empty when unset). */
export function usePersonalReadingOrderKeys(
  collectionId: number | null | undefined,
): string[] {
  return useAtomValue(personalReadingOrderKeysAtomFamily(collectionId || 0));
}

/** Reactive done item keys for a collection (empty when unset). */
export function usePersonalReadingDoneKeys(
  collectionId: number | null | undefined,
): string[] {
  return useAtomValue(personalReadingDoneKeysAtomFamily(collectionId || 0));
}

type ReadingDoneKey = {
  collectionId: number;
  itemKey: string;
  assignmentId?: string | null;
};

function readingDoneKeyString(key: ReadingDoneKey): string {
  return `${key.collectionId}:${key.itemKey}:${key.assignmentId ?? ""}`;
}

const readingDoneAtomFamily = atomFamilyFromExternal(
  (key: ReadingDoneKey) => ({
    getSnapshot: () =>
      key.assignmentId
        ? isAssignmentReadingDone(
            key.collectionId,
            key.itemKey,
            key.assignmentId,
          )
        : isItemReadingDone(key.collectionId, key.itemKey),
    subscribe: subscribePersonalReadingOrderChanges,
    initial: false,
  }),
  (a, b) => readingDoneKeyString(a) === readingDoneKeyString(b),
);

/** Reactive item-level done tick in a collection's Personal Reading Order. */
export function useItemReadingDone(
  collectionId: number | null | undefined,
  itemKey: string,
): boolean {
  return useAtomValue(
    readingDoneAtomFamily({ collectionId: collectionId || 0, itemKey }),
  );
}

/** Reactive syllabus assignment done (item-level tick or this assignment). */
export function useAssignmentReadingDone(
  collectionId: number | null | undefined,
  itemKey: string,
  assignmentId: string | null | undefined,
): boolean {
  return useAtomValue(
    readingDoneAtomFamily({
      collectionId: collectionId || 0,
      itemKey,
      assignmentId: assignmentId ?? null,
    }),
  );
}

export function useHasPersonalReadingOrder(
  collectionId: number | null | undefined,
): boolean {
  const keys = usePersonalReadingOrderKeys(collectionId);
  return keys.length > 0;
}

/** Reactive gallery / reading-list description for a collection. */
export function usePersonalReadingOrderDescription(
  collectionId: number | null | undefined,
): string {
  const generation = usePersonalReadingOrderGeneration();
  if (!collectionId) {
    return "";
  }
  void generation;
  return getPersonalReadingOrderDescription(collectionId);
}

export type ClassReadingDoneKey = {
  collectionId: number;
  classNumber: number;
};

function classReadingDoneKeyString(key: ClassReadingDoneKey): string {
  return `${key.collectionId}:${key.classNumber}`;
}

/** Class done (explicit tick, legacy status, or every reading ticked). */
function readClassReadingDone(key: ClassReadingDoneKey): boolean {
  const document = getCollectionDocument(key.collectionId);
  const classId = findClassIdByNumber(
    document.classes,
    key.classNumber,
    document.classOrder,
  );
  return isClassDone(key.collectionId, classId, document);
}

function subscribeClassReadingDoneSources(
  onStoreChange: () => void,
): () => void {
  const unsubPro = subscribePersonalReadingOrderChanges(onStoreChange);
  const unsubDoc = subscribeToSyllabusDocumentChanges(onStoreChange);
  return () => {
    unsubPro();
    unsubDoc();
  };
}

const classReadingDoneAtomFamily = atomFamilyFromExternal(
  (key: ClassReadingDoneKey) => ({
    getSnapshot: () => readClassReadingDone(key),
    subscribe: subscribeClassReadingDoneSources,
    initial: false,
  }),
  (a, b) => classReadingDoneKeyString(a) === classReadingDoneKeyString(b),
);

const CLASS_READING_DONE_SENTINEL: ClassReadingDoneKey = {
  collectionId: -1,
  classNumber: -1,
};

/**
 * Reactive class-level done: explicit tick (Personal Reading Order
 * `classDone`) or every reading in the class ticked.
 * Prefer this over `usePersonalReadingOrderGeneration` + `getClassStatus`.
 */
export function useClassReadingDone(
  collectionId: number | null | undefined,
  classNumber: number | null | undefined,
): boolean {
  const key =
    collectionId != null && classNumber != null
      ? { collectionId, classNumber }
      : CLASS_READING_DONE_SENTINEL;
  const done = useAtomValue(classReadingDoneAtomFamily(key)) ?? false;
  if (collectionId == null || classNumber == null) {
    return false;
  }
  return done;
}

export {
  hasPersonalReadingOrder,
  getPersonalReadingOrderKeys,
  getPersonalReadingOrderDescription,
};
