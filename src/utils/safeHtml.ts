/**
 * Single choke point for raw HTML sinks (`innerHTML`,
 * `dangerouslySetInnerHTML`). Sinks accept only `SafeHtml`; a plain string
 * becomes `SafeHtml` either by coming out of an audited sanitizer (whose
 * return type is `SafeHtml`) or through `markSafeHtml` with a named source.
 * Grep for `markSafeHtml(` to audit every trust decision.
 *
 * Dependency-free so the publish viewer bundle can import it.
 */

declare const safeHtmlBrand: unique symbol;

/** HTML that is sanitized or trusted static markup. Still a string. */
export type SafeHtml = string & { readonly [safeHtmlBrand]: true };

/**
 * Why a string is trusted:
 * - `sanitizer`: output of an allowlist sanitizer / escaper, or a
 *   text-node-only transform of one (`noteHtmlToDisplayHtml`,
 *   `proseToDisplayHtml` (markdown-it `html: false` + link protocol
 *   allowlist), `annotationCommentToDisplayHtml`, `highlightSearchInHtml`).
 * - `static-markup`: markup authored in this repo (icons, credit line).
 * - `publish-payload`: HTML baked into `share.json` at publish time by the
 *   sources above or citeproc (bibliography). The publisher uploads their
 *   own `index.html`, so the viewer trusts the payload as much as the page.
 */
export type SafeHtmlSource = "sanitizer" | "static-markup" | "publish-payload";

export function markSafeHtml(html: string, _source: SafeHtmlSource): SafeHtml {
  return html as SafeHtml;
}

/** Props value for `dangerouslySetInnerHTML`. */
export function htmlProp(html: SafeHtml): { __html: string } {
  return { __html: html };
}

export function setInnerHtml(el: Element, html: SafeHtml): void {
  el.innerHTML = html;
}
