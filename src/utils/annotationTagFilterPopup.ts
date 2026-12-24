import { openTagListPopup } from "./tagListPopup";

type OpenAnnotationTagFilterPopupOptions = {
  libraryID: number;
  selected: readonly string[];
  anchor: Element;
  onChange: (tags: string[]) => void;
  /**
   * When false, `onChange` runs only when the popup closes (batch tag).
   * Default true matches the filter UI (update as tags are edited).
   */
  live?: boolean;
  /** Popup anchor position (default `after_end`). Use `before_start` above a bottom bar. */
  position?: string;
};

/** Open Zotero's native tags-box panel (same UI as annotation tags in the reader). */
export function openAnnotationTagFilterPopup(
  options: OpenAnnotationTagFilterPopupOptions,
): void {
  openTagListPopup({
    ...options,
    popupSetId: "syllabus-annotation-tag-popupset",
    panelClass: "syllabus-annotation-tag-filter-popup",
  });
}
