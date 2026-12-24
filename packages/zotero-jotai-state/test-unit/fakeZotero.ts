/**
 * Minimal `Zotero.Prefs` / `Zotero.Notifier` stand-ins for Node unit tests.
 */

type NotifyFn = (
  event: string,
  type: string,
  ids: (number | string)[],
  extraData: Record<string, unknown>,
) => unknown;

export type FakeZotero = {
  prefs: Map<string, unknown>;
  setPref(key: string, value: unknown): void;
  notify(
    event: string,
    type: string,
    ids: (number | string)[],
    extraData?: Record<string, unknown>,
  ): void;
  prefObserverCount(): number;
  notifierObserverCount(): number;
};

export function installFakeZotero(): FakeZotero {
  const prefs = new Map<string, unknown>();
  const prefObservers = new Map<string, { key: string; fn: () => void }>();
  const notifierObservers = new Map<
    string,
    { types: string[]; notify: NotifyFn }
  >();
  let nextId = 0;

  const zotero = {
    debug: () => {},
    Prefs: {
      get: (key: string) => prefs.get(key),
      set: (key: string, value: unknown) => {
        prefs.set(key, value);
        for (const observer of prefObservers.values()) {
          if (observer.key === key) observer.fn();
        }
      },
      registerObserver: (key: string, fn: () => void) => {
        const id = `pref-${++nextId}`;
        prefObservers.set(id, { key, fn });
        return id;
      },
      unregisterObserver: (id: string) => {
        prefObservers.delete(id);
      },
    },
    Notifier: {
      registerObserver: (observer: { notify: NotifyFn }, types: string[]) => {
        const id = `notifier-${++nextId}`;
        notifierObservers.set(id, { types, notify: observer.notify });
        return id;
      },
      unregisterObserver: (id: string) => {
        notifierObservers.delete(id);
      },
    },
  };
  (globalThis as unknown as { Zotero: unknown }).Zotero = zotero;

  return {
    prefs,
    setPref: (key, value) => zotero.Prefs.set(key, value),
    notify: (event, type, ids, extraData = {}) => {
      for (const observer of [...notifierObservers.values()]) {
        if (observer.types.includes(type)) {
          observer.notify(event, type, ids, extraData);
        }
      }
    },
    prefObserverCount: () => prefObservers.size,
    notifierObserverCount: () => notifierObservers.size,
  };
}
