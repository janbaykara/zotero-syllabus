/**
 * Marks DOM that reflects the user's reading progress so snapshots that
 * must not reveal it (published curriculum maps) can strip it.
 * - `"done"`: element styled as read (faded / struck through).
 * - `"indicator"`: element that only displays progress (bars, percentages).
 */
export const READ_STATUS_ATTR = "data-read-status";

export function readDoneAttr(done: boolean | null | undefined): {
  [READ_STATUS_ATTR]?: "done";
} {
  return done ? { [READ_STATUS_ATTR]: "done" } : {};
}

export const READ_INDICATOR_ATTR = { [READ_STATUS_ATTR]: "indicator" } as const;
