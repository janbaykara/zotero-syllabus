import { isZotero8OrLater } from "../utils/zotero";

export const FEATURE_FLAG = {
  READING_SCHEDULE: isZotero8OrLater(),
  /** Reading-list Connector translators and local HTTP ingest. */
  TALIS_METADATA: isZotero8OrLater(),
  /**
   * Gallery Board: hide reader-mode checkboxes on cards and drop the
   * "Show checkboxes" option from the Board's display options.
   */
  HIDE_BOARD_CHECKBOXES: true,
};
