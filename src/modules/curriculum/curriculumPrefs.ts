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
