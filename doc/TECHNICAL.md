# Technical notes

This document is for people changing the plugin. End-user behaviour is in [README.md](../README.md).

Contents: [collection note](#collection-note) · [item merges](#item-merges) · [preferences](#preferences) · [Extra absorb](#item-extra-legacy-absorb) · [class folders](#class-subcollections) · [practical rules](#practical-rules) · [localization](#localization) · [reading-list connectors](#reading-list-connectors) · [Highlight Descriptions](#highlight-descriptions) · [cloud publish](#cloud-publish) · [public JS API](#public-js-api) · [local development](#local-development) · [project structure](#project-structure) · [references](#references) · [display prefs](DISPLAY-PREFS.md)

A **syllabus is one Zotero collection** that you have turned into a syllabus (or that had a legacy `collectionMetadata` preference). Items in that collection are the membership. Everything else — classes, assignments, course metadata — is stored in a **collection note** so it syncs with the library. Plugin **prefs** hold UI chrome only (and leftover legacy data). **Class subcollections** are a derived, one-way view of the note.

```
                    ┌─────────────────────────────────────┐
                    │  Collection note (source of truth)  │
                    │  tag: zotero-syllabus               │
                    └──────────────┬──────────────────────┘
           writes / reads          │           drives
    ┌──────────────┴──────────┐    │    ┌──────┴──────────┐
    │  In-memory document     │    │    │  Class folders  │
    │  cache (hot-path reads) │    │    │  (one-way sync) │
    └──────────────┬──────────┘    │    └─────────────────┘
                   │               │
                   ▼               ▼
            Syllabus UI      Zotero collection tree
```

## Collection note

Each syllabus collection has a top-level note tagged `zotero-syllabus` (title `Syllabus document - {collection name}`). The plugin treats the JSON in that note as canonical and regenerates the readable HTML around it.

The note HTML is roughly:

1. Human-readable prose: H1 `Syllabus document - {collection name}` (Zotero’s note title), course line, class headings (dates only — no class ✅), citations — no done/todo checkboxes; personal progress lives in the Personal Reading Order note and the Syllabus UI.
2. A “Plugin data (do not edit)” heading.
3. A `<pre data-zotero-syllabus="1">` block with the JSON document.

Readable HTML format version is `data-readable` on the note root (`READABLE_NOTE_FORMAT_VERSION` in [`syllabusNoteHtml.ts`](../src/modules/syllabusNoteHtml.ts)); older notes are rewritten on the next format patch. Note recognition still accepts legacy titles `Syllabus` / bare collection names via the `zotero-syllabus` tag.

Schema: `CollectionSyllabusDocument` in [`src/utils/schemas.ts`](../src/utils/schemas.ts) (currently **v2**). Classes are keyed by a stable `classId`. Display number is the 1-based index in `classOrder`. A leftover stored `number` is used once on ingest to place that class in that slot (class 5 stays 5). Unnumbered classes fill earlier gaps first; remaining holes become empty classes. `number` is then stripped. Assignments live under `items[itemKey]` and point at a `classId` (not at the display number). Moving a class up or down reorders `classOrder`; identities and folders stay put.

**One-level class sections.** Each class may have `sections` (id → `{ title, description, itemOrder }`) and `sectionOrder`. Class-root `itemOrder` lists assignments not in a section; each section has its own `itemOrder`. Assignments may set `sectionId` (orphans fall back to the class root). Pure layout/placement helpers live in [`classSections.ts`](../src/modules/classSections.ts) (`partitionClassAssignmentsBySection`, `computeClassAssignmentPlacement`, `insertAssignmentIds`); writes go through `SyllabusManager.placeAssignmentsInClassOrder` / section CRUD. UI + chrome DnD containers both use the same partition so on-screen order matches sortable groups. TALIS/import maps immediate child list sections into these; deeper nesting still flattens into section order / `classInstruction`. Publish `share.json` carries `sections` / `sectionOrder` / assignment `sectionId`.

Reads on the UI hot path must not call `getNote()`. [`src/modules/syllabusNote.ts`](../src/modules/syllabusNote.ts) keeps an in-memory cache, rebuilt at startup and updated after writes / note notifiers. Mutations go through `mutateCollectionDocument`, which serialises writes per collection, persists the note, then syncs class folders.

The standalone note is primary. Trashing or deleting it disables the syllabus for that collection: the Syllabus tab goes away, view mode falls back to Items, and incidental writes (`createNote: "legacy"`) must not un-trash or recreate it. Re-enabling requires an explicit path (`Create Syllabus` / `prompt`, or import/tour with `always`), which may restore the trashed note.

UI metadata is a projection of the document (`classesToNumberKeyed`): number-keyed classes **without** `subcollectionKey`. Merging UI edits back (`mergeNumberKeyedClasses`) keeps existing class IDs and folder keys.

## Personal reading order

Distinct from the Syllabus note: a hidden top-level collection note (title `Personal reading order - {collection name}`, tag `zotero-syllabus-personal-reading-order`) stores a flat list of item keys the user wants to read in. It is excluded from Syllabus/Gallery item lists (same pattern as the Syllabus document note). **UI surfaces** (Gallery sort + DnD, Explorer “Reading order” sort, context-menu add/remove from collection reading order, personal-order precedence on shelves/stacks) require the **Gallery** optional feature (`enableGallery`). Done-state storage still works for Syllabus checkboxes when Gallery is off.

Envelope (human then machine), in [`src/modules/personalReadingOrder.ts`](../src/modules/personalReadingOrder.ts):

1. Numbered list of current titles for keys in `order` (✅ when item-level done); optional Done section for done keys not in `order`.
2. “Plugin data (do not edit)” + `<pre data-zotero-syllabus-personal-reading-order="1">` JSON `{ version: 1, order: string[], done: string[], assignmentDone: string[], classDone: string[], description?: string }`.

Optional **`description`** is the Gallery reading-list blurb (placeholder “Add a description…” under the Gallery title). It is distinct from the Syllabus note’s collection description. Gallery publish / export include it on the public page header the same way syllabus shares use the syllabus description. When a collection is first turned into a syllabus (`ensureSyllabusNoteForUser` / new note), an existing Gallery description is copied onto the new Syllabus note if that note has no description yet.

Unordered items are **not** stored in `order`; they follow the ordered keys at display time. Personal progress lives here, not on the shared syllabus document:

- **`done`** — item keys (Gallery / flat checkbox), oldest first. Checking an item appends its key (a key already listed moves to the end) and marks every syllabus assignment for that key done. Unticking removes the key and leaves the rest in place. Gallery’s Done section shows this list most recently done first.
- **`assignmentDone`** — assignment ids (Syllabus page). Checking one assignment leaves siblings unchecked until all are done (then promoted to `done`).
- **`classDone`** — syllabus class ids (class-level checkbox). Feeds class-folder `✅` suffixes via effective class done (not the shared readable syllabus note).
- **Effective class done** ([`src/modules/classDone.ts`](../src/modules/classDone.ts)) — `isClassDone` = `classDone` ∪ legacy `classes[].status === "done"` ∪ every existing assignment row in the class ticked (`isAssignmentReadingDone`). `useClassReadingDone` and `SyllabusManager.getClassStatus` read this, so class checkboxes and fading agree. `setClassStatus(…, null)` on a class done via its readings calls `clearClassReadingDone`, unticking `classDone` and those assignment rows in one optimistic patch. Class-folder `✅` suffixes and managed-folder name matching use the same check. Shelf segments carry no cached done flag — read the hook.

The note is created lazily on first mutation. Startup migrates legacy `assignment.status` / `classes[].status === "done"` into these fields and strips status from the Syllabus note.

**Show checkboxes** is a collection-scoped view pref (`readerModes.<collectionId>`), shared by Syllabus and Gallery. Gallery’s settings menu exposes the same toggle.

**Show personal notes** (Gallery) is a collection-scoped view pref (`showGalleryNotes.<collectionId>`, default `galleryShowNotes`). When off, collection-scoped Gallery notes are hidden on Cover / Card / Preview / Annotations tiles; the notes themselves stay in the library.

**Separate done items** (Gallery) is a collection-scoped view pref (`gallerySeparateDone.<collectionId>`, default `defaultGallerySeparateDone`, default on). In the **Reading order** sort, the ordered section is headed “N prioritised items” and the rest “N unprioritised items”. When the option is on, items whose key is in the Personal Reading Order `done` list leave both of those lists and sit in a collapsible **Done** section between them (starts open; heading “☑️ N done items”; most recently marked done first). Done keys stay in the stored reading order, so unticking puts an item back where it was. Dragging a done item into the prioritised or unprioritised zone clears its item-level done (and that item’s assignment ticks) in the same note write as the new order: prioritised inserts it at the drop position; unprioritised drops it from `order`. When the option is off, done items stay in the prioritised or unprioritised list.

**Precedence:** when `order` is non-empty after pruning missing keys, pinned stacks / next-up, Explorer collection shelves, and Gallery with sort **Auto** use personal order instead of syllabus class order (Gallery flattens grouping while that list exists). Gallery sort **Personal Reading Order** is the same precedence with DnD chrome (prioritised items, then an “unprioritised items” gap, then the rest). Auto without a personal list falls back to class/syllabus order when the collection is a syllabus. The Syllabus tab stays class-structured. Item merges remap keys via `dc:replaces` like the syllabus note.

## Curriculum maps

Named DAGs of collections and nested curricula live in [`src/modules/curriculum/`](../src/modules/curriculum/):

- **Storage** ([`curriculumNote.ts`](../src/modules/curriculum/curriculumNote.ts)): one top-level note per map inside the managed top-level `Curricula` collection (`Curriculum - {name}`, tag `zotero-syllabus-curriculum`, registered in [`pluginManagedNotes.ts`](../src/utils/pluginManagedNotes.ts)). Envelope: `<pre data-zotero-syllabus-curriculum="1">` JSON `{ version: 1, nodes, edges, entryNodeId? }`. Edges are `{ id, from, to, fromAnchor?, toAnchor? }`. The optional anchors (`{ kind: "class", classNumber }` or `{ kind: "item", itemKey }`, see [`anchors.ts`](../src/modules/curriculum/anchors.ts)) point at a class or item inside a collection node. They change where the arrow is drawn, and cycle checks stay node-level. An edge with both anchors set is secondary (`isSecondaryEdge`): `layoutCurriculum` leaves it out of `computeRanks`, so it never moves a node into a later column. Edges with one anchor still rank like node edges, so a node added from a class's or item's port lands in the next column. Duplicates are keyed on `from + fromAnchor + to + toAnchor`, so two nodes can be joined by several arrows when their anchors differ. Older plugin builds strip the anchor fields when they rewrite a note, which turns those arrows into whole-node arrows. Writes use an in-memory cache + synchronous optimistic patch + serialized persist, exposed to Preact via Jotai `atomFamilyFromExternal` ([`src/modules/react-zotero-sync/curriculum.ts`](../src/modules/react-zotero-sync/curriculum.ts)).
- **Export / publish** ([`exportCurriculum.ts`](../src/modules/curriculum/exportCurriculum.ts), [`publishCurriculum.ts`](../src/modules/curriculum/publishCurriculum.ts)): the toolbar **Export** menu (`ExportFormatMenu` from [`CollectionSaveFormatMenu.tsx`](../src/modules/CollectionSaveFormatMenu.tsx)) offers PDF, HTML and **Publish online…**, all built from one DOM snapshot. Once the map has a public link (or a publish is in flight), a purple globe button beside Export opens `PublishStatusBanner` in a popover (shared [`PublishStatusPopover.tsx`](../src/modules/PublishStatusPopover.tsx)) instead of a strip under the toolbar. `CurriculumPage` sets `exporting`, which forces `effectiveScale` to 1 so covers mount, waits a few frames, then `snapshotCurriculumMap` clones the root `CurriculumFrame`. The clone drops `[data-export-hide]` chrome (ports, node action buttons, embed zoom/remove), `title` attributes and SVG `<title>`s, and turns checkboxes static. Every `<img>` and computed `background-image` / `mask-image` is inlined as a data URI; chrome SVG icons get `context-fill` / `context-stroke` replaced with the element's resolved colours. CSS is `tailwind.css` + `galleryCover.css` + `zoteroPane.css` fetched from `chrome://`, with light `:root` custom properties collected from the host's stylesheets (missing ones filled from computed style) and `prefers-color-scheme: dark` blocks rewritten to `@media not all`, so the export is always light. Zotero's window is XHTML, so markup is re-serialized through `createHTMLDocument`. HTML saves the page (`@page` sized to the map). PDF goes through `openSyllabusPrintDialog` with a `PdfPaperSize` (`printSyllabus.ts` threads it into the hidden browser size and `nsIPrintSettings`). Gecko always lays out the printed page portrait, so a wide map is drawn rotated 90° on a portrait page and `@page { page-orientation: rotate-left }` turns that page back to landscape. The PDF copy also replaces SVG data URIs with 4× PNGs (an SVG image in the page makes the PDF printer drop the node content) and hides `.syllabus-gallery-book-spine` (its translucent gradient prints solid black). **Publish online** snapshots all three display modes (`compact`, `card`, `cover`, via a temporary `exportMode` override so the user's pref isn't touched) and uploads a single interactive `index.html` (`buildCurriculumPublishedHtml`) with a header (title, Compact / Card / Cover switcher, zoom in/out and **Fit** buttons) and inline pan-and-zoom canvas script through the same publish API as syllabi, using `PublishTarget` `{ kind: "syllabus", libraryId, collectionKey: <curriculum note key> }` and `shareKind: "curriculum"` index metadata, so the URL is `/u/{userId}/{libraryId}/{noteKey}/`. No attachments, citations, `share.json` or viewer bundle are uploaded. The publish snapshot passes `stripReadStatus`, which removes every checkbox and every `[data-read-status="indicator"]` element (progress bars, reading-list status), and clears the done styling (`opacity-40`, `line-through`, `is-done`, inline opacity) from `[data-read-status="done"]` elements. Components that show read state tag their DOM via [`readStatusMarker.ts`](../src/utils/readStatusMarker.ts) (`GalleryTile`, `MagazineTile`, `SyllabusItemCard`, `ClassReadingBlock`, `ClassGroup`, `ExplorerCollectionShelf`, curriculum nodes); new done styling must be tagged too or it will leak into published maps. PDF / HTML exports keep read state. The URL is stored in the `publishCurriculumUrls` pref (JSON map keyed `{libraryID}/{noteKey}`), and the shared `PublishStatusBanner` provides **Sync changes** / **Unpublish** (`DELETE /v1/syllabus` on the note key). End-user steps: [Curriculum maps](https://janbaykara.github.io/zotero-syllabus/how-to/curriculum/#exporting-and-publishing-a-map).
- **Layout** ([`layout.ts`](../src/modules/curriculum/layout.ts)): Kahn's algorithm rejects sibling cycles; DFS on the embed graph rejects nested cycles. Depth-first rank layout stacks nodes naturally within each column by default (`rankOrder`), while optional user-defined `row` pins align a node to the corresponding natural `rowTops` track across columns; incoming edges attach to a frame's `entryNodeId` and outgoing edges leave from the frame's own out-port on its right edge.
- **UI** ([`CurriculumPage.tsx`](../src/modules/curriculum/CurriculumPage.tsx)): dedicated tab per library (`TabManager` type `curriculum`, id `syllabus-curriculum-tab-{libraryID}`), opened from the `#syllabus-curriculum-tab-button` top-bar button and gated by `enableCurriculum`. Nodes are added through a XUL **Add collections / items** dialog modelled on Zotero's `selectItemsDialog.xhtml` ([`addon/content/selectCollectionDialog.xhtml`](../addon/content/selectCollectionDialog.xhtml) + `.js`, opened by `openAddNodeDialog` in [`selectCollectionDialog.ts`](../src/modules/curriculum/selectCollectionDialog.ts)). Because the window draws into its titlebar, the title is repeated as a visible heading (`select-collection-title`) beside the search box. It contains Zotero's multi-select `CollectionTree` filtered to the library and a multi-select `CollectionViewItemTree` with a `quick-search-textbox` (`setFilter("search", …)`), the column picker, and **Date Added** shown by default (`defaultIn: ["*"]` on `dateAdded`). A non-empty item selection wins over the collection selection, and keys already on the map are dropped. The accept button reads **Add collection** / **Add N collections** or **Add item** / **Add N items**, or **Already on map** when every selected entry is already there. `acceptLabels.collection` / `.item` are `(count) => string` callbacks that look up the plural Fluent messages; without `acceptLabels` the button stays **Select**. An **Embed another curriculum** button (`extra1`) opens a popup listing other maps, with cycle-forming ones disabled. Results come back via `io.dataOut` (`{ type: "collections" | "items", keys }` or `{ type: "curriculum", key }`) and `io.deferred`, and every picked node is added in one `mutateCurriculumOptimistic` call. The dialog opens from toolbar **Add collection / item** or by clicking a node's out-port, which also writes an edge from that node to each new node. Right-clicking a node's chrome (collection card, item card, embedded frame header) opens a native XUL popup ([`nodeContextMenu.ts`](../src/modules/curriculum/nodeContextMenu.ts)) with **Replace…** / **Delete…**. On item nodes it replaces Zotero's item menu. Covers and rows inside a collection node keep `openZoteroItemContextMenu`. **Replace…** reopens the same dialog with `single: true` (single-select trees, accept enabled only for exactly one key) and a `title` override. It uses the same disabled sets as Add, minus the node's own current target (`pickerConstraints`). On accept it swaps the node in place: it keeps `id`, `rankOrder`, and `row`, drops `completed`, and strips `fromAnchor` / `toAnchor` on that node's side of its edges. Cancel changes nothing. **Delete…** runs `confirm` before the same removal as the trash button, which itself stays unconfirmed. Collection nodes support three toolbar display modes, remembered globally in the `curriculumDisplayMode` pref via `createCoercedPrefHooks` ([`curriculumPrefs.ts`](../src/modules/curriculum/curriculumPrefs.ts)) (`compact`: title, syllabus row and a count line (classes + items for syllabi), all on a shared 32px row pitch (`COMPACT_ROW_H`); `card`: title + the Gallery Card layout's `SlimSyllabusItemCard` at `density="row"`, up to 8 items; `cover`: `GalleryTile` inside `.syllabus-explorer-cover-rail`, fixed height via `.syllabus-curriculum-cover-rail`, default). Card and Cover nodes expand in place (**Show all**, page-local state). Syllabus collections (`collectionHasSyllabusNote`) show a badge plus course code / institution, and in Card mode or when expanded render their classes through `useSyllabusClassGroups` + [`ClassReadingBlock`](../src/modules/ClassReadingBlock.tsx) with `inset` (the same read-only class renderer as Reading Schedule / Home, including sections from `partitionClassAssignmentsBySection` and the class done checkbox), then further reading. Because those bodies vary in height, `MeasuredBody` reports its ResizeObserver height keyed by node + display mode + expanded state, and `collectionNodeSize` in `layout.ts` uses it instead of the estimate. The body is also a `data-reading-pack-root`, so `useReadingItemsPack` packs cover grids to the node width rather than the whole page. Collection nodes carry an optional `completed` boolean in the curriculum JSON: when absent, the round tick follows whether every item is read in the Personal Reading Order; clicking it writes an explicit value through `mutateCurriculumOptimistic`, and completed nodes are dimmed. Double-clicking the canvas background zooms 1.5× around the pointer. Parsing falls back to any `<pre>` that validates as a curriculum document, because Zotero's note editor strips the `data-zotero-syllabus-curriculum` attribute when the note is edited. The note body includes an explanatory paragraph, the optional `description` (kept in the schema but no longer editable from the UI), and a readable node/edge list above the JSON. `looksLikeSyllabusNote` refuses notes tagged `zotero-syllabus-curriculum` (or carrying the curriculum `<pre>`), and `isCurriculumNoteItem` refuses notes tagged `zotero-syllabus`; both note kinds share the plugin-data heading, so without this a syllabus write on the `Curricula` collection would overwrite a map. Press-dragging the out-port draws a live preview arrow with plain document pointer listeners (hit-testing `[data-curriculum-node]` scoped by `data-curriculum-host`) and writes an edge on release. Classes and items inside Card/Cover collection nodes are sub-element anchors. Items are found by their existing `data-item-id`. Classes are found by `data-curriculum-anchor-class` (on the wrapper `SyllabusNodeBody` puts around each `ClassReadingBlock`) or by `data-explorer-class` (collapsed segmented rail). Only nodes marked `data-curriculum-anchors="true"` count. `anchorHitAtPoint` returns the innermost anchor under the pointer (an item beats its class) and ignores anchors inside nested frames. `CurriculumFrame` renders one floating `PortButton` at the hovered anchor's right edge, which starts the same connect gesture with a `fromAnchor`; a drop over an anchor records a `toAnchor` and outlines the element via `data-curriculum-drop-anchor`. Anchored edge endpoints are measured from the DOM (`useLayoutEffect` every render plus a `ResizeObserver`) rather than computed by `layout.ts`. When the anchor is not rendered (for example a collapsed node), the arrow falls back to the node's anchor and is drawn dashed. Anchored arrows render in a second SVG layer above the nodes (`zIndex: 5`), with a background-coloured halo stroke, because they cross their own node's box; node-to-node arrows stay in the SVG beneath the nodes. The page also highlights the most recently read item across collection nodes and ancestor frames.

## Moving a syllabus between libraries

Settings no longer offers bespoke `.syllabus` export/import (that path was unreliable). Users move collections with Zotero’s native **Zotero RDF** export/import; the Syllabus note travels with the collection. Translator JSON import (`importSyllabusMetadata` for Talis/etc.) remains for reading-list Connector flows.

## Item merges

Assignments are keyed by Zotero `item.key`. When the user merges duplicates, Zotero **keeps the master’s key** and **trashes the others**. The Syllabus UI only shows live collection members and looks up `document.items[currentKey]`. If the note still stores class/priority data under the deleted key, the survivor looks unassigned and lands in **Further reading**.

Zotero does **not** fire a merge notifier with an old→new map. `removeDuplicatesMaster` is UI-only (`extraData` is null). Merge is ordinary `modify` + `trash` after the DB transaction commits. The mapping lives on the survivor as `dc:replaces` (URI of each merged-away item) — the same relation word-processor integration uses to redirect citations.

Do not confuse this with:

- `mergeNumberKeyedClasses` — merging class _records_ when UI metadata is written back.
- `remapDocumentItemKeys` — RDF/RIS/BIB **import** remapping via `itemIndex` (`exportId`, DOI/ISBN/PMID/PMCID/arXiv, unique title), not live library merges. Publish builds a fresh `itemIndex` into citation downloads without rewriting the live note. Orphan keys after File → Import are healed when the note (or co-imported items) land.

### What we do

`remapDocumentItemKeysByMap` in [`src/modules/syllabusNote.ts`](../src/modules/syllabusNote.ts) moves `items[oldKey]` onto `items[newKey]` (and `itemIndex[oldKey]` when present, without overwriting an existing survivor index entry). If both keys already have assignments, the arrays are concatenated; assignment `id`s are kept so `itemOrder` still sorts. Persist goes through `mutateCollectionDocument`, so class folders follow the remapped keys.

Two copies assigned to **different** classes stay two assignments on one item. Two copies assigned to the **same** class become two rows in that class (same as the existing “duplicate assignment” UI). We do not auto-collapse.

The remap is idempotent: applying the same `oldKey → newKey` twice is a no-op once the old key is gone.

### When it runs

Event-driven, not a poller. There is no periodic rescan of the library.

- **`item` `trash`:** if a cached syllabus note still keys the trashed item, look up `dc:replaces` for that item’s URI. Skip ordinary trash (no live survivor).
- **`item` `modify` on a live regular item:** if the item has `dc:replaces`, parse merged-away keys from those URIs and remap any that are still in cached notes. This covers sync batches where the survivor’s relations arrive after the deletion.
- **`rebuildDocumentIndex` on startup:** for each document key that does not resolve to a live regular item, try `dc:replaces` and persist remaps. Heals notes that were already broken, merges that landed while the plugin was unloaded, or a missed notifier.

Never write the syllabus note on the merge/notifier call stack; queue the persist like Extra absorb.

### Sync

There is no extra sync protocol. Zotero already syncs the trashed loser, the survivor (with `dc:replaces`), and the syllabus note as ordinary items.

- **Other computer also has this plugin:** it remaps the note before upload. This client mostly receives an already-fixed note (`item` `modify` on the note → existing `handleNoteChange`). Local remap is then a no-op.
- **Other computer does not (or an older build):** the note still keys the loser. This client remaps when the synced item objects land (`trash` and/or survivor `modify`).

### Timing

- **Local merge:** Zotero notifier after the merge DB transaction commits (the same moment the duplicate disappears from the collection). Then an async relations lookup and a note write — typically tens to a few hundred milliseconds. The item list can refresh on `trash` _before_ the note cache updates, so the survivor may sit in Further reading for that brief gap, then jump back to its class.
- **Sync-in:** remap starts as soon as Zotero applies those item changes. Wall-clock delay is Zotero’s auto-sync (on the order of ~15s idle, or immediately on manual sync) plus the same sub-second remap. We do not wait for a second sync or a restart.
- **Startup heal** is not the interactive path.

### Not handled

- Deleting an item that was never merged (no `dc:replaces`). The item is gone from the collection, so it cannot reappear in Further reading. Orphaned keys in the note are left as-is.
- Monkey-patching `Zotero.Items.merge`.

## Preferences

Prefix: `extensions.zotero.syllabus`.

**Still prefs** (see [`src/utils/prefs.ts`](../src/utils/prefs.ts) and [`addon/prefs.js`](../addon/prefs.js)): plugin enable, debug, bibliography, row colouring, WPM. Gallery / syllabus **display chrome** (layout, sort, density, reader mode, …) is per view with a “Save as default” globe — see [DISPLAY-PREFS.md](DISPLAY-PREFS.md). Per-collection **view mode** (Items / Syllabus / Gallery) is stored in `collectionViewModes`, keyed by collection id. Class folders with no saved mode inherit the parent’s mode.

**Optional features and announcements.** Each surface has an `enable*` pref ([`optionalFeatures.ts`](../src/modules/optionalFeatures.ts)). New installs choose them in the first-run showcase in [`userGuide.ts`](../src/modules/userGuide.ts) (`optionalFeaturesPromptDone`). When a later release ships a surface that is **off by default**, add an entry to `FEATURE_ANNOUNCEMENTS` in [`featureAnnouncements.ts`](../src/modules/featureAnnouncements.ts) (stable `id`, the `OptionalFeatureId`, title/description Fluent keys, optional guide image), and add the feature to `showcaseFeatures()` too. On startup, after the user guide, existing users see each unseen announcement once as a centred guide popup with **Turn on** / **Not now**. Any outcome (including Escape) appends the `id` to the comma-separated `seenFeatureAnnouncements` pref. Announcements for features that are already on are marked seen silently. Completing the first-run showcase marks every announcement seen, so new users are not asked twice. Never reuse or rename an announcement `id`.

**No longer prefs:** collection syllabus content used to live in `extensions.zotero.syllabus.collectionMetadata`. On startup, [`src/modules/migratePrefsToNotes.ts`](../src/modules/migratePrefsToNotes.ts) copies each remaining object that has classes into that collection’s note (and Extra assignments into the same note), then deletes that prefs entry only after a successful write. Entries with no classes are deleted without creating a note. Failed or missing collections stay in the pref and retry next launch.

## Item Extra (legacy absorb)

Older builds stored assignments in the item Extra field (`syllabus: {…}`). On item add/modify, `absorbSyllabusExtraFromItems` copies Extra into the collection named by Extra (for reading-list import, a new top-level collection), moves the item there if the Connector saved it elsewhere, and clears Extra. Absorb is skipped for class folders so folder membership cannot write back to the parent document.

## Class subcollections

After each note persist, [`src/modules/classSubcollections.ts`](../src/modules/classSubcollections.ts) makes the tree match the document:

- One child collection per class that has assigned readings, named like `Class 1: Title` (or `Week 1: …` when nomenclature is set). A reading deadline is appended (`— Friday 28th Aug`); when the class reads as done (`isClassDone`: ticked, legacy status, or every reading ticked), the name ends with `✅`. A personal-reading-order listener in `syllabusNote.ts` re-runs `ensureClassSubcollections` (debounced) when a syllabus's done-class set changes, so ticking readings renames folders without a syllabus note write. Classes with no assignments do not get a folder; existing folders for those classes are removed.
- The class record stores `subcollectionKey` (Zotero collection key). It is stripped from UI metadata and preserved across number-keyed merges.
- Desired items = regular items with assignments for that `classId`. Missing items are added to the folder; extras are removed from the **folder only**. Items stay on the parent. Assigned standalone notes are never placed in class folders.
- User edits in a folder never update the note. Removing an item from the folder is restored on the next sync; adding a stray item is dropped. Deleting a managed folder for a class that still has assignments recreates it from the note.
- Extra child collections that are not class folders (and do not have their own syllabus note) are removed.
- This is controlled per syllabus by **Create subcollections?** in Syllabus Settings (off by default for new syllabi and for collections migrated from legacy prefs). Turning it on asks for confirmation: existing child collections become managed, extra folders can be deleted, and class-folder membership is rewritten from the note. Turning it off stops create/rename/delete; leftover folders are not removed.

On startup, folders are ensured for every syllabus that has the setting on. New folder keys are written back to the note; if keys are already present, only membership is synced.

Class-folder Syllabus view is a single-class page (same class renderer as the Reading Schedule) with a link back to the parent. Document reads/writes for a class folder resolve to the parent note (`getClassSubcollectionContext` / `resolveSyllabusRoot`). Unmanaged nested collections do not inherit that note: they are ordinary folders until turned into their own syllabus.

## Class notes

Standalone notes in a syllabus collection can be assigned like readings (`document.items[noteKey]`). On the Syllabus tab they use the same cards and manual order as other class items, with a permanent yellow **Class Note** label instead of a configurable priority. Notes with no class assignment sit in the unnumbered top group alongside priority-only items (for example Course Information). In Preview / Cover browse layouts (Syllabus and Gallery) they use the notepad cover with note HTML in the blurb column. Creation uses `createAndAssignClassNote` (`src/modules/classNote.ts`); opening is `ZoteroPane.selectItem` / double-click `openNote` so the native note editor is the editor. Membership helpers: `isClassNoteItem` / `isAssignedClassNote` in [`src/utils/items.ts`](../src/utils/items.ts). Those exclude **plugin-managed collection notes** via [`isPluginManagedCollectionNote`](../src/utils/pluginManagedNotes.ts) (syllabus document `zotero-syllabus`, personal reading order `zotero-syllabus-personal-reading-order`, pin-only marker `zotero-syllabus-pinned-collection`) — use that helper anywhere those notes must stay hidden (item columns, lists, publish). Class notes stay off Reading Schedule, Annotation Feed, class folders, print, and publish.

## Pinned (Reading Schedule)

The Reading Schedule UI has a **Pinned** section above the calendar. The library Homepage (Explorer) has a matching **Pinned** shelf (enabled by default; toggleable in shelf settings):

- **Pinned items** — regular items tagged `pinned`. Optional intention = child note tagged `zotero-syllabus-pinned-intention`.
- **Pinned collections** — Syllabus notes tagged `pinned`, or (for non-syllabus collections) a marker note tagged `zotero-syllabus-pinned-collection` + `pinned`.
- **Next up from a pinned syllabus** — the collection’s Syllabus note also has tag `pinned`. The pin always stays on the shelf: first incomplete class assignment in `classOrder` / `itemOrder`, then further reading in `furtherReadingOrder`. Caught-up, empty, or further-reading-only syllabi still display.
- When **Auto-manage a collection for Pinned items** is on (Other settings; default off), a top-level folder named `Pinned` mirrors pinned **items** only (next-up and pinned collections stay in the UI shelves). Independent of the Reading Schedule collection pref.

Pin state is tags only (not syllabus JSON). Shelf order is a per-library pref (`pinnedShelfOrder`). See [`src/modules/pinned.ts`](../src/modules/pinned.ts). Syllabus pages expose pin/unpin next to Print / Lock / Settings. End-user steps: [README — Pinning](../README.md#pinning).

## Gallery page

Display chrome is per view with “Save as default” — see [DISPLAY-PREFS.md](DISPLAY-PREFS.md). Modes: Card, Cover, Annotations, Preview (same cover+sidecar layout as Annotations, with excerpt blurbs), Board (Kanban; see below). An empty collection (not the managed Pinned folder) shows a reading-list empty state (`gallery-empty-title` / `gallery-empty-desc`) instead of a bare “no items” line. End-user steps: [docs — Gallery](https://janbaykara.github.io/zotero-syllabus/how-to/gallery/).

**Personal Reading Order DnD** uses [`src/zotero-dnd`](../src/zotero-dnd/) (chrome-safe `@dnd-kit/abstract`). Gallery uses blue-line indicators; FLIP live-reorder is opt-in. The **Unordered** zone is always shown (empty dashed dropzone when every item is ordered) so items can be delisted by drag. Usage guide: [`src/zotero-dnd/README.md`](../src/zotero-dnd/README.md). Reference UI: [`PersonalOrderGallery.tsx`](../src/modules/PersonalOrderGallery.tsx).

**Gallery Board (Kanban).** `"board"` is the last entry in `GALLERY_LAYOUT_MODES` ([`galleryLayout.ts`](../src/modules/galleryLayout.ts)). It only renders in collection scope on the Gallery page; every other surface that reads the Gallery layout (Syllabus browse, Reading Schedule, Home shelves) maps it through `itemsLayout()` to `cover`, and `coerceSyllabusLayout` rejects it. Column config is a collection-scoped view pref `galleryBoardLanes` (JSON map keyed by collection id; global default `defaultGalleryBoardLanes`, editable as a comma-separated tag list in the prefs pane). Each value is a canonical JSON string `{ source: "tags" | "subcollections", tags: string[], hidden?: string[] }`; `tags` is kept while `source` is `subcollections` so switching back restores the columns, and `hidden` stores hidden lane ids (`unsorted`, `tag:{name}`, `col:{id}`). Subcollection columns are refused (`resolveBoardLanes`) where `shouldCreateSubcollections` is true, i.e. syllabi that manage class folders.

- **Lanes** ([`galleryBoardLanes.ts`](../src/modules/galleryBoardLanes.ts), pure + unit-tested): Unsorted is always first (`unsorted`), then `tag:{name}` or `col:{collectionID}`. Tag mode places an item in the right-most matching lane tag. Subcollection mode places it in the right-most child whose subtree contains it; Unsorted holds items only in the parent.
- **Moves** ([`galleryBoardWrites.ts`](../src/modules/galleryBoardWrites.ts)): one `Zotero.DB.executeTransaction` per drop. Tag mode removes every lane tag and adds the target lane's tag (other tags untouched). Subcollection mode adds the target collection and removes every other collection in the viewed collection's tree (collections outside the tree untouched); Unsorted means the parent.
- **Order** is the Personal Reading Order note: tag mode splices each lane's keys into the parent collection's note (`spliceLaneOrder` replaces the slots the lane already used; extras go after the last slot). Subcollection mode writes each lane to its own subcollection's note (Unsorted → parent). Because PRO notes prune to direct children, an item moved out of a collection loses its position there. Done keys sort to the bottom of a lane.
- **UI** ([`GalleryBoard.tsx`](../src/modules/GalleryBoard.tsx)): `@janbaykara/zotero-dnd` `DndProvider` + `SortableDndTile` cards + `useDroppable` column bodies, blue-line indicators, multi-drag via `resolveDragIds` / co-drag. Columns stay local while writes are pending, the PRO patch is optimistic, and a failed write restores the previous orders and columns (`Zotero.logError`). Read-only libraries render the board without drag or column editing. The compile-time flag `FEATURE_FLAG.HIDE_BOARD_CHECKBOXES` ([`featureFlags.ts`](../src/modules/featureFlags.ts), default `true`) hides reader-mode checkboxes on board cards (`readerMode` is forced off) and omits **Show checkboxes** from the Board's options popover; set it to `false` to restore them.

**Gallery selection** uses `useItemIdentifierSelection({ standardModifiers: true, getOrderedItemIds })` ([`browsePage.tsx`](../src/modules/browsePage.tsx)): click selects one, ⌘-click (macOS) / Ctrl-click toggles, Shift-click selects a range from the anchor in DOM order. Other browse pages keep the legacy Shift-toggle. End-user steps: [docs — Kanban board](https://janbaykara.github.io/zotero-syllabus/how-to/kanban-board/).

**Home (Explorer) tab.** [`ExplorerPage`](../src/modules/ExplorerPage.tsx) is a dedicated tab per library (`TabManager` type `home`, id `syllabus-home-tab-{libraryID}`, root `home-tab-root-{libraryID}`), opened from the `#syllabus-home-tab-button` top-bar button (leftmost of the Syllabus tab buttons) or `Zotero.Syllabus.api.view.openHome(libraryID)`, and gated by the `explorer` optional feature. It is no longer an items-pane view mode: the library root always shows Zotero's items table, and stored `explorer` values in `collectionViewModes` coerce to `collection`. The old `libraryViewModes` pref is unused. Item clicks call `ZoteroPane.selectItem`, which switches back to the library tab.

**Home (Explorer) defaults** (`defaultExplorerShelves` in [`explorerConfig.ts`](../src/modules/explorerConfig.ts)): Pinned → Recently read → Recent annotations → Upcoming deadlines → Watch / Listen → Recently added. Users still on the previous pinned+deadlines-first shipped layout are migrated once via `coerceExplorerShelves`.

**Gallery cover faces** ([`GalleryCover.tsx`](../src/modules/GalleryCover.tsx) + [`galleryCover.css`](../addon/content/galleryCover.css)): type-specific placeholders include journal first-page mockups, sealed-envelope faces for `letter` / `email` (handwritten centred title), binders for report/document/thesis, and notebook covers for class notes. `galleryCover.css` is loaded cache-busted from [`hooks.ts`](../src/hooks.ts) (not `@import`ed from `zoteroPane.css`, which Firefox keeps stale across plugin reloads).

## Gallery notes

Collection-scoped notes on regular items for Gallery / card views. Each note is a **child note** tagged `zotero-syllabus-gallery:{collectionKey}` (collection **key**, not numeric id). Edited via Zotero’s built-in note editor (`ZoteroPane.selectItem`). Shown in Row/card like a reading instruction, beside Cover tiles (span 2), and in the Preview sidecar when there is no excerpt blurb. Display uses the stored note HTML (sanitized), not a plain-text / Markdown conversion. See [`src/modules/galleryNote.ts`](../src/modules/galleryNote.ts). End-user steps: [README — Gallery notes](../README.md#gallery-notes).

## Practical rules

- Do not persist hydrated `classNumber` on assignments; identity is `classId`.
- Do not call `getNote()` from render/hot paths; use the document cache.
- The plugin sandbox often has no `structuredClone`; clone documents with JSON.
- Do not call `mutateCollectionDocument` from inside a class-folder ensure that already runs inside a write (deadlock on the per-collection write queue). Folder create/rename runs in the same write as the note persist; item membership runs after.
- Do not absorb Extra, or create a syllabus note, on a class folder. Reading-list import (Talis, Leganto, KeyLinks, eReserve Plus, BLUEcloud) creates a new top-level collection instead.
- When remapping item merges, never write the syllabus note on the merge/notifier call stack; queue like Extra absorb. Do not treat item `trash` as a merge unless `dc:replaces` names a live survivor.
- **Raw HTML sinks take `SafeHtml`.** Use `htmlProp(…)` for `dangerouslySetInnerHTML` and `setInnerHtml(el, …)` instead of assigning `innerHTML`, both from [`safeHtml.ts`](../src/utils/safeHtml.ts). `SafeHtml` comes from an audited sanitizer (`noteHtmlToDisplayHtml`, `truncateNoteHtmlForPreview`, `proseToDisplayHtml`) or the static icon helper (`svgForPublishHrefKind`). Anything else needs `markSafeHtml(html, source)` with a named reason, so `grep markSafeHtml(` lists every trust decision. The publish viewer marks `share.json` HTML as `publish-payload`. That HTML was sanitized or built by citeproc at publish time, and the publisher uploads their own `index.html` anyway, so sanitizing again in the viewer would not add a security boundary. The curriculum publish page's inline script (`exportCurriculum.ts`) swaps node `innerHTML` between snapshots of our own rendered DOM. It's a string template, so it can't use the helper.
- **Module-level debouncing uses [`timing.ts`](../src/utils/timing.ts).** `debounce(fn, ms)` restarts the wait on each call; `coalesce(fn, ms)` fires once, `ms` after the first call. Both return a callable with `.cancel()`, and `onShutdown` calls `cancelPendingTimers()` so nothing fires into an unloaded plugin. Use `nextFrame(win)` instead of `setTimeout(…, 0)` when you are only waiting for a render to paint. Fixed delays that are part of the UX (tour delay, smooth-scroll suppression, stale deep-link expiry) stay as plain timers with effect cleanup.
- **Native `<select>` does not open in DialogHelper / `openPreactDialog` windows** — the dialog body uses `overflow: hidden`, which clips the OS popup. Use an in-flow listbox/picker (button + role=listbox options) instead. See [`SettingsPage.tsx`](../src/modules/SettingsPage.tsx) (citation style) and [`CollectionShareWizard.tsx`](../src/modules/CollectionShareWizard.tsx) (`PickerRow`).

## Windows and library views (Zotero 11)

Zotero 11 supports multiple main windows and multiple library tabs. Each library tab hosts its own `<library-view>`; non-primary views suffix element IDs with `-<tabID>` and add the base ID as a class.

- Look up library chrome (`zotero-items-toolbar`, `zotero-items-pane-container`, `zotero-items-tree`, `zotero-tb-search`, `zotero-collections-tree`, `zotero-item-pane`) with `getLibraryElement(win, id)` from [`src/utils/zotero.ts`](../src/utils/zotero.ts), not `document.getElementById`. It uses `ZoteroPane.libraryView.getElement` when present and falls back to plain IDs on Zotero 7–10. CSS that targets these elements should match `:is(#id, .id)`.
- Switch to the library with `selectLibraryTab(win)` (`Zotero_Tabs.selectLibraryTab()` on 11). Do not assume the library tab ID is `zotero-pane`.
- The Syllabus custom view mounts in the **active** library view only; `setupPage` moves it when the active view changes (the page key includes the view's toolbar ID). `onLibraryViewLoad` / `onLibraryViewUnload` (bootstrap → `hooks.ts` → `SyllabusManager`) add toolbar chrome to new tabs and tear down a view's custom page when its tab closes.
- Register context menus that may be set up more than once (startup, pref toggles, hot reload) with `ztoolkit.Menu.replace(popup, { id, … })`, which removes the old element first. Register item-pane sections with `registerPaneSection` from [`itemPaneSections.ts`](../src/utils/itemPaneSections.ts), which tracks keys by `paneID` so re-registration replaces the old section and `SyllabusManager.onShutdown` unregisters all of them.
- `MenuManager` registers context menus in every main window. Closing a window that is not the last one only rebinds menus and the tab-change poller to the remaining window; global teardown (`ztoolkit.unregisterAll`) waits for the last window.
- Boolean XUL attributes are presence-based (Firefox 153): set `hidden` / `disabled` / `checked` by adding or removing the attribute, never to `"false"`. Menu icons use `setMenuItemIcon` (sets both `--menuitem-icon` and `list-style-image`).
- No inline `<script>` or `on*=` handlers in chrome documents (Firefox's chrome baseline CSP). Load scripts with `loadSubScriptWithOptions(url, { target, allowUnsafeURL: true })` for `jar:`/`file:` URLs; the prefs pane binds its load hook in [`addon/content/preferencesInit.js`](../addon/content/preferencesInit.js) and the collection picker in [`selectCollectionDialogInit.js`](../addon/content/selectCollectionDialogInit.js).
- `document.ownerGlobal` is `undefined` on Zotero 11, but `ztoolkit.Guide`'s `show(doc)` requires it. Open guides through `showGuide(guide, doc)` in [`guideContent.ts`](../src/modules/guideContent.ts), which falls back to `defaultView`.

Developer notes: [Zotero 11 for developers](https://www.zotero.org/support/dev/zotero_11_for_developers).

## Workspace packages

Shared chrome libraries live under [`packages/`](../packages/README.md) and are consumed with `workspace:*` (TypeScript source; esbuild bundles them into the XPI). Docs site: [Workspace packages](https://janbaykara.github.io/zotero-syllabus/developers/packages/). Index and per-package READMEs: [`packages/README.md`](../packages/README.md).

| Package                             | Purpose                                                        |
| ----------------------------------- | -------------------------------------------------------------- |
| `@janbaykara/zotero-jotai-state`    | Prefs/Notifier subscribe + `atomFromExternal`                  |
| `@janbaykara/zotero-cache`          | Notifier-invalidated item/collection/pref LRU                  |
| `@janbaykara/zotero-annotations`    | Annotation color/tag/batch/highlight utils                     |
| `@janbaykara/zotero-os-file-drop`   | OS file/URL drop (core + `/preact`)                            |
| `@janbaykara/zotero-chrome`         | Typed chrome content/skin URLs, window features, XUL, tags-box |
| `@janbaykara/zotero-csl`            | CSL styles + bibliography                                      |
| `@janbaykara/zotero-dnd`            | Chrome DnD (core + `/preact`)                                  |
| `@janbaykara/zotero-preact`         | Preact roots, tabs, dialogs                                    |
| `@janbaykara/zotero-tailwind-theme` | Tailwind `@theme` → Zotero CSS tokens                          |

Only `@janbaykara/zotero-preact` needs host wiring ([`configurePackages.ts`](../src/utils/configurePackages.ts)); other packages use `Zotero` or call-site options. Scaffold watches `packages/` alongside `src` / `addon`.

## Shared data layer (Jotai)

Preact roots (Syllabus, ItemPane, Gallery, Explorer, tabs) share one Jotai **default store**. Do not wrap `renderComponent` trees in `<Provider>` — that isolates roots. Jotai also parks that store on `globalThis.__JOTAI_DEFAULT_STORE__`, which outlives a plugin reload; `onShutdown` deletes it so the next instance does not keep the old store alive or hit Jotai's multiple-instance `console.warn` (there is no `console` in the plugin sandbox).

- **External truth** (Zotero selection, prefs, syllabus notes, explorer queries, pinned shelf, subcollection trees, personal reading order) → [`atomFromExternal` / `atomFamilyFromExternal`](../packages/zotero-jotai-state/src/jotaiExternal.ts) from `@janbaykara/zotero-jotai-state` with `onMount` subscribe (`atomFamily` from [`jotai-family`](https://github.com/jotaijs/jotai-family), not `jotai/utils`). Coerced string prefs use [`createCoercedPrefHooks`](../src/modules/react-zotero-sync/coercedPref.ts). Domain sources stay under [`src/modules/react-zotero-sync/`](../src/modules/react-zotero-sync/).
- **Plugin UI truth** (syllabus assignment identifiers, …) → plain `atom`; set via hooks / `getDefaultStore()`.
- **Entity state as atoms (preferred).** Where possible, represent Zotero entity state with a Jotai atom (usually `atomFamilyFromExternal` keyed by item id, collection id, class number, …) and a hook that returns that value. Examples: [`useClassReadingDone`, `useItemReadingDone`, `useAssignmentReadingDone`, `usePersonalReadingOrderKeys` / `usePersonalReadingDoneKeys`](../src/modules/react-zotero-sync/personalReadingOrder.ts) (tiles and cards re-render only when their own done flag or key list changes), [`useIsPinnedItem`](../src/modules/react-zotero-sync/pinned.ts), [`useCollectionSyllabusDocument` / `useCollectionHasSyllabus`](../src/modules/react-zotero-sync/collectionDocument.ts) (the syllabus document for a collection, compared by snapshot string), and the curriculum node hooks [`useOrderedCollectionItems` / `useCurriculumCollectionFacts`](../src/modules/react-zotero-sync/curriculum.ts). Do **not** have components `void usePersonalReadingOrderGeneration()` (or similar) and then call an imperative getter — that over-invalidates and hides the dependency. Generation counters / domain buses remain fine **inside** atom `subscribe` callbacks; UI call sites should read the entity atom.
- **Optimistic entity writes (flipside of entity atoms).** User gestures that mutate plugin-owned note documents should update the in-memory cache and notify subscribers **before** awaiting the Zotero note save, so entity atoms re-render immediately. Pattern: sync `patch*Optimistic(collection, mutator)` → async `mutate*` with the same absolute mutator (idempotent under the write queue). Syllabus: [`patchCollectionDocumentOptimistic`](../src/modules/syllabusNote.ts) (DnD order / assignments), including [`placeAssignmentsInClassOrder`](../src/modules/syllabus.ts) which patches root `itemOrder`, section `itemOrder`s, and assignment `sectionId`s in one optimistic write so drops do not flash through class root before landing in a section. Personal Reading Order: [`patchPersonalReadingOrderOptimistic`](../src/modules/personalReadingOrder.ts) via `setItemReadingDone` / `setAssignmentReadingDone` / `setClassReadingDone`. Avoid awaiting unrelated work (e.g. `ensureClass` note writes) before the optimistic PRO patch when a sync class id is already available.
- Do **not** add new `useSyncExternalStore` / `useState`+Notifier mirrors in components — wrap Notifier/Prefs in `@janbaykara/zotero-jotai-state`.
- Pref observers: `subscribePref` / `subscribePrefs` from that package, or [`subscribePluginPref`](../src/utils/prefs.ts) — do not call `Zotero.Prefs.registerObserver` directly.
- Public hooks stay the call-site API; Notifier/`subscribe*` wiring lives inside atom `subscribe` callbacks (or domain buses like `syllabusNote` / `pinned` that those callbacks attach to).

Esbuild aliases `react` / `react-dom` to `preact/compat` so Jotai bundles against Preact.

JSX uses the **automatic runtime** (`tsconfig.json` `"jsx": "react-jsx"`, `"jsxImportSource": "preact"`; both esbuild entries in [`zotero-plugin.config.ts`](../zotero-plugin.config.ts) use `jsx: "automatic"`). `.tsx` files do not import `h` / `Fragment` for JSX — use `<>…</>` for fragments and import `Fragment` only when it needs a `key`. Import `h` only for direct `h(Component, props)` calls (e.g. `renderComponent` call sites). Global XUL/custom-element JSX intrinsics are declared in [`typings/preact.d.ts`](../typings/preact.d.ts).

## Localization

User-visible UI copy lives in Mozilla Fluent files under [`addon/locale/`](../addon/locale/). Zotero picks the folder that matches the app language (`de`, `pt-BR`, `es-ES`, `fr-FR`, `ar`, …). Missing strings fall back to `en-US`.

**Never hardcode labels, placeholders, tooltips, aria-text, menus, empty states, or progress copy.** Add a kebab-case key to `addon/locale/en-US/addon.ftl` (the bundle `getString` loads), copy that key into **every** other locale folder, then look it up:

```ts
getString("page-lock");
getString("page-add-class", { args: { nomenclature, number } });
```

That works in Preact TSX (render, `title`, `placeholder`, `aria-label`) and in plain TS. Call `getString` at use/render time, not at module load — `initLocale()` in [`src/utils/locale.ts`](../src/utils/locale.ts) has not run yet.

Prefs XHTML uses `data-l10n-id` against `preferences.ftl`. Keep `{ $vars }` and Fluent attributes (`.label`) unchanged when translating.

Do **not** localize stored library identifiers: syllabus note title prefix `Syllabus` / `Syllabus document` (H1 `Syllabus document - {collection name}`), personal reading-order note title prefix `Personal Reading Order` / `Personal reading order` (H1 `Personal reading order - {collection name}`), managed collection `Reading Schedule`, managed top-level folder `Pinned`, playground `Syllabus Tour`, tags `zotero-syllabus` / `zotero-syllabus-personal-reading-order` / `pinned` / `zotero-syllabus-pinned-intention` / `zotero-syllabus-pinned-collection` / `zotero-syllabus-gallery:{collectionKey}`, or the “Plugin data (do not edit)” note heading. Display chrome for those concepts still goes through Fluent. The product name **Zotero Syllabus** is not translated.

## Reading-list connectors

On startup (Zotero 8+), the plugin installs Connector translators from [`addon/content/translators/`](../addon/content/translators/) via [`src/utils/translator.ts`](../src/utils/translator.ts) (`Zotero.Translators.save`, priority 320, type 4). Saving a list POSTs syllabus JSON to `/syllabus/setTalisMetadata` (alias `/syllabus/setReadingListMetadata`) and any downloaded files to `/syllabus/stashReadingListFile`. These paths (plus the `/syllabus/hello` probe) live in one `ENDPOINT_PATHS` constant in [`src/hooks.ts`](../src/hooks.ts) and are mounted through the typed `registerEndpoint` helper in [`src/utils/localEndpoints.ts`](../src/utils/localEndpoints.ts) (request `data` is `unknown`, so validate it). `onShutdown` deletes each path from `Zotero.Server.Endpoints` so a reload or uninstall never leaves handlers pointing at unloaded code. Items are tagged with `libraryCatalog` (`Talis Aspire`, `Ex Libris Leganto`, `KeyLinks`, `eReserve Plus`, or `BLUEcloud Course Lists`) plus Extra `syllabus: {…}`. `absorbSyllabusExtraFromItems` then moves them into a **new top-level collection** and attaches stashed PDFs/EPUBs before **Find Available PDFs**.

| Translator file                    | `libraryCatalog`         |
| ---------------------------------- | ------------------------ |
| `tails-aspire-custom.js`           | `Talis Aspire`           |
| `leganto-custom.js`                | `Ex Libris Leganto`      |
| `keylinks-custom.js`               | `KeyLinks`               |
| `ereserve-plus-custom.js`          | `eReserve Plus`          |
| `bluecloud-course-lists-custom.js` | `BLUEcloud Course Lists` |

Gated by `FEATURE_FLAG.TALIS_METADATA` in [`src/modules/featureFlags.ts`](../src/modules/featureFlags.ts). End-user behaviour is in the [README import section](../README.md#import-a-reading-list).

## Highlight Descriptions

Soft read-only integration with [paulMrG2/zotero-highlight-descriptions](https://github.com/paulMrG2/zotero-highlight-descriptions) (same pattern as [`src/zotero-reading-list/compat.ts`](../src/zotero-reading-list/compat.ts) for Reading List status). Syllabus does **not** own colour names, prefs UI, or reader popup labelling — when HD is installed we surface its labels on our swatches; when it is not, tooltips stay hex.

| Piece        | Detail                                                                                                                                                                                                                                                                                                             |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Prefs        | `extensions.highlightdescriptions.color_{hexWithoutHash}` (e.g. `color_ffd400`). Defaults come from HD’s `prefs.js` once that plugin is installed.                                                                                                                                                                 |
| Reader       | `getHighlightColorDescription` in [`src/highlight-descriptions/compat.ts`](../src/highlight-descriptions/compat.ts) via `getCachedPref`                                                                                                                                                                            |
| Surfaces     | [`AnnotationColorFilter.tsx`](../src/modules/AnnotationColorFilter.tsx) (filter), [`AnnotationBatchBar.tsx`](../src/modules/AnnotationBatchBar.tsx) (batch recolour). When any HD label exists, swatches become labeled rows (swatch + name); otherwise compact colour-only chips with hex `title` / `aria-label`. |
| Absent label | Missing pref, blank, or HD’s gray default `"-"` → treat as unlabeled; if the group is in labeled mode, that chip still shows the hex as text                                                                                                                                                                       |
| Tests        | [`test/highlightDescriptionsCompat.test.ts`](../test/highlightDescriptionsCompat.test.ts)                                                                                                                                                                                                                          |

Out of scope: duplicating HD’s editor, grouping colours under one name, reordering from `color_order`, or injecting into the Zotero reader. Uninstalling HD clears its prefs (per that plugin), so Syllabus falls back to compact swatches automatically. End-user note: [README Annotation Feed](../README.md#annotation-feed); display-prefs mention: [DISPLAY-PREFS.md](DISPLAY-PREFS.md).

## Cloud publish

Optional feature: from Syllabus or Gallery, a user can **Publish online** a collection as a public page plus attachment files on shared Cloudflare infrastructure. One URL per collection (`/u/{userId}/{libraryId}/{collectionKey}/`); republish overwrites (syllabus ↔ reading list). Recipients open the link without Zotero. This does **not** use Zotero group file sharing (public groups never expose attachments). Item `url` fields in the library are never rewritten.

Operator setup detail (commands, secrets, smoke tests) lives in [`cloud/README.md`](../cloud/README.md). This section is the architecture overview and first-time checklist for maintainers.

### How it works

```
  Zotero desktop plugin                Cloudflare
  ┌─────────────────────┐              ┌──────────────────────────────────┐
  │ Publish online…     │──start/poll──│ Worker (only R2 credentials)     │
  │ (OAuth if needed)   │──PUT objects─│  · Zotero OAuth 1.0a (identity)  │
  │ JWT in plugin prefs │              │  · JWT mint / verify             │
  └─────────┬───────────┘              │  · Forced users/{id}/… prefixes  │
            │ opens browser            │  · Quota via KV usage counters   │
            ▼                          │  · Public GET /u/…               │
     zotero.org OAuth ────────────────►│                                  │
                                       │ Private R2 bucket                │
                                       └──────────────────────────────────┘
```

**Trust boundary.** The plugin is untrusted (reverse-engineerable). It never holds R2 or Zotero OAuth client secrets. It holds only a short-ish-lived **JWT** (`sub` = Zotero `userID`) after OAuth. The Worker is the sole enforcer of identity, object keys, and storage quota. Assume attackers call the Worker API with curl.

**Auth.** Choosing **Publish online…** confirms copyright, then if there is no stored JWT runs Zotero OAuth automatically: `POST /auth/zotero/start` → open `zotero.org/oauth/authorize` (with `identity=1`, so we get a userID without creating a long-lived Zotero library API key) → callback on the Worker → plugin polls `/auth/zotero/poll` for the JWT. There is no separate sign-in menu item. OAuth client key/secret exist only as Worker secrets.

**Object layout** (deterministic; overwrite on republish; no syllabus database):

```text
# Collection page artifacts (syllabus or Gallery reading list)
users/{zoteroUserId}/syllabi/{libraryID}/{collectionKey}/index.html
users/{zoteroUserId}/syllabi/{libraryID}/{collectionKey}/share.json
users/{zoteroUserId}/syllabi/{libraryID}/{collectionKey}/viewer.js
users/{zoteroUserId}/syllabi/{libraryID}/{collectionKey}/viewer.css
users/{zoteroUserId}/syllabi/{libraryID}/{collectionKey}/itemKeys.json
users/{zoteroUserId}/syllabi/{libraryID}/{collectionKey}/bibliography.{ris,bib,rdf}
users/{zoteroUserId}/syllabi/{libraryID}/{collectionKey}/og-image.jpg

# Shared per-item file store (+ optional individual cover page)
users/{zoteroUserId}/items/{libraryID}/{itemKey}/files/{attachmentKey}.{ext}
users/{zoteroUserId}/items/{libraryID}/{itemKey}/refs.json
users/{zoteroUserId}/items/{libraryID}/{itemKey}/index.html   # Share via URL only
```

The Worker ignores any client-supplied owner and forces `users/{jwt.sub}/…`. Path traversal and keys outside that prefix are rejected. `refs.json` tracks which published syllabi (`syllabi: collectionKey[]`) and whether an item cover page (`page`) still need the shared files; it is not served publicly.

**Publish pipeline (plugin).** Shared wizard ([`openCollectionShareDialog.tsx`](../src/modules/openCollectionShareDialog.tsx)): kind (syllabus / gallery; default from the page or collection view mode) → view settings (layout including Cover/Card/Preview/Annotations for both kinds; seeded from current prefs) with **include attachments** (default on) and annotations opt-in; bibliography is always generated and shown at the bottom of the public page. Public pages are always interactive (`share.json` `interactive: true`); recipients change layout/sort via header **⋯** (and citation **Downloads**) popovers. Tag group-by can toggle automatic (type-1) tags; default off. Share item tags are `{ tag, automatic? }` (plugin-owned tags omitted). `share.json` also carries `itemTypeIcons` (itemType → SVG data-URI) so Card **row** / **standard** density can show Zotero item-type icons; **expanded** still uses cover art. Group-by-type section headings reuse those icons. Each share item may include a CSL `citation` string (collection style / Quick Copy). Card densities all show title + author · year on one line; **standard** / **expanded** also show a citation line below (row omits it). Preview mirrors Annotations’ vertical cover+sidecar rows (blurbs from `abstract`; items without abstract fall into a cover grid). Cover keeps the gallery tile grid. Syllabus `classes[]` include per-class `description` (shown under each class heading) and optional `itemOrder` (assignment ids from in-app DnD; the public viewer sorts each class by that list). Assignment `priority` is the **display label** resolved from the syllabus note’s priorities at publish (not the stored `custom-…` id). Collection and class descriptions are Markdown rendered to HTML at publish (`proseToDisplayHtml`). Card layout also shows floating-right `openers` (PDF / EPUB / URL) using the same Zotero attachment glyphs as in-app cards. No second “confirm publish” dialog after the wizard. [`publishCollectionToCloud`](../src/utils/publishCollection.ts) builds [`share.json`](../src/utils/sharePayload.ts) from library data ([`buildCollectionShare.ts`](../src/utils/buildCollectionShare.ts)); **never** includes reader-mode checkboxes, done/read status, or Gallery notes (personal/local-only). Uploads the chrome-free viewer bundle ([`src/publish-viewer/`](../src/publish-viewer/); cover art reuses [`addon/content/galleryCover.css`](../addon/content/galleryCover.css) via [`loadPublishViewerAssets.ts`](../src/utils/loadPublishViewerAssets.ts)), optional **local file** attachments into the **shared item prefix** (linked-URL bookmarks and missing files are skipped; title clicks fall back to the item URL / DOI), bibliography / og-image / `itemKeys.json`, and an `index.html` shell. Upload progress is counted **per item** (not per file). `index.html` customMetadata includes `shareKind` (`syllabus`|`gallery`) and `annotations` (`y`|`n`). Last wizard choices persist in prefs `publishShareOptions`. Entry points: Syllabus/Gallery print menu ([`CollectionSaveFormatMenu`](../src/modules/CollectionSaveFormatMenu.tsx)), and collection context menu **Share via URL** ([`shareCollectionViaUrl.ts`](../src/utils/shareCollectionViaUrl.ts)). Local print/export uses [`printSyllabus.ts`](../src/utils/printSyllabus.ts) / [`exportGalleryCollection.ts`](../src/utils/exportGalleryCollection.ts). Share URL:

```text
https://<worker>/u/{zoteroUserId}/{libraryID}/{collectionKey}/
```

Public GETs set `Content-Security-Policy: frame-ancestors *` (and CORS `*`) so embeds in Obsidian/Notion/LMS iframes are not blocked by framing policy. Unpublished prefixes still 404.

**Zotero Connector.** Collection `index.html` inlines COinS (`span.Z3988`) extracted from the CSL bibliography into a hidden `#zotero-coins` block so the Connector can multi-detect items before the SPA hydrates (same as pre-share.json static publish). The viewer also dispatches `ZoteroItemUpdated` after mount. Item share pages emit Highwire Press `citation_*` meta tags plus COinS ([`zoteroCoins.ts`](../src/utils/zoteroCoins.ts)).

**Item share.** Right-click → **Share via URL** ([`shareItemViaUrl.ts`](../src/utils/shareItemViaUrl.ts) / [`publishItem.ts`](../src/utils/publishItem.ts)) uploads all local file attachments into the same item prefix (fingerprint skip if a syllabus already published the PDF), sets `refs.page`, and writes a cover page (same Gallery cover treatments / `galleryCover.css` as collection share) at:

```text
https://<worker>/u/{zoteroUserId}/{libraryID}/item/{itemKey}/
```

Each Share / Sync confirm offers an **Include annotations** checkbox (default off). When checked, the cover page embeds that item’s annotations in Annotation Feed style (location order via `annotationSortIndex`, Copy / Copy all with prefs baked at publish time) in [`itemShareHtml.ts`](../src/utils/itemShareHtml.ts). Area / ink annotations include their Zotero cache PNG (`Zotero.Annotations.getCacheImagePath`) as a data URL when present — same images the Annotation Feed shows inline via `imageSrc` on `MyAnnotationStreamEntry`.

Annotation Feed isolation (single parent work) is a Jotai atom (`myAnnotationsParentItemIdAtom` in [`myAnnotationsIsolation.ts`](../src/modules/myAnnotationsIsolation.ts)); `openMyAnnotations(libraryID, parentItemId?)`, the item context menu **Open annotation feed**, and clicking a cover in the library feed set it (before selecting the tab when opened externally). Isolated mode loads via `annotationsStreamForParent` instead of the library-wide paginated stream. The left-hand date outline (`AnnotationTimelineRail`) collapses via a floating control (hides the outline only; the three-column layout stays); expanded/collapsed is session UI state only (not a pref).

**Annotation Feed saved views** (`extensions.zotero.syllabus.myAnnotationsViews`) are a JSON array of named snapshots (`id`, `name`, `order`, `quoteOrder`, `colorFilter`, `tagFilter`) in [`myAnnotationsViews.ts`](../src/modules/myAnnotationsViews.ts). Applying a view writes the live feed prefs (`myAnnotationsOrder`, `annotationsQuoteOrder`, colour/tag maps keyed `feed`) so the ⋯ menu stays in sync. UI: [`MyAnnotationsSavedViews.tsx`](../src/modules/MyAnnotationsSavedViews.tsx). End-user steps: [Annotation Feed — Saved views](https://janbaykara.github.io/zotero-syllabus/how-to/annotation-feed/#saved-views).

**Unpublish.** Banner **Unpublish** calls `DELETE /v1/syllabus`, which wipes the syllabus prefix, removes that collection from each listed item’s `refs.json`, and **deletes the item prefix** when no item URL remains (`page: false`) and no other syllabus refs it. **Unpublish shared URL** on the item menu clears the cover page and deletes files only when no syllabus still references the item. Local prefs: `publishUrls`, `publishShareOptions`, `publishItemUrls` (curriculum maps: `publishCurriculumUrls`; see [Curriculum maps](#curriculum-maps)).

**Quota.** R2 has no per-prefix caps. The Worker tracks `usage:{userId}` in KV, measures actual upload bytes, and rejects when projected usage exceeds the **effective** quota: optional KV override `quota:{userId}` (positive byte string), otherwise `USER_QUOTA_BYTES` (default 200 MB). `GET /v1/me` returns the same effective `quotaBytes`. Set a Cloudflare **billing alert / spend limit** on the account as a backstop; that does not replace per-user quotas in the product.

**Publish abort rollback.** Collection and item publish track objects that did not exist remotely before the session ([`publishSessionRollback.ts`](../src/utils/publishSessionRollback.ts)). If the run fails before a successful `index.html` commit (including `quota_exceeded` mid-attachment upload), the plugin best-effort deletes those new objects and reverses newly added syllabus/item-page refs so partial uploads do not remain as orphan storage. Paths that already existed (fingerprint skip or overwrite) are left alone. Admin **Orphan storage** remains the backstop for interrupted sessions that never rolled back.

**Publish errors (UI).** [`formatPublishError`](../src/utils/formatPublishError.ts) maps Worker / plugin codes (`quota_exceeded`, `object_too_large`, auth/network/HTTP, …) to Fluent strings; unknown failures append a short sanitized detail for bug reports. Used by [`runCollectionPublish`](../src/utils/runCollectionPublish.ts) and [`shareItemViaUrl`](../src/utils/shareItemViaUrl.ts) (ProgressWindow + alert; collection banner shows the same message without truncating).

**Admin dashboard.** Optional secret-gated HTML at `GET /admin?key=<ADMIN_DASHBOARD_SECRET>` (Worker secret). Scans R2 for published **collections** and **Share via URL** item pages (`index.html` under each prefix), with a **Users** summary (used vs effective quota from KV `usage:{userId}` — same as `/v1/me` / prefs — plus share counts, orphan bytes, and override badge) and per-user sections: share tables plus **Orphan storage** (item prefixes verified unused — no `index.html`, not in any live syllabus `itemKeys.json` or `share.json`, and `refs.page` is not set; leftovers from republish / incomplete GC; **Delete** → `DELETE /admin/orphan` re-checks the same guards then wipes the prefix). Share tables: **User** (Zotero user id), **Type** (Syllabus / Reading list / Item), title, a **Metadata** column (collection: course code · institution; item: item type — from `index.html` customMetadata via per-object `head`, including `shareKind` and `dev=y` for development-plugin publishes), and an **Annotations** column (checkbox when included, — when not); titles link to the public page. Syllabus **Size** / file counts include referenced item-prefix attachments (via `itemKeys.json`), not only chrome under the syllabus folder; item share rows use that item’s full prefix. Each user section can **Set quota** (MB → `PUT /admin/quota`) or **Reset to default** (`DELETE /admin/quota`, clears `quota:{userId}`). **Dev** rows (development-plugin publishes) get a dedicated Dev column and amber title links; they are excluded from chart bar heights and 30-day header totals but still appear in chart tooltips with a Dev badge (row-level counts still show). Row checkboxes and a sticky **Delete selected** bar support bulk unpublish (client loops the same admin DELETE endpoints); single-row **Delete** remains. Deleting a collection calls `DELETE /admin/syllabus?key=&userId=&libraryId=&collectionKey=` (same R2 wipe as plugin Unpublish); deleting an item calls `DELETE /admin/item?key=&userId=&libraryId=&itemKey=` (same as plugin Unpublish shared URL). Successful public `GET`s of `index.html`, `files/*`, and `bibliography.{ris,bib,rdf}` are written to Workers Analytics Engine (`syllabus_views`; item hits use blob4 `item/{itemKey}`); with `CF_ACCOUNT_ID` + `CF_ANALYTICS_API_TOKEN` (Account Analytics Read) the dashboard also shows last-30-day page views, file downloads, citation exports, and a daily chart whose hover labels are `{userId} · Type: title`. Header **Docs site analytics** links out to Cloudflare Web Analytics for the GitHub Pages docs site. Unset or wrong admin key → 404.

**Publish UI state.** Banner status (auth / preparing / uploading / done / error) lives in per-target Jotai atoms in [`publishState.ts`](../src/modules/react-zotero-sync/publishState.ts), keyed `collection:{id}` or `curriculum:{libraryID}/{noteKey}`; the public link mirrors the `publishUrls` / `publishCurriculumUrls` prefs. Pages pass `publishStatusSetter(key)` to the runners, so a publish keeps reporting to its own collection or map after the user navigates away, and returning shows its live, finished or failed state until dismissed. `onShutdown` clears the families and drops late writes from publishes still running in the unloading instance. The context-menu **Share via URL** flow reports through ProgressWindow only.

**UI entry.** Syllabus printer / save menu ([`CollectionSaveFormatMenu`](../src/modules/CollectionSaveFormatMenu.tsx)): local export formats or **Publish online…**. Gallery header uses a globe that opens publish only (same share wizard). Collection context menu **Share via URL** ([`shareCollectionViaUrl.ts`](../src/utils/shareCollectionViaUrl.ts)). Status banner (`PublishStatusBanner`) is never inline: Syllabus, Gallery and curriculum all render it in the [`PublishStatusPopover`](../src/modules/PublishStatusPopover.tsx) globe popover. The globe is purple while a link exists or a publish is in flight, on a faint purple circle (`bg-publish`) while the link is live. Gallery passes `onPublish`, so its globe is always shown and starts the wizard while idle; Syllabus and curriculum show it only once there is something to report. Banner contents: public link, **Sync changes** (reuses `publishShareOptions` only when that stored kind matches the current Syllabus/Gallery page; otherwise reopens the wizard), **Unpublish**. Item context menu and item pane **Share online** section ([`ItemSharePane.tsx`](../src/modules/ItemSharePane.tsx)): **Share via URL** / copy / open / **Sync changes** / **Unpublish**. Collection URL in prefs `publishUrls`; item URL on Extra `Zotero Syllabus URL` and `publishItemUrls`. Prefs: `publishApiBaseUrl`, `publishJwt`, `publishUserId`, `publishJwtExpiresAt`, `publishUrls`, `publishShareOptions`, `publishItemUrls`, `publishCurriculumUrls` (see [`addon/prefs.js`](../addon/prefs.js)). Preferences → Zotero Syllabus shows a **Publish online** card with storage usage vs effective quota from `GET /v1/me` when a publish session exists.

### First-time cloud setup

Do this once before Publish works in a build you ship (or for local staging).

1. **Cloudflare account** — Prefer a dedicated account. Enable Workers, R2, Workers KV, and (for admin view analytics) [Analytics Engine](https://dash.cloudflare.com/?to=/:account/workers/analytics-engine) — without it, deploy fails with wrangler code **10089**. Set a billing spending alert (and hard limit if available).
2. **R2 bucket** — Create a **private** bucket (e.g. `zotero-syllabus-publish`). Do not enable public bucket access; the Worker serves reads.
3. **KV namespace** — Create one for usage counters and OAuth state (e.g. `SYLLABUS_USAGE`). Put its id in [`cloud/wrangler.toml`](../cloud/wrangler.toml).
4. **Deploy the Worker** from `cloud/`: `pnpm install`, set `PUBLIC_BASE_URL` / quota vars in `wrangler.toml`, then:
   ```bash
   npx wrangler secret put JWT_SECRET
   npx wrangler secret put ZOTERO_OAUTH_CLIENT_KEY
   npx wrangler secret put ZOTERO_OAUTH_CLIENT_SECRET
   # Optional ops dashboard: /admin?key=…
   npx wrangler secret put ADMIN_DASHBOARD_SECRET
   # Optional: admin page views / file / citation downloads (Analytics Engine SQL)
   npx wrangler secret put CF_ACCOUNT_ID
   npx wrangler secret put CF_ANALYTICS_API_TOKEN
   npx wrangler deploy
   ```
   Confirm `GET /health` returns `{"ok":true}`. See [`cloud/README.md`](../cloud/README.md) for where to copy the account id and create the Analytics API token.
5. **Zotero OAuth app** — Register at [zotero.org/oauth/apps](https://www.zotero.org/oauth/apps). Callback: `https://<your-worker>/auth/zotero/callback`. Client key/secret → Worker secrets only (never the XPI or git).
6. **Point the plugin** — Set `extensions.zotero.syllabus.publishApiBaseUrl` (or the default in `addon/prefs.js`) to the Worker origin. Replace the shipped `…REPLACE.workers.dev` placeholder; until then the UI reports publish as unconfigured.
7. **Smoke test** — Publish a small syllabus with one PDF (OAuth opens automatically if needed) → open `/u/…/` in a private window → confirm a second Zotero account cannot write under the first user’s prefix → confirm over-quota fails cleanly.

Full command list and API table: [`cloud/README.md`](../cloud/README.md).

## Public JS API

Other plugins access Syllabus through **`Zotero.Syllabus.api`** (same pattern as Better Notes). The facade lives in [`src/api.ts`](../src/api.ts) (`syllabusApi` / `SyllabusApi`) and is attached on the Addon instance in [`src/addon.ts`](../src/addon.ts). Callers should `await Zotero.Syllabus.api.whenReady()` before reading or writing.

**Generated reference:** the docs site builds a single **Reference → API** page from those typings via [`starlight-typedoc`](https://starlight-typedoc.vercel.app/) ([`website/astro.config.mjs`](../website/astro.config.mjs) → output `api/`; intro + example live in the `syllabusApi` JSDoc in [`src/api.ts`](../src/api.ts)). Preview: https://janbaykara.github.io/zotero-syllabus/api/variables/syllabusapi/. End-user-facing summary: [README § API](../README.md#api).

**Docs analytics:** Cloudflare Web Analytics (JS beacon) is injected from `PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN` during the docs site build. CI maps the repo secret `CLOUDFLARE_WEB_ANALYTICS_TOKEN`. Setup: [`website/README.md`](../website/README.md#cloudflare-web-analytics).

## Local development

Requires Zotero 7+ (8–11 recommended), Node.js LTS, Git, and pnpm. Built on the [Zotero Plugin Template](https://github.com/windingwind/zotero-plugin-template).

```bash
git clone https://github.com/janbaykara/zotero-syllabus.git
cd zotero-syllabus
pnpm install
cp .env.example .env   # set your Zotero installation path
pnpm start
```

| Command                            | Purpose                                                                |
| ---------------------------------- | ---------------------------------------------------------------------- |
| `pnpm start`                       | Run in development mode                                                |
| `pnpm run build`                   | Production build (includes `lint:check`, `tsc` for `src/` and `test/`) |
| `pnpm test`                        | Mocha suite in Zotero (`test/` + `packages/*/test`)                    |
| `pnpm test:unit`                   | Vitest in plain Node (`packages/*/test-unit`, no Zotero needed)        |
| `pnpm run lint:check` / `lint:fix` | Format and lint (same rules as CI)                                     |
| `pnpm release patch --yes`         | Bump, commit, tag, and push a release (CI publishes)                   |

Test files are type-checked too: [`test/tsconfig.json`](../test/tsconfig.json) covers `test/` and `packages/*/test` with Mocha types (`pnpm tsc -p test --noEmit`, run by `pnpm run build`). [`test/cloudflareGlobals.d.ts`](../test/cloudflareGlobals.d.ts) stubs the Worker bindings that `cloud/src` modules reference, because `@cloudflare/workers-types` is only installed under `cloud/`.

CI ([`.github/workflows/ci.yml`](../.github/workflows/ci.yml)) is one `build-and-test` job: `pnpm run build` (lint + type-checks + production bundle, uploaded as the `build-result` artifact), then `pnpm test:unit`, then `pnpm test`. `zotero-plugin test` always rebuilds the plugin in test mode, so it cannot reuse the production artifact.

Use **pnpm** only (`packageManager` + `pnpm-lock.yaml`). After pulling dependency changes, run `pnpm install` so local `lint:fix` / `lint:check` match CI. Do not commit `package-lock.json`.

The esbuild banner in [`zotero-plugin.config.ts`](../zotero-plugin.config.ts) installs bare `AbortController` / `AbortSignal` / `queueMicrotask` before the bundle runs. `@dnd-kit/abstract` evaluates `class ActivationController extends AbortController` at load time, and the `loadSubScript` sandbox has no window globals — without the banner (including its polyfill fallback), startup fails with `class heritage AbortController is not an object or null`.

## Project structure

`SyllabusManager` stays the public surface that other modules and [`src/api.ts`](../src/api.ts) call. Menus, item-pane sections, change hooks and tab-bar chrome live in their own `syllabus*.ts` modules as plain functions. The class re-exposes them as statics (`static setupContextMenuPinned = setupContextMenuPinned`). Those modules call each other through `SyllabusManager.*` rather than directly, so stubs on the class still apply. Only use function declarations for anything aliased this way: the modules import `SyllabusManager` back, and only hoisted declarations are safe in that cycle.

```
src/
├── addon.ts
├── api.ts                       # Public Zotero.Syllabus.api facade
├── hooks.ts
├── index.ts
├── modules/
│   ├── syllabus.ts              # SyllabusManager: lifecycle, view modes, document API
│   ├── syllabusMenus.ts         # Item / collection context menus
│   ├── syllabusPaneSections.ts  # Item pane sections
│   ├── syllabusNotifier.ts      # Notifier + item/class/collection change hooks
│   ├── syllabusTabBar.ts        # Top tab-bar buttons and tab icon patches
│   ├── syllabusNote.ts          # Collection note: parse/save + in-memory cache
│   ├── classSubcollections.ts   # One-way class folders
│   ├── migratePrefsToNotes.ts   # Legacy collectionMetadata → notes
│   ├── SyllabusPage.tsx         # Syllabus (and class-folder) view; Publish menu
│   └── ReadingSchedule.tsx
└── utils/
    ├── schemas.ts               # CollectionSyllabusDocument and related types
    ├── prefs.ts                 # UI / plugin prefs (incl. publish JWT)
    ├── publishAuth.ts           # Zotero OAuth start/poll + Worker uploads
    ├── publishSyllabus.ts       # Build static tree and publish
    └── cache.ts
cloud/                           # Cloudflare Worker (R2 + KV + OAuth)
├── README.md                    # Operator setup and API
├── wrangler.toml
└── src/
```

## References

- `zotero-plugin-toolkit`
  - README: https://github.com/windingwind/zotero-plugin-toolkit
  - Docs: https://windingwind.github.io/zotero-plugin-toolkit/
- Zotero 7 plugin development guide: https://gist.github.com/EwoutH/04c8df5a97963b5b46cec9f392ceb103#file-zotero_7_plugin_dev_guide-md
- Zotero 7 plugin technical notes: https://www.zotero.org/support/dev/zotero_7_for_developers#plugin_changes
- Zotero 10 plugin technical notes: https://www.zotero.org/support/dev/zotero_10_for_developers
- Zotero 11 plugin technical notes: https://www.zotero.org/support/dev/zotero_11_for_developers
- https://www.zotero.org/support/kb/connector_zotero_unavailable
- Translator code API: https://github.com/zotero/translators/blob/master/index.d.ts
- Zotero Web API OAuth: https://www.zotero.org/support/dev/web_api/v3/oauth
- Cloudflare Workers / R2 / KV: https://developers.cloudflare.com/workers/
- Zotero server code: https://github.com/zotero/zotero/blob/47e6a0f7abaae0ad90c9f39c385fe24efd7071bf/chrome/content/zotero/xpcom/server/server_connector.js#L927
- All Zotero icons: https://github.com/zotero/zotero/tree/b3ef63859d2dbeaf595f7482a4de3d586535c10e/chrome/skin/default/zotero/16/universal
