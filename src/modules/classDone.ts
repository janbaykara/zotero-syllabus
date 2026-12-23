import {
  assignmentClassNumber,
  getClassNumberById,
  type CollectionSyllabusDocument,
} from "../utils/schemas";
import {
  clearClassReadingDone,
  isAssignmentReadingDone,
  isClassReadingDone,
  setClassReadingDone,
} from "./personalReadingOrder";

export type ClassReadingRow = {
  itemKey: string;
  assignmentId: string;
  /** Every assignment id the item has in this syllabus. */
  siblingAssignmentIds: string[];
};

function resolveCollection(
  collection: Zotero.Collection | number,
): Zotero.Collection | null {
  if (typeof collection !== "number") {
    return collection;
  }
  return (Zotero.Collections.get(collection) as Zotero.Collection) || null;
}

function itemExists(libraryID: number, itemKey: string): boolean {
  try {
    const item = Zotero.Items.getByLibraryAndKey(libraryID, itemKey);
    return Boolean(item && !item.deleted);
  } catch {
    return false;
  }
}

/** Assignment rows in a class whose items still exist in the library. */
export function getClassReadingRows(
  collection: Zotero.Collection | number,
  classId: string,
  document: CollectionSyllabusDocument,
): ClassReadingRow[] {
  const resolved = resolveCollection(collection);
  if (!resolved || !classId) {
    return [];
  }
  const classNumber = getClassNumberById(
    document.classes,
    classId,
    document.classOrder,
  );
  const rows: ClassReadingRow[] = [];
  for (const [itemKey, assignments] of Object.entries(document.items || {})) {
    const list = assignments || [];
    const inClass = list.filter(
      (assignment) =>
        assignment.id &&
        (assignment.classId === classId ||
          (classNumber != null &&
            assignmentClassNumber(
              assignment,
              document.classes,
              document.classOrder,
            ) === classNumber)),
    );
    if (!inClass.length || !itemExists(resolved.libraryID, itemKey)) {
      continue;
    }
    const siblingAssignmentIds = list
      .map((assignment) => assignment.id)
      .filter((id): id is string => Boolean(id));
    for (const assignment of inClass) {
      rows.push({
        itemKey,
        assignmentId: assignment.id!,
        siblingAssignmentIds,
      });
    }
  }
  return rows;
}

/** True when the class has readings and every one is ticked done. */
export function areClassReadingsDone(
  collection: Zotero.Collection | number,
  classId: string,
  document: CollectionSyllabusDocument,
): boolean {
  const rows = getClassReadingRows(collection, classId, document);
  return (
    rows.length > 0 &&
    rows.every((row) =>
      isAssignmentReadingDone(collection, row.itemKey, row.assignmentId),
    )
  );
}

/**
 * Class reads as done when ticked explicitly (PRO `classDone` or legacy
 * syllabus `status`) or when every reading in it is ticked.
 */
export function isClassDone(
  collection: Zotero.Collection | number,
  classId: string | undefined | null,
  document: CollectionSyllabusDocument,
): boolean {
  if (!classId) {
    return false;
  }
  if (isClassReadingDone(collection, classId)) {
    return true;
  }
  if (document.classes?.[classId]?.status === "done") {
    return true;
  }
  return areClassReadingsDone(collection, classId, document);
}

/**
 * Tick / untick a class. Unticking a class whose readings are all done also
 * unticks those readings — otherwise it would still read as done.
 */
export async function setClassDone(
  collection: Zotero.Collection | number,
  classId: string,
  done: boolean,
  document: CollectionSyllabusDocument,
): Promise<void> {
  if (done) {
    await setClassReadingDone(collection, classId, true);
    return;
  }
  if (areClassReadingsDone(collection, classId, document)) {
    await clearClassReadingDone(
      collection,
      classId,
      getClassReadingRows(collection, classId, document),
    );
    return;
  }
  await setClassReadingDone(collection, classId, false);
}
