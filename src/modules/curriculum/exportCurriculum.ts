/**
 * Local export of the active curriculum map as PDF / HTML.
 *
 * Both formats (and online publishing) come from one snapshot of the rendered map: the live
 * `CurriculumFrame` DOM is cloned at its natural size, editing chrome is
 * dropped, and stylesheets, Zotero theme variables, covers and icons are
 * inlined so the file renders outside Zotero.
 */

import slugify from "slugify";
import { config } from "../../../package.json";
import { getString } from "../../utils/locale";
import { saveToFile } from "../../utils/file";
import { READ_STATUS_ATTR } from "../../utils/readStatusMarker";
import {
  escapeHtml,
  openSyllabusPrintDialog,
  type PdfPaperSize,
} from "../../utils/printSyllabus";

export type CurriculumExportFormat = "pdf" | "html";

/** Elements carrying this attribute are interactive chrome, not map content. */
export const EXPORT_HIDE_ATTR = "data-export-hide";

const EXPORT_PADDING = 24;
const PX_PER_INCH = 96;
const XHTML_NS = "http://www.w3.org/1999/xhtml";
const STYLESHEETS = [
  "content/tailwind.css",
  "content/galleryCover.css",
  "content/zoteroPane.css",
];

export type CurriculumSnapshot = {
  /** Map markup (HTML serialization), wrapped in the page classes its CSS expects. */
  htmlMarkup: string;
  css: string;
  width: number;
  height: number;
};

async function readChromeText(path: string): Promise<string> {
  try {
    const res = await fetch(`chrome://${config.addonRef}/${path}`);
    return res.ok ? await res.text() : "";
  } catch (err) {
    ztoolkit.log("Curriculum export: stylesheet fetch failed", path, err);
    return "";
  }
}

function blobToDataUri(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

function mimeFromPath(path: string): string {
  const ext = path.split(/[?#]/)[0].split(".").pop()?.toLowerCase() || "";
  switch (ext) {
    case "png":
      return "image/png";
    case "jpg":
    case "jpeg":
      return "image/jpeg";
    case "gif":
      return "image/gif";
    case "webp":
      return "image/webp";
    case "svg":
      return "image/svg+xml";
    default:
      return "application/octet-stream";
  }
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

/**
 * Zotero chrome SVG icons paint with `context-fill` / `context-stroke`, which
 * only resolve inside Firefox chrome; substitute the element's own colours.
 */
function resolveSvgContextPaint(svg: string, fill: string, stroke: string) {
  return svg.replace(/context-fill/g, fill).replace(/context-stroke/g, stroke);
}

/** Resolve any image URL the map uses to a self-contained data URI. */
function createImageInliner() {
  const cache = new Map<string, Promise<string | null>>();

  const load = async (
    url: string,
    paint: { fill: string; stroke: string },
  ): Promise<string | null> => {
    try {
      if (url.startsWith("file:")) {
        const file = Services.io.newURI(url).QueryInterface(Ci.nsIFileURL).file;
        const bytes = await IOUtils.read(file.path);
        const mime = mimeFromPath(file.path);
        if (mime === "image/svg+xml") {
          const text = new TextDecoder().decode(bytes);
          const svg = resolveSvgContextPaint(text, paint.fill, paint.stroke);
          return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
        }
        return `data:${mime};base64,${bytesToBase64(bytes)}`;
      }
      const res = await fetch(url);
      if (!res.ok) {
        return null;
      }
      const blob = await res.blob();
      const type = blob.type || mimeFromPath(url);
      if (type.includes("svg")) {
        const svg = resolveSvgContextPaint(
          await blob.text(),
          paint.fill,
          paint.stroke,
        );
        return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
      }
      return await blobToDataUri(
        blob.type ? blob : blob.slice(0, blob.size, type),
      );
    } catch (err) {
      ztoolkit.log("Curriculum export: could not inline image", url, err);
      return null;
    }
  };

  return (url: string, paint: { fill: string; stroke: string }) => {
    if (!url || url.startsWith("data:")) {
      return Promise.resolve(url || null);
    }
    const key = `${url}\0${paint.fill}\0${paint.stroke}`;
    let pending = cache.get(key);
    if (!pending) {
      pending = load(url, paint);
      cache.set(key, pending);
    }
    return pending;
  };
}

const CSS_URL_RE = /url\(\s*(["']?)([^"')]+)\1\s*\)/g;

/** Rewrite every `url(...)` in a computed image value to a data URI. */
async function inlineCssImageValue(
  value: string,
  inline: ReturnType<typeof createImageInliner>,
  paint: { fill: string; stroke: string },
): Promise<string | null> {
  if (!value || value === "none" || !value.includes("url(")) {
    return null;
  }
  const urls = Array.from(value.matchAll(CSS_URL_RE), (m) => m[2]);
  if (!urls.some((url) => !url.startsWith("data:"))) {
    return null;
  }
  const resolved = await Promise.all(urls.map((url) => inline(url, paint)));
  let index = 0;
  return value.replace(CSS_URL_RE, (match) => {
    const data = resolved[index++];
    return data ? `url("${data}")` : match;
  });
}

function isStyleRule(rule: CSSRule): rule is CSSStyleRule {
  return "selectorText" in rule;
}

function hasChildRules(rule: CSSRule): rule is CSSRule & {
  cssRules: CSSRuleList;
} {
  return "cssRules" in rule;
}

/**
 * Light-theme custom properties declared on `:root` by the host's
 * stylesheets (Zotero theme tokens such as `--fill-primary`). Dark-scheme
 * media blocks are skipped so the export is always light.
 */
function collectRootVariables(doc: Document): Map<string, string> {
  const vars = new Map<string, string>();
  const visit = (rules: CSSRuleList) => {
    for (const rule of Array.from(rules)) {
      if (isStyleRule(rule)) {
        const selectors = rule.selectorText.split(",").map((s) => s.trim());
        if (selectors.some((s) => s === ":root" || s === "html")) {
          const style = rule.style;
          for (let i = 0; i < style.length; i++) {
            const prop = style[i];
            if (prop.startsWith("--")) {
              vars.set(prop, style.getPropertyValue(prop).trim());
            }
          }
        }
        continue;
      }
      if (!hasChildRules(rule)) {
        continue;
      }
      const condition = (rule as CSSRule & { conditionText?: string })
        .conditionText;
      if (condition && /prefers-color-scheme\s*:\s*dark/.test(condition)) {
        continue;
      }
      visit(rule.cssRules);
    }
  };
  for (const sheet of Array.from(doc.styleSheets)) {
    try {
      visit(sheet.cssRules);
    } catch {
      // Cross-origin or not-yet-loaded sheet.
    }
  }
  return vars;
}

/** Variables our CSS reads that no `:root` rule declared (resolved live). */
function fillMissingVariables(
  vars: Map<string, string>,
  css: string,
  source: Element,
): void {
  const computed = source.ownerDocument.defaultView?.getComputedStyle(source);
  if (!computed) {
    return;
  }
  const declaredInCss = new Set(
    Array.from(css.matchAll(/(--[\w-]+)\s*:/g), (m) => m[1]),
  );
  for (const match of css.matchAll(/var\(\s*(--[\w-]+)/g)) {
    const name = match[1];
    if (vars.has(name) || declaredInCss.has(name)) {
      continue;
    }
    const value = computed.getPropertyValue(name).trim();
    if (value) {
      vars.set(name, value);
    }
  }
}

/** Force light rendering: Tailwind `dark:` and host dark blocks never match. */
function lightOnlyCss(css: string): string {
  return css.replace(
    /@media\s*\(\s*prefers-color-scheme\s*:\s*dark\s*\)/g,
    "@media not all",
  );
}

async function waitForImages(root: Element, timeoutMs = 8000): Promise<void> {
  const images = Array.from(root.querySelectorAll("img")) as HTMLImageElement[];
  const settle = Promise.all(
    images.map((img) =>
      img.complete
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            img.addEventListener("load", () => resolve(), { once: true });
            img.addEventListener("error", () => resolve(), { once: true });
          }),
    ),
  );
  await Promise.race([
    settle,
    new Promise<void>((resolve) => setTimeout(resolve, timeoutMs)),
  ]);
}

const READ_DONE_CLASSES = ["opacity-40", "line-through", "is-done"];

/** Drop read ticks, progress bars and read/done styling from a clone. */
function stripReadStatus(root: HTMLElement): void {
  root
    .querySelectorAll(
      `[${READ_STATUS_ATTR}="indicator"], input[type="checkbox"]`,
    )
    .forEach((el) => el.remove());
  const done = Array.from(
    root.querySelectorAll(`[${READ_STATUS_ATTR}="done"]`),
  ) as HTMLElement[];
  for (const el of done) {
    el.classList.remove(...READ_DONE_CLASSES);
    el.style.removeProperty("opacity");
    el.removeAttribute(READ_STATUS_ATTR);
  }
}

/**
 * Snapshot the rendered map at its natural size. `frameEl` is the root
 * `CurriculumFrame` container (untransformed by the camera).
 */
export async function snapshotCurriculumMap(
  frameEl: HTMLElement,
  pageEl: HTMLElement,
  size: { width: number; height: number },
  opts?: { stripReadStatus?: boolean },
): Promise<CurriculumSnapshot> {
  await waitForImages(frameEl);
  const doc = frameEl.ownerDocument;
  const win = doc.defaultView!;
  const clone = frameEl.cloneNode(true) as HTMLElement;
  const inline = createImageInliner();

  const sourceEls = [
    frameEl,
    ...(Array.from(frameEl.querySelectorAll("*")) as Element[]),
  ];
  const cloneEls = [
    clone,
    ...(Array.from(clone.querySelectorAll("*")) as Element[]),
  ];
  const pending: Promise<void>[] = [];
  const toRemove: Element[] = [];

  sourceEls.forEach((source, i) => {
    const target = cloneEls[i] as HTMLElement | undefined;
    if (!target) {
      return;
    }
    if (target.hasAttribute(EXPORT_HIDE_ATTR)) {
      toRemove.push(target);
      return;
    }
    if (target.closest(`[${EXPORT_HIDE_ATTR}]`)) {
      return;
    }
    // Map content is static in the export; hover / drag state must not leak.
    target.removeAttribute("title");
    if (
      source.localName === "input" &&
      (source as HTMLInputElement).type === "checkbox"
    ) {
      if ((source as HTMLInputElement).checked) {
        target.setAttribute("checked", "checked");
      } else {
        target.removeAttribute("checked");
      }
      target.setAttribute("disabled", "disabled");
    }

    const computed = win.getComputedStyle(source)!;
    const paint = {
      fill:
        computed.fill && computed.fill !== "none"
          ? computed.fill
          : computed.color,
      stroke:
        computed.stroke && computed.stroke !== "none"
          ? computed.stroke
          : computed.color,
    };

    if (source.localName === "img") {
      const img = source as HTMLImageElement;
      const src = img.currentSrc || img.src;
      pending.push(
        inline(src, paint).then((data) => {
          if (data) {
            target.setAttribute("src", data);
          }
          target.removeAttribute("srcset");
        }),
      );
    }

    for (const prop of [
      "background-image",
      "mask-image",
      "list-style-image",
    ] as const) {
      const value = computed.getPropertyValue(prop);
      pending.push(
        inlineCssImageValue(value, inline, paint).then((data) => {
          if (data) {
            target.style.setProperty(prop, data);
            if (prop === "mask-image") {
              // Icons tinted through a mask need the resolved tint colour.
              target.style.setProperty(
                "background-color",
                computed.getPropertyValue("background-color"),
              );
            }
          }
        }),
      );
    }
  });

  await Promise.all(pending);
  for (const el of toRemove) {
    el.remove();
  }
  clone.querySelectorAll("svg title").forEach((el) => el.remove());
  if (opts?.stripReadStatus) {
    stripReadStatus(clone);
  }

  const cssChunks = await Promise.all(STYLESHEETS.map(readChromeText));
  const sheetCss = lightOnlyCss(cssChunks.filter(Boolean).join("\n\n"));
  const vars = collectRootVariables(doc);
  fillMissingVariables(vars, sheetCss, pageEl);

  const pageStyle = win.getComputedStyle(pageEl)!;
  const rootDecls = Array.from(vars, ([name, value]) => `${name}: ${value};`);
  const baseCss = `
:root {
  color-scheme: only light;
  ${rootDecls.join("\n  ")}
}
html, body {
  margin: 0;
  padding: 0;
  background: var(--material-background, #fff);
}
body,
.syllabus-curriculum-export {
  font-family: ${pageStyle.fontFamily};
  font-size: ${pageStyle.fontSize};
  line-height: ${pageStyle.lineHeight};
  color: #171717;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}
.syllabus-curriculum-export {
  position: relative;
  box-sizing: content-box;
  padding: ${EXPORT_PADDING}px;
  width: ${size.width}px;
  height: ${size.height}px;
  overflow: visible;
}
.syllabus-curriculum-export * {
  transition: none !important;
  animation: none !important;
}
`;

  const wrapper = doc.createElementNS(XHTML_NS, "div") as HTMLElement;
  wrapper.setAttribute(
    "class",
    "syllabus-page syllabus-curriculum-page syllabus-curriculum-export bg-background text-neutral-900",
  );
  wrapper.appendChild(clone);
  // Zotero's window is an XHTML document, whose outerHTML uses XML rules
  // (`<div/>`); an HTML document re-serializes with HTML void-element rules.
  const htmlDoc = doc.implementation.createHTMLDocument("");
  const htmlMarkup = (htmlDoc.importNode(wrapper, true) as HTMLElement)
    .outerHTML;

  return {
    htmlMarkup,
    css: `${baseCss}\n${sheetCss}`,
    width: size.width + EXPORT_PADDING * 2,
    height: size.height + EXPORT_PADDING * 2,
  };
}

export function buildCurriculumHtml(
  title: string,
  snapshot: CurriculumSnapshot,
): string {
  const { width, height } = snapshot;
  return `<!DOCTYPE html>
<html style="color-scheme:only light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=${width}">
  <title>${escapeHtml(title)}</title>
  <style type="text/css">
@page { size: ${width}px ${height}px; margin: 0; }
${snapshot.css}
  </style>
</head>
<body>
${snapshot.htmlMarkup}
</body>
</html>
`;
}

const SVG_RASTER_SCALE = 4;
const SVG_DATA_URI_RES = [
  /url\(&quot;(data:image\/svg\+xml[^&]*?)&quot;\)/g,
  /src="(data:image\/svg\+xml[^"]*)"/g,
  /url\(\s*"(data:image\/svg\+xml[^"]*)"\s*\)/g,
  /url\(\s*'(data:image\/svg\+xml[^']*)'\s*\)/g,
];

async function rasterizeSvgDataUri(uri: string): Promise<string | null> {
  const win = Zotero.getMainWindow() as unknown as Window & typeof globalThis;
  const img = new win.Image();
  const loaded = await new Promise<boolean>((resolve) => {
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = uri;
  });
  if (!loaded) {
    return null;
  }
  const width = Math.max(1, img.naturalWidth || 16) * SVG_RASTER_SCALE;
  const height = Math.max(1, img.naturalHeight || 16) * SVG_RASTER_SCALE;
  const canvas = win.document.createElementNS(
    XHTML_NS,
    "canvas",
  ) as HTMLCanvasElement;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return null;
  }
  ctx.drawImage(img, 0, 0, width, height);
  return canvas.toDataURL("image/png");
}

/**
 * Gecko's PDF printer drops the whole page when it meets SVG image data, so
 * the PDF copy swaps every SVG data URI for a high-resolution PNG.
 */
async function rasterizeSvgImages(
  snapshot: CurriculumSnapshot,
): Promise<CurriculumSnapshot> {
  const uris = new Set<string>();
  for (const text of [snapshot.htmlMarkup, snapshot.css]) {
    for (const re of SVG_DATA_URI_RES) {
      for (const match of text.matchAll(re)) {
        uris.add(match[1]);
      }
    }
  }
  const replacements = new Map<string, string>();
  await Promise.all(
    Array.from(uris, async (uri) => {
      const png = await rasterizeSvgDataUri(uri).catch(() => null);
      replacements.set(uri, png || "data:,");
    }),
  );
  const swap = (text: string) =>
    SVG_DATA_URI_RES.reduce(
      (out, re) =>
        out.replace(re, (match, uri: string) =>
          match.replace(uri, replacements.get(uri) || "data:,"),
        ),
      text,
    );
  return {
    ...snapshot,
    htmlMarkup: swap(snapshot.htmlMarkup),
    css: swap(snapshot.css),
  };
}

/**
 * HTML for Gecko's PDF printer, which always lays pages out portrait. A wide
 * map is drawn rotated a quarter-turn on a portrait page, and
 * `page-orientation: rotate-left` turns that page back to landscape in the PDF.
 */
function buildCurriculumPrintHtml(
  title: string,
  snapshot: CurriculumSnapshot,
): { html: string; paperSize: PdfPaperSize } {
  const { width, height } = snapshot;
  const landscape = width > height;
  const pageWidth = landscape ? height : width;
  const pageHeight = landscape ? width : height;
  const rotateCss = landscape
    ? `
@page { page-orientation: rotate-left; }
.syllabus-curriculum-print-sheet {
  position: relative;
  width: ${pageWidth}px;
  height: ${pageHeight}px;
  overflow: hidden;
}
.syllabus-curriculum-print-sheet > .syllabus-curriculum-export {
  position: absolute;
  left: 0;
  top: 0;
  transform-origin: 0 0;
  transform: translate(${pageWidth}px, 0) rotate(90deg);
}`
    : "";
  const html = `<!DOCTYPE html>
<html style="color-scheme:only light">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(title)}</title>
  <style type="text/css">
@page { size: ${pageWidth}px ${pageHeight}px; margin: 0; }
${snapshot.css}
/* The PDF backend paints this translucent gradient as solid black. */
.syllabus-gallery-book-spine { display: none !important; }
${rotateCss}
  </style>
</head>
<body>
${landscape ? `<div class="syllabus-curriculum-print-sheet">${snapshot.htmlMarkup}</div>` : snapshot.htmlMarkup}
</body>
</html>
`;
  return {
    html,
    paperSize: {
      widthIn: pageWidth / PX_PER_INCH,
      heightIn: pageHeight / PX_PER_INCH,
    },
  };
}

export async function exportCurriculum(opts: {
  format: CurriculumExportFormat;
  title: string;
  /** Produces the snapshot once the map has re-rendered for export. */
  takeSnapshot: () => Promise<CurriculumSnapshot>;
}): Promise<void> {
  const progress = new ztoolkit.ProgressWindow(getString("app-name"), {
    closeOnClick: false,
    closeTime: -1,
  })
    .createLine({
      text: getString("progress-print-preparing"),
      type: "default",
    })
    .show();

  try {
    const exportTitle =
      opts.title.trim() || getString("curriculum-default-name");
    const snapshot = await opts.takeSnapshot();
    const slug =
      slugify(exportTitle, { lower: true, strict: true }) || "curriculum";
    const filename = `curriculum-${slug}.${opts.format}`;

    if (opts.format === "pdf") {
      const { html, paperSize } = buildCurriculumPrintHtml(
        exportTitle,
        await rasterizeSvgImages(snapshot),
      );
      await openSyllabusPrintDialog(
        html,
        filename,
        () => progress.close(),
        paperSize,
      );
      return;
    }

    progress.close();
    await saveToFile(
      filename,
      buildCurriculumHtml(exportTitle, snapshot),
      getString("curriculum-dialog-save-html"),
      true,
      [[getString("file-filter-html"), "*.html"]],
    );
  } catch (err) {
    ztoolkit.log("Error exporting curriculum:", err);
    progress.close();
    new ztoolkit.ProgressWindow(getString("app-name"), {
      closeOnClick: true,
      closeTime: 5000,
    })
      .createLine({
        text: getString("progress-print-failed"),
        type: "fail",
      })
      .show();
  }
}
