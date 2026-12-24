/**
 * Opens the add-node dialog (`addon/content/selectCollectionDialog.xhtml`), a
 * collection selector modelled on Zotero's Select Items dialog, and resolves
 * with the picked collections, items, or curriculum map.
 */
export type AddNodeChoice =
  | { type: "collections"; keys: string[] }
  | { type: "items"; keys: string[] }
  | { type: "curriculum"; key: string };

export type AddNodeDialogOptions = {
  libraryID: number;
  /** Collection keys that cannot be picked (already on the map, managed). */
  disabledCollectionKeys: readonly string[];
  /** Item keys that cannot be picked (already on the map). */
  disabledItemKeys?: readonly string[];
  /** Maps offered by the dialog's "Embed another curriculum" button. */
  curricula: ReadonlyArray<{ key: string; name: string; disabled: boolean }>;
  /**
   * Accept-button labels that follow the selection. Omit to keep the default
   * "Select" label.
   */
  acceptLabels?: {
    collection: (count: number) => string;
    item: (count: number) => string;
    disabled?: string;
  };
  /** Allow exactly one collection or item (single-select trees). */
  single?: boolean;
  /** Overrides the default "Add collections / items" title. */
  title?: string;
};

export async function openAddNodeDialog(
  options: AddNodeDialogOptions,
): Promise<AddNodeChoice | null> {
  const win = Zotero.getMainWindow();
  if (!win) {
    return null;
  }
  const deferred = Zotero.Promise.defer();
  const io = {
    libraryID: options.libraryID,
    disabledCollectionKeys: [...options.disabledCollectionKeys],
    disabledItemKeys: [...(options.disabledItemKeys ?? [])],
    curricula: options.curricula.map((c) => ({ ...c })),
    acceptLabels: options.acceptLabels ? { ...options.acceptLabels } : null,
    single: Boolean(options.single),
    title: options.title ?? null,
    deferred,
    dataOut: null as AddNodeChoice | null,
  };
  win.openDialog(
    `chrome://${addon.data.config.addonRef}/content/selectCollectionDialog.xhtml`,
    "",
    "chrome,dialog=no,centerscreen,resizable=yes",
    io,
  );
  await deferred.promise;
  return io.dataOut;
}
