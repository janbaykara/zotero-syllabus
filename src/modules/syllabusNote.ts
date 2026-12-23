/**
 * Collection syllabus note: find/create/parse/save plus the in-memory document cache.
 * Hot-path reads never call getNote(); they only index the parsed cache.
 */

import { config } from "../../package.json";
import { uuidv7 } from "uuidv7";
import { getString } from "../utils/locale";
import { confirmPrompt } from "../utils/window";
import {
  getGlobalDefaultPriorities,
  clonePriorities,
} from "./defaultPriorities";
import {
  CollectionSyllabusDocumentSchema,
  COLLECTION_SYLLABUS_DOCUMENT_VERSION,
  SettingsSyllabusMetadataSchema,
  classesToNumberKeyed,
  hydrateAssignment,
  mergeNumberKeyedClasses,
  persistAssignment,
  shouldCreateSubcollections,
  normalizeClassList,
  getClassNumberById,
  type CollectionSyllabusDocument,
  type ItemSyllabusAssignment,
  type Priority,
  type SettingsCollectionDictionaryData,
  type SettingsSyllabusMetadata,
} from "../utils/schemas";
import {
  getCachedCollection,
  getCachedCollectionById,
  getCachedCollectionByKey,
  getCachedItem,
} from "@janbaykara/zotero-cache";
import { pruneStaleCollectionPrefs } from "../utils/collectionPrefs";
import { createReentrantSerialQueue } from "../utils/serialQueue";
import {
  collectionLibraryIsEditable,
  getAllCollections,
} from "../utils/zotero";
import {
  getItemField,
  getItemTitle,
  isClassNoteItem,
  isStandaloneAttachment,
  isSyllabusMemberItem,
  readItemNote,
  regularParentItem,
} from "../utils/items";
import {
  exportIdFromItem,
  identifiersFromFields,
  type ItemLookupIds,
} from "../utils/identifiers";
import {
  classFolderNameMatches,
  classSubcollectionKeysChanged,
  clearManagedSubcollections,
  clearStaleSubcollectionKey,
  enqueueClassFolderEnsure,
  enqueueClassSubcollectionItemSync,
  ensureClassSubcollections,
  forgetManagedSubcollection,
  isClassFolderSyncHeld,
  parentCollectionForManagedId,
  rememberManagedClassFolder,
  rememberManagedSubcollections,
} from "./classSubcollections";
import {
  buildReadingScheduleDesiredByLibrary,
  clearManagedReadingScheduleCollection,
  enqueuePinnedReadingScheduleSync,
  enqueueReadingScheduleCollectionSync,
  getReadingScheduleCollectionContext,
  handleReadingScheduleCollectionChange,
  isManagedReadingScheduleCollection,
  isManagedReadingScheduleRootKey,
  registerReadingSchedulePrefObserver,
  restoreReadingScheduleCollectionItems,
  type ReadingScheduleSource,
  unregisterReadingSchedulePrefObserver,
} from "./readingScheduleCollection";
import {
  registerManagedClassFolderCheck,
  registerSyllabusRootCheck,
} from "./autoManagedCollection";
import { refreshManagedCollectionTrees } from "./managedCollectionTree";
import { absorbSyllabusExtraFromItems } from "./syllabusExtra";
import {
  PLUGIN_JSON_HEADING,
  isSyllabusNoteFile,
  isUnsupportedFutureNote,
  noteNeedsFormatPatch,
  parseSyllabusNote,
  serializeSyllabusNote,
  serializeSyllabusNoteFallback,
  withUnrecognizedDocumentFields,
} from "./syllabusNoteHtml";
import {
  getPersonalReadingOrderDescription,
  isPersonalReadingOrderNote,
  subscribePersonalReadingOrderChanges,
} from "./personalReadingOrder";
import { isClassDone } from "./classDone";
import {
  CURRICULUM_NOTE_TAG,
  CURRICULUM_PRE_ATTR,
  SYLLABUS_NOTE_TAG,
} from "../utils/pluginManagedNotes";

export { absorbSyllabusExtraFromItems } from "./syllabusExtra";
export {
  isSyllabusNoteFile,
  parseSyllabusNote,
  serializeSyllabusNote,
} from "./syllabusNoteHtml";
export { SYLLABUS_NOTE_TAG } from "../utils/pluginManagedNotes";

type CollectionIdentifier =
  number | Parameters<typeof Zotero.Collections.getByLibraryAndKey>;

/** Legacy / fallback note title; recognition also accepts titles that start with this. */
export const SYLLABUS_NOTE_TITLE = "Syllabus";
/** Prefix for the human-readable note H1 (Zotero’s note title). */
export const SYLLABUS_NOTE_DOCUMENT_PREFIX = "Syllabus document";
export const SYLLABUS_EXTRA_KEY = "syllabus";
export const SYLLABUS_NOTE_PRE_ATTR = "data-zotero-syllabus";

/** H1 / note title: `Syllabus document - {collection name}`. */
export function syllabusNoteDocumentHeading(
  collectionName?: string | null,
): string {
  const name = (collectionName || "").trim();
  return name
    ? `${SYLLABUS_NOTE_DOCUMENT_PREFIX} - ${name}`
    : SYLLABUS_NOTE_DOCUMENT_PREFIX;
}

export function generateExportId(): string {
  return `export-${uuidv7()}`;
}

type CachedDocument = {
  collectionRef: string;
  noteId: number | null;
  noteVersion: number;
  document: CollectionSyllabusDocument;
  snapshot: string;
  skipReparseUntilVersion?: number;
};

const documentCache = new Map<string, CachedDocument>();
const collectionRefByNoteId = new Map<number, string>();
const documentWrites = createReentrantSerialQueue();
const documentListeners = new Set<() => void>();
let syllabusNoteDetachedHandler: ((collectionRef: string) => void) | null =
  null;

let indexBuilt = false;
let itemDataReady = false;
let notifierID: string | null = null;
let documentGeneration = 0;
let indexReady: Promise<void> = Promise.resolve();

async function waitForLibraryItemData(): Promise<void> {
  const libraries = Zotero.Libraries.getAll();
  await Promise.all(
    libraries.map(async (library) => {
      try {
        if (typeof library.waitForDataLoad === "function") {
          await library.waitForDataLoad("item");
        }
      } catch (error) {
        ztoolkit.log(
          `Error waiting for items in library ${library.id}:`,
          error,
        );
      }
    }),
  );
  itemDataReady = true;
}

function emptyCachedDocument(ref: string): CachedDocument {
  const document = emptyCollectionDocument();
  return {
    collectionRef: ref,
    noteId: null,
    noteVersion: 0,
    document,
    snapshot: snapshotOf(document),
  };
}

export function subscribeToSyllabusDocumentChanges(
  listener: () => void,
): () => void {
  documentListeners.add(listener);
  return () => {
    documentListeners.delete(listener);
  };
}

/** Fires when a syllabus note is trashed, deleted, or otherwise detached. */
export function registerSyllabusNoteDetachedHandler(
  handler: ((collectionRef: string) => void) | null,
): void {
  syllabusNoteDetachedHandler = handler;
}

function notifyDocumentListeners(): void {
  for (const listener of [...documentListeners]) {
    try {
      listener();
    } catch (error) {
      ztoolkit.log("Syllabus document listener error:", error);
    }
  }
}

function collectionRef(libraryID: number, key: string): string {
  return `${libraryID}:${key}`;
}

export function collectionRefFromCollection(
  collection: Zotero.Collection,
): string {
  return collectionRef(collection.libraryID, collection.key);
}

export function emptyCollectionDocument(): CollectionSyllabusDocument {
  return CollectionSyllabusDocumentSchema.parse({
    version: COLLECTION_SYLLABUS_DOCUMENT_VERSION,
    items: {},
  });
}

export function metadataFromDocument(
  document: CollectionSyllabusDocument,
): SettingsSyllabusMetadata {
  return SettingsSyllabusMetadataSchema.parse({
    ...document,
    classes: classesToNumberKeyed(document.classes, document.classOrder),
  });
}

export function getHydratedItemAssignments(
  document: CollectionSyllabusDocument,
  itemKey: string,
  item?: Zotero.Item | null,
): ItemSyllabusAssignment[] {
  const keys: string[] = [itemKey];
  if (item) {
    for (const oldKey of replacedItemKeysFromItem(item)) {
      if (oldKey && !keys.includes(oldKey)) {
        keys.push(oldKey);
      }
    }
  }
  const rows: ItemSyllabusAssignment[] = [];
  const seen = new Set<string>();
  for (const key of keys) {
    for (const assignment of document.items[key] || []) {
      const id = assignment.id || `${key}:${rows.length}`;
      if (seen.has(id)) {
        continue;
      }
      seen.add(id);
      rows.push(
        hydrateAssignment(assignment, document.classes, document.classOrder),
      );
    }
  }
  return rows;
}

function lookupIdsFromItem(item: Zotero.Item): ItemLookupIds {
  return identifiersFromFields({
    doi: getItemField(item, "DOI"),
    isbn: getItemField(item, "ISBN"),
    extra: getItemField(item, "extra"),
    url: getItemField(item, "url"),
    archiveID: getItemField(item, "archiveID"),
  });
}

function indexEntryFromIds(
  title: string,
  ids: ItemLookupIds,
  exportId?: string | null,
): NonNullable<CollectionSyllabusDocument["itemIndex"]>[string] {
  return {
    title,
    ...(ids.doi ? { doi: ids.doi } : {}),
    ...(ids.isbn ? { isbn: ids.isbn } : {}),
    ...(ids.pmid ? { pmid: ids.pmid } : {}),
    ...(ids.pmcid ? { pmcid: ids.pmcid } : {}),
    ...(ids.arxiv ? { arxiv: ids.arxiv } : {}),
    ...(exportId ? { exportId } : {}),
  };
}

export function buildItemIndex(
  collection: Zotero.Collection,
  document: CollectionSyllabusDocument,
): NonNullable<CollectionSyllabusDocument["itemIndex"]> {
  const prior = document.itemIndex || {};
  const index: NonNullable<CollectionSyllabusDocument["itemIndex"]> = {};
  for (const itemKey of Object.keys(document.items || {})) {
    const item = Zotero.Items.getByLibraryAndKey(collection.libraryID, itemKey);
    if (!item || !isSyllabusMemberItem(item)) {
      continue;
    }
    const reused = String(prior[itemKey]?.exportId || "").trim();
    index[itemKey] = indexEntryFromIds(
      getItemTitle(item),
      lookupIdsFromItem(item),
      reused || generateExportId(),
    );
  }
  return index;
}

/** Document copy with a fresh itemIndex (no live-note write). */
export function documentWithExportItemIndex(
  collection: Zotero.Collection,
  document: CollectionSyllabusDocument,
): CollectionSyllabusDocument {
  return {
    ...document,
    itemIndex: buildItemIndex(collection, document),
  };
}

export type SyllabusExportPayload = {
  document: CollectionSyllabusDocument;
  noteHtml: string;
  exportIdByItemKey: Map<string, string>;
};

/**
 * Build citation-export payload: refreshed itemIndex (with exportIds) and note
 * HTML, without mutating the live syllabus note.
 */
export async function buildSyllabusExportPayload(
  collection: Zotero.Collection,
  document?: CollectionSyllabusDocument,
): Promise<SyllabusExportPayload> {
  const base = document || getCollectionDocument(collection);
  const withIndex = documentWithExportItemIndex(collection, base);
  let noteHtml: string;
  try {
    noteHtml = await serializeSyllabusNote(withIndex, collection);
  } catch (error) {
    ztoolkit.log(
      "Error serializing export syllabus note; using JSON fallback:",
      error,
    );
    noteHtml = serializeSyllabusNoteFallback(withIndex);
  }
  const exportIdByItemKey = new Map<string, string>();
  for (const [key, meta] of Object.entries(withIndex.itemIndex || {})) {
    const id = String(meta?.exportId || "").trim();
    if (id) {
      exportIdByItemKey.set(key, id);
    }
  }
  return { document: withIndex, noteHtml, exportIdByItemKey };
}

function resolveImportedItemKey(
  oldKey: string,
  meta:
    NonNullable<CollectionSyllabusDocument["itemIndex"]>[string] | undefined,
  maps: {
    byExportId: Map<string, string>;
    byDoi: Map<string, string>;
    byIsbn: Map<string, string>;
    byPmid: Map<string, string>;
    byPmcid: Map<string, string>;
    byArxiv: Map<string, string>;
    byTitle: Map<string, string>;
    existingKeys: Set<string>;
  },
): string {
  const exportId = String(meta?.exportId || "").trim();
  const indexed = identifiersFromFields({
    doi: meta?.doi,
    isbn: meta?.isbn,
    pmid: meta?.pmid,
    pmcid: meta?.pmcid,
    arxiv: meta?.arxiv,
  });
  const title = meta?.title?.trim().toLowerCase();
  return (
    (exportId && maps.byExportId.get(exportId)) ||
    (indexed.doi && maps.byDoi.get(indexed.doi)) ||
    (indexed.isbn && maps.byIsbn.get(indexed.isbn)) ||
    (indexed.pmid && maps.byPmid.get(indexed.pmid)) ||
    (indexed.pmcid && maps.byPmcid.get(indexed.pmcid)) ||
    (indexed.arxiv && maps.byArxiv.get(indexed.arxiv)) ||
    (maps.existingKeys.has(oldKey) ? oldKey : undefined) ||
    (title && maps.byTitle.get(title)) ||
    oldKey
  );
}

export function remapDocumentItemKeys(
  document: CollectionSyllabusDocument,
  items: Zotero.Item[],
): CollectionSyllabusDocument {
  const regularItems = items.filter((item) => {
    try {
      return isSyllabusMemberItem(item);
    } catch {
      return false;
    }
  });
  const byExportId = new Map<string, string>();
  const byDoi = new Map<string, string>();
  const byIsbn = new Map<string, string>();
  const byPmid = new Map<string, string>();
  const byPmcid = new Map<string, string>();
  const byArxiv = new Map<string, string>();
  const byTitle = new Map<string, string>();
  const ambiguousTitles = new Set<string>();
  const existingKeys = new Set<string>();
  for (const item of regularItems) {
    existingKeys.add(item.key);
    const exportId = exportIdFromItem(item);
    if (exportId) {
      byExportId.set(exportId, item.key);
    }
    const ids = lookupIdsFromItem(item);
    const title = getItemTitle(item).toLowerCase();
    if (ids.doi) {
      byDoi.set(ids.doi, item.key);
    }
    if (ids.isbn) {
      byIsbn.set(ids.isbn, item.key);
    }
    if (ids.pmid) {
      byPmid.set(ids.pmid, item.key);
    }
    if (ids.pmcid) {
      byPmcid.set(ids.pmcid, item.key);
    }
    if (ids.arxiv) {
      byArxiv.set(ids.arxiv, item.key);
    }
    if (title) {
      const prior = byTitle.get(title);
      if (ambiguousTitles.has(title) || (prior && prior !== item.key)) {
        byTitle.delete(title);
        ambiguousTitles.add(title);
      } else if (!prior) {
        byTitle.set(title, item.key);
      }
    }
  }

  const maps = {
    byExportId,
    byDoi,
    byIsbn,
    byPmid,
    byPmcid,
    byArxiv,
    byTitle,
    existingKeys,
  };
  const itemIndex = document.itemIndex || {};
  const itemsOut: CollectionSyllabusDocument["items"] = {};
  for (const [oldKey, assignments] of Object.entries(document.items || {})) {
    const newKey = resolveImportedItemKey(oldKey, itemIndex[oldKey], maps);
    itemsOut[newKey] = [...(itemsOut[newKey] || []), ...assignments];
  }

  const { itemIndex: _itemIndex, ...rest } = document;
  const furtherReadingOrder = remapOrderKeys(
    document.furtherReadingOrder,
    (oldKey) => resolveImportedItemKey(oldKey, itemIndex[oldKey], maps),
  );
  return { ...rest, items: itemsOut, furtherReadingOrder };
}

function itemAssignmentSignature(document: CollectionSyllabusDocument): string {
  const keys = Object.keys(document.items || {}).sort();
  const parts = keys.map((key) => {
    const ids = (document.items[key] || [])
      .map((row) => row.id || "")
      .sort()
      .join(",");
    return `${key}:${ids}`;
  });
  const order = (document.furtherReadingOrder || []).join(",");
  return `${parts.join("|")}#${order}`;
}

function isLiveAssignmentMember(
  item: Zotero.Item | false | null | undefined,
): boolean {
  return (
    isSyllabusMemberItem(item) ||
    isStandaloneAttachment(item) ||
    isClassNoteItem(item)
  );
}

/** True when any assignment key does not resolve to a live collection member. */
export function documentHasOrphanItemKeys(
  collection: Zotero.Collection,
  document: CollectionSyllabusDocument,
): boolean {
  for (const key of Object.keys(document.items || {})) {
    const item = Zotero.Items.getByLibraryAndKey(collection.libraryID, key);
    if (!item || !isLiveAssignmentMember(item)) {
      return true;
    }
  }
  for (const key of document.furtherReadingOrder || []) {
    const item = Zotero.Items.getByLibraryAndKey(collection.libraryID, key);
    if (!item || !isLiveAssignmentMember(item)) {
      return true;
    }
  }
  return false;
}

/**
 * Remap orphaned item.keys onto co-imported / sibling items via itemIndex
 * (exportId, DOI, ISBN, …). Returns the same document object when unchanged.
 */
export function healDocumentItemKeys(
  collection: Zotero.Collection,
  document: CollectionSyllabusDocument,
  items?: Zotero.Item[],
): CollectionSyllabusDocument {
  if (!documentHasOrphanItemKeys(collection, document)) {
    return document;
  }
  let candidates = items;
  if (!candidates) {
    try {
      candidates = (collection.getChildItems(false, false) || []).filter(
        (item) => {
          try {
            return isSyllabusMemberItem(item);
          } catch {
            return false;
          }
        },
      );
    } catch {
      candidates = [];
    }
  }
  if (!candidates.length) {
    return document;
  }
  const remapped = remapDocumentItemKeys(document, candidates);
  if (itemAssignmentSignature(remapped) === itemAssignmentSignature(document)) {
    return document;
  }
  return remapped;
}

function queueHealDocumentItemKeys(
  collection: Zotero.Collection,
  items?: Zotero.Item[],
): void {
  const collectionId = collection.id;
  afterDatabaseTransaction()
    .then(async () => {
      const live =
        getCachedCollectionById(collectionId) ||
        Zotero.Collections.get(collectionId);
      if (!live) {
        return;
      }
      const current = getCollectionDocument(live);
      const healed = healDocumentItemKeys(live, current, items);
      if (healed === current) {
        return;
      }
      await mutateCollectionDocument(live, () => healed, {
        createNote: "legacy",
      });
    })
    .catch((error) => {
      ztoolkit.log("Error healing syllabus item keys after import:", error);
    });
}

function remapOrderKeys(
  order: string[] | undefined,
  mapKey: (key: string) => string | undefined,
): string[] | undefined {
  if (!order?.length) {
    return undefined;
  }
  const seen = new Set<string>();
  const next: string[] = [];
  for (const key of order) {
    const mapped = mapKey(key) || key;
    if (!mapped || seen.has(mapped)) {
      continue;
    }
    seen.add(mapped);
    next.push(mapped);
  }
  return next.length > 0 ? next : undefined;
}

const REPLACED_ITEM_PREDICATE = "dc:replaces";

/**
 * Move assignment arrays from merged-away item keys onto surviving keys.
 * Concatenates when the survivor already has assignments. Returns the same
 * document object when none of the old keys are present.
 */
export function remapDocumentItemKeysByMap(
  document: CollectionSyllabusDocument,
  keyMap: Record<string, string>,
): CollectionSyllabusDocument {
  const remaps: Array<[string, string]> = [];
  for (const [oldKey, newKey] of Object.entries(keyMap)) {
    if (!oldKey || !newKey || oldKey === newKey) {
      continue;
    }
    if (!(oldKey in (document.items || {}))) {
      continue;
    }
    remaps.push([oldKey, newKey]);
  }

  const furtherReadingOrder = remapOrderKeys(
    document.furtherReadingOrder,
    (oldKey) => keyMap[oldKey] || oldKey,
  );
  const orderChanged =
    JSON.stringify(furtherReadingOrder || []) !==
    JSON.stringify(document.furtherReadingOrder || []);

  if (!remaps.length && !orderChanged) {
    return document;
  }

  const itemsOut: CollectionSyllabusDocument["items"] = {
    ...(document.items || {}),
  };
  const itemIndex = document.itemIndex ? { ...document.itemIndex } : undefined;

  for (const [oldKey, newKey] of remaps) {
    const assignments = itemsOut[oldKey];
    delete itemsOut[oldKey];
    if (assignments?.length) {
      itemsOut[newKey] = [...(itemsOut[newKey] || []), ...assignments];
    }
    if (itemIndex && oldKey in itemIndex) {
      if (!(newKey in itemIndex)) {
        itemIndex[newKey] = itemIndex[oldKey];
      }
      delete itemIndex[oldKey];
    }
  }

  const next: CollectionSyllabusDocument = {
    ...document,
    items: itemsOut,
    furtherReadingOrder,
  };
  return itemIndex ? { ...next, itemIndex } : next;
}

/**
 * Remove assignment rows (and itemIndex) for keys that are no longer in the
 * library. Used after a plain delete — merges remap via dc:replaces first.
 */
export function omitDocumentItemKeys(
  document: CollectionSyllabusDocument,
  keys: Iterable<string>,
): CollectionSyllabusDocument {
  const gone = new Set<string>();
  for (const key of keys) {
    if (key) {
      gone.add(key);
    }
  }
  if (!gone.size) {
    return document;
  }
  const itemsHadMatch = [...gone].some((key) => key in (document.items || {}));
  const orderHadMatch = document.furtherReadingOrder?.some((key) =>
    gone.has(key),
  );
  const removedAssignmentIds = new Set<string>();
  if (itemsHadMatch) {
    for (const key of gone) {
      for (const assignment of document.items?.[key] || []) {
        if (assignment.id) {
          removedAssignmentIds.add(assignment.id);
        }
      }
    }
  }
  const unnumberedHadMatch = document.unnumberedOrder?.some((id) =>
    removedAssignmentIds.has(id),
  );
  if (!itemsHadMatch && !orderHadMatch && !unnumberedHadMatch) {
    return document;
  }
  const items: CollectionSyllabusDocument["items"] = {
    ...(document.items || {}),
  };
  for (const key of gone) {
    delete items[key];
  }
  const itemIndex = document.itemIndex ? { ...document.itemIndex } : undefined;
  if (itemIndex) {
    for (const key of gone) {
      delete itemIndex[key];
    }
  }
  const furtherReadingOrder = document.furtherReadingOrder?.filter(
    (key) => !gone.has(key),
  );
  const unnumberedOrder = document.unnumberedOrder?.filter(
    (id) => !removedAssignmentIds.has(id),
  );
  const next: CollectionSyllabusDocument = {
    ...document,
    items,
    furtherReadingOrder:
      furtherReadingOrder && furtherReadingOrder.length > 0
        ? furtherReadingOrder
        : undefined,
    unnumberedOrder:
      unnumberedOrder && unnumberedOrder.length > 0
        ? unnumberedOrder
        : undefined,
  };
  return itemIndex ? { ...next, itemIndex } : next;
}

export function missingDocumentItemKeys(
  document: CollectionSyllabusDocument,
  libraryID: number,
): string[] {
  const missing: string[] = [];
  for (const key of Object.keys(document.items || {})) {
    let item: Zotero.Item | false | undefined;
    try {
      item = Zotero.Items.getByLibraryAndKey(libraryID, key);
    } catch {
      item = false;
    }
    if (!item) {
      missing.push(key);
    }
  }
  return missing;
}

function replacedItemPredicate(): string {
  try {
    const predicate = (
      Zotero as typeof Zotero & {
        Relations?: { replacedItemPredicate?: string };
      }
    ).Relations?.replacedItemPredicate;
    if (typeof predicate === "string" && predicate) {
      return predicate;
    }
  } catch {
    // Relations API may be unavailable in tests.
  }
  return REPLACED_ITEM_PREDICATE;
}

function itemKeyFromUri(uri: string): string | null {
  const match = String(uri).match(/\/items\/([^/?#]+)/i);
  const key = match?.[1]?.trim();
  return key || null;
}

function itemUriForLibraryAndKey(
  libraryID: number,
  key: string,
  item?: Zotero.Item | false | null,
): string | null {
  if (item) {
    try {
      const uri = Zotero.URI.getItemURI(item);
      if (uri) {
        return uri;
      }
    } catch {
      // Fall through to library URI.
    }
  }
  try {
    const libraryURI = Zotero.URI.getLibraryURI(libraryID);
    if (libraryURI) {
      return `${String(libraryURI).replace(/\/$/, "")}/items/${key}`;
    }
  } catch {
    // URI helpers may be unavailable.
  }
  return null;
}

async function survivorForReplacedUri(
  uri: string,
): Promise<Zotero.Item | null> {
  try {
    const relations = (
      Zotero as typeof Zotero & {
        Relations?: {
          getByPredicateAndObject?: (
            objectType: string,
            predicate: string,
            object: string,
          ) => Promise<Zotero.Item[]>;
        };
      }
    ).Relations;
    const getByPredicateAndObject = relations?.getByPredicateAndObject;
    if (typeof getByPredicateAndObject !== "function") {
      return null;
    }
    const replacers = await getByPredicateAndObject(
      "item",
      replacedItemPredicate(),
      uri,
    );
    if (!Array.isArray(replacers)) {
      return null;
    }
    return (
      replacers.find((candidate) => {
        try {
          return candidate && !candidate.deleted && candidate.isRegularItem();
        } catch {
          return false;
        }
      }) || null
    );
  } catch (error) {
    ztoolkit.log("Error looking up dc:replaces survivor:", error);
    return null;
  }
}

function relationObjectUris(item: Zotero.Item): string[] {
  const predicate = replacedItemPredicate() as _ZoteroTypes.RelationsPredicate;
  try {
    if (typeof item.getRelationsByPredicate === "function") {
      return item.getRelationsByPredicate(predicate) || [];
    }
  } catch {
    // Fall through to getRelations().
  }
  try {
    const relations = item.getRelations?.() || {};
    const value = (relations as Record<string, string | string[]>)[predicate];
    if (!value) {
      return [];
    }
    return Array.isArray(value) ? value : [value];
  } catch {
    return [];
  }
}

function replacedItemKeysFromItem(item: Zotero.Item): string[] {
  const keys: string[] = [];
  for (const uri of relationObjectUris(item)) {
    const key = itemKeyFromUri(uri);
    if (key && key !== item.key) {
      keys.push(key);
    }
  }
  return keys;
}

async function survivorFromCollectionMates(
  item: Zotero.Item,
  uri: string,
): Promise<Zotero.Item | null> {
  const collections: Zotero.Collection[] = [];
  const seen = new Set<number>();
  for (const [ref, entry] of documentCache.entries()) {
    if (libraryIDFromDocumentCacheRef(ref) !== item.libraryID) {
      continue;
    }
    if (!(item.key in (entry.document.items || {}))) {
      continue;
    }
    const collection = collectionFromCacheRef(ref);
    if (!collection || seen.has(collection.id)) {
      continue;
    }
    seen.add(collection.id);
    collections.push(collection);
  }
  try {
    for (const collectionId of item.getCollections() || []) {
      if (seen.has(collectionId)) {
        continue;
      }
      const collection =
        getCachedCollectionById(collectionId) ||
        Zotero.Collections.get(collectionId);
      if (
        !collection ||
        collection.libraryID !== item.libraryID ||
        seen.has(collection.id)
      ) {
        continue;
      }
      seen.add(collection.id);
      collections.push(collection);
    }
  } catch {
    // Trashed items may already be removed from collections.
  }
  for (const collection of collections) {
    let children: Zotero.Item[];
    try {
      const raw = collection.getChildItems();
      children = Array.isArray(raw) ? raw : [];
    } catch {
      continue;
    }
    for (const candidate of children) {
      try {
        if (
          !candidate ||
          candidate.id === item.id ||
          candidate.deleted ||
          !candidate.isRegularItem()
        ) {
          continue;
        }
        try {
          await candidate.loadDataType("relation");
        } catch {
          // Relations may already be loaded.
        }
        const uris = relationObjectUris(candidate);
        if (
          uris.includes(uri) ||
          uris.some((objectUri) => itemKeyFromUri(objectUri) === item.key)
        ) {
          return candidate;
        }
      } catch {
        continue;
      }
    }
  }
  return null;
}

function delayMs(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function afterDatabaseTransaction(): Promise<void> {
  for (let i = 0; i < 200; i++) {
    try {
      if (!Zotero.DB.inTransaction()) {
        return;
      }
    } catch {
      return;
    }
    await delayMs(10);
  }
}

function anyCachedDocumentHasItemKey(
  itemKey: string,
  libraryID: number,
): boolean {
  for (const [ref, entry] of documentCache.entries()) {
    if (libraryIDFromDocumentCacheRef(ref) !== libraryID) {
      continue;
    }
    if (itemKey in (entry.document.items || {})) {
      return true;
    }
  }
  return false;
}

/**
 * Parse `libraryID` from a document cache ref (`libraryID:collectionKey`).
 * Item and collection keys are unique per library, not globally.
 */
export function libraryIDFromDocumentCacheRef(ref: string): number | null {
  const colon = ref.indexOf(":");
  if (colon <= 0) {
    return null;
  }
  const libraryID = parseInt(ref.slice(0, colon), 10);
  return Number.isNaN(libraryID) ? null : libraryID;
}

/**
 * Keys to remap in one cached syllabus note. Returns null when the note is in
 * a different library than the merge, or when none of the old keys are present.
 */
export function selectItemKeyRemapForDocument(
  documentCacheRef: string,
  mergeLibraryID: number,
  documentItemKeys: Iterable<string>,
  keyMap: Record<string, string>,
): Record<string, string> | null {
  if (libraryIDFromDocumentCacheRef(documentCacheRef) !== mergeLibraryID) {
    return null;
  }
  const present = new Set(documentItemKeys);
  const map: Record<string, string> = {};
  for (const [oldKey, newKey] of Object.entries(keyMap)) {
    if (!oldKey || !newKey || oldKey === newKey) {
      continue;
    }
    if (present.has(oldKey)) {
      map[oldKey] = newKey;
    }
  }
  return Object.keys(map).length ? map : null;
}

function collectionFromCacheRef(ref: string): Zotero.Collection | null {
  const libraryID = libraryIDFromDocumentCacheRef(ref);
  if (libraryID == null) {
    return null;
  }
  const key = ref.slice(ref.indexOf(":") + 1);
  if (!key) {
    return null;
  }
  return (
    getCachedCollectionByKey(libraryID, key) ||
    Zotero.Collections.getByLibraryAndKey(libraryID, key) ||
    null
  );
}

function patchCachedDocumentsWithKeyMap(
  keyMap: Record<string, string>,
  libraryID: number,
): void {
  let changed = false;
  for (const [ref, entry] of documentCache.entries()) {
    const map = selectItemKeyRemapForDocument(
      ref,
      libraryID,
      Object.keys(entry.document.items || {}),
      keyMap,
    );
    if (!map) {
      continue;
    }
    const remapped = remapDocumentItemKeysByMap(entry.document, map);
    if (remapped === entry.document) {
      continue;
    }
    entry.document = remapped;
    entry.snapshot = snapshotOf(remapped);
    changed = true;
  }
  if (changed) {
    documentGeneration++;
    notifyDocumentListeners();
  }
}

function addKeyRemap(
  keyMapsByLibrary: Map<number, Record<string, string>>,
  libraryID: number,
  oldKey: string,
  newKey: string,
): void {
  if (!oldKey || !newKey || oldKey === newKey) {
    return;
  }
  const map = keyMapsByLibrary.get(libraryID) || {};
  map[oldKey] = newKey;
  keyMapsByLibrary.set(libraryID, map);
}

function addAttachmentParentRemaps(
  keyMapsByLibrary: Map<number, Record<string, string>>,
  item: Zotero.Item,
): void {
  const parent = regularParentItem(item);
  if (parent && anyCachedDocumentHasItemKey(item.key, item.libraryID)) {
    addKeyRemap(keyMapsByLibrary, item.libraryID, item.key, parent.key);
    return;
  }
  try {
    if (!item.isRegularItem()) {
      return;
    }
  } catch {
    return;
  }
  let attachmentIds: number[];
  try {
    attachmentIds = item.getAttachments() || [];
  } catch {
    return;
  }
  for (const attachmentId of attachmentIds) {
    let attachment: Zotero.Item | false | undefined;
    try {
      attachment =
        Zotero.Items.get(attachmentId) || getCachedItem(attachmentId);
    } catch {
      attachment = getCachedItem(attachmentId);
    }
    if (
      attachment &&
      anyCachedDocumentHasItemKey(attachment.key, item.libraryID)
    ) {
      addKeyRemap(keyMapsByLibrary, item.libraryID, attachment.key, item.key);
    }
  }
}

function patchCachedDocumentsFromModifyIds(
  ids: number[],
): Map<number, Record<string, string>> {
  const keyMapsByLibrary = new Map<number, Record<string, string>>();
  for (const id of ids) {
    let item: Zotero.Item | false | undefined;
    try {
      item = Zotero.Items.get(id) || getCachedItem(id);
    } catch {
      item = getCachedItem(id);
    }
    if (!item) {
      continue;
    }
    try {
      if (item.deleted || item.isNote()) {
        continue;
      }
    } catch {
      continue;
    }
    addAttachmentParentRemaps(keyMapsByLibrary, item);
    try {
      if (!item.isRegularItem()) {
        continue;
      }
    } catch {
      continue;
    }
    for (const oldKey of replacedItemKeysFromItem(item)) {
      if (!oldKey || oldKey === item.key) {
        continue;
      }
      if (!anyCachedDocumentHasItemKey(oldKey, item.libraryID)) {
        continue;
      }
      addKeyRemap(keyMapsByLibrary, item.libraryID, oldKey, item.key);
    }
  }
  for (const [libraryID, keyMap] of keyMapsByLibrary) {
    patchCachedDocumentsWithKeyMap(keyMap, libraryID);
  }
  return keyMapsByLibrary;
}

async function applyItemKeyRemapToCachedDocuments(
  keyMap: Record<string, string>,
  libraryID: number,
): Promise<void> {
  const remaps = Object.entries(keyMap).filter(
    ([oldKey, newKey]) => oldKey && newKey && oldKey !== newKey,
  );
  if (!remaps.length) {
    return;
  }

  const persist: Zotero.Collection[] = [];
  const seen = new Set<number>();
  for (const [ref, entry] of documentCache.entries()) {
    if (libraryIDFromDocumentCacheRef(ref) !== libraryID) {
      continue;
    }
    const keys = new Set(Object.keys(entry.document.items || {}));
    const involved = remaps.some(
      ([oldKey, newKey]) => keys.has(oldKey) || keys.has(newKey),
    );
    if (!involved) {
      continue;
    }
    const collection = collectionFromCacheRef(ref);
    if (
      !collection ||
      collection.libraryID !== libraryID ||
      seen.has(collection.id)
    ) {
      continue;
    }
    seen.add(collection.id);
    persist.push(collection);
  }

  patchCachedDocumentsWithKeyMap(keyMap, libraryID);

  for (const collection of persist) {
    try {
      await mutateCollectionDocument(collection, (document) =>
        remapDocumentItemKeysByMap(document, keyMap),
      );
    } catch (error) {
      ztoolkit.log(
        "Error persisting merged item keys in syllabus note:",
        error,
      );
    }
  }
}

async function remapMergedKeysFromItemIds(
  ids: number[],
  event: string,
  pendingKeyMaps?: Map<number, Record<string, string>>,
): Promise<void> {
  const keyMapsByLibrary = new Map<number, Record<string, string>>();
  const addRemap = (
    libraryID: number,
    oldKey: string,
    newKey: string,
  ): void => {
    if (!oldKey || !newKey || oldKey === newKey) {
      return;
    }
    const map = keyMapsByLibrary.get(libraryID) || {};
    map[oldKey] = newKey;
    keyMapsByLibrary.set(libraryID, map);
  };
  try {
    // Immediate cache patches drop the loser key before this persist runs.
    // Keep those maps so the live note is still rewritten.
    if (pendingKeyMaps) {
      for (const [libraryID, keyMap] of pendingKeyMaps) {
        for (const [oldKey, newKey] of Object.entries(keyMap)) {
          addRemap(libraryID, oldKey, newKey);
        }
      }
    }
    for (const id of ids) {
      let item: Zotero.Item | false | undefined;
      try {
        item = Zotero.Items.get(id);
      } catch {
        item = undefined;
      }
      if (!item) {
        item = getCachedItem(id);
      }
      if (!item) {
        continue;
      }
      try {
        if (item.isNote()) {
          continue;
        }
      } catch {
        continue;
      }

      if (event !== "trash" && !item.deleted) {
        addAttachmentParentRemaps(keyMapsByLibrary, item);
      }

      try {
        if (!item.isRegularItem()) {
          continue;
        }
      } catch {
        continue;
      }

      if (event === "trash" || item.deleted) {
        if (!anyCachedDocumentHasItemKey(item.key, item.libraryID)) {
          continue;
        }
        const uri = itemUriForLibraryAndKey(item.libraryID, item.key, item);
        if (!uri) {
          continue;
        }
        const survivor =
          (await survivorForReplacedUri(uri)) ||
          (await survivorFromCollectionMates(item, uri));
        if (
          !survivor ||
          survivor.key === item.key ||
          survivor.libraryID !== item.libraryID
        ) {
          continue;
        }
        addRemap(item.libraryID, item.key, survivor.key);
        continue;
      }

      if (event !== "modify") {
        continue;
      }
      try {
        await item.loadDataType("relation");
      } catch {
        // Relations may already be loaded.
      }
      const replacedKeys = replacedItemKeysFromItem(item);
      for (const oldKey of replacedKeys) {
        if (!anyCachedDocumentHasItemKey(oldKey, item.libraryID)) {
          continue;
        }
        addRemap(item.libraryID, oldKey, item.key);
      }
    }

    for (const [libraryID, keyMap] of keyMapsByLibrary) {
      if (!Object.keys(keyMap).length) {
        continue;
      }
      await applyItemKeyRemapToCachedDocuments(keyMap, libraryID);
    }
  } catch (error) {
    ztoolkit.log("Error remapping merged item keys in syllabus notes:", error);
    throw error;
  }
}

async function dropMissingItemKeysFromCachedDocuments(): Promise<void> {
  for (const collection of getAllCollections()) {
    const ref = collectionRefFromCollection(collection);
    const entry = documentCache.get(ref);
    if (!entry?.noteId || isDocumentWriteInFlight(ref)) {
      continue;
    }
    const missing = missingDocumentItemKeys(
      entry.document,
      collection.libraryID,
    );
    if (!missing.length) {
      continue;
    }
    try {
      await mutateCollectionDocument(collection, (document) =>
        omitDocumentItemKeys(
          document,
          missingDocumentItemKeys(document, collection.libraryID),
        ),
      );
    } catch (error) {
      ztoolkit.log(
        "Error dropping deleted item keys from syllabus note:",
        error,
      );
    }
  }
}

async function mergedKeyMapForOrphanedKeys(
  libraryID: number,
  document: CollectionSyllabusDocument,
): Promise<Record<string, string>> {
  const keyMap: Record<string, string> = {};
  for (const itemKey of Object.keys(document.items || {})) {
    let item: Zotero.Item | false | undefined;
    try {
      item = Zotero.Items.getByLibraryAndKey(libraryID, itemKey);
    } catch {
      item = false;
    }
    if (item && !item.deleted) {
      try {
        if (item.isRegularItem()) {
          continue;
        }
      } catch {
        continue;
      }
      const parent = regularParentItem(item);
      if (parent) {
        keyMap[itemKey] = parent.key;
        continue;
      }
    }
    const uri = itemUriForLibraryAndKey(libraryID, itemKey, item || undefined);
    if (!uri) {
      continue;
    }
    const survivor =
      (await survivorForReplacedUri(uri)) ||
      (item ? await survivorFromCollectionMates(item, uri) : null);
    if (
      survivor &&
      survivor.key !== itemKey &&
      survivor.libraryID === libraryID
    ) {
      keyMap[itemKey] = survivor.key;
    }
  }
  return keyMap;
}

function persistDocument(
  document: CollectionSyllabusDocument,
): CollectionSyllabusDocument {
  const padded = normalizeClassList({
    ...document,
    classes: { ...(document.classes || {}) },
  });
  const classes = { ...(padded.classes || {}) };
  const classOrder = [...(padded.classOrder || [])];
  const items: CollectionSyllabusDocument["items"] = {};
  for (const [itemKey, assignments] of Object.entries(padded.items || {})) {
    const persisted = assignments.map((assignment) =>
      persistAssignment(assignment, classes, classOrder),
    );
    if (persisted.length) {
      items[itemKey] = persisted;
    }
  }
  return normalizeClassList({
    ...padded,
    version: COLLECTION_SYLLABUS_DOCUMENT_VERSION,
    classes,
    classOrder,
    items,
  });
}

function snapshotOf(document: CollectionSyllabusDocument): string {
  return JSON.stringify(document);
}

/** Plugin sandbox global is a plain object; `structuredClone` is often missing. */
function cloneDocument<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function logSyllabusError(message: string, error: unknown): void {
  const detail =
    error instanceof Error
      ? `${error.name}: ${error.message}\n${error.stack || ""}`
      : String(error);
  try {
    ztoolkit.log(message, detail);
  } catch {
    // ztoolkit may be unavailable in the test runner sandbox.
  }
  try {
    Zotero.log(`${message} ${detail}`, "error");
  } catch {
    // Error console may be unavailable during shutdown.
  }
}

function setCacheEntry(
  ref: string,
  noteId: number | null,
  noteVersion: number,
  document: CollectionSyllabusDocument,
): CachedDocument {
  const normalized = normalizeClassList(document);
  const snapshot = snapshotOf(normalized);
  const existing = documentCache.get(ref);
  if (
    existing &&
    existing.noteId === noteId &&
    existing.noteVersion === noteVersion &&
    existing.snapshot === snapshot
  ) {
    return existing;
  }
  const entry: CachedDocument = {
    collectionRef: ref,
    noteId,
    noteVersion,
    document: normalized,
    snapshot,
  };
  documentCache.set(ref, entry);
  if (noteId !== null) {
    collectionRefByNoteId.set(noteId, ref);
  }
  documentGeneration++;
  notifyDocumentListeners();
  return entry;
}

function itemHasSyllabusTag(item: Zotero.Item): boolean | null {
  try {
    return item.hasTag(SYLLABUS_NOTE_TAG);
  } catch {
    // Tags often aren't loaded on collection children.
    return null;
  }
}

function isSyllabusNote(item: Zotero.Item): boolean {
  try {
    if (!item.isNote() || !item.isTopLevelItem()) {
      return false;
    }
  } catch {
    return false;
  }
  return itemHasSyllabusTag(item) === true;
}

function isLiveSyllabusNote(
  item: Zotero.Item,
  collection: Zotero.Collection,
): boolean {
  try {
    if (item.deleted || !item.isNote() || !item.isTopLevelItem()) {
      return false;
    }
    if (!item.getCollections().includes(collection.id)) {
      return false;
    }
    const tagged = itemHasSyllabusTag(item);
    // Cached notes may not have tags loaded; don't treat that as missing.
    return tagged !== false;
  } catch {
    return false;
  }
}

function isEmptyCollectionDocument(
  document: CollectionSyllabusDocument | null | undefined,
): boolean {
  if (!document) {
    return true;
  }
  return snapshotOf(document) === snapshotOf(emptyCollectionDocument());
}

/** Prefer the note when it parses. Do not union classes/items with the cache
 *  or a two-device edit can resurrect classes the note already deleted. */
export function documentForWrite(
  fromNote: CollectionSyllabusDocument | null,
  cached: CollectionSyllabusDocument | undefined,
): CollectionSyllabusDocument {
  if (fromNote) {
    return fromNote;
  }
  const cachedDoc =
    cached && !isEmptyCollectionDocument(cached) ? cached : null;
  return cachedDoc || emptyCollectionDocument();
}

export type IncomingNoteCache = {
  noteId: number | null;
  noteVersion: number;
  document: CollectionSyllabusDocument;
};

export type IncomingNoteDecision = "apply" | "ignore" | "keep-cache";

/**
 * Whether a note `modify` should replace the in-memory document.
 *
 * Better Notes treats both-sides-edited notes as a conflict instead of
 * dropping the incoming side (wiki: Note Synchronization). We cannot show a
 * merge UI, but we must not ignore a strictly newer parseable note while a
 * local write is in flight — that is how a sync-in edit disappears.
 *
 * During a write we still ignore empty/unparseable payloads so an echo of
 * our own saveTx cannot bump `noteVersion` and then hide the real note.
 */
export function shouldAdoptIncomingNote(options: {
  writeInFlight: boolean;
  cached: IncomingNoteCache | undefined;
  itemId: number;
  itemVersion: number;
  parsed: CollectionSyllabusDocument | null;
}): IncomingNoteDecision {
  const { writeInFlight, cached, itemId, itemVersion, parsed } = options;
  if (cached && cached.noteId === itemId && cached.noteVersion >= itemVersion) {
    return "ignore";
  }
  const parsedUsable = Boolean(
    parsed &&
    !(
      isEmptyCollectionDocument(parsed) &&
      cached &&
      !isEmptyCollectionDocument(cached.document)
    ),
  );
  if (writeInFlight) {
    if (parsedUsable && (!cached || itemVersion > cached.noteVersion)) {
      return "apply";
    }
    return "ignore";
  }
  if (!parsedUsable) {
    return "keep-cache";
  }
  return "apply";
}

function collectionNoteCandidates(
  collection: Zotero.Collection,
  includeDeleted = false,
): Zotero.Item[] {
  let children: Zotero.Item[];
  try {
    children = collection.getChildItems(false, includeDeleted);
  } catch (error) {
    ztoolkit.log("Error listing collection items for syllabus note:", error);
    return [];
  }
  return children.filter((item) => {
    try {
      if (!item.isNote() || !item.isTopLevelItem()) {
        return false;
      }
      return includeDeleted || !item.deleted;
    } catch {
      return false;
    }
  });
}

function looksLikeSyllabusNote(item: Zotero.Item): boolean {
  try {
    if (!item.isNote()) {
      return false;
    }
    // Personal reading-order notes also use the plugin-data heading.
    if (isPersonalReadingOrderNote(item)) {
      return false;
    }
    // Curriculum maps share the heading too; claiming one overwrites the map.
    if (isCurriculumNote(item)) {
      return false;
    }
    const tagged = itemHasSyllabusTag(item);
    if (tagged === true) {
      return true;
    }
    try {
      const title = item.getNoteTitle() || "";
      if (
        title === SYLLABUS_NOTE_TITLE ||
        title.startsWith(SYLLABUS_NOTE_TITLE)
      ) {
        return true;
      }
    } catch {
      // Title isn't required if the tag already matched.
    }
    const html = readItemNote(item);
    if (html.includes(CURRICULUM_PRE_ATTR)) {
      return false;
    }
    return (
      html.includes(SYLLABUS_NOTE_PRE_ATTR) ||
      html.includes(PLUGIN_JSON_HEADING)
    );
  } catch {
    return false;
  }
}

function isCurriculumNote(item: Zotero.Item): boolean {
  try {
    return item.hasTag(CURRICULUM_NOTE_TAG);
  } catch {
    return false;
  }
}

function findSyllabusNoteUncached(
  collection: Zotero.Collection,
  includeDeleted = false,
): Zotero.Item | null {
  const matches = collectionNoteCandidates(collection, includeDeleted).filter(
    (item) => looksLikeSyllabusNote(item),
  );
  if (matches.length === 0) {
    return null;
  }
  matches.sort((a, b) => a.id - b.id);
  return matches[0];
}

/** Re-read the collection note from Zotero; does not trust the in-memory cache. */
export function peekPersistedSyllabusDocument(
  collection: Zotero.Collection,
): CollectionSyllabusDocument | null {
  const note = findSyllabusNoteUncached(collection);
  if (!note) {
    return null;
  }
  try {
    return parseSyllabusNote(readItemNote(note));
  } catch (error) {
    ztoolkit.log("Error peeking persisted syllabus note:", error);
    return null;
  }
}

/**
 * Class ids that read as done: ticked in PRO, legacy `classes[].status`, or
 * every reading in the class ticked.
 */
function doneClassIdsForNote(
  document: CollectionSyllabusDocument,
  collection?: Zotero.Collection | null,
): Set<string> {
  const ids = new Set<string>();
  for (const [classId, meta] of Object.entries(document.classes || {})) {
    if (!classId) {
      continue;
    }
    if (
      collection
        ? isClassDone(collection, classId, document)
        : meta?.status === "done"
    ) {
      ids.add(classId);
    }
  }
  return ids;
}

/** Last done-class set per syllabus ref, so folder ✅ only re-syncs on change. */
const classFolderDoneSignatures = new Map<string, string>();
let classFolderDoneTimer: ReturnType<typeof setTimeout> | null = null;
let unsubscribeClassFolderDone: (() => void) | null = null;

function scheduleClassFolderDoneSync(): void {
  if (classFolderDoneTimer) {
    return;
  }
  classFolderDoneTimer = setTimeout(() => {
    classFolderDoneTimer = null;
    syncClassFolderDoneSuffixes();
  }, 250);
}

/** Rename class folders whose ✅ suffix is stale after reading progress changed. */
function syncClassFolderDoneSuffixes(): void {
  for (const collection of getAllCollections()) {
    const ref = collectionRefFromCollection(collection);
    const entry = documentCache.get(ref);
    if (!entry?.noteId || !shouldCreateSubcollections(entry.document)) {
      continue;
    }
    const signature = [...doneClassIdsForNote(entry.document, collection)]
      .sort()
      .join(",");
    if (classFolderDoneSignatures.get(ref) === signature) {
      continue;
    }
    classFolderDoneSignatures.set(ref, signature);
    let before: CollectionSyllabusDocument | null = null;
    enqueueClassFolderEnsure(collection, async () => {
      const cached = documentCache.get(ref)?.document;
      if (!cached || !shouldCreateSubcollections(cached)) {
        return;
      }
      before = cached;
      const doneClassIds = doneClassIdsForNote(cached, collection);
      const ensured = await ensureClassSubcollections(
        collection,
        cached,
        cached,
        doneClassIds,
      );
      rememberManagedSubcollections(collection, ensured, doneClassIds);
      return ensured;
    })
      .then((ensured) => {
        if (
          ensured &&
          before &&
          classSubcollectionKeysChanged(before, ensured)
        ) {
          return mutateCollectionDocument(collection, () => ensured).then(
            () => undefined,
          );
        }
      })
      .catch((error) => {
        ztoolkit.log("Error syncing class folder done suffix:", error);
      });
  }
}

async function noteHtmlForDocument(
  document: CollectionSyllabusDocument,
  collection?: Zotero.Collection | null,
): Promise<string> {
  try {
    return await serializeSyllabusNote(document, collection);
  } catch (error) {
    ztoolkit.log(
      "Error serializing readable syllabus note, using JSON fallback:",
      error,
    );
    return serializeSyllabusNoteFallback(document);
  }
}

async function persistSyllabusNote(
  note: Zotero.Item,
  collection: Zotero.Collection,
  html: string,
  fallbackHtml: string,
): Promise<Zotero.Item> {
  note.libraryID = collection.libraryID;

  // Zotero 8: create the item first. setNote/addToCollection/addTag on an
  // unsaved note are ignored or throw, which is why Add Class created nothing.
  if (!note.id) {
    await note.saveTx({ skipSelect: true });
  }

  try {
    note.setNote(html);
  } catch (error) {
    ztoolkit.log("setNote(html) failed, using JSON fallback:", error);
    note.setNote(fallbackHtml);
  }

  try {
    note.addToCollection(collection.id);
  } catch (error) {
    ztoolkit.log("addToCollection failed, trying collection.addItem:", error);
    if (note.id) {
      try {
        await collection.addItem(note.id);
      } catch (error2) {
        ztoolkit.log("collection.addItem failed:", error2);
      }
    }
  }

  try {
    note.addTag(SYLLABUS_NOTE_TAG);
  } catch (error) {
    ztoolkit.log("Error tagging syllabus note:", error);
  }

  await note.saveTx({ skipSelect: true });
  return note;
}

function detachNoteFromCache(noteId: number): void {
  const ref = collectionRefByNoteId.get(noteId);
  collectionRefByNoteId.delete(noteId);
  if (!ref) {
    return;
  }
  const cached = documentCache.get(ref);
  if (!cached || cached.noteId !== noteId) {
    return;
  }
  // Drop ghost syllabus state: the standalone note is primary.
  documentCache.set(ref, emptyCachedDocument(ref));
  documentGeneration++;
  notifyDocumentListeners();
  try {
    syllabusNoteDetachedHandler?.(ref);
  } catch (error) {
    Zotero.debug(`Syllabus note-detached handler error: ${String(error)}`);
  }
}

function resolveCollection(
  collectionId: CollectionIdentifier | Zotero.Collection,
): Zotero.Collection | null {
  try {
    if (
      collectionId &&
      typeof collectionId === "object" &&
      "id" in collectionId
    ) {
      return collectionId as Zotero.Collection;
    }
    const cached = getCachedCollection(collectionId as CollectionIdentifier);
    if (cached) {
      return cached;
    }
    if (typeof collectionId === "number") {
      return Zotero.Collections.get(collectionId) || null;
    }
    return null;
  } catch (error) {
    logSyllabusError("Error resolving collection for syllabus note:", error);
    return null;
  }
}

/**
 * Class folders are not syllabi; reads and writes go to the parent note.
 * Unmanaged nested collections keep their own document (or none).
 */
function managedClassFolderParent(
  collection: Zotero.Collection,
): Zotero.Collection | null {
  const mapped = parentCollectionForManagedId(collection.id);
  if (mapped) {
    return mapped;
  }
  if (!collection.parentID) {
    return null;
  }
  const parent: Zotero.Collection | false | undefined =
    getCachedCollectionById(collection.parentID) ||
    Zotero.Collections.get(collection.parentID);
  if (!parent) {
    return null;
  }
  const parentEntry = documentCache.get(collectionRefFromCollection(parent));
  if (!parentEntry) {
    return null;
  }
  const classes = parentEntry.document.classes || {};
  for (const [classId, meta] of Object.entries(classes)) {
    if (!meta) {
      continue;
    }
    const classNumber =
      getClassNumberById(classes, classId, parentEntry.document.classOrder) ??
      meta.number;
    if (
      meta.subcollectionKey === collection.key ||
      (classNumber != null &&
        classFolderNameMatches(
          parentEntry.document,
          meta,
          collection.name,
          classNumber,
          isClassDone(parent, classId, parentEntry.document),
        ))
    ) {
      return parent;
    }
  }
  return null;
}

export function resolveSyllabusRoot(
  collection: Zotero.Collection,
): Zotero.Collection {
  // Reading schedule folders are never syllabi and must not inherit a parent note.
  if (getReadingScheduleCollectionContext(collection.id)) {
    return collection;
  }
  // A nested collection with its own note is an independent syllabus.
  if (
    documentCache.get(collectionRefFromCollection(collection))?.noteId != null
  ) {
    return collection;
  }
  const managedParent = managedClassFolderParent(collection);
  if (managedParent) {
    return managedParent;
  }
  return collection;
}

function resolveSyllabusCollection(
  collectionId: CollectionIdentifier | Zotero.Collection,
): Zotero.Collection | null {
  const collection = resolveCollection(collectionId);
  return collection ? resolveSyllabusRoot(collection) : null;
}

export type ClassSubcollectionContext = {
  parent: Zotero.Collection;
  classId: string | null;
  classNumber: number | null;
};

/** If this collection is a folder under a syllabus, return the parent (and class when known). */
export function getClassSubcollectionContext(
  collectionId: CollectionIdentifier | Zotero.Collection,
): ClassSubcollectionContext | null {
  const collection = resolveCollection(collectionId);
  if (!collection) {
    return null;
  }
  if (
    documentCache.get(collectionRefFromCollection(collection))?.noteId != null
  ) {
    return null;
  }
  const parent = resolveSyllabusRoot(collection);
  if (parent.id === collection.id) {
    return null;
  }
  const document = loadDocumentForCollection(parent).document;
  const classes = document.classes || {};
  for (const [classId, meta] of Object.entries(classes)) {
    if (!meta) {
      continue;
    }
    const classNumber =
      getClassNumberById(classes, classId, document.classOrder) ?? meta.number;
    if (
      meta.subcollectionKey === collection.key ||
      (classNumber != null &&
        classFolderNameMatches(
          document,
          meta,
          collection.name,
          classNumber,
          isClassDone(parent, classId, document),
        ))
    ) {
      rememberManagedClassFolder(collection, parent);
      return { parent, classId, classNumber: classNumber ?? null };
    }
  }
  return null;
}

registerManagedClassFolderCheck((collectionId) => {
  const context = getClassSubcollectionContext(collectionId);
  return context != null && context.classNumber != null;
});

registerSyllabusRootCheck((collectionId) => {
  if (getReadingScheduleCollectionContext(collectionId)) {
    return false;
  }
  const collection = resolveCollection(collectionId);
  if (!collection) {
    return false;
  }
  return (
    documentCache.get(collectionRefFromCollection(collection))?.noteId != null
  );
});

function parseDocumentFromNote(
  note: Zotero.Item,
  fallback?: CollectionSyllabusDocument,
): CollectionSyllabusDocument {
  try {
    return (
      parseSyllabusNote(readItemNote(note)) ||
      fallback ||
      emptyCollectionDocument()
    );
  } catch (error) {
    ztoolkit.log("Error parsing syllabus note during cache load:", error);
    return fallback || emptyCollectionDocument();
  }
}

function findLoadedSyllabusNote(
  collection: Zotero.Collection,
): Zotero.Item | null {
  const matches = collectionNoteCandidates(collection).filter((item) =>
    looksLikeSyllabusNote(item),
  );
  if (matches.length === 0) {
    return null;
  }
  matches.sort((a, b) => a.id - b.id);
  return matches[0];
}

function loadDocumentForCollection(
  collection: Zotero.Collection,
): CachedDocument {
  const ref = collectionRefFromCollection(collection);
  const cached = documentCache.get(ref);
  if (cached && isDocumentWriteInFlight(ref)) {
    return cached;
  }
  if (cached?.noteId != null) {
    const note =
      getCachedItem(cached.noteId) || Zotero.Items.get(cached.noteId) || null;
    if (note && isLiveSyllabusNote(note, collection)) {
      const cacheIsUsable =
        note.version <= cached.noteVersion &&
        (!isEmptyCollectionDocument(cached.document) ||
          cached.skipReparseUntilVersion === note.version);
      if (cacheIsUsable) {
        return cached;
      }
      let parsed: CollectionSyllabusDocument | null = null;
      try {
        parsed = parseSyllabusNote(readItemNote(note));
      } catch (error) {
        ztoolkit.log("Error re-reading syllabus note:", error);
      }
      if (parsed && !isEmptyCollectionDocument(parsed)) {
        return setCacheEntry(ref, note.id, note.version, parsed);
      }
      // Keep a non-empty in-memory document if Zotero rewrote note HTML.
      if (!isEmptyCollectionDocument(cached.document)) {
        cached.noteVersion = note.version;
        return cached;
      }
      cached.noteVersion = note.version;
      cached.skipReparseUntilVersion = note.version;
      return cached;
    } else {
      detachNoteFromCache(cached.noteId);
    }
  }

  if (cached && !isEmptyCollectionDocument(cached.document)) {
    return cached;
  }

  // Confirmed miss: returning a new empty setCacheEntry() here used to bump
  // documentGeneration on every ItemPane read, which retriggered
  // useSyllabusDocumentGeneration in a tight loop (100% CPU).
  if (cached && cached.noteId == null && itemDataReady) {
    return cached;
  }

  const note = findLoadedSyllabusNote(collection);
  if (!note) {
    // Collection children are empty until item data is loaded. Caching a miss
    // here would permanently hide syllabus notes (and class-folder icons).
    if (!itemDataReady) {
      return emptyCachedDocument(ref);
    }
    return setCacheEntry(ref, null, 0, emptyCollectionDocument());
  }
  return setCacheEntry(ref, note.id, note.version, parseDocumentFromNote(note));
}

export function getCollectionDocument(
  collectionId: CollectionIdentifier | Zotero.Collection,
): CollectionSyllabusDocument {
  const collection = resolveSyllabusCollection(collectionId);
  if (!collection) {
    return emptyCollectionDocument();
  }
  return loadDocumentForCollection(collection).document;
}

/**
 * Synchronously update the in-memory document cache and notify listeners.
 * Use before a slow `mutateCollectionDocument` so the UI can paint the new
 * order/metadata immediately while the note write continues in the background.
 */
export function patchCollectionDocumentOptimistic(
  collectionId: CollectionIdentifier | Zotero.Collection,
  mutator: (document: CollectionSyllabusDocument) => CollectionSyllabusDocument,
): void {
  const collection = resolveSyllabusCollection(collectionId);
  if (!collection) {
    return;
  }
  if (!collectionLibraryIsEditable(collection)) {
    return;
  }
  const ref = collectionRefFromCollection(collection);
  const entry = loadDocumentForCollection(collection);
  const next = persistDocument(mutator(cloneDocument(entry.document)));
  setCacheEntry(ref, entry.noteId, entry.noteVersion, next);
}

/** Optimistic cache update for class / unnumbered item order. */
export function applyClassItemOrderOptimistic(
  collectionId: CollectionIdentifier | Zotero.Collection,
  classNumber: number | null,
  itemIds: string[],
): void {
  patchCollectionDocumentOptimistic(collectionId, (document) => {
    if (classNumber === null) {
      return {
        ...document,
        unnumberedOrder: itemIds.length > 0 ? itemIds : undefined,
      };
    }
    return {
      ...document,
      classes: mergeNumberKeyedClasses(
        document.classes,
        { [String(classNumber)]: { itemOrder: itemIds } },
        document.classOrder,
      ),
    };
  });
}

/** Optimistic cache update for further-reading item.key order. */
export function applyFurtherReadingOrderOptimistic(
  collectionId: CollectionIdentifier | Zotero.Collection,
  itemKeys: string[],
): void {
  patchCollectionDocumentOptimistic(collectionId, (document) => ({
    ...document,
    furtherReadingOrder: itemKeys.length > 0 ? itemKeys : undefined,
  }));
}

/** Optimistic cache update for one item's syllabus assignments. */
export function applyItemAssignmentsOptimistic(
  collectionId: CollectionIdentifier | Zotero.Collection,
  itemKey: string,
  assignments: ItemSyllabusAssignment[],
): void {
  patchCollectionDocumentOptimistic(collectionId, (document) => {
    const items = { ...document.items };
    if (!assignments.length) {
      delete items[itemKey];
    } else {
      items[itemKey] = assignments;
    }
    return { ...document, items };
  });
}

/** How many assignments currently use this priority id. */
export function countAssignmentsWithPriority(
  document: CollectionSyllabusDocument,
  priorityId: string,
): number {
  let count = 0;
  for (const assignments of Object.values(document.items || {})) {
    for (const assignment of assignments || []) {
      if (assignment.priority === priorityId) {
        count += 1;
      }
    }
  }
  return count;
}

/**
 * Remove a priority from the list and remaps assignments that used it.
 * Pass `remapToPriorityId: null` to clear those assignments' priority.
 */
export async function deletePriorityAndRemapAssignments(
  collectionId: CollectionIdentifier | Zotero.Collection,
  priorityId: string,
  remapToPriorityId: string | null,
): Promise<CollectionSyllabusDocument> {
  return mutateCollectionDocument(
    collectionId,
    (document) => {
      const priorities = (document.priorities || [])
        .filter((p) => p.id !== priorityId)
        .map((p, index) => ({ ...p, order: index + 1 }));

      const items: CollectionSyllabusDocument["items"] = {};
      for (const [itemKey, assignments] of Object.entries(
        document.items || {},
      )) {
        items[itemKey] = (assignments || []).map((assignment) => {
          if (assignment.priority !== priorityId) {
            return assignment;
          }
          return {
            ...assignment,
            priority: remapToPriorityId ?? undefined,
          };
        });
      }

      return {
        ...document,
        priorities,
        items,
      };
    },
    { createNote: "prompt" },
  );
}

/**
 * Replace the priorities list and remap assignments whose priority id is no
 * longer present. `remaps` maps removed id → new id (or null to clear).
 * Any removed id missing from `remaps` is cleared.
 */
export function applyPriorityListReplacement(
  document: CollectionSyllabusDocument,
  nextPriorities: Priority[],
  remaps: ReadonlyMap<string, string | null> = new Map(),
): CollectionSyllabusDocument {
  const priorities = nextPriorities.map((p, index) => ({
    ...p,
    order: index + 1,
  }));
  const nextIds = new Set(priorities.map((p) => p.id));

  const items: CollectionSyllabusDocument["items"] = {};
  for (const [itemKey, assignments] of Object.entries(document.items || {})) {
    items[itemKey] = (assignments || []).map((assignment) => {
      const current = assignment.priority;
      if (!current || nextIds.has(current)) {
        return assignment;
      }
      const target = remaps.has(current) ? remaps.get(current) : null;
      return {
        ...assignment,
        priority: target ?? undefined,
      };
    });
  }

  return {
    ...document,
    priorities,
    items,
  };
}

/**
 * Replace this syllabus's priorities and remap orphaned assignments in one write.
 */
export async function replacePrioritiesAndRemapAssignments(
  collectionId: CollectionIdentifier | Zotero.Collection,
  nextPriorities: Priority[],
  remaps: ReadonlyMap<string, string | null> = new Map(),
): Promise<CollectionSyllabusDocument> {
  return mutateCollectionDocument(
    collectionId,
    (document) =>
      applyPriorityListReplacement(document, nextPriorities, remaps),
    { createNote: "prompt" },
  );
}

export function getCollectionDocumentSnapshot(
  collectionId: CollectionIdentifier | Zotero.Collection,
): string {
  const collection = resolveSyllabusCollection(collectionId);
  if (!collection) {
    return snapshotOf(emptyCollectionDocument());
  }
  return loadDocumentForCollection(collection).snapshot;
}

export function getSyllabusNoteId(
  collectionId: CollectionIdentifier | Zotero.Collection,
): number | null {
  const collection = resolveSyllabusCollection(collectionId);
  if (!collection) {
    return null;
  }
  return loadDocumentForCollection(collection).noteId;
}

export function getDocumentGeneration(): number {
  return documentGeneration;
}

function ensureIndex(): void {
  if (indexBuilt) {
    return;
  }
  for (const collection of getAllCollections()) {
    try {
      loadDocumentForCollection(collection);
    } catch (error) {
      ztoolkit.log("Error loading collection syllabus document:", error);
    }
  }
  indexBuilt = true;
}

async function rebuildDocumentIndex(): Promise<void> {
  await waitForLibraryItemData();
  try {
    pruneStaleCollectionPrefs();
  } catch (error) {
    ztoolkit.log("Error pruning stale collection prefs:", error);
  }
  const notesToPatch: Zotero.Collection[] = [];
  for (const collection of getAllCollections()) {
    try {
      const note = findSyllabusNoteUncached(collection);
      if (!note) {
        continue;
      }
      const html = readItemNote(note);
      let parsed: CollectionSyllabusDocument | null = null;
      try {
        parsed = parseSyllabusNote(html);
      } catch {
        parsed = null;
      }
      const ref = collectionRefFromCollection(collection);
      if (isDocumentWriteInFlight(ref)) {
        continue;
      }
      const cached = documentCache.get(ref);
      if (
        parsed &&
        !(
          isEmptyCollectionDocument(parsed) &&
          cached &&
          !isEmptyCollectionDocument(cached.document)
        )
      ) {
        setCacheEntry(ref, note.id, note.version, parsed);
        if (noteNeedsFormatPatch(html, parsed)) {
          notesToPatch.push(collection);
        }
      } else if (cached) {
        cached.noteId = note.id;
        cached.noteVersion = note.version;
        collectionRefByNoteId.set(note.id, ref);
      } else if (parsed) {
        setCacheEntry(ref, note.id, note.version, parsed);
        if (noteNeedsFormatPatch(html, parsed)) {
          notesToPatch.push(collection);
        }
      }
    } catch (error) {
      ztoolkit.log("Error indexing syllabus note:", error);
    }
  }
  indexBuilt = true;
  documentGeneration++;
  notifyDocumentListeners();
  const mergeKeyMaps = new Map<number, Record<string, string>>();
  for (const collection of getAllCollections()) {
    const ref = collectionRefFromCollection(collection);
    const entry = documentCache.get(ref);
    if (!entry?.noteId || isDocumentWriteInFlight(ref)) {
      continue;
    }
    try {
      const keyMap = await mergedKeyMapForOrphanedKeys(
        collection.libraryID,
        entry.document,
      );
      const missing = missingDocumentItemKeys(
        entry.document,
        collection.libraryID,
      );
      if (!Object.keys(keyMap).length && !missing.length) {
        continue;
      }
      if (Object.keys(keyMap).length) {
        mergeKeyMaps.set(collection.id, keyMap);
      }
      if (!notesToPatch.some((candidate) => candidate.id === collection.id)) {
        notesToPatch.push(collection);
      }
    } catch (error) {
      ztoolkit.log("Error resolving merged item keys in syllabus note:", error);
    }
  }
  const patchedIds = new Set(notesToPatch.map((collection) => collection.id));
  for (const collection of notesToPatch) {
    try {
      const keyMap = mergeKeyMaps.get(collection.id);
      await mutateCollectionDocument(collection, (document) => {
        const remapped = keyMap
          ? remapDocumentItemKeysByMap(document, keyMap)
          : document;
        return omitDocumentItemKeys(
          remapped,
          missingDocumentItemKeys(remapped, collection.libraryID),
        );
      });
    } catch (error) {
      ztoolkit.log("Error patching syllabus note format:", error);
    }
  }
  for (const collection of getAllCollections()) {
    const entry = documentCache.get(collectionRefFromCollection(collection));
    if (!entry?.noteId) {
      continue;
    }
    const hasClasses = Object.keys(entry.document.classes || {}).length > 0;
    if (!hasClasses && collection.getChildCollections().length === 0) {
      continue;
    }
    try {
      const doneClassIds = doneClassIdsForNote(entry.document, collection);
      rememberManagedSubcollections(collection, entry.document, doneClassIds);
      if (
        patchedIds.has(collection.id) ||
        !shouldCreateSubcollections(entry.document)
      ) {
        continue;
      }
      const ensured = await enqueueClassFolderEnsure(collection, () =>
        ensureClassSubcollections(
          collection,
          entry.document,
          entry.document,
          doneClassIds,
        ),
      );
      if (!ensured) {
        continue;
      }
      if (classSubcollectionKeysChanged(entry.document, ensured)) {
        await mutateCollectionDocument(collection, () => ensured);
      } else {
        await enqueueClassSubcollectionItemSync(collection, ensured);
      }
    } catch (error) {
      ztoolkit.log("Error syncing class subcollections:", error);
    }
  }
  try {
    await enqueueReadingScheduleCollectionSync(
      collectDesiredReadingScheduleItems,
      { immediate: true },
    );
  } catch (error) {
    ztoolkit.log("Error syncing reading schedule collection:", error);
  }
  refreshManagedCollectionTrees();
}

export function getSyllabusCollectionDictionary(): SettingsCollectionDictionaryData {
  ensureIndex();
  const result: SettingsCollectionDictionaryData = {};
  for (const [ref, entry] of documentCache.entries()) {
    if (entry.noteId === null && isEmptyCollectionDocument(entry.document)) {
      continue;
    }
    result[ref] = metadataFromDocument(entry.document);
  }
  return result;
}

export type CreateNotePolicy = "never" | "legacy" | "prompt" | "always";

export function collectionHasSyllabusNote(
  collectionId: CollectionIdentifier | Zotero.Collection,
): boolean {
  const collection = resolveSyllabusCollection(collectionId);
  if (!collection) {
    return false;
  }
  return findSyllabusNoteUncached(collection) != null;
}

function collectionHasLegacySyllabusPref(
  collection: Zotero.Collection,
): boolean {
  let raw: unknown;
  try {
    raw = Zotero.Prefs.get(`${config.prefsPrefix}.collectionMetadata`, true);
  } catch {
    return false;
  }
  if (raw === undefined || raw === null || raw === "") {
    return false;
  }
  let parsed: Record<string, unknown>;
  if (typeof raw === "object" && !Array.isArray(raw)) {
    parsed = raw as Record<string, unknown>;
  } else if (typeof raw === "string") {
    try {
      const value = JSON.parse(raw);
      if (!value || typeof value !== "object" || Array.isArray(value)) {
        return false;
      }
      parsed = value as Record<string, unknown>;
    } catch {
      return false;
    }
  } else {
    return false;
  }
  return (
    prefEntryHasConfiguredClasses(parsed[String(collection.id)]) ||
    prefEntryHasConfiguredClasses(
      parsed[`${collection.libraryID}:${collection.key}`],
    )
  );
}

function prefEntryHasConfiguredClasses(value: unknown): boolean {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }
  const classes = (value as { classes?: unknown }).classes;
  if (!classes || typeof classes !== "object" || Array.isArray(classes)) {
    return false;
  }
  return Object.keys(classes).length > 0;
}

function confirmTurnIntoSyllabus(collection: Zotero.Collection): boolean {
  const name = collection.name || "this collection";
  return confirmPrompt(
    getString("enable-syllabus-title"),
    getString("enable-syllabus-message", { args: { name } }),
  );
}

function mayCreateSyllabusNote(
  collection: Zotero.Collection,
  createNote: CreateNotePolicy,
): boolean {
  if (isManagedReadingScheduleCollection(collection.id)) {
    return false;
  }
  if (createNote === "never") {
    return false;
  }
  if (createNote === "always") {
    return true;
  }
  if (collectionHasLegacySyllabusPref(collection)) {
    return true;
  }
  if (createNote === "prompt") {
    return confirmTurnIntoSyllabus(collection);
  }
  return false;
}

async function getSyllabusNoteForWrite(
  collection: Zotero.Collection,
  createNote: CreateNotePolicy,
): Promise<{ note: Zotero.Item; created: boolean } | null> {
  const live = findSyllabusNoteUncached(collection);
  if (live) {
    return { note: live, created: false };
  }

  // Trashing the standalone note disables the syllabus. Do not un-trash on
  // incidental writes (legacy prefs sync, absorb, remap). Only restore when
  // the user explicitly re-enables (prompt) or import/tour forces a note (always).
  const trashed = findSyllabusNoteUncached(collection, true);
  if (trashed) {
    if (createNote !== "always" && createNote !== "prompt") {
      return null;
    }
    if (!mayCreateSyllabusNote(collection, createNote)) {
      return null;
    }
    try {
      trashed.deleted = false;
    } catch (error) {
      ztoolkit.log("Error restoring trashed syllabus note:", error);
    }
    return { note: trashed, created: false };
  }

  if (!mayCreateSyllabusNote(collection, createNote)) {
    return null;
  }

  const note = new Zotero.Item("note");
  note.libraryID = collection.libraryID;
  return { note, created: true };
}

/**
 * Make this collection a syllabus if the user agrees (or a legacy pref exists).
 * No-op when a note is already present.
 */
export async function ensureSyllabusNoteForUser(
  collectionId: CollectionIdentifier | Zotero.Collection,
): Promise<boolean> {
  const collection = resolveCollection(collectionId);
  if (!collection) {
    return false;
  }
  // Reading schedule folders are not syllabi — Checklist view renders the
  // schedule (root) or a day page (date folder). Return true so that mode
  // can open without creating a note.
  if (isManagedReadingScheduleCollection(collection.id)) {
    return true;
  }
  const syllabusCollection = resolveSyllabusRoot(collection);
  if (isManagedReadingScheduleCollection(syllabusCollection.id)) {
    return true;
  }
  if (findSyllabusNoteUncached(syllabusCollection)) {
    return true;
  }
  await mutateCollectionDocument(syllabusCollection, (document) => document, {
    createNote: "prompt",
  });
  if (!findSyllabusNoteUncached(syllabusCollection)) {
    return false;
  }
  try {
    const items = syllabusCollection.getChildItems().filter((item) => {
      try {
        return item.isRegularItem();
      } catch {
        return false;
      }
    });
    if (items.length > 0) {
      await absorbSyllabusExtraFromItems(items);
    }
  } catch (error) {
    ztoolkit.log("Error absorbing Extra after enabling syllabus:", error);
  }
  return true;
}

function isDocumentWriteInFlight(ref: string): boolean {
  return documentWrites.isInFlight(ref);
}

/** Pick up a note version that landed while mutateCollectionDocument was running. */
function reconcileCachedNoteWithLive(ref: string, note: Zotero.Item): void {
  const live = (note.id && Zotero.Items.get(note.id)) || note;
  let parsed: CollectionSyllabusDocument | null = null;
  try {
    parsed = parseSyllabusNote(readItemNote(live));
  } catch (error) {
    ztoolkit.log("Error re-reading syllabus note after write:", error);
  }
  const cached = documentCache.get(ref);
  if (
    shouldAdoptIncomingNote({
      writeInFlight: true,
      cached,
      itemId: live.id,
      itemVersion: live.version,
      parsed,
    }) !== "apply" ||
    !parsed
  ) {
    return;
  }
  ztoolkit.log(
    "Adopting a newer syllabus note that landed during write",
    ref,
    live.version,
  );
  setCacheEntry(ref, live.id, live.version, parsed);
}

function enqueueWrite<T>(key: string, task: () => Promise<T>): Promise<T> {
  return documentWrites.enqueue(key, task);
}

export async function mutateCollectionDocument(
  collectionId: CollectionIdentifier | Zotero.Collection,
  mutator: (document: CollectionSyllabusDocument) => CollectionSyllabusDocument,
  options: { createNote?: CreateNotePolicy } = {},
): Promise<CollectionSyllabusDocument> {
  const collection = resolveSyllabusCollection(collectionId);
  if (!collection) {
    ztoolkit.log("Cannot save syllabus: collection not found", collectionId);
    return emptyCollectionDocument();
  }
  const ref = collectionRefFromCollection(collection);
  if (!collectionLibraryIsEditable(collection)) {
    ztoolkit.log(
      "Skipping syllabus write; library is not editable",
      collection.id,
    );
    return documentCache.get(ref)?.document || emptyCollectionDocument();
  }

  return enqueueWrite(ref, async () => {
    try {
      const got = await getSyllabusNoteForWrite(
        collection,
        options.createNote ?? "legacy",
      );
      if (!got) {
        try {
          ztoolkit.log(
            "Skipping syllabus write; collection is not a syllabus",
            collection.id,
          );
        } catch {
          // ztoolkit may be unavailable in the test runner sandbox.
        }
        return documentCache.get(ref)?.document || emptyCollectionDocument();
      }
      const { note, created } = got;
      const cached = documentCache.get(ref);
      let fromNote: CollectionSyllabusDocument | null = null;
      if (!created) {
        try {
          const existingHtml = readItemNote(note);
          fromNote = parseSyllabusNote(existingHtml);
          if (!fromNote && isUnsupportedFutureNote(existingHtml)) {
            ztoolkit.log(
              "Refusing to overwrite a newer syllabus note that this plugin cannot parse",
              collection.id,
            );
            return (
              documentCache.get(ref)?.document || emptyCollectionDocument()
            );
          }
        } catch (error) {
          ztoolkit.log("Error reading existing syllabus note:", error);
        }
      }
      // Prefer non-empty cache so optimistic patches (and earlier writes still
      // in the serialize queue) are not wiped by re-parsing lagging note HTML.
      // `documentForWrite` still applies when the cache is empty / missing.
      const current =
        cached && !isEmptyCollectionDocument(cached.document)
          ? cloneDocument(cached.document)
          : documentForWrite(fromNote, cached?.document);
      const mutated = persistDocument(mutator(cloneDocument(current)));
      const nextResult = CollectionSyllabusDocumentSchema.safeParse({
        ...mutated,
        version: COLLECTION_SYLLABUS_DOCUMENT_VERSION,
      });
      if (!nextResult.success) {
        ztoolkit.log(
          "Invalid syllabus document after mutation:",
          nextResult.error,
        );
      }
      let next = withUnrecognizedDocumentFields(
        nextResult.success ? nextResult.data : mutated,
        current,
      );
      if (created) {
        // Materialise global priority defaults into brand-new syllabi so each
        // note gets its own copy. Skip when the mutator already set priorities
        // (e.g. import), so we don't clobber an incoming list.
        const mutatorSetPriorities =
          JSON.stringify(mutated.priorities ?? null) !==
          JSON.stringify(current.priorities ?? null);
        // Gallery “Add a description…” lives on the Personal Reading Order
        // note — seed the syllabus blurb from it when turning a gallery into
        // a syllabus so the user does not retype.
        const galleryDescription =
          getPersonalReadingOrderDescription(collection).trim();
        const hasSyllabusDescription = !!(
          next.description && String(next.description).trim()
        );
        next = {
          ...next,
          priorities: mutatorSetPriorities
            ? next.priorities
            : clonePriorities(getGlobalDefaultPriorities()),
          createSubcollections:
            next.createSubcollections === undefined
              ? false
              : next.createSubcollections,
          ...(galleryDescription && !hasSyllabusDescription
            ? { description: galleryDescription }
            : {}),
        };
      }
      setCacheEntry(ref, note.id || null, note.version || 0, next);
      try {
        const doneClassIds = doneClassIdsForNote(next, collection);
        const ensured = await enqueueClassFolderEnsure(collection, () =>
          ensureClassSubcollections(collection, next, current, doneClassIds),
        );
        if (ensured) {
          next = ensured;
          if (classSubcollectionKeysChanged(current, ensured)) {
            refreshManagedCollectionTrees();
          }
        }
        rememberManagedSubcollections(collection, next, doneClassIds);
        setCacheEntry(ref, note.id || null, note.version || 0, next);
      } catch (error) {
        ztoolkit.log("Error ensuring class subcollections:", error);
      }
      const html = await noteHtmlForDocument(next, collection);
      const fallbackHtml = serializeSyllabusNoteFallback(next);
      setCacheEntry(ref, note.id || null, note.version || 0, next);
      const saved = await persistSyllabusNote(
        note,
        collection,
        html,
        fallbackHtml,
      );
      setCacheEntry(ref, saved.id, saved.version, next);
      try {
        await enqueueClassSubcollectionItemSync(collection, next);
      } catch (error) {
        ztoolkit.log("Error syncing class subcollection items:", error);
      }
      enqueueReadingScheduleCollectionSync(
        collectDesiredReadingScheduleItems,
      ).catch((error) => {
        ztoolkit.log("Error syncing reading schedule collection:", error);
      });
      reconcileCachedNoteWithLive(ref, saved);
      return next;
    } catch (error) {
      logSyllabusError("Error saving syllabus note:", error);
      return documentCache.get(ref)?.document || emptyCollectionDocument();
    }
  });
}

export async function setCollectionDocumentMetadata(
  collectionId: CollectionIdentifier | Zotero.Collection,
  metadata: SettingsSyllabusMetadata,
  options: { createNote?: CreateNotePolicy } = {},
): Promise<CollectionSyllabusDocument> {
  return mutateCollectionDocument(
    collectionId,
    (document) => ({
      ...document,
      ...metadata,
      version: COLLECTION_SYLLABUS_DOCUMENT_VERSION,
      classes: mergeNumberKeyedClasses(
        document.classes,
        metadata.classes,
        document.classOrder,
      ),
      items: document.items,
      createSubcollections:
        metadata.createSubcollections !== undefined
          ? metadata.createSubcollections
          : document.createSubcollections,
    }),
    { createNote: options.createNote ?? "prompt" },
  );
}

/**
 * Apply a partial metadata patch against the queued current document.
 * Only provided fields are written — avoids stale full-snapshot overwrites.
 */
export async function patchCollectionDocumentMetadata(
  collectionId: CollectionIdentifier | Zotero.Collection,
  patch: Partial<SettingsSyllabusMetadata>,
  options: { createNote?: CreateNotePolicy } = {},
): Promise<CollectionSyllabusDocument> {
  return mutateCollectionDocument(
    collectionId,
    (document) => {
      const next: CollectionSyllabusDocument = {
        ...document,
        version: COLLECTION_SYLLABUS_DOCUMENT_VERSION,
        items: document.items,
      };

      if (patch.description !== undefined) {
        next.description = patch.description;
      }
      if (patch.institution !== undefined) {
        next.institution = patch.institution;
      }
      if (patch.courseCode !== undefined) {
        next.courseCode = patch.courseCode;
      }
      if (patch.nomenclature !== undefined) {
        next.nomenclature = patch.nomenclature;
      }
      if (patch.priorities !== undefined) {
        next.priorities = patch.priorities;
      }
      if (patch.locked !== undefined) {
        next.locked = patch.locked;
      }
      if (patch.links !== undefined) {
        next.links = patch.links;
      }
      if (patch.cslStyle !== undefined) {
        next.cslStyle = patch.cslStyle;
      }
      if (patch.createSubcollections !== undefined) {
        next.createSubcollections = patch.createSubcollections;
      }
      if (patch.classes !== undefined) {
        next.classes = mergeNumberKeyedClasses(
          document.classes,
          patch.classes,
          document.classOrder,
        );
      }

      return next;
    },
    { createNote: options.createNote ?? "prompt" },
  );
}

export async function setItemAssignmentsInDocument(
  collectionId: CollectionIdentifier | Zotero.Collection,
  itemKey: string,
  assignments: ItemSyllabusAssignment[],
): Promise<CollectionSyllabusDocument> {
  return mutateCollectionDocument(
    collectionId,
    (document) => {
      const items = { ...document.items };
      if (!assignments.length) {
        delete items[itemKey];
      } else {
        items[itemKey] = assignments;
      }
      return { ...document, items };
    },
    { createNote: "prompt" },
  );
}

export async function mergeItemAssignmentsInDocument(
  collectionId: CollectionIdentifier | Zotero.Collection,
  updates: Record<string, ItemSyllabusAssignment[]>,
): Promise<CollectionSyllabusDocument> {
  return mutateCollectionDocument(collectionId, (document) => ({
    ...document,
    items: { ...document.items, ...updates },
  }));
}

function parseCollectionItemId(id: number | string): number | null {
  if (typeof id === "number") {
    return id;
  }
  const parts = String(id).split("-");
  const itemId = parseInt(parts[parts.length - 1], 10);
  return Number.isNaN(itemId) ? null : itemId;
}

function parseCollectionItemCollectionId(id: number | string): number | null {
  if (typeof id === "number") {
    return null;
  }
  const dash = String(id).indexOf("-");
  if (dash <= 0) {
    return null;
  }
  const collectionId = parseInt(String(id).slice(0, dash), 10);
  return Number.isNaN(collectionId) ? null : collectionId;
}

function collectDesiredReadingScheduleItems(): ReturnType<
  typeof buildReadingScheduleDesiredByLibrary
> {
  const sources: ReadingScheduleSource[] = [];
  for (const [ref, entry] of documentCache.entries()) {
    if (!entry.noteId) {
      continue;
    }
    const colon = ref.indexOf(":");
    if (colon <= 0) {
      continue;
    }
    const entryLibraryID = parseInt(ref.slice(0, colon), 10);
    if (Number.isNaN(entryLibraryID)) {
      continue;
    }
    const entryKey = ref.slice(colon + 1);
    if (entryKey && isManagedReadingScheduleRootKey(entryLibraryID, entryKey)) {
      continue;
    }
    sources.push({
      libraryID: entryLibraryID,
      document: entry.document,
    });
  }
  return buildReadingScheduleDesiredByLibrary(sources);
}

function restoreManagedSubcollectionItems(collectionId: number): void {
  const parent = parentCollectionForManagedId(collectionId);
  if (parent) {
    const document = documentCache.get(
      collectionRefFromCollection(parent),
    )?.document;
    if (document) {
      enqueueClassSubcollectionItemSync(parent, document);
    }
  }
  restoreReadingScheduleCollectionItems(
    collectionId,
    collectDesiredReadingScheduleItems,
  );
}

function handleManagedCollectionChange(
  event: string,
  ids: (number | string)[],
): void {
  for (const id of ids) {
    const collectionId = typeof id === "number" ? id : parseInt(String(id), 10);
    if (Number.isNaN(collectionId)) {
      continue;
    }
    if (event === "delete" || event === "trash") {
      const parent = parentCollectionForManagedId(collectionId);
      if (!parent) {
        continue;
      }
      const parentRef = collectionRefFromCollection(parent);
      if (
        isClassFolderSyncHeld(parent.id) ||
        isDocumentWriteInFlight(parentRef)
      ) {
        // We deleted this folder from ensureClassSubcollections. Nested
        // mutateCollectionDocument would wait on the in-flight write.
        forgetManagedSubcollection(collectionId);
        continue;
      }
      const cached = documentCache.get(parentRef)?.document;
      if (!cached || !shouldCreateSubcollections(cached)) {
        forgetManagedSubcollection(collectionId);
        continue;
      }
      mutateCollectionDocument(parent, (document) =>
        clearStaleSubcollectionKey(document, collectionId),
      ).catch((error) => {
        ztoolkit.log("Error recreating class subcollection:", error);
      });
      continue;
    }
    if (event !== "modify") {
      continue;
    }
    const parent = parentCollectionForManagedId(collectionId);
    if (!parent) {
      continue;
    }
    const parentRef = collectionRefFromCollection(parent);
    const cachedForModify = documentCache.get(parentRef)?.document;
    if (
      !cachedForModify ||
      !shouldCreateSubcollections(cachedForModify) ||
      isClassFolderSyncHeld(parent.id) ||
      isDocumentWriteInFlight(parentRef)
    ) {
      continue;
    }
    enqueueClassFolderEnsure(parent, async () => {
      if (
        isClassFolderSyncHeld(parent.id) ||
        isDocumentWriteInFlight(parentRef)
      ) {
        return;
      }
      const cached = documentCache.get(parentRef)?.document;
      if (!cached) {
        return;
      }
      return ensureClassSubcollections(
        parent,
        cached,
        cached,
        doneClassIdsForNote(cached, parent),
      );
    }).catch((error) => {
      ztoolkit.log("Error restoring class subcollection name:", error);
    });
  }
}

function handleNoteChange(item: Zotero.Item, event: string): void {
  if (!item.isNote()) {
    return;
  }
  if (event === "delete" || event === "remove" || item.deleted) {
    detachNoteFromCache(item.id);
    return;
  }

  const tagged = itemHasSyllabusTag(item);
  const looksLike =
    tagged === true
      ? true
      : tagged === false
        ? looksLikeSyllabusNote(item)
        : null;
  if (tagged === false && !looksLike) {
    detachNoteFromCache(item.id);
    return;
  }
  if (
    tagged === null &&
    !collectionRefByNoteId.has(item.id) &&
    !looksLikeSyllabusNote(item)
  ) {
    return;
  }

  const collectionIds = item.getCollections();
  if (collectionIds.length === 0) {
    detachNoteFromCache(item.id);
    return;
  }
  let parsed: CollectionSyllabusDocument | null = null;
  try {
    parsed = parseSyllabusNote(readItemNote(item));
  } catch (error) {
    ztoolkit.log("Error parsing syllabus note from notifier:", error);
  }
  for (const collectionId of collectionIds) {
    const collection = getCachedCollectionById(collectionId);
    if (!collection) {
      continue;
    }
    const ref = collectionRefFromCollection(collection);
    const cached = documentCache.get(ref);
    const decision = shouldAdoptIncomingNote({
      writeInFlight: isDocumentWriteInFlight(ref),
      cached,
      itemId: item.id,
      itemVersion: item.version,
      parsed,
    });
    if (decision === "ignore") {
      continue;
    }
    if (decision === "keep-cache") {
      if (cached?.document) {
        cached.noteId = item.id;
        cached.noteVersion = item.version;
        collectionRefByNoteId.set(item.id, ref);
      }
      continue;
    }
    if (parsed) {
      setCacheEntry(ref, item.id, item.version, parsed);
      if (documentHasOrphanItemKeys(collection, parsed)) {
        queueHealDocumentItemKeys(collection);
      }
    }
  }
}

export function initializeSyllabusNotes(): void {
  // Hot reload can leave a hung write promise in this map. Always drop it so
  // Add Class / Create assignment are not queued behind a dead lock.
  documentWrites.clear();
  if (notifierID) {
    indexReady = rebuildDocumentIndex().catch((error) => {
      ztoolkit.log("Error rebuilding syllabus note index:", error);
    });
    return;
  }

  const observer = {
    notify(
      event: string,
      type: string,
      ids: (number | string)[],
      _extraData: { [key: string]: unknown },
    ) {
      if (type === "item") {
        const numericIds = ids
          .map((id) => (typeof id === "number" ? id : parseInt(String(id), 10)))
          .filter((id) => !Number.isNaN(id));
        if (event === "delete") {
          const deletedIds = [...numericIds];
          afterDatabaseTransaction()
            .then(() => remapMergedKeysFromItemIds(deletedIds, "trash"))
            .then(() => dropMissingItemKeysFromCachedDocuments())
            .catch((error) => {
              ztoolkit.log(
                "Error remapping merged item keys in syllabus notes:",
                error,
              );
            });
          for (const id of numericIds) {
            detachNoteFromCache(id);
          }
          return;
        }

        if (event === "trash" || event === "modify") {
          const queuedIds = [...numericIds];
          const queuedEvent = event;
          const pendingKeyMaps =
            event === "modify"
              ? patchCachedDocumentsFromModifyIds(queuedIds)
              : undefined;
          afterDatabaseTransaction()
            .then(() =>
              remapMergedKeysFromItemIds(
                queuedIds,
                queuedEvent,
                pendingKeyMaps,
              ),
            )
            .catch((error) => {
              ztoolkit.log(
                "Error remapping merged item keys in syllabus notes:",
                error,
              );
            });
        }

        const extrasToAbsorb: Zotero.Item[] = [];
        const collectionsToHeal = new Map<number, Zotero.Item[]>();
        for (const id of numericIds) {
          const item = getCachedItem(id) || Zotero.Items.get(id);
          if (!item) {
            detachNoteFromCache(id);
            continue;
          }
          if (item.isNote()) {
            handleNoteChange(item, event);
            continue;
          }
          if (
            isSyllabusMemberItem(item) &&
            (event === "add" || event === "modify")
          ) {
            extrasToAbsorb.push(item);
            if (event === "add") {
              for (const collectionId of item.getCollections() || []) {
                const bucket = collectionsToHeal.get(collectionId) || [];
                bucket.push(item);
                collectionsToHeal.set(collectionId, bucket);
              }
            }
          }
        }
        if (extrasToAbsorb.length > 0) {
          absorbSyllabusExtraFromItems(extrasToAbsorb).catch((error) => {
            ztoolkit.log("Error absorbing syllabus Extra into note:", error);
          });
        }
        for (const [collectionId, addedItems] of collectionsToHeal) {
          const collection =
            getCachedCollectionById(collectionId) ||
            Zotero.Collections.get(collectionId);
          if (!collection) {
            continue;
          }
          const ref = collectionRefFromCollection(collection);
          const cached = documentCache.get(ref)?.document;
          if (!cached || !documentHasOrphanItemKeys(collection, cached)) {
            continue;
          }
          queueHealDocumentItemKeys(collection, addedItems);
        }
        if (event === "add" || event === "modify" || event === "trash") {
          enqueuePinnedReadingScheduleSync().catch((error) => {
            ztoolkit.log(
              "Error syncing pinned reading schedule folder:",
              error,
            );
          });
        }
      }

      if (type === "collection-item") {
        const extrasToAbsorb: Zotero.Item[] = [];
        for (const id of ids) {
          const itemId = parseCollectionItemId(id);
          if (itemId === null) {
            continue;
          }
          const item = getCachedItem(itemId) || Zotero.Items.get(itemId);
          if (!item) {
            continue;
          }
          if (item.isNote()) {
            handleNoteChange(item, event);
          } else if (isSyllabusMemberItem(item)) {
            extrasToAbsorb.push(item);
          }
        }
        if (extrasToAbsorb.length > 0) {
          absorbSyllabusExtraFromItems(extrasToAbsorb).catch((error) => {
            ztoolkit.log("Error absorbing syllabus Extra into note:", error);
          });
        }
        documentGeneration++;
        notifyDocumentListeners();
        for (const id of ids) {
          const collectionId = parseCollectionItemCollectionId(id);
          if (collectionId == null) {
            continue;
          }
          restoreManagedSubcollectionItems(collectionId);
        }
      }

      if (type === "collection") {
        if (event === "trash" || event === "delete") {
          pruneStaleCollectionPrefs(ids);
        }
        handleManagedCollectionChange(event, ids);
        handleReadingScheduleCollectionChange(
          event,
          ids,
          collectDesiredReadingScheduleItems,
        );
      }
    },
  };

  notifierID = Zotero.Notifier.registerObserver(observer, [
    "item",
    "collection-item",
    "collection",
  ]);
  registerReadingSchedulePrefObserver(collectDesiredReadingScheduleItems);
  unsubscribeClassFolderDone?.();
  unsubscribeClassFolderDone = subscribePersonalReadingOrderChanges(
    scheduleClassFolderDoneSync,
  );
  indexReady = rebuildDocumentIndex().catch((error) => {
    ztoolkit.log("Error rebuilding syllabus note index:", error);
  });
}

export function whenSyllabusNotesReady(): Promise<void> {
  return indexReady;
}

export function shutdownSyllabusNotes(): void {
  if (notifierID) {
    Zotero.Notifier.unregisterObserver(notifierID);
    notifierID = null;
  }
  unregisterReadingSchedulePrefObserver();
  unsubscribeClassFolderDone?.();
  unsubscribeClassFolderDone = null;
  if (classFolderDoneTimer) {
    clearTimeout(classFolderDoneTimer);
    classFolderDoneTimer = null;
  }
  classFolderDoneSignatures.clear();
  syllabusNoteDetachedHandler = null;
  documentCache.clear();
  collectionRefByNoteId.clear();
  documentWrites.clear();
  documentListeners.clear();
  clearManagedSubcollections();
  clearManagedReadingScheduleCollection();
  indexBuilt = false;
  itemDataReady = false;
  documentGeneration = 0;
  indexReady = Promise.resolve();
}

export function invalidateCollectionDocument(
  collectionId: CollectionIdentifier | Zotero.Collection,
): void {
  const collection = resolveSyllabusCollection(collectionId);
  if (!collection) {
    return;
  }
  const ref = collectionRefFromCollection(collection);
  const cached = documentCache.get(ref);
  if (cached?.noteId) {
    collectionRefByNoteId.delete(cached.noteId);
  }
  documentCache.delete(ref);
  documentGeneration++;
}
