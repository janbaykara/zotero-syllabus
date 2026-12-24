import {
  normalizeAnnotationTagFilter,
  readItemAnnotationTags,
} from "@janbaykara/zotero-annotations";
import { openTagsBoxPopup, type TagsBoxItem } from "@janbaykara/zotero-chrome";

export type OpenTagListPopupOptions = {
  libraryID: number;
  selected: readonly string[];
  anchor: Element;
  onChange: (tags: string[]) => void;
  /**
   * When false, `onChange` runs only when the popup closes.
   * Default true: update as tags are edited.
   */
  live?: boolean;
  /** Popup anchor position (default `after_end`). */
  position?: string;
  /** Open with an empty new-tag row even when `selected` is not empty. */
  startNewTag?: boolean;
  popupSetId: string;
  panelClass: string;
};

function createTagListItem(
  libraryID: number,
  selected: readonly string[],
  onChange: (tags: string[]) => void,
  live: boolean,
): TagsBoxItem {
  let tags = normalizeAnnotationTagFilter(selected).map((tag) => ({ tag }));
  const emit = () => {
    onChange(tags.map((entry) => entry.tag));
  };
  return {
    id: "",
    libraryID,
    isFeedItem: false,
    getTags() {
      return tags.map((entry) => ({ ...entry }));
    },
    addTag(name: string) {
      const tag = String(name || "").trim();
      if (
        !tag ||
        tags.some((entry) => entry.tag.toLowerCase() === tag.toLowerCase())
      ) {
        return;
      }
      tags = [...tags, { tag }];
    },
    removeTag(name: string) {
      const key = String(name || "")
        .trim()
        .toLowerCase();
      tags = tags.filter((entry) => entry.tag.toLowerCase() !== key);
    },
    replaceTag(oldName: string, newName: string) {
      this.removeTag(oldName);
      this.addTag(newName);
    },
    setTags(list) {
      tags = normalizeAnnotationTagFilter(
        (list || []).map((entry) =>
          typeof entry === "string" ? entry : String(entry?.tag ?? ""),
        ),
      ).map((tag) => ({ tag }));
    },
    async saveTx() {
      if (live) {
        emit();
      }
    },
  };
}

/**
 * Edit a plain list of tag names in Zotero's native tags-box panel (same UI
 * and library autocomplete as item tags), without touching any item.
 */
export function openTagListPopup(options: OpenTagListPopupOptions): void {
  const item = createTagListItem(
    options.libraryID,
    options.selected,
    options.onChange,
    options.live !== false,
  );
  openTagsBoxPopup({
    item,
    anchor: options.anchor,
    position: options.position,
    startNewTag: options.startNewTag,
    popupSetId: options.popupSetId,
    panelClass: options.panelClass,
    onHidden: (closedItem) => {
      options.onChange(readItemAnnotationTags(closedItem));
    },
  });
}
