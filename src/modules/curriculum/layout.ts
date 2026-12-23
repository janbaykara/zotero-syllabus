/**
 * Pure DAG validation and recursive rank layout for curriculum maps.
 *
 * - Sibling edges are checked with Kahn's algorithm (no cycles).
 * - Embeds are checked on the curriculum-key graph (no self- or chain-cycles).
 * - Layout is depth-first: nested maps lay out in local coordinates, then
 *   their bounding box (+ title bar) becomes the parent node's size.
 * - Siblings rank left-to-right by longest path from roots and stack
 *   vertically within a rank, ordered by `rankOrder`.
 */

import type {
  CurriculumDocument,
  CurriculumEdge,
  CurriculumNode,
} from "./curriculumNote";

export type CurriculumDisplayMode = "compact" | "card" | "cover";

export const MAX_VISIBLE_COVERS = 8;
/** Matches `--syllabus-explorer-cover-width` on `.syllabus-curriculum-cover-rail`. */
export const COVER_WIDTH = 112;
/** Cover area (2:3 portrait) plus Gallery tile metadata under it. */
export const COVER_RAIL_HEIGHT = 240;
export const COVER_GAP = 16;
export const COLLECTION_NODE_PADDING_X = 14;
export const COLLECTION_NODE_HEADER_H = 48;
export const COLLECTION_NODE_PADDING_TOP = 12;
export const COLLECTION_NODE_PADDING_BOTTOM = 12;
export const COLLECTION_NODE_MIN_WIDTH = 220;
export const OVERFLOW_CHIP_WIDTH = 52;

export const COMPACT_NODE_WIDTH = 260;
export const COMPACT_ROW_H = 32;
export const COMPACT_PROGRESS_H = 24;
export const SYLLABUS_META_H = 24;
export const ITEM_COVER_NODE_WIDTH = 164;

export const CARD_NODE_WIDTH = 420;
export const CARD_ROW_H = 29;
export const CARD_OVERFLOW_H = 28;
export const CARD_MAX_VISIBLE_ITEMS = 8;
export const COVER_ROW_GAP = 14;

export const FRAME_HEADER_H = 44;
export const FRAME_PADDING = 20;
export const FRAME_EMPTY_WIDTH = 220;
export const FRAME_EMPTY_HEIGHT = 110;
export const STUB_NODE_WIDTH = 200;
export const STUB_NODE_HEIGHT = 84;

export const RANK_GAP_X = 72;
export const NODE_GAP_Y = 28;
export const CANVAS_PADDING = 32;
/** Maximum distance from a node's top edge where edges and ports attach. */
export const NODE_ANCHOR_MAX_Y = 200;

/** Vertical offset from a node's top edge where edges and ports attach. */
export function nodeAnchorOffsetY(height: number): number {
  return Math.min(height / 2, NODE_ANCHOR_MAX_Y);
}

export type Point = { x: number; y: number };

export type Rect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type LayoutEdge = {
  id: string;
  from: string;
  to: string;
  start: Point;
  end: Point;
};

export type LayoutNode = {
  id: string;
  node: CurriculumNode;
  rank: number;
  row: number;
  x: number;
  y: number;
  width: number;
  height: number;
  /** Non-null when `node.kind === "curriculum"` and the target exists. */
  childLayout: CurriculumLayout | null;
  /** True when the referenced collection or curriculum note is missing. */
  missing: boolean;
};

export type CurriculumLayout = {
  curriculumKey: string;
  width: number;
  height: number;
  nodes: LayoutNode[];
  edges: LayoutEdge[];
  ranks: Map<number, LayoutNode[]>;
  /** Top Y coordinate of each shared horizontal row (0-indexed). */
  rowTops: number[];
  maxRank: number;
  entryNodeId: string | null;
  exitNodeIds: string[];
};

export type LayoutContext = {
  getDocument: (curriculumKey: string) => CurriculumDocument | null;
  /** Return item count for a collection key, or `null` if the collection is missing. */
  getCollectionItemCount: (collectionKey: string) => number | null;
  /** Whether an individual item exists in the library. */
  hasItem?: (itemKey: string) => boolean;
  /** Return true when the collection is a syllabus (adds a metadata row). */
  isSyllabusCollection?: (collectionKey: string) => boolean;
  /** Return true when a node has been expanded via "Show all". */
  isNodeExpanded?: (nodeId: string) => boolean;
  /** Rendered body height (below the header), once the node has mounted. */
  getMeasuredBodyHeight?: (nodeId: string) => number | undefined;
  /** Node display density; defaults to `"cover"`. */
  displayMode?: CurriculumDisplayMode;
};

/**
 * Kahn's algorithm: true iff `nodes` + `edges` form a DAG.
 */
export function isAcyclicGraph(
  nodeIds: readonly string[],
  edges: readonly Pick<CurriculumEdge, "from" | "to">[],
): boolean {
  const idSet = new Set(nodeIds);
  const inDegree = new Map<string, number>();
  const adj = new Map<string, string[]>();
  for (const id of idSet) {
    inDegree.set(id, 0);
    adj.set(id, []);
  }
  for (const edge of edges) {
    if (!idSet.has(edge.from) || !idSet.has(edge.to)) {
      continue;
    }
    if (edge.from === edge.to) {
      return false;
    }
    adj.get(edge.from)!.push(edge.to);
    inDegree.set(edge.to, (inDegree.get(edge.to) ?? 0) + 1);
  }

  const queue: string[] = [];
  for (const [id, deg] of inDegree) {
    if (deg === 0) {
      queue.push(id);
    }
  }
  let visited = 0;
  while (queue.length > 0) {
    const current = queue.shift()!;
    visited += 1;
    for (const next of adj.get(current) || []) {
      const nextDeg = (inDegree.get(next) ?? 0) - 1;
      inDegree.set(next, nextDeg);
      if (nextDeg === 0) {
        queue.push(next);
      }
    }
  }
  return visited === idSet.size;
}

/** True iff adding `from -> to` to `doc` keeps it a DAG and is not a duplicate. */
export function canAddEdge(
  doc: CurriculumDocument,
  from: string,
  to: string,
): boolean {
  if (!from || !to || from === to) {
    return false;
  }
  const nodeIds = doc.nodes.map((n) => n.id);
  if (!nodeIds.includes(from) || !nodeIds.includes(to)) {
    return false;
  }
  if (doc.edges.some((e) => e.from === from && e.to === to)) {
    return false;
  }
  return isAcyclicGraph(nodeIds, [...doc.edges, { from, to }]);
}

/**
 * True iff embedding `targetKey` inside `hostKey` would NOT create an embed cycle
 * (including direct self-embed or `host -> ... -> target -> ... -> host`).
 */
export function canEmbedCurriculum(
  hostKey: string,
  targetKey: string,
  getDocument: (key: string) => CurriculumDocument | null,
): boolean {
  if (!hostKey || !targetKey || hostKey === targetKey) {
    return false;
  }
  // Walk all curricula reachable from targetKey; if hostKey is reachable, reject.
  const visited = new Set<string>();
  const stack = [targetKey];
  while (stack.length > 0) {
    const key = stack.pop()!;
    if (key === hostKey) {
      return false;
    }
    if (visited.has(key)) {
      continue;
    }
    visited.add(key);
    const doc = getDocument(key);
    if (!doc) {
      continue;
    }
    for (const node of doc.nodes) {
      if (node.kind === "curriculum") {
        stack.push(node.curriculumKey);
      }
    }
  }
  return true;
}

/**
 * Compute all ancestor curriculum keys (including `key` itself) that must be
 * excluded when picking a curriculum to embed inside `key`.
 */
export function disallowedEmbedTargets(
  hostKey: string,
  allCurriculumKeys: readonly string[],
  getDocument: (key: string) => CurriculumDocument | null,
): Set<string> {
  const disallowed = new Set<string>([hostKey]);
  for (const candidate of allCurriculumKeys) {
    if (!canEmbedCurriculum(hostKey, candidate, getDocument)) {
      disallowed.add(candidate);
    }
  }
  return disallowed;
}

export function collectionNodeSize(
  itemCount: number,
  displayMode: CurriculumDisplayMode = "cover",
  isSyllabus = false,
  expanded = false,
  measuredBodyHeight?: number,
): {
  width: number;
  height: number;
} {
  if (displayMode === "compact") {
    // Compact rows share one pitch so title, syllabus row and body stay evenly spaced.
    const compactTop = COMPACT_ROW_H + (isSyllabus ? COMPACT_ROW_H : 0);
    const progressH = isSyllabus && itemCount > 0 ? COMPACT_PROGRESS_H : 0;
    return {
      width: COMPACT_NODE_WIDTH,
      height: measuredBodyHeight ?? compactTop + COMPACT_ROW_H + progressH,
    };
  }
  const top = COLLECTION_NODE_HEADER_H + (isSyllabus ? SYLLABUS_META_H : 0);
  const padding = COLLECTION_NODE_PADDING_TOP + COLLECTION_NODE_PADDING_BOTTOM;
  let width: number;
  let estimatedBody: number;
  if (itemCount <= 0) {
    width =
      displayMode === "card" ? CARD_NODE_WIDTH : COLLECTION_NODE_MIN_WIDTH;
    estimatedBody = 52;
  } else if (displayMode === "card") {
    width = CARD_NODE_WIDTH;
    const visible = expanded
      ? itemCount
      : Math.min(itemCount, CARD_MAX_VISIBLE_ITEMS);
    const hasToggle = expanded || itemCount > CARD_MAX_VISIBLE_ITEMS;
    estimatedBody = visible * CARD_ROW_H + (hasToggle ? CARD_OVERFLOW_H : 0);
  } else if (expanded) {
    const cols = Math.min(itemCount, MAX_VISIBLE_COVERS);
    const rows = Math.ceil(itemCount / MAX_VISIBLE_COVERS);
    width = Math.max(
      COLLECTION_NODE_MIN_WIDTH,
      COLLECTION_NODE_PADDING_X * 2 +
        cols * COVER_WIDTH +
        (cols - 1) * COVER_GAP,
    );
    estimatedBody =
      rows * COVER_RAIL_HEIGHT + (rows - 1) * COVER_ROW_GAP + CARD_OVERFLOW_H;
  } else {
    const visible = Math.min(itemCount, MAX_VISIBLE_COVERS);
    const chip =
      itemCount > MAX_VISIBLE_COVERS ? COVER_GAP + OVERFLOW_CHIP_WIDTH : 0;
    width = Math.max(
      COLLECTION_NODE_MIN_WIDTH,
      COLLECTION_NODE_PADDING_X * 2 +
        visible * COVER_WIDTH +
        (visible - 1) * COVER_GAP +
        chip,
    );
    estimatedBody = COVER_RAIL_HEIGHT;
  }
  return {
    width,
    height: top + (measuredBodyHeight ?? padding + estimatedBody),
  };
}

export function itemNodeSize(
  displayMode: CurriculumDisplayMode = "cover",
  measuredBodyHeight?: number,
): { width: number; height: number } {
  const fallback =
    displayMode === "cover"
      ? COLLECTION_NODE_HEADER_H + COVER_RAIL_HEIGHT
      : COLLECTION_NODE_HEADER_H + 36;
  return {
    width: ITEM_COVER_NODE_WIDTH,
    height: measuredBodyHeight ?? fallback,
  };
}

/**
 * Longest-path rank from roots (0-indexed). Cycles are broken defensively.
 */
function computeRanks(
  nodes: readonly CurriculumNode[],
  edges: readonly CurriculumEdge[],
): Map<string, number> {
  const nodeIds = new Set(nodes.map((n) => n.id));
  const incoming = new Map<string, string[]>();
  const outgoing = new Map<string, string[]>();
  const inDegree = new Map<string, number>();

  for (const id of nodeIds) {
    incoming.set(id, []);
    outgoing.set(id, []);
    inDegree.set(id, 0);
  }
  for (const edge of edges) {
    if (
      !nodeIds.has(edge.from) ||
      !nodeIds.has(edge.to) ||
      edge.from === edge.to
    ) {
      continue;
    }
    outgoing.get(edge.from)!.push(edge.to);
    incoming.get(edge.to)!.push(edge.from);
    inDegree.set(edge.to, (inDegree.get(edge.to) ?? 0) + 1);
  }

  const rank = new Map<string, number>();
  const queue: string[] = [];
  for (const [id, deg] of inDegree) {
    if (deg === 0) {
      rank.set(id, 0);
      queue.push(id);
    }
  }

  while (queue.length > 0) {
    const id = queue.shift()!;
    const currentRank = rank.get(id) ?? 0;
    for (const next of outgoing.get(id) || []) {
      rank.set(next, Math.max(rank.get(next) ?? 0, currentRank + 1));
      const nextDeg = (inDegree.get(next) ?? 0) - 1;
      inDegree.set(next, nextDeg);
      if (nextDeg === 0) {
        queue.push(next);
      }
    }
  }

  for (const id of nodeIds) {
    if (!rank.has(id)) {
      rank.set(id, 0);
    }
  }
  return rank;
}

/** One node in a rank column, in top-to-bottom order. */
export type ColumnEntry = {
  id: string;
  height: number;
  /** User-pinned row; absent means "follow on below the node above". */
  row?: number;
};

/**
 * Row tracks shared across columns: row `i` starts where the `i`-th node of
 * the tallest-stacking column would sit with natural (unpinned) stacking.
 */
export function computeRowTops(
  columns: readonly (readonly Pick<ColumnEntry, "height">[])[],
): number[] {
  const rowTops: number[] = [];
  for (const column of columns) {
    let naturalY = CANVAS_PADDING;
    column.forEach((entry, idx) => {
      rowTops[idx] = Math.max(rowTops[idx] ?? CANVAS_PADDING, naturalY);
      naturalY += entry.height + NODE_GAP_Y;
    });
  }
  return rowTops;
}

/**
 * Stack a column top-to-bottom. Each node follows on below the previous one
 * unless it has a pinned `row` past its natural index, in which case it drops
 * to that row track (never overlapping the node above). The returned `row` is
 * the visual track index, strictly increasing down the column.
 */
export function placeColumn(
  entries: readonly ColumnEntry[],
  rowTops: readonly number[],
): Array<{ id: string; row: number; y: number }> {
  let cursorY = CANVAS_PADDING;
  let prevRow = -1;
  return entries.map((entry, idx) => {
    const pinned =
      typeof entry.row === "number" &&
      Number.isInteger(entry.row) &&
      entry.row > idx &&
      rowTops.length > 0
        ? Math.min(entry.row, rowTops.length - 1)
        : null;
    const y =
      pinned !== null ? Math.max(cursorY, rowTops[pinned] ?? cursorY) : cursorY;
    let visualRow = 0;
    for (let i = 0; i < rowTops.length; i++) {
      if (rowTops[i] <= y + 0.5) {
        visualRow = i;
      }
    }
    const row = Math.max(prevRow + 1, visualRow);
    prevRow = row;
    cursorY = y + entry.height + NODE_GAP_Y;
    return { id: entry.id, row, y };
  });
}

function resolveIncomingAnchor(target: LayoutNode): Point {
  if (target.childLayout && target.childLayout.entryNodeId) {
    const inner = target.childLayout.nodes.find(
      (n) => n.id === target.childLayout!.entryNodeId,
    );
    if (inner) {
      return {
        x: target.x + FRAME_PADDING + inner.x,
        y:
          target.y +
          FRAME_HEADER_H +
          FRAME_PADDING +
          inner.y +
          nodeAnchorOffsetY(inner.height),
      };
    }
  }
  return {
    x: target.x,
    y: target.y + nodeAnchorOffsetY(target.height),
  };
}

function resolveOutgoingAnchor(source: LayoutNode): Point {
  if (source.childLayout && source.childLayout.exitNodeIds.length > 0) {
    const exits = source.childLayout.nodes.filter((n) =>
      source.childLayout!.exitNodeIds.includes(n.id),
    );
    if (exits.length > 0) {
      const rightmost = exits.reduce((best, cur) =>
        cur.x + cur.width > best.x + best.width ? cur : best,
      );
      const midY =
        exits.reduce((sum, n) => sum + n.y + nodeAnchorOffsetY(n.height), 0) /
        exits.length;
      return {
        x: source.x + FRAME_PADDING + rightmost.x + rightmost.width,
        y: source.y + FRAME_HEADER_H + FRAME_PADDING + midY,
      };
    }
  }
  return {
    x: source.x + source.width,
    y: source.y + nodeAnchorOffsetY(source.height),
  };
}

/**
 * Depth-first layout of a curriculum and all nested curricula.
 */
export function layoutCurriculum(
  curriculumKey: string,
  ctx: LayoutContext,
  ancestors: ReadonlySet<string> = new Set(),
): CurriculumLayout {
  const doc = ctx.getDocument(curriculumKey);
  if (!doc || doc.nodes.length === 0) {
    return {
      curriculumKey,
      width: FRAME_EMPTY_WIDTH,
      height: FRAME_EMPTY_HEIGHT,
      nodes: [],
      edges: [],
      ranks: new Map(),
      rowTops: [],
      maxRank: 0,
      entryNodeId: null,
      exitNodeIds: [],
    };
  }

  const nextAncestors = new Set(ancestors);
  nextAncestors.add(curriculumKey);

  // 1. Measure each node depth-first.
  const measured = new Map<
    string,
    {
      width: number;
      height: number;
      childLayout: CurriculumLayout | null;
      missing: boolean;
    }
  >();

  for (const node of doc.nodes) {
    if (node.kind === "collection") {
      const count = ctx.getCollectionItemCount(node.collectionKey);
      if (count === null) {
        measured.set(node.id, {
          width: STUB_NODE_WIDTH,
          height: STUB_NODE_HEIGHT,
          childLayout: null,
          missing: true,
        });
      } else {
        const size = collectionNodeSize(
          count,
          ctx.displayMode,
          ctx.isSyllabusCollection?.(node.collectionKey) ?? false,
          ctx.isNodeExpanded?.(node.id) ?? false,
          ctx.getMeasuredBodyHeight?.(node.id),
        );
        measured.set(node.id, {
          ...size,
          childLayout: null,
          missing: false,
        });
      }
    } else if (node.kind === "item") {
      const exists = ctx.hasItem ? ctx.hasItem(node.itemKey) : true;
      if (!exists) {
        measured.set(node.id, {
          width: STUB_NODE_WIDTH,
          height: STUB_NODE_HEIGHT,
          childLayout: null,
          missing: true,
        });
      } else {
        const size = itemNodeSize(
          ctx.displayMode,
          ctx.getMeasuredBodyHeight?.(node.id),
        );
        measured.set(node.id, {
          ...size,
          childLayout: null,
          missing: false,
        });
      }
    } else {
      const targetDoc = nextAncestors.has(node.curriculumKey)
        ? null
        : ctx.getDocument(node.curriculumKey);
      if (!targetDoc) {
        measured.set(node.id, {
          width: STUB_NODE_WIDTH,
          height: STUB_NODE_HEIGHT,
          childLayout: null,
          missing: true,
        });
      } else {
        const childLayout = layoutCurriculum(
          node.curriculumKey,
          ctx,
          nextAncestors,
        );
        measured.set(node.id, {
          width: childLayout.width + FRAME_PADDING * 2,
          height: FRAME_HEADER_H + childLayout.height + FRAME_PADDING * 2,
          childLayout,
          missing: false,
        });
      }
    }
  }

  // 2. Rank siblings left-to-right and group by rank.
  const rankMap = computeRanks(doc.nodes, doc.edges);
  const byRank = new Map<number, CurriculumNode[]>();
  let maxRank = 0;
  for (const node of doc.nodes) {
    const r = rankMap.get(node.id) ?? 0;
    if (r > maxRank) {
      maxRank = r;
    }
    const bucket = byRank.get(r) ?? [];
    bucket.push(node);
    byRank.set(r, bucket);
  }

  const indexById = new Map<string, number>();
  doc.nodes.forEach((n, idx) => indexById.set(n.id, idx));

  for (const bucket of byRank.values()) {
    bucket.sort((a, b) => {
      const oa = a.rankOrder ?? Number.POSITIVE_INFINITY;
      const ob = b.rankOrder ?? Number.POSITIVE_INFINITY;
      if (oa !== ob) {
        return oa - ob;
      }
      return (indexById.get(a.id) ?? 0) - (indexById.get(b.id) ?? 0);
    });
  }

  // 3. Natural row tops, then per-column placement (see `placeColumn`).
  const columnEntries = new Map<number, ColumnEntry[]>();
  for (let r = 0; r <= maxRank; r++) {
    columnEntries.set(
      r,
      (byRank.get(r) ?? []).map((node) => ({
        id: node.id,
        height: measured.get(node.id)!.height,
        row: node.row,
      })),
    );
  }
  const rowTops = computeRowTops([...columnEntries.values()]);

  // 4. Place columns left-to-right.
  const layoutNodes: LayoutNode[] = [];
  const layoutNodeById = new Map<string, LayoutNode>();
  const ranks = new Map<number, LayoutNode[]>();

  let cursorX = CANVAS_PADDING;
  let maxBottom = CANVAS_PADDING;

  for (let r = 0; r <= maxRank; r++) {
    const bucket = byRank.get(r) ?? [];
    if (bucket.length === 0) {
      continue;
    }
    let colWidth = 0;
    const rankList: LayoutNode[] = [];
    const placed = placeColumn(columnEntries.get(r) ?? [], rowTops);

    for (let idx = 0; idx < bucket.length; idx++) {
      const node = bucket[idx];
      const m = measured.get(node.id)!;
      const { row, y } = placed[idx];
      colWidth = Math.max(colWidth, m.width);
      const ln: LayoutNode = {
        id: node.id,
        node,
        rank: r,
        row,
        x: cursorX,
        y,
        width: m.width,
        height: m.height,
        childLayout: m.childLayout,
        missing: m.missing,
      };
      layoutNodes.push(ln);
      layoutNodeById.set(ln.id, ln);
      rankList.push(ln);
      maxBottom = Math.max(maxBottom, y + m.height);
    }

    ranks.set(r, rankList);
    cursorX += colWidth + RANK_GAP_X;
  }

  const totalWidth = Math.max(
    FRAME_EMPTY_WIDTH,
    cursorX - RANK_GAP_X + CANVAS_PADDING,
  );
  const totalHeight = Math.max(FRAME_EMPTY_HEIGHT, maxBottom + CANVAS_PADDING);

  // 5. Resolve edges using inner entry/exit anchors for embedded maps.
  const layoutEdges: LayoutEdge[] = [];
  for (const edge of doc.edges) {
    const fromNode = layoutNodeById.get(edge.from);
    const toNode = layoutNodeById.get(edge.to);
    if (!fromNode || !toNode) {
      continue;
    }
    layoutEdges.push({
      id: edge.id,
      from: edge.from,
      to: edge.to,
      start: resolveOutgoingAnchor(fromNode),
      end: resolveIncomingAnchor(toNode),
    });
  }

  const firstRank = ranks.get(0) ?? [];
  const entryNodeId =
    doc.entryNodeId && layoutNodeById.has(doc.entryNodeId)
      ? doc.entryNodeId
      : (firstRank[0]?.id ?? layoutNodes[0]?.id ?? null);

  const lastRank = ranks.get(maxRank) ?? [];
  const exitNodeIds = lastRank.map((n) => n.id);

  return {
    curriculumKey,
    width: totalWidth,
    height: totalHeight,
    nodes: layoutNodes,
    edges: layoutEdges,
    ranks,
    rowTops,
    maxRank,
    entryNodeId,
    exitNodeIds,
  };
}

/** Smooth horizontal cubic bezier path for a directed edge. */
export function edgeBezierPath(start: Point, end: Point): string {
  const dx = Math.max(36, Math.abs(end.x - start.x) * 0.45);
  return `M ${start.x} ${start.y} C ${start.x + dx} ${start.y}, ${end.x - dx} ${end.y}, ${end.x} ${end.y}`;
}
