/**
 * Shared trailing-edge timers. Every scheduled timer is tracked so
 * `cancelPendingTimers()` (plugin shutdown) stops callbacks from firing into an
 * unloaded plugin.
 */

export type Debounced<A extends unknown[]> = ((...args: A) => void) & {
  cancel(): void;
};

const pending = new Set<() => void>();

function trailingTimer<A extends unknown[]>(
  fn: (...args: A) => void,
  delayMs: number,
  restartOnCall: boolean,
): Debounced<A> {
  let timer: ReturnType<typeof setTimeout> | null = null;
  let lastArgs: A;

  const cancel = () => {
    if (timer != null) {
      clearTimeout(timer);
      timer = null;
    }
    pending.delete(cancel);
  };

  const call = (...args: A) => {
    lastArgs = args;
    if (timer != null) {
      if (!restartOnCall) {
        return;
      }
      clearTimeout(timer);
    }
    pending.add(cancel);
    timer = setTimeout(() => {
      timer = null;
      pending.delete(cancel);
      fn(...lastArgs);
    }, delayMs);
  };

  return Object.assign(call, { cancel });
}

/** Run `fn` once calls stop for `delayMs` (each call restarts the wait). */
export function debounce<A extends unknown[]>(
  fn: (...args: A) => void,
  delayMs: number,
): Debounced<A> {
  return trailingTimer(fn, delayMs, true);
}

/**
 * Run `fn` `delayMs` after the first call; calls during the wait fold into
 * that run instead of restarting it.
 */
export function coalesce<A extends unknown[]>(
  fn: (...args: A) => void,
  delayMs: number,
): Debounced<A> {
  return trailingTimer(fn, delayMs, false);
}

/** Resolve on the next animation frame of `win` (after pending renders paint). */
export function nextFrame(
  win: Window | null | undefined = Zotero.getMainWindow(),
): Promise<void> {
  return new Promise((resolve) => {
    if (win?.requestAnimationFrame) {
      win.requestAnimationFrame(() => resolve());
    } else {
      setTimeout(resolve, 0);
    }
  });
}

/** Cancel every pending `debounce` / `coalesce` timer. */
export function cancelPendingTimers(): void {
  for (const cancel of [...pending]) {
    cancel();
  }
}
