import { assert } from "chai";
import {
  cancelPendingTimers,
  coalesce,
  debounce,
  nextFrame,
} from "../src/utils/timing";

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

describe("timing", function () {
  it("debounce runs once with the latest args after calls stop", async function () {
    const calls: number[] = [];
    const fn = debounce((n: number) => calls.push(n), 20);
    fn(1);
    await wait(10);
    fn(2);
    await wait(10);
    assert.deepEqual(calls, []);
    await wait(30);
    assert.deepEqual(calls, [2]);
  });

  it("coalesce runs once, timed from the first call", async function () {
    const calls: number[] = [];
    const fn = coalesce((n: number) => calls.push(n), 30);
    fn(1);
    await wait(15);
    fn(2);
    await wait(25);
    assert.deepEqual(calls, [2]);
  });

  it("cancel and cancelPendingTimers drop scheduled runs", async function () {
    let a = 0;
    let b = 0;
    const fa = debounce(() => a++, 10);
    const fb = coalesce(() => b++, 10);
    fa();
    fa.cancel();
    fb();
    cancelPendingTimers();
    await wait(30);
    assert.equal(a, 0);
    assert.equal(b, 0);
    fa();
    await wait(30);
    assert.equal(a, 1);
  });

  it("nextFrame resolves", async function () {
    await nextFrame();
    await nextFrame(null);
  });
});
