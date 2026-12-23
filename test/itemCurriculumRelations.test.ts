import { assert } from "chai";
import { computeItemCurriculumSummary } from "../src/modules/curriculum/itemCurriculumRelations";
import type {
  CurriculumDocument,
  CurriculumRecord,
} from "../src/modules/curriculum/curriculumNote";

function makeRecord(
  noteKey: string,
  name: string,
  document: Partial<CurriculumDocument>,
): CurriculumRecord {
  return {
    libraryID: 1,
    noteId: 1,
    noteKey,
    name,
    noteVersion: 1,
    document: {
      version: 1,
      nodes: document.nodes ?? [],
      edges: document.edges ?? [],
      ...(document.entryNodeId ? { entryNodeId: document.entryNodeId } : {}),
    },
  };
}

describe("computeItemCurriculumSummary", function () {
  it("finds direct item membership and direct item/collection neighbors", function () {
    const c1 = makeRecord("C1", "Foundations", {
      nodes: [
        { id: "n1", kind: "collection", collectionKey: "COL_A" },
        { id: "n2", kind: "item", itemKey: "ITEM_TARGET" },
        { id: "n3", kind: "item", itemKey: "ITEM_NEXT" },
      ],
      edges: [
        { id: "e1", from: "n1", to: "n2" },
        { id: "e2", from: "n2", to: "n3" },
      ],
    });

    const summary = computeItemCurriculumSummary({
      itemKey: "ITEM_TARGET",
      itemCollectionKeys: new Set(),
      itemClassNumbersByCollectionKey: new Map(),
      recordsByKey: new Map([["C1", c1]]),
    });

    assert.deepEqual(summary.memberships, [
      {
        curriculumKey: "C1",
        curriculumName: "Foundations",
        via: [{ kind: "item" }],
      },
    ]);
    assert.deepEqual(summary.preceding, [
      { kind: "collection", collectionKey: "COL_A", curriculumKeys: ["C1"] },
    ]);
    assert.deepEqual(summary.following, [
      { kind: "item", itemKey: "ITEM_NEXT", curriculumKeys: ["C1"] },
    ]);
  });

  it("includes parent collection/syllabus/class and respects class anchors", function () {
    const c1 = makeRecord("C1", "Course Path", {
      nodes: [
        { id: "n1", kind: "item", itemKey: "ITEM_PRE_ALL" },
        { id: "n2", kind: "item", itemKey: "ITEM_PRE_CLASS2" },
        { id: "n3", kind: "item", itemKey: "ITEM_PRE_CLASS3" },
        { id: "n4", kind: "collection", collectionKey: "SYL_1" },
        { id: "n5", kind: "collection", collectionKey: "COL_NEXT" },
      ],
      edges: [
        { id: "e1", from: "n1", to: "n4" },
        {
          id: "e2",
          from: "n2",
          to: "n4",
          toAnchor: { kind: "class", classNumber: 2 },
        },
        {
          id: "e3",
          from: "n3",
          to: "n4",
          toAnchor: { kind: "class", classNumber: 3 },
        },
        {
          id: "e4",
          from: "n4",
          to: "n5",
          fromAnchor: { kind: "class", classNumber: 2 },
        },
      ],
    });

    const summary = computeItemCurriculumSummary({
      itemKey: "ITEM_TARGET",
      itemCollectionKeys: new Set(["SYL_1"]),
      itemClassNumbersByCollectionKey: new Map([["SYL_1", new Set([2])]]),
      recordsByKey: new Map([["C1", c1]]),
    });

    assert.deepEqual(summary.memberships, [
      {
        curriculumKey: "C1",
        curriculumName: "Course Path",
        via: [
          {
            kind: "collection",
            collectionKey: "SYL_1",
            classNumbers: [2],
          },
        ],
      },
    ]);
    assert.deepEqual(
      summary.preceding.map((n) => (n.kind === "item" ? n.itemKey : "")),
      ["ITEM_PRE_ALL", "ITEM_PRE_CLASS2"],
    );
    assert.deepEqual(summary.following, [
      { kind: "collection", collectionKey: "COL_NEXT", curriculumKeys: ["C1"] },
    ]);
  });

  it("propagates direct predecessors and successors across nested curricula", function () {
    const child = makeRecord("CHILD", "Sub Track", {
      nodes: [
        { id: "c1", kind: "item", itemKey: "ITEM_A" },
        { id: "c2", kind: "item", itemKey: "ITEM_B" },
      ],
      edges: [{ id: "ce1", from: "c1", to: "c2" }],
    });
    const parent = makeRecord("PARENT", "Main Track", {
      nodes: [
        { id: "p1", kind: "collection", collectionKey: "COL_BEFORE" },
        { id: "p2", kind: "curriculum", curriculumKey: "CHILD" },
        { id: "p3", kind: "collection", collectionKey: "COL_AFTER" },
      ],
      edges: [
        { id: "pe1", from: "p1", to: "p2" },
        { id: "pe2", from: "p2", to: "p3" },
      ],
    });
    const recordsByKey = new Map([
      ["CHILD", child],
      ["PARENT", parent],
    ]);

    const summaryA = computeItemCurriculumSummary({
      itemKey: "ITEM_A",
      itemCollectionKeys: new Set(),
      itemClassNumbersByCollectionKey: new Map(),
      recordsByKey,
    });
    assert.deepEqual(
      summaryA.memberships.map((m) => m.curriculumKey),
      ["PARENT", "CHILD"],
    );
    assert.deepEqual(summaryA.preceding, [
      {
        kind: "collection",
        collectionKey: "COL_BEFORE",
        curriculumKeys: ["PARENT"],
      },
    ]);
    assert.deepEqual(summaryA.following, [
      { kind: "item", itemKey: "ITEM_B", curriculumKeys: ["CHILD"] },
    ]);

    const summaryB = computeItemCurriculumSummary({
      itemKey: "ITEM_B",
      itemCollectionKeys: new Set(),
      itemClassNumbersByCollectionKey: new Map(),
      recordsByKey,
    });
    assert.deepEqual(summaryB.preceding, [
      { kind: "item", itemKey: "ITEM_A", curriculumKeys: ["CHILD"] },
    ]);
    assert.deepEqual(summaryB.following, [
      {
        kind: "collection",
        collectionKey: "COL_AFTER",
        curriculumKeys: ["PARENT"],
      },
    ]);
  });
});
