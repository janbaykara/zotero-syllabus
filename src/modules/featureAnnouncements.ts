import { zoteroCache } from "@janbaykara/zotero-cache";
import type { FluentMessageId } from "../../typings/i10n";
import { getString } from "../utils/locale";
import { getPrefKey, getPrefValue, setPref } from "../utils/prefs";
import { isTestEnv } from "../utils/env";
import {
  guideStepDescription,
  guideTextDescription,
  showGuide,
  type GuideImage,
} from "./guideContent";
import {
  isOptionalFeatureEnabled,
  isOptionalFeaturesPromptDone,
  setOptionalFeatureEnabled,
  type OptionalFeatureId,
} from "./optionalFeatures";

/**
 * One-time "new feature" popups for existing users (either opt-in features
 * that ship turned off, or informational announcements when `feature` is
 * omitted). Add an entry here when releasing one; each `id` is shown at most
 * once and must never be reused or renamed (it is persisted in
 * `seenFeatureAnnouncements`).
 */
type FeatureAnnouncement = {
  id: string;
  feature?: OptionalFeatureId;
  titleId: FluentMessageId;
  descId: FluentMessageId;
  image?: GuideImage;
};

const FEATURE_ANNOUNCEMENTS: FeatureAnnouncement[] = [
  {
    id: "curriculum",
    feature: "curriculum",
    titleId: "feature-announcement-curriculum-title",
    descId: "feature-announcement-curriculum-desc",
    image: "curriculum.png",
  },
  {
    id: "kanban-board",
    titleId: "feature-announcement-kanban-board-title",
    descId: "feature-announcement-kanban-board-desc",
    image: "board.png",
  },
];

let announcementsInProgress = false;

function getSeenIds(): Set<string> {
  const raw = String(getPrefValue("seenFeatureAnnouncements") || "");
  return new Set(raw.split(",").filter(Boolean));
}

function markSeen(ids: string[]): void {
  const seen = getSeenIds();
  for (const id of ids) {
    seen.add(id);
  }
  setPref("seenFeatureAnnouncements", [...seen].join(","));
  zoteroCache.invalidatePref(getPrefKey("seenFeatureAnnouncements"));
}

/** For new installs: the first-run showcase already presents every feature. */
export function markAllFeatureAnnouncementsSeen(): void {
  markSeen(FEATURE_ANNOUNCEMENTS.map((a) => a.id));
}

function anotherGuideIsOpen(win: Window): boolean {
  return !!win.document.querySelector(".guide-panel, #guide-panel-mask");
}

async function showAnnouncement(
  win: _ZoteroTypes.MainWindow,
  announcement: FeatureAnnouncement,
): Promise<void> {
  let enable = false;
  const guide = new ztoolkit.Guide();
  const isOptIn = Boolean(announcement.feature);
  guide.addStep({
    title: getString(announcement.titleId),
    description: announcement.image
      ? guideStepDescription(announcement.descId, announcement.image, 340)
      : guideTextDescription(announcement.descId, 300),
    position: "center",
    showButtons: isOptIn ? ["next", "close"] : ["close"],
    ...(isOptIn
      ? {
          nextBtnText: getString("feature-announcement-enable"),
          closeBtnText: getString("feature-announcement-dismiss"),
          onNextClick: () => {
            enable = true;
          },
        }
      : {
          closeBtnText: getString("feature-announcement-got-it"),
        }),
  });
  await showGuide(guide, win.document);
  markSeen([announcement.id]);
  if (enable && announcement.feature) {
    setOptionalFeatureEnabled(announcement.feature, true);
  }
}

/**
 * Show any unseen announcements, one at a time. Skipped until the first-run
 * showcase is done so new users are not asked twice.
 */
export async function maybeShowFeatureAnnouncements(
  win: _ZoteroTypes.MainWindow,
): Promise<void> {
  if (
    announcementsInProgress ||
    isTestEnv() ||
    !isOptionalFeaturesPromptDone()
  ) {
    return;
  }
  announcementsInProgress = true;
  try {
    for (const announcement of FEATURE_ANNOUNCEMENTS) {
      if (getSeenIds().has(announcement.id)) {
        continue;
      }
      if (
        announcement.feature &&
        isOptionalFeatureEnabled(announcement.feature)
      ) {
        markSeen([announcement.id]);
        continue;
      }
      if (anotherGuideIsOpen(win)) {
        return;
      }
      await showAnnouncement(win, announcement);
    }
  } catch (error) {
    Zotero.logError(error as Error);
  } finally {
    announcementsInProgress = false;
  }
}
