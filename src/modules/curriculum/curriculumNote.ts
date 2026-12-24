/**
 * Curriculum maps: named DAGs of Zotero collections and nested curricula.
 *
 * Storage follows the syllabus / personal-reading-order note pattern:
 * - One top-level note per curriculum inside a managed top-level `Curricula`
 *   collection in each library.
 * - Note title `Curriculum - {name}`, tag `zotero-syllabus-curriculum`.
 * - Body: human-readable heading, then `Plugin data (do not edit)` and a
 *   `<pre data-zotero-syllabus-curriculum="1">` JSON envelope.
 * - In-memory cache + synchronous optimistic patch + serialized async persist.
 */

import * as z from "zod";
import { uuidv7 } from "uuidv7";
import { getCachedItem } from "@janbaykara/zotero-cache";
import {
  CURRICULUM_NOTE_TAG,
  CURRICULUM_PRE_ATTR,
  SYLLABUS_NOTE_TAG,
} from "../../utils/pluginManagedNotes";
import { readItemNote } from "../../utils/items";
import { createReentrantSerialQueue } from "../../utils/serialQueue";
import { libraryIsEditable } from "../../utils/zotero";
import { PLUGIN_JSON_HEADING, PLUGIN_REPO_URL } from "../syllabusNoteHtml";
import { curriculumEdgeKey, type CurriculumAnchor } from "./anchors";

export type { CurriculumAnchor } from "./anchors";

export {
  CURRICULUM_NOTE_TAG,
  CURRICULUM_PRE_ATTR,
} from "../../utils/pluginManagedNotes";

/** Stored top-level collection name. Do not localize. */
export const CURRICULA_COLLECTION_NAME = "Curricula";
/** Stored note title prefix. Do not localize. */
export const CURRICULUM_NOTE_PREFIX = "Curriculum";
export const CURRICULUM_DOCUMENT_VERSION = 1 as const;

export const CurriculumCollectionNodeSchema = z.object({
  id: z.string().min(1),
  kind: z.literal("collection"),
  collectionKey: z.string().min(1),
  rankOrder: z.number().finite().optional(),
  row: z.number().int().nonnegative().optional(),
  completed: z.boolean().optional(),
});

export const CurriculumItemNodeSchema = z.object({
  id: z.string().min(1),
  kind: z.literal("item"),
  itemKey: z.string().min(1),
  rankOrder: z.number().finite().optional(),
  row: z.number().int().nonnegative().optional(),
  completed: z.boolean().optional(),
});

export const CurriculumEmbedNodeSchema = z.object({
  id: z.string().min(1),
  kind: z.literal("curriculum"),
  curriculumKey: z.string().min(1),
  rankOrder: z.number().finite().optional(),
  row: z.number().int().nonnegative().optional(),
});

export const CurriculumNodeSchema = z.discriminatedUnion("kind", [
  CurriculumCollectionNodeSchema,
  CurriculumItemNodeSchema,
  CurriculumEmbedNodeSchema,
]);

/**
 * A specific class or item inside a collection node that an edge starts or
 * ends at. Edges stay node-to-node for ranking and cycle checks; anchors only
 * change where the arrow is drawn.
 */
export const CurriculumAnchorSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("class"), classNumber: z.number().int() }),
  z.object({ kind: z.literal("item"), itemKey: z.string().min(1) }),
]);

export const CurriculumEdgeSchema = z.object({
  id: z.string().min(1),
  from: z.string().min(1),
  to: z.string().min(1),
  fromAnchor: CurriculumAnchorSchema.optional(),
  toAnchor: CurriculumAnchorSchema.optional(),
});

export const CurriculumDocumentSchema = z.object({
  version: z.literal(CURRICULUM_DOCUMENT_VERSION).default(1),
  description: z.string().optional(),
  nodes: z.array(CurriculumNodeSchema).default([]),
  edges: z.array(CurriculumEdgeSchema).default([]),
  entryNodeId: z.string().min(1).optional(),
});

export type CurriculumCollectionNode = z.infer<
  typeof CurriculumCollectionNodeSchema
>;
export type CurriculumItemNode = z.infer<typeof CurriculumItemNodeSchema>;
export type CurriculumEmbedNode = z.infer<typeof CurriculumEmbedNodeSchema>;
export type CurriculumNode = z.infer<typeof CurriculumNodeSchema>;
export type CurriculumEdge = z.infer<typeof CurriculumEdgeSchema>;
export type CurriculumDocument = z.infer<typeof CurriculumDocumentSchema>;

export type CurriculumRecord = {
  libraryID: number;
  noteId: number;
  noteKey: string;
  name: string;
  document: CurriculumDocument;
  noteVersion: number;
};

type CachedLibrary = {
  records: Map<string, CurriculumRecord>;
  collectionId: number | null;
};

const libraryCache = new Map<number, CachedLibrary>();
const noteRefById = new Map<number, { libraryID: number; noteKey: string }>();
const writeQueue = createReentrantSerialQueue();
const listeners = new Set<() => void>();
let generation = 0;
let notifierID: string | null = null;

function bumpGeneration(): void {
  generation += 1;
  for (const listener of listeners) {
    try {
      listener();
    } catch (error) {
      ztoolkit.log("curriculum listener failed:", error);
    }
  }
}

export function getCurriculumGeneration(): number {
  return generation;
}

export function subscribeCurriculumChanges(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function curriculumNoteHeading(name: string): string {
  const trimmed = name.trim();
  return trimmed
    ? `${CURRICULUM_NOTE_PREFIX} - ${trimmed}`
    : CURRICULUM_NOTE_PREFIX;
}

export function parseCurriculumNameFromHeading(html: string): string {
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const raw = (h1Match ? h1Match[1] : html)
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const prefixRe = new RegExp(`^${CURRICULUM_NOTE_PREFIX}\\s*[-—–:]\\s*`, "i");
  const stripped = raw.replace(prefixRe, "").trim();
  if (
    stripped &&
    stripped.toLowerCase() !== CURRICULUM_NOTE_PREFIX.toLowerCase()
  ) {
    return stripped;
  }
  return "";
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function unescapeHtml(text: string): string {
  return text
    .replace(/&nbsp;/gi, " ")
    .replace(/&#160;/gi, " ")
    .replace(/\u00a0/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");
}

export function emptyCurriculumDocument(): CurriculumDocument {
  return {
    version: CURRICULUM_DOCUMENT_VERSION,
    nodes: [],
    edges: [],
  };
}

export function normalizeCurriculumDocument(
  doc: CurriculumDocument,
): CurriculumDocument {
  const nodeIds = new Set<string>();
  const nodes: CurriculumNode[] = [];
  for (const node of doc.nodes || []) {
    if (!node.id || nodeIds.has(node.id)) {
      continue;
    }
    nodeIds.add(node.id);
    nodes.push(
      node.kind === "collection"
        ? {
            id: node.id,
            kind: "collection",
            collectionKey: node.collectionKey,
            ...(typeof node.rankOrder === "number"
              ? { rankOrder: node.rankOrder }
              : {}),
            ...(typeof node.row === "number" ? { row: node.row } : {}),
            ...(typeof node.completed === "boolean"
              ? { completed: node.completed }
              : {}),
          }
        : node.kind === "item"
          ? {
              id: node.id,
              kind: "item",
              itemKey: node.itemKey,
              ...(typeof node.rankOrder === "number"
                ? { rankOrder: node.rankOrder }
                : {}),
              ...(typeof node.row === "number" ? { row: node.row } : {}),
              ...(typeof node.completed === "boolean"
                ? { completed: node.completed }
                : {}),
            }
          : {
              id: node.id,
              kind: "curriculum",
              curriculumKey: node.curriculumKey,
              ...(typeof node.rankOrder === "number"
                ? { rankOrder: node.rankOrder }
                : {}),
              ...(typeof node.row === "number" ? { row: node.row } : {}),
            },
    );
  }
  const seenEdges = new Set<string>();
  const edges: CurriculumEdge[] = [];
  for (const edge of doc.edges || []) {
    if (
      !edge.id ||
      !edge.from ||
      !edge.to ||
      edge.from === edge.to ||
      !nodeIds.has(edge.from) ||
      !nodeIds.has(edge.to)
    ) {
      continue;
    }
    const edgeKey = curriculumEdgeKey(edge);
    if (seenEdges.has(edgeKey)) {
      continue;
    }
    seenEdges.add(edgeKey);
    edges.push({
      id: edge.id,
      from: edge.from,
      to: edge.to,
      ...(edge.fromAnchor ? { fromAnchor: edge.fromAnchor } : {}),
      ...(edge.toAnchor ? { toAnchor: edge.toAnchor } : {}),
    });
  }
  const entryNodeId =
    doc.entryNodeId && nodeIds.has(doc.entryNodeId)
      ? doc.entryNodeId
      : undefined;
  const description = doc.description?.trim() || undefined;
  return {
    version: CURRICULUM_DOCUMENT_VERSION,
    ...(description ? { description } : {}),
    nodes,
    edges,
    ...(entryNodeId ? { entryNodeId } : {}),
  };
}

function resolveNodeDisplayName(
  node: CurriculumNode,
  libraryID?: number,
): string {
  if (typeof libraryID !== "number") {
    return node.kind === "collection"
      ? `Collection ${node.collectionKey}`
      : node.kind === "item"
        ? `Item ${node.itemKey}`
        : `Curriculum ${node.curriculumKey}`;
  }
  if (node.kind === "collection") {
    try {
      const col = Zotero.Collections.getByLibraryAndKey(
        libraryID,
        node.collectionKey,
      );
      if (col && !col.deleted) {
        return col.name;
      }
    } catch {
      // Fall through to key label.
    }
    return `Collection ${node.collectionKey}`;
  }
  if (node.kind === "item") {
    try {
      const item = Zotero.Items.getByLibraryAndKey(libraryID, node.itemKey);
      if (item && !item.deleted) {
        const title = item.getField?.("title");
        if (title) {
          return String(title);
        }
      }
    } catch {
      // Fall through to key label.
    }
    return `Item ${node.itemKey}`;
  }
  const embedded = libraryCache.get(libraryID)?.records.get(node.curriculumKey);
  return embedded
    ? `Curriculum: ${embedded.name}`
    : `Curriculum ${node.curriculumKey}`;
}

/** ` (Class 3)` / ` (Item title)` for the readable note body; `""` without an anchor. */
function anchorDisplaySuffix(
  anchor: CurriculumAnchor | undefined,
  libraryID?: number,
): string {
  if (!anchor) {
    return "";
  }
  if (anchor.kind === "class") {
    return ` (Class ${anchor.classNumber})`;
  }
  if (typeof libraryID === "number") {
    try {
      const item = Zotero.Items.getByLibraryAndKey(libraryID, anchor.itemKey);
      const title = item && !item.deleted ? item.getField?.("title") : "";
      if (title) {
        return ` (${String(title)})`;
      }
    } catch {
      // Fall through to key label.
    }
  }
  return ` (Item ${anchor.itemKey})`;
}

export function serializeCurriculumNote(
  name: string,
  document: CurriculumDocument,
  libraryID?: number,
): string {
  const normalized = normalizeCurriculumDocument(document);
  const heading = curriculumNoteHeading(name);
  const json = escapeHtml(JSON.stringify(normalized, null, 2));
  const parts: string[] = [
    `<div data-schema-version="9">`,
    `<h1>${escapeHtml(heading)}</h1>`,
    `<p>This note stores a curriculum map managed by <a href="${PLUGIN_REPO_URL}">Zotero Syllabus</a>. Open the Curriculum tab in Zotero to view and edit the graph.</p>`,
  ];
  if (normalized.description) {
    parts.push(`<p>${escapeHtml(normalized.description)}</p>`);
  }
  if (normalized.nodes.length > 0) {
    const labelById = new Map<string, string>();
    for (const node of normalized.nodes) {
      labelById.set(node.id, resolveNodeDisplayName(node, libraryID));
    }
    const outgoing = new Map<string, string[]>();
    for (const edge of normalized.edges) {
      const targetLabel = labelById.get(edge.to);
      if (!targetLabel) {
        continue;
      }
      const fromSuffix = anchorDisplaySuffix(edge.fromAnchor, libraryID);
      const toSuffix = anchorDisplaySuffix(edge.toAnchor, libraryID);
      const list = outgoing.get(edge.from) ?? [];
      list.push(
        (fromSuffix ? `${fromSuffix.trim()}: ` : "") + targetLabel + toSuffix,
      );
      outgoing.set(edge.from, list);
    }
    const items = normalized.nodes.map((node) => {
      const label = escapeHtml(labelById.get(node.id) ?? node.id);
      const next = outgoing.get(node.id);
      if (next && next.length > 0) {
        return `<li><strong>${label}</strong> → ${next.map(escapeHtml).join(", ")}</li>`;
      }
      return `<li><strong>${label}</strong></li>`;
    });
    parts.push(`<ul>${items.join("")}</ul>`);
  }
  parts.push(
    `<h2>${escapeHtml(PLUGIN_JSON_HEADING)}</h2>`,
    `<pre ${CURRICULUM_PRE_ATTR}="1">${json}</pre>`,
    `</div>`,
  );
  return parts.join("");
}

export function parseCurriculumNote(html: string): {
  name: string;
  document: CurriculumDocument;
} {
  const name = parseCurriculumNameFromHeading(html);
  const preRe = new RegExp(
    `<pre[^>]*${CURRICULUM_PRE_ATTR}=["']?\\d+["']?[^>]*>([\\s\\S]*?)<\\/pre>`,
    "i",
  );
  // Zotero's note editor drops unknown attributes when the note is edited, so
  // fall back to any <pre> whose contents validate as a curriculum document.
  const tagged = html.match(preRe);
  const candidates = tagged
    ? [tagged[1]]
    : Array.from(html.matchAll(/<pre[^>]*>([\s\S]*?)<\/pre>/gi), (m) => m[1]);
  for (const body of candidates) {
    const document = parseCurriculumJson(body);
    if (document) {
      return { name, document };
    }
  }
  return { name, document: emptyCurriculumDocument() };
}

function parseCurriculumJson(preBody: string): CurriculumDocument | null {
  const text = unescapeHtml(
    preBody.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, ""),
  )
    .replace(/\u00a0/g, " ")
    .trim();
  try {
    const parsed = CurriculumDocumentSchema.safeParse(JSON.parse(text));
    if (parsed.success) {
      return normalizeCurriculumDocument(parsed.data);
    }
  } catch (error) {
    ztoolkit.log("Failed to parse curriculum note JSON:", error);
  }
  return null;
}

function getOrCreateLibraryEntry(libraryID: number): CachedLibrary {
  let entry = libraryCache.get(libraryID);
  if (!entry) {
    entry = { records: new Map(), collectionId: null };
    libraryCache.set(libraryID, entry);
  }
  return entry;
}

/** Find the managed `Curricula` top-level collection in a library, if present. */
export function findCurriculaCollection(
  libraryID: number,
): Zotero.Collection | null {
  try {
    const topLevel = Zotero.Collections.getByLibrary(libraryID, false) || [];
    for (const col of topLevel) {
      if (
        !col.deleted &&
        !col.parentID &&
        col.name === CURRICULA_COLLECTION_NAME
      ) {
        getOrCreateLibraryEntry(libraryID).collectionId = col.id;
        return col;
      }
    }
  } catch {
    // Zotero may not be ready in tests.
  }
  return null;
}

export function isManagedCurriculaCollection(collectionId: number): boolean {
  try {
    const col = Zotero.Collections.get(collectionId);
    if (!col || col.deleted) {
      return false;
    }
    return !col.parentID && col.name === CURRICULA_COLLECTION_NAME;
  } catch {
    return false;
  }
}

export async function ensureCurriculaCollection(
  libraryID: number,
): Promise<Zotero.Collection | null> {
  const existing = findCurriculaCollection(libraryID);
  if (existing) {
    return existing;
  }
  if (!libraryIsEditable(libraryID)) {
    return null;
  }
  const collection = new Zotero.Collection({
    libraryID,
    name: CURRICULA_COLLECTION_NAME,
  });
  await collection.saveTx();
  getOrCreateLibraryEntry(libraryID).collectionId = collection.id;
  return collection;
}

function isCurriculumNoteItem(
  item: Zotero.Item | null | undefined,
): item is Zotero.Item {
  if (!item || item.deleted) {
    return false;
  }
  try {
    return (
      typeof item.isNote === "function" &&
      item.isNote() &&
      !item.parentItemID &&
      typeof item.hasTag === "function" &&
      item.hasTag(CURRICULUM_NOTE_TAG) &&
      !item.hasTag(SYLLABUS_NOTE_TAG)
    );
  } catch {
    return false;
  }
}

function recordFromNote(item: Zotero.Item): CurriculumRecord | null {
  if (!isCurriculumNoteItem(item)) {
    return null;
  }
  const html = readItemNote(item) || "";
  const { name, document } = parseCurriculumNote(html);
  return {
    libraryID: item.libraryID,
    noteId: item.id,
    noteKey: item.key,
    name: name || item.getNoteTitle?.() || CURRICULUM_NOTE_PREFIX,
    document,
    noteVersion: item.version ?? 0,
  };
}

/** Rebuild the in-memory cache for one library from its `Curricula` folder. */
export function refreshCurriculaForLibrary(libraryID: number): void {
  const entry = getOrCreateLibraryEntry(libraryID);
  for (const rec of entry.records.values()) {
    noteRefById.delete(rec.noteId);
  }
  entry.records.clear();

  const folder = findCurriculaCollection(libraryID);
  entry.collectionId = folder?.id ?? null;
  if (!folder) {
    return;
  }
  try {
    for (const item of folder.getChildItems()) {
      const rec = recordFromNote(item);
      if (rec) {
        entry.records.set(rec.noteKey, rec);
        noteRefById.set(rec.noteId, {
          libraryID: rec.libraryID,
          noteKey: rec.noteKey,
        });
      }
    }
  } catch (error) {
    ztoolkit.log("refreshCurriculaForLibrary failed:", error);
  }
}

function ensureLibraryLoaded(libraryID: number): CachedLibrary {
  if (!libraryCache.has(libraryID)) {
    refreshCurriculaForLibrary(libraryID);
  }
  return getOrCreateLibraryEntry(libraryID);
}

export function listCurricula(libraryID: number): CurriculumRecord[] {
  const entry = ensureLibraryLoaded(libraryID);
  return Array.from(entry.records.values()).sort((a, b) =>
    a.name.localeCompare(b.name),
  );
}

export function getCurriculumRecord(
  libraryID: number,
  noteKey: string,
): CurriculumRecord | null {
  const entry = ensureLibraryLoaded(libraryID);
  return entry.records.get(noteKey) ?? null;
}

export function getAllCurriculaMap(
  libraryID: number,
): Map<string, CurriculumRecord> {
  return new Map(ensureLibraryLoaded(libraryID).records);
}

/**
 * Synchronously patch a curriculum in the in-memory cache and notify subscribers.
 */
export function patchCurriculumOptimistic(
  libraryID: number,
  noteKey: string,
  mutator: (record: CurriculumRecord) => {
    name?: string;
    document?: CurriculumDocument;
  },
): CurriculumRecord | null {
  const entry = ensureLibraryLoaded(libraryID);
  const existing = entry.records.get(noteKey);
  if (!existing) {
    return null;
  }
  const patch = mutator(existing);
  const next: CurriculumRecord = {
    ...existing,
    name:
      patch.name !== undefined
        ? patch.name.trim() || existing.name
        : existing.name,
    document:
      patch.document !== undefined
        ? normalizeCurriculumDocument(patch.document)
        : existing.document,
  };
  entry.records.set(noteKey, next);
  bumpGeneration();
  return next;
}

export async function createCurriculum(
  libraryID: number,
  name: string,
  initialDocument?: CurriculumDocument,
): Promise<CurriculumRecord | null> {
  const folder = await ensureCurriculaCollection(libraryID);
  if (!folder) {
    return null;
  }
  const trimmedName = name.trim() || CURRICULUM_NOTE_PREFIX;
  const doc = normalizeCurriculumDocument(
    initialDocument ?? emptyCurriculumDocument(),
  );
  const html = serializeCurriculumNote(trimmedName, doc, libraryID);

  const note = new Zotero.Item("note");
  note.libraryID = libraryID;
  await note.saveTx({ skipSelect: true });
  note.setNote(html);
  note.addTag(CURRICULUM_NOTE_TAG);
  note.addToCollection(folder.id);
  await note.saveTx({ skipSelect: true });

  const record: CurriculumRecord = {
    libraryID,
    noteId: note.id,
    noteKey: note.key,
    name: trimmedName,
    document: doc,
    noteVersion: note.version ?? 0,
  };
  const entry = ensureLibraryLoaded(libraryID);
  entry.records.set(record.noteKey, record);
  noteRefById.set(record.noteId, { libraryID, noteKey: record.noteKey });
  bumpGeneration();
  return record;
}

export async function mutateCurriculumOptimistic(
  libraryID: number,
  noteKey: string,
  mutator: (record: CurriculumRecord) => {
    name?: string;
    document?: CurriculumDocument;
  },
): Promise<CurriculumRecord | null> {
  const optimistic = patchCurriculumOptimistic(libraryID, noteKey, mutator);
  if (!optimistic) {
    return null;
  }
  const queueKey = `${libraryID}:${noteKey}`;
  return writeQueue.enqueue(queueKey, async () => {
    const entry = ensureLibraryLoaded(libraryID);
    const latest = entry.records.get(noteKey);
    if (!latest) {
      return null;
    }
    const item =
      getCachedItem(latest.noteId) || Zotero.Items.get(latest.noteId);
    if (!item || item.deleted) {
      return null;
    }
    const html = serializeCurriculumNote(
      latest.name,
      latest.document,
      libraryID,
    );
    item.setNote(html);
    await item.saveTx({ skipSelect: true });
    const updated: CurriculumRecord = {
      ...latest,
      noteVersion: item.version ?? latest.noteVersion,
    };
    entry.records.set(noteKey, updated);
    bumpGeneration();
    return updated;
  });
}

export async function renameCurriculum(
  libraryID: number,
  noteKey: string,
  newName: string,
): Promise<CurriculumRecord | null> {
  const trimmed = newName.trim();
  if (!trimmed) {
    return getCurriculumRecord(libraryID, noteKey);
  }
  return mutateCurriculumOptimistic(libraryID, noteKey, () => ({
    name: trimmed,
  }));
}

/**
 * Deep-clone a curriculum document with fresh node and edge IDs so the copy
 * is independent of the source map.
 */
export function cloneCurriculumDocument(
  doc: CurriculumDocument,
): CurriculumDocument {
  const normalized = normalizeCurriculumDocument(doc);
  const idMap = new Map<string, string>();
  const nodes: CurriculumNode[] = normalized.nodes.map((node) => {
    const nextId = newCurriculumNodeId();
    idMap.set(node.id, nextId);
    return { ...node, id: nextId };
  });
  const edges: CurriculumEdge[] = normalized.edges.map((edge) => ({
    ...edge,
    id: newCurriculumNodeId(),
    from: idMap.get(edge.from) ?? edge.from,
    to: idMap.get(edge.to) ?? edge.to,
    ...(edge.fromAnchor ? { fromAnchor: { ...edge.fromAnchor } } : {}),
    ...(edge.toAnchor ? { toAnchor: { ...edge.toAnchor } } : {}),
  }));
  const entryNodeId = normalized.entryNodeId
    ? idMap.get(normalized.entryNodeId)
    : undefined;
  return {
    version: CURRICULUM_DOCUMENT_VERSION,
    ...(normalized.description ? { description: normalized.description } : {}),
    nodes,
    edges,
    ...(entryNodeId ? { entryNodeId } : {}),
  };
}

export async function duplicateCurriculum(
  libraryID: number,
  noteKey: string,
  newName?: string,
): Promise<CurriculumRecord | null> {
  const existing = getCurriculumRecord(libraryID, noteKey);
  if (!existing) {
    return null;
  }
  const targetName = newName?.trim() || `${existing.name} (Copy)`;
  const cloned = cloneCurriculumDocument(existing.document);
  return createCurriculum(libraryID, targetName, cloned);
}

/**
 * Trash a curriculum note. Other curricula that embed `noteKey` keep their
 * embed node as a missing-target stub until the user removes it.
 */
export async function deleteCurriculum(
  libraryID: number,
  noteKey: string,
): Promise<void> {
  const entry = ensureLibraryLoaded(libraryID);
  const existing = entry.records.get(noteKey);
  if (!existing) {
    return;
  }
  entry.records.delete(noteKey);
  noteRefById.delete(existing.noteId);
  bumpGeneration();

  const queueKey = `${libraryID}:${noteKey}`;
  await writeQueue.enqueue(queueKey, async () => {
    const item =
      getCachedItem(existing.noteId) || Zotero.Items.get(existing.noteId);
    if (item && !item.deleted) {
      item.deleted = true;
      await item.saveTx({ skipSelect: true });
    }
  });
}

export function newCurriculumNodeId(): string {
  return uuidv7();
}

export async function addCollectionsToCurriculum(
  libraryID: number,
  noteKey: string,
  collectionKeys: string[],
): Promise<CurriculumRecord | null> {
  if (!libraryIsEditable(libraryID)) {
    return null;
  }
  const existing = getCurriculumRecord(libraryID, noteKey);
  if (!existing) {
    return null;
  }
  const existingKeys = new Set(
    existing.document.nodes
      .filter(
        (node): node is CurriculumCollectionNode => node.kind === "collection",
      )
      .map((node) => node.collectionKey),
  );
  const uniqueToAdd: string[] = [];
  for (const key of collectionKeys) {
    if (key && !existingKeys.has(key)) {
      existingKeys.add(key);
      uniqueToAdd.push(key);
    }
  }
  if (uniqueToAdd.length === 0) {
    return existing;
  }
  return mutateCurriculumOptimistic(libraryID, noteKey, (rec) => {
    const currentKeys = new Set(
      rec.document.nodes
        .filter(
          (node): node is CurriculumCollectionNode =>
            node.kind === "collection",
        )
        .map((node) => node.collectionKey),
    );
    const newNodes: CurriculumCollectionNode[] = [];
    for (const collectionKey of uniqueToAdd) {
      if (!currentKeys.has(collectionKey)) {
        currentKeys.add(collectionKey);
        newNodes.push({
          id: newCurriculumNodeId(),
          kind: "collection",
          collectionKey,
        });
      }
    }
    if (newNodes.length === 0) {
      return {};
    }
    return {
      document: {
        ...rec.document,
        nodes: [...rec.document.nodes, ...newNodes],
      },
    };
  });
}

export async function addCollectionToCurriculum(
  libraryID: number,
  noteKey: string,
  collectionKey: string,
): Promise<CurriculumRecord | null> {
  return addCollectionsToCurriculum(libraryID, noteKey, [collectionKey]);
}

export async function addItemsToCurriculum(
  libraryID: number,
  noteKey: string,
  itemKeys: string[],
): Promise<CurriculumRecord | null> {
  if (!libraryIsEditable(libraryID)) {
    return null;
  }
  const existing = getCurriculumRecord(libraryID, noteKey);
  if (!existing) {
    return null;
  }
  const existingKeys = new Set(
    existing.document.nodes
      .filter((node): node is CurriculumItemNode => node.kind === "item")
      .map((node) => node.itemKey),
  );
  const uniqueToAdd: string[] = [];
  for (const key of itemKeys) {
    if (key && !existingKeys.has(key)) {
      existingKeys.add(key);
      uniqueToAdd.push(key);
    }
  }
  if (uniqueToAdd.length === 0) {
    return existing;
  }
  return mutateCurriculumOptimistic(libraryID, noteKey, (rec) => {
    const currentKeys = new Set(
      rec.document.nodes
        .filter((node): node is CurriculumItemNode => node.kind === "item")
        .map((node) => node.itemKey),
    );
    const newNodes: CurriculumItemNode[] = [];
    for (const itemKey of uniqueToAdd) {
      if (!currentKeys.has(itemKey)) {
        currentKeys.add(itemKey);
        newNodes.push({
          id: newCurriculumNodeId(),
          kind: "item",
          itemKey,
        });
      }
    }
    if (newNodes.length === 0) {
      return {};
    }
    return {
      document: {
        ...rec.document,
        nodes: [...rec.document.nodes, ...newNodes],
      },
    };
  });
}

export async function addItemToCurriculum(
  libraryID: number,
  noteKey: string,
  itemKey: string,
): Promise<CurriculumRecord | null> {
  return addItemsToCurriculum(libraryID, noteKey, [itemKey]);
}

export function registerCurriculumNotifier(): void {
  if (notifierID || typeof Zotero === "undefined" || !Zotero.Notifier) {
    return;
  }
  notifierID = Zotero.Notifier.registerObserver(
    {
      notify(event, type, ids) {
        if (type !== "item") {
          return;
        }
        let changed = false;
        for (const rawId of ids) {
          const id = Number(rawId);
          if (!Number.isInteger(id)) {
            continue;
          }
          const known = noteRefById.get(id);
          const item = Zotero.Items.get(id);
          if (
            event === "delete" ||
            event === "trash" ||
            !item ||
            item.deleted
          ) {
            if (known) {
              const entry = libraryCache.get(known.libraryID);
              entry?.records.delete(known.noteKey);
              noteRefById.delete(id);
              changed = true;
            }
            continue;
          }
          if (isCurriculumNoteItem(item)) {
            const rec = recordFromNote(item);
            if (rec) {
              const entry = getOrCreateLibraryEntry(rec.libraryID);
              entry.records.set(rec.noteKey, rec);
              noteRefById.set(rec.noteId, {
                libraryID: rec.libraryID,
                noteKey: rec.noteKey,
              });
              changed = true;
            }
          } else if (known) {
            const entry = libraryCache.get(known.libraryID);
            entry?.records.delete(known.noteKey);
            noteRefById.delete(id);
            changed = true;
          }
        }
        if (changed) {
          bumpGeneration();
        }
      },
    },
    ["item"],
    "syllabus-curriculum",
  );
}

export function unregisterCurriculumNotifier(): void {
  if (notifierID && typeof Zotero !== "undefined" && Zotero.Notifier) {
    Zotero.Notifier.unregisterObserver(notifierID);
  }
  notifierID = null;
}
