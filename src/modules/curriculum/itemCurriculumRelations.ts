/**
 * Pure graph queries for the item sidepanel's Curriculum section:
 * - Which curricula an item belongs to (directly, via a collection/syllabus
 *   node, or via a nested/embedded curriculum).
 * - Which items and collections directly precede or directly follow it,
 *   including relations inherited through collection or curriculum nesting.
 */

import type { CurriculumAnchor } from "./anchors";
import type {
  CurriculumDocument,
  CurriculumNode,
  CurriculumRecord,
} from "./curriculumNote";

export type ItemCurriculumMembershipPath =
  | { kind: "item" }
  | { kind: "collection"; collectionKey: string; classNumbers: number[] }
  | {
      kind: "embedded";
      embeddedCurriculumKey: string;
      embeddedCurriculumName: string;
    };

export interface ItemCurriculumMembership {
  curriculumKey: string;
  curriculumName: string;
  via: ItemCurriculumMembershipPath[];
}

export type CurriculumNeighbor =
  | {
      kind: "item";
      itemKey: string;
      curriculumKeys: string[];
    }
  | {
      kind: "collection";
      collectionKey: string;
      anchor?: CurriculumAnchor;
      curriculumKeys: string[];
    };

export interface ItemCurriculumSummary {
  memberships: ItemCurriculumMembership[];
  preceding: CurriculumNeighbor[];
  following: CurriculumNeighbor[];
}

export interface ItemCurriculumQueryInput {
  itemKey: string;
  itemCollectionKeys: ReadonlySet<string>;
  itemClassNumbersByCollectionKey: ReadonlyMap<string, ReadonlySet<number>>;
  recordsByKey: ReadonlyMap<string, CurriculumRecord>;
}

function anchorMatchesItem(
  anchor: CurriculumAnchor | undefined,
  collectionKey: string,
  input: ItemCurriculumQueryInput,
): boolean {
  if (!anchor) {
    return true;
  }
  if (anchor.kind === "item") {
    return anchor.itemKey === input.itemKey;
  }
  const classes = input.itemClassNumbersByCollectionKey.get(collectionKey);
  return classes ? classes.has(anchor.classNumber) : false;
}

function nodeMatchesItemDirectly(
  node: CurriculumNode,
  input: ItemCurriculumQueryInput,
): boolean {
  if (node.kind === "item") {
    return node.itemKey === input.itemKey;
  }
  if (node.kind === "collection") {
    return input.itemCollectionKeys.has(node.collectionKey);
  }
  return false;
}

function incomingEdgesForNode(
  doc: CurriculumDocument,
  node: CurriculumNode,
  input: ItemCurriculumQueryInput,
) {
  return doc.edges.filter((edge) => {
    if (edge.to !== node.id) {
      return false;
    }
    if (node.kind === "collection") {
      return anchorMatchesItem(edge.toAnchor, node.collectionKey, input);
    }
    return true;
  });
}

function outgoingEdgesForNode(
  doc: CurriculumDocument,
  node: CurriculumNode,
  input: ItemCurriculumQueryInput,
) {
  return doc.edges.filter((edge) => {
    if (edge.from !== node.id) {
      return false;
    }
    if (node.kind === "collection") {
      return anchorMatchesItem(edge.fromAnchor, node.collectionKey, input);
    }
    return true;
  });
}

/**
 * Whether `item` is contained inside `curriculumKey`, and whether any of its
 * occurrences sit at an entry (no incoming edges) or exit (no outgoing edges)
 * boundary of that curriculum.
 */
function inspectContainment(
  curriculumKey: string,
  input: ItemCurriculumQueryInput,
  visited: Set<string>,
): { contained: boolean; atEntry: boolean; atExit: boolean } {
  if (visited.has(curriculumKey)) {
    return { contained: false, atEntry: false, atExit: false };
  }
  const record = input.recordsByKey.get(curriculumKey);
  if (!record) {
    return { contained: false, atEntry: false, atExit: false };
  }
  const nextVisited = new Set(visited);
  nextVisited.add(curriculumKey);

  const doc = record.document;
  let contained = false;
  let atEntry = false;
  let atExit = false;

  for (const node of doc.nodes) {
    if (nodeMatchesItemDirectly(node, input)) {
      contained = true;
      if (incomingEdgesForNode(doc, node, input).length === 0) {
        atEntry = true;
      }
      if (outgoingEdgesForNode(doc, node, input).length === 0) {
        atExit = true;
      }
    } else if (node.kind === "curriculum") {
      const sub = inspectContainment(node.curriculumKey, input, nextVisited);
      if (sub.contained) {
        contained = true;
        if (sub.atEntry && doc.edges.every((edge) => edge.to !== node.id)) {
          atEntry = true;
        }
        if (sub.atExit && doc.edges.every((edge) => edge.from !== node.id)) {
          atExit = true;
        }
      }
    }
  }

  return { contained, atEntry, atExit };
}

type RawNeighbor =
  | { kind: "item"; itemKey: string }
  | { kind: "collection"; collectionKey: string; anchor?: CurriculumAnchor };

function resolveBoundaryNeighbors(
  node: CurriculumNode,
  anchor: CurriculumAnchor | undefined,
  side: "preceding" | "following",
  input: ItemCurriculumQueryInput,
  visited: Set<string>,
): RawNeighbor[] {
  if (node.kind === "item") {
    return node.itemKey === input.itemKey
      ? []
      : [{ kind: "item", itemKey: node.itemKey }];
  }
  if (node.kind === "collection") {
    if (anchor?.kind === "item") {
      return anchor.itemKey === input.itemKey
        ? []
        : [{ kind: "item", itemKey: anchor.itemKey }];
    }
    return [
      {
        kind: "collection",
        collectionKey: node.collectionKey,
        ...(anchor ? { anchor } : {}),
      },
    ];
  }

  // Embedded curriculum: expand to its sink nodes (for preceding) or source
  // nodes (for following) so callers see concrete items and collections.
  if (visited.has(node.curriculumKey)) {
    return [];
  }
  const embedded = input.recordsByKey.get(node.curriculumKey);
  if (!embedded) {
    return [];
  }
  const nextVisited = new Set(visited);
  nextVisited.add(node.curriculumKey);

  const doc = embedded.document;
  const boundaryNodes = doc.nodes.filter((child) =>
    side === "preceding"
      ? doc.edges.every((edge) => edge.from !== child.id)
      : doc.edges.every((edge) => edge.to !== child.id),
  );

  const results: RawNeighbor[] = [];
  for (const child of boundaryNodes) {
    results.push(
      ...resolveBoundaryNeighbors(child, undefined, side, input, nextVisited),
    );
  }
  return results;
}

function neighborIdentityKey(neighbor: RawNeighbor): string {
  if (neighbor.kind === "item") {
    return `item:${neighbor.itemKey}`;
  }
  const anchorSuffix =
    neighbor.anchor?.kind === "class"
      ? `:class:${neighbor.anchor.classNumber}`
      : neighbor.anchor?.kind === "item"
        ? `:item:${neighbor.anchor.itemKey}`
        : "";
  return `collection:${neighbor.collectionKey}${anchorSuffix}`;
}

function addNeighbor(
  map: Map<string, CurriculumNeighbor>,
  raw: RawNeighbor,
  curriculumKey: string,
): void {
  const key = neighborIdentityKey(raw);
  const existing = map.get(key);
  if (existing) {
    if (!existing.curriculumKeys.includes(curriculumKey)) {
      existing.curriculumKeys.push(curriculumKey);
    }
    return;
  }
  map.set(key, {
    ...raw,
    curriculumKeys: [curriculumKey],
  });
}

export function computeItemCurriculumSummary(
  input: ItemCurriculumQueryInput,
): ItemCurriculumSummary {
  const memberships: ItemCurriculumMembership[] = [];
  const precedingMap = new Map<string, CurriculumNeighbor>();
  const followingMap = new Map<string, CurriculumNeighbor>();

  const sortedRecords = Array.from(input.recordsByKey.values()).sort((a, b) =>
    a.name.localeCompare(b.name),
  );

  for (const record of sortedRecords) {
    const doc = record.document;
    const nodeById = new Map<string, CurriculumNode>();
    for (const node of doc.nodes) {
      nodeById.set(node.id, node);
    }

    const via: ItemCurriculumMembershipPath[] = [];
    const seenCollectionKeys = new Set<string>();
    const seenEmbeddedKeys = new Set<string>();
    let hasDirectItem = false;

    for (const node of doc.nodes) {
      if (node.kind === "item" && node.itemKey === input.itemKey) {
        if (!hasDirectItem) {
          hasDirectItem = true;
          via.push({ kind: "item" });
        }
        for (const edge of incomingEdgesForNode(doc, node, input)) {
          const fromNode = nodeById.get(edge.from);
          if (!fromNode) continue;
          for (const raw of resolveBoundaryNeighbors(
            fromNode,
            edge.fromAnchor,
            "preceding",
            input,
            new Set([record.noteKey]),
          )) {
            addNeighbor(precedingMap, raw, record.noteKey);
          }
        }
        for (const edge of outgoingEdgesForNode(doc, node, input)) {
          const toNode = nodeById.get(edge.to);
          if (!toNode) continue;
          for (const raw of resolveBoundaryNeighbors(
            toNode,
            edge.toAnchor,
            "following",
            input,
            new Set([record.noteKey]),
          )) {
            addNeighbor(followingMap, raw, record.noteKey);
          }
        }
      } else if (
        node.kind === "collection" &&
        input.itemCollectionKeys.has(node.collectionKey)
      ) {
        if (!seenCollectionKeys.has(node.collectionKey)) {
          seenCollectionKeys.add(node.collectionKey);
          const classNumbers = Array.from(
            input.itemClassNumbersByCollectionKey.get(node.collectionKey) ?? [],
          ).sort((a, b) => a - b);
          via.push({
            kind: "collection",
            collectionKey: node.collectionKey,
            classNumbers,
          });
        }
        for (const edge of incomingEdgesForNode(doc, node, input)) {
          const fromNode = nodeById.get(edge.from);
          if (!fromNode) continue;
          for (const raw of resolveBoundaryNeighbors(
            fromNode,
            edge.fromAnchor,
            "preceding",
            input,
            new Set([record.noteKey]),
          )) {
            addNeighbor(precedingMap, raw, record.noteKey);
          }
        }
        for (const edge of outgoingEdgesForNode(doc, node, input)) {
          const toNode = nodeById.get(edge.to);
          if (!toNode) continue;
          for (const raw of resolveBoundaryNeighbors(
            toNode,
            edge.toAnchor,
            "following",
            input,
            new Set([record.noteKey]),
          )) {
            addNeighbor(followingMap, raw, record.noteKey);
          }
        }
      } else if (node.kind === "curriculum") {
        const sub = inspectContainment(
          node.curriculumKey,
          input,
          new Set([record.noteKey]),
        );
        if (!sub.contained) {
          continue;
        }
        if (!seenEmbeddedKeys.has(node.curriculumKey)) {
          seenEmbeddedKeys.add(node.curriculumKey);
          const embeddedRec = input.recordsByKey.get(node.curriculumKey);
          via.push({
            kind: "embedded",
            embeddedCurriculumKey: node.curriculumKey,
            embeddedCurriculumName: embeddedRec?.name ?? node.curriculumKey,
          });
        }
        if (sub.atEntry) {
          for (const edge of doc.edges) {
            if (edge.to !== node.id) continue;
            const fromNode = nodeById.get(edge.from);
            if (!fromNode) continue;
            for (const raw of resolveBoundaryNeighbors(
              fromNode,
              edge.fromAnchor,
              "preceding",
              input,
              new Set([record.noteKey]),
            )) {
              addNeighbor(precedingMap, raw, record.noteKey);
            }
          }
        }
        if (sub.atExit) {
          for (const edge of doc.edges) {
            if (edge.from !== node.id) continue;
            const toNode = nodeById.get(edge.to);
            if (!toNode) continue;
            for (const raw of resolveBoundaryNeighbors(
              toNode,
              edge.toAnchor,
              "following",
              input,
              new Set([record.noteKey]),
            )) {
              addNeighbor(followingMap, raw, record.noteKey);
            }
          }
        }
      }
    }

    if (via.length > 0) {
      memberships.push({
        curriculumKey: record.noteKey,
        curriculumName: record.name,
        via,
      });
    }
  }

  return {
    memberships,
    preceding: Array.from(precedingMap.values()),
    following: Array.from(followingMap.values()),
  };
}
