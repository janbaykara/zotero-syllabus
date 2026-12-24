import { createStore } from "jotai";
import { assert, beforeEach, describe, it } from "vitest";
import {
  atomFamilyFromExternal,
  atomFromExternal,
  atomFromNotifier,
  atomFromPref,
  subscribeNotifier,
  subscribePrefs,
} from "../src/index";
import { installFakeZotero, type FakeZotero } from "./fakeZotero";

function externalSource<T>(initial: T) {
  let value = initial;
  const listeners = new Set<() => void>();
  return {
    get value() {
      return value;
    },
    set(next: T) {
      value = next;
      for (const listener of listeners) listener();
    },
    listenerCount: () => listeners.size,
    source: {
      getSnapshot: () => value,
      subscribe: (onStoreChange: () => void) => {
        listeners.add(onStoreChange);
        return () => listeners.delete(onStoreChange);
      },
    },
  };
}

describe("atomFromExternal", function () {
  it("reads the snapshot eagerly and syncs while mounted", function () {
    const ext = externalSource(1);
    const anAtom = atomFromExternal(ext.source);
    const store = createStore();
    assert.equal(store.get(anAtom), 1);

    const seen: number[] = [];
    const unsub = store.sub(anAtom, () => seen.push(store.get(anAtom)));
    assert.equal(ext.listenerCount(), 1);

    ext.set(2);
    assert.equal(store.get(anAtom), 2);
    assert.deepEqual(seen, [2]);

    unsub();
    assert.equal(ext.listenerCount(), 0);
    ext.set(3);
    assert.equal(store.get(anAtom), 2);
  });

  it("picks up changes made before mount", function () {
    const ext = externalSource("a");
    const anAtom = atomFromExternal(ext.source);
    const store = createStore();
    ext.set("b");
    const unsub = store.sub(anAtom, () => {});
    assert.equal(store.get(anAtom), "b");
    unsub();
  });

  it("keeps the previous reference when equal() says unchanged", function () {
    const ext = externalSource({ n: 1 });
    const anAtom = atomFromExternal({
      ...ext.source,
      equal: (a, b) => a.n === b.n,
    });
    const store = createStore();
    const unsub = store.sub(anAtom, () => {});
    const first = store.get(anAtom);
    ext.set({ n: 1 });
    assert.strictEqual(store.get(anAtom), first);
    ext.set({ n: 2 });
    assert.deepEqual(store.get(anAtom), { n: 2 });
    unsub();
  });

  it("falls back to `initial` when the first snapshot throws", function () {
    let ready = false;
    const anAtom = atomFromExternal({
      getSnapshot: () => {
        if (!ready) throw new Error("cold");
        return 5;
      },
      subscribe: () => () => {},
      initial: 0,
    });
    const store = createStore();
    assert.equal(store.get(anAtom), 0);
    ready = true;
    const unsub = store.sub(anAtom, () => {});
    assert.equal(store.get(anAtom), 5);
    unsub();
  });

  it("keeps the last good value when a later snapshot throws", function () {
    let fail = false;
    let onChange = () => {};
    const anAtom = atomFromExternal({
      getSnapshot: () => {
        if (fail) throw new Error("boom");
        return "ok";
      },
      subscribe: (cb) => {
        onChange = cb;
        return () => {};
      },
    });
    const store = createStore();
    const unsub = store.sub(anAtom, () => {});
    fail = true;
    onChange();
    assert.equal(store.get(anAtom), "ok");
    unsub();
  });
});

describe("atomFamilyFromExternal", function () {
  it("returns one atom per key", function () {
    const created: string[] = [];
    const family = atomFamilyFromExternal((key: string) => {
      created.push(key);
      return { getSnapshot: () => key.length, subscribe: () => () => {} };
    });
    assert.strictEqual(family("ab"), family("ab"));
    assert.notStrictEqual(family("ab"), family("abc"));
    assert.deepEqual(created, ["ab", "abc"]);
    assert.equal(createStore().get(family("abc")), 3);
  });
});

describe("Zotero-backed sources", function () {
  let zotero: FakeZotero;

  beforeEach(function () {
    zotero = installFakeZotero();
  });

  it("subscribePrefs registers and removes one observer per key", function () {
    let calls = 0;
    const unsub = subscribePrefs(["a", "b"], () => calls++);
    assert.equal(zotero.prefObserverCount(), 2);
    zotero.setPref("a", 1);
    zotero.setPref("b", 2);
    zotero.setPref("c", 3);
    assert.equal(calls, 2);
    unsub();
    assert.equal(zotero.prefObserverCount(), 0);
  });

  it("atomFromPref follows the pref while mounted", function () {
    zotero.prefs.set("extensions.test.flag", false);
    const anAtom = atomFromPref(
      "extensions.test.flag",
      () => zotero.prefs.get("extensions.test.flag") === true,
    );
    const store = createStore();
    const unsub = store.sub(anAtom, () => {});
    zotero.setPref("extensions.test.flag", true);
    assert.isTrue(store.get(anAtom));
    unsub();
    assert.equal(zotero.prefObserverCount(), 0);
  });

  it("subscribeNotifier only hears registered types", function () {
    const events: string[] = [];
    const unsub = subscribeNotifier(["item"], (event, type) => {
      events.push(`${event}:${type}`);
    });
    zotero.notify("modify", "item", [1]);
    zotero.notify("modify", "collection", [2]);
    unsub();
    zotero.notify("add", "item", [3]);
    assert.deepEqual(events, ["modify:item"]);
    assert.equal(zotero.notifierObserverCount(), 0);
  });

  it("atomFromNotifier honours shouldNotify", function () {
    let count = 0;
    const anAtom = atomFromNotifier({
      types: ["item"],
      getSnapshot: () => count,
      shouldNotify: (event) => event !== "refresh",
    });
    const store = createStore();
    const unsub = store.sub(anAtom, () => {});
    count = 1;
    zotero.notify("refresh", "item", [1]);
    assert.equal(store.get(anAtom), 0);
    zotero.notify("modify", "item", [1]);
    assert.equal(store.get(anAtom), 1);
    unsub();
  });
});
