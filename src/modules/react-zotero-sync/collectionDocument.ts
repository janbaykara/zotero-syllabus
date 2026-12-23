import { useAtomValue } from "jotai";
import { GetByLibraryAndKeyArgs, SyllabusManager } from "../syllabus";
import {
  collectionHasSyllabusNote,
  getCollectionDocument,
  getCollectionDocumentSnapshot,
  getDocumentGeneration,
  getSyllabusNoteId,
  subscribeToSyllabusDocumentChanges,
} from "../syllabusNote";
import { getCachedItem } from "@janbaykara/zotero-cache";
import type { CollectionSyllabusDocument } from "../../utils/schemas";
import {
  atomFamilyFromExternal,
  atomFromExternal,
} from "@janbaykara/zotero-jotai-state";

export const documentGenerationAtom = atomFromExternal({
  getSnapshot: () => getDocumentGeneration(),
  subscribe: (onStoreChange) => {
    const unsubscribeDocuments =
      subscribeToSyllabusDocumentChanges(onStoreChange);
    const observer = {
      notify(_event: string, type: string) {
        if (type === "item" || type === "collection-item") {
          onStoreChange();
        }
      },
    };
    const notifierId = Zotero.Notifier.registerObserver(observer, [
      "item",
      "collection-item",
    ]);
    return () => {
      unsubscribeDocuments();
      Zotero.Notifier.unregisterObserver(notifierId);
    };
  },
});

export function useSyllabusDocumentGeneration() {
  return useAtomValue(documentGenerationAtom);
}

function collectionDocumentKey(
  collectionId: number | GetByLibraryAndKeyArgs,
): string {
  if (typeof collectionId === "number") {
    return String(collectionId);
  }
  return `${collectionId[0]}:${collectionId[1]}`;
}

function subscribeCollectionDocument(
  collectionId: number | GetByLibraryAndKeyArgs,
) {
  return (onStoreChange: () => void) => {
    const observer = {
      notify(
        event: string,
        type: string,
        ids: (number | string)[],
        _extraData: unknown,
      ) {
        const noteId = getSyllabusNoteId(collectionId);
        if (type === "item") {
          if (noteId !== null && ids.includes(noteId)) {
            onStoreChange();
            return;
          }
          if (event === "add" || event === "modify") {
            for (const id of ids) {
              if (typeof id !== "number") continue;
              const item = getCachedItem(id);
              if (item?.isNote()) {
                onStoreChange();
                return;
              }
            }
          }
        }
        if (type === "collection-item") {
          onStoreChange();
          return;
        }
        if (
          type === "collection" &&
          (event === "modify" || event === "refresh")
        ) {
          const collection =
            SyllabusManager.getCollectionFromIdentifier(collectionId);
          if (collection && ids.includes(collection.id)) {
            onStoreChange();
          }
        }
      },
    };

    const notifierId = Zotero.Notifier.registerObserver(observer, [
      "item",
      "collection-item",
      "collection",
    ]);
    const unsubscribeDocuments =
      subscribeToSyllabusDocumentChanges(onStoreChange);

    return () => {
      unsubscribeDocuments();
      Zotero.Notifier.unregisterObserver(notifierId);
    };
  };
}

const sameCollection = (
  a: number | GetByLibraryAndKeyArgs,
  b: number | GetByLibraryAndKeyArgs,
) => collectionDocumentKey(a) === collectionDocumentKey(b);

export const collectionDocumentSnapshotAtomFamily = atomFamilyFromExternal(
  (collectionId: number | GetByLibraryAndKeyArgs) => ({
    getSnapshot: () =>
      `${getDocumentGeneration()}:${getCollectionDocumentSnapshot(collectionId)}`,
    subscribe: subscribeCollectionDocument(collectionId),
  }),
  sameCollection,
);

export function useZoteroCollectionDocument(
  collectionId: number | GetByLibraryAndKeyArgs,
) {
  return useAtomValue(collectionDocumentSnapshotAtomFamily(collectionId));
}

type CollectionSyllabusDocumentEntry = {
  snapshot: string;
  document: CollectionSyllabusDocument;
};

/**
 * The parsed syllabus document for a collection. Re-renders only when the
 * document content changes (optimistic patches, note writes, sync-in edits).
 */
export const collectionSyllabusDocumentAtomFamily = atomFamilyFromExternal(
  (collectionId: number | GetByLibraryAndKeyArgs) => ({
    getSnapshot: (): CollectionSyllabusDocumentEntry => ({
      snapshot: getCollectionDocumentSnapshot(collectionId),
      document: getCollectionDocument(collectionId),
    }),
    subscribe: subscribeCollectionDocument(collectionId),
    equal: (a, b) => a.snapshot === b.snapshot,
  }),
  sameCollection,
);

export function useCollectionSyllabusDocument(
  collectionId: number | GetByLibraryAndKeyArgs,
): CollectionSyllabusDocument {
  return useAtomValue(collectionSyllabusDocumentAtomFamily(collectionId))
    .document;
}

/** Whether the collection has a syllabus note (i.e. is a syllabus). */
export const collectionHasSyllabusAtomFamily = atomFamilyFromExternal(
  (collectionId: number | GetByLibraryAndKeyArgs) => ({
    getSnapshot: () => collectionHasSyllabusNote(collectionId),
    subscribe: subscribeCollectionDocument(collectionId),
    initial: false,
  }),
  sameCollection,
);

export function useCollectionHasSyllabus(
  collectionId: number | GetByLibraryAndKeyArgs | null | undefined,
): boolean {
  const value = useAtomValue(
    collectionHasSyllabusAtomFamily(collectionId ?? 0),
  );
  return collectionId ? value : false;
}
