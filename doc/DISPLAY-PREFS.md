# Display preferences

Chrome is **per view**. Unset values fall back to a global default. The globe button copies the current value to that default.

Implementation: `[src/utils/viewPref.ts](../src/utils/viewPref.ts)`. View keys live in `[src/utils/viewScope.ts](../src/utils/viewScope.ts)`.

## View keys

| Surface              | Key                   |
| -------------------- | --------------------- |
| Gallery collection   | numeric collection id |
| Gallery special rows | `S123`, `U1`, `T1`, … |
| Syllabus page        | `syllabus:{id}`       |
| Reading Schedule     | `reading-schedule`    |

Gallery and syllabus on the same collection are independent slots. Class-folder syllabus pages use the parent’s `syllabus:{id}`.

## Per-view (Save as default)

- **Pane shown** (`collectionViewModes`) — per collection / special row. No globe (no global default pane). Class folders with no saved mode inherit the parent.
- **Gallery:** layout, sort, group, magazine packing, card density, quote order, colour filter, show items without annotations, Board columns (`galleryBoardLanes` / `defaultGalleryBoardLanes`; collection ids only)
- **Syllabus / Reading Schedule:** layout, magazine packing, density, reader-mode checkboxes, quote order, colour filter, show items without annotations, further-reading sort

Colour-filter and batch-recolour swatches show [Highlight Descriptions](https://github.com/paulMrG2/zotero-highlight-descriptions) names when that plugin is installed (`extensions.highlightdescriptions.color_*`); otherwise they stay colour-only with hex tooltips. Implementation: [TECHNICAL.md — Highlight Descriptions](TECHNICAL.md#highlight-descriptions).

Layout has two defaults because the surfaces start from different presets: `defaultGalleryLayout` (`cover`) vs `defaultSyllabusLayout` (`card`). Other shared controls use one default.

## Global only (prefs pane)

- `showBibliography`
- `shouldColourSyllabusRows`

## Out of scope

Feature flags, My Annotations page prefs (except colour/tag filter maps below), Explorer shelves, WPM, publish, **Generate Reading Schedule collection**.

My Annotations / Explorer colour filters use named keys (`feed`, `explorer`, `explorer-pinned`) and do **not** inherit the gallery/syllabus colour-filter default.

**Annotation Feed saved views** (`myAnnotationsViews`) are a separate global JSON array of named filter/order snapshots — not a `viewPref` slot. See [TECHNICAL.md](TECHNICAL.md).
