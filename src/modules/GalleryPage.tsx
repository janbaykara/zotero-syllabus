import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "preact/hooks";
import type { ComponentChildren, JSX, RefObject } from "preact";
import { twMerge } from "tailwind-merge";
import {
  ArrowDownAZ,
  BookOpen,
  Kanban,
  Calendar,
  CalendarPlus,
  Folder,
  FolderOpen,
  Highlighter,
  Image,
  LayoutGrid,
  LayoutList,
  ListOrdered,
  Maximize2,
  MoreHorizontal,
  Newspaper,
  Rows2,
  Rows3,
  Shapes,
  Sparkles,
  Tag,
  Tags,
  User,
  UserX,
} from "lucide-preact";
import { PublishStatusBanner } from "./PublishStatusBanner";
import { CollectionSaveFormatMenu } from "./CollectionSaveFormatMenu";
import {
  collectionPublishKey,
  publishStatusSetter,
  setPublishStatus,
  usePublishStatus,
  usePublishedSyllabusUrl,
} from "./react-zotero-sync/publishState";
import { copyStringToClipboard } from "../utils/clipboard";
import {
  runCollectionPublish,
  runCollectionUnpublish,
} from "../utils/runCollectionPublish";
import { renderComponent } from "@janbaykara/zotero-preact";
import { isZotero8OrLater } from "../utils/zotero";
import {
  isClassNoteItem,
  openItemBestAttachment,
  sortItems,
} from "../utils/items";
import { AnnotationColorFilter } from "./AnnotationColorFilter";
import { AnnotationTagFilter } from "./AnnotationTagFilter";
import {
  GalleryAnnotationsSection,
  useExistingAnnotationColors,
  useItemIdsWithAnnotations,
} from "./GalleryAnnotationsRow";
import { AnnotationSelectionProvider } from "./annotationSelection";
import { AnnotationBatchBar } from "./AnnotationBatchBar";
import { useZoteroCollectionItems } from "./react-zotero-sync/collectionItems";
import { useZoteroItemsViewRegularItemIds } from "./react-zotero-sync/itemsViewItems";
import {
  useZoteroTreeRowItems,
  useZoteroTreeRowTitle,
} from "./react-zotero-sync/treeRowItems";
import { useZoteroCollectionTitle } from "./react-zotero-sync/collectionTitle";
import { useZoteroSyllabusMetadata } from "./react-zotero-sync/syllabusMetadata";
import {
  ITEM_DENSITIES,
  useItemDensity,
  type ItemDensity,
} from "./react-zotero-sync/itemDensity";
import {
  densityLabel,
  SlimSyllabusItemCard,
  shouldClearSelectionOnPointer,
  useItemIdentifierSelection,
} from "./browsePage";
import { selectCollectionInLibrary } from "./ClassReadingBlock";
import { useSyllabusClassGroups } from "./classGroups";
import { useGalleryGroupBy, type GalleryGroupBy } from "./galleryGroupBy";
import {
  findActiveGalleryGroupId,
  flattenSubcollectionNavGroups,
  collectionGroupIconSpec,
  scrollChildIntoNearestHorizontal,
  scrollElementBelowSticky,
  type GalleryGroupIconSpec,
  type GalleryNavGroup,
} from "./galleryGroupNav";
import {
  findGalleryNavIndex,
  getActiveGalleryIndex,
  getGalleryNavElements,
  parseGalleryNavKey,
  shouldCaptureCustomViewKeyboard,
} from "./galleryKeyboardNav";
import {
  isItemContextMenuKey,
  openZoteroItemContextMenu,
} from "../utils/itemContextMenu";
import {
  itemsLayout,
  useGalleryLayout,
  type GalleryGlobalSetting,
  type GalleryLayout,
} from "./galleryLayout";
import {
  useGalleryBoardLanes,
  type BoardLaneSource,
  type BoardLanesConfig,
} from "./galleryBoardLanes";
import { GalleryBoard, GalleryBoardColumnsControl } from "./GalleryBoard";
import { useMagazinePacking, type MagazinePacking } from "./magazinePacking";
import { useViewQuoteOrder } from "./myAnnotationsPrefs";
import { useShowItemsWithoutAnnotations } from "./showItemsWithoutAnnotations";
import { useShowGalleryNotes } from "./showGalleryNotes";
import { useIncludeAutomaticTags } from "./includeAutomaticTags";
import type { AnnotationsQuoteOrder } from "./explorerQueries";
import {
  GALLERY_TOUR_EVENT_CLOSE_SETTINGS,
  GALLERY_TOUR_EVENT_OPEN_SETTINGS,
  maybeShowGalleryTour,
} from "./galleryTour";
import {
  magazineSectionTemplate,
  type MagazineDeskInput,
} from "./magazineDesks";
import { MagazineItems } from "./MagazineItems";
import { MagazineHome } from "./MagazineHome";
import { GalleryTile } from "./GalleryTile";
import {
  GalleryPrefCheckbox,
  GallerySegmentedControl,
  type GallerySegmentOption,
} from "./GallerySegmentedControl";
import { GalleryViewportProvider } from "./galleryVisibility";
import { useGallerySortBy, type GallerySortBy } from "./gallerySort";
import { collectionHasSyllabusNote } from "./syllabusNote";
import { RestrictToVerticalAxis } from "@janbaykara/zotero-dnd";
import { PersonalOrderCapture } from "./PersonalOrderCapture";
import { PersonalOrderGallery } from "./PersonalOrderGallery";
import {
  applyPersonalReadingOrder,
  releasePersonalReadingDone,
  setPersonalReadingOrder,
  setPersonalReadingOrderDescription,
  type ReadingDoneRelease,
} from "./personalReadingOrder";
import {
  itemsMostRecentlyDone,
  itemsWithoutDone,
  mergeReadingOrderPreservingDone,
} from "./galleryDoneSplit";
import { useGallerySeparateDone } from "./gallerySeparateDone";

/** Stable identity — a fresh `[RestrictToVerticalAxis]` each render remounts DnD. */
const PERSONAL_ORDER_CARD_MODIFIERS = [RestrictToVerticalAxis];
import {
  usePersonalReadingDoneKeys,
  usePersonalReadingOrderDescription,
  usePersonalReadingOrderKeys,
} from "./react-zotero-sync/personalReadingOrder";
import { TextInput } from "./syllabusInputs";
import { pinnedGenerationAtom } from "./react-zotero-sync/pinned";
import { useReaderMode } from "./react-zotero-sync/readerMode";
import { FEATURE_FLAG } from "./featureFlags";
import { isOptionalFeatureEnabled } from "./optionalFeatures";
import { getPinnedItemOrderKeys, setPinnedItemOrderKeys } from "./pinned";
import { isManagedPinnedCollection } from "./readingScheduleCollection";
import { useAtomValue } from "jotai";
import { useCollectionCreatorGroups } from "./creatorGroups";
import { useCollectionTagGroups } from "./tagGroups";
import { useCollectionItemTypeGroups } from "./typeGroups";
import { SubcollectionNode, useSubcollectionTree } from "./subcollectionGroups";
import { SyllabusManager, classByNumber } from "./syllabus";
import {
  getCachedCollectionById,
  getCachedItem,
} from "@janbaykara/zotero-cache";
import { getString, getUiDir } from "../utils/locale";
import {
  importDroppedOsFilesIntoCurrentView,
  useOsFileDropHandlers,
} from "../utils/nativeFileDrop";
import { OsFileDropOverlay } from "./OsFileDropOverlay";
import {
  shouldCreateSubcollections,
  type SettingsSyllabusMetadata,
} from "../utils/schemas";
import {
  chromeByItemIdFromAssignments,
  type ReadingTileChrome,
} from "./readingAssignmentChrome";
import { AddReadingButton } from "./AddReadingButton";
import { pickAndAddItemsToCollection } from "./addItemsToClass";
import { collectionLibraryIsEditable } from "../utils/zotero";
import { asDomElement, asDomNode } from "../utils/domNodes";

export type GalleryPageProps = {
  viewKey: string;
  collectionId?: number;
  treeViewID?: string;
  includeDeleted?: boolean;
  includeFeedItems?: boolean;
  /** Optional intro under the title bar for special galleries. */
  header?: ComponentChildren;
};

const EMPTY_DONE_KEYS: ReadonlySet<string> = new Set();

export function GalleryPage({
  viewKey,
  collectionId,
  treeViewID,
  includeDeleted = false,
  includeFeedItems = false,
  header,
}: GalleryPageProps) {
  const isCollectionScope = collectionId != null;
  const resolvedTreeViewID = treeViewID ?? (isCollectionScope ? "" : viewKey);
  const collectionIdOrZero = collectionId ?? 0;

  const publishKey =
    collectionId != null ? collectionPublishKey(collectionId) : null;
  const publishStatus = usePublishStatus(publishKey);
  const publishedUrl = usePublishedSyllabusUrl(collectionId);
  const libraryID = useMemo(() => {
    if (collectionId != null) {
      return (
        getCachedCollectionById(collectionId)?.libraryID ??
        Zotero.Libraries.userLibraryID
      );
    }
    return Zotero.Libraries.userLibraryID;
  }, [collectionId]);
  const [collectionTitle] = useZoteroCollectionTitle(collectionIdOrZero);
  const treeRowTitle = useZoteroTreeRowTitle(resolvedTreeViewID);
  const title = isCollectionScope ? collectionTitle : treeRowTitle;
  const galleryDescription = usePersonalReadingOrderDescription(collectionId);
  const collectionItems = useZoteroCollectionItems(collectionIdOrZero, {
    recursive: "pref",
    includeAssignedClassNotes: true,
  });
  const treeRowItems = useZoteroTreeRowItems(resolvedTreeViewID, {
    includeDeleted,
    includeFeedItems,
  });
  const matchingIds = useZoteroItemsViewRegularItemIds(collectionIdOrZero);
  const allItems = isCollectionScope ? collectionItems : treeRowItems;

  const isFiltered = isCollectionScope && matchingIds != null;
  const syllabusItems = useMemo(() => {
    if (!matchingIds) {
      return allItems;
    }
    // Notes are not “regular” items in Zotero’s items tree, so tag/search
    // filters omit them from matchingIds — keep every class note listed.
    return allItems.filter(
      ({ zoteroItem }) =>
        matchingIds.has(zoteroItem.id) || isClassNoteItem(zoteroItem),
    );
  }, [allItems, matchingIds]);

  const handlePublish = async (sync = false) => {
    if (collectionId == null) return;
    const publishItems = syllabusItems
      .map(({ zoteroItem }) => zoteroItem)
      .filter((item) => item.isRegularItem?.() && !isClassNoteItem(item));
    await runCollectionPublish({
      collectionId,
      items: publishItems,
      initialKind: "gallery",
      sync,
      title: title || undefined,
      setStatus: publishStatusSetter(collectionPublishKey(collectionId)),
    });
  };

  const handleUnpublish = async () => {
    if (collectionId == null) return;
    await runCollectionUnpublish({
      collectionId,
      setStatus: publishStatusSetter(collectionPublishKey(collectionId)),
    });
  };

  const hasClassNotes = useMemo(
    () => syllabusItems.some(({ zoteroItem }) => isClassNoteItem(zoteroItem)),
    [syllabusItems],
  );

  const isSyllabus =
    collectionId != null && collectionHasSyllabusNote(collectionId);
  const canAddReading = useMemo(() => {
    if (!isCollectionScope || collectionId == null) {
      return false;
    }
    return collectionLibraryIsEditable(getCachedCollectionById(collectionId));
  }, [isCollectionScope, collectionId]);
  const [storedLayout, setLayout, layoutGlobal] = useGalleryLayout(viewKey);
  const [syllabusMetadata] = useZoteroSyllabusMetadata(collectionIdOrZero);
  // Class folders already mirror syllabus structure — don't also group by them.
  const allowSubcollections =
    isCollectionScope && !shouldCreateSubcollections(syllabusMetadata);
  /** Board needs a collection to write tags / membership against. */
  const boardMode =
    storedLayout === "board" && isCollectionScope && collectionId != null;
  /** Board cards and options drop reader-mode checkboxes when the flag is on. */
  const boardCheckboxesHidden = boardMode && FEATURE_FLAG.HIDE_BOARD_CHECKBOXES;
  const layout = itemsLayout(storedLayout);
  const [boardLanes, setBoardLanes, boardLanesGlobal] = useGalleryBoardLanes(
    viewKey,
    allowSubcollections,
  );
  const [groupBy, setGroupBy, groupByGlobal] = useGalleryGroupBy(viewKey, {
    subcollections: allowSubcollections,
    magazine: layout === "magazine",
  });
  const [sortBy, setSortBy, sortByGlobal] = useGallerySortBy(viewKey);
  const isPinnedFolder =
    collectionId != null && isManagedPinnedCollection(collectionId);
  const pinnedGeneration = useAtomValue(pinnedGenerationAtom);
  const notePersonalOrderKeys = usePersonalReadingOrderKeys(
    isCollectionScope && !isPinnedFolder ? collectionId : null,
  );
  const personalOrderKeys = useMemo(() => {
    if (!isPinnedFolder) {
      return notePersonalOrderKeys;
    }
    void pinnedGeneration;
    return getPinnedItemOrderKeys(
      libraryID,
      syllabusItems.map(({ zoteroItem }) => zoteroItem),
    );
  }, [
    isPinnedFolder,
    libraryID,
    notePersonalOrderKeys,
    pinnedGeneration,
    syllabusItems,
  ]);
  const personalOrderAvailable = isOptionalFeatureEnabled("gallery");
  // Keep Personal Reading Order chrome available with an empty ordered list —
  // otherwise dragging out the last item clears keys, unmounts DnD, and you
  // can never drop the first item back in.
  const hasPersonalOrder =
    personalOrderAvailable &&
    isCollectionScope &&
    collectionId != null &&
    (isPinnedFolder
      ? syllabusItems.length > 0
      : personalOrderKeys.length > 0 || sortBy === "personalOrder");
  /** Explicit Personal Reading Order sort: flat list + DnD chrome. */
  const personalOrderMode = hasPersonalOrder && sortBy === "personalOrder";
  /** Reading-order sort locks grouping so the DnD list stays flat. */
  const preferPersonalSort =
    personalOrderAvailable &&
    isCollectionScope &&
    collectionId != null &&
    sortBy === "personalOrder";
  const effectiveGroupBy: GalleryGroupBy = preferPersonalSort
    ? "none"
    : groupBy;
  const [separateDone, setSeparateDone, separateDoneGlobal] =
    useGallerySeparateDone(viewKey);
  const doneKeys = usePersonalReadingDoneKeys(
    separateDone || boardMode ? collectionId : null,
  );
  const doneKeySet = useMemo(() => new Set(doneKeys), [doneKeys]);
  const commitReadingOrder = useCallback(
    (keys: string[], undoingDoneKeys: string[] = []) => {
      const doneForMerge = new Set(doneKeySet);
      for (const key of undoingDoneKeys) {
        doneForMerge.delete(key);
      }
      const next =
        doneForMerge.size > 0
          ? mergeReadingOrderPreservingDone(
              personalOrderKeys,
              keys,
              doneForMerge,
            )
          : keys;
      const releases: ReadingDoneRelease[] =
        collectionId == null
          ? []
          : undoingDoneKeys.map((itemKey) => {
              const item = syllabusItems.find(
                (row) => row.zoteroItem.key === itemKey,
              )?.zoteroItem;
              return {
                itemKey,
                siblingAssignmentIds: item
                  ? SyllabusManager.assignmentIdsForItem(item, collectionId)
                  : [],
              };
            });
      if (isPinnedFolder) {
        setPinnedItemOrderKeys(libraryID, next);
        if (releases.length > 0 && collectionId != null) {
          void releasePersonalReadingDone(collectionId, releases);
        }
        return;
      }
      if (collectionId == null) {
        return;
      }
      if (releases.length > 0) {
        void releasePersonalReadingDone(collectionId, releases, next);
        return;
      }
      void setPersonalReadingOrder(collectionId, next);
    },
    [
      collectionId,
      doneKeySet,
      isPinnedFolder,
      libraryID,
      personalOrderKeys,
      syllabusItems,
    ],
  );
  /** Outside Reading Order sort: drop into capture landing → persist + switch. */
  const handlePersonalOrderCaptureCommit = useCallback(
    (keys: string[]) => {
      commitReadingOrder(keys);
      setSortBy("personalOrder");
    },
    [commitReadingOrder, setSortBy],
  );
  const [readerMode, setReaderMode, readerModeGlobal] = useReaderMode(viewKey);
  const [showGalleryNotes, setShowGalleryNotes, showGalleryNotesGlobal] =
    useShowGalleryNotes(viewKey);
  const [magazinePacking, setMagazinePacking, magazinePackingGlobal] =
    useMagazinePacking(viewKey);
  const [density] = useItemDensity(viewKey);
  const [
    showItemsWithoutAnnotations,
    setShowItemsWithoutAnnotations,
    showEmptyGlobal,
  ] = useShowItemsWithoutAnnotations(viewKey);
  const [
    includeAutomaticTags,
    setIncludeAutomaticTags,
    includeAutomaticTagsGlobal,
  ] = useIncludeAutomaticTags(viewKey);
  const { classGroups, furtherReadingItems } = useSyllabusClassGroups(
    collectionIdOrZero,
    syllabusItems,
    syllabusMetadata,
    0,
  );
  const pageRef = useRef<HTMLDivElement>(null);
  const getOrderedItemIds = useCallback((): number[] => {
    const container = pageRef.current;
    if (!container) {
      return [];
    }
    return getGalleryNavElements(container)
      .map((el) => Number(el.dataset.itemId))
      .filter((id) => Number.isFinite(id) && id > 0);
  }, []);
  const {
    selectedIdentifiers,
    selectedItemIds,
    handleIdentifierClick,
    clearSelection,
  } = useItemIdentifierSelection({
    standardModifiers: true,
    getOrderedItemIds,
  });
  const stickyRef = useRef<HTMLDivElement>(null);
  const pillsRef = useRef<HTMLElement>(null);
  const navStateRef = useRef({
    selectedItemIds,
    selectedIdentifiers,
    clearSelection,
  });
  navStateRef.current = {
    selectedItemIds,
    selectedIdentifiers,
    clearSelection,
  };
  const [activeGroupId, setActiveGroupId] = useState<string | null>(null);
  const suppressScrollSpyRef = useRef(false);
  const fileDrop = useOsFileDropHandlers({
    onOsFileDrop: async (event) => {
      await importDroppedOsFilesIntoCurrentView(event);
    },
  });

  useEffect(() => {
    const win = Zotero.getMainWindow();
    if (!win) {
      return;
    }
    const timer = win.setTimeout(() => {
      void maybeShowGalleryTour(win, viewKey);
    }, 500);
    return () => win.clearTimeout(timer);
  }, [viewKey]);
  const { tagGroups, untaggedItems } = useCollectionTagGroups(
    syllabusItems,
    includeAutomaticTags,
  );
  const { typeGroups } = useCollectionItemTypeGroups(syllabusItems);
  const { creatorGroups, uncreditedItems } =
    useCollectionCreatorGroups(syllabusItems);
  const {
    root: unfilteredSubcollectionRoot,
    resolveItems: resolveSubcollectionItems,
  } = useSubcollectionTree(collectionIdOrZero);
  const subcollectionRoot = useMemo(
    () => filterSubcollectionNode(unfilteredSubcollectionRoot, matchingIds),
    [unfilteredSubcollectionRoot, matchingIds],
  );
  const magazineClassDesks = useMemo((): MagazineDeskInput[] => {
    if (!isSyllabus) {
      return [];
    }
    const desks: MagazineDeskInput[] = [];
    for (const group of classGroups) {
      const itemIds: number[] = [];
      const seen = new Set<number>();
      for (const { item } of group.itemAssignments) {
        if (seen.has(item.id)) {
          continue;
        }
        seen.add(item.id);
        itemIds.push(item.id);
      }
      if (itemIds.length === 0) {
        continue;
      }
      const key = String(group.classNumber ?? "unnumbered");
      desks.push({
        id: `class-${key}`,
        title: classNavLabel(
          collectionIdOrZero,
          group.classNumber,
          syllabusMetadata,
        ),
        itemIds,
      });
    }
    if (furtherReadingItems.length > 0) {
      desks.push({
        id: "further-reading",
        title: getString("further-reading-heading"),
        itemIds: furtherReadingItems.map((entry) => entry.item.id),
      });
    }
    return desks;
  }, [
    classGroups,
    collectionIdOrZero,
    furtherReadingItems,
    isSyllabus,
    syllabusMetadata,
  ]);
  const emptyMessage = isFiltered
    ? getString("gallery-empty-filtered")
    : getString("gallery-empty");
  const showReadingListEmpty =
    !isFiltered &&
    isCollectionScope &&
    !isPinnedFolder &&
    syllabusItems.length === 0;
  const handleAddItems = useCallback(() => {
    void pickAndAddItemsToCollection(collectionIdOrZero).catch((err) => {
      ztoolkit.log("Error adding items to collection:", err);
    });
  }, [collectionIdOrZero]);
  const readingListEmptyState = (
    <div
      className="in-[.print]:hidden mb-2 rounded-lg border border-quinary bg-quinary/40 p-6 space-y-3"
      data-tour="gallery-empty-state"
    >
      <div className="text-xl font-semibold text-primary">
        {getString("gallery-empty-title")}
      </div>
      <p className="text-secondary text-base m-0">
        {getString("gallery-empty-desc")}
      </p>
      {canAddReading ? (
        <div className="pt-1">
          <AddReadingButton
            label={getString("gallery-add-items")}
            title={getString("gallery-add-readings-aria")}
            ariaLabel={getString("gallery-add-readings-aria")}
            onClick={() => {
              void pickAndAddItemsToCollection(collectionIdOrZero, {
                openLibraryRoot: true,
              }).catch((err) => {
                ztoolkit.log("Error adding items to collection:", err);
              });
            }}
            className="justify-start p-0"
          />
        </div>
      ) : null}
    </div>
  );

  /* When Annotations mode hides items without annotations, also hide groups
     (and subcollection branches) that then have nothing left to show. */
  const hideEmptyAnnotationGroups =
    layout === "annotations" && !showItemsWithoutAnnotations;
  const allItemsForAnnotationFilter = useMemo(
    () => syllabusItems.map(({ zoteroItem }) => zoteroItem),
    [syllabusItems],
  );
  const annotatedItemIds = useItemIdsWithAnnotations(
    allItemsForAnnotationFilter,
    hideEmptyAnnotationGroups,
  );
  const annotationColors = useExistingAnnotationColors(
    layout === "annotations" ? allItemsForAnnotationFilter : [],
  );
  const visibleTypeGroups = useMemo(() => {
    if (!hideEmptyAnnotationGroups) {
      return typeGroups;
    }
    // Still loading annotation membership — show all groups rather than blank (#53).
    if (!annotatedItemIds) {
      return typeGroups;
    }
    return typeGroups
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => annotatedItemIds.has(item.id)),
      }))
      .filter((group) => group.items.length > 0);
  }, [typeGroups, hideEmptyAnnotationGroups, annotatedItemIds]);

  const visibleCreatorGroups = useMemo(() => {
    if (!hideEmptyAnnotationGroups) {
      return creatorGroups;
    }
    if (!annotatedItemIds) {
      return creatorGroups;
    }
    return creatorGroups
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => annotatedItemIds.has(item.id)),
      }))
      .filter((group) => group.items.length > 0);
  }, [creatorGroups, hideEmptyAnnotationGroups, annotatedItemIds]);

  const visibleUncreditedItems = useMemo(() => {
    if (!hideEmptyAnnotationGroups) {
      return uncreditedItems;
    }
    if (!annotatedItemIds) {
      return uncreditedItems;
    }
    return uncreditedItems.filter((item) => annotatedItemIds.has(item.id));
  }, [uncreditedItems, hideEmptyAnnotationGroups, annotatedItemIds]);

  const visibleTagGroups = useMemo(() => {
    if (!hideEmptyAnnotationGroups) {
      return tagGroups;
    }
    if (!annotatedItemIds) {
      return tagGroups;
    }
    return tagGroups
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => annotatedItemIds.has(item.id)),
      }))
      .filter((group) => group.items.length > 0);
  }, [tagGroups, hideEmptyAnnotationGroups, annotatedItemIds]);

  const visibleUntaggedItems = useMemo(() => {
    if (!hideEmptyAnnotationGroups) {
      return untaggedItems;
    }
    if (!annotatedItemIds) {
      return untaggedItems;
    }
    return untaggedItems.filter((item) => annotatedItemIds.has(item.id));
  }, [untaggedItems, hideEmptyAnnotationGroups, annotatedItemIds]);

  const visibleSubcollectionRoot = useMemo(() => {
    if (!hideEmptyAnnotationGroups) {
      return subcollectionRoot;
    }
    if (!annotatedItemIds) {
      return subcollectionRoot;
    }
    if (!subcollectionRoot) {
      return null;
    }
    return pruneSubcollectionByAnnotatedIds(
      subcollectionRoot,
      annotatedItemIds,
    );
  }, [subcollectionRoot, hideEmptyAnnotationGroups, annotatedItemIds]);

  const visibleFlatItems = useMemo(() => {
    const items = syllabusItems.map(({ zoteroItem }) => zoteroItem);
    if (!hideEmptyAnnotationGroups) {
      return items;
    }
    if (!annotatedItemIds) {
      return items;
    }
    return items.filter((item) => annotatedItemIds.has(item.id));
  }, [syllabusItems, hideEmptyAnnotationGroups, annotatedItemIds]);
  const mainFlatItems = useMemo(
    () => itemsWithoutDone(visibleFlatItems, doneKeySet),
    [visibleFlatItems, doneKeySet],
  );
  const doneFlatItems = useMemo(
    () => itemsMostRecentlyDone(visibleFlatItems, doneKeys),
    [visibleFlatItems, doneKeys],
  );
  const splittingDone = doneFlatItems.length > 0;

  const navGroups = useMemo((): GalleryNavGroup[] => {
    if (boardMode || preferPersonalSort || effectiveGroupBy === "none") {
      return [];
    }
    if (effectiveGroupBy === "type") {
      return visibleTypeGroups.map(({ itemType, label }) => ({
        id: `type-${itemType}`,
        label,
        icon: { kind: "item-type", itemType },
      }));
    }
    if (effectiveGroupBy === "creator") {
      const groups: GalleryNavGroup[] = visibleCreatorGroups.map(
        ({ label }, index) => ({
          id: `creator-${index}`,
          label,
          icon: { kind: "creator" },
        }),
      );
      if (visibleUncreditedItems.length > 0) {
        groups.push({
          id: "uncredited",
          label: getString("gallery-uncredited"),
          icon: { kind: "uncredited" },
        });
      }
      return groups;
    }
    if (effectiveGroupBy === "tags") {
      const groups: GalleryNavGroup[] = visibleTagGroups.map(
        ({ tag }, index) => ({
          id: `tag-${index}`,
          label: tag,
          icon: { kind: "tag" },
        }),
      );
      if (visibleUntaggedItems.length > 0) {
        groups.push({
          id: "untagged",
          label: getString("gallery-untagged"),
          icon: { kind: "untagged" },
        });
      }
      return groups;
    }
    if (effectiveGroupBy === "subcollections") {
      if (
        !visibleSubcollectionRoot ||
        !subtreeHasContent(visibleSubcollectionRoot)
      ) {
        return [];
      }
      return flattenSubcollectionNavGroups(
        visibleSubcollectionRoot,
        getString("gallery-in-this-collection"),
      );
    }
    return [];
  }, [
    boardMode,
    effectiveGroupBy,
    preferPersonalSort,
    visibleCreatorGroups,
    visibleSubcollectionRoot,
    visibleTagGroups,
    visibleTypeGroups,
    visibleUncreditedItems,
    visibleUntaggedItems,
  ]);

  const updateActiveFromScroll = useCallback(() => {
    if (suppressScrollSpyRef.current) {
      return;
    }
    const container = pageRef.current;
    const sticky = stickyRef.current;
    if (!container) {
      return;
    }
    const sections = Array.from(
      container.querySelectorAll("[data-gallery-group]"),
      (el) => el as HTMLElement,
    );
    if (sections.length === 0) {
      setActiveGroupId(null);
      return;
    }
    const activationLine = sticky
      ? sticky.getBoundingClientRect().bottom
      : container.getBoundingClientRect().top;
    const nextId = findActiveGalleryGroupId(
      sections.map((section) => ({
        id: section.dataset.galleryGroup || "",
        top: section.getBoundingClientRect().top,
      })),
      activationLine,
    );
    setActiveGroupId(nextId);
  }, []);

  useEffect(() => {
    const container = pageRef.current;
    if (!container || navGroups.length === 0) {
      return;
    }
    const onScroll = () => updateActiveFromScroll();
    const onScrollEnd = () => {
      suppressScrollSpyRef.current = false;
      updateActiveFromScroll();
    };
    container.addEventListener("scroll", onScroll, { passive: true });
    container.addEventListener("scrollend", onScrollEnd);
    updateActiveFromScroll();
    return () => {
      container.removeEventListener("scroll", onScroll);
      container.removeEventListener("scrollend", onScrollEnd);
    };
  }, [navGroups, updateActiveFromScroll]);

  useLayoutEffect(() => {
    const strip = pillsRef.current;
    if (!strip || !activeGroupId) {
      return;
    }
    const pill = strip.querySelector<HTMLElement>(
      `[data-gallery-group-pill="${activeGroupId}"]`,
    );
    if (pill) {
      scrollChildIntoNearestHorizontal(strip, pill);
    }
  }, [activeGroupId]);

  const handleSelectGroup = useCallback(
    (id: string) => {
      const container = pageRef.current;
      const sticky = stickyRef.current;
      if (!container) {
        return;
      }
      const section = container.querySelector<HTMLElement>(
        `[data-gallery-group="${id}"]`,
      );
      if (!section) {
        return;
      }
      suppressScrollSpyRef.current = true;
      setActiveGroupId(id);
      scrollElementBelowSticky(container, section, sticky);
      const win = Zotero.getMainWindow();
      win.setTimeout(() => {
        suppressScrollSpyRef.current = false;
        updateActiveFromScroll();
      }, 650);
    },
    [updateActiveFromScroll],
  );

  const selectGalleryItem = useCallback((item: Zotero.Item) => {
    try {
      const pane = ztoolkit.getGlobal("ZoteroPane");
      pane.selectItem(item.id);
    } catch (err) {
      ztoolkit.log("Error selecting gallery item:", err);
    }
  }, []);

  const handleClick = useCallback(
    (item: Zotero.Item, e: JSX.TargetedMouseEvent<HTMLElement>) => {
      handleIdentifierClick(item, undefined, e);
    },
    [handleIdentifierClick],
  );

  const handleDoubleClick = useCallback((item: Zotero.Item) => {
    openItemBestAttachment(item);
  }, []);

  const handleContextMenu = useCallback(
    (item: Zotero.Item, e: JSX.TargetedMouseEvent<HTMLElement>) => {
      void openZoteroItemContextMenu(item, e);
    },
    [],
  );

  const handleGalleryKeyDown = useCallback(
    (event: Event) => {
      const e = event as KeyboardEvent;
      if (!shouldCaptureCustomViewKeyboard(e)) {
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) {
        return;
      }

      if (e.key === "Escape") {
        const {
          selectedItemIds: selected,
          selectedIdentifiers: identifiers,
          clearSelection: clear,
        } = navStateRef.current;
        if ((selected?.length ?? 0) === 0 && identifiers.size === 0) {
          return;
        }
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === "function") {
          e.stopImmediatePropagation();
        }
        clear();
        return;
      }

      const container = pageRef.current;
      if (!container) {
        return;
      }
      const els = getGalleryNavElements(container);
      if (els.length === 0) {
        return;
      }

      const isEnter = e.key === "Enter";
      const isContextMenu = isItemContextMenuKey(e);
      const navKey = parseGalleryNavKey(e.key);
      if (!navKey && !isEnter && !isContextMenu) {
        return;
      }

      const { selectedItemIds: selected } = navStateRef.current;
      const currentIndex = getActiveGalleryIndex(
        els,
        selected,
        e.target,
        navKey ?? "down",
      );

      if (isEnter || isContextMenu) {
        const currentEl = currentIndex >= 0 ? els[currentIndex] : null;
        const itemId = Number(currentEl?.dataset.itemId);
        const item = itemId
          ? getCachedItem(itemId) || Zotero.Items.get(itemId)
          : null;
        if (!item || !currentEl) {
          return;
        }
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === "function") {
          e.stopImmediatePropagation();
        }
        if (isContextMenu) {
          void openZoteroItemContextMenu(item, e, currentEl);
          return;
        }
        handleDoubleClick(item);
        return;
      }

      if (!navKey) {
        return;
      }

      const rects = els.map((el) => {
        const rect = el.getBoundingClientRect();
        return {
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        };
      });
      const currentRect = currentIndex >= 0 ? rects[currentIndex] : null;
      const pageRows = currentRect
        ? Math.max(
            1,
            Math.floor(container.clientHeight / currentRect.height) - 1,
          )
        : 1;
      const nextIndex = findGalleryNavIndex(rects, currentIndex, navKey, {
        pageRows,
      });
      if (nextIndex < 0 || nextIndex === currentIndex) {
        if (currentIndex < 0) {
          return;
        }
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === "function") {
          e.stopImmediatePropagation();
        }
        return;
      }

      const nextEl = els[nextIndex];
      const itemId = Number(nextEl?.dataset.itemId);
      const item = itemId
        ? getCachedItem(itemId) || Zotero.Items.get(itemId)
        : null;
      if (!item) {
        return;
      }

      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === "function") {
        e.stopImmediatePropagation();
      }

      nextEl.scrollIntoView({ block: "nearest", inline: "nearest" });
      if (typeof nextEl.focus === "function") {
        nextEl.focus({ preventScroll: true });
      }
      selectGalleryItem(item);
    },
    [handleDoubleClick, selectGalleryItem],
  );

  useEffect(() => {
    const win = Zotero.getMainWindow();
    const root = pageRef.current;
    const doc = root?.ownerDocument ?? win?.document ?? document;
    const view = doc.defaultView ?? win;

    const onOutsidePointer = (event: Event) => {
      const {
        selectedItemIds: selected,
        selectedIdentifiers: identifiers,
        clearSelection: clear,
      } = navStateRef.current;
      if ((selected?.length ?? 0) === 0 && identifiers.size === 0) {
        return;
      }
      if (!shouldClearSelectionOnPointer(event)) {
        return;
      }
      clear();
    };

    view?.addEventListener("keydown", handleGalleryKeyDown, true);
    doc.addEventListener("keydown", handleGalleryKeyDown, true);
    root?.addEventListener("keydown", handleGalleryKeyDown);
    root?.addEventListener("pointerdown", onOutsidePointer, true);
    root?.addEventListener("mousedown", onOutsidePointer, true);
    return () => {
      view?.removeEventListener("keydown", handleGalleryKeyDown, true);
      doc.removeEventListener("keydown", handleGalleryKeyDown, true);
      root?.removeEventListener("keydown", handleGalleryKeyDown);
      root?.removeEventListener("pointerdown", onOutsidePointer, true);
      root?.removeEventListener("mousedown", onOutsidePointer, true);
    };
  }, [handleGalleryKeyDown]);

  useLayoutEffect(() => {
    const container = pageRef.current;
    if (!container) {
      return;
    }
    const els = getGalleryNavElements(container);
    const selected = new Set(selectedItemIds ?? []);
    const tabStop =
      els.find((el) => selected.has(Number(el.dataset.itemId))) ?? els[0];
    for (const el of els) {
      el.tabIndex = el === tabStop ? 0 : -1;
    }
  }, [
    selectedItemIds,
    layout,
    boardMode,
    effectiveGroupBy,
    syllabusItems,
    splittingDone,
  ]);

  const readerChromeForItems = (
    items: Zotero.Item[],
  ): Map<number, ReadingTileChrome> | undefined => {
    if (!readerMode || !collectionIdOrZero) {
      return undefined;
    }
    return chromeByItemIdFromAssignments(
      collectionIdOrZero,
      items.map((item) => ({ item })),
      { readerMode: true },
    );
  };

  /** Personal reading order when selected; otherwise field sort (default A–Z). */
  const orderGalleryItems = (items: Zotero.Item[]): Zotero.Item[] => {
    const unique = uniqueItems(items);
    if (preferPersonalSort) {
      return applyPersonalReadingOrder(unique, personalOrderKeys);
    }
    return sortItems(unique, sortBy);
  };

  const renderCovers = (items: Zotero.Item[], keyPrefix: string) => {
    const chromeByItemId = readerChromeForItems(items);
    return (
      <div className="syllabus-gallery-grid">
        {orderGalleryItems(items).map((item) => (
          <GalleryTile
            key={`${keyPrefix}-${item.id}`}
            item={item}
            collectionId={collectionIdOrZero}
            showGalleryNote={showGalleryNotes}
            selected={selectedItemIds?.includes(item.id) || false}
            chrome={chromeByItemId?.get(item.id)}
            onClick={handleClick}
            onDoubleClick={handleDoubleClick}
            onContextMenu={handleContextMenu}
          />
        ))}
      </div>
    );
  };

  const renderAnnotations = (
    items: Zotero.Item[],
    keyPrefix: string,
    chromeByItemId?: ReadonlyMap<number, ReadingTileChrome> | null,
    streamOrder = 0,
  ) => {
    const ordered = orderGalleryItems(items);
    return (
      <GalleryAnnotationsSection
        items={ordered}
        keyPrefix={keyPrefix}
        sortBy="auto"
        collectionId={collectionIdOrZero}
        selectedItemIds={selectedItemIds}
        showItemsWithoutAnnotations={showItemsWithoutAnnotations}
        showGalleryNote={showGalleryNotes}
        chromeByItemId={chromeByItemId ?? readerChromeForItems(ordered)}
        colorFilterScope={viewKey}
        streamOrder={streamOrder}
        onClick={handleClick}
        onDoubleClick={handleDoubleClick}
        onContextMenu={handleContextMenu}
      />
    );
  };

  const renderCards = (items: Zotero.Item[], keyPrefix: string) => (
    <div
      className={twMerge(
        "syllabus-gallery-cards flex flex-col",
        density !== "expanded" ? "gap-2" : "gap-4",
      )}
    >
      {orderGalleryItems(items).map((item) => (
        <SlimSyllabusItemCard
          key={`${keyPrefix}-${item.id}`}
          item={item}
          collectionId={collectionIdOrZero}
          keyPrefix={keyPrefix}
          density={density}
          readerMode={readerMode}
          showGalleryNote={showGalleryNotes}
          selectedIdentifiers={selectedIdentifiers}
          selectedItemIds={selectedItemIds}
          onIdentifierClick={handleIdentifierClick}
          onContextMenu={handleContextMenu}
        />
      ))}
    </div>
  );

  const renderMagazine = (
    items: Zotero.Item[],
    keyPrefix: string,
    template = magazineSectionTemplate(0),
  ) => {
    const ordered = orderGalleryItems(items);
    return (
      <MagazineItems
        items={ordered}
        keyPrefix={keyPrefix}
        sortBy="auto"
        template={template}
        packing={magazinePacking}
        collectionId={collectionIdOrZero}
        showGalleryNote={showGalleryNotes}
        selectedItemIds={selectedItemIds}
        onClick={handleClick}
        onDoubleClick={handleDoubleClick}
        onContextMenu={handleContextMenu}
        chromeByItemId={readerChromeForItems(ordered)}
      />
    );
  };

  let magazineSectionIndex = 0;
  let annotationStreamIndex = 0;
  const renderItems = (items: Zotero.Item[], keyPrefix: string) => {
    if (layout === "card") {
      return renderCards(items, keyPrefix);
    }
    if (layout === "magazine") {
      return renderMagazine(
        items,
        keyPrefix,
        magazineSectionTemplate(magazineSectionIndex++),
      );
    }
    if (layout === "annotations") {
      return renderAnnotations(
        items,
        keyPrefix,
        undefined,
        annotationStreamIndex++,
      );
    }
    return renderCovers(items, keyPrefix);
  };

  const renderPersonalOrderBody = () => {
    if (!collectionId) {
      return null;
    }
    // While annotation membership loads, still show the reading-order list
    // (possibly unfiltered) instead of a blank page (#53).
    if (visibleFlatItems.length === 0) {
      return showReadingListEmpty ? (
        readingListEmptyState
      ) : (
        <p className="text-secondary text-lg">{emptyMessage}</p>
      );
    }
    const listClass =
      layout === "card"
        ? twMerge(
            "syllabus-gallery-cards flex flex-col",
            density !== "expanded" ? "gap-2" : "gap-4",
          )
        : layout === "cover"
          ? "syllabus-gallery-grid"
          : undefined;
    return (
      <PersonalOrderGallery
        items={splittingDone ? mainFlatItems : visibleFlatItems}
        doneItems={splittingDone ? doneFlatItems : undefined}
        orderKeys={personalOrderKeys}
        collectionId={collectionId}
        className={listClass}
        modifiers={
          layout === "card" ? PERSONAL_ORDER_CARD_MODIFIERS : undefined
        }
        onReorder={commitReadingOrder}
        selectedItemIds={selectedItemIds}
        renderItem={(item) => {
          const chrome = readerChromeForItems([item])?.get(item.id);
          if (layout === "card") {
            return (
              <SlimSyllabusItemCard
                item={item}
                collectionId={collectionIdOrZero}
                keyPrefix="personal"
                density={density}
                readerMode={readerMode}
                showGalleryNote={showGalleryNotes}
                selectedIdentifiers={selectedIdentifiers}
                selectedItemIds={selectedItemIds}
                onIdentifierClick={handleIdentifierClick}
                onContextMenu={handleContextMenu}
              />
            );
          }
          if (layout === "magazine") {
            return (
              <MagazineItems
                items={[item]}
                keyPrefix={`personal-${item.id}`}
                sortBy="personalOrder"
                template={magazineSectionTemplate(0)}
                packing={magazinePacking}
                collectionId={collectionIdOrZero}
                showGalleryNote={showGalleryNotes}
                selectedItemIds={selectedItemIds}
                onClick={handleClick}
                onDoubleClick={handleDoubleClick}
                onContextMenu={handleContextMenu}
                chromeByItemId={
                  chrome ? new Map([[item.id, chrome]]) : undefined
                }
              />
            );
          }
          if (layout === "annotations") {
            return (
              <GalleryAnnotationsSection
                items={[item]}
                keyPrefix={`personal-${item.id}`}
                sortBy="personalOrder"
                collectionId={collectionIdOrZero}
                selectedItemIds={selectedItemIds}
                showItemsWithoutAnnotations={showItemsWithoutAnnotations}
                showGalleryNote={showGalleryNotes}
                chromeByItemId={
                  chrome ? new Map([[item.id, chrome]]) : undefined
                }
                colorFilterScope={viewKey}
                onClick={handleClick}
                onDoubleClick={handleDoubleClick}
                onContextMenu={handleContextMenu}
              />
            );
          }
          return (
            <GalleryTile
              item={item}
              collectionId={collectionIdOrZero}
              showGalleryNote={showGalleryNotes}
              selected={selectedItemIds?.includes(item.id) || false}
              chrome={chrome}
              onClick={handleClick}
              onDoubleClick={handleDoubleClick}
              onContextMenu={handleContextMenu}
            />
          );
        }}
      />
    );
  };

  const sortBoardItems = useCallback(
    (items: Zotero.Item[]) => sortItems(uniqueItems(items), sortBy),
    [sortBy],
  );
  const boardItems = useMemo(
    () =>
      sortBoardItems(visibleFlatItems.filter((item) => !isClassNoteItem(item))),
    [sortBoardItems, visibleFlatItems],
  );

  const renderAddItemsButton = (className?: string) => (
    <AddReadingButton
      className={className}
      label={getString("gallery-add-items")}
      title={getString("gallery-add-readings-aria")}
      ariaLabel={getString("gallery-add-readings-aria")}
      onClick={handleAddItems}
    />
  );

  const renderBoardBody = () => {
    if (collectionId == null) {
      return null;
    }
    if (showReadingListEmpty && boardLanes.source === "tags") {
      return readingListEmptyState;
    }
    return (
      <GalleryBoard
        collectionId={collectionId}
        libraryID={libraryID}
        lanesConfig={boardLanes}
        onLanesConfig={setBoardLanes}
        items={boardItems}
        subcollectionRoot={subcollectionRoot}
        resolveItems={resolveSubcollectionItems}
        sortItems={sortBoardItems}
        doneKeys={
          readerMode && !boardCheckboxesHidden ? doneKeySet : EMPTY_DONE_KEYS
        }
        editable={canAddReading}
        selectedItemIds={selectedItemIds}
        renderCard={(item: Zotero.Item) => (
          <SlimSyllabusItemCard
            item={item}
            collectionId={collectionIdOrZero}
            keyPrefix="board"
            density={density}
            compactAttachments
            readerMode={readerMode && !boardCheckboxesHidden}
            showGalleryNote={showGalleryNotes}
            selectedIdentifiers={selectedIdentifiers}
            selectedItemIds={selectedItemIds}
            onIdentifierClick={handleIdentifierClick}
            onContextMenu={handleContextMenu}
          />
        )}
        footer={
          canAddReading && !showReadingListEmpty
            ? renderAddItemsButton()
            : undefined
        }
      />
    );
  };

  const isAnnotationsLayout = !boardMode && layout === "annotations";

  const page = (
    <div
      className={twMerge(
        "syllabus-page h-full flex flex-col min-h-0 overflow-hidden bg-background focus:outline-none relative",
        boardMode && "syllabus-gallery-layout-board",
        !boardMode && layout === "card" && "syllabus-gallery-layout-card",
        !boardMode && layout === "magazine" && "syllabus-magazine-page",
        isAnnotationsLayout && "syllabus-gallery-annotations-page",
        density !== "expanded" && `density-${density}`,
        fileDrop.isDraggingFile && "file-drag-over",
      )}
      data-item-density={density}
      dir={getUiDir()}
      onDragEnter={fileDrop.onDragEnter}
      onDragOver={fileDrop.onDragOver}
      onDragLeave={fileDrop.onDragLeave}
      onDrop={fileDrop.onDrop}
    >
      <div
        ref={pageRef}
        tabIndex={-1}
        className="syllabus-gallery-scroller flex-1 min-h-0 overflow-y-auto overflow-x-hidden focus:outline-none"
      >
        <OsFileDropOverlay visible={fileDrop.isDraggingFile} />
        <div className="syllabus-gallery-scroll-content pb-10">
          <div
            ref={stickyRef}
            className={twMerge(
              "syllabus-gallery-sticky sticky top-0 z-40 bg-background",
              isZotero8OrLater() ? "md:pt-8 pt-6" : "pt-8",
            )}
          >
            <div className="px-6">
              <GalleryPageHeader
                title={title || getString("untitled")}
                header={header}
                groupBy={effectiveGroupBy}
                onGroupBy={setGroupBy}
                groupByGlobal={groupByGlobal}
                groupByLocked={preferPersonalSort}
                showSubcollections={allowSubcollections}
                showPersonalOrderSort={
                  isCollectionScope && personalOrderAvailable
                }
                showCheckboxes={isCollectionScope && !boardCheckboxesHidden}
                readerMode={readerMode}
                onReaderMode={setReaderMode}
                readerModeGlobal={readerModeGlobal}
                showNotesControl={isCollectionScope}
                showNotes={showGalleryNotes}
                onShowNotes={setShowGalleryNotes}
                showNotesGlobal={showGalleryNotesGlobal}
                showSeparateDone={isCollectionScope}
                separateDone={separateDone}
                onSeparateDone={setSeparateDone}
                separateDoneGlobal={separateDoneGlobal}
                sortBy={sortBy}
                onSortBy={setSortBy}
                sortByGlobal={sortByGlobal}
                layout={boardMode ? "board" : layout}
                onLayout={setLayout}
                layoutGlobal={layoutGlobal}
                showBoardLayout={isCollectionScope && collectionId != null}
                boardLanes={boardLanes}
                onBoardLanes={setBoardLanes}
                boardLanesGlobal={boardLanesGlobal}
                magazinePacking={magazinePacking}
                onMagazinePacking={setMagazinePacking}
                magazinePackingGlobal={magazinePackingGlobal}
                showItemsWithoutAnnotations={showItemsWithoutAnnotations}
                onShowItemsWithoutAnnotations={setShowItemsWithoutAnnotations}
                showEmptyGlobal={showEmptyGlobal}
                includeAutomaticTags={includeAutomaticTags}
                onIncludeAutomaticTags={setIncludeAutomaticTags}
                includeAutomaticTagsGlobal={includeAutomaticTagsGlobal}
                annotationColors={annotationColors}
                colorFilterScope={viewKey}
                libraryID={libraryID}
                navGroups={preferPersonalSort ? [] : navGroups}
                activeGroupId={activeGroupId}
                onSelectGroup={handleSelectGroup}
                pillsRef={pillsRef}
                showSaveMenu={isCollectionScope}
                onPublish={() => void handlePublish(false)}
                hasClassNotes={hasClassNotes}
              />
              {isCollectionScope ? (
                <div className="mt-2">
                  <PublishStatusBanner
                    status={publishStatus}
                    publishedUrl={publishedUrl}
                    onOpen={(url) => Zotero.launchURL(url)}
                    onCopy={(url) => copyStringToClipboard(url)}
                    onSync={() => void handlePublish(true)}
                    onUnpublish={() => void handleUnpublish()}
                    onDismissStatus={() => {
                      if (publishKey) {
                        setPublishStatus(publishKey, { kind: "idle" });
                      }
                    }}
                  />
                </div>
              ) : null}
              {isCollectionScope ? (
                <div className="syllabus-collection-description mt-3">
                  <TextInput
                    elementType="textarea"
                    initialValue={galleryDescription}
                    onSave={(value) => {
                      if (collectionId == null) return;
                      void setPersonalReadingOrderDescription(
                        collectionId,
                        value,
                      );
                    }}
                    className="w-full px-0! mx-0! text-primary"
                    placeholder={getString("placeholder-add-description")}
                    emptyBehavior="delete"
                    fieldSizing="content"
                  />
                </div>
              ) : null}
            </div>
          </div>
          <GalleryViewportProvider rootRef={pageRef}>
            <div
              className={twMerge(
                "syllabus-gallery-body pt-4",
                // Feed stays in the content measure; the page-level batch bar
                // is full-width outside this wrapper.
                !boardMode &&
                  (layout === "card" ||
                    layout === "annotations" ||
                    layout === "magazine")
                  ? "container-padded"
                  : "px-6",
              )}
            >
              {boardMode ? renderBoardBody() : null}

              {!boardMode && personalOrderMode
                ? renderPersonalOrderBody()
                : null}

              {!boardMode &&
                !personalOrderMode &&
                (() => {
                  const browseBody = (
                    <>
                      {showReadingListEmpty ? (
                        readingListEmptyState
                      ) : (
                        <>
                          {effectiveGroupBy === "none" &&
                            (visibleFlatItems.length === 0 ? (
                              <p className="text-secondary text-lg">
                                {emptyMessage}
                              </p>
                            ) : (
                              renderItems(visibleFlatItems, "all")
                            ))}

                          {effectiveGroupBy === "auto" &&
                            (syllabusItems.length === 0 ? (
                              <p className="text-secondary text-lg">
                                {emptyMessage}
                              </p>
                            ) : (
                              <MagazineHome
                                items={orderGalleryItems(
                                  syllabusItems.map(
                                    ({ zoteroItem }) => zoteroItem,
                                  ),
                                )}
                                tagGroups={tagGroups}
                                classDesks={magazineClassDesks}
                                subcollectionRoot={subcollectionRoot}
                                sortBy="auto"
                                packing={magazinePacking}
                                selectedItemIds={selectedItemIds}
                                onClick={handleClick}
                                onDoubleClick={handleDoubleClick}
                                onContextMenu={handleContextMenu}
                              />
                            ))}

                          {effectiveGroupBy === "type" &&
                            (visibleTypeGroups.length === 0 ? (
                              <p className="text-secondary text-lg">
                                {emptyMessage}
                              </p>
                            ) : (
                              visibleTypeGroups.map(
                                ({ itemType, label, items }) => (
                                  <section
                                    key={itemType}
                                    className="syllabus-gallery-section"
                                    data-gallery-group={`type-${itemType}`}
                                  >
                                    <GalleryGroupHeading
                                      icon={{ kind: "item-type", itemType }}
                                    >
                                      {label}
                                    </GalleryGroupHeading>
                                    {renderItems(items, `type-${itemType}`)}
                                  </section>
                                ),
                              )
                            ))}

                          {effectiveGroupBy === "creator" &&
                            (visibleCreatorGroups.length === 0 &&
                            visibleUncreditedItems.length === 0 ? (
                              <p className="text-secondary text-lg">
                                {emptyMessage}
                              </p>
                            ) : (
                              <>
                                {visibleCreatorGroups.map(
                                  ({ key, label, items }, index) => (
                                    <section
                                      key={key}
                                      className="syllabus-gallery-section"
                                      data-gallery-group={`creator-${index}`}
                                    >
                                      <GalleryGroupHeading
                                        icon={{ kind: "creator" }}
                                      >
                                        {label}
                                      </GalleryGroupHeading>
                                      {renderItems(items, `creator-${key}`)}
                                    </section>
                                  ),
                                )}
                                {visibleUncreditedItems.length > 0 && (
                                  <section
                                    className="syllabus-gallery-section"
                                    data-gallery-group="uncredited"
                                  >
                                    <GalleryGroupHeading
                                      icon={{ kind: "uncredited" }}
                                    >
                                      {getString("gallery-uncredited")}
                                    </GalleryGroupHeading>
                                    <p className="syllabus-gallery-class-description">
                                      {getString("gallery-uncredited-desc")}
                                    </p>
                                    {renderItems(
                                      visibleUncreditedItems,
                                      "uncredited",
                                    )}
                                  </section>
                                )}
                              </>
                            ))}

                          {effectiveGroupBy === "tags" &&
                            (visibleTagGroups.length === 0 &&
                            visibleUntaggedItems.length === 0 ? (
                              <p className="text-secondary text-lg">
                                {emptyMessage}
                              </p>
                            ) : (
                              <>
                                {visibleTagGroups.map(
                                  ({ tag, items }, index) => (
                                    <section
                                      key={tag}
                                      className="syllabus-gallery-section"
                                      data-gallery-group={`tag-${index}`}
                                    >
                                      <GalleryGroupHeading
                                        icon={{ kind: "tag" }}
                                      >
                                        {tag}
                                      </GalleryGroupHeading>
                                      {renderItems(items, `tag-${tag}`)}
                                    </section>
                                  ),
                                )}
                                {visibleUntaggedItems.length > 0 && (
                                  <section
                                    className="syllabus-gallery-section"
                                    data-gallery-group="untagged"
                                  >
                                    <GalleryGroupHeading
                                      icon={{ kind: "untagged" }}
                                    >
                                      {getString("gallery-untagged")}
                                    </GalleryGroupHeading>
                                    <p className="syllabus-gallery-class-description">
                                      {getString("gallery-untagged-desc")}
                                    </p>
                                    {renderItems(
                                      visibleUntaggedItems,
                                      "untagged",
                                    )}
                                  </section>
                                )}
                              </>
                            ))}

                          {effectiveGroupBy === "subcollections" &&
                            (!visibleSubcollectionRoot ||
                            !subtreeHasContent(visibleSubcollectionRoot) ? (
                              <p className="text-secondary text-lg">
                                {isFiltered
                                  ? emptyMessage
                                  : getString("gallery-empty-subcollections")}
                              </p>
                            ) : (
                              <GallerySubcollectionSection
                                node={visibleSubcollectionRoot}
                                depth={0}
                                isRoot
                                resolveItems={resolveSubcollectionItems}
                                renderItems={renderItems}
                              />
                            ))}
                        </>
                      )}
                    </>
                  );
                  if (
                    !personalOrderAvailable ||
                    !isCollectionScope ||
                    collectionId == null
                  ) {
                    return browseBody;
                  }
                  return (
                    <PersonalOrderCapture
                      items={visibleFlatItems}
                      orderKeys={personalOrderKeys}
                      selectedItemIds={selectedItemIds}
                      modifiers={
                        layout === "card"
                          ? PERSONAL_ORDER_CARD_MODIFIERS
                          : undefined
                      }
                      onCommitOrdered={handlePersonalOrderCaptureCommit}
                    >
                      {browseBody}
                    </PersonalOrderCapture>
                  );
                })()}

              {!boardMode && canAddReading && !showReadingListEmpty
                ? renderAddItemsButton("mt-6")
                : null}
            </div>
          </GalleryViewportProvider>
        </div>
      </div>
      {isAnnotationsLayout ? (
        <div className="syllabus-annotation-batch-dock shrink-0">
          <AnnotationBatchBar libraryID={libraryID} />
        </div>
      ) : null}
    </div>
  );

  return isAnnotationsLayout ? (
    <AnnotationSelectionProvider>{page}</AnnotationSelectionProvider>
  ) : (
    page
  );
}

function subtreeHasContent(node: SubcollectionNode): boolean {
  if (node.itemIds.length > 0) {
    return true;
  }
  return node.children.some(subtreeHasContent);
}

function classNavLabel(
  collectionId: number,
  classNumber: number | null,
  syllabusMetadata: SettingsSyllabusMetadata,
): string {
  if (classNumber == null) {
    return getString("gallery-unnumbered");
  }
  const title = (
    classByNumber(syllabusMetadata, classNumber)?.title || ""
  ).trim();
  if (title) {
    return title;
  }
  const { singularCapitalized } =
    SyllabusManager.getNomenclatureFormatted(collectionId);
  return `${singularCapitalized} ${classNumber}`;
}

export function GalleryGroupIcon({ spec }: { spec: GalleryGroupIconSpec }) {
  if (spec.kind === "item-type") {
    return (
      <span
        className="icon icon-css icon-item-type syllabus-gallery-group-icon"
        data-item-type={spec.itemType}
        aria-hidden="true"
      />
    );
  }
  if (spec.kind === "collection") {
    return (
      <span
        className="icon icon-css icon-collection syllabus-gallery-group-icon"
        aria-hidden="true"
      />
    );
  }
  if (spec.kind === "syllabus" || spec.kind === "class") {
    return (
      <span
        className="icon icon-css icon-syllabus-collection syllabus-gallery-group-icon"
        aria-hidden="true"
      />
    );
  }
  const Icon =
    spec.kind === "creator"
      ? User
      : spec.kind === "uncredited"
        ? UserX
        : spec.kind === "tag"
          ? Tags
          : spec.kind === "untagged"
            ? Tag
            : spec.kind === "collection-root"
              ? FolderOpen
              : BookOpen;
  return (
    <Icon
      className="syllabus-gallery-group-icon"
      strokeWidth={2}
      aria-hidden="true"
    />
  );
}

function GalleryGroupHeading({
  icon,
  children,
  muted = false,
  onOpen,
  openTitle,
}: {
  icon: GalleryGroupIconSpec;
  children: ComponentChildren;
  muted?: boolean;
  /** When set, the heading is a control that opens another collection. */
  onOpen?: () => void;
  openTitle?: string;
}) {
  const className = muted
    ? "syllabus-gallery-section-title-muted"
    : "syllabus-gallery-section-title";
  if (onOpen) {
    return (
      <h2 className={className}>
        <button
          type="button"
          className="syllabus-explorer-collection-link"
          title={openTitle}
          onClick={onOpen}
        >
          <GalleryGroupIcon spec={icon} />
          <span>{children}</span>
        </button>
      </h2>
    );
  }
  return (
    <h2 className={className}>
      <GalleryGroupIcon spec={icon} />
      <span>{children}</span>
    </h2>
  );
}

function filterSubcollectionNode(
  node: SubcollectionNode | null,
  matchingIds: Set<number> | null,
): SubcollectionNode | null {
  if (!node || !matchingIds) {
    return node;
  }
  const next: SubcollectionNode = {
    ...node,
    itemIds: node.itemIds.filter((id) => {
      if (matchingIds.has(id)) {
        return true;
      }
      try {
        return isClassNoteItem(getCachedItem(id));
      } catch {
        return false;
      }
    }),
    children: node.children
      .map((child) => filterSubcollectionNode(child, matchingIds))
      .filter(
        (child): child is SubcollectionNode =>
          child != null && subtreeHasContent(child),
      ),
  };
  return next;
}

/** Keep branches that still have annotated items in this node or any descendant. */
function pruneSubcollectionByAnnotatedIds(
  node: SubcollectionNode,
  annotatedIds: Set<number>,
): SubcollectionNode | null {
  const children = node.children
    .map((child) => pruneSubcollectionByAnnotatedIds(child, annotatedIds))
    .filter((child): child is SubcollectionNode => child != null);
  const itemIds = node.itemIds.filter((id) => annotatedIds.has(id));
  if (itemIds.length === 0 && children.length === 0) {
    return null;
  }
  return { ...node, itemIds, children };
}

function GallerySubcollectionSection({
  node,
  depth,
  isRoot = false,
  resolveItems,
  renderItems,
}: {
  node: SubcollectionNode;
  depth: number;
  isRoot?: boolean;
  resolveItems: (ids: number[]) => Zotero.Item[];
  renderItems: (items: Zotero.Item[], keyPrefix: string) => JSX.Element;
}) {
  const items = resolveItems(node.itemIds);
  const hasContent = subtreeHasContent(node);

  if (!hasContent && !isRoot) {
    return null;
  }

  return (
    <div
      className={twMerge(
        "syllabus-subcollection-box in-[.print]:scheme-light",
        isRoot
          ? "space-y-6"
          : "rounded-lg border border-quinary bg-background p-4 space-y-4",
      )}
      data-collection-id={node.collectionId}
      data-depth={depth}
      data-gallery-group={isRoot ? undefined : `col-${node.collectionId}`}
    >
      {!isRoot && (
        <GalleryGroupHeading
          icon={collectionGroupIconSpec(node.collectionId)}
          openTitle={getString("gallery-open-collection", {
            args: { name: node.name },
          })}
          onOpen={() => selectCollectionInLibrary(node.collectionId)}
        >
          {node.name}
        </GalleryGroupHeading>
      )}

      {isRoot && items.length > 0 && (
        <section
          className="syllabus-gallery-section"
          data-gallery-group={`col-root-${node.collectionId}`}
        >
          <GalleryGroupHeading icon={{ kind: "collection-root" }} muted>
            {getString("gallery-in-this-collection")}
          </GalleryGroupHeading>
          {renderItems(items, `root-${node.collectionId}`)}
        </section>
      )}

      {!isRoot && items.length > 0
        ? renderItems(items, `col-${node.collectionId}`)
        : null}

      {node.children.map((child) => (
        <GallerySubcollectionSection
          key={child.collectionId}
          node={child}
          depth={depth + 1}
          resolveItems={resolveItems}
          renderItems={renderItems}
        />
      ))}
    </div>
  );
}

function gallerySortOptions(
  includePersonalOrder: boolean,
): GallerySegmentOption<GallerySortBy>[] {
  const options: GallerySegmentOption<GallerySortBy>[] = [
    {
      mode: "title",
      label: getString("gallery-sort-az"),
      title: getString("gallery-sort-az-title"),
      Icon: ArrowDownAZ,
    },
  ];
  if (includePersonalOrder) {
    options.push({
      mode: "personalOrder",
      label: getString("gallery-sort-personal-order"),
      title: getString("gallery-sort-personal-order-title"),
      Icon: ListOrdered,
    });
  }
  options.push(
    {
      mode: "date",
      label: getString("gallery-sort-date"),
      title: getString("gallery-sort-date-title"),
      Icon: Calendar,
    },
    {
      mode: "dateAdded",
      label: getString("gallery-sort-date-added"),
      title: getString("gallery-sort-date-added-title"),
      Icon: CalendarPlus,
    },
  );
  return options;
}

function galleryQuoteOrderOptions(): GallerySegmentOption<AnnotationsQuoteOrder>[] {
  return [
    {
      mode: "location",
      label: getString("annotations-quote-order-location"),
      title: getString("annotations-quote-order-location-title"),
      Icon: ListOrdered,
    },
    {
      mode: "dateAdded",
      label: getString("annotations-quote-order-date-added"),
      title: getString("annotations-quote-order-date-added-title"),
      Icon: CalendarPlus,
    },
  ];
}

function galleryGroupByOptions(): GallerySegmentOption<GalleryGroupBy>[] {
  return [
    {
      mode: "none",
      label: getString("gallery-group-none"),
      title: getString("gallery-group-none-title"),
      Icon: LayoutGrid,
    },
    {
      mode: "auto",
      label: getString("gallery-group-auto"),
      title: getString("gallery-group-auto-title"),
      Icon: Sparkles,
    },
    {
      mode: "type",
      label: getString("gallery-group-type"),
      title: getString("gallery-group-type-title"),
      Icon: Shapes,
    },
    {
      mode: "creator",
      label: getString("gallery-group-creator"),
      title: getString("gallery-group-creator-title"),
      Icon: User,
    },
    {
      mode: "tags",
      label: getString("gallery-group-tags"),
      title: getString("gallery-group-tags-title"),
      Icon: Tags,
    },
    {
      mode: "subcollections",
      label: getString("gallery-group-subcollections"),
      title: getString("gallery-group-subcollections-title"),
      Icon: Folder,
    },
  ];
}

function galleryLayoutOptions(
  includeBoard: boolean,
): GallerySegmentOption<GalleryLayout>[] {
  const options: GallerySegmentOption<GalleryLayout>[] = [
    {
      mode: "card",
      label: getString("gallery-layout-card"),
      title: getString("gallery-layout-card-title"),
      Icon: LayoutList,
    },
    {
      mode: "cover",
      label: getString("gallery-layout-cover"),
      title: getString("gallery-layout-cover-title"),
      Icon: Image,
    },
    {
      mode: "annotations",
      label: getString("gallery-layout-annotations"),
      title: getString("gallery-layout-annotations-title"),
      Icon: Highlighter,
    },
    {
      mode: "magazine",
      label: getString("gallery-layout-magazine"),
      title: getString("gallery-layout-magazine-title"),
      Icon: Newspaper,
    },
  ];
  if (includeBoard) {
    options.push({
      mode: "board",
      label: getString("gallery-layout-board"),
      title: getString("gallery-layout-board-title"),
      Icon: Kanban,
    });
  }
  return options;
}

function galleryBoardSourceOptions(): GallerySegmentOption<BoardLaneSource>[] {
  return [
    {
      mode: "tags",
      label: getString("gallery-board-columns-tags"),
      title: getString("gallery-board-columns-tags-title"),
      Icon: Tags,
    },
    {
      mode: "subcollections",
      label: getString("gallery-board-columns-subcollections"),
      title: getString("gallery-board-columns-subcollections-title"),
      Icon: Folder,
    },
  ];
}

function galleryDensityOptions(): GallerySegmentOption<ItemDensity>[] {
  return ITEM_DENSITIES.map((mode) => ({
    mode,
    label: densityLabel(mode),
    title: getString(
      mode === "row"
        ? "page-density-row"
        : mode === "standard"
          ? "page-density-standard"
          : "page-density-expanded",
    ),
    Icon: mode === "row" ? Rows3 : mode === "standard" ? Rows2 : Maximize2,
  }));
}

function currentGalleryOption<T extends string>(
  options: GallerySegmentOption<T>[],
  value: T,
): GallerySegmentOption<T> {
  return options.find((option) => option.mode === value) ?? options[0];
}

function GalleryPageHeader({
  title,
  header,
  groupBy,
  onGroupBy,
  groupByGlobal,
  groupByLocked = false,
  showSubcollections = true,
  showPersonalOrderSort = false,
  showCheckboxes = false,
  readerMode = false,
  onReaderMode,
  readerModeGlobal,
  showNotesControl = false,
  showNotes = true,
  onShowNotes,
  showNotesGlobal,
  showSeparateDone = false,
  separateDone = true,
  onSeparateDone,
  separateDoneGlobal,
  sortBy,
  onSortBy,
  sortByGlobal,
  layout,
  onLayout,
  layoutGlobal,
  showBoardLayout = false,
  boardLanes,
  onBoardLanes,
  boardLanesGlobal,
  magazinePacking: _magazinePacking,
  onMagazinePacking: _onMagazinePacking,
  magazinePackingGlobal: _magazinePackingGlobal,
  showItemsWithoutAnnotations,
  onShowItemsWithoutAnnotations,
  showEmptyGlobal,
  includeAutomaticTags,
  onIncludeAutomaticTags,
  includeAutomaticTagsGlobal,
  annotationColors,
  colorFilterScope,
  libraryID,
  navGroups,
  activeGroupId,
  onSelectGroup,
  pillsRef,
  showSaveMenu = false,
  onPublish,
  hasClassNotes = false,
}: {
  title: string;
  header?: ComponentChildren;
  groupBy: GalleryGroupBy;
  onGroupBy: (mode: GalleryGroupBy) => void;
  groupByGlobal: GalleryGlobalSetting<GalleryGroupBy>;
  groupByLocked?: boolean;
  showSubcollections?: boolean;
  showPersonalOrderSort?: boolean;
  showCheckboxes?: boolean;
  readerMode?: boolean;
  onReaderMode?: (enabled: boolean) => void;
  readerModeGlobal?: GalleryGlobalSetting<boolean>;
  /** Show the “Show personal notes” toggle (collection Gallery only). */
  showNotesControl?: boolean;
  showNotes?: boolean;
  onShowNotes?: (show: boolean) => void;
  showNotesGlobal?: GalleryGlobalSetting<boolean>;
  /** Show the “Separate done items” toggle (collection Gallery only). */
  showSeparateDone?: boolean;
  separateDone?: boolean;
  onSeparateDone?: (separate: boolean) => void;
  separateDoneGlobal?: GalleryGlobalSetting<boolean>;
  sortBy: GallerySortBy;
  onSortBy: (mode: GallerySortBy) => void;
  sortByGlobal: GalleryGlobalSetting<GallerySortBy>;
  layout: GalleryLayout;
  onLayout: (mode: GalleryLayout) => void;
  layoutGlobal: GalleryGlobalSetting<GalleryLayout>;
  showBoardLayout?: boolean;
  boardLanes: BoardLanesConfig;
  onBoardLanes: (next: BoardLanesConfig) => void;
  boardLanesGlobal: GalleryGlobalSetting<BoardLanesConfig>;
  magazinePacking: MagazinePacking;
  onMagazinePacking: (packing: MagazinePacking) => void;
  magazinePackingGlobal: GalleryGlobalSetting<MagazinePacking>;
  showItemsWithoutAnnotations: boolean;
  onShowItemsWithoutAnnotations: (show: boolean) => void;
  showEmptyGlobal: GalleryGlobalSetting<boolean>;
  includeAutomaticTags: boolean;
  onIncludeAutomaticTags: (include: boolean) => void;
  includeAutomaticTagsGlobal: GalleryGlobalSetting<boolean>;
  annotationColors: string[];
  colorFilterScope: string;
  libraryID: number;
  navGroups: GalleryNavGroup[];
  activeGroupId: string | null;
  onSelectGroup: (id: string) => void;
  pillsRef: RefObject<HTMLElement>;
  showSaveMenu?: boolean;
  onPublish?: () => void;
  hasClassNotes?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [tourPinned, setTourPinned] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuOpen = open || tourPinned;

  useEffect(() => {
    const win = Zotero.getMainWindow();
    if (!win) {
      return;
    }
    const onOpen = () => {
      setTourPinned(true);
      setOpen(true);
    };
    const onClose = () => {
      setTourPinned(false);
      setOpen(false);
    };
    win.addEventListener(GALLERY_TOUR_EVENT_OPEN_SETTINGS, onOpen);
    win.addEventListener(GALLERY_TOUR_EVENT_CLOSE_SETTINGS, onClose);
    return () => {
      win.removeEventListener(GALLERY_TOUR_EVENT_OPEN_SETTINGS, onOpen);
      win.removeEventListener(GALLERY_TOUR_EVENT_CLOSE_SETTINGS, onClose);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const onPointerDown = (event: MouseEvent) => {
      if (tourPinned) {
        return;
      }
      const root = rootRef.current;
      const target = asDomNode(event.target);
      if (!root || !target) {
        return;
      }
      if (
        asDomElement(target)?.closest(
          ".syllabus-annotation-tag-filter-popup, .tags-popup",
        )
      ) {
        return;
      }
      if (!root.contains(target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !tourPinned) {
        setOpen(false);
      }
    };
    const win = Zotero.getMainWindow();
    win.document.addEventListener("mousedown", onPointerDown, true);
    win.document.addEventListener("keydown", onKeyDown, true);
    return () => {
      win.document.removeEventListener("mousedown", onPointerDown, true);
      win.document.removeEventListener("keydown", onKeyDown, true);
    };
  }, [menuOpen, tourPinned]);

  const layoutOptions = galleryLayoutOptions(showBoardLayout);
  const isBoard = layout === "board";
  const sortOptions = gallerySortOptions(showPersonalOrderSort);
  const quoteOrderOptions = galleryQuoteOrderOptions();
  const [quoteOrder, setQuoteOrder, quoteOrderGlobal] =
    useViewQuoteOrder(colorFilterScope);
  const densityOptions = galleryDensityOptions();
  const [density, setDensity, densityGlobal] = useItemDensity(colorFilterScope);
  const allGroupBy = galleryGroupByOptions();
  const groupByOptions = allGroupBy.filter((option) => {
    if (groupByLocked && option.mode !== "none") {
      return false;
    }
    if (option.mode === "auto" && layout !== "magazine") {
      return false;
    }
    if (option.mode === "subcollections" && !showSubcollections) {
      return false;
    }
    return true;
  });
  const layoutOption = currentGalleryOption(layoutOptions, layout);
  const sortOption = currentGalleryOption(sortOptions, sortBy);
  const groupOption = isBoard
    ? currentGalleryOption(galleryBoardSourceOptions(), boardLanes.source)
    : currentGalleryOption(groupByOptions, groupBy);
  const LayoutIcon = layoutOption.Icon;
  const SortIcon = sortOption.Icon;
  const GroupIcon = groupOption.Icon;
  const prefsSummary = getString("gallery-prefs-summary", {
    args: {
      layout: layoutOption.label,
      sort: sortOption.label,
      group: groupOption.label,
    },
  });

  return (
    <div className="syllabus-gallery-header">
      <div className="syllabus-gallery-header-bar">
        <h1 className="syllabus-gallery-title" title={title}>
          {title}
        </h1>
        <div className="syllabus-gallery-menu" ref={rootRef}>
          {showSaveMenu && onPublish ? (
            <CollectionSaveFormatMenu
              onPublish={onPublish}
              hasClassNotes={hasClassNotes}
              compact
            />
          ) : null}
          <button
            type="button"
            className="syllabus-gallery-menu-btn"
            data-tour="gallery-options"
            aria-label={getString("gallery-options-aria")}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            title={prefsSummary}
            onClick={() => setOpen((value) => !value)}
          >
            <span
              className="syllabus-gallery-prefs"
              dir="ltr"
              aria-hidden="true"
            >
              <span className="syllabus-gallery-prefs-paren">(</span>
              <LayoutIcon size={14} strokeWidth={2} />
              <span className="syllabus-gallery-prefs-sep">/</span>
              <SortIcon size={14} strokeWidth={2} />
              <span className="syllabus-gallery-prefs-sep">/</span>
              <GroupIcon size={14} strokeWidth={2} />
              <span className="syllabus-gallery-prefs-paren">)</span>
            </span>
            <MoreHorizontal size={18} strokeWidth={2} aria-hidden="true" />
          </button>
          {menuOpen ? (
            <div
              className="syllabus-gallery-popover"
              role="menu"
              data-tour="gallery-settings"
            >
              <div className="syllabus-gallery-toolbar">
                <div className="syllabus-gallery-toolbar-section">
                  <GallerySegmentedControl
                    label={getString("gallery-menu-view")}
                    ariaLabel={getString("gallery-menu-view")}
                    value={layout}
                    onChange={onLayout}
                    options={layoutOptions}
                    tourPrefix="gallery-layout"
                    globalSetting={layoutGlobal}
                  />
                  <GallerySegmentedControl
                    label={getString("gallery-menu-sort")}
                    ariaLabel={getString("gallery-menu-sort")}
                    value={sortBy}
                    onChange={onSortBy}
                    options={sortOptions}
                    globalSetting={sortByGlobal}
                  />
                  {isBoard ? null : (
                    <GallerySegmentedControl
                      label={getString("gallery-menu-group")}
                      ariaLabel={getString("gallery-menu-group")}
                      value={groupBy}
                      onChange={onGroupBy}
                      options={groupByOptions}
                      tourPrefix="gallery-group"
                      globalSetting={groupByGlobal}
                    />
                  )}
                  {!isBoard && (groupBy === "tags" || groupBy === "auto") ? (
                    <GalleryPrefCheckbox
                      label={getString("gallery-include-automatic-tags")}
                      title={getString("gallery-include-automatic-tags-title")}
                      checked={includeAutomaticTags}
                      onChange={onIncludeAutomaticTags}
                      globalSetting={includeAutomaticTagsGlobal}
                    />
                  ) : null}
                </div>
                {isBoard ? (
                  <div className="syllabus-gallery-toolbar-section">
                    <GalleryBoardColumnsControl
                      lanes={boardLanes}
                      onChange={onBoardLanes}
                      globalSetting={boardLanesGlobal}
                      showSubcollections={showSubcollections}
                      libraryID={libraryID}
                    />
                  </div>
                ) : null}
                {layout === "card" ||
                layout === "annotations" ||
                layout === "board" ? (
                  <div className="syllabus-gallery-toolbar-section">
                    {layout === "card" || layout === "board" ? (
                      <GallerySegmentedControl
                        label={getString("settings-density")}
                        ariaLabel={getString("settings-density")}
                        value={density}
                        onChange={setDensity}
                        options={densityOptions}
                        globalSetting={densityGlobal}
                      />
                    ) : null}
                    {layout === "annotations" ? (
                      <>
                        <GallerySegmentedControl
                          label={getString("annotations-quote-order-menu")}
                          ariaLabel={getString("annotations-quote-order-menu")}
                          value={quoteOrder}
                          onChange={setQuoteOrder}
                          options={quoteOrderOptions}
                          globalSetting={quoteOrderGlobal}
                        />
                        <AnnotationColorFilter
                          colors={annotationColors}
                          scope={colorFilterScope}
                        />
                        <AnnotationTagFilter
                          libraryID={libraryID}
                          scope={colorFilterScope}
                        />
                        <GalleryPrefCheckbox
                          label={getString("gallery-annotations-show-empty")}
                          checked={showItemsWithoutAnnotations}
                          onChange={onShowItemsWithoutAnnotations}
                          globalSetting={showEmptyGlobal}
                        />
                      </>
                    ) : null}
                  </div>
                ) : null}
                {(showCheckboxes && onReaderMode) ||
                (showNotesControl && onShowNotes) ||
                (showSeparateDone && onSeparateDone) ? (
                  <div className="syllabus-gallery-toolbar-section">
                    {showCheckboxes && onReaderMode ? (
                      <GalleryPrefCheckbox
                        label={getString("page-view-checkboxes")}
                        checked={readerMode}
                        onChange={onReaderMode}
                        globalSetting={readerModeGlobal}
                      />
                    ) : null}
                    {showNotesControl && onShowNotes ? (
                      <GalleryPrefCheckbox
                        label={getString("gallery-show-notes")}
                        checked={showNotes}
                        onChange={onShowNotes}
                        globalSetting={showNotesGlobal}
                      />
                    ) : null}
                    {showSeparateDone && onSeparateDone ? (
                      <GalleryPrefCheckbox
                        label={getString("gallery-separate-done")}
                        title={getString("gallery-separate-done-title")}
                        checked={separateDone}
                        onChange={onSeparateDone}
                        globalSetting={separateDoneGlobal}
                      />
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </div>
      {header ? (
        <div className="syllabus-gallery-header-extra">{header}</div>
      ) : null}
      {navGroups.length > 0 ? (
        <nav
          className="syllabus-gallery-groups-nav"
          ref={pillsRef}
          aria-label={getString("gallery-groups-nav-aria")}
        >
          <div className="syllabus-gallery-groups-nav-inner">
            {navGroups.map((group) => {
              const isActive = group.id === activeGroupId;
              return (
                <button
                  key={group.id}
                  type="button"
                  className="syllabus-gallery-group-pill"
                  data-gallery-group-pill={group.id}
                  aria-current={isActive ? "true" : undefined}
                  title={getString("gallery-group-jump", {
                    args: { name: group.label },
                  })}
                  onClick={() => onSelectGroup(group.id)}
                >
                  <GalleryGroupIcon spec={group.icon} />
                  <span className="syllabus-gallery-group-pill-label">
                    {group.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      ) : null}
    </div>
  );
}

function uniqueItems(items: Zotero.Item[]): Zotero.Item[] {
  const seen = new Set<number>();
  return items.filter((item) => {
    if (seen.has(item.id)) {
      return false;
    }
    seen.add(item.id);
    return true;
  });
}

export { GalleryTile } from "./GalleryTile";

export function renderGalleryPage(
  win: _ZoteroTypes.MainWindow,
  rootElement: HTMLElement,
  props: GalleryPageProps,
) {
  renderComponent(
    win,
    rootElement,
    <GalleryPage {...props} />,
    "syllabus-custom-view",
    `gallery:${props.viewKey}`,
  );
}
