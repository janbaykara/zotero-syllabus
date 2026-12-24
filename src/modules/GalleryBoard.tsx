import { useEffect, useMemo, useRef, useState } from "preact/hooks";
import type { ComponentChildren } from "preact";
import {
  ChevronLeft,
  ChevronRight,
  EyeOff,
  Folder,
  MoreHorizontal,
  Plus,
  Tag as TagIcon,
  Tags,
  X,
} from "lucide-preact";
import { twMerge } from "tailwind-merge";
import {
  applyMultiDropIndicatorMove,
  clearCoDragElements,
  getDropIndicator,
  isChromeSortable,
  moveMultipleToContainerEnd,
  resolveDragIds,
  setCoDragElements,
  type DropIndicatorOptions,
} from "@janbaykara/zotero-dnd";
import {
  DndProvider,
  useDroppable,
  useSortable,
} from "@janbaykara/zotero-dnd/preact";
import { getString } from "../utils/locale";
import { openTagListPopup } from "../utils/tagListPopup";
import { SortableDndTile } from "./SortableDndTile";
import {
  UNSORTED_LANE_ID,
  buildCollectionLanes,
  buildTagLanes,
  changedLanes,
  collectionLaneId,
  mergeBoardTags,
  orderCollectionIds,
  orderLaneKeys,
  tagLaneId,
  type BoardLaneContainers,
  type BoardLanesConfig,
} from "./galleryBoardLanes";
import {
  commitBoardDrop,
  createBoardSubcollection,
  type BoardDropContext,
} from "./galleryBoardWrites";
import { getPersonalReadingOrderKeys } from "./personalReadingOrder";
import { usePersonalReadingOrderGeneration } from "./react-zotero-sync/personalReadingOrder";
import type { SubcollectionNode } from "./subcollectionGroups";
import { selectCollectionInLibrary } from "./ClassReadingBlock";
import { GalleryViewportProvider } from "./galleryVisibility";
import type { GalleryGlobalSetting } from "./galleryLayout";
import {
  GallerySegmentedControl,
  type GallerySegmentOption,
} from "./GallerySegmentedControl";

const BOARD_ITEM_TYPE = "gallery-board-item";
const BOARD_COLUMN_TYPE = "gallery-board-column";
const BOARD_COLUMN_GROUP = "gallery-board-columns";
const COLUMN_DRAG_PREFIX = "col-drag:";

function columnDragId(laneId: string): string {
  return `${COLUMN_DRAG_PREFIX}${laneId}`;
}

function laneIdFromColumnDragId(id: string): string | null {
  return id.startsWith(COLUMN_DRAG_PREFIX)
    ? id.slice(COLUMN_DRAG_PREFIX.length)
    : null;
}

/** Filled on dragstart — canIndicate reads this (stable options object). */
const movingKeysRef = { current: new Set<string>() };

/** Stable create-time options — do not inline on DndProvider (remounts manager). */
const BOARD_DROP_INDICATOR: DropIndicatorOptions = {
  axis: (element) =>
    element.matches(".syllabus-gallery-board-column")
      ? "horizontal"
      : "vertical",
  canIndicate: ({ source, target }) => {
    if (!isChromeSortable(source) || !isChromeSortable(target)) {
      return false;
    }
    const sourceIsCol = laneIdFromColumnDragId(String(source.id)) !== null;
    const targetIsCol = laneIdFromColumnDragId(String(target.id)) !== null;
    if (sourceIsCol) {
      return targetIsCol && source.id !== target.id;
    }
    return !targetIsCol && !movingKeysRef.current.has(String(target.id));
  },
};

type BoardLane = {
  id: string;
  label: string;
  kind: "unsorted" | "tag" | "collection";
  tag?: string;
  color?: string;
  collectionId?: number;
};

function collectSubtree(node: SubcollectionNode, into: Set<number>) {
  into.add(node.collectionId);
  for (const child of node.children) {
    collectSubtree(child, into);
  }
}

function subtreeItemIds(node: SubcollectionNode, into: Set<number>) {
  for (const id of node.itemIds) {
    into.add(id);
  }
  for (const child of node.children) {
    subtreeItemIds(child, into);
  }
}

function tagNames(item: Zotero.Item): string[] {
  try {
    return item.getTags().map((entry) => entry.tag);
  } catch {
    return [];
  }
}

function itemCollections(item: Zotero.Item): number[] {
  try {
    return item.getCollections();
  } catch {
    return [];
  }
}

function sameContainers(a: BoardLaneContainers, b: BoardLaneContainers) {
  return changedLanes(a, b).length === 0 && changedLanes(b, a).length === 0;
}

export type GalleryBoardProps = {
  collectionId: number;
  libraryID: number;
  lanesConfig: BoardLanesConfig;
  onLanesConfig: (next: BoardLanesConfig) => void;
  /** Tag boards: the Gallery's visible items, already in the current sort. */
  items: Zotero.Item[];
  /** Subcollection boards: the viewed collection's tree. */
  subcollectionRoot: SubcollectionNode | null;
  resolveItems: (ids: number[]) => Zotero.Item[];
  /** Sort a lane's unordered items (current Gallery sort). */
  sortItems: (items: Zotero.Item[]) => Zotero.Item[];
  doneKeys: ReadonlySet<string>;
  editable: boolean;
  selectedItemIds: number[] | null;
  renderCard: (item: Zotero.Item) => ComponentChildren;
  /** Shown below the columns, inside the board's scroll area. */
  footer?: ComponentChildren;
};

export function GalleryBoard({
  collectionId,
  libraryID,
  lanesConfig,
  onLanesConfig,
  items,
  subcollectionRoot,
  resolveItems,
  sortItems,
  doneKeys,
  editable,
  selectedItemIds,
  renderCard,
  footer,
}: GalleryBoardProps) {
  const orderGeneration = usePersonalReadingOrderGeneration();

  const lanes = useMemo((): BoardLane[] => {
    const unsorted: BoardLane = {
      id: UNSORTED_LANE_ID,
      label: getString("gallery-board-unsorted"),
      kind: "unsorted",
    };
    if (lanesConfig.source === "tags") {
      return [
        unsorted,
        ...lanesConfig.tags.map((tag): BoardLane => {
          const tagColor = Zotero.Tags.getColor(libraryID, tag);
          return {
            id: tagLaneId(tag),
            label: tag,
            kind: "tag",
            tag,
            color: tagColor
              ? (tagColor as { color?: string }).color
              : undefined,
          };
        }),
      ];
    }
    const children = subcollectionRoot?.children ?? [];
    const byId = new Map(children.map((child) => [child.collectionId, child]));
    const orderedIds = orderCollectionIds(
      children.map((child) => child.collectionId),
      lanesConfig.collections,
    );
    return [
      unsorted,
      ...orderedIds.map((id): BoardLane => {
        const child = byId.get(id)!;
        return {
          id: collectionLaneId(child.collectionId),
          label: child.name,
          kind: "collection",
          collectionId: child.collectionId,
        };
      }),
    ];
  }, [lanesConfig, libraryID, subcollectionRoot]);

  const treeIds = useMemo(() => {
    const ids = new Set<number>([collectionId]);
    if (subcollectionRoot) {
      collectSubtree(subcollectionRoot, ids);
    }
    return ids;
  }, [collectionId, subcollectionRoot]);

  const boardItems = useMemo((): Zotero.Item[] => {
    if (lanesConfig.source === "tags") {
      return items;
    }
    if (!subcollectionRoot) {
      return [];
    }
    const ids = new Set<number>();
    subtreeItemIds(subcollectionRoot, ids);
    return sortItems(resolveItems([...ids]));
  }, [items, lanesConfig.source, resolveItems, sortItems, subcollectionRoot]);

  const itemsByKey = useMemo(() => {
    const map = new Map<string, Zotero.Item>();
    for (const item of boardItems) {
      map.set(item.key, item);
    }
    return map;
  }, [boardItems]);

  const laneCollectionId = (laneId: string): number | null => {
    if (lanesConfig.source === "tags" || laneId === UNSORTED_LANE_ID) {
      return collectionId;
    }
    return lanes.find((lane) => lane.id === laneId)?.collectionId ?? null;
  };

  const sourceContainers = useMemo((): BoardLaneContainers => {
    void orderGeneration;
    const raw =
      lanesConfig.source === "tags"
        ? buildTagLanes(
            boardItems.map((item) => ({ key: item.key, tags: tagNames(item) })),
            lanesConfig.tags,
          )
        : buildCollectionLanes(
            boardItems.map((item) => ({
              key: item.key,
              collectionIds: itemCollections(item),
            })),
            (subcollectionRoot?.children ?? []).map((child) => {
              const subtreeIds = new Set<number>();
              collectSubtree(child, subtreeIds);
              return { collectionId: child.collectionId, subtreeIds };
            }),
          );
    const ordered: BoardLaneContainers = {};
    for (const [laneId, keys] of Object.entries(raw)) {
      const orderCollection =
        lanesConfig.source === "tags" || laneId === UNSORTED_LANE_ID
          ? collectionId
          : Number(laneId.slice("col:".length));
      ordered[laneId] = orderLaneKeys(
        keys,
        getPersonalReadingOrderKeys(orderCollection),
        doneKeys,
      );
    }
    return ordered;
  }, [
    boardItems,
    collectionId,
    doneKeys,
    lanesConfig,
    orderGeneration,
    subcollectionRoot,
  ]);

  const [containers, setContainers] =
    useState<BoardLaneContainers>(sourceContainers);
  const containersRef = useRef(containers);
  containersRef.current = containers;
  const sourceRef = useRef(sourceContainers);
  sourceRef.current = sourceContainers;
  /** In-flight drops: hold local columns until Zotero catches up. */
  const pendingRef = useRef(0);
  const previousContainers = useRef(containers);
  const dragIdsRef = useRef<string[]>([]);
  const [draggingKeys, setDraggingKeys] = useState<Set<string>>(
    () => new Set(),
  );

  useEffect(() => {
    if (pendingRef.current > 0) {
      return;
    }
    if (!sameContainers(containersRef.current, sourceContainers)) {
      setContainers(sourceContainers);
    }
  }, [sourceContainers]);

  const selectedKeys = useMemo(() => {
    const ids = new Set(selectedItemIds ?? []);
    return boardItems
      .filter((item) => ids.has(item.id))
      .map((item) => item.key);
  }, [boardItems, selectedItemIds]);
  const selectedKeysRef = useRef(selectedKeys);
  selectedKeysRef.current = selectedKeys;

  const dropContext = (): BoardDropContext => ({
    collectionId,
    libraryID,
    lanes: lanesConfig,
    laneCollectionId,
    laneTag: (laneId) => lanes.find((lane) => lane.id === laneId)?.tag ?? null,
    treeIds,
  });

  const commit = (
    prev: BoardLaneContainers,
    next: BoardLaneContainers,
    moving: string[],
  ) => {
    setContainers(next);
    pendingRef.current += 1;
    commitBoardDrop(dropContext(), prev, next, moving)
      .catch((error) => {
        Zotero.logError(error as Error);
        setContainers(prev);
      })
      .finally(() => {
        pendingRef.current -= 1;
        if (pendingRef.current === 0) {
          setContainers(sourceRef.current);
        }
      });
  };

  const clearDrag = (manager?: object) => {
    movingKeysRef.current = new Set();
    dragIdsRef.current = [];
    setDraggingKeys(new Set());
    if (manager) {
      clearCoDragElements(manager);
    }
  };

  const removeTagLane = (tag: string) => {
    if (lanesConfig.source !== "tags") {
      return;
    }
    const removedId = tagLaneId(tag);
    const hidden = (lanesConfig.hidden ?? []).filter((id) => id !== removedId);
    onLanesConfig({
      ...lanesConfig,
      source: "tags",
      tags: lanesConfig.tags.filter((entry) => entry !== tag),
      hidden,
    });
  };

  const hideLane = (laneId: string) => {
    const current = lanesConfigRef.current;
    const hidden = current.hidden ?? [];
    if (hidden.includes(laneId)) {
      return;
    }
    onLanesConfig({ ...current, hidden: [...hidden, laneId] });
  };

  const showLane = (laneId: string) => {
    const current = lanesConfigRef.current;
    const hidden = (current.hidden ?? []).filter((id) => id !== laneId);
    onLanesConfig({ ...current, hidden });
  };

  const addSubcollectionLane = async (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) {
      return;
    }
    try {
      await createBoardSubcollection(collectionId, trimmed);
    } catch (error) {
      Zotero.logError(error as Error);
    }
  };

  const lanesConfigRef = useRef(lanesConfig);
  lanesConfigRef.current = lanesConfig;
  const openTagLanes = (anchor: Element) =>
    openBoardTagsPopup({
      anchor,
      libraryID,
      getTags: () => lanesConfigRef.current.tags,
      onTags: (tags) =>
        onLanesConfig({ ...lanesConfigRef.current, source: "tags", tags }),
    });

  const hiddenSet = useMemo(
    () => new Set(lanesConfig.hidden ?? []),
    [lanesConfig.hidden],
  );
  const visibleLanes = useMemo(
    () => lanes.filter((lane) => !hiddenSet.has(lane.id)),
    [lanes, hiddenSet],
  );
  const hiddenLanes = useMemo(
    () => lanes.filter((lane) => hiddenSet.has(lane.id)),
    [lanes, hiddenSet],
  );

  const needsSetup = lanes.length === 1;

  const boardRef = useRef<HTMLDivElement>(null);

  const columns = (
    <GalleryViewportProvider rootRef={boardRef}>
      <div
        ref={boardRef}
        className={twMerge(
          "syllabus-gallery-board",
          visibleLanes.length <= 3 && "is-few-columns",
        )}
        data-zotero-dnd-root
      >
        <div className="syllabus-gallery-board-lanes">
          {visibleLanes.map((lane) => (
            <BoardColumn
              key={lane.id}
              lane={lane}
              columnIndex={lane.kind === "unsorted" ? -1 : lanes.indexOf(lane)}
              keys={containers[lane.id] ?? []}
              itemsByKey={itemsByKey}
              doneKeys={doneKeys}
              draggingKeys={draggingKeys}
              editable={editable}
              renderCard={renderCard}
              onHide={() => hideLane(lane.id)}
              onRemoveTag={
                editable && lane.kind === "tag" && lane.tag
                  ? () => removeTagLane(lane.tag!)
                  : undefined
              }
            />
          ))}
          {hiddenLanes.length > 0 ? (
            <HiddenColumnsSection
              lanes={hiddenLanes}
              containers={containers}
              itemsByKey={itemsByKey}
              onShow={showLane}
            />
          ) : null}
          {editable ? (
            <AddLaneColumn
              source={lanesConfig.source}
              onOpenTags={openTagLanes}
              onAddSubcollection={(name) => void addSubcollectionLane(name)}
            />
          ) : null}
        </div>
        {footer ? (
          <div className="syllabus-gallery-board-footer">{footer}</div>
        ) : null}
      </div>
    </GalleryViewportProvider>
  );

  return (
    <div className="syllabus-gallery-board-root">
      {needsSetup ? (
        <p className="syllabus-gallery-board-setup text-secondary">
          {getString(
            lanesConfig.source === "tags"
              ? "gallery-board-empty-setup"
              : "gallery-board-empty-setup-subcollections",
          )}
        </p>
      ) : null}
      {editable ? (
        <DndProvider
          dropIndicator={BOARD_DROP_INDICATOR}
          onDragStart={(event, manager) => {
            if (event.operation.source?.type === BOARD_COLUMN_TYPE) {
              clearDrag(manager);
              return;
            }
            previousContainers.current = containersRef.current;
            const sourceId = event.operation.source?.id;
            const ids = sourceId
              ? resolveDragIds(
                  containersRef.current,
                  sourceId,
                  selectedKeysRef.current,
                )
              : [];
            dragIdsRef.current = ids;
            movingKeysRef.current = new Set(ids);
            setDraggingKeys(new Set(ids));
            const root = document.querySelector(".syllabus-gallery-board");
            if (root && ids.length > 1) {
              const els: Element[] = [];
              for (const key of ids) {
                const node = root.querySelector(
                  `[data-board-key="${CSS.escape(key)}"]`,
                );
                if (node) {
                  els.push(node);
                }
              }
              setCoDragElements(manager, els);
            } else {
              clearCoDragElements(manager);
            }
          }}
          onDragEnd={(event, manager) => {
            if (event.operation.source?.type === BOARD_COLUMN_TYPE) {
              if (event.canceled) {
                return;
              }
              const sourceLaneId = laneIdFromColumnDragId(
                String(event.operation.source.id),
              );
              const indicator = getDropIndicator(manager);
              const targetLaneId = indicator
                ? laneIdFromColumnDragId(String(indicator.targetId))
                : null;
              if (
                !sourceLaneId ||
                !targetLaneId ||
                sourceLaneId === targetLaneId
              ) {
                return;
              }
              if (lanesConfigRef.current.source === "tags") {
                const sourceTag = lanes.find(
                  (lane) => lane.id === sourceLaneId,
                )?.tag;
                const targetTag = lanes.find(
                  (lane) => lane.id === targetLaneId,
                )?.tag;
                if (!sourceTag || !targetTag) {
                  return;
                }
                const current = lanesConfigRef.current.tags;
                if (!current.includes(sourceTag)) {
                  return;
                }
                const next = current.filter((tag) => tag !== sourceTag);
                const targetIndex = next.indexOf(targetTag);
                if (targetIndex < 0) {
                  return;
                }
                const insertAt =
                  indicator?.edge === "after" ? targetIndex + 1 : targetIndex;
                next.splice(insertAt, 0, sourceTag);
                if (next.join("\n") !== current.join("\n")) {
                  onLanesConfig({
                    ...lanesConfigRef.current,
                    source: "tags",
                    tags: next,
                  });
                }
              } else {
                const sourceCol = lanes.find(
                  (lane) => lane.id === sourceLaneId,
                )?.collectionId;
                const targetCol = lanes.find(
                  (lane) => lane.id === targetLaneId,
                )?.collectionId;
                if (sourceCol == null || targetCol == null) {
                  return;
                }
                const current = lanes
                  .filter(
                    (lane): lane is BoardLane & { collectionId: number } =>
                      lane.kind === "collection" && lane.collectionId != null,
                  )
                  .map((lane) => lane.collectionId);
                if (!current.includes(sourceCol)) {
                  return;
                }
                const next = current.filter((id) => id !== sourceCol);
                const targetIndex = next.indexOf(targetCol);
                if (targetIndex < 0) {
                  return;
                }
                const insertAt =
                  indicator?.edge === "after" ? targetIndex + 1 : targetIndex;
                next.splice(insertAt, 0, sourceCol);
                if (next.join(",") !== current.join(",")) {
                  onLanesConfig({
                    ...lanesConfigRef.current,
                    source: "subcollections",
                    collections: next,
                  });
                }
              }
              return;
            }
            const moving = dragIdsRef.current;
            clearDrag(manager);
            if (event.canceled || moving.length === 0) {
              return;
            }
            const { target } = event.operation;
            if (!target) {
              return;
            }
            const prev = previousContainers.current;
            let next: BoardLaneContainers;
            const targetId = String(target.id);
            if (targetId in prev) {
              if (moving.every((key) => prev[targetId].includes(key))) {
                return;
              }
              next = moveMultipleToContainerEnd(prev, moving, targetId);
            } else if (isChromeSortable(target)) {
              const indicator = getDropIndicator(manager);
              if (indicator && !moving.includes(String(indicator.targetId))) {
                next = applyMultiDropIndicatorMove(
                  prev,
                  moving,
                  indicator.targetId,
                  indicator.edge,
                );
              } else {
                const group = String(target.sortable.group ?? "");
                if (
                  !(group in prev) ||
                  moving.every((key) => prev[group].includes(key))
                ) {
                  return;
                }
                next = moveMultipleToContainerEnd(prev, moving, group);
              }
            } else {
              return;
            }
            if (sameContainers(prev, next)) {
              return;
            }
            commit(prev, next, moving);
          }}
        >
          {columns}
        </DndProvider>
      ) : (
        columns
      )}
    </div>
  );
}

function BoardColumn(props: {
  lane: BoardLane;
  columnIndex: number;
  keys: string[];
  itemsByKey: Map<string, Zotero.Item>;
  doneKeys: ReadonlySet<string>;
  draggingKeys: Set<string>;
  editable: boolean;
  renderCard: (item: Zotero.Item) => ComponentChildren;
  onHide?: () => void;
  onRemoveTag?: () => void;
}) {
  if (
    props.editable &&
    (props.lane.kind === "tag" || props.lane.kind === "collection")
  ) {
    return <SortableBoardColumn {...props} />;
  }
  return <BoardColumnInner {...props} />;
}

function SortableBoardColumn({
  columnIndex,
  ...rest
}: {
  lane: BoardLane;
  columnIndex: number;
  keys: string[];
  itemsByKey: Map<string, Zotero.Item>;
  doneKeys: ReadonlySet<string>;
  draggingKeys: Set<string>;
  editable: boolean;
  renderCard: (item: Zotero.Item) => ComponentChildren;
  onHide?: () => void;
  onRemoveTag?: () => void;
}) {
  const [handleEl, setHandleEl] = useState<HTMLElement | null>(null);
  const { ref, isDragging } = useSortable({
    id: columnDragId(rest.lane.id),
    index: columnIndex,
    group: BOARD_COLUMN_GROUP,
    type: BOARD_COLUMN_TYPE,
    accept: BOARD_COLUMN_TYPE,
    handle: handleEl,
  });
  return (
    <BoardColumnInner
      {...rest}
      columnIndex={columnIndex}
      columnRef={ref}
      headerRef={setHandleEl}
      isColumnDragging={isDragging}
    />
  );
}

function BoardColumnInner({
  lane,
  keys,
  itemsByKey,
  doneKeys,
  draggingKeys,
  editable,
  renderCard,
  onHide,
  onRemoveTag,
  columnRef,
  headerRef,
  isColumnDragging = false,
}: {
  lane: BoardLane;
  columnIndex: number;
  keys: string[];
  itemsByKey: Map<string, Zotero.Item>;
  doneKeys: ReadonlySet<string>;
  draggingKeys: Set<string>;
  editable: boolean;
  renderCard: (item: Zotero.Item) => ComponentChildren;
  onHide?: () => void;
  onRemoveTag?: () => void;
  columnRef?: (el: Element | null) => void;
  headerRef?: (el: HTMLElement | null) => void;
  isColumnDragging?: boolean;
}) {
  const visible = keys.filter((key) => itemsByKey.has(key));
  const count = getString("gallery-board-count", {
    args: { count: visible.length },
  });
  const cards = visible.map((key, index) => {
    const item = itemsByKey.get(key)!;
    const card = (
      <div
        className={twMerge(
          "syllabus-gallery-board-card",
          doneKeys.has(key) && "is-done",
        )}
      >
        {renderCard(item)}
      </div>
    );
    if (!editable) {
      return (
        <div key={key} data-board-key={key}>
          {card}
        </div>
      );
    }
    return (
      <SortableDndTile
        key={key}
        id={key}
        index={index}
        group={lane.id}
        type={BOARD_ITEM_TYPE}
        accept={BOARD_ITEM_TYPE}
        isMultiDragging={draggingKeys.has(key)}
        dataAttributes={{ "data-item-id": item.id, "data-board-key": key }}
      >
        {card}
      </SortableDndTile>
    );
  });

  return (
    <section
      ref={columnRef}
      className={twMerge(
        "syllabus-gallery-board-column",
        lane.color && "has-color",
        isColumnDragging && "is-dragging",
      )}
      style={
        lane.color
          ? ({ "--board-lane-color": lane.color } as Record<string, string>)
          : undefined
      }
      data-board-lane={lane.id}
      aria-label={`${lane.label} (${count})`}
    >
      <header
        ref={headerRef}
        className={twMerge(
          "syllabus-gallery-board-column-header",
          headerRef && "is-draggable",
        )}
      >
        {lane.kind === "collection" && lane.collectionId != null ? (
          <>
            <button
              type="button"
              className="syllabus-gallery-board-column-link"
              title={getString("gallery-open-collection", {
                args: { name: lane.label },
              })}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => selectCollectionInLibrary(lane.collectionId!)}
            >
              <Folder
                size={13}
                strokeWidth={2}
                className="syllabus-gallery-board-column-icon"
                aria-hidden="true"
              />
              <span className="syllabus-gallery-board-column-link-label">
                {lane.label}
              </span>
            </button>
            <span className="syllabus-gallery-board-column-spacer" />
          </>
        ) : (
          <>
            {lane.kind === "tag" ? (
              <TagIcon
                size={13}
                strokeWidth={2}
                className="syllabus-gallery-board-column-icon"
                aria-hidden="true"
              />
            ) : null}
            <span
              className={twMerge(
                "syllabus-gallery-board-column-title",
                lane.kind === "unsorted" && "text-secondary",
              )}
            >
              {lane.label}
            </span>
          </>
        )}
        <span className="syllabus-gallery-board-column-count">
          {visible.length}
        </span>
        {onHide || onRemoveTag ? (
          <ColumnActionsMenu onHide={onHide} onRemoveTag={onRemoveTag} />
        ) : null}
      </header>
      {editable ? (
        <BoardColumnBody laneId={lane.id} empty={visible.length === 0}>
          {cards}
        </BoardColumnBody>
      ) : (
        <div className="syllabus-gallery-board-column-body syllabus-gallery-cards">
          {cards}
        </div>
      )}
    </section>
  );
}

function BoardColumnBody({
  laneId,
  empty,
  children,
}: {
  laneId: string;
  empty: boolean;
  children: ComponentChildren;
}) {
  // Always register the column droppable (dnd-kit multi-list pattern);
  // empty columns outrank tiles so they still catch drops.
  const { ref } = useDroppable({
    id: laneId,
    accept: BOARD_ITEM_TYPE,
    collisionPriority: empty ? 50 : 1,
  });
  return (
    <div
      ref={ref}
      className={twMerge(
        "syllabus-gallery-board-column-body syllabus-gallery-cards",
        empty && "is-empty",
      )}
    >
      {empty ? (
        <div className="syllabus-gallery-board-empty text-secondary">
          {getString("gallery-board-drop-here")}
        </div>
      ) : (
        children
      )}
    </div>
  );
}

/**
 * Edit tag columns in Zotero's native tags box (library autocomplete). The
 * box sorts tags its own way, so edits are merged back into column order.
 */
function openBoardTagsPopup({
  anchor,
  libraryID,
  getTags,
  onTags,
  position,
}: {
  anchor: Element;
  libraryID: number;
  getTags: () => string[];
  onTags: (tags: string[]) => void;
  position?: string;
}) {
  openTagListPopup({
    libraryID,
    selected: getTags(),
    anchor,
    position,
    startNewTag: true,
    popupSetId: "syllabus-gallery-board-tag-popupset",
    panelClass: "syllabus-gallery-board-tag-popup",
    onChange: (edited) => {
      const current = getTags();
      const next = mergeBoardTags(current, edited);
      if (next.join("\n") !== current.join("\n")) {
        onTags(next);
      }
    },
  });
}

function ColumnActionsMenu({
  onHide,
  onRemoveTag,
}: {
  onHide?: () => void;
  onRemoveTag?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onPointerDown = (event: PointerEvent) => {
      if (
        wrapRef.current &&
        event.target instanceof Node &&
        !wrapRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown, true);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className="syllabus-gallery-board-column-menu-wrap"
      onPointerDown={(event) => event.stopPropagation()}
    >
      <button
        type="button"
        className="syllabus-gallery-board-column-remove"
        title={getString("gallery-board-column-actions")}
        aria-label={getString("gallery-board-column-actions")}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((value) => !value)}
      >
        <MoreHorizontal size={14} strokeWidth={2} aria-hidden="true" />
      </button>
      {open ? (
        <div className="syllabus-gallery-board-column-menu" role="menu">
          {onHide ? (
            <button
              type="button"
              role="menuitem"
              className="syllabus-gallery-board-column-menu-item"
              onClick={() => {
                setOpen(false);
                onHide();
              }}
            >
              <EyeOff size={12} strokeWidth={2} aria-hidden="true" />
              {getString("gallery-board-hide-column")}
            </button>
          ) : null}
          {onRemoveTag ? (
            <button
              type="button"
              role="menuitem"
              className="syllabus-gallery-board-column-menu-item"
              onClick={() => {
                setOpen(false);
                onRemoveTag();
              }}
            >
              <X size={12} strokeWidth={2} aria-hidden="true" />
              {getString("gallery-board-remove-column")}
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function HiddenColumnsSection({
  lanes,
  containers,
  itemsByKey,
  onShow,
}: {
  lanes: BoardLane[];
  containers: BoardLaneContainers;
  itemsByKey: Map<string, Zotero.Item>;
  onShow: (laneId: string) => void;
}) {
  return (
    <section
      className="syllabus-gallery-board-column syllabus-gallery-board-hidden"
      aria-label={getString("gallery-board-hidden-columns")}
    >
      <header className="syllabus-gallery-board-column-header">
        <span className="syllabus-gallery-board-column-title text-secondary">
          {getString("gallery-board-hidden-columns")}
        </span>
        <span className="syllabus-gallery-board-column-count">
          {lanes.length}
        </span>
      </header>
      <div className="syllabus-gallery-board-hidden-list">
        {lanes.map((lane) => {
          const count = (containers[lane.id] ?? []).filter((key) =>
            itemsByKey.has(key),
          ).length;
          return (
            <button
              key={lane.id}
              type="button"
              className="syllabus-gallery-board-hidden-item"
              title={getString("gallery-board-show-column")}
              onClick={() => onShow(lane.id)}
            >
              <span className="syllabus-gallery-board-hidden-item-name">
                {lane.label}
              </span>
              <span className="syllabus-gallery-board-column-count">
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function AddLaneColumn({
  source,
  onOpenTags,
  onAddSubcollection,
}: {
  source: BoardLanesConfig["source"];
  onOpenTags: (anchor: Element) => void;
  onAddSubcollection: (name: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
    }
  }, [editing]);

  const submit = () => {
    const name = (inputRef.current?.value ?? value).trim();
    if (name) {
      onAddSubcollection(name);
    }
    setValue("");
    setEditing(false);
  };

  return (
    <section className="syllabus-gallery-board-column syllabus-gallery-board-add">
      {editing ? (
        <input
          ref={inputRef}
          type="text"
          className="syllabus-gallery-board-add-input"
          value={value}
          placeholder={getString("gallery-board-add-subcollection-placeholder")}
          aria-label={getString("gallery-board-add-column")}
          onInput={(event) => setValue(event.currentTarget.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              submit();
            } else if (event.key === "Escape") {
              event.preventDefault();
              event.stopPropagation();
              setValue("");
              setEditing(false);
            }
          }}
          onBlur={submit}
        />
      ) : (
        <button
          type="button"
          className="syllabus-gallery-board-add-btn"
          onClick={(event) =>
            source === "tags"
              ? onOpenTags(event.currentTarget)
              : setEditing(true)
          }
        >
          <Plus size={14} strokeWidth={2} aria-hidden="true" />
          {getString("gallery-board-add-column")}
        </button>
      )}
    </section>
  );
}

/** Gallery options popover: where Board columns come from. */
export function GalleryBoardColumnsControl({
  lanes,
  onChange,
  globalSetting,
  showSubcollections,
  libraryID,
}: {
  lanes: BoardLanesConfig;
  onChange: (next: BoardLanesConfig) => void;
  globalSetting: GalleryGlobalSetting<BoardLanesConfig>;
  showSubcollections: boolean;
  libraryID: number;
}) {
  const sourceOptions: GallerySegmentOption<BoardLanesConfig["source"]>[] = [
    {
      mode: "tags",
      label: getString("gallery-board-columns-tags"),
      title: getString("gallery-board-columns-tags-title"),
      Icon: Tags,
    },
  ];
  if (showSubcollections) {
    sourceOptions.push({
      mode: "subcollections",
      label: getString("gallery-board-columns-subcollections"),
      title: getString("gallery-board-columns-subcollections-title"),
      Icon: Folder,
    });
  }
  const tags = lanes.tags;
  const setTags = (next: string[]) =>
    onChange({ ...lanes, source: "tags", tags: next });
  const moveTag = (index: number, delta: number) => {
    const to = index + delta;
    if (to < 0 || to >= tags.length) {
      return;
    }
    const next = [...tags];
    const [tag] = next.splice(index, 1);
    next.splice(to, 0, tag);
    setTags(next);
  };
  const tagsRef = useRef(tags);
  tagsRef.current = tags;

  return (
    <>
      <GallerySegmentedControl
        label={getString("gallery-board-columns")}
        ariaLabel={getString("gallery-board-columns")}
        value={lanes.source}
        onChange={(source) => onChange({ ...lanes, source, tags })}
        options={sourceOptions}
        globalSetting={{
          isCustom: globalSetting.isCustom,
          saveGlobally: globalSetting.saveGlobally,
          globalValue: globalSetting.globalValue.source,
        }}
      />
      {lanes.source === "tags" ? (
        <div className="syllabus-gallery-toolbar-cluster">
          <ol
            className="syllabus-gallery-board-tag-list"
            aria-label={getString("gallery-board-columns")}
          >
            {tags.map((tag, index) => (
              <li key={tag} className="syllabus-gallery-board-tag-row">
                <TagIcon size={12} strokeWidth={2} aria-hidden="true" />
                <span className="syllabus-gallery-board-tag-name">{tag}</span>
                <button
                  type="button"
                  className="syllabus-gallery-board-tag-btn"
                  title={getString("gallery-board-move-left")}
                  aria-label={getString("gallery-board-move-left")}
                  disabled={index === 0}
                  onClick={() => moveTag(index, -1)}
                >
                  <ChevronLeft size={12} strokeWidth={2} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="syllabus-gallery-board-tag-btn"
                  title={getString("gallery-board-move-right")}
                  aria-label={getString("gallery-board-move-right")}
                  disabled={index === tags.length - 1}
                  onClick={() => moveTag(index, 1)}
                >
                  <ChevronRight size={12} strokeWidth={2} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="syllabus-gallery-board-tag-btn"
                  title={getString("gallery-board-remove-column")}
                  aria-label={getString("gallery-board-remove-column")}
                  onClick={() => setTags(tags.filter((entry) => entry !== tag))}
                >
                  <X size={12} strokeWidth={2} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ol>
          <button
            type="button"
            className="syllabus-gallery-board-add-btn"
            onClick={(event) =>
              openBoardTagsPopup({
                anchor: event.currentTarget,
                libraryID,
                getTags: () => tagsRef.current,
                onTags: setTags,
                position: "after_start",
              })
            }
          >
            <Plus size={12} strokeWidth={2} aria-hidden="true" />
            {getString("gallery-board-add-column")}
          </button>
        </div>
      ) : (
        <p className="syllabus-gallery-board-columns-hint text-secondary">
          {getString("gallery-board-columns-subcollections-hint")}
        </p>
      )}
    </>
  );
}
