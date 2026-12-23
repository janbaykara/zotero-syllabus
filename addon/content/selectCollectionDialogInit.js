/* global Services */

// External file rather than an inline <script>: Firefox's chrome baseline CSP
// blocks inline scripts once Zotero stops disabling it.
Services.scriptloader.loadSubScript("chrome://zotero/content/include.js", this);
Services.scriptloader.loadSubScript(
  "chrome://zotero/content/customElements.js",
  this,
);
Services.scriptloader.loadSubScript(
  "chrome://__addonRef__/content/selectCollectionDialog.js",
  this,
);
Services.scriptloader.loadSubScript(
  "chrome://zotero/content/titlebar.js",
  this,
);
