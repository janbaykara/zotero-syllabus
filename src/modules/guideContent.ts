import { config } from "../../package.json";
import { getString } from "../utils/locale";
import type { FluentMessageId } from "../../typings/i10n";

/** Packaged under addon/content/images/guide/ for chrome:// access in the tour. */
export type GuideImage =
  | "classes.png"
  | "module.png"
  | "drag-drop.gif"
  | "editing.png"
  | "reading.png"
  | "gallery.png"
  | "home.png"
  | "home-annotations.png"
  | "curriculum.png"
  | "board.png";

type GuideHelper = InstanceType<typeof ztoolkit.Guide>;

/**
 * `GuideHelper.show` requires `doc.ownerGlobal`, which Zotero 11 no longer
 * exposes on documents; fall back to `defaultView`.
 */
export async function showGuide(
  guide: GuideHelper,
  doc: Document,
): Promise<void> {
  if (!(doc as { ownerGlobal?: Window }).ownerGlobal && doc.defaultView) {
    Object.defineProperty(doc, "ownerGlobal", {
      value: doc.defaultView,
      configurable: true,
    });
  }
  await guide.show(doc);
}

function guideChromeUrl(filename: GuideImage): string {
  return `chrome://${config.addonRef}/content/images/guide/${filename}`;
}

/**
 * Text-only guide description constrained to `width` px (plain strings are
 * not wrapped, so they stretch to the full panel width).
 */
export function guideTextDescription(
  messageId: FluentMessageId,
  width: number,
): string {
  return `<html:span style="width: ${width}px; max-width: 100%; display: block; text-align: left;">${getString(messageId)}</html:span>`;
}

/** GuideHelper descriptions are HTML (XUL html: namespace), same pattern as Better Notes. */
export function guideStepDescription(
  messageId: FluentMessageId,
  image?: GuideImage,
  width = 320,
): string {
  const text = getString(messageId);
  if (!image) {
    return text;
  }
  return `<html:img src="${guideChromeUrl(image)}" style="width: ${width}px; max-width: 100%; height: auto; display: block; margin: 0 auto 12px; border-radius: 4px;"></html:img>
<html:span style="width: ${width}px; max-width: 100%; display: block; text-align: left;">
  ${text}
</html:span>`;
}
