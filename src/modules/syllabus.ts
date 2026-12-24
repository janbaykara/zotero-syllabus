import slugify from "slugify";
/**
 * Syllabus Manager - Core functionality for syllabus view and metadata
 */

import { getLocaleID, getString, compareLocale } from "../utils/locale";
import { renderSyllabusPage } from "./SyllabusPage";
import { renderGalleryPage } from "./GalleryPage";
import { CurriculumPage } from "./curriculum/CurriculumPage";
import {
  addCollectionsToCurriculum,
  addItemsToCurriculum,
  isManagedCurriculaCollection,
  listCurricula,
  registerCurriculumNotifier,
  unregisterCurriculumNotifier,
} from "./curriculum/curriculumNote";
import { ExplorerPage } from "./ExplorerPage";
import { ItemSharePane } from "./ItemSharePane";
import { ItemCurriculumPane } from "./ItemCurriculumPane";
import { setLastSelectedCurriculumKey } from "./curriculum/curriculumPrefs";
import { requestOpenCurriculum } from "./react-zotero-sync/curriculum";
import { setGalleryGroupBy } from "./galleryGroupBy";
import {
  toggleCollectionShelfOnHome,
  isCollectionShelfOnHome,
  getExplorerShelves,
} from "./explorerConfig";
import {
  getActiveLibraryView,
  getActiveLibraryViewKey,
  getLibraryElement,
  getSelectedCollection,
  getSelectedCollections,
  getSelectedLibraryID,
  itemBelongsInCollection,
  libraryIsEditable,
} from "../utils/zotero";
import {
  getSelectedViewScope,
  viewScopeSupportsGallery,
} from "../utils/viewScope";
import { getCurrentTab, confirmPrompt } from "../utils/window";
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
import { chromeSkinUrl, createXULElement } from "@janbaykara/zotero-chrome";
import { renderComponent, unmountComponent } from "@janbaykara/zotero-preact";
import { type MenuitemOptions, setMenuItemIcon } from "../utils/menuManager";
import { ItemPane } from "./ItemPane";
import { openAddToClassDialog } from "./openAddToClassDialog";
import {
  addItemsToClass,
  buildAddToClassGroups,
  libraryIDsForAddToClass,
  selectedAssignableItems,
  type AddToClassGroup,
  type AddToClassRow,
} from "./addToClass";
import { h } from "preact";
import { uuidv7 } from "uuidv7";
import pluralize from "pluralize";
import { getPref } from "../utils/prefs";
import { ReadingSchedule } from "./ReadingSchedule";
import { MyAnnotationsPage } from "./MyAnnotationsPage";
import { setMyAnnotationsParentItemId } from "./myAnnotationsIsolation";
import { parseXULTemplate } from "../utils/ui";
import { TabManager } from "@janbaykara/zotero-preact";
import { FEATURE_FLAG } from "./featureFlags";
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
  initializeGalleryNotes,
  openGalleryNote,
  shutdownGalleryNotes,
} from "./galleryNote";
import {
  initializePersonalReadingOrder,
  isAssignmentReadingDone,
  isItemReadingDone,
  mergePersonalReadingDoneKeys,
  getPersonalReadingOrderKeys,
  pinItemToPersonalReadingOrder,
  removeClassReadingDone,
  removeItemFromPersonalReadingOrder,
  setAssignmentReadingDone,
  setItemReadingDone,
  shutdownPersonalReadingOrder,
  whenPersonalReadingOrderReady,
} from "./personalReadingOrder";
import { isClassDone, setClassDone } from "./classDone";
import { migrateLegacyReaderModePrefs } from "./react-zotero-sync/readerMode";
import {
  coerceEnabledViewMode,
  isOptionalFeatureEnabled,
  migrateOptionalFeatures,
  registerOptionalFeaturesChromeRefresh,
  registerOptionalFeaturesPrefObserver,
  unregisterOptionalFeaturesPrefObserver,
} from "./optionalFeatures";
import { getGlobalDefaultPriorities } from "./defaultPriorities";
import {
  ItemSyllabusDataEntity,
  ItemSyllabusAssignmentEntity,
  SettingsClassMetadataSchema,
  SettingsSyllabusMetadataSchema,
  ExportSyllabusMetadataSchema,
  DEFAULT_PRIORITIES,
  assignmentClassNumber,
  classByNumber,
  ensureClassRecord,
  findClassIdByNumber,
  getClassNumberById,
  insertClassAtIndex,
  orderedClassIds,
  orderedSectionIds,
  generateSectionId,
  ClassSectionMetadataSchema,
  mergeNumberKeyedClasses,
  shouldCreateSubcollections,
} from "../utils/schemas";
import * as z from "zod";
import { importRDF, getRDFStringForCollection, isRdfFile } from "../utils/rdf";
import {
  getCachedPref,
  getCachedCollection,
  getCachedCollectionById,
  getCachedCollectionByKey,
  zoteroCache,
} from "@janbaykara/zotero-cache";
import {
  absorbSyllabusExtraFromItems,
  getCollectionDocument,
  getHydratedItemAssignments,
  getSyllabusCollectionDictionary,
  initializeSyllabusNotes,
  mergeItemAssignmentsInDocument,
  metadataFromDocument,
  mutateCollectionDocument,
  parseSyllabusNote,
  isSyllabusNoteFile,
  buildItemIndex,
  remapDocumentItemKeys,
  setCollectionDocumentMetadata,
  patchCollectionDocumentMetadata,
  setItemAssignmentsInDocument,
  shutdownSyllabusNotes,
  getClassSubcollectionContext,
  collectionHasSyllabusNote,
  ensureSyllabusNoteForUser,
  whenSyllabusNotesReady,
  registerSyllabusNoteDetachedHandler,
  countAssignmentsWithPriority,
  deletePriorityAndRemapAssignments,
  replacePrioritiesAndRemapAssignments,
  applyClassItemOrderOptimistic,
  applyFurtherReadingOrderOptimistic,
  applyItemAssignmentsOptimistic,
  patchCollectionDocumentOptimistic,
  SYLLABUS_NOTE_TAG,
} from "./syllabusNote";
import {
  applyClassAssignmentPlacementToDocument,
  clearAssignmentSectionId,
  computeClassAssignmentPlacement,
} from "./classSections";
import { getItemTitle, readItemNote } from "../utils/items";
import { migrateLegacyCollectionMetadataPrefs } from "./migratePrefsToNotes";
import {
  getReadingScheduleCollectionContext,
  isManagedPinnedCollection,
  isManagedReadingScheduleCollection,
  enqueuePinnedReadingScheduleSync,
} from "./readingScheduleCollection";
import {
  getCollectionTreeKind,
  isAutoManagedCollection,
} from "./autoManagedCollection";
import {
  applyManagedCollectionTree,
  areCustomIconsEnabled,
  refreshManagedCollectionTrees,
  registerCustomIconsPrefObserver,
  unpatchManagedCollectionTree,
  unpatchManagedCollectionTreePrototype,
  unregisterCustomIconsPrefObserver,
} from "./managedCollectionTree";
import {
  removeManagedCollectionBanner,
  updateManagedCollectionBanner,
} from "./managedCollectionBanner";

enum SyllabusSettingsKey {
  COLLECTION_VIEW_MODES = "collectionViewModes",
}

export type CollectionViewMode = "collection" | "gallery" | "syllabus";

const COLLECTION_VIEW_MODES: CollectionViewMode[] = [
  "collection",
  "gallery",
  "syllabus",
];

const CollectionViewModeSchema = z.enum([
  "collection",
  "gallery",
  "syllabus",
  // Legacy library-root Home mode — coerced to collection (Home is a tab now)
  "explorer",
  // Legacy top-tier modes — coerced to gallery + galleryGroupBy
  "tags",
  "subcollections",
]);

/** Coerce legacy boolean prefs and validate string modes. */
function coerceCollectionViewMode(value: unknown): CollectionViewMode {
  if (value === true) return "syllabus";
  if (value === false || value === undefined || value === null) {
    return "collection";
  }
  const parsed = CollectionViewModeSchema.safeParse(value);
  if (!parsed.success) {
    return "collection";
  }
  if (parsed.data === "tags" || parsed.data === "subcollections") {
    return "gallery";
  }
  if (parsed.data === "explorer") {
    return "collection";
  }
  return parsed.data;
}

/**
 * One-shot: copy assignment.status / class.status === "done" into the Personal
 * Reading Order note, then strip those fields from the syllabus document
 * (personal progress out of the shared syllabus note).
 */
async function migrateAssignmentStatusToPersonalReadingDone(): Promise<void> {
  await Promise.all([
    whenSyllabusNotesReady(),
    whenPersonalReadingOrderReady(),
  ]);
  const { getAllCollections } = await import("../utils/zotero");
  for (const collection of getAllCollections()) {
    try {
      const document = getCollectionDocument(collection);
      const doneKeys: string[] = [];
      const doneAssignmentIds: string[] = [];
      const doneClassIds: string[] = [];
      let needsStripAssignments = false;
      let needsStripClasses = false;
      for (const [itemKey, assignments] of Object.entries(
        document.items || {},
      )) {
        const list = assignments || [];
        const doneInItem = list.filter((a) => a.status === "done");
        if (doneInItem.length === 0) {
          continue;
        }
        needsStripAssignments = true;
        for (const assignment of doneInItem) {
          if (assignment.id) {
            doneAssignmentIds.push(assignment.id);
          }
        }
        // If every assignment on the item was done, store item-level done too.
        if (doneInItem.length === list.length && list.length > 0) {
          doneKeys.push(itemKey);
        }
      }
      for (const [classId, meta] of Object.entries(document.classes || {})) {
        if (meta?.status === "done") {
          needsStripClasses = true;
          doneClassIds.push(classId);
        }
      }
      if (!needsStripAssignments && !needsStripClasses) {
        continue;
      }
      await mergePersonalReadingDoneKeys(
        collection,
        doneKeys,
        doneAssignmentIds,
        doneClassIds,
      );
      await mutateCollectionDocument(collection, (doc) => {
        let nextDoc = doc;
        if (needsStripAssignments) {
          const items: typeof doc.items = {};
          for (const [itemKey, assignments] of Object.entries(
            doc.items || {},
          )) {
            const next = (assignments || [])
              .map((assignment) => {
                if (assignment.status == null) {
                  return assignment;
                }
                const { status: _status, ...rest } = assignment;
                return rest;
              })
              .filter((assignment) => {
                // Drop rows that only existed for personal done tracking.
                return Boolean(
                  assignment.classId ||
                  assignment.classNumber != null ||
                  assignment.priority ||
                  assignment.classInstruction,
                );
              });
            if (next.length) {
              items[itemKey] = next;
            }
          }
          nextDoc = { ...nextDoc, items };
        }
        if (needsStripClasses) {
          const classes: typeof doc.classes = {};
          for (const [classId, meta] of Object.entries(nextDoc.classes || {})) {
            if (!meta) {
              continue;
            }
            if (meta.status == null) {
              classes[classId] = meta;
              continue;
            }
            const { status: _status, ...rest } = meta;
            classes[classId] = rest;
          }
          nextDoc = { ...nextDoc, classes };
        }
        return nextDoc;
      });
    } catch (error) {
      ztoolkit.log(
        "Error migrating done status for collection",
        collection.id,
        error,
      );
    }
  }
}

function migrateLegacyBrowseViewMode(
  collection: Zotero.Collection,
  stored: unknown,
): boolean {
  if (stored !== "tags" && stored !== "subcollections") {
    return false;
  }
  setGalleryGroupBy(collection.id, stored);
  return true;
}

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

/** Label for the Syllabus/Checklist view radio, or null when that view is not available. */
function syllabusViewModeChrome(): { label: string; tooltip: string } | null {
  const collection = getSelectedCollection();
  if (!collection) {
    return null;
  }
  if (isManagedPinnedCollection(collection.id)) {
    return null;
  }
  if (isAutoManagedCollection(collection.id)) {
    return {
      label: getString("view-tab-checklist"),
      tooltip: getString("view-tab-checklist-tooltip"),
    };
  }
  if (
    getCollectionTreeKind(collection.id) === "syllabus" ||
    collectionHasSyllabusNote(collection)
  ) {
    return {
      label: getString("view-tab-syllabus"),
      tooltip: getString("view-tab-syllabus-tooltip"),
    };
  }
  return null;
}

function confirmEnableSubcollections(
  collectionId: number | GetByLibraryAndKeyArgs,
): boolean {
  const cached = getCachedCollection(collectionId);
  const fetched =
    cached ||
    (typeof collectionId === "number"
      ? Zotero.Collections.get(collectionId)
      : Zotero.Collections.getByLibraryAndKey(...collectionId));
  const name = fetched
    ? fetched.name || getString("this-collection")
    : getString("this-collection");
  return confirmPrompt(
    getString("enable-subcollections-title"),
    getString("enable-subcollections-message", { args: { name } }),
  );
}

type GetByLibraryAndKeyArgs = Parameters<
  typeof Zotero.Collections.getByLibraryAndKey
>;

// Types are now inferred from Zod schemas in utils/schemas.ts
import type {
  ItemSyllabusAssignment,
  ItemSyllabusData,
  AssignmentStatus,
  ClassStatus,
  PrioritySchema,
  SettingsCollectionDictionaryData,
  SettingsSyllabusMetadata,
  SettingsClassMetadata,
  ClassSectionMetadata,
  CollectionSyllabusDocument,
  Priority,
} from "../utils/schemas";
import { installReadingListTranslators } from "../utils/translator";
import {
  registerSyllabusClassInstructionColumn,
  registerSyllabusStatusColumn,
  registerReadingTimeColumn,
  registerPersonalReadingOrderColumn,
  registerSyllabusInfoColumn,
  registerSyllabusPriorityColumn,
} from "./syllabusColumns";

function resolveAssignmentClassNumber(
  assignment: ItemSyllabusAssignment,
  collectionId?: number | GetByLibraryAndKeyArgs,
): number | undefined {
  if (collectionId === undefined) {
    return assignment.classNumber;
  }
  const document = getCollectionDocument(collectionId);
  return assignmentClassNumber(
    assignment,
    document.classes,
    document.classOrder,
  );
}

// Re-export for backward compatibility with other modules
export type {
  ItemSyllabusAssignment,
  ItemSyllabusData,
  AssignmentStatus,
  ClassStatus,
  PrioritySchema,
  SettingsCollectionDictionaryData,
  SettingsSyllabusMetadata,
  SettingsClassMetadata,
  ClassSectionMetadata,
};
export { classByNumber, orderedSectionIds } from "../utils/schemas";

// Export GetByLibraryAndKeyArgs for use in other modules
export type { GetByLibraryAndKeyArgs };

// All types are now inferred from Zod schemas in utils/schemas.ts

const tabManager = FEATURE_FLAG.READING_SCHEDULE
  ? new TabManager<Record<string, never>>({
      type: "reading-list",
      title: () => getString("view-tab-reading-schedule"),
      rootElementIdFactory: () => "reading-list-tab-root",
      data: () => (areCustomIconsEnabled() ? { icon: "calendar" } : {}),
      componentFactory: () => h(ReadingSchedule, { libraryID: undefined }),
      getTabId: () => "syllabus-reading-list-tab",
    })
  : null;

const homeTabManager = new TabManager<{ libraryID: number }>({
  type: "home",
  title: () => getString("view-tab-explorer"),
  rootElementIdFactory: (p) => `home-tab-root-${p?.libraryID ?? 0}`,
  data: () => ({ icon: "home" }),
  componentFactory: (p) => h(ExplorerPage, { libraryID: p!.libraryID }),
  getTabId: (p) => `syllabus-home-tab-${p?.libraryID ?? 0}`,
});

const curriculumTabManager = new TabManager<{ libraryID: number }>({
  type: "curriculum",
  title: () => getString("view-tab-curriculum"),
  rootElementIdFactory: (p) => `curriculum-tab-root-${p?.libraryID ?? 0}`,
  data: () => ({ icon: "curriculum" }),
  componentFactory: (p) => h(CurriculumPage, { libraryID: p!.libraryID }),
  getTabId: (p) => `syllabus-curriculum-tab-${p?.libraryID ?? 0}`,
});

const myAnnotationsTabManager = new TabManager<{ libraryID: number }>({
  type: "my-annotations",
  title: () => getString("view-tab-my-annotations"),
  rootElementIdFactory: (p) => `my-annotations-tab-root-${p?.libraryID ?? 0}`,
  // Reader sidebar Annotations stack (same asset as item-pane attachment-annotations).
  data: () => ({ icon: "attachment-annotations" }),
  componentFactory: (p) => h(MyAnnotationsPage, { libraryID: p!.libraryID }),
  getTabId: (p) => `syllabus-my-annotations-tab-${p?.libraryID ?? 0}`,
});

export class SyllabusManager {
  static notifierID: string | null = null;
  static syllabusItemPaneSection: false | string | null = null;
  static itemSharePaneSection: false | string | null = null;
  static itemCurriculumPaneSection: false | string | null = null;
  static readingsTabPanelID: string | null = null;

  static readingScheduleTab = tabManager;
  static myAnnotationsTab = myAnnotationsTabManager;
  static curriculumTab = curriculumTabManager;
  static homeTab = homeTabManager;

  static settingsKeys = SyllabusSettingsKey;
  static getPreferenceKey(key: SyllabusSettingsKey): string {
    return `${addon.data.config.prefsPrefix}.${key}`;
  }

  /**
   * Normalize collection identifier to library ID and key
   * Accepts either a numeric collection ID or GetByLibraryAndKeyArgs tuple
   * Returns an object with libraryID and key, or null if collection not found
   */
  static normalizeCollectionIdentifier(
    collectionId: number | GetByLibraryAndKeyArgs,
  ): { libraryID: number; key: string } | null {
    // If it's already a tuple [libraryID, key]
    if (Array.isArray(collectionId) && collectionId.length === 2) {
      const [libraryID, key] = collectionId;
      return { libraryID, key };
    }

    // If it's a number, get the collection and extract libraryID and key
    if (typeof collectionId === "number") {
      const collection = getCachedCollectionById(collectionId);
      if (!collection) {
        return null;
      }
      return {
        libraryID: collection.libraryID,
        key: collection.key,
      };
    }

    return null;
  }

  /**
   * Get collection reference string in format `${libraryID}:${key}`
   * Used as the key for storing collection metadata and item syllabus data
   */
  static getCollectionReferenceString(libraryID: number, key: string): string {
    return `${libraryID}:${key}`;
  }

  /**
   * Get collection object from identifier
   * Accepts either a numeric collection ID or GetByLibraryAndKeyArgs tuple
   */
  static getCollectionFromIdentifier(
    collectionId: number | GetByLibraryAndKeyArgs,
  ): Zotero.Collection | null {
    const collection = getCachedCollection(collectionId);
    return collection || null;
  }

  /**
   * Map Zotero item type to icon name
   */
  static getItemTypeIconName(itemType: string): string {
    // Map item types to icon names
    const iconMap: Record<string, string> = {
      book: "book",
      bookSection: "book",
      journalArticle: "article",
      article: "article",
      magazineArticle: "article",
      newspaperArticle: "article",
      webpage: "web",
      website: "web",
      blogPost: "web",
      videoRecording: "video",
      audioRecording: "audio",
      film: "video",
      tvBroadcast: "video",
      thesis: "document",
      report: "document",
      document: "document",
      letter: "letter",
      email: "email",
      interview: "interview",
      conferencePaper: "paper",
      presentation: "presentation",
      patent: "patent",
      map: "map",
      artwork: "artwork",
      software: "software",
      dataset: "dataset",
    };

    return iconMap[itemType] || "document";
  }

  static SYLLABUS_DATA_KEY = "syllabus";

  static SYLLABUS_CLASS_NUMBER_FIELD = "syllabus-class-number";

  static onStartup(rootURI: string) {
    ztoolkit.log("SyllabusManager.onStartup");
    initializeSyllabusNotes();
    initializeGalleryNotes();
    initializePersonalReadingOrder();
    try {
      migrateLegacyReaderModePrefs();
    } catch (error) {
      ztoolkit.log("Error migrating readerModes prefs:", error);
    }
    void migrateAssignmentStatusToPersonalReadingDone().catch((error) => {
      ztoolkit.log(
        "Error migrating assignment status to personal reading done:",
        error,
      );
    });
    // Chrome refresh when the selected collection's syllabus note is removed.
    registerSyllabusNoteDetachedHandler((collectionRef) => {
      // Defer past the item save/notifier stack.
      Zotero.Promise.delay(0)
        .then(() => {
          SyllabusManager.onSyllabusNoteDetached(collectionRef);
        })
        .catch((error: unknown) => {
          Zotero.debug(
            `Error handling syllabus note removal: ${String(error)}`,
          );
        });
    });
    void migrateLegacyCollectionMetadataPrefs().catch((error) => {
      ztoolkit.log(
        "Error migrating collectionMetadata prefs to syllabus notes:",
        error,
      );
    });
    this.registerPrefs();
    registerOptionalFeaturesChromeRefresh(() => {
      this.refreshOptionalFeatureChrome();
    });
    migrateOptionalFeatures();
    registerOptionalFeaturesPrefObserver();
    registerCustomIconsPrefObserver(() => {
      for (const win of Zotero.getMainWindows() as _ZoteroTypes.MainWindow[]) {
        this.syncReadingScheduleTabIcon(win);
      }
    });
    this.registerNotifier();
    registerCurriculumNotifier();
    this.registerSyllabusInfoColumn();
    this.registerSyllabusPriorityColumn();
    this.registerSyllabusClassInstructionColumn();
    this.registerSyllabusStatusColumn();
    this.registerReadingTimeColumn();
    this.registerPersonalReadingOrderColumn();
    this.registerSyllabusItemPaneSection();
    this.registerItemCurriculumPaneSection();
    this.registerItemSharePaneSection();

    Zotero.Promise.delay(10000).then(() => {
      installReadingListTranslators(rootURI);
    });
  }

  /** Rebuild view chrome after optional-feature prefs change. */
  static refreshOptionalFeatureChrome(): void {
    for (const win of Zotero.getMainWindows() as _ZoteroTypes.MainWindow[]) {
      if (!isOptionalFeatureEnabled("readingSchedule")) {
        try {
          const existing = win.Zotero_Tabs?._getTab(
            "syllabus-reading-list-tab",
          );
          if (existing?.tab) {
            win.Zotero_Tabs.close("syllabus-reading-list-tab");
          }
        } catch {
          // Tab may not exist
        }
        this.removeReadingScheduleTabBarButton(win);
      }
      if (!isOptionalFeatureEnabled("annotations")) {
        try {
          const tabs = win.Zotero_Tabs?._tabs || [];
          for (const tab of [...tabs]) {
            if (
              typeof tab?.id === "string" &&
              tab.id.startsWith("syllabus-my-annotations-tab-")
            ) {
              win.Zotero_Tabs.close(tab.id);
            }
          }
        } catch {
          // Tabs may not exist
        }
        this.removeMyAnnotationsTabBarButton(win);
      }
      if (!isOptionalFeatureEnabled("curriculum")) {
        try {
          const tabs = win.Zotero_Tabs?._tabs || [];
          for (const tab of [...tabs]) {
            if (
              typeof tab?.id === "string" &&
              tab.id.startsWith("syllabus-curriculum-tab-")
            ) {
              win.Zotero_Tabs.close(tab.id);
            }
          }
        } catch {
          // Tabs may not exist
        }
        this.removeCurriculumTabBarButton(win);
      }
      if (!isOptionalFeatureEnabled("explorer")) {
        try {
          const tabs = win.Zotero_Tabs?._tabs || [];
          for (const tab of [...tabs]) {
            if (
              typeof tab?.id === "string" &&
              tab.id.startsWith("syllabus-home-tab-")
            ) {
              win.Zotero_Tabs.close(tab.id);
            }
          }
        } catch {
          // Tabs may not exist
        }
        this.removeHomeTabBarButton(win);
      }
    }
    const mode = this.getCollectionViewMode();
    const coerced = coerceEnabledViewMode(mode) as CollectionViewMode;
    if (coerced !== mode) {
      void this.setCollectionViewMode(coerced).then(() => {
        this.setupToggleButton();
        void this.setupPage();
      });
      return;
    }
    this.setupToggleButton();
    void this.setupPage();
  }

  static onMainWindowLoad(win: _ZoteroTypes.MainWindow) {
    ztoolkit.log("SyllabusManager.onMainWindowLoad", win);

    // Mount chrome first. Context menus / managed-tree work can throw
    // UnloadedDataException while Zotero is still hydrating items on cold start.
    try {
      this.setupUI();
    } catch (error) {
      ztoolkit.log("Error in setupUI during window load:", error);
    }

    try {
      this.setupSyllabusViewTabListener();
      this.setupSyllabusViewReloadListener();
    } catch (error) {
      ztoolkit.log("Error setting up view listeners:", error);
    }

    // setupUI() targets Zotero.getMainWindow(); with several main windows
    // (Zotero 11) this one may not be it.
    try {
      this.setupToggleButton(win);
    } catch (error) {
      ztoolkit.log("Error in setupToggleButton during window load:", error);
    }

    // Cold start: items toolbar may not exist on the first setupUI() pass.
    this.ensureItemsToolbarChrome(win);

    try {
      this.registerContextualMenus();
    } catch (error) {
      ztoolkit.log("Error registering contextual menus (will retry):", error);
    }

    try {
      applyManagedCollectionTree(win);
      this.syncReadingScheduleTabIcon(win);
      this.syncMyAnnotationsTabIcon(win);
    } catch (error) {
      ztoolkit.log("Error applying managed collection chrome:", error);
    }

    void whenSyllabusNotesReady().then(() => {
      try {
        applyManagedCollectionTree(win);
        refreshManagedCollectionTrees();
        this.syncReadingScheduleTabIcon(win);
        this.syncMyAnnotationsTabIcon(win);
        this.setupToggleButton();
        this.registerContextualMenus();
      } catch (error) {
        ztoolkit.log("Error in whenSyllabusNotesReady chrome refresh:", error);
      }
    });

    // Re-render reading list tab if it exists (for hot reload)
    // Use a small delay to ensure tabs are initialized
    Zotero.Promise.delay(100).then(() => {
      try {
        applyManagedCollectionTree(win);
        this.syncReadingScheduleTabIcon(win);
        this.syncMyAnnotationsTabIcon(win);
        if (this.readingScheduleTab) {
          ztoolkit.log(
            "SyllabusManager.onMainWindowLoad: bind reading schedule if selected",
          );
          this.readingScheduleTab.invalidateMount();
          if (win.Zotero_Tabs?.selectedID === "syllabus-reading-list-tab") {
            this.readingScheduleTab.ensureRendered(win);
          }
        }
        ztoolkit.log(
          "SyllabusManager.onMainWindowLoad: rerendering My Annotations tabs",
        );
        this.myAnnotationsTab.renderAllTabs(win);
        this.curriculumTab.renderAllTabs(win);
        this.homeTab.renderAllTabs(win);
      } catch (error) {
        ztoolkit.log("Error in delayed window-load chrome:", error);
      }
    });
  }

  /** Retry toolbar chrome until `#zotero-items-toolbar` exists and radios mount. */
  static ensureItemsToolbarChrome(
    win: _ZoteroTypes.MainWindow,
    attempt = 0,
  ): void {
    const maxAttempts = 40; // ~10s at 250ms
    const hasButtons = () =>
      !!getLibraryElement(win, "zotero-items-toolbar")?.querySelector(
        ".syllabus-view-mode-button, #syllabus-create-syllabus-button",
      );

    if (hasButtons()) {
      return;
    }
    if (getLibraryElement(win, "zotero-items-toolbar")) {
      try {
        this.setupToggleButton(win);
        void this.setupPage();
      } catch (error) {
        ztoolkit.log("Error ensuring items toolbar chrome:", error);
      }
      if (hasButtons()) {
        return;
      }
    }
    if (attempt >= maxAttempts) {
      ztoolkit.log(
        "Gave up waiting for zotero-items-toolbar syllabus chrome",
        attempt,
      );
      return;
    }
    Zotero.Promise.delay(250).then(() => {
      this.ensureItemsToolbarChrome(win, attempt + 1);
    });
  }

  /** Use Zotero's reader/item-pane annotations stack for My Annotations tabs. */
  static syncMyAnnotationsTabIcon(win: _ZoteroTypes.MainWindow): void {
    try {
      const tabs = win.Zotero_Tabs;
      let changed = false;
      for (const tab of tabs._tabs) {
        if (
          tab.type === "my-annotations" &&
          tab.data?.icon !== "attachment-annotations"
        ) {
          tab.data = {
            ...tab.data,
            icon: "attachment-annotations",
          };
          changed = true;
        }
      }
      if (changed) {
        tabs._update();
      }
    } catch (error) {
      ztoolkit.log("Error updating My Annotations tab icon:", error);
    }
  }

  static syncReadingScheduleTabIcon(win: _ZoteroTypes.MainWindow): void {
    try {
      const tabs = win.Zotero_Tabs as typeof win.Zotero_Tabs & {
        _tabBarRef?: {
          current?: {
            setTabs: (tabs: unknown[]) => void;
            _syllabusSetTabsPatched?: boolean;
            _syllabusOriginalSetTabs?: (tabs: unknown[]) => void;
          };
        };
      };
      if (!areCustomIconsEnabled()) {
        this.unpatchReadingScheduleTabBar(win);
        try {
          const existing = tabs._getTab("syllabus-reading-list-tab");
          if (existing?.tab?.data?.icon === "calendar") {
            const { icon: _icon, ...rest } = existing.tab.data;
            existing.tab.data = rest;
            tabs._update();
          }
        } catch {
          // Reading schedule tab may not exist
        }
        return;
      }
      const bar = tabs._tabBarRef?.current;
      if (bar && !bar._syllabusSetTabsPatched) {
        const original = bar.setTabs.bind(bar);
        bar._syllabusOriginalSetTabs = original;
        bar._syllabusSetTabsPatched = true;
        bar.setTabs = (list: unknown[]) => {
          original(
            list.map((tab) => {
              const t = tab as { id?: string; isItemType?: boolean };
              return t.id === "syllabus-reading-list-tab"
                ? { ...t, isItemType: false }
                : tab;
            }),
          );
        };
      }
      const existing = tabs._getTab("syllabus-reading-list-tab");
      const iconChanged =
        !!existing?.tab && existing.tab.data?.icon !== "calendar";
      if (iconChanged && existing?.tab) {
        existing.tab.data = { ...existing.tab.data, icon: "calendar" };
        tabs._update();
        this.readingScheduleTab?.renderAllTabs(win);
      }
    } catch (error) {
      ztoolkit.log("Error updating Reading Schedule tab icon:", error);
    }
  }

  static unpatchReadingScheduleTabBar(win: _ZoteroTypes.MainWindow): void {
    try {
      const tabs = win.Zotero_Tabs as typeof win.Zotero_Tabs & {
        _tabBarRef?: {
          current?: {
            setTabs: (tabs: unknown[]) => void;
            _syllabusSetTabsPatched?: boolean;
            _syllabusOriginalSetTabs?: (tabs: unknown[]) => void;
          };
        };
      };
      const bar = tabs._tabBarRef?.current;
      if (!bar?._syllabusOriginalSetTabs) {
        return;
      }
      bar.setTabs = bar._syllabusOriginalSetTabs;
      delete bar._syllabusOriginalSetTabs;
      delete bar._syllabusSetTabsPatched;
      tabs._update();
    } catch (error) {
      ztoolkit.log("Error unpatching Reading Schedule tab bar:", error);
    }
  }

  static registerContextualMenus() {
    // Syllabus → Personal reading list → Global pinned (separators between).
    // Leading separator sets Syllabus off from Zotero’s native item actions.
    this.setupContextMenuSectionSeparator(
      "syllabus-menu-sep-before",
      () => true,
      () => this.contextMenuSyllabusSectionVisible(),
    );
    this.setupContextMenuSetPriority();
    this.setupContextMenuSetClassNumber();
    this.setupContextMenuSectionSeparator(
      "syllabus-menu-sep-personal",
      () => this.contextMenuSyllabusSectionVisible(),
      () => this.contextMenuPersonalSectionVisible(),
    );
    this.setupContextMenuSetStatus();
    this.setupContextMenuPersonalReadingOrder();
    this.setupContextMenuGalleryNote();
    this.setupContextMenuSectionSeparator(
      "syllabus-menu-sep-pinned",
      () => this.contextMenuPersonalSectionVisible(),
      () => this.contextMenuPinnedSectionVisible(),
    );
    this.setupContextMenuPinned();
    this.setupContextMenuShareItem();
    this.setupContextMenuOpenAnnotationFeed();
    this.setupContextMenuShareCollection();
    this.setupContextMenuAddCollectionShelf();
    this.setupContextMenuAddToCurriculum();
  }

  /** Syllabus assignment chrome (priority / assign to class). */
  static contextMenuSyllabusSectionVisible(): boolean {
    return this.selectionHasRegularItem();
  }

  /** Personal reading list: status, reading-order pin, personal notes. */
  static contextMenuPersonalSectionVisible(): boolean {
    if (!this.selectionHasRegularItem()) {
      return false;
    }
    // Reading status is always available for regular items.
    return true;
  }

  /** Global pinned shelf (Explorer / Reading Schedule). */
  static contextMenuPinnedSectionVisible(): boolean {
    if (
      !isOptionalFeatureEnabled("explorer") &&
      !isOptionalFeatureEnabled("readingSchedule")
    ) {
      return false;
    }
    if (this.selectionHasRegularItem()) {
      return true;
    }
    try {
      const items = ztoolkit.getGlobal("ZoteroPane").getSelectedItems() || [];
      return items.some((item) => isPinnedSyllabusNoteCandidate(item));
    } catch {
      return false;
    }
  }

  static setupContextMenuSectionSeparator(
    id: string,
    sectionAboveVisible: () => boolean,
    sectionBelowVisible: () => boolean,
  ) {
    ztoolkit.Menu.unregister(id);
    ztoolkit.Menu.register("item", {
      tag: "menuseparator",
      id,
      isHidden: () => !(sectionAboveVisible() && sectionBelowVisible()),
    });
  }

  static onNotify(
    event: string,
    type: string,
    ids: (string | number)[],
    extraData: { [key: string]: any },
  ) {
    ztoolkit.log("SyllabusManager.onNotify", { event, type, ids, extraData });
  }

  static onItemUpdate(
    item: Zotero.Item,
    source: "page" | "item-pane" | "context-menu" | "background",
  ) {
    try {
      ztoolkit.log("SyllabusManager.onItemUpdate", source, item.id);
    } catch {
      // Tests run in a separate chrome window without the plugin sandbox globals.
    }
    // No need to call setupPage() - React stores will trigger re-render automatically
    // if (source !== "item-pane") this.reloadItemPane();
    // Class numbers are stored in the items, so we need to update the context menu
    this.onClassListUpdate();
  }

  /**
   * E.g. the class title or description has been updated
   */
  static onClassUpdate(classNumber: number, source: "page") {
    try {
      ztoolkit.log("SyllabusManager.onClassUpdate", classNumber, source);
    } catch {
      // Tests (and early boot) may not have ztoolkit.
    }
    // No need to call setupPage() - React stores will trigger re-render automatically
    this.onClassListUpdate();
  }

  static onClassListUpdate() {
    try {
      ztoolkit.log("SyllabusManager.onClassListUpdate");
      this.registerContextualMenus();
    } catch {
      // Menu registration needs the plugin sandbox; skip in the test runner window.
    }
  }

  /**
   * E.g. the description of the collection has been updated
   */
  static onCollectionUpdated(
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

  /**
   * Zotero 11 fires this per library tab once its items/collections UI exists
   * (`onMainWindowLoad` runs before any library view is created).
   */
  static onLibraryViewLoad(
    win: _ZoteroTypes.MainWindow,
    libraryView: { loaded?: boolean; collectionsView?: unknown },
  ) {
    ztoolkit.log("SyllabusManager.onLibraryViewLoad", win);
    try {
      applyManagedCollectionTree(win);
    } catch (error) {
      ztoolkit.log("Error applying managed collection chrome:", error);
    }
    this.hookCollectionSelect(win, libraryView.collectionsView);
    if (libraryView === getActiveLibraryView(win)) {
      this.ensureItemsToolbarChrome(win);
    }
  }

  /** Drop the custom view if its library tab is closed or unloaded. */
  static onLibraryViewUnload(
    win: _ZoteroTypes.MainWindow,
    libraryView: { contains?: (node: Node | null) => boolean },
  ) {
    const customView = win.document.getElementById("syllabus-custom-view");
    if (customView && libraryView.contains?.(customView)) {
      unmountComponent(win, "syllabus-custom-view");
      customView.remove();
      this.setLastSetupPageKey(null);
    }
  }

  static onMainWindowUnload(
    win: _ZoteroTypes.MainWindow,
    { lastWindow = true }: { lastWindow?: boolean } = {},
  ) {
    ztoolkit.log("SyllabusManager.onMainWindowUnload", win);
    unpatchManagedCollectionTree(win);
    removeManagedCollectionBanner(win);
    this.unpatchReadingScheduleTabBar(win);
    if (!lastWindow) {
      // Rebind the poller and menus to a window that stays open, once the
      // closing one is no longer Zotero.getMainWindow().
      Zotero.Promise.delay(0).then(() => {
        try {
          this.setupSyllabusViewTabListener();
          this.registerContextualMenus();
          this.setLastSetupPageKey(null);
          this.setupUI();
        } catch (error) {
          ztoolkit.log("Error rebinding chrome after window close:", error);
        }
      });
      return;
    }
    this.setupUI();
    this.removeReadingScheduleTabBarButton?.(win);
    this.cleanupSyllabusViewTabListener();
    if (this.readingScheduleTab) {
      this.readingScheduleTab.cleanupAll();
    }
    this.myAnnotationsTab.cleanupAll();
  }

  static onShutdown() {
    ztoolkit.log("SyllabusManager.onShutdown");
    unregisterOptionalFeaturesPrefObserver();
    unregisterCustomIconsPrefObserver();
    this.unregisterNotifier();
    this.cleanupSyllabusViewTabListener();
    for (const mainWindow of Zotero.getMainWindows() as _ZoteroTypes.MainWindow[]) {
      this.removeReadingScheduleTabBarButton?.(mainWindow);
      this.removeMyAnnotationsTabBarButton(mainWindow);
      this.removeCurriculumTabBarButton(mainWindow);
      this.removeHomeTabBarButton(mainWindow);
      this.unpatchReadingScheduleTabBar(mainWindow);
      unpatchManagedCollectionTree(mainWindow);
      removeManagedCollectionBanner(mainWindow);
    }
    unpatchManagedCollectionTreePrototype();
    shutdownSyllabusNotes();
    shutdownGalleryNotes();
    shutdownPersonalReadingOrder();
    unregisterCurriculumNotifier();
  }

  static registerNotifier() {
    // Notifier registration removed - using React stores for updates
  }

  static unregisterNotifier() {
    if (this.notifierID) {
      Zotero.Notifier.unregisterObserver(this.notifierID);
      this.notifierID = null;
    }
  }

  static registerPrefs() {
    Zotero.PreferencePanes.register({
      pluginID: addon.data.config.addonID,
      src: rootURI + "content/preferences.xhtml",
      label: getString("app-name"),
      image: `chrome://${addon.data.config.addonRef}/content/icons/favicon.png`,
      stylesheets: [rootURI + "content/preferences.css"],
      scripts: [rootURI + "content/preferencesInit.js"],
    });
  }

  // Listen for tab changes and refresh syllabus view
  // Initial setup
  static syllabusViewTabListener: NodeJS.Timeout | null = null;

  /** Invalidate every prior poller (including orphans from hot reload). */
  static bumpViewTabListenerEpoch(
    win?: _ZoteroTypes.MainWindow | null,
  ): number {
    const w = (win || Zotero.getMainWindow()) as
      | (_ZoteroTypes.MainWindow & {
          __syllabusViewTabEpoch?: number;
        })
      | null;
    if (!w) {
      return 0;
    }
    const next = (w.__syllabusViewTabEpoch || 0) + 1;
    w.__syllabusViewTabEpoch = next;
    return next;
  }

  static getViewTabListenerEpoch(win?: _ZoteroTypes.MainWindow | null): number {
    const w = (win || Zotero.getMainWindow()) as
      | (_ZoteroTypes.MainWindow & {
          __syllabusViewTabEpoch?: number;
        })
      | null;
    return w?.__syllabusViewTabEpoch || 0;
  }

  /** Shared across module reloads so early-return state cannot desync. */
  static getLastSetupPageKey(): string | null {
    const w = Zotero.getMainWindow() as
      | (_ZoteroTypes.MainWindow & {
          __syllabusLastSetupPageKey?: string | null;
        })
      | null;
    if (!w) {
      return this.lastSetupPageKey;
    }
    return w.__syllabusLastSetupPageKey ?? this.lastSetupPageKey;
  }

  static setLastSetupPageKey(key: string | null): void {
    this.lastSetupPageKey = key;
    const w = Zotero.getMainWindow() as
      | (_ZoteroTypes.MainWindow & {
          __syllabusLastSetupPageKey?: string | null;
        })
      | null;
    if (w) {
      w.__syllabusLastSetupPageKey = key;
    }
  }

  static setupSyllabusViewTabListener() {
    this.cleanupSyllabusViewTabListener();
    ztoolkit.log("SyllabusManager.setupSyllabusViewTabListener");
    const win = Zotero.getMainWindow() as
      | (_ZoteroTypes.MainWindow & {
          __syllabusViewTabEpoch?: number;
          __syllabusViewTabListener?: NodeJS.Timeout | null;
          __syllabusViewTabCheck?: (() => void) | null;
        })
      | null;
    const epoch = this.bumpViewTabListenerEpoch(win);
    let selectedViewKey = getSelectedViewScope().viewKey;
    let currentTabId = win?.Zotero_Tabs?.selectedID || "";
    let libraryViewKey = getActiveLibraryViewKey();
    const check = () => {
      try {
        if (SyllabusManager.getViewTabListenerEpoch(win) !== epoch) {
          return;
        }
        const scope = getSelectedViewScope();
        const currentViewKey = scope.viewKey;
        const newTabId = Zotero.getMainWindow()?.Zotero_Tabs?.selectedID || "";

        SyllabusManager.updateReadingScheduleTabBarButton();
        SyllabusManager.updateMyAnnotationsTabBarButton();
        SyllabusManager.updateCurriculumTabBarButton();
        SyllabusManager.updateHomeTabBarButton();

        const nextLibraryViewKey = getActiveLibraryViewKey();
        const collectionChanged = currentViewKey !== selectedViewKey;
        // Another library tab (Zotero 11): move toolbar chrome and custom view.
        const libraryViewChanged = nextLibraryViewKey !== libraryViewKey;
        const tabChanged = newTabId !== currentTabId;

        if (collectionChanged || libraryViewChanged) {
          ztoolkit.log("Selected collection changed", currentViewKey || "none");
          selectedViewKey = currentViewKey;
          libraryViewKey = nextLibraryViewKey;
          currentTabId = newTabId; // Update tab ID when collection changes
          // setupUI() calls setupPage() which re-renders React component for new collection
          // Once mounted, React stores handle all data updates automatically
          SyllabusManager.setupUI();
          // Update button visibility when collection changes
          SyllabusManager.updateButtonVisibility();
          // Reload context menus for the new collection
          SyllabusManager.registerContextualMenus();
        } else if (tabChanged) {
          ztoolkit.log("Tab changed", newTabId);
          currentTabId = newTabId;
          // Update button visibility when tab changes
          SyllabusManager.updateButtonVisibility();
          if (newTabId === "syllabus-reading-list-tab") {
            SyllabusManager.readingScheduleTab?.ensureRendered(
              Zotero.getMainWindow(),
            );
          }
        }
      } catch (error) {
        ztoolkit.log("Error in syllabus view tab listener:", error);
      }
    };
    const interval = setInterval(check, 300);
    this.syllabusViewTabListener = interval;
    if (win) {
      // Clear any handle stored by a previous module instance, then publish ours.
      if (
        win.__syllabusViewTabListener &&
        win.__syllabusViewTabListener !== interval
      ) {
        clearInterval(win.__syllabusViewTabListener);
      }
      win.__syllabusViewTabListener = interval;
      win.__syllabusViewTabCheck = check;
      this.hookCollectionSelect(win, win.ZoteroPane?.collectionsView);
    }
  }

  /**
   * Re-sync as soon as a collection tree selects, instead of on the next poll
   * (otherwise the old collection's view can show under the new selection).
   * Hooked once per tree; the hook calls whichever check is current, so plugin
   * reloads do not stack listeners.
   */
  static hookCollectionSelect(
    win: _ZoteroTypes.MainWindow,
    collectionsView: unknown,
  ) {
    const view = collectionsView as
      | {
          onSelect?: { addListener?: (listener: () => void) => void };
          __syllabusSelectHooked?: boolean;
        }
      | null
      | undefined;
    if (
      typeof view?.onSelect?.addListener !== "function" ||
      view.__syllabusSelectHooked
    ) {
      return;
    }
    view.__syllabusSelectHooked = true;
    view.onSelect.addListener(() => {
      (
        win as _ZoteroTypes.MainWindow & {
          __syllabusViewTabCheck?: (() => void) | null;
        }
      ).__syllabusViewTabCheck?.();
    });
  }

  static setupSyllabusViewReloadListener() {
    // Re-sync custom view when collection or sort changes. Prefer setupPage
    // only — full setupUI() rebuilds the toolbar and reloads the item pane,
    // which flashes the syllabus on every ZoteroPane reload.
    const pane = ztoolkit.getGlobal("ZoteroPane");
    if (pane) {
      pane.addReloadListener(() => {
        Zotero.Promise.delay(100).then(() => {
          void SyllabusManager.setupPage();
        });
      });
    }
  }

  static cleanupSyllabusViewTabListener() {
    // Bump epoch first so orphan intervals from prior module loads no-op.
    this.bumpViewTabListenerEpoch();
    const win = Zotero.getMainWindow() as
      | (_ZoteroTypes.MainWindow & {
          __syllabusViewTabListener?: NodeJS.Timeout | null;
          __syllabusViewTabCheck?: (() => void) | null;
        })
      | null;
    if (win) {
      win.__syllabusViewTabCheck = null;
    }
    const stored = win?.__syllabusViewTabListener;
    if (stored) {
      clearInterval(stored);
      if (win) {
        win.__syllabusViewTabListener = null;
      }
    }
    if (this.syllabusViewTabListener) {
      clearInterval(this.syllabusViewTabListener);
      this.syllabusViewTabListener = null;
    }
  }

  static async setupUI(): Promise<void> {
    ztoolkit.log("Setting up syllabus view");
    SyllabusManager.setupToggleButton();
    // setupPage() renders the React component for the current collection
    // After initial render, React stores handle all updates automatically
    SyllabusManager.setupPage();
    // Also reload ItemPane for hot reload support
    SyllabusManager.reloadItemPane();
  }

  // Function to get/set collection pane view mode (per collection)
  static getCollectionViewMode(): CollectionViewMode {
    const scope = getSelectedViewScope();
    if (!viewScopeSupportsGallery(scope)) {
      return "collection";
    }

    if (scope.kind === "collection") {
      const selectedCollection = scope.collection;
      const scheduleContext = getReadingScheduleCollectionContext(
        selectedCollection.id,
      );
      if (scheduleContext && scheduleContext.kind !== "pinned") {
        return isOptionalFeatureEnabled("syllabus") ? "syllabus" : "collection";
      }

      const collectionId = scope.viewKey;
      const prefKey = SyllabusManager.getPreferenceKey(
        SyllabusSettingsKey.COLLECTION_VIEW_MODES,
      );
      const viewModes =
        getCachedPref(prefKey, z.record(z.string(), z.unknown())) || {};

      const stored = viewModes[collectionId];
      if (migrateLegacyBrowseViewMode(selectedCollection, stored)) {
        viewModes[collectionId] = "gallery";
        Zotero.Prefs.set(prefKey, JSON.stringify(viewModes), true);
        zoteroCache.invalidatePref(prefKey);
        return isOptionalFeatureEnabled("gallery") ? "gallery" : "collection";
      }
      if (stored !== undefined && stored !== null) {
        const coerced = SyllabusManager.coerceViewModeForCollection(
          selectedCollection,
          stored,
        );
        if (
          isManagedPinnedCollection(selectedCollection.id) &&
          coerced === "syllabus"
        ) {
          return isOptionalFeatureEnabled("gallery") ? "gallery" : "collection";
        }
        return coerced;
      }
      const classContext = getClassSubcollectionContext(selectedCollection);
      if (classContext) {
        const parentStored = viewModes[String(classContext.parent.id)];
        if (parentStored !== undefined && parentStored !== null) {
          return SyllabusManager.coerceViewModeForCollection(
            selectedCollection,
            parentStored,
          );
        }
      }
      if (isManagedPinnedCollection(selectedCollection.id)) {
        return isOptionalFeatureEnabled("gallery") ? "gallery" : "collection";
      }
      if (isAutoManagedCollection(selectedCollection.id)) {
        return isOptionalFeatureEnabled("syllabus") ? "syllabus" : "collection";
      }
      return "collection";
    }

    const prefKey = SyllabusManager.getPreferenceKey(
      SyllabusSettingsKey.COLLECTION_VIEW_MODES,
    );
    const viewModes =
      getCachedPref(prefKey, z.record(z.string(), z.unknown())) || {};
    const mode = coerceCollectionViewMode(viewModes[scope.viewKey]);
    const resolved = mode === "syllabus" ? "collection" : mode;
    return coerceEnabledViewMode(resolved) as CollectionViewMode;
  }

  static coerceViewModeForCollection(
    _collection: Zotero.Collection,
    value: unknown,
  ): CollectionViewMode {
    return coerceEnabledViewMode(
      coerceCollectionViewMode(value),
    ) as CollectionViewMode;
  }

  static async setCollectionViewMode(mode: CollectionViewMode): Promise<void> {
    const enabledMode = coerceEnabledViewMode(mode) as CollectionViewMode;
    const scope = getSelectedViewScope();
    if (!viewScopeSupportsGallery(scope)) {
      return;
    }

    if (enabledMode === "syllabus") {
      if (scope.kind !== "collection") {
        return;
      }
      const enabled = await ensureSyllabusNoteForUser(scope.collection);
      if (!enabled) {
        return;
      }
      this.writeCollectionViewMode(scope.collection, enabledMode);
      return;
    }

    if (scope.kind === "collection") {
      this.writeCollectionViewMode(scope.collection, enabledMode);
      return;
    }

    this.writeViewModeForKey(scope.viewKey, enabledMode);
  }

  static writeViewModeForKey(viewKey: string, mode: CollectionViewMode): void {
    if (!viewKey) {
      return;
    }
    const prefKey = SyllabusManager.getPreferenceKey(
      SyllabusSettingsKey.COLLECTION_VIEW_MODES,
    );
    const viewModes =
      getCachedPref(prefKey, z.record(z.string(), z.unknown())) || {};

    viewModes[viewKey] = mode;
    Zotero.Prefs.set(prefKey, JSON.stringify(viewModes), true);
    zoteroCache.invalidatePref(prefKey);
  }

  static writeCollectionViewMode(
    selectedCollection: Zotero.Collection,
    mode: CollectionViewMode,
  ): void {
    this.writeViewModeForKey(String(selectedCollection.id), mode);
  }

  static async cycleCollectionViewMode(): Promise<CollectionViewMode> {
    const scope = getSelectedViewScope();
    if (!viewScopeSupportsGallery(scope)) {
      return SyllabusManager.getCollectionViewMode();
    }
    let modes = syllabusViewModeChrome()
      ? COLLECTION_VIEW_MODES
      : COLLECTION_VIEW_MODES.filter((mode) => mode !== "syllabus");
    modes = modes.filter((mode) => {
      if (mode === "collection") return true;
      if (mode === "gallery") return isOptionalFeatureEnabled("gallery");
      if (mode === "syllabus") return isOptionalFeatureEnabled("syllabus");
      return true;
    });
    if (modes.length === 1) {
      return SyllabusManager.getCollectionViewMode();
    }
    const current = SyllabusManager.getCollectionViewMode();
    const index = Math.max(0, modes.indexOf(current));
    const next = modes[(index + 1) % modes.length];
    await SyllabusManager.setCollectionViewMode(next);
    return SyllabusManager.getCollectionViewMode();
  }

  /** @deprecated Use getCollectionViewMode() === "syllabus" */
  static getSyllabusPageVisible(): boolean {
    return SyllabusManager.getCollectionViewMode() === "syllabus";
  }

  /** @deprecated Use setCollectionViewMode() */
  static setSyllabusPageVisible(enabled: boolean): void {
    void SyllabusManager.setCollectionViewMode(
      enabled ? "syllabus" : "collection",
    );
  }

  static removeReadingScheduleTabBarButton(
    win?: _ZoteroTypes.MainWindow,
  ): void {
    win = win || Zotero.getMainWindow();
    const doc = win?.document;
    if (!doc) return;
    for (const el of Array.from(
      doc.querySelectorAll(
        "#syllabus-reading-schedule-tab-button, #syllabus-reading-schedule-button, #syllabus-collection-reading-schedule-button",
      ),
    ) as Element[]) {
      el.remove();
    }
  }

  static removeMyAnnotationsTabBarButton(win?: _ZoteroTypes.MainWindow): void {
    win = win || Zotero.getMainWindow();
    const doc = win?.document;
    if (!doc) return;
    for (const el of Array.from(
      doc.querySelectorAll("#syllabus-my-annotations-tab-button"),
    ) as Element[]) {
      el.remove();
    }
  }

  static removeCurriculumTabBarButton(win?: _ZoteroTypes.MainWindow): void {
    win = win || Zotero.getMainWindow();
    const doc = win?.document;
    if (!doc) return;
    for (const el of Array.from(
      doc.querySelectorAll("#syllabus-curriculum-tab-button"),
    ) as Element[]) {
      el.remove();
    }
  }

  static removeHomeTabBarButton(win?: _ZoteroTypes.MainWindow): void {
    win = win || Zotero.getMainWindow();
    const doc = win?.document;
    if (!doc) return;
    for (const el of Array.from(
      doc.querySelectorAll("#syllabus-home-tab-button"),
    ) as Element[]) {
      el.remove();
    }
  }

  static setupHomeTabBarButton(win?: _ZoteroTypes.MainWindow): void {
    win = win || Zotero.getMainWindow();
    const doc = win.document;
    SyllabusManager.removeHomeTabBarButton(win);
    if (!isOptionalFeatureEnabled("explorer")) {
      return;
    }

    const tabsToolbar = doc.getElementById("zotero-tabs-toolbar");
    if (!tabsToolbar) return;
    const anchor =
      doc.getElementById("syllabus-curriculum-tab-button") ||
      doc.getElementById("syllabus-my-annotations-tab-button") ||
      doc.getElementById("syllabus-reading-schedule-tab-button") ||
      doc.getElementById("zotero-tb-tabs-menu");

    const tooltip = getString("toolbar-home-open");
    const button = ztoolkit.UI.createElement(doc, "toolbarbutton", {
      id: "syllabus-home-tab-button",
      classList: ["zotero-tb-button", "syllabus-tab-bar-button"],
      attributes: {
        crop: "none",
        tooltiptext: tooltip,
        image: chromeSkinUrl("16/universal/library.svg"),
      },
      properties: {
        label: getString("view-tab-explorer"),
        tooltiptext: tooltip,
      },
      listeners: [
        {
          type: "command",
          listener: () => {
            SyllabusManager.openHomeTabForCurrentLibrary();
          },
        },
      ],
    });

    if (anchor && anchor.parentNode === tabsToolbar) {
      tabsToolbar.insertBefore(button, anchor);
    } else {
      tabsToolbar.insertBefore(button, tabsToolbar.firstChild);
    }
    SyllabusManager.updateHomeTabBarButton(win);
  }

  static updateHomeTabBarButton(win?: _ZoteroTypes.MainWindow): void {
    win = win || Zotero.getMainWindow();
    const button = win?.document.getElementById("syllabus-home-tab-button");
    if (!button) return;
    let tabOpen = false;
    try {
      const libraryID =
        getSelectedLibraryID() ?? Zotero.Libraries.userLibraryID;
      tabOpen = !!win.Zotero_Tabs?._getTab(`syllabus-home-tab-${libraryID}`)
        ?.tab;
    } catch {
      // Keep false when the tab lookup fails.
    }
    button.setAttribute("data-tab-open", tabOpen ? "true" : "false");
  }

  static setupCurriculumTabBarButton(win?: _ZoteroTypes.MainWindow): void {
    win = win || Zotero.getMainWindow();
    const doc = win.document;
    SyllabusManager.removeCurriculumTabBarButton(win);
    if (!isOptionalFeatureEnabled("curriculum")) {
      return;
    }

    const tabsToolbar = doc.getElementById("zotero-tabs-toolbar");
    if (!tabsToolbar) return;
    const anchor =
      doc.getElementById("syllabus-my-annotations-tab-button") ||
      doc.getElementById("syllabus-reading-schedule-tab-button") ||
      doc.getElementById("zotero-tb-tabs-menu");

    const tooltip = getString("toolbar-curriculum-open");
    const button = ztoolkit.UI.createElement(doc, "toolbarbutton", {
      id: "syllabus-curriculum-tab-button",
      classList: ["zotero-tb-button", "syllabus-tab-bar-button"],
      attributes: {
        crop: "none",
        tooltiptext: tooltip,
        image: "chrome://syllabus/content/icons/curriculum.svg",
      },
      properties: {
        label: getString("view-tab-curriculum"),
        tooltiptext: tooltip,
      },
      listeners: [
        {
          type: "command",
          listener: () => {
            SyllabusManager.openCurriculumTabForCurrentLibrary();
          },
        },
      ],
    });

    if (anchor && anchor.parentNode === tabsToolbar) {
      tabsToolbar.insertBefore(button, anchor);
    } else {
      tabsToolbar.insertBefore(button, tabsToolbar.firstChild);
    }
    SyllabusManager.updateCurriculumTabBarButton(win);
  }

  static updateCurriculumTabBarButton(win?: _ZoteroTypes.MainWindow): void {
    win = win || Zotero.getMainWindow();
    const button = win?.document.getElementById(
      "syllabus-curriculum-tab-button",
    );
    if (!button) return;
    let tabOpen = false;
    try {
      const libraryID =
        getSelectedLibraryID() ?? Zotero.Libraries.userLibraryID;
      tabOpen = !!win.Zotero_Tabs?._getTab(
        `syllabus-curriculum-tab-${libraryID}`,
      )?.tab;
    } catch {
      // Keep false when the tab lookup fails.
    }
    button.setAttribute("data-tab-open", tabOpen ? "true" : "false");
  }

  static setupMyAnnotationsTabBarButton(win?: _ZoteroTypes.MainWindow): void {
    win = win || Zotero.getMainWindow();
    const doc = win.document;
    SyllabusManager.removeMyAnnotationsTabBarButton(win);
    if (!isOptionalFeatureEnabled("annotations")) {
      return;
    }

    const tabsToolbar = doc.getElementById("zotero-tabs-toolbar");
    const tabsMenu = doc.getElementById("zotero-tb-tabs-menu");
    const readingScheduleButton = doc.getElementById(
      "syllabus-reading-schedule-tab-button",
    );
    if (!tabsToolbar) return;

    const tooltip = getString("toolbar-my-annotations-open");
    const button = ztoolkit.UI.createElement(doc, "toolbarbutton", {
      id: "syllabus-my-annotations-tab-button",
      classList: ["zotero-tb-button", "syllabus-tab-bar-button"],
      attributes: {
        crop: "none",
        tooltiptext: tooltip,
        image: chromeSkinUrl("16/universal/attachment-annotations.svg"),
      },
      properties: {
        label: getString("view-tab-my-annotations"),
        tooltiptext: tooltip,
      },
      listeners: [
        {
          type: "command",
          listener: () => {
            SyllabusManager.openMyAnnotationsTabForCurrentLibrary();
          },
        },
        {
          type: "click",
          listener: () => {
            SyllabusManager.openMyAnnotationsTabForCurrentLibrary();
          },
        },
      ],
    });

    if (
      readingScheduleButton &&
      readingScheduleButton.parentNode === tabsToolbar
    ) {
      tabsToolbar.insertBefore(button, readingScheduleButton);
    } else if (tabsMenu && tabsMenu.parentNode === tabsToolbar) {
      tabsToolbar.insertBefore(button, tabsMenu);
    } else {
      tabsToolbar.insertBefore(button, tabsToolbar.firstChild);
    }
    SyllabusManager.updateMyAnnotationsTabBarButton(win);
  }

  static updateMyAnnotationsTabBarButton(win?: _ZoteroTypes.MainWindow): void {
    win = win || Zotero.getMainWindow();
    const button = win?.document.getElementById(
      "syllabus-my-annotations-tab-button",
    );
    if (!button) return;
    let tabOpen = false;
    try {
      const libraryID =
        getSelectedLibraryID() ?? Zotero.Libraries.userLibraryID;
      tabOpen = !!win.Zotero_Tabs?._getTab(
        `syllabus-my-annotations-tab-${libraryID}`,
      )?.tab;
    } catch {
      // Keep false when the tab lookup fails.
    }
    button.setAttribute("data-tab-open", tabOpen ? "true" : "false");
  }

  static setupReadingScheduleTabBarButton(win?: _ZoteroTypes.MainWindow): void {
    win = win || Zotero.getMainWindow();
    const doc = win.document;
    SyllabusManager.removeReadingScheduleTabBarButton(win);
    if (
      !FEATURE_FLAG.READING_SCHEDULE ||
      !isOptionalFeatureEnabled("readingSchedule")
    ) {
      return;
    }

    const tabsToolbar = doc.getElementById("zotero-tabs-toolbar");
    const tabsMenu = doc.getElementById("zotero-tb-tabs-menu");
    if (!tabsToolbar) return;

    const tooltip = getString("toolbar-reading-schedule-open");
    const button = ztoolkit.UI.createElement(doc, "toolbarbutton", {
      id: "syllabus-reading-schedule-tab-button",
      classList: ["zotero-tb-button", "syllabus-tab-bar-button"],
      attributes: {
        crop: "none",
        tooltiptext: tooltip,
        image: "chrome://syllabus/content/icons/calendar.svg",
      },
      properties: {
        label: getString("view-tab-reading-schedule"),
        tooltiptext: tooltip,
      },
      listeners: [
        {
          type: "command",
          listener: () => {
            SyllabusManager.openReadingListTab();
          },
        },
      ],
    });

    if (tabsMenu && tabsMenu.parentNode === tabsToolbar) {
      tabsToolbar.insertBefore(button, tabsMenu);
    } else {
      tabsToolbar.insertBefore(button, tabsToolbar.firstChild);
    }
    SyllabusManager.updateReadingScheduleTabBarButton(win);
  }

  static updateReadingScheduleTabBarButton(
    win?: _ZoteroTypes.MainWindow,
  ): void {
    win = win || Zotero.getMainWindow();
    const button = win?.document.getElementById(
      "syllabus-reading-schedule-tab-button",
    );
    if (!button) return;
    let tabOpen = false;
    try {
      tabOpen = !!win.Zotero_Tabs?._getTab("syllabus-reading-list-tab")?.tab;
    } catch {
      // Keep false when the tab lookup fails.
    }
    button.setAttribute("data-tab-open", tabOpen ? "true" : "false");
  }

  static async applyCollectionViewModeFromToolbar(
    mode: CollectionViewMode,
  ): Promise<void> {
    await SyllabusManager.setCollectionViewMode(mode);
    SyllabusManager.updateViewModeButtons();
    SyllabusManager.updateButtonVisibility();
    await SyllabusManager.setupPage();
  }

  // Function to create/update the view-mode radio control
  static setupToggleButton(
    w: _ZoteroTypes.MainWindow = Zotero.getMainWindow(),
  ) {
    const doc = w.document;

    SyllabusManager.setupReadingScheduleTabBarButton(w);
    SyllabusManager.setupMyAnnotationsTabBarButton(w);
    SyllabusManager.setupCurriculumTabBarButton(w);
    SyllabusManager.setupHomeTabBarButton(w);

    // Find the items toolbar
    const itemsToolbar = getLibraryElement(w, "zotero-items-toolbar");
    if (!itemsToolbar) return;

    // Find the search spinner to insert before it
    const searchSpinner = getLibraryElement(w, "zotero-tb-search-spinner");

    // Remove legacy / duplicate toolbar controls (IDs can be duplicated after hot reload)
    for (const el of Array.from(
      doc.querySelectorAll(
        [
          "#syllabus-view-toggle",
          "#syllabus-view-mode-group",
          "#syllabus-view-mode-cluster",
          "#syllabus-view-spacer",
          "#syllabus-view-spacer-start",
          "#syllabus-view-spacer-end",
          "#syllabus-create-syllabus-button",
          ".syllabus-view-mode-button",
        ].join(", "),
      ),
    ) as Element[]) {
      el.remove();
    }

    const syllabusChrome = isOptionalFeatureEnabled("syllabus")
      ? syllabusViewModeChrome()
      : null;
    const viewModeOptions: {
      mode: CollectionViewMode;
      label: string;
      tooltip: string;
    }[] = [
      {
        mode: "collection",
        label: getString("view-tab-table"),
        tooltip: getString("view-tab-table-tooltip"),
      },
    ];
    if (isOptionalFeatureEnabled("gallery")) {
      viewModeOptions.push({
        mode: "gallery",
        label: getString("view-tab-gallery"),
        tooltip: getString("view-tab-gallery-tooltip"),
      });
    }
    if (isOptionalFeatureEnabled("syllabus")) {
      viewModeOptions.push({
        mode: "syllabus",
        ...(syllabusChrome ?? {
          label: getString("view-tab-syllabus"),
          tooltip: getString("view-tab-syllabus-tooltip"),
        }),
      });
    }

    // Never show a lone Table radio — only build radios when another view exists.
    const showViewRadios = viewModeOptions.some(
      (option) => option.mode !== "collection",
    );
    const radiosToBuild = showViewRadios ? viewModeOptions : [];

    const group = createXULElement(doc, "hbox", "syllabus-view-mode-group");
    group.setAttribute("align", "stretch");

    for (const option of radiosToBuild) {
      const button = ztoolkit.UI.createElement(doc, "toolbarbutton", {
        id: `syllabus-view-mode-${option.mode}`,
        classList: ["syllabus-view-mode-button"],
        attributes: {
          "data-view-mode": option.mode,
          crop: "none",
          tooltiptext: option.tooltip,
        },
        properties: {
          type: "radio",
          group: "syllabus-view-mode",
          label: option.label,
          tooltiptext: option.tooltip,
        },
        listeners: [
          {
            type: "click",
            listener: (e: Event) => {
              e.preventDefault?.();
              void SyllabusManager.applyCollectionViewModeFromToolbar(
                option.mode,
              );
            },
          },
        ],
      });
      group.appendChild(button);
    }

    const createLabel = getString("view-tab-create-syllabus");
    const createTooltip = getString("view-tab-create-syllabus-tooltip");
    const createButton = ztoolkit.UI.createElement(doc, "toolbarbutton", {
      id: "syllabus-create-syllabus-button",
      classList: ["syllabus-create-syllabus-button"],
      attributes: {
        crop: "none",
        tooltiptext: createTooltip,
        image: "chrome://syllabus/content/icons/graduation-cap.svg",
      },
      properties: {
        label: createLabel,
        tooltiptext: createTooltip,
      },
      listeners: [
        {
          type: "click",
          listener: (e: Event) => {
            e.preventDefault?.();
            void SyllabusManager.applyCollectionViewModeFromToolbar("syllabus");
          },
        },
      ],
    });

    const cluster = createXULElement(doc, "hbox", "syllabus-view-mode-cluster");
    cluster.setAttribute("align", "center");
    cluster.setAttribute("flex", "0");
    if (showViewRadios) {
      cluster.appendChild(group);
    }
    cluster.appendChild(createButton);

    const spacerStart = createXULElement(
      doc,
      "spacer",
      "syllabus-view-spacer-start",
    );
    spacerStart.setAttribute("flex", "1");
    const spacerEnd = createXULElement(
      doc,
      "spacer",
      "syllabus-view-spacer-end",
    );
    spacerEnd.setAttribute("flex", "1");

    const insertBefore = (el: Element) => {
      if (searchSpinner && searchSpinner.parentNode) {
        searchSpinner.parentNode.insertBefore(el, searchSpinner);
      } else {
        itemsToolbar.appendChild(el);
      }
    };

    insertBefore(spacerStart);
    insertBefore(cluster);
    insertBefore(spacerEnd);

    SyllabusManager.updateViewModeButtons();
    SyllabusManager.updateButtonVisibility();
  }

  // Highlight the selected view-mode radio button
  static updateViewModeButtons() {
    const w = Zotero.getMainWindow();
    const doc = w.document;
    const mode = SyllabusManager.getCollectionViewMode();
    const buttons = Array.from(
      doc.querySelectorAll(".syllabus-view-mode-button"),
    ) as XULButtonElement[];

    const syllabusChrome = syllabusViewModeChrome();
    for (const button of buttons) {
      const buttonMode = button.getAttribute("data-view-mode");
      const selected = buttonMode === mode;
      button.setAttribute("data-selected", selected ? "true" : "false");
      if (selected) {
        button.setAttribute("checked", "true");
      } else {
        button.removeAttribute("checked");
      }
      if (buttonMode === "syllabus" && syllabusChrome) {
        button.setAttribute("label", syllabusChrome.label);
        button.setAttribute("tooltiptext", syllabusChrome.tooltip);
        button.label = syllabusChrome.label;
      }
    }
  }

  /** @deprecated Use updateViewModeButtons() */
  static updateButtonLabel(_button?: Element) {
    SyllabusManager.updateViewModeButtons();
  }

  /**
   * When the standalone syllabus note is trashed/deleted for the selected
   * collection, leave syllabus view and refresh tab chrome.
   */
  static onSyllabusNoteDetached(collectionRef: string): void {
    try {
      const scope = getSelectedViewScope();
      if (scope.kind !== "collection") {
        return;
      }
      const collection = scope.collection;
      if (`${collection.libraryID}:${collection.key}` !== collectionRef) {
        return;
      }
      if (
        isManagedReadingScheduleCollection(collection.id) ||
        isAutoManagedCollection(collection.id)
      ) {
        return;
      }
      if (SyllabusManager.getCollectionViewMode() === "syllabus") {
        SyllabusManager.writeCollectionViewMode(collection, "collection");
        void SyllabusManager.setupPage().catch((error: unknown) => {
          Zotero.debug(
            `Error leaving syllabus view after note removal: ${String(error)}`,
          );
        });
      }
      if (Zotero.getMainWindow()?.document) {
        SyllabusManager.updateButtonVisibility();
      }
    } catch (error) {
      Zotero.debug(`Error handling syllabus note removal: ${String(error)}`);
    }
  }

  // Function to update button visibility based on current state
  static updateButtonVisibility() {
    const w = Zotero.getMainWindow();
    const doc = w.document;

    SyllabusManager.updateReadingScheduleTabBarButton(w);
    SyllabusManager.updateMyAnnotationsTabBarButton(w);
    SyllabusManager.updateHomeTabBarButton(w);

    const viewModeButtons = Array.from(
      doc.querySelectorAll(".syllabus-view-mode-button"),
    ) as XULButtonElement[];

    const scope = getSelectedViewScope();
    const selectedCollection =
      scope.kind === "collection" ? scope.collection : null;
    const currentTab = getCurrentTab();
    const isCustomTab =
      currentTab?.type === "syllabus" ||
      currentTab?.type === "reading-list" ||
      currentTab?.type === "my-annotations";
    const hideViewModesInLibrary =
      !viewScopeSupportsGallery(scope) && !isCustomTab;
    const readingScheduleContext = selectedCollection
      ? getReadingScheduleCollectionContext(selectedCollection.id)
      : null;
    const hideAll = !!(
      hideViewModesInLibrary ||
      (readingScheduleContext && readingScheduleContext.kind !== "pinned")
    );
    const syllabusEnabled = isOptionalFeatureEnabled("syllabus");
    const syllabusChrome = syllabusEnabled ? syllabusViewModeChrome() : null;
    const showCreate =
      !hideAll &&
      syllabusEnabled &&
      !!selectedCollection &&
      !syllabusChrome &&
      !isManagedPinnedCollection(selectedCollection.id);

    for (const button of viewModeButtons) {
      const buttonMode = button.getAttribute("data-view-mode");
      if (buttonMode === "syllabus") {
        button.hidden = hideAll || !syllabusChrome;
      } else if (buttonMode === "gallery") {
        button.hidden = hideAll || !isOptionalFeatureEnabled("gallery");
      } else {
        button.hidden = hideAll;
      }
    }

    // A single radio (e.g. only Table on a non-syllabus with Gallery off) is
    // useless — hide the group entirely. Create Syllabus can still show.
    const visibleRadios = viewModeButtons.filter((button) => !button.hidden);
    if (visibleRadios.length <= 1) {
      for (const button of viewModeButtons) {
        button.hidden = true;
      }
    }

    const createButton = doc.getElementById(
      "syllabus-create-syllabus-button",
    ) as XULButtonElement | null;
    if (createButton) {
      createButton.hidden = !showCreate;
    }

    const anyRadioVisible = viewModeButtons.some((button) => !button.hidden);
    const radioGroup = doc.getElementById(
      "syllabus-view-mode-group",
    ) as HTMLElement | null;
    if (radioGroup) {
      radioGroup.hidden = !anyRadioVisible;
    }
    const hideChrome = hideAll || (!anyRadioVisible && !showCreate);
    for (const id of [
      "syllabus-view-mode-cluster",
      "syllabus-view-spacer-start",
      "syllabus-view-spacer-end",
    ]) {
      const el = doc.getElementById(id) as HTMLElement | null;
      if (el) {
        el.hidden = hideChrome;
      }
    }
  }

  // Function to render a completely custom syllabus view
  static setupPageGeneration = 0;
  static lastSetupPageKey: string | null = null;

  static async setupPage() {
    ztoolkit.log("SyllabusManager.setupPage");
    const generation = ++this.setupPageGeneration;
    try {
      /**
       * Lead with a hide/show check
       */

      const scope = getSelectedViewScope();
      const selectedCollection =
        scope.kind === "collection" ? scope.collection : null;

      // Confirm item tree
      // Find the items tree container
      const w = Zotero.getMainWindow();
      const doc = w.document;
      const itemsTreeContainer = getLibraryElement(
        w,
        "zotero-items-pane-container",
      );
      if (!itemsTreeContainer) {
        return;
      }
      SyllabusManager.releaseCustomViewFromInactiveLibraryView(
        w,
        itemsTreeContainer,
      );

      // Check if we should show custom view
      // Show if: gallery or syllabus is enabled AND we have a collection
      const viewMode = SyllabusManager.getCollectionViewMode();
      // Standalone note is primary: if it is gone, leave syllabus mode — do not
      // recreate or un-trash the note on navigation.
      if (
        viewMode === "syllabus" &&
        selectedCollection &&
        (isManagedPinnedCollection(selectedCollection.id) ||
          (!isManagedReadingScheduleCollection(selectedCollection.id) &&
            !isAutoManagedCollection(selectedCollection.id) &&
            !collectionHasSyllabusNote(selectedCollection)))
      ) {
        SyllabusManager.writeCollectionViewMode(
          selectedCollection,
          isManagedPinnedCollection(selectedCollection.id) &&
            isOptionalFeatureEnabled("gallery")
            ? "gallery"
            : "collection",
        );
        SyllabusManager.updateViewModeButtons();
      }
      if (generation !== this.setupPageGeneration) {
        return;
      }
      const resolvedViewMode = SyllabusManager.getCollectionViewMode();
      const shouldShowCustomView =
        (resolvedViewMode === "gallery" && viewScopeSupportsGallery(scope)) ||
        (resolvedViewMode === "syllabus" && !!selectedCollection);

      const libraryViewKey = getActiveLibraryViewKey(w);
      const setupKey = shouldShowCustomView
        ? `${resolvedViewMode}:${scope.viewKey}:${selectedCollection?.id ?? ""}:${libraryViewKey}`
        : `hidden:${scope.viewKey}:${libraryViewKey}`;
      const lastKey = SyllabusManager.getLastSetupPageKey();
      if (setupKey === lastKey) {
        // Same target already showing — Preact stores keep the tree live.
        updateManagedCollectionBanner(w, {
          collectionId: selectedCollection?.id ?? null,
          itemsListVisible: !shouldShowCustomView,
        });
        return;
      }

      // Claim the target before mutating DOM so concurrent setupPage calls
      // early-return instead of racing, and aborted generations cannot leave
      // a stale key that skips the next real navigation.
      SyllabusManager.setLastSetupPageKey(setupKey);

      // Find or create custom syllabus view container
      let customView = doc.getElementById(
        "syllabus-custom-view",
      ) as HTMLElement | null;
      const itemsTree = getLibraryElement<HTMLElement>(w, "zotero-items-tree");

      if (!shouldShowCustomView) {
        // Hide custom view and show default tree. Unmount so Gallery/Syllabus
        // document keydown listeners cannot intercept native list navigation.
        unmountComponent(w, "syllabus-custom-view");
        if (customView) {
          customView.style.display = "none";
        }
        if (itemsTree) {
          itemsTree.style.display = "";
        }
      } else {
        /**
         * If we should show custom view, create it
         */

        // Hide the default tree
        if (itemsTree) {
          itemsTree.style.display = "none";
        }

        // Create custom view if it doesn't exist
        if (!customView) {
          customView = doc.createElement("div");
          customView.id = "syllabus-custom-view";
          customView.className = "syllabus-custom-view";
          // Insert before items tree or append to container
          if (itemsTree && itemsTree.parentNode) {
            itemsTree.parentNode.insertBefore(customView, itemsTree);
          } else {
            itemsTreeContainer.appendChild(customView);
          }
        }

        // Show custom view
        customView.style.display = "block";

        // Insert the master template
        if (customView && resolvedViewMode === "gallery") {
          if (scope.kind === "collection") {
            const pinnedGallery = isManagedPinnedCollection(
              scope.collection.id,
            );
            renderGalleryPage(w, customView, {
              viewKey: scope.viewKey,
              collectionId: scope.collection.id,
              header: pinnedGallery
                ? h("p", null, getString("gallery-pinned-header"))
                : undefined,
            });
          } else if (scope.kind === "special") {
            renderGalleryPage(w, customView, {
              viewKey: scope.viewKey,
              treeViewID: scope.treeViewID,
              includeDeleted: scope.type === "trash",
              includeFeedItems: scope.type === "feed" || scope.type === "feeds",
            });
          }
        } else if (customView && selectedCollection) {
          renderSyllabusPage(w, customView, selectedCollection.id);
        }
      }

      if (generation !== this.setupPageGeneration) {
        // Newer setupPage owns the outcome; it already claimed (or will claim)
        // its own lastSetupPageKey.
        return;
      }

      updateManagedCollectionBanner(w, {
        collectionId: selectedCollection?.id ?? null,
        itemsListVisible: !shouldShowCustomView,
      });
    } catch (e) {
      ztoolkit.log("Error in setupPage:", e);
      SyllabusManager.setLastSetupPageKey(null);
      // Restore the items tree if we hid it before a failed custom-view render.
      try {
        const w = Zotero.getMainWindow();
        const doc = w?.document;
        const itemsTree = getLibraryElement<HTMLElement>(
          w,
          "zotero-items-tree",
        );
        const customView = doc?.getElementById(
          "syllabus-custom-view",
        ) as HTMLElement | null;
        if (itemsTree) {
          itemsTree.style.display = "";
        }
        if (customView) {
          customView.style.display = "none";
        }
        if (w) {
          unmountComponent(w, "syllabus-custom-view");
        }
      } catch (restoreErr) {
        ztoolkit.log(
          "Error restoring items tree after setupPage failure:",
          restoreErr,
        );
      }
    }
  }

  /**
   * One custom view per window: when another library tab becomes active,
   * unmount it from the old tab and restore that tab's items tree.
   */
  static releaseCustomViewFromInactiveLibraryView(
    win: _ZoteroTypes.MainWindow,
    activeContainer: Element,
  ): void {
    const customView = win.document.getElementById("syllabus-custom-view");
    if (!customView || activeContainer.contains(customView)) {
      return;
    }
    const staleTree = customView.parentElement?.querySelector(
      ":scope > .zotero-items-tree, :scope > #zotero-items-tree",
    ) as HTMLElement | null;
    if (staleTree) {
      staleTree.style.display = "";
    }
    unmountComponent(win, "syllabus-custom-view");
    customView.remove();
  }

  static registerSyllabusClassInstructionColumn =
    registerSyllabusClassInstructionColumn;
  static registerSyllabusStatusColumn = registerSyllabusStatusColumn;
  static registerReadingTimeColumn = registerReadingTimeColumn;
  static registerPersonalReadingOrderColumn =
    registerPersonalReadingOrderColumn;
  static registerSyllabusInfoColumn = registerSyllabusInfoColumn;
  static registerSyllabusPriorityColumn = registerSyllabusPriorityColumn;

  static reloadItemPane() {
    ztoolkit.log("SyllabusManager.reloadItemPane");
    if (!this.syllabusItemPaneSection) {
      this.registerSyllabusItemPaneSection();
    }
    if (!this.itemCurriculumPaneSection) {
      this.registerItemCurriculumPaneSection();
    }
    if (!this.itemSharePaneSection) {
      this.registerItemSharePaneSection();
    }
  }

  static destroyItemPaneSection() {
    ztoolkit.log("SyllabusManager.destroyItemPaneSection");
    if (this.syllabusItemPaneSection) {
      try {
        Zotero.ItemPaneManager.unregisterSection(this.syllabusItemPaneSection);
      } catch (e) {
        ztoolkit.log("Error unregistering item pane section:", e);
      }
      this.syllabusItemPaneSection = null;
    }
    if (this.itemCurriculumPaneSection) {
      try {
        Zotero.ItemPaneManager.unregisterSection(
          this.itemCurriculumPaneSection,
        );
      } catch (e) {
        ztoolkit.log("Error unregistering item curriculum pane section:", e);
      }
      this.itemCurriculumPaneSection = null;
    }
    if (this.itemSharePaneSection) {
      try {
        Zotero.ItemPaneManager.unregisterSection(this.itemSharePaneSection);
      } catch (e) {
        ztoolkit.log("Error unregistering item share pane section:", e);
      }
      this.itemSharePaneSection = null;
    }
  }

  static registerSyllabusItemPaneSection() {
    ztoolkit.log("SyllabusManager.registerSyllabusItemPaneSection");
    // Always unregister first to avoid duplicate registration errors
    if (this.syllabusItemPaneSection) {
      try {
        Zotero.ItemPaneManager.unregisterSection(this.syllabusItemPaneSection);
      } catch (e) {
        ztoolkit.log("Error unregistering item pane section:", e);
      }
      this.syllabusItemPaneSection = null;
    }

    this.syllabusItemPaneSection = Zotero.ItemPaneManager.registerSection({
      paneID: "syllabus",
      pluginID: addon.data.config.addonID,
      header: {
        l10nID: getLocaleID("item-section-syllabus-head-text"),
        icon: chromeSkinUrl("16/universal/book.svg"),
      },
      sidenav: {
        l10nID: getLocaleID("item-section-syllabus-sidenav-tooltip"),
        icon: chromeSkinUrl("16/universal/book.svg"),
      },
      onRender: ({ body, editable }) => {
        const win = Zotero.getMainWindow();
        body.textContent = "";
        renderComponent(
          win,
          body,
          h(ItemPane, { editable }),
          "syllabus-item-pane",
        );
      },
    });
  }

  static registerItemCurriculumPaneSection() {
    ztoolkit.log("SyllabusManager.registerItemCurriculumPaneSection");
    if (this.itemCurriculumPaneSection) {
      try {
        Zotero.ItemPaneManager.unregisterSection(
          this.itemCurriculumPaneSection,
        );
      } catch (e) {
        ztoolkit.log("Error unregistering item curriculum pane section:", e);
      }
      this.itemCurriculumPaneSection = null;
    }

    const curriculumIcon = `chrome://${addon.data.config.addonRef}/content/icons/curriculum.svg`;

    this.itemCurriculumPaneSection = Zotero.ItemPaneManager.registerSection({
      paneID: "syllabus-item-curriculum",
      pluginID: addon.data.config.addonID,
      header: {
        l10nID: getLocaleID("item-section-curriculum-head-text"),
        icon: curriculumIcon,
      },
      sidenav: {
        l10nID: getLocaleID("item-section-curriculum-sidenav-tooltip"),
        icon: curriculumIcon,
      },
      onItemChange: ({ item, setEnabled }) => {
        try {
          if (!isOptionalFeatureEnabled("curriculum")) {
            setEnabled(false);
            return;
          }
          if (!item || item.deleted || item.isFeedItem || item.isNote?.()) {
            setEnabled(false);
            return;
          }
          setEnabled(Boolean(item.isRegularItem?.()));
        } catch {
          setEnabled(false);
        }
      },
      onRender: ({ body }) => {
        const win = Zotero.getMainWindow();
        body.textContent = "";
        renderComponent(
          win,
          body,
          h(ItemCurriculumPane, {}),
          "syllabus-item-curriculum-pane",
        );
      },
    });
  }

  static registerItemSharePaneSection() {
    ztoolkit.log("SyllabusManager.registerItemSharePaneSection");
    if (this.itemSharePaneSection) {
      try {
        Zotero.ItemPaneManager.unregisterSection(this.itemSharePaneSection);
      } catch (e) {
        ztoolkit.log("Error unregistering item share pane section:", e);
      }
      this.itemSharePaneSection = null;
    }

    this.itemSharePaneSection = Zotero.ItemPaneManager.registerSection({
      paneID: "syllabus-item-share",
      pluginID: addon.data.config.addonID,
      header: {
        l10nID: getLocaleID("item-section-share-head-text"),
        icon: chromeSkinUrl("16/universal/link.svg"),
      },
      sidenav: {
        l10nID: getLocaleID("item-section-share-sidenav-tooltip"),
        icon: chromeSkinUrl("16/universal/link.svg"),
      },
      onItemChange: ({ item, setEnabled }) => {
        try {
          if (!item || item.deleted || item.isFeedItem || item.isNote?.()) {
            setEnabled(false);
            return;
          }
          setEnabled(Boolean(item.isRegularItem?.() || item.isAttachment?.()));
        } catch {
          setEnabled(false);
        }
      },
      onRender: ({ body, editable }) => {
        const win = Zotero.getMainWindow();
        body.textContent = "";
        renderComponent(
          win,
          body,
          h(ItemSharePane, { editable }),
          "syllabus-item-share-pane",
        );
      },
    });
  }

  /**
   * Apply a change to the first assignment or create one if none exists
   */
  static async applyToFirstAssignment(
    item: Zotero.Item,
    collectionId: number | GetByLibraryAndKeyArgs,
    update: Partial<ItemSyllabusAssignment>,
  ): Promise<void> {
    const assignment = this.getFirstAssignment(item, collectionId);
    if (assignment?.id) {
      await this.updateClassAssignment(
        item,
        collectionId,
        assignment.id,
        update,
        "context-menu",
      );
    } else {
      await this.addClassAssignment(
        item,
        collectionId,
        undefined,
        update,
        "context-menu",
      );
    }
  }

  /** Assignment ids for an item in a collection (for sibling checkbox logic). */
  static assignmentIdsForItem(
    item: Zotero.Item,
    collectionId: number | GetByLibraryAndKeyArgs,
  ): string[] {
    return this.getItemSyllabusDataForCollection(item, collectionId)
      .map((entry) => entry.id)
      .filter((id): id is string => Boolean(id));
  }

  /**
   * Toggle or set reading done status on the Personal Reading Order note.
   * With `assignmentId` (Syllabus page): per-assignment. Without (Gallery):
   * item-level (covers all assignments for that item key).
   * Optimistic PRO cache patch (UI paints immediately), then note persist.
   */
  static async setReadingStatus(
    item: Zotero.Item,
    collectionId: number | GetByLibraryAndKeyArgs,
    assignmentId: string | undefined,
    status: "done" | null,
    source: "page" | "item-pane" | "context-menu",
  ): Promise<void> {
    const collection =
      typeof collectionId === "number"
        ? getCachedCollectionById(collectionId) ||
          Zotero.Collections.get(collectionId) ||
          null
        : Zotero.Collections.getByLibraryAndKey(
            collectionId[0],
            collectionId[1],
          ) || null;
    if (!collection) {
      ztoolkit.log("setReadingStatus: collection not found", collectionId);
      return;
    }
    const siblings = this.assignmentIdsForItem(item, collectionId);
    if (assignmentId) {
      await setAssignmentReadingDone(
        collection,
        item.key,
        assignmentId,
        status === "done",
        siblings,
      );
    } else {
      await setItemReadingDone(
        collection,
        item.key,
        status === "done",
        siblings,
      );
    }
    this.onItemUpdate(item, source);
  }

  /** Item-level done (Gallery). */
  static isItemReadingDone(
    collectionId: number | GetByLibraryAndKeyArgs,
    itemKey: string,
  ): boolean {
    const collection =
      typeof collectionId === "number"
        ? getCachedCollectionById(collectionId) ||
          Zotero.Collections.get(collectionId) ||
          null
        : Zotero.Collections.getByLibraryAndKey(
            collectionId[0],
            collectionId[1],
          ) || null;
    if (!collection) {
      return false;
    }
    return isItemReadingDone(collection, itemKey);
  }

  /** Assignment-level done (Syllabus), including item-level covering all. */
  static isAssignmentReadingDone(
    collectionId: number | GetByLibraryAndKeyArgs,
    itemKey: string,
    assignmentId: string | undefined,
  ): boolean {
    const collection =
      typeof collectionId === "number"
        ? getCachedCollectionById(collectionId) ||
          Zotero.Collections.get(collectionId) ||
          null
        : Zotero.Collections.getByLibraryAndKey(
            collectionId[0],
            collectionId[1],
          ) || null;
    if (!collection) {
      return false;
    }
    return isAssignmentReadingDone(collection, itemKey, assignmentId);
  }

  static setupContextMenuSetPriority() {
    ztoolkit.Menu.unregister("syllabus-set-priority-menu");
    const createPriorityHandler = (priority: string) => async () => {
      const zoteroPane = ztoolkit.getGlobal("ZoteroPane");
      const selectedCollection = getSelectedCollection();
      if (!selectedCollection) return;
      const items = zoteroPane.getSelectedItems();
      for (const item of items) {
        if (item.isRegularItem()) {
          await this.applyToFirstAssignment(item, selectedCollection.id, {
            priority: priority || undefined,
          });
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
        ? this.getPrioritiesForCollection(selectedCollection.id)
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

    ztoolkit.Menu.register("item", {
      tag: "menu",
      id: "syllabus-set-priority-menu",
      label: getString("menu-set-priority"),
      icon: chromeSkinUrl("16/universal/book.svg"),
      isHidden: () => !this.selectionHasRegularItem(),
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
  static setupContextMenuSetClassNumber() {
    // Unregister and re-register to update children
    ztoolkit.Menu.unregister("syllabus-reassign-class-number-menu");
    ztoolkit.Menu.register("item", {
      tag: "menu",
      id: "syllabus-reassign-class-number-menu",
      icon: chromeSkinUrl("16/universal/book.svg"),
      label: getString("menu-assign-to-class"),
      children: SyllabusManager.buildClassNumberChildren(),
    });
  }

  static addToClassRowMenuLabel(row: AddToClassRow): string {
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
    const classTitle = this.getClassTitle(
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

  static menuChildrenForAddToClassGroup(
    group: AddToClassGroup,
  ): MenuitemOptions[] {
    const classRows = group.rows.filter((row) => row.kind === "class");
    const extraRows = group.rows.filter((row) => row.kind !== "class");
    const children: MenuitemOptions[] = classRows.map((row) => ({
      tag: "menuitem" as const,
      label: this.addToClassRowMenuLabel(row),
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
        label: this.addToClassRowMenuLabel(row),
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

  static buildClassNumberChildren() {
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
      children.push(...this.menuChildrenForAddToClassGroup(current));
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
          children: this.menuChildrenForAddToClassGroup(group),
        });
      }
    }

    children.push({ tag: "menuseparator" as const });
    children.push(searchItem);
    return children;
  }

  static setupContextMenuSetStatus() {
    ztoolkit.Menu.unregister("syllabus-set-status-menu");
    const createStatusHandler = (status: "done" | null) => async () => {
      const zoteroPane = ztoolkit.getGlobal("ZoteroPane");
      const selectedCollection = getSelectedCollection();
      if (!selectedCollection) return;
      const items = zoteroPane.getSelectedItems();
      for (const item of items) {
        if (item.isRegularItem()) {
          // Context menu: item-level (same as Gallery) so all assignments match.
          await this.setReadingStatus(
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

    ztoolkit.Menu.register("item", {
      tag: "menu",
      id: "syllabus-set-status-menu",
      label: getString("menu-set-reading-status"),
      icon: chromeSkinUrl("16/universal/tick.svg"),
      isHidden: () => !this.selectionHasRegularItem(),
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
  static selectionHasRegularItem(): boolean {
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

  static setupContextMenuPersonalReadingOrder() {
    ztoolkit.Menu.unregister("syllabus-personal-reading-order-menu");
    // Personal reading order UI is part of Gallery.
    if (!isOptionalFeatureEnabled("gallery")) {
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

    ztoolkit.Menu.register("item", {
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

  static setupContextMenuPinned() {
    ztoolkit.Menu.unregister("syllabus-pin-item-menu");
    ztoolkit.Menu.unregister("syllabus-pin-collection-menu");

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

    ztoolkit.Menu.register("item", {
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

    ztoolkit.Menu.register("collection", {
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

  static setupContextMenuOpenAnnotationFeed() {
    ztoolkit.Menu.unregister("syllabus-item-open-annotation-feed-menu");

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

    ztoolkit.Menu.register("item", {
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
        this.openMyAnnotationsTab(item.libraryID, item.id);
      },
    });
  }

  static setupContextMenuShareItem() {
    ztoolkit.Menu.unregister("syllabus-item-share-via-url-menu");
    ztoolkit.Menu.unregister("syllabus-item-unpublish-menu");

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

    ztoolkit.Menu.register("item", {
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

    ztoolkit.Menu.register("item", {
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

  static setupContextMenuShareCollection() {
    ztoolkit.Menu.unregister("syllabus-collection-share-via-url-menu");

    ztoolkit.Menu.register("collection", {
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

  static setupContextMenuGalleryNote() {
    ztoolkit.Menu.unregister("syllabus-gallery-note-edit-menu");
    ztoolkit.Menu.unregister("syllabus-gallery-note-remove-menu");
    // Personal notes are part of Gallery.
    if (!isOptionalFeatureEnabled("gallery")) {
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

    ztoolkit.Menu.register("item", {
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

    ztoolkit.Menu.register("item", {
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

  static setupContextMenuAddCollectionShelf() {
    ztoolkit.Menu.unregister("syllabus-add-collection-shelf-menu");

    // Same chrome://zotero pattern as pin — data/extension URLs don't show on Mac menuitems.
    const homeIcon = chromeSkinUrl("16/universal/library.svg");

    ztoolkit.Menu.register("collection", {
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

  static setupContextMenuAddToCurriculum() {
    ztoolkit.Menu.unregister("syllabus-add-to-curriculum-menu");
    ztoolkit.Menu.unregister("syllabus-add-items-to-curriculum-menu");

    ztoolkit.Menu.register("collection", {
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
              const toAdd = selectedKeys.filter(
                (key) => !existingKeys.has(key),
              );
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

    ztoolkit.Menu.register("item", {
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
          const items =
            ztoolkit.getGlobal("ZoteroPane").getSelectedItems() || [];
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
              const toAdd = selectedKeys.filter(
                (key) => !existingKeys.has(key),
              );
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

  static setCollectionTitle(
    collectionId: number,
    title: string,
    source: "page" | "background",
  ) {
    const collection = getCachedCollectionById(collectionId);
    if (collection) {
      try {
        // Feeds may be read-only, so wrap in try-catch
        collection.name = title;
        collection.saveTx();
      } catch (e) {
        // If collection is read-only (e.g., a feed), log but don't throw
        ztoolkit.log("Could not set collection title (may be read-only):", e);
      }
    }
    if (collection) {
      this.onCollectionUpdated(collection, source, "setCollectionTitle");
    }
  }

  /**
   * Get syllabus assignments for an item across every collection it belongs to.
   * Built from collection notes (not item Extra).
   */
  static getItemSyllabusData(item: Zotero.Item): ItemSyllabusData | undefined {
    const data: ItemSyllabusData = {};
    let hasAny = false;
    for (const collectionId of item.getCollections()) {
      const collection = getCachedCollectionById(collectionId);
      if (!collection) {
        continue;
      }
      const collectionKeyStr = this.getCollectionReferenceString(
        collection.libraryID,
        collection.key,
      );
      const assignments = getHydratedItemAssignments(
        getCollectionDocument(collection),
        item.key,
        item,
      );
      if (assignments.length > 0) {
        data[collectionKeyStr] = assignments;
        hasAny = true;
      }
    }
    return hasAny ? data : undefined;
  }

  static getItemSyllabusDataForCollection(
    item: Zotero.Item,
    collectionId: number | GetByLibraryAndKeyArgs,
  ): ItemSyllabusAssignment[] {
    return getHydratedItemAssignments(
      getCollectionDocument(collectionId),
      item.key,
      item,
    );
  }

  /**
   * Write one item's assignments into the collection syllabus note.
   * `data` is still keyed by collection reference for call-site compatibility.
   */
  static async setItemData(
    item: Zotero.Item,
    data: ItemSyllabusData,
    source: "page" | "item-pane" | "context-menu" | "background",
  ): Promise<void> {
    const inputResult = ItemSyllabusDataEntity.safeParse(data);
    if (inputResult.type !== "ok") {
      ztoolkit.log(
        "[Zotero Syllabus] Error validating syllabus data input before saving:",
        inputResult.error,
        "Input data:",
        data,
      );
      return;
    }
    const validatedData = inputResult.value;

    for (const [collectionKeyStr, assignments] of Object.entries(
      validatedData,
    )) {
      const parts = collectionKeyStr.split(":");
      if (parts.length < 2) {
        continue;
      }
      const libraryID = parseInt(parts[0], 10);
      const collectionKey = parts.slice(1).join(":");
      if (isNaN(libraryID) || !collectionKey) {
        continue;
      }
      await setItemAssignmentsInDocument(
        [libraryID, collectionKey],
        item.key,
        assignments,
      );
    }
    this.onItemUpdate(item, source);
  }

  static async setItemAssignments(
    item: Zotero.Item,
    collectionId: number | GetByLibraryAndKeyArgs,
    assignments: ItemSyllabusAssignment[],
    source: "page" | "item-pane" | "context-menu" | "background",
  ): Promise<void> {
    const collection = this.getCollectionFromIdentifier(collectionId);
    if (collection && !itemBelongsInCollection(item, collection)) {
      try {
        ztoolkit.log(
          "Skipping syllabus assignment; item and collection are in different libraries",
          item.id,
          collection.id,
        );
      } catch {
        // Tests (and early boot) may not have ztoolkit.
      }
      return;
    }
    // Paint assignment moves immediately; note serialize/save can take ~1s.
    applyItemAssignmentsOptimistic(collectionId, item.key, assignments);
    await setItemAssignmentsInDocument(collectionId, item.key, assignments);
    this.onItemUpdate(item, source);
  }

  /**
   * Display numbers for classes on the collection document (1..n in list
   * order). Empty placeholder classes are included; deleting a class removes
   * that slot and later numbers compact.
   */
  static getFullClassNumberRange(
    collectionId: number | GetByLibraryAndKeyArgs,
  ): number[] {
    return orderedClassIds(getCollectionDocument(collectionId)).map(
      (_, index) => index + 1,
    );
  }

  /**
   * Set syllabus class number for a specific collection
   * If the item already has an entry for this classNumber, updates it
   * Otherwise, creates a new entry or updates the first entry if no classNumber specified
   */
  static async setSyllabusClassNumber(
    item: Zotero.Item,
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number | undefined,
    source: "page" | "item-pane" | "context-menu",
  ) {
    const assignments = this.getItemSyllabusDataForCollection(
      item,
      collectionId,
    );

    if (classNumber) {
      const assignment = assignments.find((e) => e.classNumber === classNumber);
      if (!assignment) {
        await this.addClassAssignment(
          item,
          collectionId,
          classNumber,
          {},
          source,
        );
      } else {
        await this.updateClassAssignment(
          item,
          collectionId,
          assignment.id,
          { classNumber },
          source,
        );
      }
    } else if (assignments.length > 0) {
      await this.updateClassAssignment(
        item,
        collectionId,
        assignments[0].id,
        { classNumber: undefined, classId: undefined },
        source,
      );
    }
  }

  /**
   * Get all class assignments for an item in a collection
   */
  static getAllClassAssignments(
    item: Zotero.Item,
    collectionId: number | GetByLibraryAndKeyArgs,
  ): ItemSyllabusAssignment[] {
    return this.getItemSyllabusDataForCollection(item, collectionId);
  }

  /**
   * Get the first assignment for an item in a collection (sorted by compareAssignments).
   * This is used to drive column rendering and sorting consistently.
   */
  static getFirstAssignment(
    item: Zotero.Item,
    collectionId: number | GetByLibraryAndKeyArgs,
  ): ItemSyllabusAssignment | undefined {
    const assignments = this.getAllClassAssignments(item, collectionId);
    if (!Array.isArray(assignments) || assignments.length === 0) {
      return undefined;
    }
    // Sort and return the first one
    const sorted = [...assignments].sort(this.compareAssignments);
    return sorted[0];
  }

  /**
   * Compare two assignments for sorting.
   * Sort order: class number (undefined last), then priority, then by assignment ID for stability.
   * Returns: negative if a < b, positive if a > b, 0 if equal
   */
  static compareAssignments(
    a: ItemSyllabusAssignment,
    b: ItemSyllabusAssignment,
  ): number {
    return SyllabusManager.getAssignmentSortKey(a).localeCompare(
      SyllabusManager.getAssignmentSortKey(b),
    );
  }

  /**
   * Generate a sort key for an assignment (for column renderer compatibility).
   * Here's the rule:
   * 1. No-class, priority'd items go first; by priority order.
   * 2. Then class assignments; by priority order
   * 3. Then everything else (no-class, no-priority)
   *
   * Within each group, sort by class number, then priority, then assignmentID.
   * If manual order exists for the class, it takes precedence.
   *
   * @param assignment The assignment to generate a sort key for
   * @param item Optional item (needed to check manual order)
   * @param collectionId Optional collection ID (needed to check manual order)
   */
  static getAssignmentSortKey(
    assignment: ItemSyllabusAssignment,
    item?: Zotero.Item,
    collectionId?: number | GetByLibraryAndKeyArgs,
  ): string {
    const hasPriority = !!assignment.priority;
    const classNumber = resolveAssignmentClassNumber(assignment, collectionId);
    const hasClassNumber = classNumber !== undefined;

    // Check for manual order if item and collectionId are provided.
    // Unnumbered (no-class + priority) items use classNumber null.
    let manualOrderPosition: string | null = null;
    let hasManualOrder = false;
    if (item && collectionId !== undefined && assignment.id) {
      const orderClassNumber = hasClassNumber ? (classNumber ?? null) : null;
      const appliesToUnnumbered = !hasClassNumber && hasPriority;
      if (hasClassNumber || appliesToUnnumbered) {
        const manualOrder = this.getClassItemOrder(
          collectionId,
          orderClassNumber,
        );
        if (manualOrder.length > 0) {
          hasManualOrder = true;
          const position = manualOrder.indexOf(assignment.id);
          if (position !== -1) {
            // Use position in manual order (padded to ensure proper sorting)
            // Lower numbers come first, so we pad with zeros
            manualOrderPosition = String(position).padStart(6, "0");
          }
        }
      }
    }

    // Determine group: 1=no-class+priority, 2=class, 3=no-class+no-priority
    let group: string;
    if (!hasClassNumber && hasPriority) {
      group = "AAAA"; // Group 1: No-class, priority'd
    } else if (hasClassNumber) {
      group = "BBBB"; // Group 2: Class assignments
    } else {
      group = "CCCC"; // Group 3: No-class, unprioritized
    }

    // Build sort key parts
    const sortKeyParts = [group];

    // Class number comes first (after group)
    sortKeyParts.push(
      hasClassNumber ? String(classNumber).padStart(4, "0") : "9999",
    );

    // Only include manual order position if manual order exists for this class
    // Items in manual order get their position, items not in manual order get "999999" to sort after
    // This comes after class number so items in the same class sort by manual order
    if (hasManualOrder) {
      sortKeyParts.push(
        manualOrderPosition !== null ? manualOrderPosition : "999999",
      );
    }

    // Then priority order, etc.
    // Use collection-specific priorities if collectionId is provided, otherwise use default
    const priorityOrder: number =
      collectionId !== undefined
        ? this.getPriorityOrderForCollection(collectionId, assignment.priority)
        : 9999;
    sortKeyParts.push(
      String(priorityOrder).padStart(4, "0"),
      // For priority value: use the priority string, or "zzzz" for unprioritized
      // This ensures OPTIONAL ("optional") sorts before unprioritized ("zzzz")
      assignment.priority || "zzzz",
      assignment.classInstruction?.slice(0, 4).replace(/[^a-zA-Z0-9]/g, "_") ||
        "",
      assignment.id || "",
    );

    return sortKeyParts.join("___");
  }

  /**
   * Sort items within a class, respecting manual order if it exists.
   * Manual order takes full precedence over priority-based sorting.
   *
   * @param items Array of items with their assignments for a specific class
   * @param collectionId The collection ID
   * @param classNumber The class number (or null for unassigned)
   * @returns Sorted array of items with assignments
   */
  static sortClassItems<
    T extends { item: Zotero.Item; assignment: ItemSyllabusAssignment },
  >(
    items: T[],
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number | null,
  ): T[] {
    // Get manual ordering from preferences
    const manualOrder = this.getClassItemOrder(collectionId, classNumber);

    if (manualOrder.length > 0) {
      // Apply manual ordering - takes full precedence over priority
      // Manual order now uses assignment IDs to allow independent sorting of multiple assignments
      const assignmentMap = new Map(
        items.map((entry) => [entry.assignment.id, entry]),
      );

      const orderedItems: T[] = [];
      const unorderedItems: T[] = [];

      // Add assignments in manual order (by assignment ID)
      for (const assignmentId of manualOrder) {
        if (assignmentMap.has(assignmentId)) {
          orderedItems.push(assignmentMap.get(assignmentId)!);
          assignmentMap.delete(assignmentId);
        }
        // Note: If assignmentId doesn't exist (e.g., assignment was deleted),
        // it's simply skipped - no need to handle it
      }

      // Add remaining assignments that weren't in manual order
      assignmentMap.forEach((entry) => unorderedItems.push(entry));

      // Sort unordered items by title only (manual order takes precedence, so no priority sorting)
      unorderedItems.sort((a, b) => {
        return compareLocale(getItemTitle(a.item), getItemTitle(b.item));
      });

      return [...orderedItems, ...unorderedItems];
    } else {
      // Natural order: by class number, then priority (using collection-specific order), then title
      return [...items].sort((a, b) => {
        // First compare by class number
        const classNumA =
          resolveAssignmentClassNumber(a.assignment, collectionId) ?? 9999;
        const classNumB =
          resolveAssignmentClassNumber(b.assignment, collectionId) ?? 9999;
        if (classNumA !== classNumB) {
          return classNumA - classNumB;
        }

        // Then by priority order (using collection-specific priorities)
        const priorityOrderA = this.getPriorityOrderForCollection(
          collectionId,
          a.assignment.priority,
        );
        const priorityOrderB = this.getPriorityOrderForCollection(
          collectionId,
          b.assignment.priority,
        );
        if (priorityOrderA !== priorityOrderB) {
          return priorityOrderA - priorityOrderB;
        }

        // Then by title
        return compareLocale(getItemTitle(a.item), getItemTitle(b.item));
      });
    }
  }

  /**
   * Add a new class assignment for an item
   */
  static async addClassAssignment(
    item: Zotero.Item,
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number | null | undefined,
    metadata: Partial<ItemSyllabusAssignment>,
    source: "page" | "item-pane" | "context-menu",
  ): Promise<string | undefined> {
    const assignments = [
      ...this.getItemSyllabusDataForCollection(item, collectionId),
    ];

    const newEntry = ItemSyllabusAssignmentEntity.latestSchema.safeParse({
      ...(typeof classNumber === "number" ? { classNumber } : {}),
      ...metadata,
    });
    if (!newEntry.success) {
      try {
        ztoolkit.log("Error adding new assignment:", newEntry.error);
      } catch {
        // Tests (and early boot) may not have ztoolkit.
      }
      return undefined;
    }
    assignments.push(newEntry.data);
    await this.setItemAssignments(item, collectionId, assignments, source);
    return newEntry.data.id;
  }

  /**
   * Remove a specific class assignment from an item by classNumber
   * Note: For more precise removal, use removeAssignmentById
   */
  static async removeClassAssignment(
    item: Zotero.Item,
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number,
    source: "page" | "item-pane" | "context-menu",
  ): Promise<void> {
    const classId = this.getClassIdByNumber(collectionId, classNumber);
    const assignments = this.getItemSyllabusDataForCollection(
      item,
      collectionId,
    ).filter((entry) => {
      if (classId && entry.classId === classId) {
        return false;
      }
      return entry.classNumber !== classNumber;
    });
    await this.setItemAssignments(item, collectionId, assignments, source);
  }

  /**
   * Remove a specific assignment from an item by its ID
   */
  static async removeAssignmentById(
    item: Zotero.Item,
    collectionId: number | GetByLibraryAndKeyArgs,
    assignmentId: string,
    source: "page" | "item-pane" | "context-menu",
  ): Promise<void> {
    const assignments = this.getItemSyllabusDataForCollection(
      item,
      collectionId,
    ).filter((entry) => entry.id !== assignmentId);
    await this.setItemAssignments(item, collectionId, assignments, source);
  }

  /**
   * Remove all assignments for an item in a collection
   */
  static async removeAllAssignments(
    item: Zotero.Item,
    collectionId: number | GetByLibraryAndKeyArgs,
    source: "page" | "item-pane" | "context-menu",
  ): Promise<void> {
    await this.setItemAssignments(item, collectionId, [], source);
  }

  /**
   * Update an existing class assignment by its ID
   * Uses the assignment ID to find the exact assignment to update
   */
  static async updateClassAssignment(
    item: Zotero.Item,
    collectionId: number | GetByLibraryAndKeyArgs,
    assignmentId: string,
    metadata: Partial<ItemSyllabusAssignment>,
    source: "page" | "item-pane" | "context-menu",
  ): Promise<void> {
    const assignments = [
      ...this.getItemSyllabusDataForCollection(item, collectionId),
    ];
    const entryIndex = assignments.findIndex(
      (entry) => entry.id === assignmentId,
    );

    if (entryIndex >= 0) {
      const clearingClass =
        Object.prototype.hasOwnProperty.call(metadata, "classNumber") &&
        metadata.classNumber === undefined;
      // Item already has other assignments: drop this row instead of leaving a
      // classless stub that resurfaces under Further reading (#46).
      if (clearingClass && assignments.length > 1) {
        await this.removeAssignmentById(
          item,
          collectionId,
          assignmentId,
          source,
        );
        return;
      }
      const next = { ...assignments[entryIndex], ...metadata };
      if (clearingClass) {
        next.classId = undefined;
        next.classNumber = undefined;
      }
      if (
        Object.prototype.hasOwnProperty.call(metadata, "sectionId") &&
        !metadata.sectionId
      ) {
        delete next.sectionId;
      }
      assignments[entryIndex] = next;
    } else {
      ztoolkit.log("Warning: Assignment not found by ID:", assignmentId);
    }

    await this.setItemAssignments(item, collectionId, assignments, source);
  }

  /**
   * Get manual ordering of items for a specific class.
   * Pass `null` for the unnumbered (Course Information) section.
   * Returns assignment IDs in display order, or [] if no manual order.
   */
  static getClassItemOrder(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number | null,
  ): string[] {
    if (classNumber === null) {
      return getCollectionDocument(collectionId).unnumberedOrder || [];
    }
    const metadata = this.getSyllabusMetadata(collectionId);
    if (!metadata.classes) {
      return [];
    }
    return metadata.classes[String(classNumber)]?.itemOrder || [];
  }

  /**
   * Set manual ordering of items for a specific class.
   * Pass `null` for the unnumbered (Course Information) section.
   * Pass [] to clear and fall back to natural (priority/title) order.
   */
  static async setClassItemOrder(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number | null,
    itemIds: string[],
    source: "page" | "item-pane" = "page",
  ): Promise<void> {
    // Paint the new order immediately; note serialize/save can take ~1s.
    applyClassItemOrderOptimistic(collectionId, classNumber, itemIds);
    if (classNumber === null) {
      await mutateCollectionDocument(
        collectionId,
        (document) => ({
          ...document,
          unnumberedOrder: itemIds.length > 0 ? itemIds : undefined,
        }),
        { createNote: source === "page" ? "prompt" : "always" },
      );
      if (source !== "page") {
        this.setupPage();
      }
      this.onClassListUpdate();
      return;
    }
    await this.setClassMetadata(
      collectionId,
      classNumber,
      { itemOrder: itemIds },
      source,
    );
  }

  /**
   * Manual order of further-reading items (Zotero item.keys), or [].
   */
  static getFurtherReadingOrder(
    collectionId: number | GetByLibraryAndKeyArgs,
  ): string[] {
    return getCollectionDocument(collectionId).furtherReadingOrder || [];
  }

  /**
   * Set manual order of further-reading items by item.key.
   * Pass [] to clear and fall back to the local sort preference.
   */
  static async setFurtherReadingOrder(
    collectionId: number | GetByLibraryAndKeyArgs,
    itemKeys: string[],
    source: "page" | "item-pane" = "page",
  ): Promise<void> {
    applyFurtherReadingOrderOptimistic(collectionId, itemKeys);
    await mutateCollectionDocument(
      collectionId,
      (document) => ({
        ...document,
        furtherReadingOrder: itemKeys.length > 0 ? itemKeys : undefined,
      }),
      { createNote: source === "page" ? "prompt" : "always" },
    );
    if (source !== "page") {
      this.setupPage();
    }
    this.onClassListUpdate();
  }

  static getSettingsCollectionDictionaryData(): SettingsCollectionDictionaryData {
    return getSyllabusCollectionDictionary();
  }

  /**
   * Get collection metadata from the collection syllabus note
   */
  static getSyllabusMetadata(
    collectionId: number | GetByLibraryAndKeyArgs,
  ): SettingsSyllabusMetadata {
    return metadataFromDocument(getCollectionDocument(collectionId));
  }

  /**
   * Set collection metadata in the collection syllabus note.
   * Assignment data on the note is preserved.
   * Prefer {@link patchCollectionMetadata} for single-field updates.
   */
  static async setCollectionMetadata(
    collectionId: number | GetByLibraryAndKeyArgs,
    metadata: SettingsSyllabusMetadata,
    source: "page" | "item-pane" | "background",
  ): Promise<void> {
    const parsed = SettingsSyllabusMetadataSchema.safeParse(metadata);
    if (!parsed.success) {
      ztoolkit.log("Error validating collection metadata:", parsed.error);
      return;
    }
    await setCollectionDocumentMetadata(collectionId, parsed.data, {
      createNote: source === "background" ? "always" : "prompt",
    });
    if (source !== "page") {
      this.setupPage();
    }
    this.onClassListUpdate();
  }

  /**
   * Apply a partial metadata patch against the live document (queued write).
   * Only provided fields are updated — safe for concurrent single-field edits.
   */
  static async patchCollectionMetadata(
    collectionId: number | GetByLibraryAndKeyArgs,
    patch: Partial<SettingsSyllabusMetadata>,
    source: "page" | "item-pane" | "background",
  ): Promise<void> {
    await patchCollectionDocumentMetadata(collectionId, patch, {
      createNote: source === "background" ? "always" : "prompt",
    });
    if (source !== "page") {
      this.setupPage();
    }
    this.onClassListUpdate();
  }

  /**
   * Get collection description for a specific collection
   */
  static getCollectionDescription(
    collectionId: number | GetByLibraryAndKeyArgs,
  ): string {
    const metadata = SyllabusManager.getSyllabusMetadata(collectionId);
    return metadata.description || "";
  }

  /**
   * Set collection description for a specific collection
   */
  static async setCollectionDescription(
    collectionId: number | GetByLibraryAndKeyArgs,
    description: string,
    source: "page" | "background",
  ): Promise<void> {
    await SyllabusManager.patchCollectionMetadata(
      collectionId,
      { description: description.trim() },
      source,
    );
  }

  /**
   * Get collection institution for a specific collection
   */
  static getInstitution(collectionId: number | GetByLibraryAndKeyArgs): string {
    const metadata = SyllabusManager.getSyllabusMetadata(collectionId);
    return metadata.institution || "";
  }

  /**
   * Set collection institution for a specific collection
   */
  static async setInstitution(
    collectionId: number | GetByLibraryAndKeyArgs,
    institution: string,
    source: "page" | "background",
  ): Promise<void> {
    await SyllabusManager.patchCollectionMetadata(
      collectionId,
      { institution: institution.trim() },
      source,
    );
  }

  /**
   * Get collection course code for a specific collection
   */
  static getCourseCode(collectionId: number | GetByLibraryAndKeyArgs): string {
    const metadata = SyllabusManager.getSyllabusMetadata(collectionId);
    return metadata.courseCode || "";
  }

  /**
   * Set collection course code for a specific collection
   */
  static async setCourseCode(
    collectionId: number | GetByLibraryAndKeyArgs,
    courseCode: string,
    source: "page" | "background",
  ): Promise<void> {
    await SyllabusManager.patchCollectionMetadata(
      collectionId,
      { courseCode: courseCode.trim() },
      source,
    );
  }

  /**
   * Set collection nomenclature for a specific collection
   */
  static async setNomenclature(
    collectionId: number | GetByLibraryAndKeyArgs,
    nomenclature: string,
    source: "page",
  ): Promise<void> {
    await SyllabusManager.patchCollectionMetadata(
      collectionId,
      { nomenclature: nomenclature.trim().toLowerCase() },
      source,
    );
  }

  /**
   * Get collection links for a specific collection
   */
  static getCollectionLinks(
    collectionId: number | GetByLibraryAndKeyArgs,
  ): string[] {
    const metadata = SyllabusManager.getSyllabusMetadata(collectionId);
    return metadata.links || [];
  }

  /**
   * Set collection links for a specific collection
   */
  static async setCollectionLinks(
    collectionId: number | GetByLibraryAndKeyArgs,
    links: string[],
    source: "page",
  ): Promise<void> {
    await SyllabusManager.patchCollectionMetadata(
      collectionId,
      { links: links.map((link) => link.trim()).filter(Boolean) },
      source,
    );
  }

  /**
   * Set collection priorities for a specific collection
   */
  static async setPriorities(
    collectionId: number | GetByLibraryAndKeyArgs,
    priorities: Priority[],
    source: "page" | "background",
  ): Promise<void> {
    await SyllabusManager.patchCollectionMetadata(
      collectionId,
      { priorities },
      source,
    );
  }

  /**
   * Delete a priority and remapping assignments that used it.
   * `remapToPriorityId` null clears those assignments' priority.
   */
  static async deletePriorityAndRemap(
    collectionId: number | GetByLibraryAndKeyArgs,
    priorityId: string,
    remapToPriorityId: string | null,
  ): Promise<void> {
    await deletePriorityAndRemapAssignments(
      collectionId,
      priorityId,
      remapToPriorityId,
    );
  }

  /**
   * Replace priorities and remap assignments whose ids are no longer present.
   * `remaps` maps removed id → new id (or null to clear).
   */
  static async replacePrioritiesAndRemap(
    collectionId: number | GetByLibraryAndKeyArgs,
    nextPriorities: Priority[],
    remaps: ReadonlyMap<string, string | null> = new Map(),
  ): Promise<void> {
    await replacePrioritiesAndRemapAssignments(
      collectionId,
      nextPriorities,
      remaps,
    );
  }

  /**
   * Count assignments using a priority id in this collection's note.
   */
  static countAssignmentsWithPriority(
    collectionId: number | GetByLibraryAndKeyArgs,
    priorityId: string,
  ): number {
    return countAssignmentsWithPriority(
      getCollectionDocument(collectionId),
      priorityId,
    );
  }

  /**
   * Get locked state for a collection
   */
  static getLocked(collectionId: number | GetByLibraryAndKeyArgs): boolean {
    const metadata = this.getSyllabusMetadata(collectionId);
    return metadata.locked || false;
  }

  /**
   * Set locked state for a collection
   */
  static async setLocked(
    collectionId: number | GetByLibraryAndKeyArgs,
    locked: boolean,
    source: "page",
  ): Promise<void> {
    await SyllabusManager.patchCollectionMetadata(
      collectionId,
      { locked },
      source,
    );
  }

  /**
   * Whether class folders should be created and deleted for this syllabus.
   * Only an explicit true enables them.
   */
  static getCreateSubcollections(
    collectionId: number | GetByLibraryAndKeyArgs,
  ): boolean {
    return shouldCreateSubcollections(this.getSyllabusMetadata(collectionId));
  }

  static async setCreateSubcollections(
    collectionId: number | GetByLibraryAndKeyArgs,
    createSubcollections: boolean,
    source: "page",
  ): Promise<void> {
    if (
      createSubcollections &&
      !this.getCreateSubcollections(collectionId) &&
      !confirmEnableSubcollections(collectionId)
    ) {
      return;
    }
    await SyllabusManager.patchCollectionMetadata(
      collectionId,
      { createSubcollections },
      source,
    );
    SyllabusManager.setupToggleButton();
  }

  /**
   * Get CSL style for a specific collection
   */
  static getCslStyle(
    collectionId: number | GetByLibraryAndKeyArgs,
  ): string | null {
    const metadata = this.getSyllabusMetadata(collectionId);
    return metadata.cslStyle || null;
  }

  /**
   * Set CSL style for a specific collection
   */
  static async setCslStyle(
    collectionId: number | GetByLibraryAndKeyArgs,
    cslStyle: string | null,
    source: "page",
  ): Promise<void> {
    await SyllabusManager.patchCollectionMetadata(
      collectionId,
      { cslStyle: cslStyle?.trim() || null },
      source,
    );
  }

  static getClassIdByNumber(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number,
  ): string | undefined {
    const document = getCollectionDocument(collectionId);
    return findClassIdByNumber(
      document.classes,
      classNumber,
      document.classOrder,
    );
  }

  static getClassByNumber(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number,
  ) {
    const document = getCollectionDocument(collectionId);
    const classId = findClassIdByNumber(
      document.classes,
      classNumber,
      document.classOrder,
    );
    return classId ? document.classes?.[classId] : undefined;
  }

  static getClassNumber(
    collectionId: number | GetByLibraryAndKeyArgs,
    classId: string | undefined,
  ): number | undefined {
    const document = getCollectionDocument(collectionId);
    return getClassNumberById(document.classes, classId, document.classOrder);
  }

  static async ensureClass(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number,
  ): Promise<string> {
    let classId = "";
    await mutateCollectionDocument(
      collectionId,
      (document) => {
        const classes = { ...(document.classes || {}) };
        const classOrder = orderedClassIds(document);
        classId = ensureClassRecord(classes, classNumber, classOrder);
        return { ...document, classes, classOrder };
      },
      { createNote: "prompt" },
    );
    return classId;
  }

  static getClassMetadata(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number,
  ) {
    const meta =
      classByNumber(
        SyllabusManager.getSyllabusMetadata(collectionId),
        classNumber,
      ) || {};
    return {
      ...meta,
      status: SyllabusManager.getClassStatus(collectionId, classNumber),
    };
  }

  /**
   * Get class title for a specific collection and class number
   * Uses caching to avoid repeated preference reads
   */
  static getClassTitle(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number,
    includeClassNumber: boolean = false,
  ): string {
    const classMetadata = SyllabusManager.getClassMetadata(
      collectionId,
      classNumber,
    );
    const title = classMetadata.title || "";
    if (includeClassNumber) {
      const singularCapitalized =
        SyllabusManager.getNomenclatureFormatted(
          collectionId,
        ).singularCapitalized;
      return `${singularCapitalized} ${classNumber}${title ? `: ${title}` : ""}`;
    }
    return title;
  }

  static async setClassMetadata(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number,
    metadata: Partial<SettingsClassMetadata>,
    source: "page" | "item-pane",
  ): Promise<void> {
    const parsed = SettingsClassMetadataSchema.partial().safeParse(metadata);
    if (!parsed.success) {
      ztoolkit.log("Error validating class metadata:", parsed.error);
      return;
    }
    const data = parsed.data;
    // Class done is personal progress — live on the PRO note, not the syllabus.
    if ("status" in data) {
      const { status, ...rest } = data;
      await SyllabusManager.setClassStatus(
        collectionId,
        classNumber,
        status ?? null,
        source,
      );
      if (Object.keys(rest).length === 0) {
        return;
      }
      await SyllabusManager.patchCollectionMetadata(
        collectionId,
        { classes: { [String(classNumber)]: rest } },
        source,
      );
      return;
    }
    await SyllabusManager.patchCollectionMetadata(
      collectionId,
      { classes: { [String(classNumber)]: data } },
      source,
    );
  }

  /**
   * Set class title for a specific collection and class number
   */
  static async setClassTitle(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number,
    title: string | null | undefined,
    source: "page" | "item-pane",
  ): Promise<void> {
    await SyllabusManager.setClassMetadata(
      collectionId,
      classNumber,
      { title },
      source,
    );
  }

  /**
   * Get class description for a specific collection and class number
   */
  static getClassDescription(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number,
  ): string {
    const metadata = SyllabusManager.getClassMetadata(
      collectionId,
      classNumber,
    );
    return metadata.description || "";
  }

  /**
   * Set class description for a specific collection and class number
   */
  static async setClassDescription(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number,
    description: string | null | undefined,
    source: "page",
  ): Promise<void> {
    await SyllabusManager.setClassMetadata(
      collectionId,
      classNumber,
      { description },
      source,
    );
  }

  /**
   * Get reading date for a specific collection and class number
   * Returns ISO date string or undefined
   */
  static getClassReadingDate(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number,
  ): SettingsClassMetadata["readingDate"] {
    const metadata = SyllabusManager.getClassMetadata(
      collectionId,
      classNumber,
    );
    return metadata.readingDate;
  }

  /**
   * Set reading date for a specific collection and class number
   * Accepts ISO date string or undefined/null
   */
  static async setClassReadingDate(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number,
    readingDate: string | null | undefined,
    source: "page" | "item-pane",
  ): Promise<void> {
    await SyllabusManager.setClassMetadata(
      collectionId,
      classNumber,
      // Explicit null so merges overwrite the previous date (omitting the key
      // leaves the existing value in place via object spread).
      { readingDate: readingDate || null },
      source,
    );
  }

  /**
   * Append an empty one-level section under a numbered class.
   * Returns the new section id, or null on failure.
   */
  static async addClassSection(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number,
    source: "page" = "page",
  ): Promise<string | null> {
    const meta = SyllabusManager.getClassMetadata(collectionId, classNumber);
    const sectionId = generateSectionId();
    const sections = {
      ...(meta.sections || {}),
      [sectionId]: ClassSectionMetadataSchema.parse({ title: "" }),
    };
    const sectionOrder = [...orderedSectionIds(meta), sectionId];
    await SyllabusManager.setClassMetadata(
      collectionId,
      classNumber,
      { sections, sectionOrder },
      source,
    );
    return sectionId;
  }

  static async setClassSectionMetadata(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number,
    sectionId: string,
    patch: Partial<ClassSectionMetadata>,
    source: "page" = "page",
  ): Promise<void> {
    const meta = SyllabusManager.getClassMetadata(collectionId, classNumber);
    const existing = meta.sections?.[sectionId];
    if (!existing) {
      return;
    }
    const parsed = ClassSectionMetadataSchema.partial().safeParse(patch);
    if (!parsed.success) {
      ztoolkit.log("Error validating section metadata:", parsed.error);
      return;
    }
    const sections = {
      ...(meta.sections || {}),
      [sectionId]: ClassSectionMetadataSchema.parse({
        ...existing,
        ...parsed.data,
      }),
    };
    await SyllabusManager.setClassMetadata(
      collectionId,
      classNumber,
      { sections, sectionOrder: orderedSectionIds(meta) },
      source,
    );
  }

  static async setClassSectionItemOrder(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number,
    sectionId: string,
    itemOrder: string[],
    source: "page" = "page",
  ): Promise<void> {
    await SyllabusManager.setClassSectionMetadata(
      collectionId,
      classNumber,
      sectionId,
      { itemOrder },
      source,
    );
  }

  static async moveClassSection(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number,
    sectionId: string,
    direction: "up" | "down",
    source: "page" = "page",
  ): Promise<void> {
    const meta = SyllabusManager.getClassMetadata(collectionId, classNumber);
    const order = orderedSectionIds(meta);
    const index = order.indexOf(sectionId);
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (index < 0 || targetIndex < 0 || targetIndex >= order.length) {
      return;
    }
    const next = [...order];
    const [moved] = next.splice(index, 1);
    next.splice(targetIndex, 0, moved);
    await SyllabusManager.setClassMetadata(
      collectionId,
      classNumber,
      { sectionOrder: next },
      source,
    );
  }

  /**
   * Move/reorder assignment ids within a class: class root or one section.
   * Updates section itemOrders, root itemOrder, and each row's `sectionId`.
   * Paints the full placement in the document cache first so the UI does not
   * flash "root then section" while the note write queues.
   */
  static async placeAssignmentsInClassOrder(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number,
    assignmentIds: string[],
    options: {
      /** Target one-level section, or omit/null for class root. */
      sectionId?: string | null;
      targetAssignmentId?: string;
      insertBefore?: boolean;
    } = {},
    source: "page" | "item-pane" = "page",
  ): Promise<void> {
    const ids = assignmentIds.filter(Boolean);
    if (ids.length === 0) {
      return;
    }
    const meta = SyllabusManager.getClassMetadata(collectionId, classNumber);
    const placement = computeClassAssignmentPlacement(meta, ids, options);
    const applyPlacement = (document: CollectionSyllabusDocument) =>
      applyClassAssignmentPlacementToDocument(
        document,
        classNumber,
        placement,
        ids,
      );

    // Sync cache + listeners first; note serialize/save can take ~1s.
    patchCollectionDocumentOptimistic(collectionId, applyPlacement);
    await mutateCollectionDocument(collectionId, applyPlacement, {
      createNote: source === "page" ? "prompt" : "always",
    });
    if (source !== "page") {
      this.setupPage();
    }
    this.onClassListUpdate();
  }

  static async removeClassSection(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number,
    sectionId: string,
    source: "page" = "page",
  ): Promise<void> {
    const meta = SyllabusManager.getClassMetadata(collectionId, classNumber);
    if (!meta.sections?.[sectionId]) {
      return;
    }
    const movedIds = meta.sections[sectionId]?.itemOrder || [];
    const sections = { ...(meta.sections || {}) };
    delete sections[sectionId];
    const sectionOrder = orderedSectionIds({
      sections,
      sectionOrder: (meta.sectionOrder || []).filter((id) => id !== sectionId),
    });
    const rootSeen = new Set(meta.itemOrder || []);
    const rootOrder = [
      ...(meta.itemOrder || []),
      ...movedIds.filter((id) => !rootSeen.has(id)),
    ];
    const classPatch = {
      itemOrder: rootOrder,
      sections: Object.keys(sections).length > 0 ? sections : {},
      sectionOrder,
    };
    const applyRemoval = (document: CollectionSyllabusDocument) => {
      const nextItems = clearAssignmentSectionId(document.items, sectionId);
      return {
        ...document,
        classes: mergeNumberKeyedClasses(
          document.classes,
          { [String(classNumber)]: classPatch },
          document.classOrder,
        ),
        ...(nextItems ? { items: nextItems } : {}),
      };
    };

    patchCollectionDocumentOptimistic(collectionId, applyRemoval);
    await mutateCollectionDocument(collectionId, applyRemoval, {
      createNote: source === "page" ? "prompt" : "always",
    });
    if (source !== "page") {
      this.setupPage();
    }
    this.onClassListUpdate();
  }

  /**
   * Get class status for a specific collection and class number.
   * Personal Reading Order is canonical; legacy `classes[].status` is fallback.
   */
  static getClassStatus(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number,
  ): ClassStatus {
    const classId = SyllabusManager.getClassIdByNumber(
      collectionId,
      classNumber,
    );
    const collection =
      SyllabusManager.getCollectionFromIdentifier(collectionId);
    if (
      classId &&
      collection &&
      isClassDone(collection, classId, getCollectionDocument(collection))
    ) {
      return "done";
    }
    const metadata = classByNumber(
      SyllabusManager.getSyllabusMetadata(collectionId),
      classNumber,
    );
    return metadata?.status || null;
  }

  /**
   * Set class status for a specific collection and class number.
   * Optimistic PRO `classDone` patch (UI paints immediately), then note persist.
   * Ensures the class record exists and strips any legacy syllabus `status`.
   * Clearing a class whose readings are all done also clears those readings.
   */
  static async setClassStatus(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number,
    status: ClassStatus,
    source: "page" | "item-pane",
  ): Promise<void> {
    // Prefer sync id so the PRO optimistic patch runs before any note await.
    let classId =
      SyllabusManager.getClassIdByNumber(collectionId, classNumber) || "";
    if (!classId) {
      classId = await SyllabusManager.ensureClass(collectionId, classNumber);
    }
    const collection =
      SyllabusManager.getCollectionFromIdentifier(collectionId);
    if (collection && classId) {
      await setClassDone(
        collection,
        classId,
        status === "done",
        getCollectionDocument(collection),
      );
    }
    const document = getCollectionDocument(collectionId);
    const meta = classId ? document.classes?.[classId] : undefined;
    if (meta?.status != null) {
      await mutateCollectionDocument(
        collectionId,
        (doc) => {
          const current = doc.classes?.[classId];
          if (!current || current.status == null) {
            return doc;
          }
          const { status: _status, ...rest } = current;
          return {
            ...doc,
            classes: { ...doc.classes, [classId]: rest },
          };
        },
        { createNote: source === "page" ? "prompt" : "always" },
      );
    }
    this.onClassListUpdate();
  }

  /**
   * Create an additional class (even if empty) to extend the range
   * This ensures the class appears in the rendered range
   */
  static async addClass(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number,
    source: "page",
  ): Promise<void> {
    ztoolkit.log("SyllabusManager.addClass", collectionId, classNumber);
    await mutateCollectionDocument(
      collectionId,
      (document) => {
        const classes = { ...(document.classes || {}) };
        const classOrder = orderedClassIds(document);
        ensureClassRecord(classes, classNumber, classOrder);
        return { ...document, classes, classOrder };
      },
      { createNote: "prompt" },
    );
    this.onClassListUpdate();
  }

  /**
   * Insert an empty class before `classNumber`, shifting later classes down.
   */
  static async insertClassBefore(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number,
    source: "page",
  ): Promise<void> {
    ztoolkit.log(
      "SyllabusManager.insertClassBefore",
      collectionId,
      classNumber,
    );
    await mutateCollectionDocument(
      collectionId,
      (document) => {
        const classes = { ...(document.classes || {}) };
        const classOrder = orderedClassIds(document);
        insertClassAtIndex(classes, classOrder, classNumber - 1);
        return { ...document, classes, classOrder };
      },
      { createNote: "prompt" },
    );
    this.onClassListUpdate();
  }

  /**
   * Delete a class: drop its metadata and unassign items from it.
   */
  static async deleteClass(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number,
    source: "page",
  ): Promise<void> {
    ztoolkit.log("SyllabusManager.deleteClass", collectionId, classNumber);
    const classId = SyllabusManager.getClassIdByNumber(
      collectionId,
      classNumber,
    );
    await mutateCollectionDocument(collectionId, (document) => {
      const classes = { ...(document.classes || {}) };
      const id =
        classId ||
        findClassIdByNumber(classes, classNumber, document.classOrder);
      if (id) {
        delete classes[id];
      }
      const classOrder = orderedClassIds({
        classes,
        classOrder: document.classOrder,
      });
      const items: typeof document.items = {};
      for (const [itemKey, assignments] of Object.entries(
        document.items || {},
      )) {
        const remaining = assignments.filter((assignment) => {
          if (id && assignment.classId === id) {
            return false;
          }
          return assignment.classNumber !== classNumber;
        });
        if (remaining.length) {
          items[itemKey] = remaining;
        }
      }
      return { ...document, classes, classOrder, items };
    });
    if (classId) {
      try {
        const collection =
          SyllabusManager.getCollectionFromIdentifier(collectionId);
        if (collection) {
          await removeClassReadingDone(collection, [classId]);
        }
      } catch (error) {
        ztoolkit.log("Error clearing classDone after deleteClass:", error);
      }
    }
    this.onClassListUpdate();
  }

  /**
   * Swap two classes in list order. Display numbers follow index; assignments
   * keep their classId, so readings and folders stay with the class identity.
   */
  static async swapClasses(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumberA: number,
    classNumberB: number,
  ): Promise<void> {
    if (classNumberA === classNumberB) {
      return;
    }
    ztoolkit.log(
      "SyllabusManager.swapClasses",
      collectionId,
      classNumberA,
      classNumberB,
    );
    await mutateCollectionDocument(collectionId, (document) => {
      const classOrder = [...orderedClassIds(document)];
      const indexA = classNumberA - 1;
      const indexB = classNumberB - 1;
      if (
        indexA < 0 ||
        indexB < 0 ||
        indexA >= classOrder.length ||
        indexB >= classOrder.length
      ) {
        return document;
      }
      const swapped = classOrder[indexA];
      classOrder[indexA] = classOrder[indexB];
      classOrder[indexB] = swapped;
      return { ...document, classOrder };
    });
    this.onClassListUpdate();
  }

  static async moveClass(
    collectionId: number | GetByLibraryAndKeyArgs,
    classNumber: number,
    direction: "up" | "down",
    _source: "page",
  ): Promise<void> {
    const range = this.getFullClassNumberRange(collectionId);
    const index = range.indexOf(classNumber);
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (index < 0 || targetIndex < 0 || targetIndex >= range.length) {
      return;
    }
    await this.swapClasses(collectionId, classNumber, range[targetIndex]);
  }

  /**
   * Get nomenclature for a collection (defaults to "class")
   */
  static getNomenclature(
    collectionId: number | GetByLibraryAndKeyArgs,
  ): string {
    const metadata = this.getSyllabusMetadata(collectionId);
    return metadata.nomenclature || "class";
  }

  /**
   * Get formatted nomenclature for a collection
   */
  static getNomenclatureFormatted(
    collectionId: number | GetByLibraryAndKeyArgs,
  ): {
    singular: string;
    plural: string;
    singularCapitalized: string;
    pluralCapitalized: string;
  } {
    const singular = SyllabusManager.getNomenclature(collectionId);
    const plural = pluralize(singular);

    return {
      singular,
      plural,
      singularCapitalized: singular.charAt(0).toUpperCase() + singular.slice(1),
      pluralCapitalized: plural.charAt(0).toUpperCase() + plural.slice(1),
    };
  }

  /**
   * Get default priorities (global pref, or built-in locale-aware defaults).
   */
  static getDefaultPriorities(): Priority[] {
    return getGlobalDefaultPriorities();
  }

  /**
   * Get priorities for a collection (custom or default)
   */
  static getPrioritiesForCollection(
    collectionId: number | GetByLibraryAndKeyArgs,
  ): Priority[] {
    const metadata = this.getSyllabusMetadata(collectionId);
    if (metadata.priorities && metadata.priorities.length > 0) {
      // Sort by order
      return [...metadata.priorities].sort((a, b) => a.order - b.order);
    }
    return this.getDefaultPriorities();
  }

  /**
   * Get priority order for a specific priority in a collection
   */
  static getPriorityOrderForCollection(
    collectionId: number | GetByLibraryAndKeyArgs,
    priority: string | "" | null | undefined,
  ): number {
    if (!priority) {
      return 999; // No priority = lowest
    }
    const priorities = this.getPrioritiesForCollection(collectionId);
    const customPriority = priorities.find((p) => p.id === priority);
    return customPriority?.order ?? 999;
  }

  /**
   * Get priority color for a specific priority in a collection
   */
  static getPriorityColorForCollection(
    collectionId: number | GetByLibraryAndKeyArgs,
    priority: string | "" | undefined,
  ): string {
    if (!priority) {
      return "#AAA";
    }
    const priorities = this.getPrioritiesForCollection(collectionId);
    const customPriority = priorities.find((p) => p.id === priority);
    return customPriority?.color ?? "#AAA";
  }

  /**
   * Get priority label for a specific priority in a collection
   */
  static getPriorityLabelForCollection(
    collectionId: number | GetByLibraryAndKeyArgs,
    priority: string | "" | undefined,
  ): string {
    if (!priority) {
      return "";
    }
    const priorities = this.getPrioritiesForCollection(collectionId);
    const customPriority = priorities.find((p) => p.id === priority);
    return customPriority?.name ?? "";
  }

  /**
   * Get priority color and label for a collection
   * Returns both in a single call to avoid duplicate lookups
   */
  static getPriorityDisplay(
    collectionId: number | GetByLibraryAndKeyArgs | undefined,
    id: string | undefined,
  ): { color: string; label: string; value: string } {
    if (!id) {
      return { color: "#AAA", label: "", value: "" };
    }

    if (collectionId !== undefined) {
      return {
        color: this.getPriorityColorForCollection(collectionId, id),
        label: this.getPriorityLabelForCollection(collectionId, id),
        value: id,
      };
    }

    // Fall back to default priorities when no collection is provided
    const defaultPriority = DEFAULT_PRIORITIES.find((p) => p.id === id);
    return {
      color: defaultPriority?.color ?? "#AAA",
      label: defaultPriority?.name ?? "",
      value: id,
    };
  }

  /**
   * Render a priority dot element (for DOM manipulation contexts like column rendering)
   */
  static createPriorityDot(
    doc: Document,
    color: string,
    size: number = 8,
  ): HTMLElement {
    const dot = doc.createElement("span");
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.borderRadius = "50%";
    dot.style.backgroundColor = color;
    dot.style.flexShrink = "0";
    return dot;
  }

  /**
   * Render a priority label element (for DOM manipulation contexts like column rendering)
   */
  static createPriorityLabel(doc: Document, label: string): HTMLElement {
    const labelElement = doc.createElement("span");
    labelElement.textContent = label;
    return labelElement;
  }

  /**
   * Render a complete priority display (dot + label) for DOM manipulation contexts
   */
  static createPriorityDisplay(
    doc: Document,
    collectionId: number | GetByLibraryAndKeyArgs | undefined,
    priority: string | "" | undefined,
    options?: {
      dotSize?: number;
      showDot?: boolean;
    },
  ): HTMLElement[] {
    const { color, label } = this.getPriorityDisplay(collectionId, priority);
    if (!label) {
      return [];
    }

    const elements: HTMLElement[] = [];
    const { dotSize = 8, showDot = true } = options || {};

    if (showDot) {
      elements.push(this.createPriorityDot(doc, color, dotSize));
    }
    elements.push(this.createPriorityLabel(doc, label));

    return elements;
  }

  /**
   * Open and render the reading list tab
   */
  static openReadingListTab() {
    if (!isOptionalFeatureEnabled("readingSchedule")) {
      return;
    }
    const win = Zotero.getMainWindow();
    if (this.readingScheduleTab) {
      this.readingScheduleTab.open(win);
      this.syncReadingScheduleTabIcon(win);
      this.updateReadingScheduleTabBarButton(win);
    }
  }

  /**
   * Open and render the My Annotations tab for a library.
   * Pass `parentItemId` to isolate the feed to one parent work.
   */
  static openMyAnnotationsTab(libraryID: number, parentItemId?: number | null) {
    if (!isOptionalFeatureEnabled("annotations")) {
      return;
    }
    setMyAnnotationsParentItemId(
      typeof parentItemId === "number" && parentItemId > 0
        ? parentItemId
        : null,
    );
    const win = Zotero.getMainWindow();
    this.myAnnotationsTab.open(win, { libraryID });
    this.syncMyAnnotationsTabIcon(win);
    this.updateMyAnnotationsTabBarButton(win);
  }

  static openCurriculumTab(libraryID: number, noteKey?: string | null) {
    if (!isOptionalFeatureEnabled("curriculum")) {
      return;
    }
    if (noteKey) {
      setLastSelectedCurriculumKey(libraryID, noteKey);
      requestOpenCurriculum(libraryID, noteKey);
    }
    const win = Zotero.getMainWindow();
    this.curriculumTab.open(win, { libraryID });
    this.updateCurriculumTabBarButton(win);
  }

  static openCurriculumTabForCurrentLibrary() {
    const libraryID = getSelectedLibraryID() ?? Zotero.Libraries.userLibraryID;
    this.openCurriculumTab(libraryID);
  }

  static openHomeTab(libraryID: number) {
    if (!isOptionalFeatureEnabled("explorer")) {
      return;
    }
    const win = Zotero.getMainWindow();
    this.homeTab.open(win, { libraryID });
    this.updateHomeTabBarButton(win);
  }

  static openHomeTabForCurrentLibrary() {
    const libraryID = getSelectedLibraryID() ?? Zotero.Libraries.userLibraryID;
    this.openHomeTab(libraryID);
  }

  static openMyAnnotationsTabForCurrentLibrary() {
    const libraryID = getSelectedLibraryID() ?? Zotero.Libraries.userLibraryID;
    this.openMyAnnotationsTab(libraryID);
  }

  /**
   * Deep merge function for merging imported metadata with existing metadata
   * Arrays are replaced entirely, objects are merged recursively
   */
  static deepMergeMetadata(
    existing: SettingsSyllabusMetadata,
    imported: SettingsSyllabusMetadata,
  ): SettingsSyllabusMetadata {
    const merged: SettingsSyllabusMetadata = { ...existing };
    const {
      description,
      classes,
      nomenclature,
      priorities,
      locked,
      createSubcollections,
      ...restOfImported
    } = imported;

    // Merge description (imported takes precedence if provided)
    if (imported.description !== undefined) {
      merged.description = imported.description;
    }

    // Merge classes object (merge class by class)
    if (imported.classes) {
      merged.classes = { ...existing.classes };
      for (const [classKey, classData] of Object.entries(imported.classes)) {
        if (classData) {
          merged.classes[classKey] = {
            ...(existing.classes?.[classKey] || {}),
            ...classData,
            // Merge itemOrder arrays (imported replaces existing)
            itemOrder:
              classData.itemOrder || existing.classes?.[classKey]?.itemOrder,
          };
        }
      }
    }

    // Replace nomenclature if provided
    if (imported.nomenclature !== undefined) {
      merged.nomenclature = imported.nomenclature;
    }

    // Replace priorities array entirely if provided
    if (imported.priorities !== undefined) {
      merged.priorities = imported.priorities;
    }

    // Replace locked status if provided
    if (imported.locked !== undefined) {
      merged.locked = imported.locked;
    }

    if (imported.createSubcollections !== undefined) {
      merged.createSubcollections = imported.createSubcollections;
    }

    for (const key in restOfImported) {
      // @ts-expect-error - key is a valid key in SettingsSyllabusMetadata
      merged[key] = restOfImported[key];
    }

    return merged;
  }

  /**
   * Export the collection as Zotero RDF, including the syllabus note.
   */
  static async prepareExportData(
    collectionId: number | GetByLibraryAndKeyArgs,
    _collectionTitle?: string,
  ): Promise<string> {
    const collection = this.getCollectionFromIdentifier(collectionId);
    if (!collection) {
      throw new Error("prepareExportData: Collection not found");
    }
    await mutateCollectionDocument(collectionId, (document) => ({
      ...document,
      itemIndex: buildItemIndex(collection, document),
    }));
    const rdf = await getRDFStringForCollection(collection);
    if (typeof rdf !== "string" || !rdf) {
      throw new Error("prepareExportData: RDF export did not return a string");
    }
    return rdf;
  }

  /**
   * Import a .syllabus file (collection RDF with syllabus note), note HTML,
   * or legacy JSON / Talis metadata.
   */
  static async importSyllabusMetadata(
    collectionId: number | GetByLibraryAndKeyArgs,
    importedContents: string,
    source: "page" | "background" = "page",
  ): Promise<{
    collectionAndLibraryKey: string;
    syllabusData: SettingsSyllabusMetadata;
  }> {
    const targetCollection = this.getCollectionFromIdentifier(collectionId);
    if (!targetCollection) {
      throw new Error("importSyllabusMetadata: Target collection not found");
    }

    if (isRdfFile(importedContents)) {
      return this.importSyllabusRdf(targetCollection, importedContents, source);
    }

    if (isSyllabusNoteFile(importedContents)) {
      const document = parseSyllabusNote(importedContents);
      if (!document) {
        throw new Error(
          "importSyllabusMetadata: The file is not a valid syllabus note",
        );
      }
      const saved = await mutateCollectionDocument(
        collectionId,
        () => document,
        { createNote: "always" },
      );
      if (source !== "page") {
        this.setupPage();
      }
      this.onClassListUpdate();
      return {
        collectionAndLibraryKey: this.getCollectionReferenceString(
          targetCollection.libraryID,
          targetCollection.key,
        ),
        syllabusData: metadataFromDocument(saved),
      };
    }

    return this.importLegacySyllabusMetadata(
      targetCollection,
      importedContents,
      source,
    );
  }

  private static async importSyllabusRdf(
    targetCollection: Zotero.Collection,
    rdfString: string,
    source: "page" | "background",
  ): Promise<{
    collectionAndLibraryKey: string;
    syllabusData: SettingsSyllabusMetadata;
  }> {
    const importedItems = await importRDF(rdfString);
    const syllabusNotes: Zotero.Item[] = [];
    const otherItems: Zotero.Item[] = [];
    for (const item of importedItems) {
      if (!item) {
        continue;
      }
      const noteHtml = readItemNote(item);
      if (noteHtml && parseSyllabusNote(noteHtml)) {
        syllabusNotes.push(item);
      } else {
        otherItems.push(item);
      }
    }

    for (const item of otherItems) {
      if (!itemBelongsInCollection(item, targetCollection)) {
        continue;
      }
      item.addToCollection(targetCollection.id);
      await item.saveTx();
    }

    let importedDocument = syllabusNotes
      .map((note) => parseSyllabusNote(readItemNote(note)))
      .find((document) => document);
    if (importedDocument) {
      importedDocument = remapDocumentItemKeys(importedDocument, otherItems);
      await mutateCollectionDocument(
        targetCollection,
        () => importedDocument!,
        {
          createNote: "always",
        },
      );
    }

    await absorbSyllabusExtraFromItems(otherItems);

    for (const note of syllabusNotes) {
      try {
        note.deleted = true;
        await note.saveTx();
      } catch (error) {
        ztoolkit.log(
          "Could not remove duplicate imported syllabus note:",
          error,
        );
      }
    }

    if (source !== "page") {
      this.setupPage();
    }
    this.onClassListUpdate();
    return {
      collectionAndLibraryKey: this.getCollectionReferenceString(
        targetCollection.libraryID,
        targetCollection.key,
      ),
      syllabusData: this.getSyllabusMetadata(targetCollection.id),
    };
  }

  /**
   * Talis translator JSON and older .syllabus files (number-keyed classes, RDF).
   */
  private static async importLegacySyllabusMetadata(
    targetCollection: Zotero.Collection,
    importedJsonString: string,
    source: "page" | "background",
  ): Promise<{
    collectionAndLibraryKey: string;
    syllabusData: SettingsSyllabusMetadata;
  }> {
    let parsedData: unknown;
    try {
      parsedData = JSON.parse(importedJsonString);
    } catch (parseError) {
      throw new Error(
        `importSyllabusMetadata: The file is not a valid syllabus note or JSON: ${parseError instanceof Error ? parseError.message : String(parseError)}`,
        { cause: parseError },
      );
    }

    const validationResult = ExportSyllabusMetadataSchema.safeParse(parsedData);
    if (!validationResult.success) {
      throw new Error(
        `importSyllabusMetadata: The file does not match the expected syllabus metadata format: ${validationResult.error.message}`,
      );
    }

    const exportData = validationResult.data;
    const {
      collectionTitle,
      rdf,
      items: exportedItems,
      ...metadataData
    } = exportData;
    const collectionId = targetCollection.id;

    // Update collection title if provided
    if (collectionTitle) {
      this.setCollectionTitle(targetCollection.id, collectionTitle, source);
    }

    // Import RDF items if present
    if (rdf) {
      try {
        const importedItems = await importRDF(rdf);
        ztoolkit.log(
          "importSyllabusMetadata: Imported RDF items:",
          importedItems,
        );

        if (importedItems.length > 0) {
          // Ensure all items have IDs (they should already be saved by the import process)
          const itemIDs = importedItems
            .map((item) => item.id)
            .filter((id): id is number => id !== undefined);

          if (itemIDs.length === 0) {
            ztoolkit.log(
              "importSyllabusMetadata: No valid item IDs found in imported items",
            );
          } else {
            ztoolkit.log(
              `importSyllabusMetadata: Adding ${itemIDs.length} items to collection`,
            );

            // Add items to the target collectio
            ztoolkit.log(
              "importSyllabusMetadata: Adding items to collection:",
              targetCollection,
              importedItems,
            );
            for (const item of importedItems) {
              if (!itemBelongsInCollection(item, targetCollection)) {
                continue;
              }
              item.addToCollection(targetCollection.id);
              await item.saveTx();
            }

            // Wait a moment for the collection to update
            await Zotero.Promise.delay(200);

            // Verify items are in the collection
            const collectionItemIDs = targetCollection
              .getChildItems()
              .filter((item) => item.isRegularItem())
              .map((item) => item.id);

            const itemsInCollection = itemIDs.filter((id: number) =>
              collectionItemIDs.includes(id),
            );

            if (itemsInCollection.length !== itemIDs.length) {
              ztoolkit.log(
                `importSyllabusMetadata: Warning: Only ${itemsInCollection.length} of ${itemIDs.length} items were added to collection`,
              );
              ztoolkit.log(
                `importSyllabusMetadata: Expected IDs: ${itemIDs.join(", ")}`,
              );
              ztoolkit.log(
                `importSyllabusMetadata: Collection IDs: ${collectionItemIDs.join(", ")}`,
              );
            }

            ztoolkit.log(
              `importSyllabusMetadata: Added ${itemsInCollection.length} items to collection`,
            );
          }

          // Absorb Extra payloads (Talis/RDF transport) into the collection note.
          await absorbSyllabusExtraFromItems(importedItems);
        }
      } catch (error) {
        // Log error but don't fail the entire import
        // Metadata import should still proceed
        ztoolkit.log(
          "importSyllabusMetadata: Error importing RDF items (continuing with metadata import):",
          error,
        );
      }
    }

    // Validate the metadata part against SettingsSyllabusMetadataSchema
    // (to ensure it's compatible with our internal format)
    const metadataValidation =
      SettingsSyllabusMetadataSchema.safeParse(metadataData);
    if (!metadataValidation.success) {
      throw new Error(
        `importSyllabusMetadata: The metadata in the file is invalid: ${metadataValidation.error.message}`,
      );
    }

    // Get current metadata and merge with imported data
    const existingMetadata = this.getSyllabusMetadata(collectionId);
    ztoolkit.log("importSyllabusMetadata: metadata before merge:", {
      metadataData,
      existingMetadata,
    });
    const mergedMetadata = this.deepMergeMetadata(
      existingMetadata,
      metadataValidation.data,
    );
    ztoolkit.log("importSyllabusMetadata: metadata after merge:", {
      mergedMetadata,
    });

    // Save merged metadata
    await this.setCollectionMetadata(
      collectionId,
      mergedMetadata,
      "background",
    );

    if (exportedItems && Object.keys(exportedItems).length > 0) {
      const collectionItemKeys = new Set(
        targetCollection
          .getChildItems()
          .filter((item) => item.isRegularItem())
          .map((item) => item.key),
      );
      const matchingItems: Record<string, (typeof exportedItems)[string]> = {};
      for (const [itemKey, assignments] of Object.entries(exportedItems)) {
        if (collectionItemKeys.has(itemKey) && assignments?.length) {
          matchingItems[itemKey] = assignments.map((assignment) => ({
            ...assignment,
            status: null,
          }));
        }
      }
      if (Object.keys(matchingItems).length > 0) {
        await mergeItemAssignmentsInDocument(targetCollection, matchingItems);
      }
    }

    return {
      collectionAndLibraryKey: this.getCollectionReferenceString(
        targetCollection.libraryID,
        targetCollection.key,
      ),
      syllabusData: mergedMetadata,
    };
  }
}
