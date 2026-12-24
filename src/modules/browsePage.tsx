import { useCallback, useRef, useState } from "preact/hooks";
import type { ComponentChildren, JSX } from "preact";
import { twMerge } from "tailwind-merge";
import { Maximize2, Rows2, Rows3 } from "lucide-preact";
import { isZotero8OrLater } from "../utils/zotero";
import { useZoteroSelectedItemIds } from "./react-zotero-sync/selectedItem";
import {
  nextItemDensity,
  useZoteroItemDensity,
  type ItemDensity,
} from "./react-zotero-sync/itemDensity";
import { SyllabusItemCard } from "./SyllabusItemCard";
import { PersonalOrderCaptureItem } from "./PersonalOrderCapture";
import { getString, getUiDir } from "../utils/locale";
import type { FluentMessageId } from "../../typings/i10n";

const DENSITY_LABEL_IDS: Record<ItemDensity, FluentMessageId> = {
  row: "page-density-row",
  standard: "page-density-standard",
  expanded: "page-density-expanded",
};

export function densityLabel(density: ItemDensity): string {
  return getString(DENSITY_LABEL_IDS[density]);
}

export function densityCycleTitle(current: ItemDensity): string {
  return getString("page-density-cycle", {
    args: { next: densityLabel(nextItemDensity(current)) },
  });
}

export function DensityIcon({
  density,
  className,
}: {
  density: ItemDensity;
  className?: string;
}) {
  if (density === "row") {
    return <Rows3 size={20} className={className} />;
  }
  if (density === "standard") {
    return <Rows2 size={20} className={className} />;
  }
  return <Maximize2 size={20} className={className} />;
}

export function clearZoteroItemSelection(): void {
  try {
    const pane = ztoolkit.getGlobal("ZoteroPane");
    // selectItem(-1) / selectItems([]) are unreliable while a custom view is
    // showing; the items-tree selection API clears Zotero + Item Pane state.
    // itemsView is `ItemTree | false` — falsy check narrows before .selection.
    const itemsView = pane.itemsView;
    const selection = itemsView ? itemsView.selection : undefined;
    const clear = selection?.clearSelection;
    if (typeof clear === "function") {
      clear.call(selection);
      return;
    }
    if (typeof pane.selectItem === "function") {
      pane.selectItem(-1);
    }
  } catch (err) {
    ztoolkit.log("Error clearing item selection:", err);
  }
}

/** Targets that own item selection (clicking them should not clear). */
const SELECTION_ITEM_SELECTOR = [
  "[data-syllabus-identifier]",
  ".syllabus-gallery-tile",
  ".syllabus-magazine-tile",
  ".syllabus-item-card",
  ".syllabus-personal-order-capture-item",
  ".syllabus-my-annotations-stream-entry",
  ".syllabus-annotation-row",
].join(", ");

const SELECTION_OUTSIDE_IGNORE_SELECTOR = [
  // Keep selection when interacting with Zotero chrome / popovers outside the
  // reading list. Form fields inside the custom view should still deselect
  // items (clicking the description is an "outside" click).
  // Zotero 11 suffixes ids in extra library tabs; the base id is a class.
  "#zotero-collections-tree",
  ".zotero-collections-tree",
  "#zotero-collections-pane",
  ".zotero-collections-pane",
  ".syllabus-gallery-popover",
  "#zotero-item-pane",
  ".zotero-item-pane",
  "#zotero-context-pane",
  "browser.reader",
  ".reader",
].join(", ");

/**
 * Walk composedPath / parentNode and test a selector without relying on
 * `path.includes(node)` (Xray wrappers break reference equality). Prefer
 * `closest` when available; fall back to id / class / data-attr matches so
 * chrome ↔ sandbox compartments still resolve.
 */
function eventPathHitsSelector(event: Event, selector: string): boolean {
  const path =
    typeof event.composedPath === "function" ? event.composedPath() : [];
  const nodes: unknown[] =
    path.length > 0 ? path : [event.target].filter(Boolean);

  // Also walk parentNode from the target — more reliable under Xray than
  // depending solely on composedPath entries having a working closest().
  let walk: unknown = event.target;
  for (let depth = 0; walk && depth < 40; depth++) {
    nodes.push(walk);
    const parent =
      (
        walk as {
          parentNode?: unknown;
          parentElement?: unknown;
          host?: unknown;
        }
      ).parentElement ??
      (walk as { parentNode?: unknown }).parentNode ??
      (walk as { host?: unknown }).host;
    walk = parent && parent !== walk ? parent : null;
  }

  for (const node of nodes) {
    if (!node) {
      continue;
    }
    const el = node as Element;
    if (typeof el.closest === "function") {
      try {
        if (el.closest(selector)) {
          return true;
        }
      } catch {
        // Xray may throw on some nodes; fall through to attribute checks.
      }
    }
    if (selectorMatchesElementShallow(el, selector)) {
      return true;
    }
  }
  return false;
}

/** Best-effort match for simple selectors used in selection outside-click. */
function selectorMatchesElementShallow(el: Element, selector: string): boolean {
  const id = typeof el.id === "string" ? el.id : "";
  const tag =
    typeof (el as { tagName?: string }).tagName === "string"
      ? (el as { tagName: string }).tagName.toLowerCase()
      : "";
  const className = String(
    (el as { className?: unknown }).className ?? "",
  ).toString();
  const classList = className.split(/\s+/).filter(Boolean);

  // Split on commas for selector lists.
  for (const part of selector.split(",")) {
    const s = part.trim();
    if (!s) {
      continue;
    }
    if (s.startsWith("#") && id === s.slice(1)) {
      return true;
    }
    if (s.startsWith(".") && classList.includes(s.slice(1))) {
      return true;
    }
    if (
      s.startsWith("[data-syllabus-identifier]") ||
      s === "[data-syllabus-identifier]"
    ) {
      if (
        typeof el.getAttribute === "function" &&
        el.getAttribute("data-syllabus-identifier") != null
      ) {
        return true;
      }
    }
    if (s.includes("[contenteditable")) {
      if (
        typeof el.getAttribute === "function" &&
        el.getAttribute("contenteditable") === "true"
      ) {
        return true;
      }
    }
    if (s.includes(".") && s.includes("[")) {
      // e.g. browser.reader — tag + class
      const [tagPart, classPart] = s.split(".");
      if (
        tag &&
        tagPart.toLowerCase() === tag &&
        classList.includes(classPart)
      ) {
        return true;
      }
    }
    if (!s.startsWith("#") && !s.startsWith(".") && !s.startsWith("[")) {
      if (tag === s.toLowerCase()) {
        return true;
      }
    }
  }
  return false;
}

/**
 * True when an outside pointer should clear custom-view item selection.
 * Skips clicks on items themselves and chrome that should keep selection.
 */
export function shouldClearSelectionOnPointer(event: Event): boolean {
  if (eventPathHitsSelector(event, SELECTION_ITEM_SELECTOR)) {
    return false;
  }
  if (eventPathHitsSelector(event, SELECTION_OUTSIDE_IGNORE_SELECTOR)) {
    return false;
  }
  return true;
}

export type SelectionClickKind = "single" | "toggle" | "range";

/** Cmd on macOS / Ctrl elsewhere toggles; Shift extends a range. */
export function selectionClickKind(
  e: { shiftKey?: boolean; metaKey?: boolean; ctrlKey?: boolean } | undefined,
  isMac: boolean,
): SelectionClickKind {
  if (e?.shiftKey) {
    return "range";
  }
  if (isMac ? e?.metaKey : e?.ctrlKey) {
    return "toggle";
  }
  return "single";
}

/**
 * Ids from `anchor` to `target` inclusive, in display order. Falls back to
 * just the target when either end is not on screen.
 */
export function selectionRange(
  orderedIds: readonly number[],
  anchorId: number | null,
  targetId: number,
): number[] {
  const to = orderedIds.indexOf(targetId);
  const from = anchorId == null ? -1 : orderedIds.indexOf(anchorId);
  if (to < 0 || from < 0) {
    return [targetId];
  }
  const [start, end] = from <= to ? [from, to] : [to, from];
  return orderedIds.slice(start, end + 1);
}

export type ItemSelectionOptions = {
  /**
   * Standard list selection: Cmd/Ctrl-click toggles, Shift-click selects the
   * range from the last clicked item. Needs `getOrderedItemIds` for ranges.
   * Off: Shift-click toggles (legacy behaviour on Syllabus / Home pages).
   */
  standardModifiers?: boolean;
  /** Item ids in on-screen order. */
  getOrderedItemIds?: () => number[];
};

export function useItemIdentifierSelection(options: ItemSelectionOptions = {}) {
  const { standardModifiers = false, getOrderedItemIds } = options;
  const selectedItemIds = useZoteroSelectedItemIds();
  const [selectedIdentifiers, setSelectedIdentifiers] = useState<Set<string>>(
    new Set(),
  );
  const anchorRef = useRef<number | null>(null);
  const getOrderedRef = useRef(getOrderedItemIds);
  getOrderedRef.current = getOrderedItemIds;

  const clearSelection = useCallback(() => {
    setSelectedIdentifiers(new Set());
    anchorRef.current = null;
    clearZoteroItemSelection();
  }, []);

  const handleStandardClick = useCallback(
    (item: Zotero.Item, e?: JSX.TargetedMouseEvent<HTMLElement>) => {
      const kind = selectionClickKind(e, Zotero.isMac);
      const current = new Set(selectedItemIds ?? []);
      let next: number[];
      if (kind === "range") {
        // Keyboard nav selects through Zotero directly — fall back to that.
        const anchor =
          anchorRef.current != null && current.has(anchorRef.current)
            ? anchorRef.current
            : (selectedItemIds?.[0] ?? null);
        anchorRef.current = anchor;
        next = selectionRange(getOrderedRef.current?.() ?? [], anchor, item.id);
      } else if (kind === "toggle") {
        if (current.has(item.id)) {
          current.delete(item.id);
        } else {
          current.add(item.id);
        }
        next = [...current];
        anchorRef.current = item.id;
      } else {
        next = [item.id];
        anchorRef.current = item.id;
      }
      setSelectedIdentifiers(new Set(next.map((id) => `item:${id}`)));
      try {
        const pane = ztoolkit.getGlobal("ZoteroPane");
        if (next.length === 0) {
          clearZoteroItemSelection();
        } else if (next.length === 1) {
          pane.selectItem(next[0]);
        } else {
          pane.selectItems(next);
        }
      } catch (err) {
        ztoolkit.log("Error selecting items:", err);
      }
    },
    [selectedItemIds],
  );

  const handleIdentifierClick = useCallback(
    (
      item: Zotero.Item,
      _assignmentId: string | undefined,
      e?: JSX.TargetedMouseEvent<HTMLElement>,
    ) => {
      if (standardModifiers) {
        handleStandardClick(item, e);
        return;
      }
      const identifier = `item:${item.id}`;

      setSelectedIdentifiers((prev) => {
        const next = new Set(prev);
        if (e?.shiftKey) {
          if (next.has(identifier)) {
            next.delete(identifier);
          } else {
            next.add(identifier);
          }
        } else {
          next.clear();
          if (!prev.has(identifier)) {
            next.add(identifier);
          }
        }
        return next;
      });

      try {
        const pane = ztoolkit.getGlobal("ZoteroPane");
        if (e?.shiftKey) {
          const selectedItems = pane.getSelectedItems(true) as number[];
          const itemId = item.id;
          const newSelection = selectedItems.includes(itemId)
            ? selectedItems.filter((id) => id !== itemId)
            : [...selectedItems, itemId];
          if (newSelection.length > 0) {
            pane.selectItems(newSelection);
          } else {
            pane.selectItem(itemId);
          }
        } else if (selectedItemIds?.includes(item.id)) {
          clearZoteroItemSelection();
        } else {
          pane.selectItem(item.id);
        }
      } catch (err) {
        ztoolkit.log("Error selecting item:", err);
      }
    },
    [handleStandardClick, selectedItemIds, standardModifiers],
  );

  return {
    selectedIdentifiers,
    selectedItemIds,
    handleIdentifierClick,
    clearSelection,
  };
}

export function useBrowsePageChrome() {
  const [density, , cycleDensity] = useZoteroItemDensity();
  const selection = useItemIdentifierSelection();

  return { density, cycleDensity, ...selection };
}

export function BrowsePageLayout({
  title,
  density,
  onCycleDensity,
  contentClassName,
  children,
}: {
  title: string;
  density: ItemDensity;
  onCycleDensity: () => void;
  contentClassName?: string;
  children: ComponentChildren;
}) {
  const cycleTitle = densityCycleTitle(density);
  return (
    <div
      className={twMerge(
        "syllabus-page overflow-y-auto overflow-x-hidden h-full in-[.print]:scheme-light relative",
        `density-${density}`,
      )}
      data-item-density={density}
      dir={getUiDir()}
    >
      <div className="pb-12">
        <div
          className={twMerge(
            "sticky top-0 z-40 bg-background py-1",
            isZotero8OrLater() ? "md:pt-8" : "pt-8",
            "in-[.print]:static",
          )}
        >
          <div className="container-padded bg-background">
            <div className="flex flex-row items-center gap-2 justify-between">
              <div className="flex-1 text-3xl font-semibold grow shrink-0 text-primary">
                {title || getString("untitled")}
              </div>
              <div className="inline-flex items-center gap-2.5 shrink grow-0">
                <div
                  className="grow-0 shrink-0 flex items-center in-[.print]:hidden cursor-pointer"
                  title={cycleTitle}
                  aria-label={cycleTitle}
                  onClick={onCycleDensity}
                >
                  <DensityIcon
                    density={density}
                    className="text-secondary hover:text-primary hover:bg-quinary rounded p-1"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className={twMerge(
            "container-padded flex flex-col",
            contentClassName,
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export function SlimSyllabusItemCard({
  item,
  collectionId,
  keyPrefix,
  density,
  selectedIdentifiers,
  selectedItemIds,
  onIdentifierClick,
  onContextMenu,
  showGalleryNote = false,
  readerMode = false,
  compactAttachments = false,
}: {
  item: Zotero.Item;
  collectionId: number;
  keyPrefix: string;
  compactAttachments?: boolean;
  density: ItemDensity;
  selectedIdentifiers: Set<string>;
  selectedItemIds: number[] | null;
  onIdentifierClick: (
    item: Zotero.Item,
    assignmentId: string | undefined,
    e?: JSX.TargetedMouseEvent<HTMLElement>,
  ) => void;
  onContextMenu?: (
    item: Zotero.Item,
    e: JSX.TargetedMouseEvent<HTMLElement>,
  ) => void;
  showGalleryNote?: boolean;
  readerMode?: boolean;
}) {
  return (
    <PersonalOrderCaptureItem item={item}>
      <SyllabusItemCard
        key={`${keyPrefix}-${item.id}`}
        item={item}
        collectionId={collectionId}
        classNumber={undefined}
        slim={true}
        density={density}
        readerMode={readerMode}
        isLocked={true}
        showGalleryNote={showGalleryNote}
        selectedIdentifiers={selectedIdentifiers}
        onIdentifierClick={onIdentifierClick}
        onContextMenu={onContextMenu}
        isZoteroSelected={selectedItemIds?.includes(item.id) || false}
        isIdentifierSelected={selectedIdentifiers.has(`item:${item.id}`)}
        compactAttachments={compactAttachments}
      />
    </PersonalOrderCaptureItem>
  );
}
