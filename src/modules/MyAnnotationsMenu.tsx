// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { h, Fragment } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import {
  ArrowDown,
  ArrowUp,
  CalendarPlus,
  ListOrdered,
  MoreHorizontal,
} from "lucide-preact";
import { getString } from "../utils/locale";
import { useBooleanPref } from "./react-zotero-sync/booleanPref";
import type { AnnotationsQuoteOrder } from "./explorerQueries";
import { AnnotationColorFilter } from "./AnnotationColorFilter";
import { AnnotationTagFilter } from "./AnnotationTagFilter";
import { asDomElement, asDomNode } from "../utils/domNodes";
import {
  ANNOTATION_COLOR_FILTER_FEED,
  ANNOTATION_TAG_FILTER_FEED,
  useAnnotationColorFilter,
  useAnnotationTagFilter,
  useAnnotationsQuoteOrder,
  type MyAnnotationsOrder,
} from "./myAnnotationsPrefs";

const ORDER_OPTIONS: {
  mode: MyAnnotationsOrder;
  labelKey:
    "my-annotations-order-newest-last" | "my-annotations-order-newest-first";
  titleKey:
    | "my-annotations-order-newest-last-title"
    | "my-annotations-order-newest-first-title";
  Icon: typeof ArrowDown;
}[] = [
  {
    mode: "newestLast",
    labelKey: "my-annotations-order-newest-last",
    titleKey: "my-annotations-order-newest-last-title",
    Icon: ArrowDown,
  },
  {
    mode: "newestFirst",
    labelKey: "my-annotations-order-newest-first",
    titleKey: "my-annotations-order-newest-first-title",
    Icon: ArrowUp,
  },
];

const QUOTE_ORDER_OPTIONS: {
  mode: AnnotationsQuoteOrder;
  labelKey:
    "annotations-quote-order-location" | "annotations-quote-order-date-added";
  titleKey:
    | "annotations-quote-order-location-title"
    | "annotations-quote-order-date-added-title";
  Icon: typeof ListOrdered;
}[] = [
  {
    mode: "location",
    labelKey: "annotations-quote-order-location",
    titleKey: "annotations-quote-order-location-title",
    Icon: ListOrdered,
  },
  {
    mode: "dateAdded",
    labelKey: "annotations-quote-order-date-added",
    titleKey: "annotations-quote-order-date-added-title",
    Icon: CalendarPlus,
  },
];

/** ⋯ menu: chronological order + quote order + Annotation Feed copy preferences. */
export function MyAnnotationsMenu({
  order,
  onOrder,
  colors,
  libraryID,
}: {
  order: MyAnnotationsOrder;
  onOrder: (mode: MyAnnotationsOrder) => void;
  colors: string[];
  libraryID: number;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const [quoteOrder, setQuoteOrder] = useAnnotationsQuoteOrder();
  const [colorFilter] = useAnnotationColorFilter(ANNOTATION_COLOR_FILTER_FEED);
  const [tagFilter] = useAnnotationTagFilter(ANNOTATION_TAG_FILTER_FEED);
  const filtersActive = colorFilter.length > 0 || tagFilter.length > 0;
  const [blockquote, setBlockquote] = useBooleanPref(
    "myAnnotationsCopyBlockquote",
  );
  const [citeKey, setCiteKey] = useBooleanPref("myAnnotationsCopyCiteKey");

  useEffect(() => {
    if (!open) {
      return;
    }
    const onPointerDown = (event: MouseEvent) => {
      const root = rootRef.current;
      const target = asDomNode(event.target);
      if (!root || !target) {
        return;
      }
      // Keep the options menu open while using the native tags-box popup.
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
      if (event.key === "Escape") {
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
  }, [open]);

  return (
    <div className="syllabus-gallery-menu in-[.print]:hidden" ref={rootRef}>
      <button
        type="button"
        className={
          filtersActive
            ? "syllabus-gallery-menu-btn is-filter-active"
            : "syllabus-gallery-menu-btn"
        }
        data-tour="my-annotations-view-options"
        aria-label={getString("my-annotations-options-aria")}
        aria-haspopup="menu"
        aria-expanded={open}
        title={
          filtersActive
            ? getString("my-annotations-options-filters-active")
            : getString("my-annotations-options-aria")
        }
        onClick={() => setOpen((value) => !value)}
      >
        <MoreHorizontal size={18} strokeWidth={2} aria-hidden="true" />
      </button>
      {open ? (
        <div
          className="syllabus-gallery-popover"
          role="menu"
          aria-label={getString("my-annotations-options-aria")}
          data-tour="my-annotations-view-settings"
        >
          <div className="syllabus-gallery-toolbar">
            <div className="syllabus-gallery-toolbar-cluster">
              <div className="syllabus-gallery-toolbar-heading">
                <span className="syllabus-gallery-groupby-label">
                  {getString("my-annotations-menu-order")}
                </span>
              </div>
              <div
                role="radiogroup"
                aria-label={getString("my-annotations-menu-order")}
                className="syllabus-gallery-groupby"
              >
                {ORDER_OPTIONS.map(({ mode, labelKey, titleKey, Icon }) => (
                  <button
                    key={mode}
                    type="button"
                    role="radio"
                    aria-checked={order === mode}
                    title={getString(titleKey)}
                    className="syllabus-gallery-groupby-btn"
                    onClick={() => onOrder(mode)}
                  >
                    <Icon size={12} strokeWidth={2} aria-hidden="true" />
                    {getString(labelKey)}
                  </button>
                ))}
              </div>
            </div>
            <div className="syllabus-gallery-toolbar-cluster">
              <div className="syllabus-gallery-toolbar-heading">
                <span className="syllabus-gallery-groupby-label">
                  {getString("annotations-quote-order-menu")}
                </span>
              </div>
              <div
                role="radiogroup"
                aria-label={getString("annotations-quote-order-menu")}
                className="syllabus-gallery-groupby"
              >
                {QUOTE_ORDER_OPTIONS.map(
                  ({ mode, labelKey, titleKey, Icon }) => (
                    <button
                      key={mode}
                      type="button"
                      role="radio"
                      aria-checked={quoteOrder === mode}
                      title={getString(titleKey)}
                      className="syllabus-gallery-groupby-btn"
                      onClick={() => setQuoteOrder(mode)}
                    >
                      <Icon size={12} strokeWidth={2} aria-hidden="true" />
                      {getString(labelKey)}
                    </button>
                  ),
                )}
              </div>
            </div>
            <AnnotationColorFilter
              colors={colors}
              scope={ANNOTATION_COLOR_FILTER_FEED}
            />
            <AnnotationTagFilter
              libraryID={libraryID}
              scope={ANNOTATION_TAG_FILTER_FEED}
            />
            <div className="syllabus-gallery-toolbar-cluster">
              <div className="syllabus-gallery-toolbar-heading">
                <span className="syllabus-gallery-groupby-label">
                  {getString("my-annotations-menu-copy")}
                </span>
              </div>
              <p className="text-secondary text-xs leading-snug m-0 max-w-72">
                {getString("my-annotations-menu-copy-desc")}
              </p>
              <label className="flex items-start gap-2.5 cursor-pointer text-sm">
                <input
                  type="checkbox"
                  checked={blockquote}
                  onChange={(e) => setBlockquote(e.currentTarget.checked)}
                  className="w-4 h-4 mt-0.5 cursor-pointer accent-accent-green! shrink-0"
                />
                <span className="font-medium leading-snug">
                  {getString("my-annotations-copy-blockquote")}
                </span>
              </label>
              <label className="flex items-start gap-2.5 cursor-pointer text-sm">
                <input
                  type="checkbox"
                  checked={citeKey}
                  onChange={(e) => setCiteKey(e.currentTarget.checked)}
                  className="w-4 h-4 mt-0.5 cursor-pointer accent-accent-green! shrink-0"
                />
                <span className="font-medium leading-snug">
                  {getString("my-annotations-copy-cite-key")}
                </span>
              </label>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
