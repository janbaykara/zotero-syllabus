/** Item / collection context menus. `SyllabusManager` re-exposes each function as a static, and calls between them go through `SyllabusManager` so they stay stubbable. */
import { getString } from "../utils/locale";
import {
  addCollectionsToCurriculum,
  addItemsToCurriculum,
  isManagedCurriculaCollection,
  listCurricula,
} from "./curriculum/curriculumNote";
import {
  toggleCollectionShelfOnHome,
  isCollectionShelfOnHome,
  getExplorerShelves,
} from "./explorerConfig";
import {
  getSelectedCollection,
  getSelectedCollections,
  libraryIsEditable,
} from "../utils/zotero";
import {
  canShareItemViaUrl,
  itemHasPublishedUrl,
  shareItemViaUrl,
  unpublishItemViaUrl,
} from "../utils/shareItemViaUrl";
import {
  canShareCollectionViaUrl,
  shareCollectionViaUrl,
} from "../utils/shareCollectionViaUrl";
import { chromeSkinUrl } from "@janbaykara/zotero-chrome";
import { type MenuitemOptions, setMenuItemIcon } from "../utils/menuManager";
import { openAddToClassDialog } from "./openAddToClassDialog";
import {
  addItemsToClass,
  buildAddToClassGroups,
  libraryIDsForAddToClass,
  selectedAssignableItems,
  type AddToClassGroup,
  type AddToClassRow,
} from "./addToClass";
import {
  isPinnedItem,
  isPinnedSyllabus,
  PINNED_TAG,
  setPinnedItem,
  setPinnedSyllabus,
  unpinItemWithNotePrompt,
  notifyPinnedChanges,
} from "./pinned";
import {
  deleteGalleryNote,
  findGalleryNoteForCollection,
  openGalleryNote,
} from "./galleryNote";
import {
  getPersonalReadingOrderKeys,
  pinItemToPersonalReadingOrder,
  removeItemFromPersonalReadingOrder,
} from "./personalReadingOrder";
import { isOptionalFeatureEnabled } from "./optionalFeatures";
import { getClassSubcollectionContext } from "./syllabusNote";
import {
  isManagedReadingScheduleCollection,
  enqueuePinnedReadingScheduleSync,
} from "./readingScheduleCollection";
import { isAutoManagedCollection } from "./autoManagedCollection";
import { SyllabusManager } from "./syllabus";
import { SYLLABUS_NOTE_TAG } from "./syllabusNote";

function isPinnedSyllabusNoteCandidate(item: Zotero.Item): boolean {
  try {
    return (
      item.isNote() &&
      item.isTopLevelItem() &&
      !item.deleted &&
      item.hasTag(SYLLABUS_NOTE_TAG)
    );
  } catch {
    return false;
  }
}

export function registerContextualMenus() {
  // Syllabus → Personal reading list → Global pinned (separators between).
  // Leading separator sets Syllabus off from Zotero’s native item actions.
  SyllabusManager.setupContextMenuSectionSeparator(
    "syllabus-menu-sep-before",
    () => true,
    () => SyllabusManager.contextMenuSyllabusSectionVisible(),
  );
  SyllabusManager.setupContextMenuSetPriority();
  SyllabusManager.setupContextMenuSetClassNumber();
  SyllabusManager.setupContextMenuSectionSeparator(
    "syllabus-menu-sep-personal",
    () => SyllabusManager.contextMenuSyllabusSectionVisible(),
    () => SyllabusManager.contextMenuPersonalSectionVisible(),
  );
  SyllabusManager.setupContextMenuSetStatus();
  SyllabusManager.setupContextMenuPersonalReadingOrder();
  SyllabusManager.setupContextMenuGalleryNote();
  SyllabusManager.setupContextMenuSectionSeparator(
    "syllabus-menu-sep-pinned",
    () => SyllabusManager.contextMenuPersonalSectionVisible(),
    () => SyllabusManager.contextMenuPinnedSectionVisible(),
  );
  SyllabusManager.setupContextMenuPinned();
  SyllabusManager.setupContextMenuShareItem();
  SyllabusManager.setupContextMenuOpenAnnotationFeed();
  SyllabusManager.setupContextMenuShareCollection();
  SyllabusManager.setupContextMenuAddCollectionShelf();
  SyllabusManager.setupContextMenuAddToCurriculum();
}

/** Syllabus assignment chrome (priority / assign to class). */
export function contextMenuSyllabusSectionVisible(): boolean {
  return SyllabusManager.selectionHasRegularItem();
}

/** Personal reading list: status, reading-order pin, personal notes. */
export function contextMenuPersonalSectionVisible(): boolean {
  if (!SyllabusManager.selectionHasRegularItem()) {
    return false;
  }
  // Reading status is always available for regular items.
  return true;
}

/** Global pinned shelf (Explorer / Reading Schedule). */
export function contextMenuPinnedSectionVisible(): boolean {
  if (
    !isOptionalFeatureEnabled("explorer") &&
    !isOptionalFeatureEnabled("readingSchedule")
  ) {
    return false;
  }
  if (SyllabusManager.selectionHasRegularItem()) {
    return true;
  }
  try {
    const items = ztoolkit.getGlobal("ZoteroPane").getSelectedItems() || [];
    return items.some((item) => isPinnedSyllabusNoteCandidate(item));
  } catch {
    return false;
  }
}

export function setupContextMenuSectionSeparator(
  id: string,
  sectionAboveVisible: () => boolean,
  sectionBelowVisible: () => boolean,
) {
  ztoolkit.Menu.replace("item", {
    tag: "menuseparator",
    id,
    isHidden: () => !(sectionAboveVisible() && sectionBelowVisible()),
  });
}

export function setupContextMenuSetPriority() {
  const createPriorityHandler = (priority: string) => async () => {
    const zoteroPane = ztoolkit.getGlobal("ZoteroPane");
    const selectedCollection = getSelectedCollection();
    if (!selectedCollection) return;
    const items = zoteroPane.getSelectedItems();
    for (const item of items) {
      if (item.isRegularItem()) {
        await SyllabusManager.applyToFirstAssignment(
          item,
          selectedCollection.id,
          {
            priority: priority || undefined,
          },
        );
        await item.saveTx();
      }
    }
  };

  // Get the selected collection to use collection-specific priorities
  const selectedCollection = getSelectedCollection();

  // Get collection-specific priority options if a collection is selected
  // Otherwise use default priorities
  const priorityOptions = (() => {
    const priorities = selectedCollection
      ? SyllabusManager.getPrioritiesForCollection(selectedCollection.id)
      : [];
    const options = priorities.map((p) => ({
      value: p.id,
      label: p.name,
      color: p.color,
    }));
    // Add "(None)" option
    options.push({ value: "", label: getString("menu-none"), color: "" });
    return options;
  })();

  ztoolkit.Menu.replace("item", {
    tag: "menu",
    id: "syllabus-set-priority-menu",
    label: getString("menu-set-priority"),
    icon: chromeSkinUrl("16/universal/book.svg"),
    isHidden: () => !SyllabusManager.selectionHasRegularItem(),
    children: priorityOptions
      .map((opt) => {
        // Separate "(None)" option with a separator before it
        if (opt.value === "") {
          return [
            { tag: "menuseparator" as const },
            {
              tag: "menuitem" as const,
              label: opt.label,
              commandListener: createPriorityHandler(""),
            },
          ];
        }
        return {
          tag: "menuitem" as const,
          label: opt.label,
          commandListener: createPriorityHandler(opt.value),
        };
      })
      .flat(),
  });
}

// Register the menu with dynamic children
export function setupContextMenuSetClassNumber() {
  // Unregister and re-register to update children
  ztoolkit.Menu.replace("item", {
    tag: "menu",
    id: "syllabus-reassign-class-number-menu",
    icon: chromeSkinUrl("16/universal/book.svg"),
    label: getString("menu-assign-to-class"),
    children: SyllabusManager.buildClassNumberChildren(),
  });
}

export function addToClassRowMenuLabel(row: AddToClassRow): string {
  if (row.kind === "further-reading") {
    return getString("menu-none");
  }
  if (row.kind === "new-class") {
    return getString("menu-add-to-new-class", {
      args: {
        nomenclature: row.nomenclature,
        number: row.classNumber,
      },
    });
  }
  const classTitle = SyllabusManager.getClassTitle(
    row.collectionId,
    row.classNumber as number,
    true,
  );
  return (
    classTitle ||
    getString("menu-class-label", {
      args: {
        nomenclature: row.nomenclature,
        number: row.classNumber,
      },
    })
  );
}

export function menuChildrenForAddToClassGroup(
  group: AddToClassGroup,
): MenuitemOptions[] {
  const classRows = group.rows.filter((row) => row.kind === "class");
  const extraRows = group.rows.filter((row) => row.kind !== "class");
  const children: MenuitemOptions[] = classRows.map((row) => ({
    tag: "menuitem" as const,
    label: SyllabusManager.addToClassRowMenuLabel(row),
    commandListener: () =>
      void addItemsToClass({
        items: selectedAssignableItems(),
        collectionId: row.collectionId,
        classNumber: row.classNumber,
      }),
  }));
  if (classRows.length > 0 && extraRows.length > 0) {
    children.push({ tag: "menuseparator" as const });
  }
  for (const [index, row] of extraRows.entries()) {
    if (index > 0) {
      children.push({ tag: "menuseparator" as const });
    }
    children.push({
      tag: "menuitem" as const,
      label: SyllabusManager.addToClassRowMenuLabel(row),
      commandListener: () =>
        void addItemsToClass({
          items: selectedAssignableItems(),
          collectionId: row.collectionId,
          classNumber: row.classNumber,
        }),
    });
  }
  return children;
}

export function buildClassNumberChildren() {
  const selectedCollection = getSelectedCollection();
  const items = selectedAssignableItems();
  const groups = buildAddToClassGroups({
    libraryIDs: libraryIDsForAddToClass(items),
    currentCollectionId: selectedCollection?.id ?? null,
  });
  const searchItem = {
    tag: "menuitem" as const,
    label: getString("menu-search-classes"),
    commandListener: () => {
      openAddToClassDialog();
    },
  };

  if (groups.length === 0) {
    return [
      {
        tag: "menuitem" as const,
        label: getString("add-to-class-no-syllabi"),
        disabled: true,
      },
      { tag: "menuseparator" as const },
      searchItem,
    ];
  }

  const current = groups.find((group) => group.isCurrent);
  const others = groups.filter((group) => !group.isCurrent);
  const children: MenuitemOptions[] = [];

  if (current) {
    children.push(...SyllabusManager.menuChildrenForAddToClassGroup(current));
  }
  if (others.length > 0) {
    if (children.length > 0) {
      children.push({ tag: "menuseparator" as const });
    }
    for (const group of others) {
      children.push({
        tag: "menu" as const,
        label: group.libraryName
          ? getString("add-to-class-syllabus-in-library", {
              args: {
                syllabus: group.collectionName,
                library: group.libraryName,
              },
            })
          : group.collectionName,
        children: SyllabusManager.menuChildrenForAddToClassGroup(group),
      });
    }
  }

  children.push({ tag: "menuseparator" as const });
  children.push(searchItem);
  return children;
}

export function setupContextMenuSetStatus() {
  const createStatusHandler = (status: "done" | null) => async () => {
    const zoteroPane = ztoolkit.getGlobal("ZoteroPane");
    const selectedCollection = getSelectedCollection();
    if (!selectedCollection) return;
    const items = zoteroPane.getSelectedItems();
    for (const item of items) {
      if (item.isRegularItem()) {
        // Context menu: item-level (same as Gallery) so all assignments match.
        await SyllabusManager.setReadingStatus(
          item,
          selectedCollection.id,
          undefined,
          status,
          "context-menu",
        );
        await item.saveTx();
      }
    }
  };

  ztoolkit.Menu.replace("item", {
    tag: "menu",
    id: "syllabus-set-status-menu",
    label: getString("menu-set-reading-status"),
    icon: chromeSkinUrl("16/universal/tick.svg"),
    isHidden: () => !SyllabusManager.selectionHasRegularItem(),
    children: [
      {
        tag: "menuitem" as const,
        label: getString("status-done"),
        commandListener: createStatusHandler("done"),
      },
      {
        tag: "menuitem" as const,
        label: getString("status-not-done"),
        commandListener: createStatusHandler(null),
      },
    ],
  });
}

/** Priority / reading-status menus only apply to regular items, not notes. */
export function selectionHasRegularItem(): boolean {
  try {
    const items = ztoolkit.getGlobal("ZoteroPane").getSelectedItems() || [];
    return items.some((item) => {
      try {
        return item.isRegularItem();
      } catch {
        return false;
      }
    });
  } catch {
    return false;
  }
}

export function setupContextMenuPersonalReadingOrder() {
  // Personal reading order UI is part of Gallery.
  if (!isOptionalFeatureEnabled("gallery")) {
    ztoolkit.Menu.unregister("syllabus-personal-reading-order-menu");
    return;
  }

  const selectedRegularItems = (): Zotero.Item[] => {
    try {
      const items = ztoolkit.getGlobal("ZoteroPane").getSelectedItems() || [];
      return items.filter((item) => {
        try {
          return item.isRegularItem();
        } catch {
          return false;
        }
      });
    } catch {
      return [];
    }
  };

  ztoolkit.Menu.replace("item", {
    tag: "menuitem",
    id: "syllabus-personal-reading-order-menu",
    label: getString("personal-reading-order-menu-add"),
    icon: chromeSkinUrl("16/universal/list-number.svg"),
    isHidden: () => {
      if (!isOptionalFeatureEnabled("gallery")) {
        return true;
      }
      if (selectedRegularItems().length === 0) {
        return true;
      }
      const collection = getSelectedCollection();
      return !collection;
    },
    onShowing: (elem) => {
      const collection = getSelectedCollection();
      const items = selectedRegularItems();
      if (!collection || items.length === 0) {
        return;
      }
      const orderKeys = new Set(getPersonalReadingOrderKeys(collection));
      const allInOrder = items.every((item) => orderKeys.has(item.key));
      elem.setAttribute(
        "label",
        allInOrder
          ? getString("personal-reading-order-menu-remove")
          : getString("personal-reading-order-menu-add"),
      );
    },
    commandListener: async () => {
      if (!isOptionalFeatureEnabled("gallery")) {
        return;
      }
      const collection = getSelectedCollection();
      if (!collection) {
        return;
      }
      const items = selectedRegularItems();
      const orderKeys = new Set(getPersonalReadingOrderKeys(collection));
      const allInOrder = items.every((item) => orderKeys.has(item.key));
      if (allInOrder) {
        for (const item of items) {
          await removeItemFromPersonalReadingOrder(collection, item.key);
        }
        return;
      }
      // Add in reverse so the first selected ends up at the top.
      for (let i = items.length - 1; i >= 0; i--) {
        if (!orderKeys.has(items[i].key)) {
          await pinItemToPersonalReadingOrder(collection, items[i].key);
        }
      }
    },
  });
}

export function setupContextMenuPinned() {
  const pinningSurfacesEnabled = () =>
    isOptionalFeatureEnabled("explorer") ||
    isOptionalFeatureEnabled("readingSchedule");

  const selectedRegularItems = (): Zotero.Item[] => {
    try {
      const items = ztoolkit.getGlobal("ZoteroPane").getSelectedItems() || [];
      return items.filter((item) => {
        try {
          return item.isRegularItem();
        } catch {
          return false;
        }
      });
    } catch {
      return [];
    }
  };

  const selectedSyllabusNotes = (): Zotero.Item[] => {
    try {
      const items = ztoolkit.getGlobal("ZoteroPane").getSelectedItems() || [];
      return items.filter((item) => isPinnedSyllabusNoteCandidate(item));
    } catch {
      return [];
    }
  };

  const pinIcon = chromeSkinUrl("16/universal/pin.svg");
  // Data URI: extension chrome:// SVGs often fail as menuitem list-style-image.
  const pinOffIcon = `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M9.45442 0.747313C8.91526 0.208154 7.99526 0.446553 7.78579 1.1797L7.07966 3.65115L0.896869 6.74255C0.286372 7.04779 0.154333 7.86144 0.636975 8.34408L3.79293 11.5L0 15.2929L9.87947e-05 16L0.707182 16L4.50004 12.2071L7.65592 15.363C8.13856 15.8457 8.9522 15.7136 9.25745 15.1031L12.3488 8.92033L14.8203 8.21421C15.5534 8.00474 15.7918 7.08473 15.2527 6.54558L9.45442 0.747313ZM8.74732 1.45442L14.5456 7.25268L11.8626 8.01924L11.6512 8.07966L11.5528 8.27639L8.36302 14.6559L1.34408 7.63697L7.72361 4.44721L7.92034 4.34885L7.98076 4.13736L8.74732 1.45442Z" fill="context-fill"/><path d="M1.4 2.8 2.8 1.4 14.6 13.2 13.2 14.6Z" fill="context-fill"/></svg>`,
  )}`;
  const setPinMenuIcon = (elem: Element, unpin: boolean) => {
    setMenuItemIcon(elem, unpin ? pinOffIcon : pinIcon);
  };

  ztoolkit.Menu.replace("item", {
    tag: "menuitem",
    id: "syllabus-pin-item-menu",
    label: getString("pinned-menu-pin-item"),
    icon: pinIcon,
    isHidden: () => {
      if (!pinningSurfacesEnabled()) {
        return true;
      }
      return (
        selectedRegularItems().length === 0 &&
        selectedSyllabusNotes().length === 0
      );
    },
    onShowing: (elem) => {
      const regular = selectedRegularItems();
      if (regular.length > 0) {
        const allPinned = regular.every((item) => isPinnedItem(item));
        elem.setAttribute(
          "label",
          allPinned
            ? getString("pinned-menu-unpin-item")
            : getString("pinned-menu-pin-item"),
        );
        setPinMenuIcon(elem, allPinned);
        return;
      }
      const notes = selectedSyllabusNotes();
      if (notes.length > 0) {
        const allPinned = notes.every((item) => {
          try {
            return item.hasTag(PINNED_TAG);
          } catch {
            return false;
          }
        });
        elem.setAttribute(
          "label",
          allPinned
            ? getString("pinned-menu-unpin-syllabus")
            : getString("pinned-menu-pin-syllabus"),
        );
        setPinMenuIcon(elem, allPinned);
      }
    },
    commandListener: async () => {
      const regular = selectedRegularItems();
      if (regular.length > 0) {
        const allPinned = regular.every((item) => isPinnedItem(item));
        if (allPinned) {
          for (const item of regular) {
            await unpinItemWithNotePrompt(item);
          }
        } else {
          for (const item of regular) {
            if (!isPinnedItem(item)) {
              await setPinnedItem(item, true);
            }
          }
        }
        enqueuePinnedReadingScheduleSync();
        return;
      }

      const notes = selectedSyllabusNotes();
      if (notes.length === 0) {
        return;
      }
      const allPinned = notes.every((item) => {
        try {
          return item.hasTag(PINNED_TAG);
        } catch {
          return false;
        }
      });
      for (const note of notes) {
        if (allPinned) {
          note.removeTag(PINNED_TAG);
        } else if (!note.hasTag(PINNED_TAG)) {
          note.addTag(PINNED_TAG);
        }
        await note.saveTx({ skipSelect: true });
      }
      notifyPinnedChanges();
      enqueuePinnedReadingScheduleSync();
    },
  });

  ztoolkit.Menu.replace("collection", {
    tag: "menuitem",
    id: "syllabus-pin-collection-menu",
    label: getString("pinned-menu-pin-syllabus"),
    icon: pinIcon,
    isHidden: () => {
      if (!pinningSurfacesEnabled()) {
        return true;
      }
      const collection = getSelectedCollection();
      if (!collection) {
        return true;
      }
      // Managed folders and class subcollections are not pin targets —
      // pin the syllabus root (or turn a plain collection into one).
      if (
        isManagedReadingScheduleCollection(collection.id) ||
        isAutoManagedCollection(collection.id) ||
        getClassSubcollectionContext(collection)
      ) {
        return true;
      }
      return false;
    },
    onShowing: (elem) => {
      const collection = getSelectedCollection();
      if (!collection) {
        return;
      }
      const pinned = isPinnedSyllabus(collection);
      elem.setAttribute(
        "label",
        pinned
          ? getString("pinned-menu-unpin-syllabus")
          : getString("pinned-menu-pin-syllabus"),
      );
      setPinMenuIcon(elem, pinned);
    },
    commandListener: async () => {
      const collection = getSelectedCollection();
      if (!collection) {
        return;
      }
      const pinned = isPinnedSyllabus(collection);
      const ok = await setPinnedSyllabus(collection, !pinned);
      if (!ok) {
        ztoolkit.log("Could not update pinned collection");
        return;
      }
      enqueuePinnedReadingScheduleSync();
    },
  });
}

export function setupContextMenuOpenAnnotationFeed() {
  const selectedFeedParent = (): Zotero.Item | null => {
    if (!isOptionalFeatureEnabled("annotations")) {
      return null;
    }
    try {
      const items = ztoolkit.getGlobal("ZoteroPane").getSelectedItems() || [];
      if (items.length !== 1) {
        return null;
      }
      const item = items[0];
      try {
        if (item.deleted || item.isAnnotation?.()) {
          return null;
        }
      } catch {
        return null;
      }
      // Attachments → parent work; regular items are the parent.
      try {
        if (item.isAttachment?.()) {
          const parent = item.parentItem;
          if (parent && !parent.deleted) {
            return parent;
          }
          return null;
        }
      } catch {
        // Fall through to treating as a regular item.
      }
      try {
        if (item.isRegularItem?.()) {
          return item;
        }
      } catch {
        return null;
      }
      return null;
    } catch {
      return null;
    }
  };

  ztoolkit.Menu.replace("item", {
    tag: "menuitem",
    id: "syllabus-item-open-annotation-feed-menu",
    label: getString("my-annotations-open-feed"),
    icon: chromeSkinUrl("16/universal/attachment-annotations.svg"),
    isHidden: () => !selectedFeedParent(),
    commandListener: () => {
      const item = selectedFeedParent();
      if (!item) {
        return;
      }
      SyllabusManager.openMyAnnotationsTab(item.libraryID, item.id);
    },
  });
}

export function setupContextMenuShareItem() {
  const selectedShareable = (): Zotero.Item | null => {
    try {
      const items = ztoolkit.getGlobal("ZoteroPane").getSelectedItems() || [];
      if (items.length !== 1) return null;
      const item = items[0];
      if (canShareItemViaUrl(item)) return item;
      return null;
    } catch {
      return null;
    }
  };

  ztoolkit.Menu.replace("item", {
    tag: "menuitem",
    id: "syllabus-item-share-via-url-menu",
    label: getString("item-share-via-url"),
    icon: chromeSkinUrl("16/universal/link.svg"),
    isHidden: () => !selectedShareable(),
    commandListener: () => {
      const item = selectedShareable();
      if (item) {
        void shareItemViaUrl(item);
      }
    },
  });

  ztoolkit.Menu.replace("item", {
    tag: "menuitem",
    id: "syllabus-item-unpublish-menu",
    label: getString("item-unpublish"),
    isHidden: () => {
      const item = selectedShareable();
      return !item || !itemHasPublishedUrl(item);
    },
    commandListener: () => {
      const item = selectedShareable();
      if (item) {
        void unpublishItemViaUrl(item);
      }
    },
  });
}

export function setupContextMenuShareCollection() {
  ztoolkit.Menu.replace("collection", {
    tag: "menuitem",
    id: "syllabus-collection-share-via-url-menu",
    label: getString("item-share-via-url"),
    icon: chromeSkinUrl("16/universal/link.svg"),
    isHidden: () => {
      const collection = getSelectedCollection();
      if (!canShareCollectionViaUrl(collection)) return true;
      // Managed folders / class subcollections are not share targets.
      if (
        collection &&
        (isManagedReadingScheduleCollection(collection.id) ||
          isAutoManagedCollection(collection.id) ||
          getClassSubcollectionContext(collection))
      ) {
        return true;
      }
      return false;
    },
    commandListener: () => {
      const collection = getSelectedCollection();
      if (!collection || !canShareCollectionViaUrl(collection)) return;
      const mode = SyllabusManager.getCollectionViewMode();
      const initialKind =
        mode === "syllabus"
          ? "syllabus"
          : mode === "gallery"
            ? "gallery"
            : undefined;
      void shareCollectionViaUrl(collection, { initialKind });
    },
  });
}

export function setupContextMenuGalleryNote() {
  // Personal notes are part of Gallery.
  if (!isOptionalFeatureEnabled("gallery")) {
    ztoolkit.Menu.unregister("syllabus-gallery-note-edit-menu");
    ztoolkit.Menu.unregister("syllabus-gallery-note-remove-menu");
    return;
  }

  const selectedRegularItems = (): Zotero.Item[] => {
    try {
      const items = ztoolkit.getGlobal("ZoteroPane").getSelectedItems() || [];
      return items.filter((item) => {
        try {
          return item.isRegularItem();
        } catch {
          return false;
        }
      });
    } catch {
      return [];
    }
  };

  ztoolkit.Menu.replace("item", {
    tag: "menuitem",
    id: "syllabus-gallery-note-edit-menu",
    label: getString("gallery-note-edit"),
    icon: chromeSkinUrl("16/universal/note.svg"),
    isHidden: () => {
      if (!isOptionalFeatureEnabled("gallery")) {
        return true;
      }
      const collection = getSelectedCollection();
      return !collection || selectedRegularItems().length === 0;
    },
    onShowing: (elem) => {
      const collection = getSelectedCollection();
      const items = selectedRegularItems();
      if (!collection || items.length === 0) {
        return;
      }
      const allHave = items.every(
        (item) => findGalleryNoteForCollection(item, collection.id) != null,
      );
      elem.setAttribute(
        "label",
        allHave
          ? getString("gallery-note-edit")
          : getString("gallery-note-add"),
      );
    },
    commandListener: async () => {
      if (!isOptionalFeatureEnabled("gallery")) {
        return;
      }
      const collection = getSelectedCollection();
      if (!collection) {
        return;
      }
      const items = selectedRegularItems();
      for (const item of items) {
        await openGalleryNote(item, collection);
      }
    },
  });

  ztoolkit.Menu.replace("item", {
    tag: "menuitem",
    id: "syllabus-gallery-note-remove-menu",
    label: getString("gallery-note-remove"),
    icon: chromeSkinUrl("16/universal/trash.svg"),
    isHidden: () => {
      if (!isOptionalFeatureEnabled("gallery")) {
        return true;
      }
      const collection = getSelectedCollection();
      if (!collection) {
        return true;
      }
      return !selectedRegularItems().some(
        (item) => findGalleryNoteForCollection(item, collection.id) != null,
      );
    },
    commandListener: async () => {
      if (!isOptionalFeatureEnabled("gallery")) {
        return;
      }
      const collection = getSelectedCollection();
      if (!collection) {
        return;
      }
      for (const item of selectedRegularItems()) {
        await deleteGalleryNote(item, collection.id);
      }
    },
  });
}

export function setupContextMenuAddCollectionShelf() {
  // Same chrome://zotero pattern as pin — data/extension URLs don't show on Mac menuitems.
  const homeIcon = chromeSkinUrl("16/universal/library.svg");

  ztoolkit.Menu.replace("collection", {
    tag: "menuitem",
    id: "syllabus-add-collection-shelf-menu",
    label: getString("explorer-menu-add-to-home"),
    icon: homeIcon,
    isHidden: () => {
      if (!isOptionalFeatureEnabled("explorer")) {
        return true;
      }
      return !getSelectedCollection();
    },
    onShowing: (elem) => {
      const collection = getSelectedCollection();
      if (!collection) {
        return;
      }
      const onHome = isCollectionShelfOnHome(
        getExplorerShelves(),
        collection.libraryID,
        collection.key,
      );
      elem.setAttribute(
        "label",
        getString(
          onHome
            ? "explorer-menu-remove-from-home"
            : "explorer-menu-add-to-home",
        ),
      );
      setMenuItemIcon(elem, homeIcon);
    },
    commandListener: () => {
      const collection = getSelectedCollection();
      if (!collection) {
        return;
      }
      toggleCollectionShelfOnHome(collection.libraryID, collection.key);
    },
  });
}

export function setupContextMenuAddToCurriculum() {
  ztoolkit.Menu.replace("collection", {
    tag: "menu",
    id: "syllabus-add-to-curriculum-menu",
    label: getString("curriculum-menu-add-to-curriculum"),
    popupId: "syllabus-add-to-curriculum-popup",
    isHidden: (elem, ev) => {
      if (!isOptionalFeatureEnabled("curriculum")) {
        return true;
      }
      const selected = getSelectedCollections().filter(
        (col) =>
          col &&
          !isManagedCurriculaCollection(col.id) &&
          !isManagedReadingScheduleCollection(col.id) &&
          !isAutoManagedCollection(col.id),
      );
      if (selected.length === 0) {
        return true;
      }
      const libraryID = selected[0].libraryID;
      if (
        selected.some((col) => col.libraryID !== libraryID) ||
        !libraryIsEditable(libraryID)
      ) {
        return true;
      }
      const curricula = listCurricula(libraryID);
      if (curricula.length === 0) {
        return true;
      }
      // Only rebuild submenu items when the parent collection menu opens,
      // not when the submenu itself fires popupshowing.
      if (ev.target === elem.parentNode) {
        const doc = elem.ownerDocument;
        const popup = elem.querySelector("menupopup");
        if (doc && popup) {
          while (popup.firstChild) {
            popup.firstChild.remove();
          }
          const selectedKeys = selected.map((col) => col.key);
          for (const curriculum of curricula) {
            const existingKeys = new Set(
              curriculum.document.nodes
                .filter((node) => node.kind === "collection")
                .map((node) => node.collectionKey),
            );
            const toAdd = selectedKeys.filter((key) => !existingKeys.has(key));
            const item = doc.createXULElement("menuitem");
            item.setAttribute("label", curriculum.name);
            if (toAdd.length === 0) {
              item.setAttribute("disabled", "true");
              item.setAttribute("type", "checkbox");
              item.setAttribute("checked", "true");
            } else {
              const { noteKey } = curriculum;
              item.addEventListener("command", () => {
                void addCollectionsToCurriculum(libraryID, noteKey, toAdd);
              });
            }
            popup.appendChild(item);
          }
        }
      }
      return false;
    },
  });

  ztoolkit.Menu.replace("item", {
    tag: "menu",
    id: "syllabus-add-items-to-curriculum-menu",
    label: getString("curriculum-menu-add-to-curriculum"),
    popupId: "syllabus-add-items-to-curriculum-popup",
    isHidden: (elem, ev) => {
      if (!isOptionalFeatureEnabled("curriculum")) {
        return true;
      }
      let selected: Zotero.Item[];
      try {
        const items = ztoolkit.getGlobal("ZoteroPane").getSelectedItems() || [];
        selected = items.filter((item) => {
          try {
            return item && item.isRegularItem();
          } catch {
            return false;
          }
        });
      } catch {
        return true;
      }
      if (selected.length === 0) {
        return true;
      }
      const libraryID = selected[0].libraryID;
      if (
        selected.some((item) => item.libraryID !== libraryID) ||
        !libraryIsEditable(libraryID)
      ) {
        return true;
      }
      const curricula = listCurricula(libraryID);
      if (curricula.length === 0) {
        return true;
      }
      // Only rebuild submenu items when the parent item menu opens,
      // not when the submenu itself fires popupshowing.
      if (ev.target === elem.parentNode) {
        const doc = elem.ownerDocument;
        const popup = elem.querySelector("menupopup");
        if (doc && popup) {
          while (popup.firstChild) {
            popup.firstChild.remove();
          }
          const selectedKeys = selected.map((item) => item.key);
          for (const curriculum of curricula) {
            const existingKeys = new Set(
              curriculum.document.nodes
                .filter((node) => node.kind === "item")
                .map((node) => node.itemKey),
            );
            const toAdd = selectedKeys.filter((key) => !existingKeys.has(key));
            const menuItem = doc.createXULElement("menuitem");
            menuItem.setAttribute("label", curriculum.name);
            if (toAdd.length === 0) {
              menuItem.setAttribute("disabled", "true");
              menuItem.setAttribute("type", "checkbox");
              menuItem.setAttribute("checked", "true");
            } else {
              const { noteKey } = curriculum;
              menuItem.addEventListener("command", () => {
                void addItemsToCurriculum(libraryID, noteKey, toAdd);
              });
            }
            popup.appendChild(menuItem);
          }
        }
      }
      return false;
    },
  });
}
