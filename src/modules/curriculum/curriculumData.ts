/**
 * Helpers for curriculum UI: resolving collection items in personal reading
 * order, locating the most recently read item ("you are here"), and opening
 * items or collections.
 */

import { getPersonalReadingOrderKeys } from "../personalReadingOrder";
import { searchRecentlyReadItems } from "../explorerQueries";
import { isPluginManagedCollectionNote } from "../../utils/pluginManagedNotes";
import { getItemTitle } from "../../utils/items";
import { selectCollectionInLibrary } from "../ClassReadingBlock";

export function getCollectionByKey(
  libraryID: number,
  collectionKey: string,
): Zotero.Collection | null {
  try {
    const col = Zotero.Collections.getByLibraryAndKey(libraryID, collectionKey);
    if (!col || col.deleted) {
      return null;
    }
    return col;
  } catch {
    return null;
  }
}

export function getItemByKey(
  libraryID: number,
  itemKey: string,
): Zotero.Item | null {
  try {
    const item = Zotero.Items.getByLibraryAndKey(libraryID, itemKey);
    if (!item || item.deleted) {
      return null;
    }
    return item;
  } catch {
    return null;
  }
}

/**
 * Live top-level items in a collection, excluding plugin-managed notes,
 * ordered by personal reading order when present, then collection order.
 */
export function getOrderedCollectionItems(
  collection: Zotero.Collection,
): Zotero.Item[] {
  let raw: Zotero.Item[];
  try {
    raw = collection.getChildItems() || [];
  } catch {
    return [];
  }
  const visible = raw.filter(
    (item) => item && !item.deleted && !isPluginManagedCollectionNote(item),
  );
  const orderKeys = getPersonalReadingOrderKeys(collection);
  if (orderKeys.length === 0) {
    return visible;
  }
  const byKey = new Map<string, Zotero.Item>();
  for (const item of visible) {
    byKey.set(item.key, item);
  }
  const ordered: Zotero.Item[] = [];
  const placed = new Set<string>();
  for (const key of orderKeys) {
    const found = byKey.get(key);
    if (found && !placed.has(key)) {
      ordered.push(found);
      placed.add(key);
    }
  }
  for (const item of visible) {
    if (!placed.has(item.key)) {
      ordered.push(item);
    }
  }
  return ordered;
}

export async function findMostRecentlyReadItem(
  libraryID: number,
): Promise<{ item: Zotero.Item; title: string } | null> {
  try {
    const items = await searchRecentlyReadItems(libraryID, 365, 1);
    const item = items[0];
    if (!item || item.deleted) {
      return null;
    }
    return { item, title: getItemTitle(item) };
  } catch {
    return null;
  }
}

export function selectItemInZotero(item: Zotero.Item): void {
  try {
    const win = Zotero.getMainWindow();
    const pane = win?.ZoteroPane;
    if (pane && typeof pane.selectItem === "function") {
      void pane.selectItem(item.id);
    }
  } catch {
    // Ignore when ZoteroPane is unavailable.
  }
}

export async function openItemBestAttachment(item: Zotero.Item): Promise<void> {
  try {
    const win = Zotero.getMainWindow();
    const pane = win?.ZoteroPane;
    if (!pane) {
      return;
    }
    if (item.isNote?.()) {
      pane.openNoteWindow?.(item.id);
      return;
    }
    const best = await item.getBestAttachment?.();
    if (best) {
      await pane.viewAttachment?.([best.id]);
      return;
    }
    await pane.selectItem?.(item.id);
  } catch {
    // Ignore if attachment cannot be opened.
  }
}

export function openCollectionInGallery(collection: Zotero.Collection): void {
  try {
    selectCollectionInLibrary(collection.id);
  } catch {
    // Ignore when ZoteroPane is unavailable.
  }
}

export function listLibraryCollections(libraryID: number): Zotero.Collection[] {
  try {
    const all = Zotero.Collections.getByLibrary(libraryID, true) || [];
    return all
      .filter((col) => col && !col.deleted)
      .sort((a, b) => a.name.localeCompare(b.name));
  } catch {
    return [];
  }
}
