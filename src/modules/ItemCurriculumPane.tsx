// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { h, Fragment } from "preact";
import { useMemo } from "preact/hooks";
import { ArrowLeft, ArrowRight } from "lucide-preact";
import { twMerge } from "tailwind-merge";
import { getCachedCollectionByKey } from "@janbaykara/zotero-cache";
import { useZoteroItem } from "./react-zotero-sync/item";
import { useZoteroSelectedItemIds } from "./react-zotero-sync/selectedItem";
import { useCurriculaForLibrary } from "./react-zotero-sync/curriculum";
import { useSyllabusDocumentGeneration } from "./react-zotero-sync/collectionDocument";
import {
  computeItemCurriculumSummary,
  type CurriculumNeighbor,
  type ItemCurriculumMembershipPath,
} from "./curriculum/itemCurriculumRelations";
import type { CurriculumRecord } from "./curriculum/curriculumNote";
import {
  getCollectionByKey,
  getItemByKey,
  selectItemInZotero,
} from "./curriculum/curriculumData";
import {
  openSyllabusAssignmentInCollection,
  selectCollectionInLibrary,
} from "./ClassReadingBlock";
import { SyllabusManager } from "./syllabus";
import { collectionHasSyllabusNote } from "./syllabusNote";
import { getString, getUiDir } from "../utils/locale";

export function ItemCurriculumPane() {
  const selectedItemIds = useZoteroSelectedItemIds();

  if (!selectedItemIds || selectedItemIds.length === 0) {
    return <div>{getString("item-pane-none-selected")}</div>;
  }

  if (selectedItemIds.length > 1) {
    return (
      <div className="pb-2 text-sm text-secondary" dir={getUiDir()}>
        {getString("item-curriculum-pane-multi-selected")}
      </div>
    );
  }

  return <ItemCurriculumPaneData itemId={selectedItemIds[0]} />;
}

function ItemCurriculumPaneData({ itemId }: { itemId: number }) {
  const itemVersion = useZoteroItem(itemId);
  if (!itemVersion?.item) {
    return <div>{getString("item-pane-not-found")}</div>;
  }
  return (
    <ItemCurriculumPaneContent
      item={itemVersion.item}
      version={itemVersion.version}
    />
  );
}

function ItemCurriculumPaneContent({
  item,
  version,
}: {
  item: Zotero.Item;
  version: number;
}) {
  const curricula = useCurriculaForLibrary(item.libraryID);
  const documentGeneration = useSyllabusDocumentGeneration();

  const summary = useMemo(() => {
    void version;
    void documentGeneration;

    const recordsByKey = new Map<string, CurriculumRecord>();
    for (const rec of curricula) {
      recordsByKey.set(rec.noteKey, rec);
    }

    const itemCollectionKeys = new Set<string>();
    const itemClassNumbersByCollectionKey = new Map<string, Set<number>>();

    let collectionIds: number[];
    try {
      collectionIds = item.getCollections() || [];
    } catch {
      collectionIds = [];
    }

    for (const colId of collectionIds) {
      const col = Zotero.Collections.get(colId);
      if (!col || col.deleted) {
        continue;
      }
      itemCollectionKeys.add(col.key);
      const assignments = SyllabusManager.getItemSyllabusDataForCollection(
        item,
        col.id,
      );
      if (assignments.length > 0) {
        const classSet = new Set<number>();
        for (const a of assignments) {
          if (typeof a.classNumber === "number") {
            classSet.add(a.classNumber);
          }
        }
        if (classSet.size > 0) {
          itemClassNumbersByCollectionKey.set(col.key, classSet);
        }
      }
    }

    return computeItemCurriculumSummary({
      itemKey: item.key,
      itemCollectionKeys,
      itemClassNumbersByCollectionKey,
      recordsByKey,
    });
  }, [curricula, documentGeneration, item, version]);

  if (summary.memberships.length === 0) {
    return (
      <div className="pb-2 text-secondary" dir={getUiDir()}>
        {getString("item-curriculum-pane-empty")}
      </div>
    );
  }

  return (
    // Long titles must not widen the whole item pane.
    <div
      className="flex flex-col gap-3 pb-2 [contain:inline-size]"
      dir={getUiDir()}
    >
      {/* Curricula this item belongs to */}
      <section className="flex flex-col gap-1.5">
        <div className="text-xs font-medium text-secondary uppercase tracking-wide">
          {getString("item-curriculum-pane-part-of")}
        </div>
        <div className="flex flex-col gap-1.5">
          {summary.memberships.map((membership) => (
            <div
              key={membership.curriculumKey}
              className="flex flex-col gap-1 rounded-md border border-quinary bg-background p-2"
            >
              <button
                type="button"
                onClick={() =>
                  SyllabusManager.openCurriculumTab(
                    item.libraryID,
                    membership.curriculumKey,
                  )
                }
                className="flex items-center gap-1.5 text-left font-semibold! text-primary hover:bg-quinary rounded px-1 py-0.5 -mx-1 border-0 bg-transparent cursor-pointer"
                title={getString("item-curriculum-pane-open-curriculum")}
              >
                <span
                  className="syllabus-curriculum-icon text-secondary"
                  aria-hidden="true"
                />
                <span className="truncate">{membership.curriculumName}</span>
              </button>
              <div className="flex flex-col gap-0.5 pl-4">
                {membership.via.map((path, idx) => (
                  <MembershipPathRow key={idx} item={item} path={path} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {summary.preceding.length > 0 && summary.following.length > 0 ? (
        <div className="grid grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] gap-2">
          <NeighborSection
            libraryID={item.libraryID}
            heading={getString("item-curriculum-pane-preceding")}
            direction="preceding"
            neighbors={summary.preceding}
          />
          <div className="self-stretch bg-quinary" />
          <NeighborSection
            libraryID={item.libraryID}
            heading={getString("item-curriculum-pane-following")}
            direction="following"
            mirrored
            neighbors={summary.following}
          />
        </div>
      ) : (
        <>
          <NeighborSection
            libraryID={item.libraryID}
            heading={getString("item-curriculum-pane-preceding")}
            direction="preceding"
            neighbors={summary.preceding}
          />
          <NeighborSection
            libraryID={item.libraryID}
            heading={getString("item-curriculum-pane-following")}
            direction="following"
            neighbors={summary.following}
          />
        </>
      )}
    </div>
  );
}

function MembershipPathRow({
  item,
  path,
}: {
  item: Zotero.Item;
  path: ItemCurriculumMembershipPath;
}) {
  if (path.kind === "item") {
    return null;
  }

  if (path.kind === "embedded") {
    return (
      <button
        type="button"
        onClick={() =>
          SyllabusManager.openCurriculumTab(
            item.libraryID,
            path.embeddedCurriculumKey,
          )
        }
        className="flex items-center gap-1.5 text-left text-secondary hover:text-primary hover:bg-quinary rounded px-1 py-0.5 -mx-1 border-0 bg-transparent cursor-pointer"
        title={getString("item-curriculum-pane-open-curriculum")}
      >
        <span className="syllabus-curriculum-icon" aria-hidden="true" />
        <span className="truncate">
          {getString("item-curriculum-pane-via-curriculum", {
            args: { name: path.embeddedCurriculumName },
          })}
        </span>
      </button>
    );
  }

  const collection =
    getCachedCollectionByKey(item.libraryID, path.collectionKey) ||
    getCollectionByKey(item.libraryID, path.collectionKey);
  if (!collection) {
    return null;
  }

  const isSyllabus = collectionHasSyllabusNote(collection.id);
  const { singularCapitalized } = SyllabusManager.getNomenclatureFormatted(
    collection.id,
  );
  const assignments = SyllabusManager.getItemSyllabusDataForCollection(
    item,
    collection.id,
  );

  return (
    <div className="flex flex-col gap-0.5">
      <button
        type="button"
        onClick={() => {
          selectCollectionInLibrary(collection.id);
          if (!item.deleted) {
            selectItemInZotero(item);
          }
        }}
        className="flex items-center gap-1.5 text-left text-secondary hover:text-primary hover:bg-quinary rounded px-1 py-0.5 -mx-1 border-0 bg-transparent cursor-pointer"
      >
        <span
          className={
            isSyllabus
              ? "icon icon-css icon-syllabus-collection shrink-0 size-[14px]"
              : "icon icon-css icon-collection shrink-0 size-[14px]"
          }
          aria-hidden="true"
        />
        <span className="truncate">{collection.name}</span>
      </button>
      {path.classNumbers.length > 0 ? (
        <div className="flex flex-wrap gap-1 pl-4">
          {path.classNumbers.map((classNumber) => {
            const matchingAssignment = assignments.find(
              (a) => a.classNumber === classNumber,
            );
            const label = getString("menu-class-label", {
              args: { nomenclature: singularCapitalized, number: classNumber },
            });
            return (
              <button
                key={classNumber}
                type="button"
                onClick={() => {
                  if (matchingAssignment) {
                    openSyllabusAssignmentInCollection(
                      collection.id,
                      item.id,
                      matchingAssignment,
                    );
                  } else {
                    selectCollectionInLibrary(collection.id);
                  }
                }}
                className="px-1.5 py-0.5 text-xs rounded bg-quinary text-primary hover:bg-quarternary border-0 cursor-pointer"
                title={getString("item-pane-show-in-syllabus")}
              >
                {label}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

function NeighborSection({
  libraryID,
  heading,
  direction,
  mirrored = false,
  neighbors,
}: {
  libraryID: number;
  heading: string;
  direction: "preceding" | "following";
  /** Right-hand column: align toward the outer edge, icons trailing. */
  mirrored?: boolean;
  neighbors: CurriculumNeighbor[];
}) {
  if (neighbors.length === 0) {
    return null;
  }

  const DirectionIcon = direction === "preceding" ? ArrowLeft : ArrowRight;

  return (
    <div
      className={twMerge(
        "flex flex-col gap-1 min-w-0 *:flex-none!",
        mirrored && "items-end text-end",
      )}
    >
      <div
        className={twMerge(
          "flex items-center gap-1 text-xs font-medium text-secondary uppercase tracking-wide",
          mirrored && "flex-row-reverse",
        )}
      >
        <DirectionIcon className="w-3.5 h-3.5 shrink-0" />
        <span>{heading}</span>
      </div>
      <div
        className={twMerge(
          "flex flex-col gap-0.5 min-w-0 *:flex-none!",
          mirrored && "items-end",
        )}
      >
        {neighbors.map((neighbor, idx) => (
          <NeighborRow
            key={idx}
            libraryID={libraryID}
            neighbor={neighbor}
            mirrored={mirrored}
          />
        ))}
      </div>
    </div>
  );
}

function NeighborRow({
  libraryID,
  neighbor,
  mirrored,
}: {
  libraryID: number;
  neighbor: CurriculumNeighbor;
  mirrored: boolean;
}) {
  const rowClassName = twMerge(
    "flex items-start gap-1.5 text-left text-primary hover:bg-quinary rounded px-1.5 py-1 m-0! border-0 bg-transparent cursor-pointer max-w-full h-auto! max-h-none! min-h-0!",
    mirrored && "flex-row-reverse text-end",
  );
  const labelClassName = "min-w-0 line-clamp-2 break-words";
  if (neighbor.kind === "item") {
    const targetItem = getItemByKey(libraryID, neighbor.itemKey);
    if (!targetItem) {
      return null;
    }
    const title =
      String(targetItem.getField?.("title") || "").trim() ||
      getString("item-curriculum-pane-untitled-item");
    return (
      <button
        type="button"
        onClick={() => selectItemInZotero(targetItem)}
        className={rowClassName}
        title={title}
      >
        <span
          className="icon icon-css icon-item-type shrink-0 mt-0.5 size-[16px]"
          data-item-type={targetItem.itemType || "document"}
          aria-hidden="true"
        />
        <span className={labelClassName}>{title}</span>
      </button>
    );
  }

  const targetCollection =
    getCachedCollectionByKey(libraryID, neighbor.collectionKey) ||
    getCollectionByKey(libraryID, neighbor.collectionKey);
  if (!targetCollection) {
    return null;
  }

  const isSyllabus = collectionHasSyllabusNote(targetCollection.id);
  let anchorSuffix = "";
  if (neighbor.anchor?.kind === "class") {
    const { singularCapitalized } = SyllabusManager.getNomenclatureFormatted(
      targetCollection.id,
    );
    anchorSuffix = getString("menu-class-label", {
      args: {
        nomenclature: singularCapitalized,
        number: neighbor.anchor.classNumber,
      },
    });
  }

  return (
    <button
      type="button"
      onClick={() => selectCollectionInLibrary(targetCollection.id)}
      className={rowClassName}
      title={targetCollection.name}
    >
      <span
        className={
          isSyllabus
            ? "icon icon-css icon-syllabus-collection shrink-0 mt-0.5 size-[16px]"
            : "icon icon-css icon-collection shrink-0 mt-0.5 size-[16px]"
        }
        aria-hidden="true"
      />
      <span className={labelClassName}>{targetCollection.name}</span>
      {anchorSuffix ? (
        <span className="shrink-0 px-1.5 py-0.5 text-xs rounded bg-quinary text-secondary">
          {anchorSuffix}
        </span>
      ) : null}
    </button>
  );
}
