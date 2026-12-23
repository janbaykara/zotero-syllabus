/**
 * Pure helpers for curriculum edge anchors (a class or item inside a
 * collection node). Kept free of Zotero imports so `layout.ts` stays pure.
 */

export type CurriculumAnchor =
  { kind: "class"; classNumber: number } | { kind: "item"; itemKey: string };

/** Stable string key for an optional anchor (`""` for the whole node). */
export function curriculumAnchorKey(
  anchor: CurriculumAnchor | undefined,
): string {
  if (!anchor) {
    return "";
  }
  return anchor.kind === "class"
    ? `class:${anchor.classNumber}`
    : `item:${anchor.itemKey}`;
}

/**
 * Class/item-to-class/item arrows are secondary: they are drawn but do not
 * move nodes into later columns.
 */
export function isSecondaryEdge(edge: {
  fromAnchor?: CurriculumAnchor;
  toAnchor?: CurriculumAnchor;
}): boolean {
  return !!edge.fromAnchor && !!edge.toAnchor;
}

/** Identity of an edge for duplicate checks: node pair plus both anchors. */
export function curriculumEdgeKey(edge: {
  from: string;
  to: string;
  fromAnchor?: CurriculumAnchor;
  toAnchor?: CurriculumAnchor;
}): string {
  return [
    edge.from,
    curriculumAnchorKey(edge.fromAnchor),
    edge.to,
    curriculumAnchorKey(edge.toAnchor),
  ].join("\0");
}
