import { assert } from "chai";
import {
  cloneCurriculumDocument,
  type CurriculumDocument,
} from "../src/modules/curriculum/curriculumNote";

describe("cloneCurriculumDocument", function () {
  it("clones nodes, edges, anchors, description, and entryNodeId with fresh IDs", function () {
    const source: CurriculumDocument = {
      version: 1,
      description: "Introductory track",
      entryNodeId: "n1",
      nodes: [
        {
          id: "n1",
          kind: "collection",
          collectionKey: "COL_A",
          rankOrder: 0,
          row: 0,
          completed: true,
        },
        {
          id: "n2",
          kind: "item",
          itemKey: "ITEM_B",
          rankOrder: 1,
          row: 0,
        },
        {
          id: "n3",
          kind: "curriculum",
          curriculumKey: "CUR_C",
          rankOrder: 2,
          row: 1,
        },
      ],
      edges: [
        {
          id: "e1",
          from: "n1",
          to: "n2",
          fromAnchor: { kind: "class", classNumber: 2 },
        },
        {
          id: "e2",
          from: "n2",
          to: "n3",
          toAnchor: { kind: "item", itemKey: "ITEM_X" },
        },
      ],
    };

    const cloned = cloneCurriculumDocument(source);

    assert.equal(cloned.version, 1);
    assert.equal(cloned.description, "Introductory track");
    assert.equal(cloned.nodes.length, 3);
    assert.equal(cloned.edges.length, 2);

    // Every node and edge gets a new ID.
    const sourceNodeIds = new Set(source.nodes.map((n) => n.id));
    for (const node of cloned.nodes) {
      assert.isFalse(sourceNodeIds.has(node.id));
    }
    const sourceEdgeIds = new Set(source.edges.map((e) => e.id));
    for (const edge of cloned.edges) {
      assert.isFalse(sourceEdgeIds.has(edge.id));
    }

    // Node payloads and order are preserved.
    assert.equal(cloned.nodes[0].kind, "collection");
    if (cloned.nodes[0].kind === "collection") {
      assert.equal(cloned.nodes[0].collectionKey, "COL_A");
      assert.equal(cloned.nodes[0].completed, true);
      assert.equal(cloned.nodes[0].rankOrder, 0);
      assert.equal(cloned.nodes[0].row, 0);
    }
    assert.equal(cloned.nodes[1].kind, "item");
    if (cloned.nodes[1].kind === "item") {
      assert.equal(cloned.nodes[1].itemKey, "ITEM_B");
    }
    assert.equal(cloned.nodes[2].kind, "curriculum");
    if (cloned.nodes[2].kind === "curriculum") {
      assert.equal(cloned.nodes[2].curriculumKey, "CUR_C");
    }

    // Entry node and edges are remapped to the new node IDs.
    assert.equal(cloned.entryNodeId, cloned.nodes[0].id);
    assert.equal(cloned.edges[0].from, cloned.nodes[0].id);
    assert.equal(cloned.edges[0].to, cloned.nodes[1].id);
    assert.deepEqual(cloned.edges[0].fromAnchor, {
      kind: "class",
      classNumber: 2,
    });
    assert.equal(cloned.edges[1].from, cloned.nodes[1].id);
    assert.equal(cloned.edges[1].to, cloned.nodes[2].id);
    assert.deepEqual(cloned.edges[1].toAnchor, {
      kind: "item",
      itemKey: "ITEM_X",
    });

    // Mutating cloned anchors does not mutate source.
    if (cloned.edges[0].fromAnchor?.kind === "class") {
      cloned.edges[0].fromAnchor.classNumber = 99;
    }
    assert.deepEqual(source.edges[0].fromAnchor, {
      kind: "class",
      classNumber: 2,
    });
  });
});
