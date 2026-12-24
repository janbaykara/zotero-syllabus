---
title: Kanban board
description: Lay a collection out as columns by tag or subcollection, and drag readings between them.
---

**Board** is a Gallery view mode that lays a collection out as Kanban columns, so you can track readings through stages like _To read → Reading → Done_ by dragging cards. It was prompted by [this Zotero forum thread](https://forums.zotero.org/discussion/119440/possibility-to-work-as-a-kanban).

![Kanban board view in Gallery showing columns by tag](../../../assets/images/board.png)

Board is available on any collection (not on My Library, unfiled items, or saved searches). In other surfaces that share the Gallery layout setting — Home shelves, the Syllabus browse view, and the Reading Schedule — a collection set to Board shows as **Cover** instead.

## Turn it on

1. Select a collection and switch to **Gallery** in the items toolbar.
2. Open **View options** from the `(view / sort / group)` control in the header.
3. Under **View**, choose **Board**.

The first column is always **Unsorted** — items that are not in any other column. Any column (including **Unsorted**) can be hidden with the eye button in its header; hidden columns collect in a **Hidden columns** list at the right of the board where clicking one brings it back.

## Choose where columns come from

In **View options → Columns**, pick one of:

- **Tags** — each column is a Zotero tag. Add tags in the list (type a name and press Enter), reorder them with the arrows, or remove them with ×. You can also click **Add column** at the end of the board, which suggests tags already used in the collection.
- **Subcollections** — each direct child collection is a column. **Add column** on the board creates a new subcollection with the name you type. Click a column’s folder button to open that subcollection.

The choice is stored per collection. The globe button (**Save as default**) copies it to collections that have not set their own. Switching between Tags and Subcollections keeps your tag list, so switching back restores the same columns.

Subcollection columns are not offered on a syllabus that manages its own class folders — those folders already mirror the class structure. Such collections fall back to tag columns.

To give every new board the same starting tags, set **Default Board columns** in [Preferences](/zotero-syllabus/how-to/preferences/) (a comma-separated list, for example `to-read, reading, done`).

## Move readings between columns

Drag a card onto another column. A blue line shows where it will land; dropping on an empty part of a column puts it at the end.

- **Tag columns** — Zotero Syllabus removes the item’s other column tags and adds the target column’s tag. Dropping on **Unsorted** removes all column tags. Tags that are not columns are left alone. If an item has more than one column tag, it appears in the right-most of those columns.
- **Subcollection columns** — the item is added to the target subcollection and removed from the parent and any other subcollection of this collection. Dropping on **Unsorted** moves it back into the parent collection.

## Reorder within a column

Drag a card up or down inside its column. The order is saved as your [Personal reading order](/zotero-syllabus/concepts/personal-reading-order/):

- With tag columns, every column shares the collection’s own reading order.
- With subcollection columns, each column keeps the reading order of its subcollection; **Unsorted** uses the parent’s.

Items without a saved position follow the Gallery **Sort** setting. Items you have marked done sit at the bottom of their column.

## Select and drag several items

Gallery uses the usual list shortcuts:

- **Click** selects one item.
- **⌘-click** (macOS) or **Ctrl-click** (Windows / Linux) adds or removes an item from the selection.
- **Shift-click** selects everything between the last clicked item and this one.

Drag any selected card to move the whole selection together. The cards keep their relative order where they land.

## Checkboxes

Board cards do not show the **Show checkboxes** control, so the done tick is not available on the board. Switch to another Gallery view to tick items done. Done items still appear dimmed in their column.

## Undo

Moves are normal Zotero tag and collection changes, so they sync like any other edit. If a move cannot be saved (for example in a read-only group library), the cards snap back to where they were. Board columns cannot be edited in libraries you can only read.
