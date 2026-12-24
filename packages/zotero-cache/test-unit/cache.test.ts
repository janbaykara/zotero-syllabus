import { afterEach, assert, beforeEach, describe, it } from "vitest";
import { z } from "zod";
import {
  isItemRemovalEvent,
  isObjectLifecycleEvent,
  zoteroCache,
} from "../src/index";
import {
  installFakeZotero,
  type FakeZotero,
} from "../../zotero-jotai-state/test-unit/fakeZotero";

type FakeCollection = { id: number; libraryID: number; key: string };

let zotero: FakeZotero;
let itemLookups: number;
let collectionLookups: number;
const collections = new Map<number, FakeCollection>();

beforeEach(function () {
  zotero = installFakeZotero();
  itemLookups = 0;
  collectionLookups = 0;
  collections.clear();
  collections.set(10, { id: 10, libraryID: 1, key: "AAAA" });
  collections.set(11, { id: 11, libraryID: 1, key: "BBBB" });

  const fake = (globalThis as unknown as { Zotero: Record<string, unknown> })
    .Zotero;
  fake.Items = {
    get: (id: number) => {
      itemLookups++;
      return id > 0 ? { id } : false;
    },
  };
  fake.Collections = {
    get: (id: number) => {
      collectionLookups++;
      return collections.get(id) ?? false;
    },
    getByLibraryAndKey: (libraryID: number, key: string) => {
      collectionLookups++;
      for (const c of collections.values()) {
        if (c.libraryID === libraryID && c.key === key) return c;
      }
      return false;
    },
  };
  zoteroCache.initialize();
});

afterEach(function () {
  zoteroCache.shutdown();
});

describe("notifier event helpers", function () {
  it("classifies lifecycle and removal events", function () {
    for (const event of ["add", "modify", "trash", "delete", "restore"]) {
      assert.isTrue(isObjectLifecycleEvent(event), event);
    }
    assert.isFalse(isObjectLifecycleEvent("select"));
    assert.isTrue(isItemRemovalEvent("trash"));
    assert.isTrue(isItemRemovalEvent("delete"));
    assert.isFalse(isItemRemovalEvent("modify"));
  });
});

describe("zoteroCache items", function () {
  it("caches lookups until a lifecycle event for that id", function () {
    const first = zoteroCache.getItem(5);
    assert.strictEqual(zoteroCache.getItem(5), first);
    assert.equal(itemLookups, 1);

    zotero.notify("select", "item", [5]);
    zoteroCache.getItem(5);
    assert.equal(itemLookups, 1);

    zotero.notify("modify", "item", [5]);
    zoteroCache.getItem(5);
    assert.equal(itemLookups, 2);
  });

  it("does not cache misses", function () {
    assert.isUndefined(zoteroCache.getItem(-1));
    assert.isUndefined(zoteroCache.getItem(-1));
    assert.equal(itemLookups, 2);
  });
});

describe("zoteroCache collections", function () {
  it("shares one entry between id and library:key lookups", function () {
    const byId = zoteroCache.getCollection(10);
    assert.strictEqual(zoteroCache.getCollection([1, "AAAA"]), byId);
    assert.equal(collectionLookups, 1);
  });

  it("invalidates by id on collection events", function () {
    zoteroCache.getCollection([1, "BBBB"]);
    zotero.notify("delete", "collection", [11]);
    zoteroCache.getCollection(11);
    assert.equal(collectionLookups, 2);
  });

  it("invalidateCollectionByKey forces a fresh lookup", function () {
    zoteroCache.getCollection(10);
    zoteroCache.invalidateCollectionByKey(1, "AAAA");
    zoteroCache.getCollection([1, "AAAA"]);
    assert.equal(collectionLookups, 2);
  });
});

describe("zoteroCache prefs", function () {
  const KEY = "extensions.test.json";
  const schema = z.object({ n: z.number() });

  it("parses, validates and caches JSON prefs until the pref changes", function () {
    zotero.prefs.set(KEY, JSON.stringify({ n: 1 }));
    assert.deepEqual(zoteroCache.getPref(KEY, schema), { n: 1 });

    zotero.prefs.set(KEY, JSON.stringify({ n: 2 }));
    assert.deepEqual(zoteroCache.getPref(KEY, schema), { n: 1 });

    zotero.setPref(KEY, JSON.stringify({ n: 3 }));
    assert.deepEqual(zoteroCache.getPref(KEY, schema), { n: 3 });
  });

  it("returns undefined for invalid JSON or schema mismatches", function () {
    zotero.prefs.set(KEY, "{not json");
    assert.isUndefined(zoteroCache.getPref(KEY, schema));
    zotero.setPref(KEY, JSON.stringify({ n: "x" }));
    assert.isUndefined(zoteroCache.getPref(KEY, schema));
  });

  it("returns raw values without a schema and unsubscribes on shutdown", function () {
    zotero.prefs.set("extensions.test.raw", 42);
    assert.equal(zoteroCache.getPref("extensions.test.raw"), 42);
    assert.isAbove(zotero.prefObserverCount(), 0);
    zoteroCache.shutdown();
    assert.equal(zotero.prefObserverCount(), 0);
    assert.equal(zotero.notifierObserverCount(), 0);
  });
});
