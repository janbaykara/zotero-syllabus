import { assert, describe, it } from "vitest";
import {
  applyDropIndicatorMove,
  applyMultiDropIndicatorMove,
  dropEdgeForPointer,
  idsInContainerOrder,
  moveMultipleToContainerEnd,
  moveToContainerEnd,
  resolveDragIds,
} from "../src/dropIndicator";

const rect = { left: 0, top: 0, width: 100, height: 40 };

describe("dropEdgeForPointer", function () {
  it("splits vertically at the midpoint", function () {
    assert.equal(
      dropEdgeForPointer({ x: 90, y: 19 }, rect, "vertical"),
      "before",
    );
    assert.equal(
      dropEdgeForPointer({ x: 0, y: 20 }, rect, "vertical"),
      "after",
    );
  });

  it("splits horizontally at the midpoint", function () {
    assert.equal(
      dropEdgeForPointer({ x: 49, y: 39 }, rect, "horizontal"),
      "before",
    );
    assert.equal(
      dropEdgeForPointer({ x: 50, y: 0 }, rect, "horizontal"),
      "after",
    );
  });
});

describe("applyDropIndicatorMove", function () {
  const lists = () => ({ ordered: ["a", "b", "c", "d"], rest: ["x", "y"] });

  it("moves forward within a list", function () {
    assert.deepEqual(
      applyDropIndicatorMove(lists(), "a", "c", "after").ordered,
      ["b", "c", "a", "d"],
    );
    assert.deepEqual(
      applyDropIndicatorMove(lists(), "a", "c", "before").ordered,
      ["b", "a", "c", "d"],
    );
  });

  it("moves backward within a list", function () {
    assert.deepEqual(
      applyDropIndicatorMove(lists(), "d", "b", "before").ordered,
      ["a", "d", "b", "c"],
    );
    assert.deepEqual(
      applyDropIndicatorMove(lists(), "d", "b", "after").ordered,
      ["a", "b", "d", "c"],
    );
  });

  it("moves across lists", function () {
    const next = applyDropIndicatorMove(lists(), "y", "a", "before");
    assert.deepEqual(next.ordered, ["y", "a", "b", "c", "d"]);
    assert.deepEqual(next.rest, ["x"]);
  });

  it("returns the same object for no-ops and unknown ids", function () {
    const input = lists();
    assert.strictEqual(applyDropIndicatorMove(input, "a", "a", "after"), input);
    assert.strictEqual(
      applyDropIndicatorMove(input, "zz", "a", "after"),
      input,
    );
    assert.strictEqual(
      applyDropIndicatorMove(input, "a", "zz", "after"),
      input,
    );
  });

  it("does not mutate the input", function () {
    const input = lists();
    applyDropIndicatorMove(input, "a", "y", "after");
    assert.deepEqual(input, lists());
  });
});

describe("multi-drag helpers", function () {
  const lists = () => ({ ordered: ["a", "b", "c", "d"], rest: ["x", "y"] });

  it("idsInContainerOrder keeps list order and drops unknown ids", function () {
    assert.deepEqual(idsInContainerOrder(lists(), ["y", "zz", "b", "a"]), [
      "a",
      "b",
      "y",
    ]);
  });

  it("resolveDragIds uses the selection only when it contains the source", function () {
    assert.deepEqual(resolveDragIds(lists(), "c", ["d", "c"]), ["c", "d"]);
    assert.deepEqual(resolveDragIds(lists(), "a", ["d", "c"]), ["a"]);
    assert.deepEqual(resolveDragIds(lists(), "a", ["a"]), ["a"]);
    assert.deepEqual(resolveDragIds(lists(), "a", null), ["a"]);
  });

  it("applyMultiDropIndicatorMove moves a block to the target edge", function () {
    const next = applyMultiDropIndicatorMove(lists(), ["b", "x"], "d", "after");
    assert.deepEqual(next.ordered, ["a", "c", "d", "b", "x"]);
    assert.deepEqual(next.rest, ["y"]);
  });

  it("applyMultiDropIndicatorMove ignores drops onto a moving id", function () {
    const input = lists();
    assert.strictEqual(
      applyMultiDropIndicatorMove(input, ["a", "b"], "b", "after"),
      input,
    );
  });

  it("moveToContainerEnd / moveMultipleToContainerEnd append or prepend", function () {
    assert.deepEqual(moveToContainerEnd(lists(), "a", "rest").rest, [
      "x",
      "y",
      "a",
    ]);
    const next = moveMultipleToContainerEnd(
      lists(),
      ["y", "c"],
      "ordered",
      "before",
    );
    assert.deepEqual(next.ordered, ["y", "c", "a", "b", "d"]);
    assert.deepEqual(next.rest, ["x"]);
    const input = lists();
    assert.strictEqual(moveToContainerEnd(input, "a", "missing"), input);
  });
});
