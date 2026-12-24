/* global Zotero, require, document, window */

/*
 * Collection selector modelled on Zotero's selectItemsDialog.js: Zotero's own
 * collection tree on the left, a read-only preview of the selected collection's
 * items on the right.
 *
 * window.arguments[0] (io):
 *   libraryID: number
 *   disabledCollectionKeys: string[]   collections that cannot be picked
 *   disabledItemKeys: string[]         items that cannot be picked
 *   curricula: { key, name, disabled }[] maps offered by "Embed another curriculum"
 *   acceptLabels: { collection(count), item(count), disabled } | null
 *   single: boolean                    pick exactly one collection or item
 *   title: string | null               overrides the window and header title
 *   deferred: Zotero.Promise deferred, resolved on unload
 *   dataOut: set on success to { type: "collections" | "items", keys } or
 *            { type: "curriculum", key }
 *
 * Both trees are multi-select unless `single` is set. A non-empty item selection wins over the
 * collection selection; disabled entries in a mixed selection are skipped.
 */

var collectionsView;
var itemsView;
var io;

function loadTreeModule(name) {
  const mod = require(name);
  return mod && mod.default ? mod.default : mod;
}

function dialogElement() {
  return document.querySelector("dialog");
}

function selectedCollections() {
  if (!collectionsView || !collectionsView.selection.count) {
    return [];
  }
  return collectionsView.getSelectedCollections?.() || [];
}

function selectedItems() {
  if (!itemsView || !itemsView.selection?.count) {
    return [];
  }
  return itemsView.getSelectedItems?.() || [];
}

function uniqueKeys(objects, disabledKeys) {
  const disabled = new Set(disabledKeys || []);
  const keys = [];
  for (const obj of objects) {
    if (!disabled.has(obj.key) && !keys.includes(obj.key)) {
      keys.push(obj.key);
    }
  }
  return keys;
}

/** What Accept would add right now, or null when nothing is selected. */
function currentPick() {
  const items = selectedItems();
  if (items.length) {
    return {
      type: "items",
      keys: uniqueKeys(items, io.disabledItemKeys),
    };
  }
  const collections = selectedCollections();
  if (collections.length) {
    return {
      type: "collections",
      keys: uniqueKeys(collections, io.disabledCollectionKeys),
    };
  }
  return null;
}

var defaultAcceptLabel;

function updateAcceptState() {
  const accept = dialogElement().getButton("accept");
  const labels = io.acceptLabels;
  if (labels && defaultAcceptLabel === undefined) {
    defaultAcceptLabel = accept.label;
  }
  const pick = currentPick();
  const count = pick ? pick.keys.length : 0;
  accept.disabled = io.single ? count !== 1 : count === 0;
  if (!labels) {
    return;
  }
  if (!pick) {
    accept.label = defaultAcceptLabel;
  } else if (count === 0) {
    accept.label = labels.disabled || defaultAcceptLabel;
  } else {
    accept.label =
      pick.type === "items" ? labels.item(count) : labels.collection(count);
  }
}

function acceptPick() {
  const pick = currentPick();
  if (!pick || pick.keys.length === 0) {
    return false;
  }
  if (io.single && pick.keys.length !== 1) {
    return false;
  }
  io.dataOut = pick;
  return true;
}

var doLoad = async function () {
  io = window.arguments[0];
  if (io.wrappedJSObject) {
    io = io.wrappedJSObject;
  }

  const multiSelect = !io.single;
  if (io.title) {
    const header = document.getElementById("syllabus-select-dialog-title");
    header.removeAttribute("data-l10n-id");
    header.textContent = io.title;
    document.documentElement.removeAttribute("data-l10n-id");
    document.title = io.title;
  }

  const dialog = dialogElement();
  const itemsContainer = document.getElementById("zotero-items-tree-container");
  itemsContainer.append(dialog.shadowRoot.querySelector(".dialog-button-box"));
  const searchBar = document.getElementById("zotero-tb-search");
  searchBar.addEventListener("command", onSearch);
  searchBar.searchTextbox.select();
  Zotero.UIProperties.registerRoot(
    document.getElementById("zotero-select-items-container"),
  );

  const CollectionViewItemTree = loadTreeModule(
    "zotero/collectionViewItemTree",
  );
  const columns = CollectionViewItemTree.defaultProps.columns.map((col) =>
    col.dataKey === "dateAdded" ? { ...col, defaultIn: ["*"] } : col,
  );
  itemsView = await CollectionViewItemTree.init(
    document.getElementById("zotero-items-tree"),
    {
      id: "syllabus-select-collection-dialog",
      columns,
      dragAndDrop: false,
      columnPicker: true,
      multiSelect,
      onSelectionChange: () => updateAcceptState(),
      onActivate: () => {
        if (acceptPick()) {
          window.close();
        }
      },
      emptyMessage: Zotero.getString("pane.items.loading"),
    },
  );

  const CollectionTree = loadTreeModule("zotero/collectionTree");
  collectionsView = await CollectionTree.init(
    document.getElementById("zotero-collections-tree"),
    {
      onSelectionChange: () => void onCollectionSelected(),
      multiSelect,
      filterLibraryIDs: [io.libraryID],
      hideSources: [
        "duplicates",
        "trash",
        "feeds",
        "unfiled",
        "retracted",
        "publications",
      ],
    },
  );
  await collectionsView.makeVisible();
  Zotero.updateQuickSearchBox(document);

  setupEmbedButton();
  updateAcceptState();
  document.addEventListener("dialogaccept", doAccept);
};

function onSearch() {
  if (itemsView) {
    const searchVal = document.getElementById("zotero-tb-search-textbox").value;
    itemsView.setFilter("search", searchVal);
  }
}

function setupEmbedButton() {
  const button = dialogElement().getButton("extra1");
  const curricula = io.curricula || [];
  if (curricula.length === 0) {
    button.hidden = true;
    return;
  }
  const popup = document.getElementById("syllabus-embed-curriculum-popup");
  for (const curriculum of curricula) {
    const menuitem = document.createXULElement("menuitem");
    menuitem.setAttribute("label", curriculum.name);
    if (curriculum.disabled) {
      menuitem.setAttribute("disabled", "true");
    }
    menuitem.addEventListener("command", () => {
      io.dataOut = { type: "curriculum", key: curriculum.key };
      window.close();
    });
    popup.append(menuitem);
  }
  document.addEventListener("dialogextra1", () => {
    popup.openPopup(button, "before_start");
  });
}

var onCollectionSelected = async function () {
  updateAcceptState();
  if (!collectionsView.selection.count) {
    return;
  }
  const row = collectionsView.getRow(collectionsView.selection.focused);
  if (!row || itemsView.collectionTreeRows?.[0]?.id == row.id) {
    return;
  }
  row.setSearch("");
  itemsView.setItemsPaneMessage(Zotero.getString("pane.items.loading"));
  const library = Zotero.Libraries.get(row.ref.libraryID);
  if (!library.getDataLoaded("item")) {
    await library.waitForDataLoad("item");
  }
  await itemsView.changeCollectionTreeRows([row]);
  itemsView.clearItemsPaneMessage();
  updateAcceptState();
};

function doAccept(event) {
  if (!acceptPick()) {
    event.preventDefault();
  }
}

function doUnload() {
  collectionsView?.unregister();
  itemsView?.unregister();
  io?.deferred?.resolve();
}

window.addEventListener("load", () => void doLoad());
window.addEventListener("unload", doUnload);
