import { assert } from "chai";
import {
  collectionPublishKey,
  curriculumPublishKey,
  getPublishStatus,
  publishStatusSetter,
  setPublishStatus,
} from "../src/modules/react-zotero-sync/publishState";

const a = collectionPublishKey(900001);
const b = collectionPublishKey(900002);
const map = curriculumPublishKey(1, "ABCD1234");

describe("publishState", function () {
  afterEach(function () {
    for (const key of [a, b, map]) {
      setPublishStatus(key, { kind: "idle" });
    }
  });

  it("defaults every target to idle", function () {
    assert.deepEqual(getPublishStatus(a), { kind: "idle" });
    assert.deepEqual(getPublishStatus(map), { kind: "idle" });
  });

  it("keeps each target's status separate", function () {
    const setA = publishStatusSetter(a);
    setA({ kind: "uploading", current: 2, total: 5 });
    setPublishStatus(b, { kind: "error", message: "nope" });
    assert.deepEqual(getPublishStatus(a), {
      kind: "uploading",
      current: 2,
      total: 5,
    });
    assert.deepEqual(getPublishStatus(b), { kind: "error", message: "nope" });
    assert.deepEqual(getPublishStatus(map), { kind: "idle" });
  });

  it("a bound setter keeps writing to its own target", function () {
    const setA = publishStatusSetter(a);
    setPublishStatus(b, { kind: "preparing" });
    setA({ kind: "done", url: "https://example.org/a/" });
    assert.deepEqual(getPublishStatus(a), {
      kind: "done",
      url: "https://example.org/a/",
    });
    assert.deepEqual(getPublishStatus(b), { kind: "preparing" });
  });

  it("keys collections and curriculum maps apart", function () {
    assert.notEqual(collectionPublishKey(1), curriculumPublishKey(1, "1"));
  });
});
