/**
 * Publish UI state per target (collection or curriculum map), held in the
 * default Jotai store so an in-flight publish keeps reporting to its own
 * target while the user navigates elsewhere or the page remounts.
 */

import { atom, getDefaultStore, useAtomValue } from "jotai";
import { atomFamily } from "jotai-family";
import {
  atomFamilyFromExternal,
  subscribePref,
} from "@janbaykara/zotero-jotai-state";
import type { CollectionPublishUiStatus } from "../../utils/runCollectionPublish";
import {
  getPublishedSyllabusUrl,
  publishedSyllabusUrlsPrefKey,
} from "../../utils/publishUrls";
import {
  getPublishedCurriculumUrl,
  publishedCurriculumUrlsPrefKey,
} from "../curriculum/publishCurriculum";

export type PublishStateKey = string;

export function collectionPublishKey(collectionId: number): PublishStateKey {
  return `collection:${collectionId}`;
}

export function curriculumPublishKey(
  libraryID: number,
  noteKey: string,
): PublishStateKey {
  return `curriculum:${libraryID}/${noteKey}`;
}

const IDLE: CollectionPublishUiStatus = { kind: "idle" };

const publishStatusAtomFamily = atomFamily((_key: PublishStateKey) =>
  atom<CollectionPublishUiStatus>(IDLE),
);
const idleStatusAtom = atom<CollectionPublishUiStatus>(IDLE);
let shutDown = false;

export function setPublishStatus(
  key: PublishStateKey,
  status: CollectionPublishUiStatus,
): void {
  if (shutDown) return;
  getDefaultStore().set(publishStatusAtomFamily(key), status);
}

export function getPublishStatus(
  key: PublishStateKey,
): CollectionPublishUiStatus {
  return getDefaultStore().get(publishStatusAtomFamily(key));
}

/** Setter bound to one target, for publish runners that outlive the page. */
export function publishStatusSetter(
  key: PublishStateKey,
): (status: CollectionPublishUiStatus) => void {
  return (status) => setPublishStatus(key, status);
}

export function usePublishStatus(
  key: PublishStateKey | null,
): CollectionPublishUiStatus {
  return useAtomValue(key ? publishStatusAtomFamily(key) : idleStatusAtom);
}

const publishedSyllabusUrlAtomFamily = atomFamilyFromExternal(
  (collectionId: number) => ({
    getSnapshot: () => getPublishedSyllabusUrl(collectionId),
    subscribe: (onStoreChange) =>
      subscribePref(publishedSyllabusUrlsPrefKey(), onStoreChange),
    initial: null,
  }),
);

const publishedCurriculumUrlAtomFamily = atomFamilyFromExternal(
  (key: string) => {
    const slash = key.indexOf("/");
    const libraryID = Number(key.slice(0, slash));
    const noteKey = key.slice(slash + 1);
    return {
      getSnapshot: () => getPublishedCurriculumUrl(libraryID, noteKey),
      subscribe: (onStoreChange) =>
        subscribePref(publishedCurriculumUrlsPrefKey(), onStoreChange),
      initial: null,
    };
  },
);

const nullUrlAtom = atom<string | null>(null);

export function usePublishedSyllabusUrl(
  collectionId: number | null | undefined,
): string | null {
  return useAtomValue(
    collectionId != null
      ? publishedSyllabusUrlAtomFamily(collectionId)
      : nullUrlAtom,
  );
}

export function usePublishedCurriculumUrl(
  libraryID: number | null | undefined,
  noteKey: string | null | undefined,
): string | null {
  return useAtomValue(
    libraryID != null && noteKey
      ? publishedCurriculumUrlAtomFamily(`${libraryID}/${noteKey}`)
      : nullUrlAtom,
  );
}

function clearFamily<P>(family: {
  getParams(): Iterable<P>;
  remove(param: P): void;
}): void {
  for (const param of [...family.getParams()]) {
    family.remove(param);
  }
}

/**
 * Drop every cached publish atom and ignore late status writes from publishes
 * still running in this (unloading) plugin instance.
 */
export function shutdownPublishState(): void {
  shutDown = true;
  clearFamily(publishStatusAtomFamily);
  clearFamily(publishedSyllabusUrlAtomFamily);
  clearFamily(publishedCurriculumUrlAtomFamily);
}
