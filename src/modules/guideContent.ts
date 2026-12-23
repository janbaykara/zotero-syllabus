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
  | "curriculum.png";

function guideChromeUrl(filename: GuideImage): string {
  return `chrome://${config.addonRef}/content/images/guide/${filename}`;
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
