/**
 * Publish a curriculum map online through the same publish API as syllabi.
 * Only a self-contained `index.html` snapshot is uploaded (covers and icons
 * inlined) — no attachment files, citations or viewer bundle.
 */

import * as z from "zod";
import { config } from "../../../package.json";
import { getCachedPref, zoteroCache } from "@janbaykara/zotero-cache";
import { getString } from "../../utils/locale";
import {
  deletePublishSyllabus,
  getPublishApiBaseUrl,
  getPublishSession,
  isPublishApiConfigured,
  putPublishObject,
} from "../../utils/publishAuth";
import type { PublishTarget } from "../../utils/publishTarget";
import {
  formatPublishError,
  logPublishError,
} from "../../utils/formatPublishError";
import {
  ensurePublishSignedIn,
  type CollectionPublishUiStatus,
} from "../../utils/runCollectionPublish";
import { isDevelopmentEnv } from "../../utils/env";
import { alertPrompt, confirmPrompt } from "../../utils/window";
import {
  buildCurriculumPublishedHtml,
  type CurriculumPublishedSnapshots,
} from "./exportCurriculum";

const PublishUrlMapSchema = z.record(z.string(), z.string());

export function publishedCurriculumUrlsPrefKey(): string {
  return `${config.prefsPrefix}.publishCurriculumUrls`;
}

const prefKey = publishedCurriculumUrlsPrefKey;

function urlMapKey(libraryID: number, noteKey: string): string {
  return `${libraryID}/${noteKey}`;
}

function writeUrlMap(mutate: (map: Record<string, string>) => void): void {
  const key = prefKey();
  const map = { ...(getCachedPref(key, PublishUrlMapSchema) || {}) };
  mutate(map);
  Zotero.Prefs.set(key, JSON.stringify(map), true);
  zoteroCache.invalidatePref(key);
}

/** Last successful public URL for a curriculum map, if any. */
export function getPublishedCurriculumUrl(
  libraryID: number,
  noteKey: string,
): string | null {
  const map = getCachedPref(prefKey(), PublishUrlMapSchema) || {};
  const url = map[urlMapKey(libraryID, noteKey)];
  return typeof url === "string" && /^https?:\/\//i.test(url) ? url : null;
}

function curriculumTarget(libraryID: number, noteKey: string): PublishTarget {
  // The curriculum note key namespaces the upload like a collection key.
  return {
    kind: "syllabus",
    libraryId: String(libraryID),
    collectionKey: noteKey,
  };
}

export async function runCurriculumPublish(opts: {
  libraryID: number;
  noteKey: string;
  title: string;
  /** Sync: re-upload without the first-publish confirmation. */
  sync?: boolean;
  takeSnapshots: () => Promise<CurriculumPublishedSnapshots>;
  setStatus: (s: CollectionPublishUiStatus) => void;
  onPublishedUrl?: (url: string) => void;
}): Promise<boolean> {
  if (!isPublishApiConfigured()) {
    const message = getString("progress-publish-unconfigured");
    opts.setStatus({ kind: "error", message });
    new ztoolkit.ProgressWindow(getString("app-name"), {
      closeOnClick: true,
      closeTime: 5000,
    })
      .createLine({ text: message, type: "fail" })
      .show();
    return false;
  }

  if (
    !opts.sync &&
    !confirmPrompt(
      getString("curriculum-publish-confirm-title"),
      getString("curriculum-publish-confirm-text"),
    )
  ) {
    return false;
  }

  if (!(await ensurePublishSignedIn(opts.setStatus))) {
    return false;
  }
  const session = getPublishSession();
  if (!session) {
    return false;
  }

  opts.setStatus({ kind: "preparing" });
  const progress = new ztoolkit.ProgressWindow(getString("app-name"), {
    closeOnClick: false,
    closeTime: -1,
  })
    .createLine({
      text: getString("progress-publish-preparing"),
      type: "default",
    })
    .show();

  try {
    const title = opts.title.trim() || getString("curriculum-default-name");
    const snapshots = await opts.takeSnapshots();
    const html = buildCurriculumPublishedHtml(title, snapshots);

    opts.setStatus({ kind: "uploading", current: 1, total: 1 });
    progress.changeLine({
      text: getString("progress-publish-uploading", {
        args: { current: 1, total: 1 },
      }),
      type: "default",
    });

    const result = await putPublishObject({
      token: session.token,
      target: curriculumTarget(opts.libraryID, opts.noteKey),
      relPath: "index.html",
      bytes: new TextEncoder().encode(html),
      syllabusMeta: {
        title,
        shareKind: "curriculum",
        ...(isDevelopmentEnv() ? { dev: "y" } : {}),
      },
    });
    let publicUrl =
      result.publicUrl ||
      `${getPublishApiBaseUrl()}/u/${session.userId}/${opts.libraryID}/${opts.noteKey}/`;
    if (!publicUrl.endsWith("/")) {
      publicUrl = `${publicUrl}/`;
    }

    writeUrlMap((map) => {
      map[urlMapKey(opts.libraryID, opts.noteKey)] = publicUrl;
    });
    opts.onPublishedUrl?.(publicUrl);
    opts.setStatus({ kind: "done", url: publicUrl });

    try {
      await new ztoolkit.Clipboard().addText(publicUrl, "text/unicode").copy();
    } catch {
      // ignore
    }
    try {
      Zotero.launchURL(publicUrl);
    } catch {
      // ignore
    }

    progress.changeLine({
      text: getString("progress-publish-done"),
      type: "success",
    });
    progress.startCloseTimer(3000);
    return true;
  } catch (err) {
    logPublishError("Curriculum publish failed", err);
    const message = formatPublishError(err, {
      fallback: "progress-publish-failed",
    });
    opts.setStatus({ kind: "error", message });
    progress.changeLine({ text: message, type: "fail" });
    progress.startCloseTimer(8000);
    alertPrompt(getString("publish-error-title"), message);
    return false;
  }
}

export async function runCurriculumUnpublish(opts: {
  libraryID: number;
  noteKey: string;
  setStatus: (s: CollectionPublishUiStatus) => void;
  onCleared?: () => void;
}): Promise<boolean> {
  if (
    !confirmPrompt(
      getString("curriculum-unpublish-title"),
      getString("curriculum-unpublish-confirm"),
    )
  ) {
    return false;
  }

  if (!(await ensurePublishSignedIn(opts.setStatus))) {
    return false;
  }
  const session = getPublishSession();
  if (!session) {
    return false;
  }

  opts.setStatus({ kind: "unpublishing" });
  try {
    await deletePublishSyllabus({
      token: session.token,
      libraryId: String(opts.libraryID),
      collectionKey: opts.noteKey,
    });
    writeUrlMap((map) => {
      delete map[urlMapKey(opts.libraryID, opts.noteKey)];
    });
    opts.onCleared?.();
    opts.setStatus({ kind: "idle" });
    new ztoolkit.ProgressWindow(getString("app-name"), {
      closeOnClick: true,
      closeTime: 3000,
    })
      .createLine({
        text: getString("publish-status-unpublished"),
        type: "success",
      })
      .show();
    return true;
  } catch (err) {
    logPublishError("Curriculum unpublish failed", err);
    const message = formatPublishError(err, {
      fallback: "curriculum-unpublish-failed",
    });
    opts.setStatus({ kind: "error", message });
    alertPrompt(getString("publish-error-unpublish-title"), message);
    return false;
  }
}
