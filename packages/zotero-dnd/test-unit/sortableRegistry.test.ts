import { assert, describe, it, vi } from "vitest";
import { acquireSortable, releaseSortable } from "../src/sortableRegistry";
import type { ZoteroDndManager } from "../src/types";

vi.mock("../src/entities", () => ({
  ChromeSortable: class {
    id: string;
    destroyed = false;
    constructor(input: { id: string }) {
      this.id = input.id;
    }
    destroy() {
      this.destroyed = true;
    }
  },
}));

type FakeSortable = { id: string; destroyed: boolean };

function fakeManager() {
  const dragend = new Set<() => void>();
  const manager = {
    dragOperation: { status: { idle: true } },
    monitor: {
      addEventListener: (event: string, fn: () => void) => {
        assert.equal(event, "dragend");
        dragend.add(fn);
        return () => dragend.delete(fn);
      },
    },
  };
  return {
    manager: manager as unknown as ZoteroDndManager,
    setDragging(dragging: boolean) {
      manager.dragOperation.status.idle = !dragging;
    },
    endDrag() {
      for (const fn of [...dragend]) fn();
    },
  };
}

function acquire(manager: ZoteroDndManager, id: string): FakeSortable {
  return acquireSortable(manager, { id } as never) as unknown as FakeSortable;
}

function release(manager: ZoteroDndManager, sortable: FakeSortable) {
  releaseSortable(manager, sortable as never);
}

describe("sortableRegistry", function () {
  it("shares one instance per id and destroys it after the last release", function () {
    const { manager } = fakeManager();
    const a = acquire(manager, "a");
    assert.strictEqual(acquire(manager, "a"), a);
    release(manager, a);
    assert.isFalse(a.destroyed);
    release(manager, a);
    assert.isTrue(a.destroyed);
    assert.notStrictEqual(acquire(manager, "a"), a);
  });

  it("keeps registries separate per manager", function () {
    const one = fakeManager().manager;
    const two = fakeManager().manager;
    assert.notStrictEqual(acquire(one, "a"), acquire(two, "a"));
  });

  it("defers destruction until dragend while a drag is active", async function () {
    const fake = fakeManager();
    const a = acquire(fake.manager, "a");
    fake.setDragging(true);
    release(fake.manager, a);
    assert.isFalse(a.destroyed);

    fake.setDragging(false);
    fake.endDrag();
    await Promise.resolve();
    assert.isTrue(a.destroyed);
  });

  it("survives a remount that re-acquires before dragend", async function () {
    const fake = fakeManager();
    const a = acquire(fake.manager, "a");
    fake.setDragging(true);
    release(fake.manager, a);
    assert.strictEqual(acquire(fake.manager, "a"), a);

    fake.endDrag();
    await Promise.resolve();
    assert.isFalse(a.destroyed);
  });

  it("ignores releases of a stale instance", function () {
    const { manager } = fakeManager();
    const a = acquire(manager, "a");
    release(manager, a);
    const b = acquire(manager, "a");
    release(manager, a);
    assert.isFalse(b.destroyed);
  });
});
