/**
 * Interactive curriculum canvas (rendered in its own Zotero tab):
 * - Pan/zoom camera (background pointer-down pans, wheel zooms, fit-to-frame
 *   zooms into a nested map, breadcrumbs zoom back out).
 * - Collection nodes show their items with the Home shelf / Gallery
 *   `GalleryTile` inside `.syllabus-explorer-cover-rail`, in personal reading
 *   order, with click-to-select, double-click-to-open, and Open-in-Gallery.
 * - Embedded curriculum nodes draw their laid-out DAG inside the parent frame;
 *   below a scale threshold they show placeholders, mounting covers once
 *   zoomed in enough to read.
 * - Adding: the toolbar "Add to map" button opens a Select Collection dialog
 *   modelled on Zotero's Select Items dialog (`selectCollectionDialog.ts`).
 *   Clicking a node's out-port opens the same dialog
 *   and connects the new node from it; press-dragging the port draws a live
 *   arrow onto an existing node (plain pointer events, cycle-checked).
 */

// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { h, Fragment } from "preact";
import {
  READ_INDICATOR_ATTR,
  readDoneAttr,
} from "../../utils/readStatusMarker";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "preact/hooks";
import type { JSX } from "preact";
import {
  CodeXml,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Globe,
  Maximize2,
  Pencil,
  Plus,
  Trash2,
  ZoomIn,
  ZoomOut,
} from "lucide-preact";
import { GalleryCover } from "../GalleryCover";
import { ExportFormatMenu } from "../CollectionSaveFormatMenu";
import {
  exportCurriculum,
  serializePublishedLayout,
  snapshotCurriculumMap,
  snapshotCurriculumNode,
  type CurriculumExportFormat,
  type CurriculumPublishedModeSnapshot,
  type PublishedExpandVariant,
} from "./exportCurriculum";
import {
  getPublishedCurriculumUrl,
  runCurriculumPublish,
  runCurriculumUnpublish,
} from "./publishCurriculum";
import { PublishStatusBanner } from "../PublishStatusBanner";
import { copyStringToClipboard } from "../../utils/clipboard";
import type { CollectionPublishUiStatus } from "../../utils/runCollectionPublish";
import { GalleryTile } from "../GalleryTile";
import { TabManager } from "@janbaykara/zotero-preact";
import {
  getPrimaryAttachmentProgress,
  type AttachmentReadingProgress,
} from "../../utils/readingProgress";
import { SlimSyllabusItemCard } from "../browsePage";
import { isItemReadingDone } from "../personalReadingOrder";
import {
  ClassReadingBlock,
  openCollectionSyllabusAtClass,
} from "../ClassReadingBlock";
import {
  ExplorerSegmentedCoverRail,
  type ExplorerShelfSegment,
} from "../ExplorerCollectionShelf";
import type { ReadingTileChrome } from "../readingAssignmentChrome";
import {
  useSyllabusClassGroups,
  visibleSyllabusClassGroups,
} from "../classGroups";
import { ReadingItemsLayout } from "../readingItemsLayout";
import { useZoteroCollectionItems } from "../react-zotero-sync/collectionItems";
import { useZoteroSyllabusMetadata } from "../react-zotero-sync/syllabusMetadata";
import { SyllabusManager, type ItemSyllabusAssignment } from "../syllabus";
import { classByNumber } from "../../utils/schemas";
import {
  useCollectionHasSyllabus,
  useCollectionSyllabusDocument,
} from "../react-zotero-sync/collectionDocument";
import { useZoteroCollectionTitle } from "../react-zotero-sync/collectionTitle";
import { getSyllabusItemProgress } from "../pinned";
import { openAddNodeDialog } from "./selectCollectionDialog";
import {
  getLastSelectedCurriculumKey,
  setLastSelectedCurriculumKey,
  useCurriculumDisplayMode,
} from "./curriculumPrefs";
import { getItemCreatorLine } from "../../utils/items";
import { openZoteroItemContextMenu } from "../../utils/itemContextMenu";
import { openCurriculumNodeMenu } from "./nodeContextMenu";
import { getString } from "../../utils/locale";
import {
  createCurriculum,
  deleteCurriculum,
  duplicateCurriculum,
  findCurriculaCollection,
  listCurricula,
  mutateCurriculumOptimistic,
  newCurriculumNodeId,
  renameCurriculum,
  type CurriculumAnchor,
  type CurriculumDocument,
  type CurriculumNode,
  type CurriculumRecord,
} from "./curriculumNote";
import { curriculumAnchorKey } from "./anchors";
import {
  canAddEdge,
  canEmbedCurriculum,
  CARD_MAX_VISIBLE_ITEMS,
  COLLECTION_NODE_HEADER_H,
  COLLECTION_NODE_PADDING_BOTTOM,
  COLLECTION_NODE_PADDING_TOP,
  COMPACT_ROW_H,
  COVER_GAP,
  COVER_RAIL_HEIGHT,
  COVER_ROW_GAP,
  disallowedEmbedTargets,
  edgeBezierPath,
  FRAME_HEADER_H,
  FRAME_PADDING,
  computeRowTops,
  layoutCurriculum,
  MAX_VISIBLE_COVERS,
  nodeAnchorOffsetY,
  placeColumn,
  SYLLABUS_META_H,
  type ColumnEntry,
  type CurriculumDisplayMode,
  type CurriculumLayout,
  type LayoutNode,
  type Rect,
} from "./layout";
import {
  getCollectionByKey,
  getItemByKey,
  openCollectionInGallery,
  openItemBestAttachment,
  selectItemInZotero,
} from "./curriculumData";
import {
  useCurriculaForLibrary,
  useCurriculumCollectionFacts,
  useOrderedCollectionItems,
  useRequestedCurriculum,
} from "../react-zotero-sync/curriculum";
import { usePersonalReadingOrderGeneration } from "../react-zotero-sync/personalReadingOrder";

const MIN_SCALE = 0.2;
const MAX_SCALE = 2.5;
/** Below this effective screen scale, covers render as placeholders. */
const COVER_MOUNT_SCALE_THRESHOLD = 0.2;
const INITIAL_OFFSET = 24;

const TOOLBAR_BUTTON =
  "appearance-none inline-flex items-center gap-1.5 h-7 px-2.5 rounded-md text-xs font-medium border-0 bg-transparent text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200/70 dark:hover:bg-neutral-800 cursor-pointer transition-colors";
const TOOLBAR_ICON_BUTTON =
  "appearance-none inline-flex items-center justify-center w-7 h-7 rounded-md border-0 bg-transparent text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-200/70 dark:hover:bg-neutral-800 cursor-pointer transition-colors";
const NODE_ICON_BUTTON =
  "appearance-none inline-flex items-center justify-center w-7 h-7 rounded border-0 bg-transparent text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer";

const TITLE_ICON_STYLE = { width: "18px", height: "18px" };

const EMPTY_IDENTIFIERS: Set<string> = new Set();

const DISPLAY_MODES: ReadonlyArray<{
  mode: CurriculumDisplayMode;
  labelKey:
    | "curriculum-view-compact"
    | "curriculum-view-card"
    | "curriculum-view-cover";
}> = [
  { mode: "compact", labelKey: "curriculum-view-compact" },
  { mode: "card", labelKey: "curriculum-view-card" },
  { mode: "cover", labelKey: "curriculum-view-cover" },
];

type Camera = {
  x: number;
  y: number;
  scale: number;
};

type BreadcrumbItem = {
  curriculumKey: string;
  name: string;
  rect: Rect;
};

/**
 * Where the add-node menu inserts: a curriculum, optionally after a node (or
 * after a class / item inside it).
 */
type PickerTarget = {
  hostKey: string;
  afterNodeId?: string;
  afterAnchor?: CurriculumAnchor;
};

type NodeActions = {
  onDeleteNode: (hostKey: string, nodeId: string) => void;
  onReplaceNode: (hostKey: string, nodeId: string) => void;
  onConfirmDeleteNode: (hostKey: string, nodeId: string) => void;
  onDeleteEdge: (hostKey: string, edgeId: string) => void;
  onAddEdge: (
    hostKey: string,
    fromId: string,
    toId: string,
    fromAnchor?: CurriculumAnchor,
    toAnchor?: CurriculumAnchor,
  ) => void;
  onZoomToFrame: (curriculumKey: string) => void;
  onAddAfter: (
    hostKey: string,
    nodeId: string,
    anchor?: CurriculumAnchor,
  ) => void;
  onToggleComplete: (
    hostKey: string,
    nodeId: string,
    completed: boolean,
  ) => void;
  onReorderRank: (hostKey: string, plan: ColumnPlanEntry[]) => void;
};

function collectFrameRects(
  layout: CurriculumLayout,
  offsetX: number,
  offsetY: number,
  recordsByKey: Map<string, CurriculumRecord>,
  path: BreadcrumbItem[],
  out: Map<string, BreadcrumbItem[]>,
): void {
  const rec = recordsByKey.get(layout.curriculumKey);
  const current: BreadcrumbItem = {
    curriculumKey: layout.curriculumKey,
    name: rec?.name ?? layout.curriculumKey,
    rect: {
      x: offsetX,
      y: offsetY,
      width: layout.width,
      height: layout.height,
    },
  };
  const nextPath = [...path, current];
  out.set(layout.curriculumKey, nextPath);
  for (const ln of layout.nodes) {
    if (ln.childLayout) {
      collectFrameRects(
        ln.childLayout,
        offsetX + ln.x + FRAME_PADDING,
        offsetY + ln.y + FRAME_HEADER_H + FRAME_PADDING,
        recordsByKey,
        nextPath,
        out,
      );
    }
  }
}

/** Pointer travel (screen px) before a port press becomes an edge drag. */
const PORT_DRAG_THRESHOLD = 4;
/** Pointer travel (screen px) before a node press becomes a vertical reorder drag. */
const NODE_DRAG_THRESHOLD = 6;

type Point = { x: number; y: number };

type ConnectState = {
  fromId: string;
  start: Point;
  end: Point;
  targetId: string | null;
  /** Set when the drop target is a class or item inside `targetId`. */
  targetAnchor?: CurriculumAnchor;
};

/** Where a connect gesture starts: a node, or a class / item inside it. */
type ConnectSource = {
  nodeId: string;
  anchor?: CurriculumAnchor;
  start: Point;
};

/** Sub-element under the pointer that shows the floating anchor port. */
type HoverAnchor = {
  nodeId: string;
  anchor: CurriculumAnchor;
  point: Point;
};

type ReorderDragState = {
  nodeId: string;
  rank: number;
  y: number;
  targetRow: number;
  originalRow: number;
};

/**
 * Blue out-port dot: a click opens the add-node menu after its source; press
 * and drag draws a live arrow that connects to whatever it is released over.
 */
function PortButton({
  label,
  isConnecting,
  className,
  style,
  anchorPort = false,
  onPortPointerDown,
}: {
  label: string;
  isConnecting: boolean;
  className: string;
  style: JSX.CSSProperties;
  anchorPort?: boolean;
  onPortPointerDown: (event: PointerEvent) => void;
}) {
  return (
    <button
      type="button"
      data-curriculum-interactive="true"
      data-export-hide="true"
      data-curriculum-anchor-port={anchorPort ? "true" : undefined}
      title={label}
      aria-label={label}
      className={
        "group/port appearance-none absolute -translate-y-1/2 w-5 h-5 p-0 rounded-full border bg-white dark:bg-neutral-800 flex items-center justify-center cursor-pointer shadow-sm " +
        className +
        " " +
        (isConnecting
          ? "border-blue-500 ring-2 ring-blue-500"
          : "border-neutral-400 hover:border-blue-500 hover:bg-blue-600")
      }
      style={style}
      onPointerDown={(e) => {
        if (e.button !== 0) {
          return;
        }
        e.stopPropagation();
        e.preventDefault();
        onPortPointerDown(e as unknown as PointerEvent);
      }}
      onMouseDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
    >
      <span className="w-2 h-2 rounded-full bg-blue-500 pointer-events-none group-hover/port:hidden" />
      <Plus
        size={12}
        className="hidden text-white pointer-events-none group-hover/port:block"
      />
    </button>
  );
}

/** Out-port on a node's right edge. */
function NodePort({
  layoutNode,
  isConnecting,
  onPortPointerDown,
}: {
  layoutNode: LayoutNode;
  isConnecting: boolean;
  onPortPointerDown: (ln: LayoutNode, event: PointerEvent) => void;
}) {
  return (
    <PortButton
      label={getString("curriculum-port-tooltip")}
      isConnecting={isConnecting}
      className="-right-2.5"
      style={{ top: `${nodeAnchorOffsetY(layoutNode.height)}px` }}
      onPortPointerDown={(e) => onPortPointerDown(layoutNode, e)}
    />
  );
}

type NodeCardProps = NodeActions & {
  layoutNode: LayoutNode;
  libraryID: number;
  hostCurriculumKey: string;
  displayMode: CurriculumDisplayMode;
  expandedNodeIds: Set<string>;
  onToggleExpand: (nodeId: string) => void;
  onMeasureBody: (key: string, height: number) => void;
  effectiveScale: number;
  recordsByKey: Map<string, CurriculumRecord>;
  connect: ConnectState | null;
  reorderDrag: ReorderDragState | null;
  isDimmed: boolean;
  isHoverActive: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onPortPointerDown: (ln: LayoutNode, event: PointerEvent) => void;
  onNodePointerDown: (ln: LayoutNode, event: PointerEvent) => void;
};

function handleNodeContextMenu(
  props: NodeCardProps,
  e: JSX.TargetedMouseEvent<HTMLElement>,
): void {
  const { hostCurriculumKey, layoutNode, onReplaceNode, onConfirmDeleteNode } =
    props;
  openCurriculumNodeMenu(
    e as unknown as MouseEvent,
    {
      onReplace: () => onReplaceNode(hostCurriculumKey, layoutNode.id),
      onDelete: () => onConfirmDeleteNode(hostCurriculumKey, layoutNode.id),
    },
    e.currentTarget,
  );
}

function chunkArray<T>(arr: readonly T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
}

function useMeasureCompactHeight(
  enabled: boolean,
  measureKey: string,
  onMeasure: (key: string, height: number) => void,
) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!enabled) {
      return;
    }
    const el = ref.current;
    if (!el) {
      return;
    }
    const report = () => {
      const h = Math.ceil(el.offsetHeight);
      if (h > 0) {
        onMeasure(measureKey, h);
      }
    };
    report();
    const Observer = el.ownerDocument.defaultView?.ResizeObserver;
    if (!Observer) {
      return;
    }
    const observer = new Observer(report);
    observer.observe(el);
    return () => observer.disconnect();
  }, [enabled, measureKey, onMeasure]);
  return ref;
}

/**
 * Body below a collection node's header. Its rendered height feeds back into
 * the layout, because class descriptions and sections vary in length.
 */
function MeasuredBody({
  measureKey,
  onMeasure,
  padLeftForCheckboxes = false,
  padTop = true,
  children,
}: {
  measureKey: string;
  onMeasure: (key: string, height: number) => void;
  padLeftForCheckboxes?: boolean;
  padTop?: boolean;
  children: preact.ComponentChildren;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) {
      return;
    }
    const report = () => onMeasure(measureKey, Math.ceil(el.offsetHeight));
    report();
    const Observer = el.ownerDocument.defaultView?.ResizeObserver;
    if (!Observer) {
      return;
    }
    const observer = new Observer(report);
    observer.observe(el);
    return () => observer.disconnect();
  }, [measureKey, onMeasure]);
  return (
    <div
      ref={ref}
      data-reading-pack-root
      className="flex flex-col"
      style={{
        paddingTop: padTop ? `${COLLECTION_NODE_PADDING_TOP}px` : 0,
        paddingBottom: `${COLLECTION_NODE_PADDING_BOTTOM}px`,
        paddingLeft: padLeftForCheckboxes ? "34px" : "14px",
        paddingRight: "14px",
      }}
      onClick={(e) => e.stopPropagation()}
    >
      {children}
    </div>
  );
}

/**
 * Syllabus collection rendered like the syllabus page: the same class
 * grouping, then `ClassReadingBlock` per class (title, description, sections,
 * done checkbox), then Further reading. `limit` caps the item count across
 * classes for the collapsed node.
 */
function SyllabusNodeBody({
  collection,
  layout,
  limit,
  toggle,
}: {
  collection: Zotero.Collection;
  layout: "card" | "cover";
  limit: number | undefined;
  toggle: (total: number) => JSX.Element | null;
}) {
  const syllabusItems = useZoteroCollectionItems(collection.id);
  const [syllabusMetadata] = useZoteroSyllabusMetadata(collection.id);
  const { classGroups, furtherReadingItems } = useSyllabusClassGroups(
    collection.id,
    syllabusItems,
    syllabusMetadata,
    0,
  );
  const groups = visibleSyllabusClassGroups(classGroups, { hideEmpty: true });
  const total =
    groups.reduce((sum, group) => sum + group.itemAssignments.length, 0) +
    furtherReadingItems.length;
  const onItemClick = (item: Zotero.Item) => selectItemInZotero(item);
  const rowsFor = (
    rows: Array<{ item: Zotero.Item; assignment?: ItemSyllabusAssignment }>,
  ) =>
    rows.map(({ item, assignment }) => ({
      key: `${item.id}-${assignment?.id ?? "further"}`,
      item,
      collectionId: collection.id,
      assignment: assignment || { id: `further-${item.id}` },
      slim: true,
    }));

  let remaining = limit ?? Number.POSITIVE_INFINITY;
  const blocks: JSX.Element[] = [];
  for (const group of groups) {
    if (remaining <= 0) {
      break;
    }
    const shown = group.itemAssignments.slice(0, remaining);
    remaining -= shown.length;
    if (group.classNumber == null) {
      blocks.push(
        <ReadingItemsLayout
          key="unnumbered"
          layout={layout}
          density="row"
          readerMode
          isLocked
          rows={rowsFor(shown)}
          onItemClick={onItemClick}
        />,
      );
      continue;
    }
    const classMeta = classByNumber(syllabusMetadata, group.classNumber);
    blocks.push(
      <div
        key={`class-${group.classNumber}`}
        data-curriculum-anchor-class={group.classNumber}
      >
        <ClassReadingBlock
          inset
          layout={layout}
          density="row"
          showCollectionLink={false}
          classReading={{
            collectionId: collection.id,
            collectionName: collection.name,
            libraryID: collection.libraryID,
            classNumber: group.classNumber,
            classTitle: classMeta?.title || "",
            classDescription: classMeta?.description || "",
            readingDate: classMeta?.readingDate || undefined,
            items: shown,
          }}
          onItemClick={onItemClick}
        />
      </div>,
    );
  }
  if (remaining > 0 && furtherReadingItems.length > 0) {
    blocks.push(
      <div key="further-reading" className="flex flex-col gap-2">
        <div className="text-base font-semibold">
          {getString("further-reading-heading")}
        </div>
        <ReadingItemsLayout
          layout={layout}
          density="row"
          readerMode
          isLocked
          rows={rowsFor(furtherReadingItems.slice(0, remaining))}
          onItemClick={onItemClick}
        />
      </div>,
    );
  }
  return (
    <div className="flex flex-col" style={{ gap: "20px" }}>
      {blocks}
      {toggle(total)}
    </div>
  );
}

function SyllabusCollapsedCoverRail({
  collection,
  nodeId,
  renderCoverTile,
  onTileClick,
  onTileDoubleClick,
  onTileContextMenu,
  onToggleExpand,
}: {
  collection: Zotero.Collection;
  nodeId: string;
  renderCoverTile: (
    item: Zotero.Item,
    chrome?: ReadingTileChrome,
  ) => JSX.Element;
  onTileClick: (
    item: Zotero.Item,
    e: JSX.TargetedMouseEvent<HTMLElement>,
  ) => void;
  onTileDoubleClick: (item: Zotero.Item) => void;
  onTileContextMenu: (
    item: Zotero.Item,
    e: JSX.TargetedMouseEvent<HTMLElement>,
  ) => void;
  onToggleExpand: (nodeId: string) => void;
}) {
  const syllabusItems = useZoteroCollectionItems(collection.id);
  const [syllabusMetadata] = useZoteroSyllabusMetadata(collection.id);
  const { classGroups, furtherReadingItems } = useSyllabusClassGroups(
    collection.id,
    syllabusItems,
    syllabusMetadata,
    0,
  );
  const { segments, classHeaders, overflowCount } = useMemo(() => {
    const groups = visibleSyllabusClassGroups(classGroups, { hideEmpty: true });
    const allSegments: ExplorerShelfSegment[] = [];
    const headers: NonNullable<
      Parameters<typeof ExplorerSegmentedCoverRail>[0]["classHeaders"]
    > = {};

    for (const group of groups) {
      const seen = new Set<number>();
      const uniqueItems: Zotero.Item[] = [];
      for (const row of group.itemAssignments) {
        if (!seen.has(row.item.id)) {
          seen.add(row.item.id);
          uniqueItems.push(row.item);
        }
      }
      if (uniqueItems.length === 0) {
        continue;
      }
      const key = String(group.classNumber ?? "unnumbered");
      allSegments.push({
        key,
        title: "",
        items: uniqueItems,
        itemAssignments: group.itemAssignments,
        classNumber: group.classNumber,
        onOpen: () =>
          openCollectionSyllabusAtClass(collection.id, group.classNumber),
      });
      headers[key] = {
        collectionId: collection.id,
        classNumber: group.classNumber,
        classMeta: group.syllabusMetadata,
        onOpen: () =>
          openCollectionSyllabusAtClass(collection.id, group.classNumber),
      };
    }

    const seenFurther = new Set<number>();
    for (const entry of furtherReadingItems) {
      seenFurther.add(entry.item.id);
    }

    const classTotal = allSegments.reduce(
      (sum, seg) => sum + seg.items.length,
      0,
    );
    const total = classTotal + seenFurther.size;
    let remaining = MAX_VISIBLE_COVERS;
    const capped: ExplorerShelfSegment[] = [];
    for (const seg of allSegments) {
      if (remaining <= 0) {
        break;
      }
      const shown = seg.items.slice(0, remaining);
      remaining -= shown.length;
      capped.push({ ...seg, items: shown });
    }
    const shownCount = MAX_VISIBLE_COVERS - remaining;

    return {
      segments: capped,
      classHeaders: headers,
      overflowCount: Math.max(0, total - shownCount),
    };
  }, [classGroups, furtherReadingItems, collection.id]);

  return (
    <div className="flex items-center" style={{ gap: `${COVER_GAP}px` }}>
      <ExplorerSegmentedCoverRail
        className="syllabus-curriculum-class-cover-rail"
        segments={segments}
        classHeaders={classHeaders}
        keyPrefix={`curriculum-${nodeId}`}
        collectionId={collection.id}
        selectedItemIds={null}
        onClick={onTileClick}
        onDoubleClick={onTileDoubleClick}
        onContextMenu={onTileContextMenu}
        renderTile={(item, _segment, chrome) =>
          renderCoverTile(item, {
            ...chrome,
            collectionId: collection.id,
            readerMode: true,
          })
        }
      />
      {overflowCount > 0 ? (
        <button
          type="button"
          data-curriculum-expand-toggle={nodeId}
          title={getString("curriculum-show-all")}
          aria-label={getString("curriculum-show-all")}
          className="appearance-none text-sm font-semibold px-2.5 py-1.5 rounded-md border-0 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-600 dark:text-neutral-300 shrink-0 cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            onToggleExpand(nodeId);
          }}
        >
          +{overflowCount}
        </button>
      ) : null}
    </div>
  );
}

function bodyMeasureKey(
  nodeId: string,
  displayMode: CurriculumDisplayMode,
  expanded: boolean,
): string {
  return `${nodeId}:${displayMode}:${expanded ? "all" : "some"}`;
}

/**
 * Compact count line. Syllabi use their own nomenclature ("class", "week", …)
 * for the group count; the metadata hook re-renders this when it changes.
 */
function CompactCountText({
  collectionId,
  isSyllabus,
  itemCount,
}: {
  collectionId: number;
  isSyllabus: boolean;
  itemCount: number;
}) {
  const [syllabusMetadata] = useZoteroSyllabusMetadata(collectionId);
  const groupCount = isSyllabus
    ? Object.keys(syllabusMetadata.classes ?? {}).length
    : 0;
  const parts: string[] = [];
  if (groupCount > 0) {
    const { singular, plural } =
      SyllabusManager.getNomenclatureFormatted(collectionId);
    parts.push(
      getString("curriculum-class-count", {
        args: { count: groupCount, singular, plural },
      }),
    );
  }
  parts.push(
    itemCount === 0
      ? getString("curriculum-empty-collection")
      : getString("curriculum-item-count", { args: { count: itemCount } }),
  );
  return parts.join(" · ");
}

function CollectionNodeCard(props: NodeCardProps) {
  const {
    layoutNode,
    libraryID,
    hostCurriculumKey,
    displayMode,
    expandedNodeIds,
    onToggleExpand,
    onMeasureBody,
    effectiveScale,
    onDeleteNode,
    onToggleComplete,
    connect,
    reorderDrag,
    isDimmed,
    isHoverActive,
    onHoverStart,
    onHoverEnd,
    onPortPointerDown,
    onNodePointerDown,
  } = props;
  const isDropTarget =
    connect?.targetId === layoutNode.id && !connect.targetAnchor;
  const isDragging = reorderDrag?.nodeId === layoutNode.id;

  const collectionKey =
    layoutNode.node.kind === "collection" ? layoutNode.node.collectionKey : "";
  const collection = useMemo(
    () => (collectionKey ? getCollectionByKey(libraryID, collectionKey) : null),
    [libraryID, collectionKey],
  );
  const items = useOrderedCollectionItems(collection?.id);
  const visibleItems = items.slice(0, MAX_VISIBLE_COVERS);
  const overflowCount = Math.max(0, items.length - MAX_VISIBLE_COVERS);
  const mountCovers = effectiveScale >= COVER_MOUNT_SCALE_THRESHOLD;
  const handleTileClick = useCallback(
    (item: Zotero.Item, e: JSX.TargetedMouseEvent<HTMLElement>) => {
      e.stopPropagation();
      selectItemInZotero(item);
    },
    [],
  );
  const handleTileDoubleClick = useCallback((item: Zotero.Item) => {
    void openItemBestAttachment(item);
  }, []);
  const handleTileContextMenu = useCallback(
    (item: Zotero.Item, e: JSX.TargetedMouseEvent<HTMLElement>) => {
      e.stopPropagation();
      void openZoteroItemContextMenu(item, e);
    },
    [],
  );
  const handleCardClick = useCallback(
    (
      item: Zotero.Item,
      _assignmentId: string | undefined,
      e?: JSX.TargetedMouseEvent<HTMLElement>,
    ) => {
      e?.stopPropagation();
      selectItemInZotero(item);
    },
    [],
  );
  const [collectionTitle] = useZoteroCollectionTitle(collection?.id ?? 0);
  const name = collection
    ? collectionTitle || collection.name
    : getString("curriculum-missing-collection");
  const isSyllabus = useCollectionHasSyllabus(collection?.id);
  const syllabusDocument = useCollectionSyllabusDocument(collection?.id ?? 0);
  const isExpanded = expandedNodeIds.has(layoutNode.id);
  const isCompact = displayMode === "compact";
  const compactRef = useMeasureCompactHeight(
    isCompact,
    bodyMeasureKey(layoutNode.id, displayMode, isExpanded),
    onMeasureBody,
  );
  const headerHeight = isCompact ? COMPACT_ROW_H : COLLECTION_NODE_HEADER_H;
  const metaHeight = isCompact ? COMPACT_ROW_H : SYLLABUS_META_H;
  const proGen = usePersonalReadingOrderGeneration();
  const syllabusProgress = useMemo(() => {
    void proGen;
    void syllabusDocument;
    if (!isSyllabus || !collection) {
      return null;
    }
    return getSyllabusItemProgress(collection);
  }, [isSyllabus, collection, proGen, syllabusDocument]);
  const allItemsRead = useMemo(() => {
    void proGen;
    if (!collection || items.length === 0) {
      return false;
    }
    if (syllabusProgress) {
      return (
        syllabusProgress.total > 0 &&
        syllabusProgress.done === syllabusProgress.total
      );
    }
    return items.every((item) => isItemReadingDone(collection, item.key));
  }, [collection, items, proGen, syllabusProgress]);
  const manualCompleted =
    layoutNode.node.kind === "collection"
      ? layoutNode.node.completed
      : undefined;
  const isCompleted = manualCompleted ?? allItemsRead;
  const syllabusMetaText = isSyllabus
    ? [
        syllabusDocument.courseCode?.trim(),
        syllabusDocument.institution?.trim(),
      ]
        .filter(Boolean)
        .join(" · ")
    : "";
  const renderCoverTile = (item: Zotero.Item, chrome?: ReadingTileChrome) =>
    mountCovers && collection ? (
      <GalleryTile
        key={item.key}
        item={item}
        collectionId={collection.id}
        selected={false}
        chrome={chrome ?? { collectionId: collection.id, readerMode: true }}
        onClick={handleTileClick}
        onDoubleClick={handleTileDoubleClick}
        onContextMenu={handleTileContextMenu}
      />
    ) : (
      <div
        key={item.key}
        className="self-end rounded bg-neutral-200 dark:bg-neutral-700"
        style={{ gridRow: "1 / -1", aspectRatio: "2 / 3" }}
      />
    );
  const renderExpandToggle = (total: number, collapsedLimit: number) => {
    if (!isExpanded && total <= collapsedLimit) {
      return null;
    }
    return (
      <button
        type="button"
        data-curriculum-expand-toggle={layoutNode.id}
        className="appearance-none self-start flex items-center h-[28px] px-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline border-0 bg-transparent cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          onToggleExpand(layoutNode.id);
        }}
      >
        {isExpanded
          ? getString("curriculum-show-less")
          : getString("curriculum-show-all-more", {
              args: { count: total - collapsedLimit },
            })}
      </button>
    );
  };
  const collectionIconClass = isSyllabus
    ? "icon icon-css icon-syllabus-collection syllabus-gallery-group-icon shrink-0"
    : "icon icon-css icon-collection syllabus-gallery-group-icon shrink-0";

  return (
    <div
      data-curriculum-interactive="true"
      data-curriculum-node={layoutNode.id}
      {...readDoneAttr(!isHoverActive && isCompleted)}
      data-curriculum-host={hostCurriculumKey}
      data-curriculum-anchors={!isCompact && collection ? "true" : undefined}
      style={{
        position: "absolute",
        left: `${layoutNode.x}px`,
        top: `${isDragging ? reorderDrag.y : layoutNode.y}px`,
        width: `${layoutNode.width}px`,
        height: `${layoutNode.height}px`,
        ...(isDragging
          ? { zIndex: 20, opacity: 0.92 }
          : isDimmed || (!isHoverActive && isCompleted)
            ? { opacity: 0.3 }
            : null),
      }}
      onPointerDown={(e) =>
        onNodePointerDown(layoutNode, e as unknown as PointerEvent)
      }
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className={
        "group rounded-lg border bg-white dark:bg-neutral-900 select-none transition-opacity " +
        (isDragging
          ? "cursor-grabbing shadow-lg border-blue-500 ring-2 ring-blue-500/40"
          : (collection ? "cursor-pointer " : "") +
            (isDropTarget
              ? "border-blue-400 ring-2 ring-blue-400/40"
              : "border-neutral-300 dark:border-neutral-700"))
      }
      onClick={(e) => {
        if (!collection) {
          return;
        }
        e.stopPropagation();
        openCollectionInGallery(collection);
      }}
      onContextMenu={(e) => handleNodeContextMenu(props, e)}
    >
      <div
        ref={compactRef}
        className={isCompact ? "flex flex-col gap-2 p-3" : undefined}
      >
        <div
          className={
            isCompact
              ? "flex items-start gap-2"
              : "flex items-center gap-2 pl-3 pr-1.5"
          }
          style={isCompact ? undefined : { height: `${headerHeight}px` }}
        >
          <input
            type="checkbox"
            checked={isCompleted}
            aria-label={getString(
              isCompleted
                ? "curriculum-mark-collection-unread"
                : "curriculum-mark-collection-read",
            )}
            title={getString(
              isCompleted
                ? "curriculum-mark-collection-unread"
                : "curriculum-mark-collection-read",
            )}
            className="w-4 h-4 cursor-pointer shrink-0"
            style={{ margin: 0, ...(isCompact ? { marginTop: "3px" } : null) }}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => {
              e.stopPropagation();
              onToggleComplete(
                hostCurriculumKey,
                layoutNode.id,
                e.currentTarget.checked,
              );
            }}
          />
          {collection ? (
            <button
              type="button"
              data-curriculum-drag-handle="true"
              className={
                "appearance-none group/title flex gap-2 flex-1 min-w-0 text-left border-0 bg-transparent p-0 text-inherit cursor-pointer " +
                (isCompact ? "items-start" : "items-center")
              }
              style={{ maxHeight: "none", height: "auto", margin: 0 }}
              title={name}
              onClick={(e) => {
                e.stopPropagation();
                openCollectionInGallery(collection);
              }}
            >
              <span
                className={collectionIconClass}
                style={{
                  ...TITLE_ICON_STYLE,
                  ...(isCompact ? { marginTop: "3px" } : null),
                }}
                aria-hidden="true"
              />
              <span
                className={
                  "text-[17px] font-bold group-hover/title:underline " +
                  (isCompact ? "leading-snug break-words" : "truncate")
                }
              >
                {name}
              </span>
            </button>
          ) : (
            <span
              className={
                "flex gap-2 flex-1 min-w-0 text-[17px] font-bold " +
                (isCompact ? "items-start" : "items-center")
              }
              title={name}
            >
              <span
                className="icon icon-css icon-collection syllabus-gallery-group-icon shrink-0 opacity-50"
                style={{
                  ...TITLE_ICON_STYLE,
                  ...(isCompact ? { marginTop: "3px" } : null),
                }}
                aria-hidden="true"
              />
              <span
                className={isCompact ? "leading-snug break-words" : "truncate"}
              >
                {name}
              </span>
            </span>
          )}
          <div
            data-export-hide="true"
            className={
              isCompact
                ? "flex items-center rounded bg-white/90 dark:bg-neutral-900/90 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity"
                : "flex items-center shrink-0"
            }
            style={
              isCompact
                ? { position: "absolute", right: "4px", top: "4px" }
                : { flex: "0 0 auto" }
            }
          >
            {collection ? (
              <button
                type="button"
                className={NODE_ICON_BUTTON}
                title={getString("curriculum-open-in-gallery")}
                aria-label={getString("curriculum-open-in-gallery")}
                onClick={(e) => {
                  e.stopPropagation();
                  openCollectionInGallery(collection);
                }}
              >
                <ExternalLink size={16} />
              </button>
            ) : null}
            <button
              type="button"
              className={NODE_ICON_BUTTON}
              title={getString("curriculum-remove-node")}
              aria-label={getString("curriculum-remove-node")}
              onClick={(e) => {
                e.stopPropagation();
                onDeleteNode(hostCurriculumKey, layoutNode.id);
              }}
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>

        {isSyllabus ? (
          <div
            className={
              "flex items-center gap-1.5 text-[12px] text-neutral-500 dark:text-neutral-400" +
              (isCompact ? "" : " px-3")
            }
            style={isCompact ? undefined : { height: `${metaHeight}px` }}
            title={syllabusMetaText || getString("curriculum-syllabus-badge")}
          >
            <span className="px-1.5 py-0.5 rounded text-[12px] font-medium bg-purple-500/15 text-purple-600 dark:text-purple-300 shrink-0">
              {getString("curriculum-syllabus-badge")}
            </span>
            {syllabusMetaText ? (
              <span className="truncate">{syllabusMetaText}</span>
            ) : null}
          </div>
        ) : null}

        {displayMode === "compact" ? (
          <>
            <div className="text-[12px] text-neutral-500 dark:text-neutral-400">
              {collection ? (
                <CompactCountText
                  collectionId={collection.id}
                  isSyllabus={isSyllabus}
                  itemCount={items.length}
                />
              ) : (
                getString("curriculum-missing-stub")
              )}
            </div>
            {isSyllabus &&
            collection &&
            syllabusProgress &&
            syllabusProgress.total > 0 ? (
              <div
                {...READ_INDICATOR_ATTR}
                className="flex items-center gap-2"
                title={getString("pinned-syllabus-progress", {
                  args: {
                    done: syllabusProgress.done,
                    total: syllabusProgress.total,
                  },
                })}
              >
                <div className="syllabus-pinned-collection-progress-track">
                  <div
                    className="syllabus-pinned-collection-progress-fill"
                    style={{ width: `${syllabusProgress.percent}%` }}
                  />
                </div>
                <span className="syllabus-pinned-collection-progress-pct">
                  {syllabusProgress.percent}%
                </span>
              </div>
            ) : null}
          </>
        ) : (
          <MeasuredBody
            measureKey={bodyMeasureKey(layoutNode.id, displayMode, isExpanded)}
            onMeasure={onMeasureBody}
            padLeftForCheckboxes={
              displayMode === "card" && !!collection && items.length > 0
            }
            padTop={!!collection && items.length > 0}
          >
            {!collection || items.length === 0 ? (
              <div className="flex items-center justify-center h-16 rounded-md border border-dashed border-neutral-300 dark:border-neutral-700 text-sm text-neutral-500 dark:text-neutral-400">
                {getString(
                  collection
                    ? "curriculum-empty-collection"
                    : "curriculum-missing-stub",
                )}
              </div>
            ) : isSyllabus && (displayMode === "card" || isExpanded) ? (
              <SyllabusNodeBody
                collection={collection}
                layout={displayMode === "cover" ? "cover" : "card"}
                limit={isExpanded ? undefined : CARD_MAX_VISIBLE_ITEMS}
                toggle={(total) =>
                  renderExpandToggle(total, CARD_MAX_VISIBLE_ITEMS)
                }
              />
            ) : displayMode === "card" ? (
              <>
                <div className="syllabus-gallery-cards flex flex-col gap-2">
                  {(isExpanded
                    ? items
                    : items.slice(0, CARD_MAX_VISIBLE_ITEMS)
                  ).map((item) => (
                    <SlimSyllabusItemCard
                      key={item.key}
                      item={item}
                      collectionId={collection.id}
                      keyPrefix={`curriculum-${layoutNode.id}`}
                      density="row"
                      readerMode={true}
                      selectedIdentifiers={EMPTY_IDENTIFIERS}
                      selectedItemIds={null}
                      onIdentifierClick={handleCardClick}
                      onContextMenu={handleTileContextMenu}
                    />
                  ))}
                </div>
                {renderExpandToggle(items.length, CARD_MAX_VISIBLE_ITEMS)}
              </>
            ) : isExpanded ? (
              <div
                className="flex flex-col"
                style={{ gap: `${COVER_ROW_GAP}px` }}
              >
                {chunkArray(items, MAX_VISIBLE_COVERS).map(
                  (rowItems, rowIdx) => (
                    <div
                      key={`row-${rowIdx}`}
                      className="syllabus-explorer-cover-rail syllabus-curriculum-cover-rail"
                      style={{ height: `${COVER_RAIL_HEIGHT}px` }}
                    >
                      {rowItems.map((item) => renderCoverTile(item))}
                    </div>
                  ),
                )}
                {renderExpandToggle(items.length, MAX_VISIBLE_COVERS)}
              </div>
            ) : isSyllabus ? (
              <SyllabusCollapsedCoverRail
                collection={collection}
                nodeId={layoutNode.id}
                renderCoverTile={renderCoverTile}
                onTileClick={handleTileClick}
                onTileDoubleClick={handleTileDoubleClick}
                onTileContextMenu={handleTileContextMenu}
                onToggleExpand={onToggleExpand}
              />
            ) : (
              <div
                className="flex items-center"
                style={{ gap: `${COVER_GAP}px` }}
              >
                <div
                  className="syllabus-explorer-cover-rail syllabus-curriculum-cover-rail"
                  style={{ height: `${COVER_RAIL_HEIGHT}px` }}
                >
                  {visibleItems.map((item) => renderCoverTile(item))}
                </div>
                {overflowCount > 0 ? (
                  <button
                    type="button"
                    data-curriculum-expand-toggle={layoutNode.id}
                    title={getString("curriculum-show-all")}
                    aria-label={getString("curriculum-show-all")}
                    className="appearance-none text-sm font-semibold px-2.5 py-1.5 rounded-md border-0 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-600 dark:text-neutral-300 shrink-0 cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleExpand(layoutNode.id);
                    }}
                  >
                    +{overflowCount}
                  </button>
                ) : null}
              </div>
            )}
          </MeasuredBody>
        )}
      </div>

      <NodePort
        layoutNode={layoutNode}
        isConnecting={connect?.fromId === layoutNode.id}
        onPortPointerDown={onPortPointerDown}
      />
    </div>
  );
}

function ItemNodeCard(props: NodeCardProps) {
  const {
    layoutNode,
    libraryID,
    hostCurriculumKey,
    displayMode,
    onMeasureBody,
    effectiveScale,
    onDeleteNode,
    onToggleComplete,
    connect,
    reorderDrag,
    isDimmed,
    isHoverActive,
    onHoverStart,
    onHoverEnd,
    onPortPointerDown,
    onNodePointerDown,
  } = props;
  const isDropTarget =
    connect?.targetId === layoutNode.id && !connect.targetAnchor;
  const isDragging = reorderDrag?.nodeId === layoutNode.id;
  const itemKey =
    layoutNode.node.kind === "item" ? layoutNode.node.itemKey : "";
  const item = useMemo(
    () => (itemKey ? getItemByKey(libraryID, itemKey) : null),
    [libraryID, itemKey],
  );
  const title = item
    ? String(item.getField?.("title") || getString("untitled"))
    : getString("curriculum-missing-collection");
  const isCompleted =
    layoutNode.node.kind === "item"
      ? Boolean(layoutNode.node.completed)
      : false;
  const mountCovers = effectiveScale >= COVER_MOUNT_SCALE_THRESHOLD;
  const measureKey = bodyMeasureKey(layoutNode.id, displayMode, false);
  const cardRef = useMeasureCompactHeight(true, measureKey, onMeasureBody);
  const [progress, setProgress] = useState<AttachmentReadingProgress | null>(
    null,
  );

  useEffect(() => {
    if (!item) {
      setProgress(null);
      return;
    }
    let cancelled = false;
    void getPrimaryAttachmentProgress(item).then((resolved) => {
      if (!cancelled) {
        setProgress(resolved);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [item]);

  const itemMeta = useMemo(() => {
    if (!item) {
      return "";
    }
    const creator = getItemCreatorLine(item);
    let year = "";
    try {
      const raw =
        String(item.getField?.("year") || "") ||
        String(item.getField?.("date") || "");
      const m = raw.match(/\b(1[0-9]{3}|2[0-9]{3})\b/);
      year = m ? m[1] : raw.trim();
    } catch {
      // Field may not exist on this item type.
    }
    return [creator, year].filter(Boolean).join(" · ");
  }, [item]);

  return (
    <div
      data-curriculum-interactive="true"
      data-curriculum-node={layoutNode.id}
      {...readDoneAttr(!isHoverActive && isCompleted)}
      data-curriculum-host={hostCurriculumKey}
      style={{
        position: "absolute",
        left: `${layoutNode.x}px`,
        top: `${isDragging ? reorderDrag.y : layoutNode.y}px`,
        width: `${layoutNode.width}px`,
        height: `${layoutNode.height}px`,
        ...(isDragging
          ? { zIndex: 20, opacity: 0.92 }
          : isDimmed || (!isHoverActive && isCompleted)
            ? { opacity: 0.3 }
            : null),
      }}
      onPointerDown={(e) =>
        onNodePointerDown(layoutNode, e as unknown as PointerEvent)
      }
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className={
        "group rounded-lg border bg-white dark:bg-neutral-900 select-none transition-opacity " +
        (isDragging
          ? "cursor-grabbing shadow-lg border-blue-500 ring-2 ring-blue-500/40"
          : (item ? "cursor-pointer " : "") +
            (isDropTarget
              ? "border-blue-400 ring-2 ring-blue-400/40"
              : "border-neutral-300 dark:border-neutral-700"))
      }
      onClick={(e) => {
        if (!item) {
          return;
        }
        e.stopPropagation();
        selectItemInZotero(item);
      }}
      onDblClick={(e) => {
        if (!item) {
          return;
        }
        e.stopPropagation();
        void openItemBestAttachment(item);
      }}
      onContextMenu={(e) => handleNodeContextMenu(props, e)}
    >
      <div ref={cardRef} className="flex flex-col gap-2 p-3">
        <div
          className="flex items-center justify-between gap-2"
          style={{ flex: "0 0 auto" }}
        >
          <div className="flex items-center gap-2" style={{ flex: "0 0 auto" }}>
            <input
              type="checkbox"
              checked={isCompleted}
              aria-label={getString(
                isCompleted
                  ? "curriculum-mark-collection-unread"
                  : "curriculum-mark-collection-read",
              )}
              title={getString(
                isCompleted
                  ? "curriculum-mark-collection-unread"
                  : "curriculum-mark-collection-read",
              )}
              className="w-4 h-4 cursor-pointer shrink-0"
              style={{ margin: 0 }}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => {
                e.stopPropagation();
                onToggleComplete(
                  hostCurriculumKey,
                  layoutNode.id,
                  e.currentTarget.checked,
                );
              }}
            />
            <span
              className="icon icon-css icon-item-type syllabus-gallery-group-icon shrink-0"
              data-item-type={item?.itemType || "document"}
              style={TITLE_ICON_STYLE}
              aria-hidden="true"
            />
          </div>
          <div
            data-export-hide="true"
            className="flex items-center shrink-0 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity"
            style={{ flex: "0 0 auto" }}
          >
            {item ? (
              <button
                type="button"
                className={NODE_ICON_BUTTON}
                title={title}
                aria-label={title}
                onClick={(e) => {
                  e.stopPropagation();
                  void openItemBestAttachment(item);
                }}
              >
                <ExternalLink size={14} />
              </button>
            ) : null}
            <button
              type="button"
              className={NODE_ICON_BUTTON}
              title={getString("curriculum-remove-node")}
              aria-label={getString("curriculum-remove-node")}
              onClick={(e) => {
                e.stopPropagation();
                onDeleteNode(hostCurriculumKey, layoutNode.id);
              }}
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>

        <div
          className="text-[15px] font-bold leading-snug break-words"
          title={title}
        >
          {title}
        </div>

        {displayMode === "cover" && item ? (
          <div className="w-full">
            {mountCovers ? (
              <GalleryCover item={item} selected={false} visible={true} />
            ) : (
              <div
                className="w-full rounded bg-neutral-200 dark:bg-neutral-700"
                style={{ aspectRatio: "2 / 3" }}
              />
            )}
          </div>
        ) : null}

        {itemMeta ? (
          <div
            className="text-[12px] text-neutral-500 dark:text-neutral-400 truncate"
            title={itemMeta}
          >
            {itemMeta}
          </div>
        ) : null}

        {progress ? (
          <div
            {...READ_INDICATOR_ATTR}
            className="syllabus-gallery-progress"
            title={getString("gallery-page-of", {
              args: { page: progress.page, total: progress.total },
            })}
          >
            <div className="syllabus-gallery-progress-track">
              <div
                className="syllabus-gallery-progress-fill"
                style={{ width: `${progress.percent}%` }}
              />
            </div>
            <span className="syllabus-gallery-progress-pct">
              {progress.percent}%
            </span>
          </div>
        ) : null}
      </div>

      <NodePort
        layoutNode={layoutNode}
        isConnecting={connect?.fromId === layoutNode.id}
        onPortPointerDown={onPortPointerDown}
      />
    </div>
  );
}

function EmbeddedFrameNode(props: NodeCardProps) {
  const {
    layoutNode,
    hostCurriculumKey,
    recordsByKey,
    onDeleteNode,
    onZoomToFrame,
    connect,
    reorderDrag,
    isDimmed,
    onHoverStart,
    onHoverEnd,
    onPortPointerDown,
    onNodePointerDown,
  } = props;
  const isDropTarget =
    connect?.targetId === layoutNode.id && !connect.targetAnchor;
  const isDragging = reorderDrag?.nodeId === layoutNode.id;

  const targetKey =
    layoutNode.node.kind === "curriculum" ? layoutNode.node.curriculumKey : "";
  const targetRecord = targetKey ? recordsByKey.get(targetKey) : undefined;
  const name = targetRecord
    ? targetRecord.name
    : getString("curriculum-missing-map");

  return (
    <div
      data-curriculum-interactive="true"
      data-curriculum-node={layoutNode.id}
      data-curriculum-host={hostCurriculumKey}
      style={{
        position: "absolute",
        left: `${layoutNode.x}px`,
        top: `${isDragging ? reorderDrag.y : layoutNode.y}px`,
        width: `${layoutNode.width}px`,
        height: `${layoutNode.height}px`,
        ...(isDragging
          ? { zIndex: 20, opacity: 0.92 }
          : isDimmed
            ? { opacity: 0.3 }
            : null),
      }}
      onPointerDown={(e) =>
        onNodePointerDown(layoutNode, e as unknown as PointerEvent)
      }
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className={
        "rounded-xl border-2 border-dashed bg-neutral-50/70 dark:bg-neutral-900/50 select-none transition-opacity " +
        (isDragging
          ? "cursor-grabbing shadow-lg border-blue-500 ring-2 ring-blue-500/30"
          : isDropTarget
            ? "border-blue-400"
            : "border-neutral-400/70 dark:border-neutral-600")
      }
    >
      <div
        className="flex items-center gap-1 pl-4 pr-2 border-b border-neutral-200 dark:border-neutral-800"
        style={{ height: `${FRAME_HEADER_H}px` }}
        onContextMenu={(e) => handleNodeContextMenu(props, e)}
      >
        <span
          className="flex-1 min-w-0 text-[20px] font-bold truncate"
          title={name}
        >
          {name}
        </span>
        {targetRecord ? (
          <button
            type="button"
            data-export-hide="true"
            className={NODE_ICON_BUTTON}
            title={getString("curriculum-zoom-to-frame")}
            aria-label={getString("curriculum-zoom-to-frame")}
            onClick={() => onZoomToFrame(targetKey)}
          >
            <Maximize2 size={16} />
          </button>
        ) : null}
        <button
          type="button"
          data-export-hide="true"
          className={NODE_ICON_BUTTON}
          title={getString("curriculum-remove-node")}
          aria-label={getString("curriculum-remove-node")}
          onClick={() => onDeleteNode(hostCurriculumKey, layoutNode.id)}
        >
          <Trash2 size={16} />
        </button>
      </div>

      {layoutNode.childLayout ? (
        <div
          style={{
            position: "absolute",
            left: `${FRAME_PADDING}px`,
            top: `${FRAME_HEADER_H + FRAME_PADDING}px`,
            width: `${layoutNode.childLayout.width}px`,
            height: `${layoutNode.childLayout.height}px`,
          }}
        >
          <CurriculumFrame {...props} layout={layoutNode.childLayout} />
        </div>
      ) : (
        <div className="p-3 text-xs text-neutral-500">
          {getString("curriculum-missing-stub")}
        </div>
      )}

      <NodePort
        layoutNode={layoutNode}
        isConnecting={connect?.fromId === layoutNode.id}
        onPortPointerDown={onPortPointerDown}
      />
    </div>
  );
}

type CurriculumFrameProps = NodeActions & {
  layout: CurriculumLayout;
  libraryID: number;
  displayMode: CurriculumDisplayMode;
  expandedNodeIds: Set<string>;
  onToggleExpand: (nodeId: string) => void;
  onMeasureBody: (key: string, height: number) => void;
  effectiveScale: number;
  recordsByKey: Map<string, CurriculumRecord>;
};

const ANCHOR_SELECTOR =
  "[data-item-id], [data-curriculum-anchor-class], [data-explorer-class]";

/** Class or item an anchor-marked element stands for, if any. */
function anchorFromElement(el: Element): CurriculumAnchor | null {
  const itemId = Number.parseInt(el.getAttribute("data-item-id") || "", 10);
  if (Number.isInteger(itemId)) {
    const item = Zotero.Items.get(itemId);
    return item && !item.deleted ? { kind: "item", itemKey: item.key } : null;
  }
  const classAttr =
    el.getAttribute("data-curriculum-anchor-class") ??
    el.getAttribute("data-explorer-class");
  const classNumber = Number.parseInt(classAttr || "", 10);
  return Number.isInteger(classNumber) && String(classNumber) === classAttr
    ? { kind: "class", classNumber }
    : null;
}

type AnchorHit = {
  nodeId: string;
  anchor?: CurriculumAnchor;
  element?: Element;
};

/**
 * Node of `hostKey` under the pointer, plus the innermost class or item inside
 * it (items win over the class that contains them). Anchors inside nested
 * frames are ignored, so they hit the embed node as a whole.
 */
function anchorHitAtPoint(
  doc: Document,
  x: number,
  y: number,
  hostKey: string,
): AnchorHit | null {
  let el: Element | null = doc.elementFromPoint(x, y);
  let candidate: { element: Element; anchor: CurriculumAnchor } | null = null;
  while (el) {
    if (el.hasAttribute("data-curriculum-node")) {
      if (el.getAttribute("data-curriculum-host") === hostKey) {
        const nodeId = el.getAttribute("data-curriculum-node")!;
        return candidate &&
          el.getAttribute("data-curriculum-anchors") === "true"
          ? { nodeId, anchor: candidate.anchor, element: candidate.element }
          : { nodeId };
      }
      candidate = null;
    } else if (!candidate && el.matches?.(ANCHOR_SELECTOR)) {
      const anchor = anchorFromElement(el);
      if (anchor) {
        candidate = { element: el, anchor };
      }
    }
    el = el.parentElement;
  }
  return null;
}

/** First rendered element for `anchor` inside node `nodeId` of `hostKey`. */
function findAnchorElement(
  container: Element,
  hostKey: string,
  nodeId: string,
  anchor: CurriculumAnchor,
  libraryID: number,
): Element | null {
  const nodeEl = container.querySelector(
    `[data-curriculum-host="${CSS.escape(hostKey)}"][data-curriculum-node="${CSS.escape(nodeId)}"][data-curriculum-anchors="true"]`,
  );
  if (!nodeEl) {
    return null;
  }
  if (anchor.kind === "class") {
    const n = anchor.classNumber;
    return nodeEl.querySelector(
      `[data-curriculum-anchor-class="${n}"], [data-explorer-class="${n}"]`,
    );
  }
  const item = getItemByKey(libraryID, anchor.itemKey);
  return item ? nodeEl.querySelector(`[data-item-id="${item.id}"]`) : null;
}

/** Furthest a class anchor sits below the class block's top edge. */
const CLASS_ANCHOR_MAX_Y = 18;

/**
 * Where arrows leave (right edge) and arrive (left edge) for a sub-element.
 * Items attach at their vertical centre; classes near their heading, because
 * a class block can be very tall.
 */
function anchorPoints(
  anchor: CurriculumAnchor,
  rect: Rect,
): { out: Point; in: Point } {
  const y =
    rect.y +
    (anchor.kind === "class"
      ? Math.min(rect.height / 2, CLASS_ANCHOR_MAX_Y)
      : rect.height / 2);
  return {
    out: { x: rect.x + rect.width, y },
    in: { x: rect.x, y },
  };
}

/** `el`'s bounding box in the frame container's unscaled coordinates. */
function localRect(container: Element, el: Element, layoutWidth: number): Rect {
  const c = container.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  const scale = c.width / layoutWidth || 1;
  return {
    x: (r.left - c.left) / scale,
    y: (r.top - c.top) / scale,
    width: r.width / scale,
    height: r.height / scale,
  };
}

/**
 * Shared row track the dragged box belongs in. Compares `dragY` against each
 * row's top Y coordinate across the map so nodes can snap into empty or
 * occupied rows in their column.
 */
function computeReorderTarget(
  dragged: LayoutNode,
  dragY: number,
  rowTops: readonly number[],
): { targetRow: number; originalRow: number } {
  const originalRow = dragged.row;
  let targetRow = 0;
  let bestDist = Math.abs(dragY - (rowTops[0] ?? dragged.y));
  for (let i = 1; i < rowTops.length; i++) {
    const dist = Math.abs(dragY - rowTops[i]);
    if (dist < bestDist) {
      bestDist = dist;
      targetRow = i;
    }
  }
  return { targetRow, originalRow };
}

/**
 * Compute updated row indices for all nodes in a column when `draggedId` moves
 * to `targetRow`. If `targetRow` is empty, siblings stay put; if occupied, the
 * contiguous block starting at `targetRow` shifts one row toward the dragged
 * node's original row.
 */
function resolveColumnRowPlacement(
  rankNodes: readonly LayoutNode[],
  draggedId: string,
  targetRow: number,
): Map<string, number> {
  const rowById = new Map<string, number>();
  let originalRow = targetRow;
  const occupantByRow = new Map<number, string>();
  for (const n of rankNodes) {
    rowById.set(n.id, n.row);
    if (n.id === draggedId) {
      originalRow = n.row;
    } else {
      occupantByRow.set(n.row, n.id);
    }
  }
  if (targetRow === originalRow) {
    return rowById;
  }
  if (occupantByRow.has(targetRow)) {
    const step = targetRow > originalRow ? -1 : 1;
    const chain: Array<{ id: string; fromRow: number }> = [];
    let r = targetRow;
    while (occupantByRow.has(r)) {
      chain.push({ id: occupantByRow.get(r)!, fromRow: r });
      r += step;
    }
    for (const entry of chain) {
      rowById.set(entry.id, entry.fromRow + step);
    }
  }
  rowById.set(draggedId, targetRow);
  return rowById;
}

type ColumnPlanEntry = { id: string; rankOrder: number; row?: number };

/**
 * New top-to-bottom order and row pins for a column after a drag. Only the
 * dragged node gains a pin; displaced nodes keep (shifted) pins they already
 * had, and unpinned nodes stay unpinned so they keep following on naturally.
 */
function planColumnMove(
  rankNodes: readonly LayoutNode[],
  draggedId: string,
  targetRow: number,
): ColumnPlanEntry[] {
  const nextRows = resolveColumnRowPlacement(rankNodes, draggedId, targetRow);
  const ordered = [...rankNodes].sort(
    (a, b) => (nextRows.get(a.id) ?? a.row) - (nextRows.get(b.id) ?? b.row),
  );
  return ordered.map((n, idx) => {
    const nextRow = nextRows.get(n.id) ?? n.row;
    const pin =
      n.id === draggedId
        ? targetRow
        : typeof n.node.row === "number" && nextRow !== n.row
          ? nextRow
          : n.node.row;
    return {
      id: n.id,
      rankOrder: idx,
      ...(typeof pin === "number" && pin > idx ? { row: pin } : {}),
    };
  });
}

function sameRectMap(a: Map<string, Rect>, b: Map<string, Rect>): boolean {
  if (a.size !== b.size) {
    return false;
  }
  for (const [key, r] of b) {
    const p = a.get(key);
    if (
      !p ||
      Math.abs(p.x - r.x) >= 0.5 ||
      Math.abs(p.y - r.y) >= 0.5 ||
      Math.abs(p.width - r.width) >= 0.5 ||
      Math.abs(p.height - r.height) >= 0.5
    ) {
      return false;
    }
  }
  return true;
}

function CurriculumFrame(props: CurriculumFrameProps) {
  const {
    layout,
    libraryID,
    displayMode,
    effectiveScale,
    recordsByKey,
    onAddEdge,
    onAddAfter,
    onDeleteEdge,
    onReorderRank,
  } = props;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [connect, setConnect] = useState<ConnectState | null>(null);
  const [reorderDrag, setReorderDrag] = useState<ReorderDragState | null>(null);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [hoverAnchor, setHoverAnchor] = useState<HoverAnchor | null>(null);
  const gestureCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => () => gestureCleanupRef.current?.(), []);

  const hoverReach = useMemo(() => {
    if (!hoveredNodeId || connect || reorderDrag) {
      return null;
    }
    const doc = recordsByKey.get(layout.curriculumKey)?.document;
    if (!doc) {
      return null;
    }
    const incoming = new Map<string, string[]>();
    const outgoing = new Map<string, string[]>();
    for (const edge of doc.edges) {
      let inc = incoming.get(edge.to);
      if (!inc) {
        inc = [];
        incoming.set(edge.to, inc);
      }
      inc.push(edge.from);
      let out = outgoing.get(edge.from);
      if (!out) {
        out = [];
        outgoing.set(edge.from, out);
      }
      out.push(edge.to);
    }
    const ancestors = new Set<string>([hoveredNodeId]);
    const aQueue = [hoveredNodeId];
    while (aQueue.length > 0) {
      const cur = aQueue.pop()!;
      for (const prev of incoming.get(cur) ?? []) {
        if (!ancestors.has(prev)) {
          ancestors.add(prev);
          aQueue.push(prev);
        }
      }
    }
    const descendants = new Set<string>([hoveredNodeId]);
    const dQueue = [hoveredNodeId];
    while (dQueue.length > 0) {
      const cur = dQueue.pop()!;
      for (const next of outgoing.get(cur) ?? []) {
        if (!descendants.has(next)) {
          descendants.add(next);
          dQueue.push(next);
        }
      }
    }
    const nodeIds = new Set<string>([...ancestors, ...descendants]);
    return { ancestors, descendants, nodeIds };
  }, [hoveredNodeId, connect, recordsByKey, layout.curriculumKey]);

  const startConnect = useCallback(
    (source: ConnectSource, down: PointerEvent) => {
      const container = containerRef.current;
      if (!container) {
        return;
      }
      gestureCleanupRef.current?.();
      setHoverAnchor(null);
      const doc = container.ownerDocument;
      const hostKey = layout.curriculumKey;
      const hostDoc = recordsByKey.get(hostKey)?.document;
      const fromId = source.nodeId;
      const fromAnchor = source.anchor;
      const start = source.start;
      const origin = { x: down.clientX, y: down.clientY };
      let dragging = false;
      let targetId: string | null = null;
      let targetAnchor: CurriculumAnchor | undefined;
      let highlighted: Element | null = null;

      const setHighlight = (el: Element | null) => {
        if (highlighted === el) {
          return;
        }
        highlighted?.removeAttribute("data-curriculum-drop-anchor");
        el?.setAttribute("data-curriculum-drop-anchor", "true");
        highlighted = el;
      };

      const toLocal = (clientX: number, clientY: number): Point => {
        const rect = container.getBoundingClientRect();
        const scale = rect.width / layout.width || 1;
        return {
          x: (clientX - rect.left) / scale,
          y: (clientY - rect.top) / scale,
        };
      };

      const onMove = (e: PointerEvent) => {
        if (
          !dragging &&
          Math.hypot(e.clientX - origin.x, e.clientY - origin.y) <
            PORT_DRAG_THRESHOLD
        ) {
          return;
        }
        dragging = true;
        const hit = anchorHitAtPoint(doc, e.clientX, e.clientY, hostKey);
        const valid = (anchor?: CurriculumAnchor) =>
          !!hit &&
          hit.nodeId !== fromId &&
          (!hostDoc ||
            canAddEdge(hostDoc, fromId, hit.nodeId, fromAnchor, anchor));
        let end: Point | null = null;
        if (hit?.anchor && hit.element && valid(hit.anchor)) {
          targetId = hit.nodeId;
          targetAnchor = hit.anchor;
          end = anchorPoints(
            hit.anchor,
            localRect(container, hit.element, layout.width),
          ).in;
          setHighlight(hit.element);
        } else if (hit && valid()) {
          targetId = hit.nodeId;
          targetAnchor = undefined;
          const target = layout.nodes.find((n) => n.id === hit.nodeId);
          end = target
            ? { x: target.x, y: target.y + nodeAnchorOffsetY(target.height) }
            : null;
          setHighlight(null);
        } else {
          targetId = null;
          targetAnchor = undefined;
          setHighlight(null);
        }
        setConnect({
          fromId,
          start,
          end: end ?? toLocal(e.clientX, e.clientY),
          targetId,
          targetAnchor,
        });
      };

      const finish = () => {
        doc.removeEventListener("pointermove", onMove, true);
        doc.removeEventListener("pointerup", onUp, true);
        doc.removeEventListener("keydown", onKey, true);
        setHighlight(null);
        gestureCleanupRef.current = null;
        setConnect(null);
      };

      const onUp = (e: PointerEvent) => {
        e.stopPropagation();
        const wasDragging = dragging;
        const to = targetId;
        const toAnchor = targetAnchor;
        finish();
        if (!wasDragging) {
          onAddAfter(hostKey, fromId, fromAnchor);
        } else if (to) {
          onAddEdge(hostKey, fromId, to, fromAnchor, toAnchor);
        }
      };

      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          finish();
        }
      };

      doc.addEventListener("pointermove", onMove, true);
      doc.addEventListener("pointerup", onUp, true);
      doc.addEventListener("keydown", onKey, true);
      gestureCleanupRef.current = finish;
    },
    [layout, recordsByKey, onAddEdge, onAddAfter],
  );

  const handlePortPointerDown = useCallback(
    (ln: LayoutNode, down: PointerEvent) =>
      startConnect(
        {
          nodeId: ln.id,
          start: {
            x: ln.x + ln.width,
            y: ln.y + nodeAnchorOffsetY(ln.height),
          },
        },
        down,
      ),
    [startConnect],
  );

  const anchorPortsEnabled =
    displayMode !== "compact" &&
    effectiveScale >= COVER_MOUNT_SCALE_THRESHOLD &&
    !connect &&
    !reorderDrag;

  const handleContainerPointerMove = useCallback(
    (e: JSX.TargetedPointerEvent<HTMLDivElement>) => {
      const container = containerRef.current;
      if (!container || !anchorPortsEnabled) {
        return;
      }
      const target = e.target as Element | null;
      if (target?.closest?.('[data-curriculum-anchor-port="true"]')) {
        return;
      }
      const hit = anchorHitAtPoint(
        container.ownerDocument,
        e.clientX,
        e.clientY,
        layout.curriculumKey,
      );
      if (!hit?.anchor || !hit.element) {
        setHoverAnchor((cur) => (cur ? null : cur));
        return;
      }
      const anchor = hit.anchor;
      const point = anchorPoints(
        anchor,
        localRect(container, hit.element, layout.width),
      ).out;
      setHoverAnchor((cur) =>
        cur &&
        cur.nodeId === hit.nodeId &&
        curriculumAnchorKey(cur.anchor) === curriculumAnchorKey(anchor) &&
        Math.abs(cur.point.x - point.x) < 0.5 &&
        Math.abs(cur.point.y - point.y) < 0.5
          ? cur
          : { nodeId: hit.nodeId, anchor, point },
      );
    },
    [anchorPortsEnabled, layout.curriculumKey, layout.width],
  );

  // Positions of the classes / items that saved edges attach to, in frame
  // coordinates. Re-measured after every render and whenever an anchored
  // element resizes (covers load asynchronously).
  const [anchorRects, setAnchorRects] = useState<Map<string, Rect>>(
    () => new Map(),
  );
  const hostDocument = recordsByKey.get(layout.curriculumKey)?.document;
  const measureAnchors = useCallback(() => {
    const container = containerRef.current;
    if (!container || !hostDocument) {
      return [] as Element[];
    }
    const next = new Map<string, Rect>();
    const elements: Element[] = [];
    const measure = (nodeId: string, anchor: CurriculumAnchor | undefined) => {
      if (!anchor) {
        return;
      }
      const key = `${nodeId}\0${curriculumAnchorKey(anchor)}`;
      if (next.has(key)) {
        return;
      }
      const el = findAnchorElement(
        container,
        layout.curriculumKey,
        nodeId,
        anchor,
        libraryID,
      );
      if (el) {
        elements.push(el);
        next.set(key, localRect(container, el, layout.width));
      }
    };
    for (const edge of hostDocument.edges) {
      measure(edge.from, edge.fromAnchor);
      measure(edge.to, edge.toAnchor);
    }
    setAnchorRects((prev) => (sameRectMap(prev, next) ? prev : next));
    return elements;
  }, [hostDocument, layout.curriculumKey, layout.width, libraryID]);

  useLayoutEffect(() => {
    measureAnchors();
  });

  useEffect(() => {
    const container = containerRef.current;
    const Observer = container?.ownerDocument.defaultView?.ResizeObserver;
    if (!container || !Observer) {
      return;
    }
    const observer = new Observer(() => measureAnchors());
    observer.observe(container);
    for (const el of measureAnchors()) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, [measureAnchors, layout]);

  const handleNodePointerDown = useCallback(
    (ln: LayoutNode, down: PointerEvent) => {
      if (down.button !== 0) {
        return;
      }
      const target = down.target as Element | null;
      if (
        target?.closest?.(
          'button:not([data-curriculum-drag-handle="true"]), input, textarea, select, a',
        )
      ) {
        return;
      }
      const container = containerRef.current;
      if (!container) {
        return;
      }
      const rankNodes = layout.ranks.get(ln.rank) ?? [];
      const rowTops = layout.rowTops;
      if (rowTops.length <= 1 || rankNodes.length === 0) {
        return;
      }
      down.stopPropagation();
      gestureCleanupRef.current?.();
      const doc = container.ownerDocument;
      const hostKey = layout.curriculumKey;
      const origin = { x: down.clientX, y: down.clientY };
      let dragging = false;
      const originalRow = ln.row;
      let latestTargetRow = originalRow;
      const minY = rowTops[0];
      const maxY = rowTops[rowTops.length - 1];

      const onMove = (e: PointerEvent) => {
        if (
          !dragging &&
          Math.hypot(e.clientX - origin.x, e.clientY - origin.y) <
            NODE_DRAG_THRESHOLD
        ) {
          return;
        }
        dragging = true;
        const rect = container.getBoundingClientRect();
        const scale = rect.width / layout.width || 1;
        const deltaY = (e.clientY - origin.y) / scale;
        const dragY = Math.min(maxY, Math.max(minY, ln.y + deltaY));
        const computed = computeReorderTarget(ln, dragY, rowTops);
        latestTargetRow = computed.targetRow;
        setReorderDrag({
          nodeId: ln.id,
          rank: ln.rank,
          y: dragY,
          ...computed,
        });
      };

      const finish = () => {
        doc.removeEventListener("pointermove", onMove, true);
        doc.removeEventListener("pointerup", onUp, true);
        doc.removeEventListener("keydown", onKey, true);
        gestureCleanupRef.current = null;
        setReorderDrag(null);
      };

      const onUp = (e: PointerEvent) => {
        const wasDragging = dragging;
        const targetRow = latestTargetRow;
        finish();
        if (!wasDragging) {
          return;
        }
        e.stopPropagation();
        const suppressClick = (clickEvent: MouseEvent) => {
          clickEvent.stopPropagation();
          clickEvent.preventDefault();
        };
        doc.addEventListener("click", suppressClick, true);
        setTimeout(
          () => doc.removeEventListener("click", suppressClick, true),
          0,
        );
        if (targetRow !== originalRow) {
          onReorderRank(hostKey, planColumnMove(rankNodes, ln.id, targetRow));
        }
      };

      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          finish();
        }
      };

      doc.addEventListener("pointermove", onMove, true);
      doc.addEventListener("pointerup", onUp, true);
      doc.addEventListener("keydown", onKey, true);
      gestureCleanupRef.current = finish;
    },
    [layout, onReorderRank],
  );

  const markerId = `curriculum-arrow-${layout.curriculumKey}`;
  const docEdgeById = useMemo(
    () => new Map((hostDocument?.edges ?? []).map((e) => [e.id, e])),
    [hostDocument],
  );
  // Arrows into or out of a class / item cross their node's box, so they are
  // drawn above the nodes; plain node-to-node arrows stay underneath.
  const isAnchoredEdge = (edgeId: string) => {
    const docEdge = docEdgeById.get(edgeId);
    return !!(docEdge?.fromAnchor || docEdge?.toAnchor);
  };
  const nodeEdges = layout.edges.filter((e) => !isAnchoredEdge(e.id));
  const anchoredEdges = layout.edges.filter((e) => isAnchoredEdge(e.id));

  const renderEdge = (edge: CurriculumLayout["edges"][number]) => {
    const isDimmed = hoverReach
      ? !(
          (hoverReach.ancestors.has(edge.from) &&
            hoverReach.ancestors.has(edge.to)) ||
          (hoverReach.descendants.has(edge.from) &&
            hoverReach.descendants.has(edge.to))
        )
      : false;
    const docEdge = docEdgeById.get(edge.id);
    const anchored = !!(docEdge?.fromAnchor || docEdge?.toAnchor);
    const fromRect = docEdge?.fromAnchor
      ? anchorRects.get(
          `${edge.from}\0${curriculumAnchorKey(docEdge.fromAnchor)}`,
        )
      : undefined;
    const toRect = docEdge?.toAnchor
      ? anchorRects.get(`${edge.to}\0${curriculumAnchorKey(docEdge.toAnchor)}`)
      : undefined;
    const anchorMissing =
      (!!docEdge?.fromAnchor && !fromRect) || (!!docEdge?.toAnchor && !toRect);
    // Measured anchor rects already follow a node being reorder-dragged.
    const fromOffset = dragOffsetById.get(edge.from) ?? 0;
    const toOffset = dragOffsetById.get(edge.to) ?? 0;
    const start =
      fromRect && docEdge?.fromAnchor
        ? anchorPoints(docEdge.fromAnchor, fromRect).out
        : fromOffset
          ? { x: edge.start.x, y: edge.start.y + fromOffset }
          : edge.start;
    const end =
      toRect && docEdge?.toAnchor
        ? anchorPoints(docEdge.toAnchor, toRect).in
        : toOffset
          ? { x: edge.end.x, y: edge.end.y + toOffset }
          : edge.end;
    const d = edgeBezierPath(start, end);
    return (
      <g
        key={edge.id}
        data-curriculum-edge={edge.id}
        className={
          "transition-opacity " +
          (anchored
            ? "text-neutral-500 dark:text-neutral-400"
            : "text-neutral-400 dark:text-neutral-500")
        }
        style={isDimmed ? { opacity: 0.25 } : undefined}
      >
        {anchored ? (
          // Halo so the arrow stays legible where it crosses covers and text.
          <path
            d={d}
            fill="none"
            strokeWidth={5}
            strokeLinecap="round"
            className="stroke-white dark:stroke-neutral-900"
          />
        ) : null}
        <path
          d={d}
          fill="none"
          stroke="currentColor"
          strokeWidth={anchored ? 2 : 1.75}
          strokeDasharray={anchorMissing ? "5 4" : undefined}
          markerEnd={`url(#${markerId})`}
          className="pointer-events-auto cursor-pointer hover:text-red-500"
          data-curriculum-interactive="true"
          onClick={(e) => {
            e.stopPropagation();
            onDeleteEdge(layout.curriculumKey, edge.id);
          }}
        >
          <title>{getString("curriculum-remove-edge-tooltip")}</title>
        </path>
      </g>
    );
  };
  const { dragOffsetById, dropSlot } = useMemo(() => {
    const offsets = new Map<string, number>();
    if (!reorderDrag) {
      return { dragOffsetById: offsets, dropSlot: null };
    }
    const rankNodes = layout.ranks.get(reorderDrag.rank) ?? [];
    const dragged = rankNodes.find((n) => n.id === reorderDrag.nodeId);
    if (!dragged || rankNodes.length === 0) {
      return { dragOffsetById: offsets, dropSlot: null };
    }
    offsets.set(dragged.id, reorderDrag.y - dragged.y);

    // Re-run the real column placement on the planned result so the preview
    // matches where nodes land after drop (row tracks can shift too).
    const plan = planColumnMove(rankNodes, dragged.id, reorderDrag.targetRow);
    const byId = new Map(layout.nodes.map((n) => [n.id, n]));
    const columns: ColumnEntry[][] = [];
    for (const [rank, nodes] of layout.ranks) {
      columns.push(
        rank === reorderDrag.rank
          ? plan.map((p) => ({
              id: p.id,
              height: byId.get(p.id)!.height,
              row: p.row,
            }))
          : nodes.map((n) => ({ id: n.id, height: n.height, row: n.node.row })),
      );
    }
    const rowTops = computeRowTops(columns);
    let slot: Rect | null = null;
    for (const column of columns) {
      for (const { id, y } of placeColumn(column, rowTops)) {
        const ln = byId.get(id);
        if (!ln) {
          continue;
        }
        if (id === dragged.id) {
          slot = { x: ln.x, y, width: ln.width, height: ln.height };
        } else if (y !== ln.y) {
          offsets.set(id, y - ln.y);
        }
      }
    }
    return { dragOffsetById: offsets, dropSlot: slot };
  }, [reorderDrag, layout]);

  return (
    <div
      ref={containerRef}
      data-curriculum-frame={layout.curriculumKey}
      style={{
        position: "relative",
        width: `${layout.width}px`,
        height: `${layout.height}px`,
      }}
      onPointerMove={handleContainerPointerMove}
      onPointerLeave={() => setHoverAnchor(null)}
    >
      <svg
        width={layout.width}
        height={layout.height}
        className="absolute inset-0 pointer-events-none overflow-visible"
      >
        <defs>
          <marker
            id={markerId}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" />
          </marker>
        </defs>
        {nodeEdges.map(renderEdge)}
      </svg>

      {layout.nodes.map((ln) => {
        const nodeProps: NodeCardProps = {
          ...props,
          layoutNode:
            ln.id !== reorderDrag?.nodeId && dragOffsetById.has(ln.id)
              ? { ...ln, y: ln.y + dragOffsetById.get(ln.id)! }
              : ln,
          hostCurriculumKey: layout.curriculumKey,
          connect,
          reorderDrag,
          isDimmed: hoverReach ? !hoverReach.nodeIds.has(ln.id) : false,
          isHoverActive: hoverReach !== null,
          onHoverStart: () => setHoveredNodeId(ln.id),
          onHoverEnd: () =>
            setHoveredNodeId((cur) => (cur === ln.id ? null : cur)),
          onPortPointerDown: handlePortPointerDown,
          onNodePointerDown: handleNodePointerDown,
        };
        return ln.node.kind === "collection" ? (
          <CollectionNodeCard key={ln.id} {...nodeProps} />
        ) : ln.node.kind === "item" ? (
          <ItemNodeCard key={ln.id} {...nodeProps} />
        ) : (
          <EmbeddedFrameNode key={ln.id} {...nodeProps} />
        );
      })}

      {anchoredEdges.length > 0 ? (
        <svg
          width={layout.width}
          height={layout.height}
          className="absolute inset-0 pointer-events-none overflow-visible"
          style={{ zIndex: 5 }}
        >
          {anchoredEdges.map(renderEdge)}
        </svg>
      ) : null}

      {dropSlot ? (
        <div
          className="pointer-events-none absolute rounded-lg"
          style={{
            left: `${dropSlot.x}px`,
            top: `${dropSlot.y}px`,
            width: `${dropSlot.width}px`,
            height: `${dropSlot.height}px`,
            border: "2px dashed var(--accent-blue, #2255e0)",
            background:
              "color-mix(in srgb, var(--accent-blue, #2255e0) 15%, transparent)",
          }}
        />
      ) : null}

      {hoverAnchor && anchorPortsEnabled ? (
        <PortButton
          label={getString("curriculum-anchor-port-tooltip")}
          isConnecting={false}
          anchorPort
          className=""
          style={{
            left: `${hoverAnchor.point.x - 10}px`,
            top: `${hoverAnchor.point.y}px`,
            zIndex: 15,
          }}
          onPortPointerDown={(e) =>
            startConnect(
              {
                nodeId: hoverAnchor.nodeId,
                anchor: hoverAnchor.anchor,
                start: hoverAnchor.point,
              },
              e,
            )
          }
        />
      ) : null}

      {connect ? (
        <svg
          width={layout.width}
          height={layout.height}
          className="absolute inset-0 pointer-events-none overflow-visible text-blue-500"
          style={{ zIndex: 10 }}
        >
          <path
            d={edgeBezierPath(connect.start, connect.end)}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeDasharray={connect.targetId ? undefined : "6 4"}
            markerEnd={`url(#${markerId})`}
          />
        </svg>
      ) : null}
    </div>
  );
}

export function CurriculumPage({ libraryID }: { libraryID: number }) {
  const curricula = useCurriculaForLibrary(libraryID);
  const requestedCurriculum = useRequestedCurriculum(libraryID);
  // Subscribe to PRO changes so cover ordering updates live.
  usePersonalReadingOrderGeneration();

  const [activeKey, setActiveKey] = useState<string | null>(() => {
    const requested = requestedCurriculum?.noteKey;
    if (requested && curricula.some((c) => c.noteKey === requested)) {
      return requested;
    }
    const saved = getLastSelectedCurriculumKey(libraryID);
    if (saved && curricula.some((c) => c.noteKey === saved)) {
      return saved;
    }
    return curricula[0]?.noteKey ?? null;
  });
  const [focusedKey, setFocusedKey] = useState<string | null>(null);

  useEffect(() => {
    if (
      requestedCurriculum?.noteKey &&
      curricula.some((c) => c.noteKey === requestedCurriculum.noteKey)
    ) {
      setActiveKey(requestedCurriculum.noteKey);
      setFocusedKey(requestedCurriculum.noteKey);
    }
  }, [requestedCurriculum?.seq, requestedCurriculum?.noteKey, curricula]);
  const [camera, setCamera] = useState<Camera>({
    x: INITIAL_OFFSET,
    y: INITIAL_OFFSET,
    scale: 1,
  });
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [renaming, setRenaming] = useState(false);
  const [renameDraft, setRenameDraft] = useState("");
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const pageRef = useRef<HTMLDivElement | null>(null);
  // While exporting, render at full scale so covers mount regardless of zoom.
  const [exporting, setExporting] = useState(false);
  const [exportMode, setExportMode] = useState<CurriculumDisplayMode | null>(
    null,
  );
  const [exportExpandedIds, setExportExpandedIds] =
    useState<Set<string> | null>(null);
  const exportReadyRef = useRef<(() => void) | null>(null);
  useEffect(() => {
    if (exporting) {
      exportReadyRef.current?.();
      exportReadyRef.current = null;
    }
  }, [exporting, exportMode, exportExpandedIds]);
  const panStateRef = useRef<{
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  useEffect(() => {
    if (curricula.length === 0) {
      setActiveKey(null);
      return;
    }
    if (!activeKey || !curricula.some((c) => c.noteKey === activeKey)) {
      const saved = getLastSelectedCurriculumKey(libraryID);
      const next =
        saved && curricula.some((c) => c.noteKey === saved)
          ? saved
          : curricula[0].noteKey;
      setActiveKey(next);
    }
  }, [curricula, activeKey, libraryID]);

  useEffect(() => {
    if (activeKey && curricula.some((c) => c.noteKey === activeKey)) {
      setLastSelectedCurriculumKey(libraryID, activeKey);
    }
  }, [libraryID, activeKey, curricula]);

  const recordsByKey = useMemo(() => {
    const map = new Map<string, CurriculumRecord>();
    for (const c of curricula) {
      map.set(c.noteKey, c);
    }
    return map;
  }, [curricula]);

  const activeRecord = activeKey ? (recordsByKey.get(activeKey) ?? null) : null;

  const [publishStatus, setPublishStatus] = useState<CollectionPublishUiStatus>(
    { kind: "idle" },
  );
  const [publishedUrl, setPublishedUrl] = useState<string | null>(null);
  useEffect(() => {
    setPublishedUrl(
      activeRecord
        ? getPublishedCurriculumUrl(
            activeRecord.libraryID,
            activeRecord.noteKey,
          )
        : null,
    );
    setPublishStatus({ kind: "idle" });
  }, [activeRecord?.libraryID, activeRecord?.noteKey]);

  useEffect(() => {
    const title =
      activeRecord?.name?.trim() || getString("view-tab-curriculum");
    TabManager.renameTab(`syllabus-curriculum-tab-${libraryID}`, title);
  }, [libraryID, activeRecord?.name]);

  const getDocument = useCallback(
    (key: string): CurriculumDocument | null =>
      recordsByKey.get(key)?.document ?? null,
    [recordsByKey],
  );

  const [displayMode, setDisplayMode] = useCurriculumDisplayMode();
  const effectiveDisplayMode = exportMode ?? displayMode;
  const [expandedNodeIds, setExpandedNodeIds] = useState<Set<string>>(
    () => new Set(),
  );
  const effectiveExpandedNodeIds = exportExpandedIds ?? expandedNodeIds;
  const handleToggleExpand = useCallback((nodeId: string) => {
    setExpandedNodeIds((prev) => {
      const next = new Set(prev);
      if (next.has(nodeId)) {
        next.delete(nodeId);
      } else {
        next.add(nodeId);
      }
      return next;
    });
  }, []);

  const [measuredBodies, setMeasuredBodies] = useState<Map<string, number>>(
    () => new Map(),
  );
  const handleMeasureBody = useCallback((key: string, height: number) => {
    setMeasuredBodies((prev) =>
      prev.get(key) === height ? prev : new Map(prev).set(key, height),
    );
  }, []);

  const collectionKeys = useMemo(
    () =>
      curricula.flatMap((c) =>
        c.document.nodes.flatMap((node) =>
          node.kind === "collection" ? [node.collectionKey] : [],
        ),
      ),
    [curricula],
  );
  const collectionFacts = useCurriculumCollectionFacts(
    libraryID,
    collectionKeys,
  );

  const layout = useMemo(() => {
    if (!activeRecord) {
      return null;
    }
    return layoutCurriculum(activeRecord.noteKey, {
      getDocument,
      getCollectionItemCount: (collectionKey) =>
        collectionFacts.get(collectionKey)?.itemCount ?? null,
      hasItem: (itemKey) => Boolean(getItemByKey(libraryID, itemKey)),
      isSyllabusCollection: (collectionKey) =>
        collectionFacts.get(collectionKey)?.isSyllabus ?? false,
      isNodeExpanded: (nodeId) => effectiveExpandedNodeIds.has(nodeId),
      getMeasuredBodyHeight: (nodeId) =>
        measuredBodies.get(
          bodyMeasureKey(
            nodeId,
            effectiveDisplayMode,
            effectiveExpandedNodeIds.has(nodeId),
          ),
        ),
      displayMode: effectiveDisplayMode,
    });
  }, [
    activeRecord,
    getDocument,
    collectionFacts,
    libraryID,
    effectiveDisplayMode,
    effectiveExpandedNodeIds,
    measuredBodies,
  ]);
  const layoutRef = useRef(layout);
  layoutRef.current = layout;

  const framePaths = useMemo(() => {
    const map = new Map<string, BreadcrumbItem[]>();
    if (layout) {
      collectFrameRects(layout, 0, 0, recordsByKey, [], map);
    }
    return map;
  }, [layout, recordsByKey]);

  const fitRect = useCallback((rect: Rect, maxScale = MAX_SCALE) => {
    const vp = viewportRef.current;
    if (!vp) {
      return;
    }
    const vw = vp.clientWidth || 800;
    const vh = vp.clientHeight || 500;
    const pad = 32;
    const scale = Math.min(
      maxScale,
      Math.max(
        MIN_SCALE,
        Math.min((vw - pad * 2) / rect.width, (vh - pad * 2) / rect.height),
      ),
    );
    setCamera({
      x: (vw - rect.width * scale) / 2 - rect.x * scale,
      y: (vh - rect.height * scale) / 2 - rect.y * scale,
      scale,
    });
  }, []);

  // Reset / auto-fit the camera when switching maps or display modes.
  const lastFittedKeyRef = useRef<string | null>(null);
  useEffect(() => {
    if (!layout) {
      return;
    }
    const fitKey = `${layout.curriculumKey}:${displayMode}`;
    if (lastFittedKeyRef.current === fitKey) {
      return;
    }
    lastFittedKeyRef.current = fitKey;
    fitRect({ x: 0, y: 0, width: layout.width, height: layout.height }, 1);
  }, [layout, displayMode, fitRect]);

  const handleZoomToFrame = useCallback(
    (key: string) => {
      const path = framePaths.get(key);
      const target = path?.[path.length - 1];
      if (target) {
        setFocusedKey(key);
        fitRect(target.rect);
      }
    },
    [framePaths, fitRect],
  );

  const handleFitRoot = useCallback(() => {
    if (!layout) {
      return;
    }
    setFocusedKey(layout.curriculumKey);
    fitRect({ x: 0, y: 0, width: layout.width, height: layout.height });
  }, [layout, fitRect]);

  const handleDeleteMap = useCallback(async () => {
    if (!activeRecord) {
      return;
    }
    const win = Zotero.getMainWindow();
    const ok = win.confirm(
      getString("curriculum-delete-confirm", {
        args: { name: activeRecord.name },
      }),
    );
    if (!ok) {
      return;
    }
    await deleteCurriculum(libraryID, activeRecord.noteKey);
  }, [libraryID, activeRecord]);

  const handleCommitRename = useCallback(async () => {
    if (!activeRecord) {
      setRenaming(false);
      return;
    }
    const trimmed = renameDraft.trim();
    if (trimmed && trimmed !== activeRecord.name) {
      await renameCurriculum(libraryID, activeRecord.noteKey, trimmed);
    }
    setRenaming(false);
  }, [libraryID, activeRecord, renameDraft]);

  const addNodes = useCallback(
    (target: PickerTarget, nodes: CurriculumNode[]) => {
      if (nodes.length === 0) {
        return;
      }
      const afterNodeId = target.afterNodeId;
      void mutateCurriculumOptimistic(libraryID, target.hostKey, (rec) => ({
        document: {
          ...rec.document,
          nodes: [...rec.document.nodes, ...nodes],
          edges: afterNodeId
            ? [
                ...rec.document.edges,
                ...nodes.map((node) => ({
                  id: newCurriculumNodeId(),
                  from: afterNodeId,
                  to: node.id,
                  ...(target.afterAnchor
                    ? { fromAnchor: target.afterAnchor }
                    : {}),
                })),
              ]
            : rec.document.edges,
        },
      }));
    },
    [libraryID],
  );

  /**
   * What the add-node dialog must disable for `hostKey`: targets already on
   * the map (except `ignoreNodeId`'s own, when replacing it), the managed
   * curricula folder, and maps whose embedding would create a cycle.
   */
  const pickerConstraints = useCallback(
    (hostKey: string, ignoreNodeId?: string) => {
      const all = listCurricula(libraryID);
      const host = all.find((c) => c.noteKey === hostKey);
      if (!host) {
        return null;
      }
      const onMapCollections = new Set<string>();
      const onMapItems = new Set<string>();
      const onMapCurricula = new Set<string>();
      for (const node of host.document.nodes) {
        if (node.id === ignoreNodeId) {
          continue;
        }
        if (node.kind === "collection") {
          onMapCollections.add(node.collectionKey);
        } else if (node.kind === "item") {
          onMapItems.add(node.itemKey);
        } else {
          onMapCurricula.add(node.curriculumKey);
        }
      }
      const curriculaFolder = findCurriculaCollection(libraryID);
      if (curriculaFolder) {
        onMapCollections.add(curriculaFolder.key);
      }
      const documentFor = (key: string) =>
        listCurricula(libraryID).find((c) => c.noteKey === key)?.document ??
        null;
      const disallowed = disallowedEmbedTargets(
        hostKey,
        all.map((c) => c.noteKey),
        documentFor,
      );
      return {
        host,
        onMapCollections,
        onMapItems,
        documentFor,
        curricula: all
          .filter((c) => c.noteKey !== hostKey)
          .map((c) => ({
            key: c.noteKey,
            name: c.name,
            disabled:
              disallowed.has(c.noteKey) || onMapCurricula.has(c.noteKey),
          })),
      };
    },
    [libraryID],
  );

  const openPicker = useCallback(
    async (target: PickerTarget) => {
      const constraints = pickerConstraints(target.hostKey);
      if (!constraints) {
        return;
      }
      const { onMapCollections, onMapItems, documentFor, curricula } =
        constraints;
      const choice = await openAddNodeDialog({
        libraryID,
        disabledCollectionKeys: [...onMapCollections],
        disabledItemKeys: [...onMapItems],
        curricula,
        acceptLabels: {
          collection: (count) =>
            getString("select-collection-accept-collection", {
              args: { count },
            }),
          item: (count) =>
            getString("select-collection-accept-item", { args: { count } }),
          disabled: getString("select-collection-accept-already-on-map"),
        },
      });
      if (!choice) {
        return;
      }
      if (choice.type === "collections") {
        addNodes(
          target,
          choice.keys
            .filter((key) => !onMapCollections.has(key))
            .map((collectionKey) => ({
              id: newCurriculumNodeId(),
              kind: "collection",
              collectionKey,
            })),
        );
        return;
      }
      if (choice.type === "items") {
        addNodes(
          target,
          choice.keys
            .filter((key) => !onMapItems.has(key))
            .map((itemKey) => ({
              id: newCurriculumNodeId(),
              kind: "item",
              itemKey,
            })),
        );
        return;
      }
      if (!canEmbedCurriculum(target.hostKey, choice.key, documentFor)) {
        setErrorBanner(getString("curriculum-cycle-rejected"));
        return;
      }
      setErrorBanner(null);
      addNodes(target, [
        {
          id: newCurriculumNodeId(),
          kind: "curriculum",
          curriculumKey: choice.key,
        },
      ]);
    },
    [libraryID, addNodes, pickerConstraints],
  );

  const handleCreateMap = useCallback(async () => {
    const name = `${getString("curriculum-default-name")} ${curricula.length + 1}`;
    const created = await createCurriculum(libraryID, name);
    if (created) {
      setActiveKey(created.noteKey);
      setFocusedKey(created.noteKey);
      void openPicker({ hostKey: created.noteKey });
    }
  }, [libraryID, curricula.length, openPicker]);

  const handleDuplicateMap = useCallback(async () => {
    if (!activeRecord) {
      return;
    }
    const copyName = getString("curriculum-copy-name", {
      args: { name: activeRecord.name },
    });
    const created = await duplicateCurriculum(
      libraryID,
      activeRecord.noteKey,
      copyName,
    );
    if (created) {
      setActiveKey(created.noteKey);
      setFocusedKey(created.noteKey);
    }
  }, [libraryID, activeRecord]);

  const handleDeleteNode = useCallback(
    (hostKey: string, nodeId: string) => {
      void mutateCurriculumOptimistic(libraryID, hostKey, (rec) => ({
        document: {
          ...rec.document,
          nodes: rec.document.nodes.filter((n) => n.id !== nodeId),
          edges: rec.document.edges.filter(
            (e) => e.from !== nodeId && e.to !== nodeId,
          ),
        },
      }));
    },
    [libraryID],
  );

  const handleReplaceNode = useCallback(
    async (hostKey: string, nodeId: string) => {
      const constraints = pickerConstraints(hostKey, nodeId);
      const current = constraints?.host.document.nodes.find(
        (n) => n.id === nodeId,
      );
      if (!constraints || !current) {
        return;
      }
      const { onMapCollections, onMapItems, documentFor, curricula } =
        constraints;
      const choice = await openAddNodeDialog({
        libraryID,
        disabledCollectionKeys: [...onMapCollections],
        disabledItemKeys: [...onMapItems],
        curricula,
        single: true,
        title: getString("curriculum-replace-node-title"),
        acceptLabels: {
          collection: () => getString("curriculum-replace-accept"),
          item: () => getString("curriculum-replace-accept"),
          disabled: getString("select-collection-accept-already-on-map"),
        },
      });
      if (!choice) {
        return;
      }
      let next: CurriculumNode;
      if (choice.type === "collections" || choice.type === "items") {
        const key = choice.keys[0];
        if (!key) {
          return;
        }
        next =
          choice.type === "collections"
            ? { id: nodeId, kind: "collection", collectionKey: key }
            : { id: nodeId, kind: "item", itemKey: key };
      } else {
        if (!canEmbedCurriculum(hostKey, choice.key, documentFor)) {
          setErrorBanner(getString("curriculum-cycle-rejected"));
          return;
        }
        next = { id: nodeId, kind: "curriculum", curriculumKey: choice.key };
      }
      const sameTarget =
        (current.kind === "collection" &&
          next.kind === "collection" &&
          current.collectionKey === next.collectionKey) ||
        (current.kind === "item" &&
          next.kind === "item" &&
          current.itemKey === next.itemKey) ||
        (current.kind === "curriculum" &&
          next.kind === "curriculum" &&
          current.curriculumKey === next.curriculumKey);
      if (sameTarget) {
        return;
      }
      setErrorBanner(null);
      const { rankOrder, row } = current;
      const placed: CurriculumNode = {
        ...next,
        ...(rankOrder !== undefined ? { rankOrder } : {}),
        ...(row !== undefined ? { row } : {}),
      };
      void mutateCurriculumOptimistic(libraryID, hostKey, (rec) => ({
        document: {
          ...rec.document,
          nodes: rec.document.nodes.map((n) => (n.id === nodeId ? placed : n)),
          // Class / item anchors belong to the old target.
          edges: rec.document.edges.map((e) => {
            if (e.from !== nodeId && e.to !== nodeId) {
              return e;
            }
            const { fromAnchor: _fromAnchor, toAnchor: _toAnchor, ...rest } = e;
            return {
              ...rest,
              ...(e.from !== nodeId && e.fromAnchor
                ? { fromAnchor: e.fromAnchor }
                : {}),
              ...(e.to !== nodeId && e.toAnchor
                ? { toAnchor: e.toAnchor }
                : {}),
            };
          }),
        },
      }));
    },
    [libraryID, pickerConstraints],
  );

  const handleConfirmDeleteNode = useCallback(
    (hostKey: string, nodeId: string) => {
      const node = recordsByKey
        .get(hostKey)
        ?.document.nodes.find((n) => n.id === nodeId);
      if (!node) {
        return;
      }
      let name: string;
      if (node.kind === "collection") {
        name = getCollectionByKey(libraryID, node.collectionKey)?.name ?? "";
      } else if (node.kind === "item") {
        const item = getItemByKey(libraryID, node.itemKey);
        name = item ? String(item.getField?.("title") || "") : "";
      } else {
        name = recordsByKey.get(node.curriculumKey)?.name ?? "";
      }
      const ok = Zotero.getMainWindow().confirm(
        getString("curriculum-delete-node-confirm", {
          args: { name: name || getString("untitled") },
        }),
      );
      if (ok) {
        handleDeleteNode(hostKey, nodeId);
      }
    },
    [libraryID, recordsByKey, handleDeleteNode],
  );

  const handleDeleteEdge = useCallback(
    (hostKey: string, edgeId: string) => {
      void mutateCurriculumOptimistic(libraryID, hostKey, (rec) => ({
        document: {
          ...rec.document,
          edges: rec.document.edges.filter((e) => e.id !== edgeId),
        },
      }));
    },
    [libraryID],
  );

  const handleAddEdge = useCallback(
    (
      hostKey: string,
      fromId: string,
      toId: string,
      fromAnchor?: CurriculumAnchor,
      toAnchor?: CurriculumAnchor,
    ) => {
      const host = recordsByKey.get(hostKey);
      if (!host) {
        return;
      }
      if (!canAddEdge(host.document, fromId, toId, fromAnchor, toAnchor)) {
        setErrorBanner(getString("curriculum-cycle-rejected"));
        return;
      }
      setErrorBanner(null);
      void mutateCurriculumOptimistic(libraryID, hostKey, (rec) => ({
        document: {
          ...rec.document,
          edges: [
            ...rec.document.edges,
            {
              id: newCurriculumNodeId(),
              from: fromId,
              to: toId,
              ...(fromAnchor ? { fromAnchor } : {}),
              ...(toAnchor ? { toAnchor } : {}),
            },
          ],
        },
      }));
    },
    [libraryID, recordsByKey],
  );

  const handleAddAfter = useCallback(
    (hostKey: string, nodeId: string, anchor?: CurriculumAnchor) => {
      void openPicker({ hostKey, afterNodeId: nodeId, afterAnchor: anchor });
    },
    [openPicker],
  );

  const handleToggleComplete = useCallback(
    (hostKey: string, nodeId: string, completed: boolean) => {
      void mutateCurriculumOptimistic(libraryID, hostKey, (rec) => ({
        document: {
          ...rec.document,
          nodes: rec.document.nodes.map((node) =>
            node.id === nodeId &&
            (node.kind === "collection" || node.kind === "item")
              ? { ...node, completed }
              : node,
          ),
        },
      }));
    },
    [libraryID],
  );

  const handleReorderRank = useCallback(
    (hostKey: string, plan: ColumnPlanEntry[]) => {
      const placementById = new Map(plan.map((p) => [p.id, p]));
      void mutateCurriculumOptimistic(libraryID, hostKey, (rec) => ({
        document: {
          ...rec.document,
          nodes: rec.document.nodes.map((node) => {
            const placement = placementById.get(node.id);
            if (!placement) {
              return node;
            }
            const { row: _prevRow, ...rest } = node;
            return {
              ...rest,
              rankOrder: placement.rankOrder,
              ...(placement.row !== undefined ? { row: placement.row } : {}),
            };
          }),
        },
      }));
    },
    [libraryID],
  );

  const handleBackgroundPointerDown = useCallback(
    (e: JSX.TargetedPointerEvent<HTMLDivElement>) => {
      if (e.button !== 0) {
        return;
      }
      const target = e.target as Element | null;
      if (target?.closest?.('[data-curriculum-interactive="true"]')) {
        return;
      }
      panStateRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        originX: camera.x,
        originY: camera.y,
      };
      e.currentTarget.setPointerCapture?.(e.pointerId);
    },
    [camera.x, camera.y],
  );

  const handleBackgroundPointerMove = useCallback(
    (e: JSX.TargetedPointerEvent<HTMLDivElement>) => {
      const pan = panStateRef.current;
      if (!pan) {
        return;
      }
      setCamera((prev) => ({
        ...prev,
        x: pan.originX + (e.clientX - pan.startX),
        y: pan.originY + (e.clientY - pan.startY),
      }));
    },
    [],
  );

  const handleBackgroundPointerUp = useCallback(() => {
    panStateRef.current = null;
  }, []);

  const handleBackgroundDoubleClick = useCallback(
    (e: JSX.TargetedMouseEvent<HTMLDivElement>) => {
      const target = e.target as Element | null;
      if (target?.closest?.('[data-curriculum-interactive="true"]')) {
        return;
      }
      const vp = viewportRef.current;
      if (!vp) {
        return;
      }
      const rect = vp.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      setCamera((prev) => {
        const nextScale = Math.min(
          MAX_SCALE,
          Math.max(MIN_SCALE, prev.scale * 1.5),
        );
        const ratio = nextScale / prev.scale;
        return {
          scale: nextScale,
          x: px - (px - prev.x) * ratio,
          y: py - (py - prev.y) * ratio,
        };
      });
    },
    [],
  );

  const handleWheel = useCallback(
    (e: JSX.TargetedWheelEvent<HTMLDivElement>) => {
      e.preventDefault();
      const vp = viewportRef.current;
      if (!vp) {
        return;
      }
      const rect = vp.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const factor = e.deltaY < 0 ? 1.1 : 0.9;
      setCamera((prev) => {
        const nextScale = Math.min(
          MAX_SCALE,
          Math.max(MIN_SCALE, prev.scale * factor),
        );
        const ratio = nextScale / prev.scale;
        return {
          scale: nextScale,
          x: px - (px - prev.x) * ratio,
          y: py - (py - prev.y) * ratio,
        };
      });
    },
    [],
  );

  const zoomBy = useCallback((factor: number) => {
    setCamera((c) => ({
      ...c,
      scale: Math.min(MAX_SCALE, Math.max(MIN_SCALE, c.scale * factor)),
    }));
  }, []);

  const takeSnapshot = useCallback(
    async (opts?: { stripReadStatus?: boolean }) => {
      await new Promise<void>((resolve) => {
        exportReadyRef.current = resolve;
        setExporting(true);
      });
      try {
        // Let covers mount and node bodies re-measure at full scale.
        const win = viewportRef.current?.ownerDocument.defaultView;
        for (let i = 0; i < 3; i++) {
          await new Promise<void>((resolve) =>
            win ? win.requestAnimationFrame(() => resolve()) : resolve(),
          );
        }
        const frameEl = frameRef.current?.firstElementChild as
          HTMLElement | null | undefined;
        if (!frameEl || !pageRef.current) {
          throw new Error("Curriculum frame not rendered");
        }
        return await snapshotCurriculumMap(
          frameEl,
          pageRef.current,
          { width: frameEl.offsetWidth, height: frameEl.offsetHeight },
          opts,
        );
      } finally {
        setExporting(false);
      }
    },
    [],
  );

  const takeAllModeSnapshots = useCallback(async () => {
    const initialMode = displayMode;
    const initialExpandedIds = Array.from(expandedNodeIds);
    const modeOrder: CurriculumDisplayMode[] = ["compact", "card", "cover"];
    const win = viewportRef.current?.ownerDocument.defaultView;
    const waitFrames = async (n: number) => {
      for (let i = 0; i < n; i++) {
        await new Promise<void>((resolve) =>
          win ? win.requestAnimationFrame(() => resolve()) : resolve(),
        );
      }
    };
    const collectNodeSizes = (
      root: CurriculumLayout | null,
      out = new Map<string, { width: number; height: number }>(),
    ) => {
      if (!root) {
        return out;
      }
      for (const ln of root.nodes) {
        out.set(ln.id, { width: ln.width, height: ln.height });
        if (ln.childLayout) {
          collectNodeSizes(ln.childLayout, out);
        }
      }
      return out;
    };
    const modes = {} as Record<
      CurriculumDisplayMode,
      CurriculumPublishedModeSnapshot
    >;
    let css = "";
    try {
      for (const mode of modeOrder) {
        await new Promise<void>((resolve) => {
          exportReadyRef.current = resolve;
          setExportMode(mode);
          setExportExpandedIds(new Set());
          setExporting(true);
        });
        await waitFrames(4);
        const frameEl = frameRef.current?.firstElementChild as
          HTMLElement | null | undefined;
        if (!frameEl || !pageRef.current) {
          throw new Error("Curriculum frame not rendered");
        }
        const collapsedLayout = layoutRef.current;
        const collapsedSizes = collectNodeSizes(collapsedLayout);
        const snap = await snapshotCurriculumMap(
          frameEl,
          pageRef.current,
          { width: frameEl.offsetWidth, height: frameEl.offsetHeight },
          { stripReadStatus: true },
        );
        if (!css) {
          css = snap.css;
        }
        const expandableIds = (
          Array.from(
            frameEl.querySelectorAll("[data-curriculum-expand-toggle]"),
          ) as Element[]
        )
          .map((el) => el.getAttribute("data-curriculum-expand-toggle"))
          .filter((id): id is string => Boolean(id));

        let expandVariants: Record<string, PublishedExpandVariant> | undefined;
        if (expandableIds.length > 0) {
          await new Promise<void>((resolve) => {
            exportReadyRef.current = resolve;
            setExportExpandedIds(new Set(expandableIds));
          });
          await waitFrames(4);
          const expandedFrameEl = frameRef.current?.firstElementChild as
            HTMLElement | null | undefined;
          const expandedSizes = collectNodeSizes(layoutRef.current);
          if (expandedFrameEl) {
            expandVariants = {};
            for (const nodeId of expandableIds) {
              const nodeEl = expandedFrameEl.querySelector(
                `[data-curriculum-node="${nodeId}"]`,
              ) as HTMLElement | null;
              const colSz = collapsedSizes.get(nodeId);
              const expSz = expandedSizes.get(nodeId);
              if (!nodeEl || !colSz || !expSz) {
                continue;
              }
              const expandedHtml = await snapshotCurriculumNode(nodeEl, {
                stripReadStatus: true,
              });
              expandVariants[nodeId] = {
                collapsedWidth: colSz.width,
                collapsedHeight: colSz.height,
                expandedWidth: expSz.width,
                expandedHeight: expSz.height,
                expandedHtml,
              };
            }
          }
        }
        modes[mode] = {
          htmlMarkup: snap.htmlMarkup,
          width: snap.width,
          height: snap.height,
          layout: collapsedLayout
            ? serializePublishedLayout(collapsedLayout)
            : undefined,
          expandVariants,
        };
      }
      return { css, initialMode, initialExpandedIds, modes };
    } finally {
      setExportMode(null);
      setExportExpandedIds(null);
      setExporting(false);
    }
  }, [displayMode, expandedNodeIds]);

  const handlePublish = useCallback(
    async (options?: { sync?: boolean }) => {
      if (!activeRecord || !layout) {
        return;
      }
      await runCurriculumPublish({
        libraryID: activeRecord.libraryID,
        noteKey: activeRecord.noteKey,
        title: activeRecord.name,
        sync: options?.sync,
        takeSnapshots: takeAllModeSnapshots,
        setStatus: setPublishStatus,
        onPublishedUrl: setPublishedUrl,
      });
    },
    [activeRecord, layout, takeAllModeSnapshots],
  );

  const handleUnpublish = useCallback(async () => {
    if (!activeRecord) {
      return;
    }
    await runCurriculumUnpublish({
      libraryID: activeRecord.libraryID,
      noteKey: activeRecord.noteKey,
      setStatus: setPublishStatus,
      onCleared: () => setPublishedUrl(null),
    });
  }, [activeRecord]);

  const handleExport = useCallback(
    (action: CurriculumExportFormat | "publish") => {
      if (!activeRecord || !layout) {
        return;
      }
      if (action === "publish") {
        void handlePublish();
        return;
      }
      void exportCurriculum({
        format: action,
        title: activeRecord.name,
        takeSnapshot: () => takeSnapshot(),
      });
    },
    [activeRecord, layout, takeSnapshot, handlePublish],
  );

  const breadcrumbs =
    (focusedKey && framePaths.get(focusedKey)) ||
    (activeRecord && framePaths.get(activeRecord.noteKey)) ||
    [];

  return (
    <div
      ref={pageRef}
      className="syllabus-page syllabus-curriculum-page bg-background text-neutral-900 dark:text-neutral-100"
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        minHeight: 0,
        overflow: "hidden",
      }}
    >
      <div
        className="flex flex-col border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/40"
        style={{ flex: "0 0 auto" }}
      >
        <div
          className="flex items-center"
          style={{
            flex: "0 0 auto",
            height: "48px",
            padding: "0 12px 0 16px",
            gap: "16px",
            justifyContent: "space-between",
          }}
        >
          <div
            className="flex items-center gap-1 min-w-0"
            style={{ flex: "0 1 auto" }}
          >
            {activeRecord && renaming ? (
              <input
                type="text"
                value={renameDraft}
                autoFocus
                aria-label={getString("curriculum-rename-map")}
                onInput={(e) =>
                  setRenameDraft((e.target as HTMLInputElement).value)
                }
                onBlur={() => void handleCommitRename()}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    void handleCommitRename();
                  } else if (e.key === "Escape") {
                    setRenaming(false);
                  }
                }}
                className="text-[13px] font-semibold px-2.5 h-7 rounded-md border border-blue-500 bg-transparent w-56"
              />
            ) : curricula.length > 0 ? (
              <select
                aria-label={getString("curriculum-select-map")}
                value={activeKey ?? ""}
                onChange={(e) => {
                  const next = (e.target as HTMLSelectElement).value;
                  setActiveKey(next);
                  setFocusedKey(next);
                }}
                className="text-[13px] font-semibold h-7 max-w-[16rem] rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800/80 px-2.5 cursor-pointer"
                style={{
                  paddingTop: 0,
                  paddingBottom: 0,
                  lineHeight: "normal",
                }}
              >
                {curricula.map((c) => (
                  <option key={c.noteKey} value={c.noteKey}>
                    {c.name}
                  </option>
                ))}
              </select>
            ) : null}

            {activeRecord && !renaming ? (
              <>
                <button
                  type="button"
                  className={TOOLBAR_ICON_BUTTON}
                  title={getString("curriculum-rename-map")}
                  aria-label={getString("curriculum-rename-map")}
                  onClick={() => {
                    setRenameDraft(activeRecord.name);
                    setRenaming(true);
                  }}
                >
                  <Pencil size={13} />
                </button>
                <button
                  type="button"
                  className={TOOLBAR_ICON_BUTTON}
                  title={getString("curriculum-duplicate-map")}
                  aria-label={getString("curriculum-duplicate-map")}
                  onClick={() => void handleDuplicateMap()}
                >
                  <Copy size={13} />
                </button>
                <button
                  type="button"
                  className={TOOLBAR_ICON_BUTTON}
                  title={getString("curriculum-delete-map")}
                  aria-label={getString("curriculum-delete-map")}
                  onClick={() => void handleDeleteMap()}
                >
                  <Trash2 size={13} />
                </button>
              </>
            ) : null}

            <div className="w-px h-4 mx-1 bg-neutral-200 dark:bg-neutral-800" />

            <button
              type="button"
              className={TOOLBAR_BUTTON}
              onClick={() => void handleCreateMap()}
            >
              <Plus size={13} />
              {getString("curriculum-new-map")}
            </button>
          </div>

          <div
            className="flex items-center gap-2.5"
            style={{ flex: "0 0 auto" }}
          >
            {activeRecord ? (
              <div
                role="radiogroup"
                aria-label={getString("curriculum-display-mode")}
                className="inline-flex items-center h-7 p-0.5 rounded-md bg-neutral-200/70 dark:bg-neutral-800/90 border border-neutral-300/60 dark:border-neutral-700/60"
              >
                {DISPLAY_MODES.map(({ mode, labelKey }) => {
                  const active = displayMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={
                        "appearance-none h-6 px-2.5 rounded text-xs border-0 cursor-pointer transition-colors " +
                        (active
                          ? "bg-white dark:bg-neutral-700 font-medium text-neutral-900 dark:text-neutral-100 shadow-xs"
                          : "bg-transparent text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200")
                      }
                      style={{ margin: 0 }}
                      onClick={() => setDisplayMode(mode)}
                    >
                      {getString(labelKey)}
                    </button>
                  );
                })}
              </div>
            ) : null}

            {layout && layout.nodes.length > 0 ? (
              <div className="inline-flex items-center h-7 rounded-md border border-neutral-300/80 dark:border-neutral-700/80 bg-white/60 dark:bg-neutral-800/50 overflow-hidden divide-x divide-neutral-200 dark:divide-neutral-700/80">
                <button
                  type="button"
                  className="appearance-none inline-flex items-center justify-center w-7 h-full border-0 bg-transparent text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200/60 dark:hover:bg-neutral-700/60 cursor-pointer"
                  style={{ margin: 0 }}
                  title={getString("curriculum-zoom-out")}
                  aria-label={getString("curriculum-zoom-out")}
                  onClick={() => zoomBy(0.85)}
                >
                  <ZoomOut size={13} />
                </button>
                <button
                  type="button"
                  className="appearance-none inline-flex items-center justify-center w-7 h-full border-0 bg-transparent text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200/60 dark:hover:bg-neutral-700/60 cursor-pointer"
                  style={{ margin: 0 }}
                  title={getString("curriculum-zoom-in")}
                  aria-label={getString("curriculum-zoom-in")}
                  onClick={() => zoomBy(1.15)}
                >
                  <ZoomIn size={13} />
                </button>
                <button
                  type="button"
                  className="appearance-none inline-flex items-center justify-center h-full px-2.5 text-xs font-medium border-0 bg-transparent text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200/60 dark:hover:bg-neutral-700/60 cursor-pointer"
                  style={{ margin: 0 }}
                  onClick={handleFitRoot}
                >
                  {getString("curriculum-fit-view")}
                </button>
              </div>
            ) : null}

            {activeRecord && layout && layout.nodes.length > 0 ? (
              <ExportFormatMenu<CurriculumExportFormat | "publish">
                label={getString("curriculum-export")}
                options={[
                  {
                    format: "pdf",
                    label: getString("curriculum-export-pdf"),
                    Icon: FileText,
                  },
                  {
                    format: "html",
                    label: getString("curriculum-export-html"),
                    Icon: CodeXml,
                  },
                  {
                    format: "publish",
                    label: getString("page-publish"),
                    Icon: Globe,
                  },
                ]}
                onSelect={handleExport}
                renderTrigger={({ open, toggle, label }) => (
                  <button
                    type="button"
                    className={TOOLBAR_BUTTON}
                    style={{ margin: 0 }}
                    title={label}
                    aria-haspopup="menu"
                    aria-expanded={open}
                    disabled={exporting}
                    onClick={toggle}
                  >
                    <Download size={13} />
                    {label}
                  </button>
                )}
              />
            ) : null}

            {activeRecord ? (
              <button
                type="button"
                className="appearance-none inline-flex items-center gap-1.5 h-7 px-3 rounded-md text-xs font-medium border-0 bg-blue-600 text-white hover:bg-blue-700 cursor-pointer transition-colors"
                style={{ margin: 0 }}
                onClick={() =>
                  void openPicker({ hostKey: activeRecord.noteKey })
                }
              >
                <Plus size={13} />
                {getString("curriculum-add-to-map")}
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {publishStatus.kind !== "idle" || publishedUrl ? (
        <div
          className="px-3 py-2 border-b border-neutral-200 dark:border-neutral-800"
          style={{ flex: "0 0 auto" }}
        >
          <PublishStatusBanner
            status={publishStatus}
            publishedUrl={publishedUrl}
            onOpen={(url) => Zotero.launchURL(url)}
            onCopy={(url) => {
              copyStringToClipboard(url);
              new ztoolkit.ProgressWindow(getString("app-name"), {
                closeOnClick: true,
                closeTime: 2000,
              })
                .createLine({
                  text: getString("publish-status-copied"),
                  type: "success",
                })
                .show();
            }}
            onSync={() => void handlePublish({ sync: true })}
            onUnpublish={() => void handleUnpublish()}
            onDismissStatus={() => setPublishStatus({ kind: "idle" })}
          />
        </div>
      ) : null}

      {breadcrumbs.length > 1 ? (
        <div
          className="flex items-center gap-1 px-3 text-xs border-b border-neutral-200 dark:border-neutral-800"
          style={{ flex: "0 0 auto", height: "26px" }}
        >
          {breadcrumbs.map((crumb, idx) => (
            <Fragment key={crumb.curriculumKey}>
              {idx > 0 ? <span className="text-neutral-400">/</span> : null}
              <button
                type="button"
                className="appearance-none border-0 bg-transparent p-0 text-xs hover:underline cursor-pointer"
                onClick={() => handleZoomToFrame(crumb.curriculumKey)}
              >
                {crumb.name}
              </button>
            </Fragment>
          ))}
        </div>
      ) : null}

      {errorBanner ? (
        <div
          className="flex items-center justify-between px-3 py-1 text-xs bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200 border-b border-amber-200 dark:border-amber-800"
          style={{ flex: "0 0 auto" }}
        >
          <span>{errorBanner}</span>
          <button
            type="button"
            className="appearance-none border-0 bg-transparent underline text-xs cursor-pointer"
            onClick={() => setErrorBanner(null)}
          >
            {getString("curriculum-dismiss")}
          </button>
        </div>
      ) : null}

      <div
        ref={viewportRef}
        className="relative overflow-hidden"
        style={{ flex: "1 1 auto", minHeight: 0 }}
        onPointerDown={
          layout && layout.nodes.length > 0
            ? handleBackgroundPointerDown
            : undefined
        }
        onPointerMove={handleBackgroundPointerMove}
        onPointerUp={handleBackgroundPointerUp}
        onPointerCancel={handleBackgroundPointerUp}
        onWheel={layout && layout.nodes.length > 0 ? handleWheel : undefined}
        onDblClick={
          layout && layout.nodes.length > 0
            ? handleBackgroundDoubleClick
            : undefined
        }
      >
        {!activeRecord || !layout ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center">
            <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md">
              {getString("curriculum-empty-state")}
            </p>
            <button
              type="button"
              className="appearance-none inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded border-0 bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
              onClick={() => void handleCreateMap()}
            >
              <Plus size={14} />
              {getString("curriculum-new-map")}
            </button>
          </div>
        ) : layout.nodes.length === 0 ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center">
            <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md">
              {getString("curriculum-empty-map-hint")}
            </p>
            <button
              type="button"
              className="appearance-none inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded border-0 bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
              onClick={() => void openPicker({ hostKey: activeRecord.noteKey })}
            >
              <Plus size={14} />
              {getString("curriculum-add-to-map")}
            </button>
          </div>
        ) : (
          <div
            ref={frameRef}
            className="cursor-grab active:cursor-grabbing"
            style={{
              transform: `translate(${camera.x}px, ${camera.y}px) scale(${camera.scale})`,
              transformOrigin: "0 0",
              position: "absolute",
              left: 0,
              top: 0,
            }}
          >
            <CurriculumFrame
              layout={layout}
              libraryID={libraryID}
              displayMode={effectiveDisplayMode}
              expandedNodeIds={effectiveExpandedNodeIds}
              onToggleExpand={handleToggleExpand}
              onMeasureBody={handleMeasureBody}
              effectiveScale={exporting ? 1 : camera.scale}
              recordsByKey={recordsByKey}
              onDeleteNode={handleDeleteNode}
              onReplaceNode={(hostKey, nodeId) =>
                void handleReplaceNode(hostKey, nodeId)
              }
              onConfirmDeleteNode={handleConfirmDeleteNode}
              onDeleteEdge={handleDeleteEdge}
              onAddEdge={handleAddEdge}
              onZoomToFrame={handleZoomToFrame}
              onAddAfter={handleAddAfter}
              onToggleComplete={handleToggleComplete}
              onReorderRank={handleReorderRank}
            />
          </div>
        )}
      </div>
    </div>
  );
}
