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
import type { CurriculumDisplayMode, CurriculumLayout } from "./layout";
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

export type PublishedLayoutNode = {
  id: string;
  width: number;
  height: number;
  row?: number;
  childFrame?: PublishedLayoutFrame;
};

export type PublishedLayoutEdge = {
  id: string;
  from: string;
  to: string;
};

export type PublishedLayoutFrame = {
  key: string;
  entryNodeId: string | null;
  columns: PublishedLayoutNode[][];
  edges: PublishedLayoutEdge[];
};

export type PublishedExpandVariant = {
  collapsedWidth: number;
  collapsedHeight: number;
  expandedWidth: number;
  expandedHeight: number;
  expandedHtml: string;
};

export type CurriculumPublishedModeSnapshot = {
  htmlMarkup: string;
  width: number;
  height: number;
  layout?: PublishedLayoutFrame;
  expandVariants?: Record<string, PublishedExpandVariant>;
};

export type CurriculumPublishedSnapshots = {
  css: string;
  initialMode: CurriculumDisplayMode;
  initialExpandedIds?: string[];
  modes: Record<CurriculumDisplayMode, CurriculumPublishedModeSnapshot>;
};

export function serializePublishedLayout(
  layout: CurriculumLayout,
): PublishedLayoutFrame {
  const columns: PublishedLayoutNode[][] = [];
  for (let r = 0; r <= layout.maxRank; r++) {
    const bucket = layout.ranks.get(r) ?? [];
    if (bucket.length === 0) {
      continue;
    }
    columns.push(
      bucket.map((ln) => ({
        id: ln.id,
        width: ln.width,
        height: ln.height,
        ...(typeof ln.node.row === "number" ? { row: ln.node.row } : null),
        ...(ln.childLayout
          ? { childFrame: serializePublishedLayout(ln.childLayout) }
          : null),
      })),
    );
  }
  return {
    key: layout.curriculumKey,
    entryNodeId: layout.entryNodeId,
    columns,
    edges: layout.edges.map((e) => ({
      id: e.id,
      from: e.from,
      to: e.to,
    })),
  };
}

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

async function cloneAndInlineSubtree(
  el: HTMLElement,
  opts?: { stripReadStatus?: boolean },
): Promise<HTMLElement> {
  await waitForImages(el);
  const doc = el.ownerDocument;
  const win = doc.defaultView!;
  const clone = el.cloneNode(true) as HTMLElement;
  const inline = createImageInliner();

  const sourceEls = [
    el,
    ...(Array.from(el.querySelectorAll("*")) as Element[]),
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
  for (const elToRemove of toRemove) {
    elToRemove.remove();
  }
  clone
    .querySelectorAll("svg title")
    .forEach((elToRemove) => elToRemove.remove());
  if (opts?.stripReadStatus) {
    stripReadStatus(clone);
  }
  return clone;
}

/**
 * Snapshot a single rendered node's inner HTML (with inlined images/icons),
 * used to capture expanded node variants for the interactive published page.
 */
export async function snapshotCurriculumNode(
  nodeEl: HTMLElement,
  opts?: { stripReadStatus?: boolean },
): Promise<string> {
  const clone = await cloneAndInlineSubtree(nodeEl, opts);
  const htmlDoc = nodeEl.ownerDocument.implementation.createHTMLDocument("");
  return (htmlDoc.importNode(clone, true) as HTMLElement).innerHTML;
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
  const doc = frameEl.ownerDocument;
  const win = doc.defaultView!;
  const clone = await cloneAndInlineSubtree(frameEl, opts);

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
  wrapper.style.width = `${size.width}px`;
  wrapper.style.height = `${size.height}px`;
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

/**
 * Interactive published curriculum page: header with title, Compact / Card /
 * Cover switcher and zoom / Fit controls, over a pan-and-zoom canvas.
 */
export function buildCurriculumPublishedHtml(
  title: string,
  published: CurriculumPublishedSnapshots,
): string {
  const modes: ReadonlyArray<{ mode: CurriculumDisplayMode; label: string }> = [
    { mode: "compact", label: getString("curriculum-view-compact") },
    { mode: "card", label: getString("curriculum-view-card") },
    { mode: "cover", label: getString("curriculum-view-cover") },
  ];
  const modeButtons = modes
    .map(({ mode, label }) => {
      const active = mode === published.initialMode;
      return `<button type="button" role="radio" aria-checked="${active ? "true" : "false"}" data-mode="${mode}" class="pub-mode-btn${active ? " is-active" : ""}">${escapeHtml(label)}</button>`;
    })
    .join("");

  const panels = modes
    .map(({ mode }) => {
      const snap = published.modes[mode];
      const active = mode === published.initialMode;
      return `<div class="pub-panel" data-panel-mode="${mode}" data-width="${snap.width}" data-height="${snap.height}" style="display:${active ? "block" : "none"}">${snap.htmlMarkup}</div>`;
    })
    .join("\n");

  const expandData = {
    initialExpanded: published.initialExpandedIds ?? [],
    modes: Object.fromEntries(
      modes
        .map(({ mode }) => {
          const snap = published.modes[mode];
          if (!snap.layout || !snap.expandVariants) {
            return null;
          }
          return [mode, { layout: snap.layout, variants: snap.expandVariants }];
        })
        .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry)),
    ),
  };
  const expandDataJson = JSON.stringify(expandData).replace(/<\//g, "<\\/");

  const zoomOutLabel = escapeHtml(getString("curriculum-zoom-out"));
  const zoomInLabel = escapeHtml(getString("curriculum-zoom-in"));
  const fitLabel = escapeHtml(getString("curriculum-fit-view"));
  const displayModeLabel = escapeHtml(getString("curriculum-display-mode"));

  return `<!DOCTYPE html>
<html style="color-scheme:only light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <style type="text/css">
${published.css}
html, body {
  width: 100%;
  height: 100%;
  overflow: hidden;
}
.pub-shell {
  display: flex;
  flex-direction: column;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background: var(--material-background, #fff);
  color: #171717;
}
.pub-header {
  flex: 0 0 auto;
  height: 48px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  border-bottom: 1px solid #e5e5e5;
  background: rgba(250, 250, 250, 0.9);
  box-sizing: border-box;
}
.pub-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: #171717;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.pub-controls {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 10px;
}
.pub-segmented {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 2px;
  border-radius: 6px;
  background: rgba(229, 229, 229, 0.7);
  border: 1px solid rgba(212, 212, 212, 0.7);
  box-sizing: border-box;
}
.pub-mode-btn {
  appearance: none;
  height: 22px;
  padding: 0 10px;
  border-radius: 4px;
  border: 0;
  margin: 0;
  font-size: 12px;
  font-family: inherit;
  cursor: pointer;
  background: transparent;
  color: #525252;
}
.pub-mode-btn:hover {
  color: #171717;
}
.pub-mode-btn.is-active {
  background: #fff;
  color: #171717;
  font-weight: 500;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
}
.pub-zoom-group {
  display: inline-flex;
  align-items: center;
  height: 28px;
  border-radius: 6px;
  border: 1px solid rgba(212, 212, 212, 0.9);
  background: rgba(255, 255, 255, 0.8);
  overflow: hidden;
  box-sizing: border-box;
}
.pub-zoom-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  min-width: 28px;
  padding: 0 6px;
  margin: 0;
  border: 0;
  border-right: 1px solid #e5e5e5;
  background: transparent;
  color: #525252;
  font-size: 12px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
}
.pub-zoom-btn:last-child {
  border-right: 0;
  padding: 0 10px;
  color: #404040;
}
.pub-zoom-btn:hover {
  background: rgba(229, 229, 229, 0.6);
  color: #171717;
}
.pub-viewport {
  flex: 1 1 auto;
  min-height: 0;
  position: relative;
  overflow: hidden;
  cursor: grab;
  touch-action: none;
  user-select: none;
}
.pub-viewport.is-panning {
  cursor: grabbing;
}
.pub-camera {
  position: absolute;
  left: 0;
  top: 0;
  transform-origin: 0 0;
  will-change: transform;
}
.pub-viewport .cursor-pointer {
  cursor: inherit !important;
}
.pub-viewport [data-curriculum-expand-toggle] {
  cursor: pointer !important;
}
  </style>
</head>
<body>
  <div class="pub-shell">
    <header class="pub-header">
      <h1 class="pub-title">${escapeHtml(title)}</h1>
      <div class="pub-controls">
        <div class="pub-segmented" role="radiogroup" aria-label="${displayModeLabel}">${modeButtons}</div>
        <div class="pub-zoom-group">
          <button type="button" class="pub-zoom-btn" data-zoom="out" title="${zoomOutLabel}" aria-label="${zoomOutLabel}">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
          </button>
          <button type="button" class="pub-zoom-btn" data-zoom="in" title="${zoomInLabel}" aria-label="${zoomInLabel}">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
          </button>
          <button type="button" class="pub-zoom-btn" data-zoom="fit">${fitLabel}</button>
        </div>
      </div>
    </header>
    <div class="pub-viewport" id="pub-viewport">
      <div class="pub-camera" id="pub-camera">
${panels}
      </div>
    </div>
  </div>
  <script type="application/json" id="pub-expand-data">${expandDataJson}</script>
  <script>
(function () {
  var MIN_SCALE = 0.15;
  var MAX_SCALE = 2.5;
  var CANVAS_PADDING = 32;
  var RANK_GAP_X = 72;
  var NODE_GAP_Y = 28;
  var FRAME_HEADER_H = 54;
  var FRAME_PADDING = 20;
  var FRAME_EMPTY_WIDTH = 220;
  var FRAME_EMPTY_HEIGHT = 110;
  var NODE_ANCHOR_MAX_Y = 200;
  var EXPORT_PADDING = ${EXPORT_PADDING};

  var vp = document.getElementById("pub-viewport");
  var cam = document.getElementById("pub-camera");
  var modeBtns = Array.prototype.slice.call(document.querySelectorAll(".pub-mode-btn"));
  var panels = Array.prototype.slice.call(document.querySelectorAll(".pub-panel"));
  var expandDataEl = document.getElementById("pub-expand-data");
  var expandData = expandDataEl ? JSON.parse(expandDataEl.textContent || "{}") : { initialExpanded: [], modes: {} };
  var expandedSet = {};
  (expandData.initialExpanded || []).forEach(function (id) { expandedSet[id] = true; });
  var collapsedHtmlCache = {};
  var state = { x: 0, y: 0, scale: 1 };
  var activeMode = ${JSON.stringify(published.initialMode)};
  var pan = null;

  function apply() {
    cam.style.transform = "translate(" + state.x + "px, " + state.y + "px) scale(" + state.scale + ")";
  }
  function panelForMode(mode) {
    for (var i = 0; i < panels.length; i++) {
      if (panels[i].getAttribute("data-panel-mode") === mode) return panels[i];
    }
    return panels[0];
  }
  function activePanel() {
    return panelForMode(activeMode);
  }
  function edgeBezierPath(sx, sy, ex, ey) {
    var dx = Math.max(36, Math.abs(ex - sx) * 0.45);
    return "M " + sx + " " + sy + " C " + (sx + dx) + " " + sy + ", " + (ex - dx) + " " + ey + ", " + ex + " " + ey;
  }
  function anchorY(h) {
    return Math.min(h / 2, NODE_ANCHOR_MAX_Y);
  }
  function layoutFrame(frame, variants, panelEl) {
    var sizes = {};
    for (var c = 0; c < frame.columns.length; c++) {
      var col = frame.columns[c];
      for (var i = 0; i < col.length; i++) {
        var n = col[i];
        if (n.childFrame) {
          var childRes = layoutFrame(n.childFrame, variants, panelEl);
          sizes[n.id] = {
            w: childRes.width + FRAME_PADDING * 2,
            h: FRAME_HEADER_H + childRes.height + FRAME_PADDING * 2,
            childRes: childRes
          };
        } else if (variants[n.id]) {
          var v = variants[n.id];
          var isExp = !!expandedSet[n.id];
          sizes[n.id] = {
            w: isExp ? v.expandedWidth : v.collapsedWidth,
            h: isExp ? v.expandedHeight : v.collapsedHeight,
            childRes: null
          };
        } else {
          sizes[n.id] = { w: n.width, h: n.height, childRes: null };
        }
      }
    }
    var rowTops = [];
    for (var c2 = 0; c2 < frame.columns.length; c2++) {
      var col2 = frame.columns[c2];
      var naturalY = CANVAS_PADDING;
      for (var i2 = 0; i2 < col2.length; i2++) {
        rowTops[i2] = Math.max(rowTops[i2] != null ? rowTops[i2] : CANVAS_PADDING, naturalY);
        naturalY += sizes[col2[i2].id].h + NODE_GAP_Y;
      }
    }
    var cursorX = CANVAS_PADDING;
    var maxBottom = CANVAS_PADDING;
    var placed = {};
    for (var c3 = 0; c3 < frame.columns.length; c3++) {
      var col3 = frame.columns[c3];
      if (!col3.length) continue;
      var colW = 0;
      var cursorY = CANVAS_PADDING;
      for (var i3 = 0; i3 < col3.length; i3++) {
        var n3 = col3[i3];
        var sz = sizes[n3.id];
        var pinned = typeof n3.row === "number" && n3.row > i3 && rowTops.length > 0
          ? Math.min(n3.row, rowTops.length - 1)
          : null;
        var y = pinned !== null
          ? Math.max(cursorY, rowTops[pinned] != null ? rowTops[pinned] : cursorY)
          : cursorY;
        placed[n3.id] = { x: cursorX, y: y, w: sz.w, h: sz.h, childRes: sz.childRes };
        if (sz.w > colW) colW = sz.w;
        cursorY = y + sz.h + NODE_GAP_Y;
        if (y + sz.h > maxBottom) maxBottom = y + sz.h;
      }
      cursorX += colW + RANK_GAP_X;
    }
    var totalW = Math.max(FRAME_EMPTY_WIDTH, cursorX - RANK_GAP_X + CANVAS_PADDING);
    var totalH = Math.max(FRAME_EMPTY_HEIGHT, maxBottom + CANVAS_PADDING);

    var frameEl = panelEl.querySelector('[data-curriculum-frame="' + frame.key + '"]');
    if (frameEl) {
      frameEl.style.width = totalW + "px";
      frameEl.style.height = totalH + "px";
      for (var ch = 0; ch < frameEl.children.length; ch++) {
        var child = frameEl.children[ch];
        if (child.tagName && child.tagName.toLowerCase() === "svg") {
          child.setAttribute("width", String(totalW));
          child.setAttribute("height", String(totalH));
        }
      }
      for (var id in placed) {
        if (!Object.prototype.hasOwnProperty.call(placed, id)) continue;
        var p = placed[id];
        var nodeEl = frameEl.querySelector('[data-curriculum-node="' + id + '"]');
        if (nodeEl) {
          nodeEl.style.left = p.x + "px";
          nodeEl.style.top = p.y + "px";
          nodeEl.style.width = p.w + "px";
          nodeEl.style.height = p.h + "px";
        }
      }
      for (var eIdx = 0; eIdx < frame.edges.length; eIdx++) {
        var edge = frame.edges[eIdx];
        var from = placed[edge.from];
        var to = placed[edge.to];
        if (!from || !to) continue;
        var sx = from.x + from.w;
        var sy = from.y + anchorY(from.h);
        var ex = to.x;
        var ey = to.y + anchorY(to.h);
        if (to.childRes && to.childRes.entryNode) {
          var inner = to.childRes.entryNode;
          ex = to.x + FRAME_PADDING + inner.x;
          ey = to.y + FRAME_HEADER_H + FRAME_PADDING + inner.y + anchorY(inner.h);
        }
        var d = edgeBezierPath(sx, sy, ex, ey);
        var edgeG = frameEl.querySelector('[data-curriculum-edge="' + edge.id + '"]');
        if (edgeG) {
          var paths = edgeG.querySelectorAll("path");
          for (var pi = 0; pi < paths.length; pi++) {
            paths[pi].setAttribute("d", d);
          }
        }
      }
    }
    return {
      width: totalW,
      height: totalH,
      entryNode: frame.entryNodeId ? placed[frame.entryNodeId] : null
    };
  }
  function applyExpandState(mode) {
    var modeData = expandData.modes && expandData.modes[mode];
    if (!modeData || !modeData.layout || !modeData.variants) return;
    var panelEl = panelForMode(mode);
    if (!panelEl) return;
    if (!collapsedHtmlCache[mode]) collapsedHtmlCache[mode] = {};
    var cache = collapsedHtmlCache[mode];
    var variants = modeData.variants;
    for (var id in variants) {
      if (!Object.prototype.hasOwnProperty.call(variants, id)) continue;
      var nodeEl = panelEl.querySelector('[data-curriculum-node="' + id + '"]');
      if (!nodeEl) continue;
      if (cache[id] == null) cache[id] = nodeEl.innerHTML;
      var wantExpanded = !!expandedSet[id];
      var currentlyExpanded = nodeEl.getAttribute("data-pub-expanded") === "true";
      if (wantExpanded !== currentlyExpanded) {
        nodeEl.innerHTML = wantExpanded ? variants[id].expandedHtml : cache[id];
        nodeEl.setAttribute("data-pub-expanded", wantExpanded ? "true" : "false");
      }
    }
    var res = layoutFrame(modeData.layout, variants, panelEl);
    var wrap = panelEl.querySelector(".syllabus-curriculum-export");
    if (wrap) {
      wrap.style.width = res.width + "px";
      wrap.style.height = res.height + "px";
    }
    panelEl.setAttribute("data-width", String(res.width + EXPORT_PADDING * 2));
    panelEl.setAttribute("data-height", String(res.height + EXPORT_PADDING * 2));
  }
  function fit(maxScale) {
    var p = activePanel();
    if (!p) return;
    var w = Number(p.getAttribute("data-width")) || 800;
    var h = Number(p.getAttribute("data-height")) || 500;
    var vw = vp.clientWidth || 800;
    var vh = vp.clientHeight || 500;
    var pad = 32;
    var scale = Math.min(maxScale, Math.max(MIN_SCALE, Math.min((vw - pad * 2) / w, (vh - pad * 2) / h)));
    state.scale = scale;
    state.x = (vw - w * scale) / 2;
    state.y = (vh - h * scale) / 2;
    apply();
  }
  function zoomAt(factor, px, py) {
    var next = Math.min(MAX_SCALE, Math.max(MIN_SCALE, state.scale * factor));
    var ratio = next / state.scale;
    state.scale = next;
    state.x = px - (px - state.x) * ratio;
    state.y = py - (py - state.y) * ratio;
    apply();
  }
  function setMode(mode) {
    activeMode = mode;
    for (var i = 0; i < panels.length; i++) {
      panels[i].style.display = panels[i].getAttribute("data-panel-mode") === mode ? "block" : "none";
    }
    for (var j = 0; j < modeBtns.length; j++) {
      var on = modeBtns[j].getAttribute("data-mode") === mode;
      modeBtns[j].classList.toggle("is-active", on);
      modeBtns[j].setAttribute("aria-checked", on ? "true" : "false");
    }
    applyExpandState(mode);
    fit(1);
  }

  for (var i = 0; i < modeBtns.length; i++) {
    modeBtns[i].addEventListener("click", function (e) {
      setMode(e.currentTarget.getAttribute("data-mode"));
    });
  }
  document.querySelector('[data-zoom="out"]').addEventListener("click", function () {
    zoomAt(0.85, vp.clientWidth / 2, vp.clientHeight / 2);
  });
  document.querySelector('[data-zoom="in"]').addEventListener("click", function () {
    zoomAt(1.15, vp.clientWidth / 2, vp.clientHeight / 2);
  });
  document.querySelector('[data-zoom="fit"]').addEventListener("click", function () {
    fit(MAX_SCALE);
  });

  vp.addEventListener("click", function (e) {
    var btn = e.target && e.target.closest ? e.target.closest("[data-curriculum-expand-toggle]") : null;
    if (!btn) return;
    e.stopPropagation();
    var nodeId = btn.getAttribute("data-curriculum-expand-toggle");
    if (!nodeId) return;
    if (expandedSet[nodeId]) delete expandedSet[nodeId];
    else expandedSet[nodeId] = true;
    applyExpandState(activeMode);
  });

  vp.addEventListener("pointerdown", function (e) {
    if (e.button !== 0) return;
    if (e.target && e.target.closest && e.target.closest("[data-curriculum-expand-toggle]")) return;
    pan = { sx: e.clientX, sy: e.clientY, ox: state.x, oy: state.y };
    vp.classList.add("is-panning");
    if (vp.setPointerCapture) vp.setPointerCapture(e.pointerId);
  });
  vp.addEventListener("pointermove", function (e) {
    if (!pan) return;
    state.x = pan.ox + (e.clientX - pan.sx);
    state.y = pan.oy + (e.clientY - pan.sy);
    apply();
  });
  function endPan() {
    pan = null;
    vp.classList.remove("is-panning");
  }
  vp.addEventListener("pointerup", endPan);
  vp.addEventListener("pointercancel", endPan);
  vp.addEventListener("dblclick", function (e) {
    if (e.target && e.target.closest && e.target.closest("[data-curriculum-expand-toggle]")) return;
    var r = vp.getBoundingClientRect();
    zoomAt(1.5, e.clientX - r.left, e.clientY - r.top);
  });
  vp.addEventListener("wheel", function (e) {
    e.preventDefault();
    var r = vp.getBoundingClientRect();
    zoomAt(e.deltaY < 0 ? 1.1 : 0.9, e.clientX - r.left, e.clientY - r.top);
  }, { passive: false });

  applyExpandState(activeMode);
  fit(1);
})();
  </script>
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
