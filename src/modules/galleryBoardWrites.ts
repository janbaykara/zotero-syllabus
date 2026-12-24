import { getCachedCollectionById } from "@janbaykara/zotero-cache";
import {
  UNSORTED_LANE_ID,
  boardMoves,
  changedLanes,
  collectionMovePlan,
  spliceLaneOrder,
  tagMovePlan,
  type BoardLaneContainers,
  type BoardLanesConfig,
} from "./galleryBoardLanes";
import {
  getPersonalReadingOrderKeys,
  patchPersonalReadingOrderOptimistic,
  setPersonalReadingOrder,
} from "./personalReadingOrder";

export type BoardDropContext = {
  /** The collection the Gallery is showing. */
  collectionId: number;
  libraryID: number;
  lanes: BoardLanesConfig;
  /** Lane id → collection that stores that lane's order. */
  laneCollectionId: (laneId: string) => number | null;
  /** Lane id → column tag (`null` for Unsorted). */
  laneTag: (laneId: string) => string | null;
  /** Viewed collection plus every descendant (subcollection boards). */
  treeIds: ReadonlySet<number>;
};

function itemByKey(libraryID: number, key: string): Zotero.Item | null {
  try {
    const item = Zotero.Items.getByLibraryAndKey(libraryID, key);
    return item || null;
  } catch {
    return null;
  }
}

function tagNames(item: Zotero.Item): string[] {
  try {
    return item.getTags().map((entry) => entry.tag);
  } catch {
    return [];
  }
}

/** Order-note collection → next order, for every lane the drop changed. */
function planOrderWrites(
  ctx: BoardDropContext,
  prev: BoardLaneContainers,
  next: BoardLaneContainers,
  moving: readonly string[],
): Map<number, string[]> {
  const writes = new Map<number, string[]>();
  const movingSet = new Set(moving);
  for (const laneId of changedLanes(prev, next)) {
    const collectionId = ctx.laneCollectionId(laneId);
    if (collectionId == null) {
      continue;
    }
    const nextKeys = next[laneId] ?? [];
    // Source lanes only lose keys; their remaining relative order is unchanged.
    if (!nextKeys.some((key) => movingSet.has(key))) {
      continue;
    }
    const base = (
      writes.get(collectionId) ?? getPersonalReadingOrderKeys(collectionId)
    ).filter((key) => !movingSet.has(key));
    const previousKeys = (prev[laneId] ?? []).filter(
      (key) => !movingSet.has(key),
    );
    writes.set(collectionId, spliceLaneOrder(base, previousKeys, nextKeys));
  }
  return writes;
}

async function applyMembership(
  ctx: BoardDropContext,
  prev: BoardLaneContainers,
  next: BoardLaneContainers,
  moving: readonly string[],
): Promise<void> {
  const moves = boardMoves(prev, next, moving);
  if (moves.length === 0) {
    return;
  }
  await Zotero.DB.executeTransaction(async () => {
    for (const move of moves) {
      const item = itemByKey(ctx.libraryID, move.key);
      if (!item) {
        continue;
      }
      let changed = false;
      if (ctx.lanes.source === "tags") {
        const plan = tagMovePlan(
          tagNames(item),
          ctx.lanes.tags,
          ctx.laneTag(move.toLane),
        );
        for (const tag of plan.remove) {
          changed = item.removeTag(tag) || changed;
        }
        if (plan.add) {
          item.addTag(plan.add);
          changed = true;
        }
      } else {
        const targetId =
          move.toLane === UNSORTED_LANE_ID
            ? ctx.collectionId
            : ctx.laneCollectionId(move.toLane);
        if (targetId == null) {
          continue;
        }
        const plan = collectionMovePlan(
          item.getCollections(),
          ctx.treeIds,
          targetId,
        );
        if (plan.add) {
          item.addToCollection(targetId);
          changed = true;
        }
        for (const id of plan.remove) {
          item.removeFromCollection(id);
          changed = true;
        }
      }
      if (changed) {
        await item.save({ skipSelect: true });
      }
    }
  });
}

/**
 * Persist a Board drop. Reading order is patched in memory first so every
 * view sees it immediately; tag / collection membership is written in one
 * transaction; order notes are then saved. On failure the in-memory order is
 * restored and the error rethrown so the board can roll back its columns.
 */
export async function commitBoardDrop(
  ctx: BoardDropContext,
  prev: BoardLaneContainers,
  next: BoardLaneContainers,
  moving: readonly string[],
): Promise<void> {
  const orderWrites = planOrderWrites(ctx, prev, next, moving);
  const previousOrders = new Map<number, string[]>();
  for (const [collectionId, order] of orderWrites) {
    previousOrders.set(collectionId, getPersonalReadingOrderKeys(collectionId));
    patchPersonalReadingOrderOptimistic(collectionId, (doc) => ({
      ...doc,
      order,
    }));
  }
  try {
    await applyMembership(ctx, prev, next, moving);
    for (const [collectionId, order] of orderWrites) {
      await setPersonalReadingOrder(collectionId, order);
    }
  } catch (error) {
    for (const [collectionId, order] of previousOrders) {
      patchPersonalReadingOrderOptimistic(collectionId, (doc) => ({
        ...doc,
        order,
      }));
    }
    throw error;
  }
}

/** Create a child collection for a new subcollection column. */
export async function createBoardSubcollection(
  parentId: number,
  name: string,
): Promise<number | null> {
  const parent =
    getCachedCollectionById(parentId) ?? Zotero.Collections.get(parentId);
  const trimmed = name.trim();
  if (!parent || !trimmed) {
    return null;
  }
  const collection = new Zotero.Collection({
    libraryID: parent.libraryID,
    name: trimmed,
    parentID: parent.id,
  });
  const id = await collection.saveTx({ skipSelect: true });
  return typeof id === "number" ? id : collection.id;
}
