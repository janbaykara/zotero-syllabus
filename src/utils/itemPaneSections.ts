type SectionOptions = Parameters<
  typeof Zotero.ItemPaneManager.registerSection
>[0];

/** paneID → key returned by `ItemPaneManager.registerSection`. */
const sectionKeys = new Map<string, string>();

export function isPaneSectionRegistered(paneID: string): boolean {
  return sectionKeys.has(paneID);
}

export function unregisterPaneSection(paneID: string): void {
  const key = sectionKeys.get(paneID);
  if (!key) return;
  sectionKeys.delete(paneID);
  try {
    Zotero.ItemPaneManager.unregisterSection(key);
  } catch (e) {
    ztoolkit.log(`Error unregistering item pane section ${paneID}:`, e);
  }
}

/** Register (replacing any earlier registration of the same `paneID`). */
export function registerPaneSection(options: SectionOptions): void {
  unregisterPaneSection(options.paneID);
  const key = Zotero.ItemPaneManager.registerSection(options);
  if (key) {
    sectionKeys.set(options.paneID, key);
  }
}

export function unregisterAllPaneSections(): void {
  for (const paneID of [...sectionKeys.keys()]) {
    unregisterPaneSection(paneID);
  }
}
