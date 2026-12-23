/* global Zotero, document, window */

// Loaded via PreferencePanes `scripts` before the pane fragment is inserted.
// Zotero dispatches a non-bubbling `load` on each pane child, so listen in the
// capture phase instead of an inline `onload`: Firefox's chrome baseline CSP
// blocks inline handlers once Zotero stops disabling it.
function onSyllabusPrefPaneLoad(event) {
  if (!event.target?.classList?.contains("syllabus-pref-pane")) {
    return;
  }
  document.removeEventListener("load", onSyllabusPrefPaneLoad, true);
  Zotero.__addonInstance__.hooks.onPrefsEvent("load", { window });
}
document.addEventListener("load", onSyllabusPrefPaneLoad, true);
