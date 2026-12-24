import { useCallback, useMemo } from "preact/hooks";
import * as z from "zod";
import { config } from "../../package.json";
import {
  getViewPref,
  getViewPrefDefault,
  setViewPref,
  setViewPrefDefault,
  useViewPref,
  type ViewPrefGlobalSetting,
  type ViewPrefSpec,
} from "../utils/viewPref";

/**
 * Where Board columns come from. Tag columns are an ordered list of tag names;
 * subcollection columns are the direct child collections of the viewed one.
 * The tag list is kept while subcollections are active so switching back
 * restores it.
 */
export type BoardLaneSource = "tags" | "subcollections";

export interface BoardLanesConfig {
  source: BoardLaneSource;
  tags: string[];
  collections?: number[];
  hidden?: string[];
}

const BoardLanesSchema = z.object({
  source: z.enum(["tags", "subcollections"]),
  tags: z.array(z.string()).catch([]),
  collections: z.array(z.number().int().positive()).optional(),
  hidden: z.array(z.string()).optional(),
});

function normalizeCollectionIds(ids?: readonly number[]): number[] {
  if (!ids) {
    return [];
  }
  const seen = new Set<number>();
  const out: number[] = [];
  for (const id of ids) {
    if (Number.isInteger(id) && id > 0 && !seen.has(id)) {
      seen.add(id);
      out.push(id);
    }
  }
  return out;
}

/** Order existing collection IDs by saved order; new IDs follow in original order. */
export function orderCollectionIds(
  currentIds: readonly number[],
  savedOrder?: readonly number[],
): number[] {
  if (!savedOrder || savedOrder.length === 0) {
    return [...currentIds];
  }
  const present = new Set(currentIds);
  const out: number[] = [];
  const placed = new Set<number>();
  for (const id of savedOrder) {
    if (present.has(id) && !placed.has(id)) {
      placed.add(id);
      out.push(id);
    }
  }
  for (const id of currentIds) {
    if (!placed.has(id)) {
      placed.add(id);
      out.push(id);
    }
  }
  return out;
}

const EMPTY_TAG_LANES: BoardLanesConfig = { source: "tags", tags: [] };

/** Trim, drop empties and duplicates; keep first occurrence order. */
export function normalizeBoardTags(tags: readonly string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of tags) {
    const tag = String(raw ?? "").trim();
    if (!tag || seen.has(tag)) {
      continue;
    }
    seen.add(tag);
    out.push(tag);
  }
  return out;
}

/**
 * Apply an edited tag set (from Zotero's tags box, which sorts its own way)
 * without losing column order: kept tags stay put, new ones go on the end.
 */
export function mergeBoardTags(
  current: readonly string[],
  edited: readonly string[],
): string[] {
  const editedKeys = new Set(edited.map((tag) => tag.trim().toLowerCase()));
  const kept = current.filter((tag) => editedKeys.has(tag.toLowerCase()));
  const keptKeys = new Set(kept.map((tag) => tag.toLowerCase()));
  const added = edited.filter((tag) => !keptKeys.has(tag.trim().toLowerCase()));
  return normalizeBoardTags([...kept, ...added]);
}

/** Comma-separated input → tag list (prefs pane). */
export function parseBoardTagList(text: string): string[] {
  return normalizeBoardTags(String(text ?? "").split(","));
}

export function coerceBoardLanes(value: unknown): BoardLanesConfig {
  let raw = value;
  if (typeof raw === "string") {
    if (!raw.trim()) {
      return EMPTY_TAG_LANES;
    }
    try {
      raw = JSON.parse(raw);
    } catch {
      return EMPTY_TAG_LANES;
    }
  }
  const parsed = BoardLanesSchema.safeParse(raw);
  if (!parsed.success) {
    return EMPTY_TAG_LANES;
  }
  const hidden = normalizeBoardTags(parsed.data.hidden ?? []);
  const collections = normalizeCollectionIds(parsed.data.collections);
  const config: BoardLanesConfig = {
    source: parsed.data.source,
    tags: normalizeBoardTags(parsed.data.tags),
  };
  if (collections.length > 0) {
    config.collections = collections;
  }
  if (hidden.length > 0) {
    config.hidden = hidden;
  }
  return config;
}

export function serializeBoardLanes(lanes: BoardLanesConfig): string {
  const hidden = normalizeBoardTags(lanes.hidden ?? []);
  const collections = normalizeCollectionIds(lanes.collections);
  const out: BoardLanesConfig = {
    source: lanes.source,
    tags: normalizeBoardTags(lanes.tags ?? []),
  };
  if (collections.length > 0) {
    out.collections = collections;
  }
  if (hidden.length > 0) {
    out.hidden = hidden;
  }
  return JSON.stringify(out);
}

/**
 * Stored as a canonical JSON string so view-pref atoms compare by value and
 * never hand React a fresh object identity on every read.
 */
const boardLanesSpec: ViewPrefSpec<string> = {
  mapKey: `${config.prefsPrefix}.galleryBoardLanes`,
  defaultKey: "defaultGalleryBoardLanes",
  coerce: (value) => serializeBoardLanes(coerceBoardLanes(value)),
};

export function getDefaultBoardLanes(): BoardLanesConfig {
  return coerceBoardLanes(getViewPrefDefault(boardLanesSpec));
}

export function setDefaultBoardLanes(lanes: BoardLanesConfig): void {
  setViewPrefDefault(boardLanesSpec, serializeBoardLanes(lanes));
}

export function getBoardLanes(viewKey: string | number): BoardLanesConfig {
  return coerceBoardLanes(getViewPref(boardLanesSpec, viewKey));
}

export function setBoardLanes(
  viewKey: string | number,
  lanes: BoardLanesConfig,
): void {
  setViewPref(boardLanesSpec, viewKey, serializeBoardLanes(lanes));
}

/** Subcollection columns are unavailable in syllabi that manage class folders. */
export function resolveBoardLanes(
  lanes: BoardLanesConfig,
  allowSubcollections: boolean,
): BoardLanesConfig {
  if (lanes.source === "subcollections" && !allowSubcollections) {
    return lanes.hidden?.length
      ? { source: "tags", tags: lanes.tags, hidden: lanes.hidden }
      : { source: "tags", tags: lanes.tags };
  }
  return lanes;
}

export function useGalleryBoardLanes(
  viewKey: string | number,
  allowSubcollections: boolean,
): [
  BoardLanesConfig,
  (next: BoardLanesConfig) => void,
  ViewPrefGlobalSetting<BoardLanesConfig>,
] {
  const [json, setJson, global] = useViewPref(boardLanesSpec, viewKey);
  const lanes = useMemo(
    () => resolveBoardLanes(coerceBoardLanes(json), allowSubcollections),
    [json, allowSubcollections],
  );
  const globalLanes = useMemo(
    () =>
      resolveBoardLanes(
        coerceBoardLanes(global.globalValue),
        allowSubcollections,
      ),
    [global.globalValue, allowSubcollections],
  );
  const setLanes = useCallback(
    (next: BoardLanesConfig) => setJson(serializeBoardLanes(next)),
    [setJson],
  );
  const setting = useMemo(
    (): ViewPrefGlobalSetting<BoardLanesConfig> => ({
      isCustom: global.isCustom,
      saveGlobally: global.saveGlobally,
      globalValue: globalLanes,
    }),
    [global.isCustom, global.saveGlobally, globalLanes],
  );
  return [lanes, setLanes, setting];
}

// ---------------------------------------------------------------------------
// Lanes (pure)
// ---------------------------------------------------------------------------

/** Items with no column tag, or sitting directly in the viewed collection. */
export const UNSORTED_LANE_ID = "unsorted";

export function tagLaneId(tag: string): string {
  return `tag:${tag}`;
}

export function collectionLaneId(collectionId: number): string {
  return `col:${collectionId}`;
}

export type BoardLaneContainers = Record<string, string[]>;

/**
 * Index into `laneTags` of the right-most column tag the item carries
 * (the furthest stage), or -1 when it has none.
 */
export function tagLaneIndex(
  itemTags: readonly string[],
  laneTags: readonly string[],
): number {
  const have = new Set(itemTags);
  for (let index = laneTags.length - 1; index >= 0; index--) {
    if (have.has(laneTags[index])) {
      return index;
    }
  }
  return -1;
}

/** Keys per lane id, preserving input order within each lane. */
export function buildTagLanes(
  items: readonly { key: string; tags: readonly string[] }[],
  laneTags: readonly string[],
): BoardLaneContainers {
  const lanes: BoardLaneContainers = { [UNSORTED_LANE_ID]: [] };
  for (const tag of laneTags) {
    lanes[tagLaneId(tag)] = [];
  }
  for (const item of items) {
    const index = tagLaneIndex(item.tags, laneTags);
    const laneId = index < 0 ? UNSORTED_LANE_ID : tagLaneId(laneTags[index]);
    lanes[laneId].push(item.key);
  }
  return lanes;
}

export type BoardCollectionLane = {
  collectionId: number;
  /** The child collection and every descendant. */
  subtreeIds: ReadonlySet<number>;
};

/**
 * Item → right-most child subtree that contains it; items only in the parent
 * (or nowhere in the subtree) go to Unsorted.
 */
export function buildCollectionLanes(
  items: readonly { key: string; collectionIds: readonly number[] }[],
  children: readonly BoardCollectionLane[],
): BoardLaneContainers {
  const lanes: BoardLaneContainers = { [UNSORTED_LANE_ID]: [] };
  for (const child of children) {
    lanes[collectionLaneId(child.collectionId)] = [];
  }
  for (const item of items) {
    let laneId = UNSORTED_LANE_ID;
    for (let index = children.length - 1; index >= 0; index--) {
      const child = children[index];
      if (item.collectionIds.some((id) => child.subtreeIds.has(id))) {
        laneId = collectionLaneId(child.collectionId);
        break;
      }
    }
    lanes[laneId].push(item.key);
  }
  return lanes;
}

/**
 * Order one lane: keys listed in `orderKeys` first (in that order), then the
 * rest as given (already in the Gallery sort). Done keys sink to the bottom.
 */
export function orderLaneKeys(
  keys: readonly string[],
  orderKeys: readonly string[],
  doneKeys: ReadonlySet<string> = new Set(),
): string[] {
  const inLane = new Set(keys);
  const used = new Set<string>();
  const ordered: string[] = [];
  for (const key of orderKeys) {
    if (inLane.has(key) && !used.has(key)) {
      used.add(key);
      ordered.push(key);
    }
  }
  for (const key of keys) {
    if (!used.has(key)) {
      used.add(key);
      ordered.push(key);
    }
  }
  if (doneKeys.size === 0) {
    return ordered;
  }
  return [
    ...ordered.filter((key) => !doneKeys.has(key)),
    ...ordered.filter((key) => doneKeys.has(key)),
  ];
}

/**
 * Write one lane's new order into a wider order list without disturbing keys
 * from other lanes: the positions the lane's keys already held are refilled
 * with `nextLaneKeys` in order; extra keys follow the last of those slots
 * (or go at the end when the lane had none).
 */
export function spliceLaneOrder(
  globalOrder: readonly string[],
  previousLaneKeys: readonly string[],
  nextLaneKeys: readonly string[],
): string[] {
  const laneSet = new Set([...previousLaneKeys, ...nextLaneKeys]);
  const queue = [...nextLaneKeys];
  const out: string[] = [];
  let lastSlot = -1;
  for (const key of globalOrder) {
    if (!laneSet.has(key)) {
      out.push(key);
      continue;
    }
    const next = queue.shift();
    if (next !== undefined) {
      out.push(next);
      lastSlot = out.length - 1;
    }
  }
  if (queue.length > 0) {
    out.splice(lastSlot < 0 ? out.length : lastSlot + 1, 0, ...queue);
  }
  return out;
}

export type BoardMove = { key: string; fromLane: string; toLane: string };

function laneOf(containers: BoardLaneContainers, key: string): string | null {
  for (const [laneId, keys] of Object.entries(containers)) {
    if (keys.includes(key)) {
      return laneId;
    }
  }
  return null;
}

/** Keys whose lane differs between `prev` and `next`. */
export function boardMoves(
  prev: BoardLaneContainers,
  next: BoardLaneContainers,
  moving: readonly string[],
): BoardMove[] {
  const moves: BoardMove[] = [];
  for (const key of moving) {
    const fromLane = laneOf(prev, key);
    const toLane = laneOf(next, key);
    if (fromLane && toLane && fromLane !== toLane) {
      moves.push({ key, fromLane, toLane });
    }
  }
  return moves;
}

/** Lanes whose key list changed (membership or order). */
export function changedLanes(
  prev: BoardLaneContainers,
  next: BoardLaneContainers,
): string[] {
  const out: string[] = [];
  for (const laneId of Object.keys(next)) {
    const a = prev[laneId] ?? [];
    const b = next[laneId];
    if (a.length !== b.length || a.some((key, index) => key !== b[index])) {
      out.push(laneId);
    }
  }
  return out;
}

/**
 * Tag edits for moving an item into a tag lane (`null` = Unsorted): drop every
 * column tag it has except the target, add the target if missing. Tags that
 * are not columns are left alone.
 */
export function tagMovePlan(
  itemTags: readonly string[],
  laneTags: readonly string[],
  targetTag: string | null,
): { remove: string[]; add: string | null } {
  const have = new Set(itemTags);
  const remove = laneTags.filter((tag) => tag !== targetTag && have.has(tag));
  const add = targetTag && !have.has(targetTag) ? targetTag : null;
  return { remove, add };
}

/**
 * Collection edits for moving an item to `targetId` inside the viewed
 * collection's tree: leave every other collection in that tree, join the
 * target. Collections outside the tree are untouched.
 */
export function collectionMovePlan(
  itemCollectionIds: readonly number[],
  treeIds: ReadonlySet<number>,
  targetId: number,
): { add: boolean; remove: number[] } {
  const remove = itemCollectionIds.filter(
    (id) => id !== targetId && treeIds.has(id),
  );
  return { add: !itemCollectionIds.includes(targetId), remove };
}
