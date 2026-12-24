/** Change hooks: notifier dispatch and item / class / collection update events, re-exposed as `SyllabusManager` statics. */
import { SyllabusManager } from "./syllabus";

export function onNotify(
  event: string,
  type: string,
  ids: (string | number)[],
  extraData: { [key: string]: any },
) {
  ztoolkit.log("SyllabusManager.onNotify", { event, type, ids, extraData });
}

export function onItemUpdate(
  item: Zotero.Item,
  source: "page" | "item-pane" | "context-menu" | "background",
) {
  try {
    ztoolkit.log("SyllabusManager.onItemUpdate", source, item.id);
  } catch {
    // Tests run in a separate chrome window without the plugin sandbox globals.
  }
  // No need to call setupPage() - React stores will trigger re-render automatically
  // if (source !== "item-pane") SyllabusManager.reloadItemPane();
  // Class numbers are stored in the items, so we need to update the context menu
  SyllabusManager.onClassListUpdate();
}

/**
 * E.g. the class title or description has been updated
 */
export function onClassUpdate(classNumber: number, source: "page") {
  try {
    ztoolkit.log("SyllabusManager.onClassUpdate", classNumber, source);
  } catch {
    // Tests (and early boot) may not have ztoolkit.
  }
  // No need to call setupPage() - React stores will trigger re-render automatically
  SyllabusManager.onClassListUpdate();
}

export function onClassListUpdate() {
  try {
    ztoolkit.log("SyllabusManager.onClassListUpdate");
    SyllabusManager.registerContextualMenus();
  } catch {
    // Menu registration needs the plugin sandbox; skip in the test runner window.
  }
}

/**
 * E.g. the description of the collection has been updated
 */
export function onCollectionUpdated(
  collection: Zotero.Collection,
  source: "page" | "background",
  reason: string,
) {
  ztoolkit.log(
    "SyllabusManager.onCollectionUpdated",
    reason,
    source,
    collection,
  );
  // No need to call setupPage() - React stores will trigger re-render automatically
}

export function registerNotifier() {
  // Notifier registration removed - using React stores for updates
}

export function unregisterNotifier() {
  if (SyllabusManager.notifierID) {
    Zotero.Notifier.unregisterObserver(SyllabusManager.notifierID);
    SyllabusManager.notifierID = null;
  }
}
