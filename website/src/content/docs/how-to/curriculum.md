---
title: Curriculum maps
description: Connect collections and nested curricula into a branching reading graph.
---

A curriculum map is a graph of your Zotero collections. Each node is a collection (or another map), and arrows say what to read next. Use one to lay out a self-directed course of study with branches: Fink leading on to both Lacan and other psychoanalysis, or Buddhism leading on to Liberation Theology. You can keep several maps and nest one map inside another.

![Curriculum map showing connected Zotero collections with item covers and branching arrows](../../../assets/images/curriculum.png)

Turn on **Curriculum maps** in Preferences (or click **Turn on** in the popup that announces it after you update), then click **Curriculum** in the top bar (next to Annotations) to open the map in its own tab.

## Building a map

1. Click **New map**. The **Add collections / items** window opens straight away. It works like Zotero's **Add Item** window: your collection tree is on the left, and the items in the highlighted collection are listed on the right with a search box and a **Date Added** column (right-click the column headers to show other columns).
2. Highlight one or more collections on the left, or one or more items on the right (Shift- or Cmd/Ctrl-click to select several), and click **Add collection** / **Add 3 collections** or **Add item** / **Add 3 items** (or double-click an item). If items are selected they are added; otherwise the selected collections are. Anything already on the map is skipped, and the button reads **Already on map** (disabled) when every selected entry is already there. Collections appear as a row of covers with titles and authors, in your personal reading order; individual items appear as single-item nodes.
3. Click the blue dot on a node's right edge to add what comes next. The new node is connected to it automatically.
4. To connect two nodes that are already on the map, press and hold the blue dot and drag. An arrow follows the pointer and snaps to whichever node you are over; release to connect. Press Escape or release over empty space to cancel. Connections that would create a loop are refused.
5. Arrows can also start or end at a specific class or item inside a collection node. See [Connecting classes and items](#connecting-classes-and-items).
6. Use **Add collection / item** in the toolbar to add a node that does not follow from anything yet, such as a second starting point.
7. You can also right-click one or more selected collections in Zotero's left pane — or one or more selected items in the item list — and choose **Add to curriculum** to add them to an existing map without leaving your current view.

Click an arrow to remove it. The trash icon on a node removes it from the map; the collection itself is untouched. Columns are placed automatically from the arrows; drag a node up or down to reorder it vertically within its column.

## Replacing or deleting a node

Right-click a node (a collection, an item, or the header of an embedded map) to get two options:

- **Replace…** opens the **Replace node** window, which works like **Add collections / items** but lets you pick exactly one collection, item, or map (through **Embed another curriculum**). Nothing changes until you click **Replace**. The new node keeps the old one's place and arrows. Arrows that pointed at a specific class or item inside the old node now attach to the whole new node.
- **Delete…** asks you to confirm, then removes the node and its arrows from the map. The collection or item itself is untouched.

Right-clicking a cover or row inside a collection node still opens Zotero's item menu.

## Connecting classes and items

In Card and Cover modes, hover over a class in a syllabus or over an item's cover or row, and the same blue dot appears on its right edge.

- Click the dot to add what comes next. The new node's arrow starts at that class or item.
- Press and drag the dot to connect it to something already on the map. While you drag, the arrow snaps to a whole node, or to a single class or item when you are over one (it is outlined in blue).

So you can say that week 3 of one course leads on to a particular reading, or that a reading leads into a specific class of another syllabus. An arrow from one class or item to another class or item is a side connection: it is drawn over the boxes but does not move them into a new column. If the class or item is hidden because its node is collapsed, the arrow is drawn dashed from the node's edge instead. Click **Show all** to see where it attaches.

## Renaming or duplicating a map

Use the pencil icon next to the map menu to rename a map, or the copy icon next to it to duplicate the active map (with all its nodes, arrows, and anchors) into a new independent copy.

## Nesting maps

Click **Embed another curriculum** at the bottom of the **Add collections / items** window to list your other maps. Picking one places that whole map inside the current one as a frame. Arrows into the frame land on its first node; arrows out leave from its last column. A map cannot contain itself, directly or through another map.

## Navigating

- Switch node detail in the toolbar between **Compact** (title, plus class and item counts for syllabi), **Card** (title and item list), and **Cover** (shelf covers). Your choice is remembered for every map.
- In Card and Cover modes, click **Show all** (or the **+N** chip) to expand a node to every item, and **Show less** to collapse it.
- Drag the background to pan, scroll to zoom, and double-click the background to zoom in.
- Click the expand icon on a nested frame to zoom into it. Use the breadcrumbs or **Fit** to zoom back out.
- Click a collection node's title (or its background) to open that collection in the library.
- Click a cover to select the item in Zotero, double-click to open it, or right-click for Zotero's item menu. Right-clicking a node itself opens the [Replace / Delete menu](#replacing-or-deleting-a-node).

## Syllabi on the map

A collection with a syllabus is marked **Syllabus**, with its course code and institution. In Card mode, or when expanded, its items are grouped by class just like on the syllabus page: class titles, descriptions, and sections, followed by further reading.

## Tracking progress

Tick items as read straight from the map, or tick a whole class. A collection's round tick turns green once every item in it is read. You can also click the tick to mark a collection read or unread yourself; completed collections are dimmed. That choice is saved in the map, so you can follow your progress across a whole course.

## Exporting and publishing a map

Click **Export** in the toolbar and choose:

- **PDF**: the whole map on a single page, sized to fit it. Wide maps get a landscape page.
- **HTML**: a single self-contained web page that opens in any browser, with covers and icons built in.
- **Publish online…**: uploads an interactive web page to a public link, just like [publishing a syllabus](/zotero-syllabus/how-to/print-export-publish/#publish-online). Viewers see the map's title, can pan and zoom (drag, scroll, double-click, or use the zoom and **Fit** buttons), and can switch between **Compact**, **Card**, and **Cover** modes. You may be asked to sign in with your Zotero account the first time. Only the map page is uploaded. Attached files (PDFs, EPUBs, and so on) are not uploaded, and nothing on the map links to them. After publishing, a purple globe icon appears in the toolbar beside **Export**, on a faint purple circle while the link is live. Click it to open a popover with the public link, **Sync changes** to upload the current map again, and **Unpublish** to remove it.

Each export shows the whole active map, including any nested maps, as it looks right now: in the current display mode (**Compact**, **Card**, or **Cover**), with the nodes you have expanded, at full size whatever your zoom. Buttons, ports, and other editing controls are left out, and the export always uses the light theme. PDF and HTML files show your read ticks and dimmed completed collections as they are on the map. A published map never shows reading progress: tick boxes, progress bars, reading-list status, and done fading or strike-through are all removed.

## Where maps are stored

Each map is a note inside a `Curricula` collection in your library, so it syncs like any other note. Opening the note shows a readable list of its steps and connections. Don't edit the "Plugin data" block at the bottom.
