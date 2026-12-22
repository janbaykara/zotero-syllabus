import { useAtomValue } from "jotai";
import {
  atomFamilyFromExternal,
  atomFromExternal,
} from "@janbaykara/zotero-jotai-state";
import {
  getCurriculumGeneration,
  getCurriculumRecord,
  listCurricula,
  subscribeCurriculumChanges,
  type CurriculumRecord,
} from "../curriculum/curriculumNote";

const curriculumGenerationAtom = atomFromExternal({
  getSnapshot: () => getCurriculumGeneration(),
  subscribe: subscribeCurriculumChanges,
  initial: 0,
});

const curriculaForLibraryAtom = atomFamilyFromExternal((libraryID: number) => ({
  getSnapshot: () => listCurricula(libraryID),
  subscribe: subscribeCurriculumChanges,
}));

const curriculumRecordAtom = atomFamilyFromExternal((key: string) => ({
  getSnapshot: () => {
    const sep = key.indexOf(":");
    if (sep <= 0) {
      return null;
    }
    const libraryID = Number(key.slice(0, sep));
    const noteKey = key.slice(sep + 1);
    return noteKey ? getCurriculumRecord(libraryID, noteKey) : null;
  },
  subscribe: subscribeCurriculumChanges,
}));

export function useCurriculumGeneration(): number {
  return useAtomValue(curriculumGenerationAtom) ?? 0;
}

export function useCurriculaForLibrary(libraryID: number): CurriculumRecord[] {
  return useAtomValue(curriculaForLibraryAtom(libraryID)) ?? [];
}

export function useCurriculumRecord(
  libraryID: number,
  noteKey: string | null | undefined,
): CurriculumRecord | null {
  const key = noteKey ? `${libraryID}:${noteKey}` : "";
  const record = useAtomValue(curriculumRecordAtom(key));
  return key ? record : null;
}
