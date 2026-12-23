/* global Zotero, require, document, window */

/*
 * Collection selector modelled on Zotero's selectItemsDialog.js: Zotero's own
 * collection tree on the left, a read-only preview of the selected collection's
 * items on the right.
 *
 * window.arguments[0] (io):
 *   libraryID: number
 *   disabledCollectionKeys: string[]   collections that cannot be picked
 *   curricula: { key, name, disabled }[] maps offered by "Embed another curriculum"
 *   deferred: Zotero.Promise deferred, resolved on unload
 *   dataOut: set to { type: "collection" | "curriculum", key } on success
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

function selectedCollection() {
  if (!collectionsView || !collectionsView.selection.count) {
    return null;
  }
  const row = collectionsView.getRow(collectionsView.selection.focused);
  return row && row.isCollection() ? row.ref : null;
}

function isDisabledCollection(collection) {
  return (io.disabledCollectionKeys || []).includes(collection.key);
}

function selectedItem() {
  if (!itemsView || !itemsView.selection?.count) {
    return null;
  }
  const items = itemsView.getSelectedItems?.() || [];
  return items[0] || null;
}

function isDisabledItem(item) {
  return (io.disabledItemKeys || []).includes(item.key);
}

var defaultAcceptLabel;

function updateAcceptState() {
  const accept = dialogElement().getButton("accept");
  const labels = io.acceptLabels;
  if (labels && defaultAcceptLabel === undefined) {
    defaultAcceptLabel = accept.label;
  }
  const item = selectedItem();
  if (item) {
    const disabled = isDisabledItem(item);
    accept.disabled = disabled;
    if (labels) {
      accept.label =
        disabled && labels.disabled ? labels.disabled : labels.item;
    }
    return;
  }
  const collection = selectedCollection();
  const disabled = !collection || isDisabledCollection(collection);
  accept.disabled = disabled;
  if (labels) {
    accept.label = !collection
      ? defaultAcceptLabel
      : disabled && labels.disabled
        ? labels.disabled
        : labels.collection;
  }
}

var doLoad = async function () {
  io = window.arguments[0];
  if (io.wrappedJSObject) {
    io = io.wrappedJSObject;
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
      multiSelect: false,
      onSelectionChange: () => updateAcceptState(),
      onActivate: () => {
        const item = selectedItem();
        if (item && !isDisabledItem(item)) {
          io.dataOut = { type: "item", key: item.key };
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
};

function doAccept(event) {
  const item = selectedItem();
  if (item) {
    if (isDisabledItem(item)) {
      event.preventDefault();
      return;
    }
    io.dataOut = { type: "item", key: item.key };
    return;
  }
  const collection = selectedCollection();
  if (!collection || isDisabledCollection(collection)) {
    event.preventDefault();
    return;
  }
  io.dataOut = { type: "collection", key: collection.key };
}

function doUnload() {
  collectionsView?.unregister();
  itemsView?.unregister();
  io?.deferred?.resolve();
}

window.addEventListener("load", () => void doLoad());
window.addEventListener("unload", doUnload);
