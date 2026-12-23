import { useMemo } from "preact/hooks";
import { atom, getDefaultStore, useAtomValue } from "jotai";
import {
  atomFamilyFromExternal,
  atomFromExternal,
  subscribeNotifier,
} from "@janbaykara/zotero-jotai-state";
import { isObjectLifecycleEvent } from "@janbaykara/zotero-cache";
import {
  getCollectionByKey,
  getOrderedCollectionItems,
} from "../curriculum/curriculumData";
import { subscribePersonalReadingOrderChanges } from "../personalReadingOrder";
import {
  collectionHasSyllabusNote,
  subscribeToSyllabusDocumentChanges,
} from "../syllabusNote";
import {
  getCurriculumGeneration,
  getCurriculumRecord,
  listCurricula,
  subscribeCurriculumChanges,
  type CurriculumRecord,
} from "../curriculum/curriculumNote";

const curriculumGenerationAtom = atomFromExternal({
  getSnapshot: () => getCurriculumGeneration(),
  subscribe: subscribeCurriculumChanges,
  initial: 0,
});

const curriculaForLibraryAtom = atomFamilyFromExternal((libraryID: number) => ({
  getSnapshot: () => listCurricula(libraryID),
  subscribe: subscribeCurriculumChanges,
}));

const curriculumRecordAtom = atomFamilyFromExternal((key: string) => ({
  getSnapshot: () => {
    const sep = key.indexOf(":");
    if (sep <= 0) {
      return null;
    }
    const libraryID = Number(key.slice(0, sep));
    const noteKey = key.slice(sep + 1);
    return noteKey ? getCurriculumRecord(libraryID, noteKey) : null;
  },
  subscribe: subscribeCurriculumChanges,
}));

export function useCurriculumGeneration(): number {
  return useAtomValue(curriculumGenerationAtom) ?? 0;
}

export function useCurriculaForLibrary(libraryID: number): CurriculumRecord[] {
  return useAtomValue(curriculaForLibraryAtom(libraryID)) ?? [];
}

/** Collection membership, syllabus notes, and Personal Reading Order. */
function subscribeCurriculumCollectionSources(
  onStoreChange: () => void,
): () => void {
  const unsubNotifier = subscribeNotifier(
    ["item", "collection-item", "collection"],
    (event, type) => {
      if (type === "item" && !isObjectLifecycleEvent(event)) {
        return;
      }
      onStoreChange();
    },
  );
  const unsubDocuments = subscribeToSyllabusDocumentChanges(onStoreChange);
  const unsubPro = subscribePersonalReadingOrderChanges(onStoreChange);
  return () => {
    unsubNotifier();
    unsubDocuments();
    unsubPro();
  };
}

const orderedCollectionItemIdsAtom = atomFamilyFromExternal(
  (collectionId: number) => ({
    getSnapshot: () => {
      const collection = collectionId
        ? Zotero.Collections.get(collectionId) || null
        : null;
      return collection && !collection.deleted
        ? getOrderedCollectionItems(collection)
            .map((item) => item.id)
            .join(",")
        : "";
    },
    subscribe: subscribeCurriculumCollectionSources,
    initial: "",
  }),
);

/** Live items of a curriculum collection node, in Personal Reading Order. */
export function useOrderedCollectionItems(
  collectionId: number | null | undefined,
): Zotero.Item[] {
  const ids = useAtomValue(orderedCollectionItemIdsAtom(collectionId ?? 0));
  return useMemo(
    () =>
      ids
        ? ids
            .split(",")
            .map((id) => Zotero.Items.get(Number(id)))
            .filter((item): item is Zotero.Item => Boolean(item))
        : [],
    [ids],
  );
}

export type CurriculumCollectionFacts = ReadonlyMap<
  string,
  { itemCount: number; isSyllabus: boolean }
>;

/** `libraryID|key,key,…` — the collections a curriculum layout references. */
const curriculumCollectionFactsAtom = atomFamilyFromExternal(
  (familyKey: string) => ({
    getSnapshot: () => {
      const sep = familyKey.indexOf("|");
      const libraryID = Number(familyKey.slice(0, sep));
      const keys = familyKey
        .slice(sep + 1)
        .split(",")
        .filter(Boolean);
      const facts: Array<[string, number, boolean]> = [];
      for (const key of keys) {
        const collection = getCollectionByKey(libraryID, key);
        if (collection) {
          facts.push([
            key,
            getOrderedCollectionItems(collection).length,
            collectionHasSyllabusNote(collection.id),
          ]);
        }
      }
      return JSON.stringify(facts);
    },
    subscribe: subscribeCurriculumCollectionSources,
    initial: "[]",
  }),
);

/**
 * Item counts and syllabus flags for the given collection keys, for sizing
 * curriculum nodes. Missing collections are absent from the map.
 */
export function useCurriculumCollectionFacts(
  libraryID: number,
  collectionKeys: readonly string[],
): CurriculumCollectionFacts {
  const familyKey = `${libraryID}|${[...new Set(collectionKeys)].sort().join(",")}`;
  const json = useAtomValue(curriculumCollectionFactsAtom(familyKey));
  return useMemo(() => {
    const map = new Map<string, { itemCount: number; isSyllabus: boolean }>();
    for (const [key, itemCount, isSyllabus] of JSON.parse(json) as Array<
      [string, number, boolean]
    >) {
      map.set(key, { itemCount, isSyllabus });
    }
    return map;
  }, [json]);
}

export function useCurriculumRecord(
  libraryID: number,
  noteKey: string | null | undefined,
): CurriculumRecord | null {
  const key = noteKey ? `${libraryID}:${noteKey}` : "";
  const record = useAtomValue(curriculumRecordAtom(key));
  return key ? record : null;
}

const requestedCurriculumByLibraryAtom = atom<
  Record<number, { noteKey: string; seq: number }>
>({});

/**
 * Request that an open Curriculum tab for `libraryID` switch to `noteKey`.
 * Uses a monotonic sequence number so clicking the same curriculum again
 * still re-focuses it.
 */
export function requestOpenCurriculum(
  libraryID: number,
  noteKey: string,
): void {
  const store = getDefaultStore();
  const prev = store.get(requestedCurriculumByLibraryAtom);
  const nextSeq = (prev[libraryID]?.seq ?? 0) + 1;
  store.set(requestedCurriculumByLibraryAtom, {
    ...prev,
    [libraryID]: { noteKey, seq: nextSeq },
  });
}

export function useRequestedCurriculum(
  libraryID: number,
): { noteKey: string; seq: number } | null {
  const map = useAtomValue(requestedCurriculumByLibraryAtom);
  return map[libraryID] ?? null;
}
