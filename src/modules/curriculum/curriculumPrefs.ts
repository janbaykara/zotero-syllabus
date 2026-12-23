import { zoteroCache } from "@janbaykara/zotero-cache";
import { getPref, getPrefKey, setPref } from "../../utils/prefs";
import { createCoercedPrefHooks } from "../react-zotero-sync/coercedPref";
import type { CurriculumDisplayMode } from "./layout";

function coerceCurriculumDisplayMode(value: unknown): CurriculumDisplayMode {
  return value === "compact" || value === "card" ? value : "cover";
}

export function getCurriculumDisplayMode(): CurriculumDisplayMode {
  return coerceCurriculumDisplayMode(getPref("curriculumDisplayMode"));
}

export function setCurriculumDisplayMode(mode: CurriculumDisplayMode): void {
  setPref("curriculumDisplayMode", mode);
  zoteroCache.invalidatePref(getPrefKey("curriculumDisplayMode"));
}

export const useCurriculumDisplayMode = createCoercedPrefHooks(
  "curriculumDisplayMode",
  getCurriculumDisplayMode,
  setCurriculumDisplayMode,
);

function readSelectedCurriculumMap(): Record<string, string> {
  const raw = getPref("curriculumSelectedNoteKey");
  if (typeof raw !== "string" || !raw.trim()) {
    return {};
  }
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      const result: Record<string, string> = {};
      for (const [key, value] of Object.entries(parsed)) {
        if (typeof value === "string" && value) {
          result[key] = value;
        }
      }
      return result;
    }
  } catch {
    // Ignore malformed preference values.
  }
  return {};
}

export function getLastSelectedCurriculumKey(libraryID: number): string | null {
  const map = readSelectedCurriculumMap();
  return map[String(libraryID)] ?? null;
}

export function setLastSelectedCurriculumKey(
  libraryID: number,
  noteKey: string | null,
): void {
  const map = readSelectedCurriculumMap();
  const libKey = String(libraryID);
  if (noteKey) {
    if (map[libKey] === noteKey) {
      return;
    }
    map[libKey] = noteKey;
  } else {
    if (!(libKey in map)) {
      return;
    }
    delete map[libKey];
  }
  const serialized = Object.keys(map).length > 0 ? JSON.stringify(map) : "";
  setPref("curriculumSelectedNoteKey", serialized);
  zoteroCache.invalidatePref(getPrefKey("curriculumSelectedNoteKey"));
}
