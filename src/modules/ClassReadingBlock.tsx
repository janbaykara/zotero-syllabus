// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { h, Fragment } from "preact";
import { readDoneAttr } from "../utils/readStatusMarker";
import { useMemo } from "preact/hooks";
import { twMerge } from "tailwind-merge";
import { ChevronLeft } from "lucide-preact";
import { SyllabusManager, ItemSyllabusAssignment } from "./syllabus";
import {
  useItemDensity,
  type ItemDensity,
} from "./react-zotero-sync/itemDensity";
import { syllabusViewKey } from "../utils/viewScope";
import { useZoteroCollectionTitle } from "./react-zotero-sync/collectionTitle";
import { useZoteroSyllabusMetadata } from "./react-zotero-sync/syllabusMetadata";
import { useZoteroCollectionItems } from "./react-zotero-sync/collectionItems";
import {
  syllabusScrollTargetForAssignment,
  useSyllabusClassGroups,
} from "./classGroups";
import { formatReadingDate } from "../utils/dates";
import {
  isZotero8OrLater,
  libraryDisplayName,
  selectZoteroCollection,
} from "../utils/zotero";
import { getCachedCollectionById } from "@janbaykara/zotero-cache";
import { TabManager } from "@janbaykara/zotero-preact";
import { classByNumber } from "../utils/schemas";
import { getString, getUiDir } from "../utils/locale";
import { ProseText } from "./ProseText";
import type { GalleryLayout } from "./galleryLayout";
import { readingContentWidthClass } from "./galleryLayout";
import type { MagazinePacking } from "./magazinePacking";
import { ReadingItemsLayout } from "./readingItemsLayout";
import { useScheduleStickyTop } from "./scheduleSticky";
import { useClassReadingDone } from "./react-zotero-sync/personalReadingOrder";
import { partitionClassAssignmentsBySection } from "./classSections";

export type ClassReading = {
  collectionId: number;
  collectionName: string;
  libraryID: number;
  classNumber: number;
  classTitle: string;
  classDescription: string;
  readingDate?: string;
  items: Array<{ item: Zotero.Item; assignment: ItemSyllabusAssignment }>;
};

export function selectCollectionInLibrary(collectionId: number): void {
  try {
    if (!selectZoteroCollection(collectionId)) {
      return;
    }
    TabManager.selectLibraryTab();
  } catch (error) {
    ztoolkit.log("Error selecting collection:", error);
  }
}

export function selectSavedSearchInLibrary(search: Zotero.Search): void {
  try {
    const pane = ztoolkit.getGlobal("ZoteroPane");
    const collectionsView = pane?.collectionsView;
    const treeViewID = search.treeViewID || `S${search.id}`;
    if (!collectionsView || !treeViewID) {
      return;
    }
    collectionsView.selectByID(treeViewID);
    TabManager.selectLibraryTab();
  } catch (error) {
    ztoolkit.log("Error selecting saved search:", error);
  }
}

export function openReadingScheduleTab(): void {
  try {
    SyllabusManager.openReadingListTab();
  } catch (error) {
    ztoolkit.log("Error opening reading schedule:", error);
  }
}

export function openHomeTab(libraryID: number): void {
  try {
    SyllabusManager.openHomeTab(libraryID);
  } catch (error) {
    ztoolkit.log("Error opening Home:", error);
  }
}

export function openMyAnnotationsTab(
  libraryID: number,
  parentItemId?: number | null,
): void {
  try {
    SyllabusManager.openMyAnnotationsTab(libraryID, parentItemId);
  } catch (error) {
    ztoolkit.log("Error opening My Annotations:", error);
  }
}

export function openCollectionSyllabusPage(collectionId: number): void {
  try {
    if (!selectZoteroCollection(collectionId)) {
      return;
    }
    TabManager.selectLibraryTab();
    void SyllabusManager.setCollectionViewMode("syllabus").then(() => {
      SyllabusManager.setupPage();
    });
  } catch (error) {
    ztoolkit.log("Error opening syllabus page:", error);
  }
}

/** Element id for syllabus class / further-reading sections (TOC + deep links). */
export function syllabusClassScrollId(
  classNumber: number | null | "further-reading",
): string {
  if (classNumber === "further-reading") {
    return "toc-further-reading";
  }
  if (classNumber == null) {
    return "toc-class-unnumbered";
  }
  return `toc-class-${classNumber}`;
}

export type PendingClassScroll = {
  collectionId: number;
  elementId: string;
  /** When set, syllabus page selects/scrolls this item so it flashes in view. */
  itemId?: number;
  /** `assignment:${assignmentId}` — select and scroll to this card when mounted. */
  syllabusIdentifier?: string;
};

let pendingClassScroll: PendingClassScroll | null = null;
const pendingClassScrollListeners = new Set<() => void>();

function notifyPendingClassScroll(): void {
  for (const listener of pendingClassScrollListeners) {
    listener();
  }
}

/**
 * Open a collection’s Syllabus view and scroll to a class section when ready.
 * Pass `itemId` to select that item (blue outline) and prefer scrolling to its card.
 */
export function openCollectionSyllabusAtClass(
  collectionId: number,
  classNumber: number | null | "further-reading",
  itemId?: number,
): void {
  pendingClassScroll = {
    collectionId,
    elementId: syllabusClassScrollId(classNumber),
    itemId: itemId && itemId > 0 ? itemId : undefined,
  };
  notifyPendingClassScroll();
  openCollectionSyllabusPage(collectionId);
}

/** Open the syllabus view, scroll to the assignment’s class, and select its card. */
export function openSyllabusAssignmentInCollection(
  collectionId: number,
  itemId: number,
  assignment: ItemSyllabusAssignment,
): void {
  if (!assignment.id) {
    openCollectionSyllabusPage(collectionId);
    return;
  }
  const classTarget = syllabusScrollTargetForAssignment(
    collectionId,
    assignment,
  );
  pendingClassScroll = {
    collectionId,
    elementId: syllabusClassScrollId(classTarget),
    itemId: itemId > 0 ? itemId : undefined,
    syllabusIdentifier: `assignment:${assignment.id}`,
  };
  notifyPendingClassScroll();
  openCollectionSyllabusPage(collectionId);
}

export function subscribePendingClassScroll(listener: () => void): () => void {
  pendingClassScrollListeners.add(listener);
  return () => {
    pendingClassScrollListeners.delete(listener);
  };
}

/** Peek without consuming — returns null if not for this collection. */
export function peekPendingClassScroll(
  collectionId: number,
): PendingClassScroll | null {
  if (!pendingClassScroll || pendingClassScroll.collectionId !== collectionId) {
    return null;
  }
  return pendingClassScroll;
}

/** Consume a pending class scroll for this collection, if any. */
export function takePendingClassScroll(
  collectionId: number,
): PendingClassScroll | null {
  if (!pendingClassScroll || pendingClassScroll.collectionId !== collectionId) {
    return null;
  }
  const pending = pendingClassScroll;
  pendingClassScroll = null;
  return pending;
}

export async function selectItemInCollection(
  item: Zotero.Item,
  collectionId: number,
): Promise<void> {
  try {
    const ZoteroPane = ztoolkit.getGlobal("ZoteroPane");
    const collection = getCachedCollectionById(collectionId);
    if (collection) {
      const collectionsView = ZoteroPane.collectionsView;
      if (collectionsView) {
        collectionsView.selectByID(collection.treeViewID);
      }
    }
    if (!item.deleted && typeof ZoteroPane.selectItem === "function") {
      await ZoteroPane.selectItem(item.id);
    }
  } catch (error) {
    ztoolkit.log("Error selecting item in collection:", error);
  }
}

export function ClassReadingBlock({
  classReading,
  density,
  layout = "card",
  showCollectionLink = true,
  showLibraryName = false,
  compactHeading = false,
  coverRail = false,
  fullWidthItems = false,
  stickyHeading = false,
  showPriority = true,
  magazineRail = false,
  magazinePacking = "packed",
  inset = false,
  onCollectionClick,
  onItemClick,
}: {
  classReading: ClassReading;
  density: ItemDensity;
  layout?: GalleryLayout;
  showCollectionLink?: boolean;
  showLibraryName?: boolean;
  compactHeading?: boolean;
  /** Home shelf: scroll covers horizontally like other explorer rails. */
  coverRail?: boolean;
  /** Home shelf: cards span the shelf width like other explorer shelves. */
  fullWidthItems?: boolean;
  /** Stick the class title under Reading Schedule week/date headers. */
  stickyHeading?: boolean;
  /**
   * Cover/magazine/annotations priority badge. Defaults on so Reading
   * Schedule (and class folders) show priority in every display mode.
   */
  showPriority?: boolean;
  /** Home Upcoming deadlines Magazine: horizontal Cover + Blurb rail. */
  magazineRail?: boolean;
  /** Reading Schedule Magazine packing (ignored when magazineRail). */
  magazinePacking?: MagazinePacking;
  /**
   * Embedded in another surface's box (curriculum map node): smaller
   * headings, inline checkbox, full width instead of the reading column.
   */
  inset?: boolean;
  onCollectionClick?: () => void;
  onItemClick?: (item: Zotero.Item) => void;
}) {
  const stickyTop = useScheduleStickyTop("class");
  const [syllabusMetadata] = useZoteroSyllabusMetadata(
    classReading.collectionId,
  );
  const { root: rootRows, sections } = useMemo(
    () =>
      partitionClassAssignmentsBySection(
        classReading.items.filter(({ assignment }) => !!assignment.id),
        classByNumber(syllabusMetadata, classReading.classNumber),
      ),
    [classReading.items, classReading.classNumber, syllabusMetadata],
  );
  const columnClass = inset
    ? "w-full min-w-0"
    : readingContentWidthClass("card");
  const classIsDone = useClassReadingDone(
    classReading.collectionId,
    classReading.classNumber,
  );
  const { singularCapitalized } = SyllabusManager.getNomenclatureFormatted(
    classReading.collectionId,
  );

  const handleClassStatusToggle = async () => {
    try {
      await SyllabusManager.setClassStatus(
        classReading.collectionId,
        classReading.classNumber,
        classIsDone ? null : "done",
        "page",
      );
    } catch (error) {
      ztoolkit.log("Error toggling class status:", error);
    }
  };

  const renderRows = (rows: ClassReading["items"]) => (
    <ReadingItemsLayout
      layout={layout}
      density={density}
      readerMode
      isLocked
      template="strip"
      showPriority={showPriority}
      coverRail={coverRail && layout === "cover"}
      magazineRail={magazineRail && layout === "magazine"}
      magazinePacking={magazinePacking}
      colorFilterScope="reading-schedule"
      rows={rows.map(({ item, assignment }) => ({
        key: `${item.id}-assignment-${assignment.id}`,
        item,
        collectionId: classReading.collectionId,
        assignment,
        classNumber: classReading.classNumber,
        slim: true,
      }))}
      onItemClick={onItemClick ? (item) => onItemClick(item) : undefined}
    />
  );

  return (
    <div
      {...readDoneAttr(classIsDone)}
      className={twMerge(classIsDone ? "opacity-40" : "")}
    >
      <div
        className={twMerge(
          stickyHeading
            ? "syllabus-schedule-sticky-class"
            : twMerge(columnClass, "relative mb-2"),
        )}
        style={stickyHeading ? stickyTop : undefined}
      >
        <div
          className={twMerge(
            // Heading stays on the narrow padded column in every layout.
            // Cover stays full-bleed below; Preview (magazine) shares this
            // padded column so covers/blurbs align with the class header.
            stickyHeading
              ? twMerge(columnClass, "relative")
              : inset
                ? "flex items-center gap-2"
                : undefined,
          )}
        >
          <input
            type="checkbox"
            checked={classIsDone}
            onChange={handleClassStatusToggle}
            className={twMerge(
              "w-4 h-4 cursor-pointer shrink-0 self-center in-[.print]:hidden accent-accent-green!",
              inset && layout !== "card"
                ? "m-0!"
                : twMerge(
                    "absolute right-full mr-1",
                    isZotero8OrLater() ? "md:mr-2!" : "mr-2!",
                  ),
            )}
            title={
              classIsDone ? getString("mark-not-done") : getString("mark-done")
            }
            aria-label={
              classIsDone ? getString("mark-not-done") : getString("mark-done")
            }
          />
          <div
            {...readDoneAttr(classIsDone)}
            className={twMerge(
              "flex-1 syllabus-class-reading-heading",
              inset
                ? "text-base"
                : showCollectionLink || compactHeading
                  ? "text-xl"
                  : "text-3xl",
              classIsDone ? "line-through" : "",
              onCollectionClick
                ? "hover:cursor-pointer hover:bg-quinary active:bg-quarternary rounded-md px-1 -mx-1 inline-block"
                : "inline-block px-1 -mx-1",
            )}
            onClick={onCollectionClick}
          >
            <span className="font-semibold">
              {classReading.classTitle
                ? getString("schedule-class-named", {
                    args: {
                      nomenclature: singularCapitalized,
                      number: classReading.classNumber,
                      name: classReading.classTitle,
                    },
                  })
                : getString("menu-class-label", {
                    args: {
                      nomenclature: singularCapitalized,
                      number: classReading.classNumber,
                    },
                  })}
            </span>
            {showCollectionLink ? (
              <span className="text-secondary">
                {" "}
                {classReadingSourceLabel(classReading, showLibraryName)}
              </span>
            ) : null}
          </div>
        </div>
      </div>
      {classReading.classDescription ? (
        <div
          className={twMerge(
            columnClass,
            inset ? "text-sm text-secondary mb-2" : "text-base mb-2",
            stickyHeading ? "mt-1" : undefined,
          )}
        >
          <ProseText text={classReading.classDescription} />
        </div>
      ) : null}
      <div
        className={
          inset
            ? "w-full min-w-0 max-w-full"
            : (layout === "card" ||
                  layout === "annotations" ||
                  layout === "magazine") &&
                !fullWidthItems
              ? readingContentWidthClass("card")
              : "w-full min-w-0 max-w-full"
        }
      >
        {rootRows.length > 0 ? renderRows(rootRows) : null}
        {sections.map((section) => (
          <div
            key={section.sectionId}
            className="syllabus-class-section flex flex-col gap-2 pt-3 w-full min-w-0"
            data-section-id={section.sectionId}
          >
            <div className="w-full min-w-0">
              <div
                className={twMerge(
                  "w-full font-semibold text-primary",
                  inset
                    ? "text-sm"
                    : density !== "expanded"
                      ? "text-lg"
                      : "text-xl",
                )}
              >
                {section.meta.title?.trim() ||
                  getString("class-section-title-placeholder")}
              </div>
              {section.meta.description?.trim() ? (
                <div
                  className={twMerge(
                    "w-full text-primary",
                    inset
                      ? "text-xs text-secondary mt-0.5"
                      : density !== "expanded"
                        ? "text-base mt-1"
                        : "text-lg mt-2",
                  )}
                >
                  {section.meta.description}
                </div>
              ) : null}
            </div>
            {section.rows.length > 0 ? renderRows(section.rows) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

function classReadingSourceLabel(
  classReading: ClassReading,
  showLibraryName: boolean,
): string {
  if (showLibraryName) {
    const library = libraryDisplayName(classReading.libraryID);
    if (library) {
      return getString("schedule-of-collection-in-library", {
        args: {
          collection: classReading.collectionName,
          library,
        },
      });
    }
  }
  return getString("schedule-of-collection", {
    args: { name: classReading.collectionName },
  });
}

export function ClassSubcollectionPage({
  parentCollectionId,
  classCollectionId,
  classNumber,
}: {
  parentCollectionId: number;
  classCollectionId: number;
  classNumber: number | null;
}) {
  const [density] = useItemDensity(syllabusViewKey(parentCollectionId));
  const [parentTitle] = useZoteroCollectionTitle(parentCollectionId);
  const [syllabusMetadata] = useZoteroSyllabusMetadata(parentCollectionId);
  const syllabusItems = useZoteroCollectionItems(parentCollectionId);
  const { classGroups } = useSyllabusClassGroups(
    parentCollectionId,
    syllabusItems,
    syllabusMetadata,
    0,
  );

  const classGroup = useMemo(() => {
    if (classNumber == null) {
      return undefined;
    }
    return classGroups.find((group) => group.classNumber === classNumber);
  }, [classGroups, classNumber]);

  const classMeta = classByNumber(syllabusMetadata, classNumber);

  const classReading: ClassReading | null =
    classNumber != null
      ? {
          collectionId: parentCollectionId,
          collectionName: parentTitle || "",
          libraryID:
            getCachedCollectionById(parentCollectionId)?.libraryID ??
            Zotero.Libraries.userLibraryID,
          classNumber,
          classTitle: classMeta?.title || "",
          classDescription: classMeta?.description || "",
          readingDate: classMeta?.readingDate || undefined,
          items: classGroup?.itemAssignments || [],
        }
      : null;

  const openParent = () => openCollectionSyllabusPage(parentCollectionId);

  return (
    <div
      className="syllabus-page overflow-y-auto overflow-x-hidden h-full bg-background"
      dir={getUiDir()}
    >
      <div className="pb-12">
        <div
          className={twMerge(
            "sticky top-0 z-20 bg-background py-1",
            isZotero8OrLater() ? "pt-4 md:pt-8" : "pt-8",
          )}
        >
          <div className="container-padded bg-background">
            <button
              type="button"
              onClick={openParent}
              className="flex items-center gap-1 text-secondary hover:text-primary bg-transparent! border-none p-0 cursor-pointer text-base in-[.print]:hidden"
              title={getString("schedule-open-syllabus", {
                args: { title: parentTitle || getString("this-collection") },
              })}
            >
              <ChevronLeft size={18} />
              <span className="font-semibold">
                {parentTitle || getString("view-tab-syllabus")}
              </span>
            </button>
            <p className="text-sm text-secondary mt-1 in-[.print]:hidden">
              {getString("class-folder-managed-banner")}
            </p>
          </div>
        </div>

        <div className="container-padded mt-6">
          {classReading?.readingDate ? (
            <div className="text-secondary text-2xl mb-6">
              {formatReadingDate(classReading.readingDate)}
            </div>
          ) : null}

          {classReading ? (
            <ClassReadingBlock
              classReading={classReading}
              density={density}
              showCollectionLink={false}
              onItemClick={(item) =>
                selectItemInCollection(item, classCollectionId)
              }
            />
          ) : (
            <p className="text-secondary text-lg">
              This folder is part of{" "}
              {parentTitle || getString("view-tab-syllabus")}.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
