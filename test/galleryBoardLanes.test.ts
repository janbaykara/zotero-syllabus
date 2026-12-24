import { assert } from "chai";
import {
  UNSORTED_LANE_ID,
  boardMoves,
  buildCollectionLanes,
  buildTagLanes,
  changedLanes,
  coerceBoardLanes,
  collectionLaneId,
  collectionMovePlan,
  mergeBoardTags,
  orderLaneKeys,
  parseBoardTagList,
  resolveBoardLanes,
  serializeBoardLanes,
  spliceLaneOrder,
  tagLaneId,
  tagLaneIndex,
  tagMovePlan,
} from "../src/modules/galleryBoardLanes";

describe("gallery board", function () {
  describe("lane settings", function () {
    it("coerces empty and invalid values to an empty tag board", function () {
      assert.deepEqual(coerceBoardLanes(""), { source: "tags", tags: [] });
      assert.deepEqual(coerceBoardLanes("{nope"), { source: "tags", tags: [] });
      assert.deepEqual(coerceBoardLanes({ source: "x" }), {
        source: "tags",
        tags: [],
      });
    });

    it("round-trips tag and subcollection configs", function () {
      const tags = {
        source: "tags" as const,
        tags: [" To read", "Reading", "To read"],
      };
      assert.deepEqual(coerceBoardLanes(serializeBoardLanes(tags)), {
        source: "tags",
        tags: ["To read", "Reading"],
      });
      assert.deepEqual(
        coerceBoardLanes(
          serializeBoardLanes({ source: "subcollections", tags: ["a"] }),
        ),
        { source: "subcollections", tags: ["a"] },
      );
    });

    it("reads subcollection configs saved without a tag list", function () {
      assert.deepEqual(coerceBoardLanes('{"source":"subcollections"}'), {
        source: "subcollections",
        tags: [],
      });
    });

    it("round-trips hidden lane ids and omits empty hidden arrays", function () {
      assert.deepEqual(
        coerceBoardLanes(
          serializeBoardLanes({
            source: "tags",
            tags: ["a", "b"],
            hidden: ["unsorted", "tag:a", "unsorted"],
          }),
        ),
        { source: "tags", tags: ["a", "b"], hidden: ["unsorted", "tag:a"] },
      );
      assert.deepEqual(
        coerceBoardLanes(
          serializeBoardLanes({ source: "tags", tags: ["a"], hidden: [] }),
        ),
        { source: "tags", tags: ["a"] },
      );
    });

    it("merges tags-box edits without reordering kept columns", function () {
      assert.deepEqual(
        mergeBoardTags(
          ["to-read", "reading", "done"],
          ["done", "new", "to-read"],
        ),
        ["to-read", "done", "new"],
      );
      assert.deepEqual(mergeBoardTags(["Reading"], ["reading"]), ["Reading"]);
    });

    it("parses comma-separated tag lists", function () {
      assert.deepEqual(parseBoardTagList("a, b ,,a, c"), ["a", "b", "c"]);
    });

    it("falls back to tags where subcollection columns are not allowed", function () {
      const lanes = { source: "subcollections" as const, tags: ["a"] };
      assert.deepEqual(resolveBoardLanes(lanes, false), {
        source: "tags",
        tags: ["a"],
      });
      assert.deepEqual(resolveBoardLanes(lanes, true), lanes);
    });
  });

  describe("building lanes", function () {
    it("puts multi-tag items in the right-most matching column", function () {
      const laneTags = ["backlog", "reading", "done"];
      assert.equal(tagLaneIndex(["backlog", "done"], laneTags), 2);
      assert.equal(tagLaneIndex(["other"], laneTags), -1);

      const lanes = buildTagLanes(
        [
          { key: "A", tags: ["backlog"] },
          { key: "B", tags: ["backlog", "reading", "x"] },
          { key: "C", tags: [] },
        ],
        laneTags,
      );
      assert.deepEqual(lanes, {
        [UNSORTED_LANE_ID]: ["C"],
        [tagLaneId("backlog")]: ["A"],
        [tagLaneId("reading")]: ["B"],
        [tagLaneId("done")]: [],
      });
    });

    it("groups items by child subtree, parent-only items in Unsorted", function () {
      const lanes = buildCollectionLanes(
        [
          { key: "A", collectionIds: [1] },
          { key: "B", collectionIds: [2] },
          { key: "C", collectionIds: [21] },
          { key: "D", collectionIds: [2, 3] },
        ],
        [
          { collectionId: 2, subtreeIds: new Set([2, 21]) },
          { collectionId: 3, subtreeIds: new Set([3]) },
        ],
      );
      assert.deepEqual(lanes, {
        [UNSORTED_LANE_ID]: ["A"],
        [collectionLaneId(2)]: ["B", "C"],
        [collectionLaneId(3)]: ["D"],
      });
    });

    it("orders a lane by reading order, then input order, done last", function () {
      assert.deepEqual(
        orderLaneKeys(["A", "B", "C", "D"], ["C", "X", "A"], new Set(["C"])),
        ["A", "B", "D", "C"],
      );
    });
  });

  describe("writing order", function () {
    it("reorders a lane in place without moving other lanes' keys", function () {
      // Lane keys a1/a2/a3 interleave with other-lane keys x/y.
      const global = ["a1", "x", "a2", "y", "a3"];
      assert.deepEqual(
        spliceLaneOrder(global, ["a1", "a2", "a3"], ["a3", "a1", "a2"]),
        ["a3", "x", "a1", "y", "a2"],
      );
    });

    it("inserts keys moved into a lane after its last slot", function () {
      const global = ["a1", "x", "a2", "y"];
      assert.deepEqual(
        spliceLaneOrder(global, ["a1", "a2"], ["a1", "m", "a2"]),
        ["a1", "x", "m", "a2", "y"],
      );
    });

    it("appends a lane with no ordered keys at the end", function () {
      assert.deepEqual(spliceLaneOrder(["x"], ["a"], ["b", "a"]), [
        "x",
        "b",
        "a",
      ]);
    });

    it("reports moved keys and changed lanes", function () {
      const prev = { unsorted: ["A", "B"], "tag:t": ["C"] };
      const next = { unsorted: ["B"], "tag:t": ["A", "C"] };
      assert.deepEqual(boardMoves(prev, next, ["A"]), [
        { key: "A", fromLane: "unsorted", toLane: "tag:t" },
      ]);
      assert.deepEqual(changedLanes(prev, next), ["unsorted", "tag:t"]);
    });
  });

  describe("move plans", function () {
    it("swaps column tags and leaves other tags alone", function () {
      assert.deepEqual(
        tagMovePlan(
          ["backlog", "reading", "keep"],
          ["backlog", "reading", "done"],
          "done",
        ),
        { remove: ["backlog", "reading"], add: "done" },
      );
      assert.deepEqual(tagMovePlan(["reading"], ["backlog", "reading"], null), {
        remove: ["reading"],
        add: null,
      });
    });

    it("moves within the collection tree only", function () {
      assert.deepEqual(collectionMovePlan([1, 2, 99], new Set([1, 2, 3]), 3), {
        add: true,
        remove: [1, 2],
      });
      assert.deepEqual(collectionMovePlan([3], new Set([1, 3]), 3), {
        add: false,
        remove: [],
      });
    });
  });
});
