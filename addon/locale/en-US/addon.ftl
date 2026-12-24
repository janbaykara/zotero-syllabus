startup-begin = Addon is loading
startup-finish = Addon is ready
enable-syllabus-title = Turn into a syllabus?
enable-syllabus-message = Turn “{ $name }” into a syllabus? A syllabus note will be stored in this collection.
enable-subcollections-title = Manage class subcollections?
enable-subcollections-message =
    Turning this on lets the plugin manage child collections under “{ $name }”. That can delete or rewrite folders you already have.

    What happens:

    • One folder is created or adopted per class that has assigned readings, and renamed to match the syllabus (for example “Class 1: Title”).

    • Classes with no assigned readings do not get a folder. Existing folders for those classes are removed.

    • Child collections that are not those class folders — and that do not have their own syllabus note — will be deleted. Items are not deleted from the library; they stay in the parent collection.

    • Each class folder’s items are overwritten from the syllabus note. Extra items in a folder are removed from the folder only.

    • Removing a class from the syllabus deletes that class folder.

    • If you delete a class folder that still has assigned readings, the plugin recreates it.

    Turning this off later stops managing folders; existing folders are left in place.

    Continue?
enable-reading-schedule-collection-title = Generate Reading Schedule collection?
enable-reading-schedule-collection-message =
    Turning this on creates a top-level “Reading Schedule” collection in each library that has a syllabus, with a folder for each reading date (from 10 days ago onward). Group syllabi get their own schedule because items cannot cross libraries.

    What happens:

    • Date folders are created, renamed, and filled automatically from your syllabi.

    • Items in those folders are overwritten from the schedule. Extra items are removed from the folder only — not from the library.

    • If you delete the collection or a date folder, the plugin recreates it while this setting is on.

    Turning this off later deletes those “Reading Schedule” collections and their date folders. Your syllabus items stay in place.

    Continue?
disable-reading-schedule-collection-title = Remove Reading Schedule collection?
disable-reading-schedule-collection-message =
    Turning this off deletes the managed “Reading Schedule” collection(s) and their date folders.

    Items are not deleted from your library; they remain in their original syllabus collections.

    Continue?
prefs-title = Zotero Syllabus
prefs-table-title = Title
prefs-table-detail = Detail
tabpanel-lib-tab-label = Lib Tab
tabpanel-reader-tab-label = Reader Tab
menu-toggle-bibliography = Toggle Bibliography
managed-folder-banner-title = Auto-managed folder
managed-folder-banner-class =
    Don’t add or remove items here. This class folder is kept in sync with the syllabus; manual edits are overwritten.
managed-folder-banner-schedule =
    Don’t add or remove items here. This reading schedule folder is kept in sync with your syllabi; manual edits are overwritten.
managed-folder-banner-pinned =
    Don’t add or remove items here. This folder mirrors items you’ve pinned; pin or unpin elsewhere to change membership.
menuHelp-openUserGuide = Open Zotero Syllabus User Guide
menuHelp-openDocumentation = Zotero Syllabus Documentation
menuHelp-openDiscord = Discord
menuHelp-openIssues = GitHub Issues
menuHelp-openReddit = Reddit
menuHelp-openForum = Zotero Forum
userGuide-start-title = Welcome to Zotero Syllabus
userGuide-start-desc =
    Two ways to use a collection: Syllabus structures a course by class or week; Gallery is a reading list with covers and your own order — no classes required. Home, due dates, and an annotation feed sit alongside.
userGuide-start-close = Remind me later
userGuide-exit = Exit tour
optional-features-intro-title = Choose your views
optional-features-intro-desc =
    Syllabus is for courses (classes, priorities, due dates). Gallery is for a personal reading list (covers and reading order) and does not need a syllabus. Turn on the surfaces you want — you can change them anytime in Preferences.
optional-features-syllabus-title = Syllabus view
optional-features-syllabus-desc =
    For a course: structure a collection by class or week, drag readings into place, and set priorities and instructions. Use Turn into Syllabus on the collection first.
optional-features-gallery-title = Gallery view
optional-features-gallery-desc =
    For a reading list — no classes needed: browse covers, previews, or cards and set your own reading order. Works on any collection, including ones that are also a syllabus.
optional-features-explorer-title = Home view
optional-features-explorer-desc =
    A library home with shelves for pinned items, recently read, annotations, deadlines, and more.
optional-features-reading-schedule-title = Reading Schedule
optional-features-reading-schedule-desc =
    A calendar tab that gathers class due dates across your syllabi so you can see what’s next.
optional-features-annotations-title = Annotation Feed
optional-features-annotations-desc =
    A timeline of your highlights and notes across sources — read them as one conversation.
optional-features-enabled = On
optional-features-disabled = Off
optional-features-toggle = { $state ->
    [on] On — click to turn off
   *[off] Off — click to turn on
}
optional-features-continue-title = Ready to continue
optional-features-continue-desc =
    Next we’ll walk through the views you enabled. You can change these later under Preferences → Zotero Syllabus → Views.
optional-features-curriculum-title = Curriculum maps
optional-features-curriculum-desc =
    Lay out a self-directed course as a branching graph of collections: arrows say what to read next, and you can nest one map inside another.
feature-announcement-curriculum-title = New: Curriculum maps
feature-announcement-curriculum-desc =
    Connect your collections into a branching reading graph — arrows say what to read next, and maps can nest inside each other. Track progress as you go. Turn it on to add a Curriculum button to the top bar; you can change this anytime in Preferences.
feature-announcement-enable = Turn on
feature-announcement-dismiss = Not now
feature-announcement-kanban-board-title = New: Board view in Gallery
feature-announcement-kanban-board-desc =
    Organize any collection as a Kanban board with columns by tags or subcollections. Drag items between columns to retag or move them, reorder columns by dragging their headers, and hide columns you don’t need. Switch to Board from the Gallery view menu.
feature-announcement-got-it = Got it
userGuide-collection-title = Start from a collection
userGuide-collection-desc =
    Syllabi live on collections. We’ll open a “Syllabus Tour” playground collection with a couple of sample readings.
userGuide-gallery-vs-syllabus-title = Gallery vs Syllabus
userGuide-gallery-vs-syllabus-desc =
    Same collection, two toolbar views. Gallery browses it as a reading list (covers and your own order). Syllabus organizes it by class or week for a course — after Turn into Syllabus. You can switch anytime; this tour continues with Syllabus.
userGuide-syllabusButton-title = Turn into a syllabus
userGuide-syllabusButton-desc =
    Click Turn into Syllabus in the items toolbar to turn this collection into a course outline. The tour will switch there for you.
userGuide-addClass-title = Add a class
userGuide-addClass-desc =
    Classes (or weeks / sessions — you can rename them later) are the sections of your syllabus. Add one to get started.
userGuide-assign-title = Assign readings
userGuide-assign-desc =
    Drag items into a class, or right-click → Assign to a class. Unassigned items stay under Further reading.
userGuide-itemPane-title = Edit in the item pane
userGuide-itemPane-desc =
    Select a reading to set class number, priority, instructions, and done status in the Reading assignments section.
userGuide-readingDate-title = Set a class due date
userGuide-readingDate-desc =
    Each class can have a reading date. We’ll set one on Class 1 when you click Next — then you can open the Reading Schedule.
userGuide-readingSchedule-title = Open Reading Schedule
userGuide-readingSchedule-desc =
    Reading Schedule gathers classes with due dates across your syllabi. Next opens it so you can see what’s coming up.
userGuide-readingSchedule-light-title = Open Reading Schedule
userGuide-readingSchedule-light-desc =
    The Reading Schedule tab gathers class due dates across your syllabi. Next opens it from the tab bar.
userGuide-home-title = Home view
userGuide-home-desc =
    Open Home from the tab bar for shelves of pinned items, recently read, and upcoming deadlines in your library. Next opens it.
userGuide-subcollections-title = Optional: class folders
userGuide-subcollections-desc =
    Want folder mirrors per class? Enable Class subcollections in Settings. Leave this off unless you want the plugin to manage child folders.
userGuide-finish-title = You’re ready
userGuide-finish-desc =
    Reopen this tour anytime from Help → Open Zotero Syllabus User Guide. Happy studying!
userGuide-finish-community =
    Questions, bugs, or ideas? Join the conversation:
userGuide-link-discord = Discord
userGuide-link-issues = GitHub Issues
userGuide-link-forum = Zotero Forum
userGuide-link-reddit = Reddit
userGuide-finish-prefs-title = You’re set
userGuide-finish-prefs-desc =
    Turn views on or off anytime in Preferences → Zotero Syllabus → Views. You can reopen this tour from Help.
userGuide-empty-title = Organize this collection by class
userGuide-empty-desc =
    Add classes for each week or session, then assign readings. You can also take a short guided tour.
userGuide-empty-tour = Take the tour

# Shared
app-name = Zotero Syllabus
this-collection = this collection
untitled = Untitled
nav-back = Back
nav-previous = Previous
nav-next = Next

# View tabs / toolbar
view-tab-checklist = Checklist
view-tab-checklist-tooltip = View as Checklist
view-tab-syllabus = Syllabus
view-tab-syllabus-tooltip = View as Syllabus
view-tab-create-syllabus = Turn into Syllabus
view-tab-create-syllabus-tooltip = Turn this collection into a syllabus
view-tab-table = Table
view-tab-table-tooltip = View as Table
view-tab-gallery = Gallery
view-tab-gallery-tooltip = View as Gallery
view-tab-explorer = Home
toolbar-home-open = Open Home
view-tab-reading-schedule = Schedule
reading-schedule-desc = Class due dates across your syllabi, so you can see what’s next.
view-tab-my-annotations = Annotations
toolbar-my-annotations-open = Open Annotation Feed
toolbar-reading-schedule-review = Review your Reading Schedule
toolbar-reading-schedule-open = Open Reading Schedule

# Context menus
menu-set-priority = Set assignment priority
menu-none = (None)
menu-assign-to-class = Assign to a class
menu-no-collection = (No collection selected)
menu-class-label = { $nomenclature } { $number }
menu-add-to-new-class = Add to new { $nomenclature } { $number }
menu-search-classes = Search classes…
menu-set-reading-status = Set reading status
status-done = Done
status-not-done = Not Done

# Syllabus page
page-toc-title = Table of Contents
placeholder-add-title = Add a title…
page-density-cycle = Switch to { $next }
page-density-row = Row
page-density-standard = Standard
page-density-expanded = Expanded
page-reader-enable = Enable checkboxes
page-reader-disable = Disable checkboxes
page-export = Export syllabus file
page-import = Import syllabus file
page-edit-settings = Edit syllabus settings
page-lock = Lock syllabus
page-unlock = Unlock syllabus
page-lock-search = Locked while searching
page-view-options-aria = Syllabus view options
page-view-checkboxes = Show checkboxes
page-view-notes = Show notes
page-print = Save the syllabus as PDF, Word, Markdown, or HTML, or publish it online
page-save-pdf = PDF
page-save-word = Word
page-save-markdown = Markdown
page-save-html = HTML
page-publish = Publish online…
print-notes-excluded = Class notes stay private and won’t be included.
placeholder-course-code = Course Code
placeholder-institution = Institution
placeholder-add-description = Add a description…
page-add-class = Add { $nomenclature } { $number }
page-drop-import-file = Drop files to add them to this collection
further-reading-heading = Further reading
sort-label = Sort
further-reading-sort-aria = Sort further reading
further-reading-add-readings-aria = Add items to further reading
sort-by-title = Title
sort-by-creator = Creator
sort-by-date = Date
further-reading-empty-desc = Items in this section have not been assigned to any class.
unnumbered-add-readings-aria = Add items to the unnumbered section
unnumbered-add-note-aria = Add a note to the unnumbered section
unnumbered-dropzone-hint = Drag items here
further-reading-dropzone-hint = Drag items to { further-reading-heading }
toc-empty = No classes available
placeholder-url = https://
links-delete = Delete link
links-edit = Edit link
links-add = Add link
bibliography-heading = Bibliography

# Class groups / cards
mark-done = Mark as done
mark-not-done = Mark as not done
class-due-date-label = Due date:
class-reset-sort = Reset sort order
class-move-up = Move { $nomenclature } up
class-move-down = Move { $nomenclature } down
class-delete = Delete { $nomenclature }
class-insert-here = Add { $nomenclature } here
class-dropzone-hint = Drag items to { $nomenclature } { $number }
class-add-readings = Add items
class-add-readings-aria = Add items to { $nomenclature } { $number }
class-add-note = Add note
class-add-section = Add section
class-add-section-aria = Add a section to { $nomenclature } { $number }
class-section-title-placeholder = Section title
class-section-description-placeholder = Add a section description…
class-section-delete = Remove section
class-section-delete-aria = Remove section and move its items to the class
class-section-move-up = Move section up
class-section-move-down = Move section down
class-section-dropzone-hint = Drop items here
class-note-priority = Class Note
class-note-open = Open note
due-date-clear = Clear due date
due-date-add = Add due date
placeholder-select-date = Select date
item-in-publication = in { $name }
attachment-url = URL
attachment-pdf = PDF
attachment-snapshot = Snapshot
attachment-epub = EPUB
attachment-html = HTML
attachment-doc = DOC
attachment-txt = TXT
attachment-zip = ZIP
attachment-file = File
attachment-view = View
attachment-open = Open { $label }
assignment-duplicate = Create duplicate assignment
assignment-duplicate-label = Duplicate
assignment-edit-instructions = Edit reading instructions
assignment-edit-instructions-label = Instructions
assignment-unassign-class = Remove from class
assignment-unassign-syllabus = Remove from syllabus
assignment-unassign-label = Unassign
priority-set-to = Set priority to { $name }
priority-clear = Clear priority
priority-none = No priority
youtube-play = Play { $title } on YouTube

# Item pane
item-pane-not-found = Item not found
item-pane-none-selected = No items selected
item-pane-n-selected = { $count } items selected
item-pane-current-view = current view
item-pane-also-assigned = also assigned to
item-pane-assignment-n = Assignment #{ $number }
item-pane-assignment-for = for { $title }
item-pane-due = Due { $date }
item-pane-reference-material = Reference material
item-pane-class-named = { $nomenclature } { $number }: { $title }
item-pane-mark-done = Mark done
placeholder-class-number = e.g., 1, 2, 3…
field-priority = Priority
field-instructions = Instructions
placeholder-instructions = Add instructions for this assignment…
assignment-delete = Delete assignment
item-pane-select-collection = Select a collection to view syllabus assignments
item-pane-add-to-class = Add to class…
item-pane-create-assignment = Create assignment
item-pane-show-in-syllabus = Show in syllabus
add-to-class-window-title = Add to a class
add-to-class-search = Search syllabi and classes
add-to-class-empty = No matching classes
add-to-class-no-syllabi = Turn a collection into a syllabus to assign readings to classes.
add-to-class-syllabus-in-library = { $syllabus } ({ $library })
add-to-class-choose-syllabus = Choose a syllabus
add-to-class-choose-class = Choose a class
add-to-class-search-link = Search…
add-to-class-back = Back
add-to-class-cancel = Cancel

# Settings
settings-title = Syllabus Settings
settings-window-title = Settings for { $name }
settings-view = View
settings-view-desc = Density and checkboxes for this syllabus.
settings-density = Density
settings-file = Move or copy this syllabus
settings-file-desc = Use Zotero’s built-in RDF export and import — not a separate .syllabus file.
settings-file-zotero-rdf = To move a syllabus between libraries or machines: select the collection → File → Export Library… (or right-click → Export Collection…) as Zotero RDF, then File → Import… in the destination library. Syllabus structure travels with the collection note. Do not use a bespoke .syllabus file.
settings-back = Back to syllabus view
settings-nomenclature = Nomenclature
settings-nomenclature-desc = Choose the term used to refer to individual sessions (e.g., “week”, “class”, “session”, “section”).
settings-singular = Singular form
settings-nomenclature-placeholder = e.g., week, class, session, section
settings-plural-label = Plural form:
settings-subcollections = Class subcollections
settings-subcollections-desc = When enabled, each class with assigned readings gets a folder under this collection.
settings-subcollections-checkbox = Create subcollections?
settings-bib-style = Bibliography Style
settings-bib-style-desc = Choose a CSL (Citation Style Language) style for bibliographic references.
settings-citation-style = Citation Style
settings-user-default = User default
settings-user-default-named = User default: { $name }
settings-priorities = Priorities
settings-priorities-desc = Customize priority names, colors, and sort order for this syllabus.
settings-priorities-global-title = Global priority defaults
settings-priorities-global-desc = New syllabi copy these priorities. Existing syllabi keep their own lists.
settings-priorities-global-link = Edit global defaults…
settings-priorities-global-done = Done
settings-priorities-global-reset = Reset global defaults
settings-priorities-set-global = Use as global defaults
settings-priorities-set-global-confirm-title = Use as global defaults?
settings-priorities-set-global-confirm-message =
    This will replace your global priority defaults with this syllabus’s priorities. New syllabi will copy these names, colors, and order. Existing syllabi are not changed.
settings-priorities-set-global-done = Saved as global defaults for new syllabi
settings-priorities-reset-global = Reset to global defaults
settings-priorities-reset-global-confirm-title = Reset to global defaults?
settings-priorities-reset-global-confirm-message =
    This will replace this syllabus’s priorities with your global defaults. Readings that use priorities not in the global list will need to be moved or cleared.
settings-priorities-reset-global-done = Reset priorities to global defaults
settings-add-priority = Add new priority
settings-add-priority-button = Add Priority
settings-new-priority-name = New Priority
settings-priority-move-up = Move up
settings-priority-move-down = Move down
settings-priority-color = Priority color
settings-priority-name-placeholder = Priority name
settings-priority-delete = Delete priority
settings-priority-delete-title = Delete priority?
settings-priority-delete-message =
    { $count ->
        [one] { $count } reading uses “{ $name }”. Choose what to do with it before deleting this priority.
       *[other] { $count } readings use “{ $name }”. Choose what to do with them before deleting this priority.
    }
settings-priority-delete-migrate-label = Move readings to
settings-priority-delete-migrate = Move and delete
settings-priority-delete-clear = Clear priority
settings-priority-delete-cancel = Cancel
settings-priority-name-label = Name
settings-priority-preview = Preview:
priority-default-course-info = Course Information
priority-default-essential = Essential
priority-default-recommended = Recommended
priority-default-optional = Optional

# Gallery
gallery-pinned-header =
    Items you’ve pinned for quick access. Pin or unpin from an item’s context menu or the Reading Schedule. Collections you pin stay on Home and Reading Schedule, not in this folder.
gallery-empty-filtered = No matching items.
gallery-add-readings-aria = Add items to this collection
gallery-add-items = Add items
gallery-empty = No items in this collection.
gallery-empty-title = Start a reading list
gallery-empty-desc =
    Add papers, books, or articles to this collection. Choose Reading order in the sort menu to arrange them, and optionally add a short description under the title.
gallery-untagged = Untagged
gallery-untagged-desc = Items in this section have no tags.
gallery-uncredited = No creator
gallery-uncredited-desc = Items in this section have no creator.
gallery-empty-subcollections = No subcollections or items in this collection.
gallery-unnumbered = Unnumbered
gallery-unnumbered-desc = Assigned without a class number.
gallery-sort-auto = Auto
gallery-sort-auto-title = Automatic order (reading order when set, otherwise collection order)
gallery-sort-auto-title-syllabus = Automatic order (reading order, then class, then collection)
gallery-sort-az = A–Z
gallery-sort-az-title = Sort A–Z
gallery-sort-date = Published
gallery-sort-date-title = Sort by publication date (newest first)
gallery-sort-date-added = Added
gallery-sort-date-added-title = Sort by date added (newest first)
gallery-sort-personal-order = Reading order
gallery-sort-personal-order-title = Personal reading order (drag to rearrange)
gallery-personal-order-unordered = Unordered items
gallery-personal-order-unordered-empty = Drag items here to remove them from your reading order
gallery-personal-order-landing-label = Reading order
gallery-personal-order-landing-empty = Drag items here to set your reading order
personal-reading-order-menu-add = Add to collection reading order
personal-reading-order-menu-remove = Remove from collection reading order
gallery-sort-last-read = Last Read
gallery-sort-last-read-title = Sort by last read (most recent first)
gallery-group-none = None
gallery-group-none-title = No grouping
gallery-group-auto = Automatic
gallery-group-auto-title = Automatic grouping
gallery-group-type = Type
gallery-group-type-title = Group by item type
gallery-group-creator = Creator
gallery-group-creator-title = Group by creator
gallery-group-tags = Tags
gallery-group-tags-title = Group by tags
gallery-include-automatic-tags = Include automatic tags
gallery-include-automatic-tags-title = Include tags Zotero adds from keywords and subject headings
gallery-group-subcollections = Collections
gallery-group-subcollections-title = Group by sub-collections
gallery-group-classes = Classes
gallery-group-classes-title = Group by classes
gallery-layout-cover = Cover
gallery-layout-cover-title = Cover art
gallery-layout-card = Card
gallery-layout-card-title = Reading cards
gallery-layout-annotations = Annotations
gallery-layout-annotations-title = Covers with all annotations
gallery-annotations-empty = No annotations
gallery-annotations-none-heading = No annotations
gallery-preview-none-heading = No preview
gallery-annotations-show-empty = Show items with no annotations
gallery-layout-magazine = Preview
gallery-layout-magazine-title = Covers with excerpt previews
gallery-layout-board = Board
gallery-layout-board-title = Kanban board: drag items between columns
gallery-board-unsorted = Unsorted
gallery-board-columns = Columns
gallery-board-columns-tags = Tags
gallery-board-columns-tags-title = One column per tag. Dragging an item swaps its column tag.
gallery-board-columns-subcollections = Subcollections
gallery-board-columns-subcollections-title = One column per subcollection. Dragging an item moves it there.
gallery-board-columns-subcollections-hint = Each subcollection of this collection is a column. Use “Add column” on the board to create another.
gallery-board-add-column = Add column
gallery-board-add-subcollection-placeholder = New subcollection name
gallery-board-remove-column = Remove column
gallery-board-column-actions = Column options
gallery-board-hide-column = Hide column
gallery-board-hidden-columns = Hidden columns
gallery-board-show-column = Show column
gallery-board-move-left = Move column left
gallery-board-move-right = Move column right
gallery-board-drop-here = Drop items here
gallery-board-empty-setup = Add a column for each stage, such as “To read”, “Reading” and “Done”. Dragging an item into a column gives it that tag.
gallery-board-empty-setup-subcollections = This collection has no subcollections yet. Add a column to create one; dragging an item into it moves the item there.
gallery-board-count =
    { $count ->
        [one] 1 item
       *[other] { $count } items
    }
gallery-menu-packing = Packing
gallery-packing-vertical = Vertical
gallery-packing-vertical-title = Covers with abstracts in a reading stack
gallery-packing-grid = Grid
gallery-packing-grid-title = Equal-size magazine tiles
gallery-packing-packed = Packed
gallery-packing-packed-title = Mixed-size magazine layout

# Gallery notes (collection-scoped child notes)
gallery-note-add = Add personal note
gallery-note-edit = Edit personal note
gallery-note-remove = Remove personal note
gallery-note-label = Personal note
gallery-show-notes = Show personal notes
gallery-separate-done = Separate done items
gallery-separate-done-title = Show items marked done in their own section
gallery-prioritised-items =
    { $count ->
        [one] { $count } prioritised item
       *[other] { $count } prioritised items
    }
gallery-unprioritised-items =
    { $count ->
        [one] { $count } unprioritised item
       *[other] { $count } unprioritised items
    }
gallery-done-items =
    { $count ->
        [one] { $count } done item
       *[other] { $count } done items
    }
magazine-shelf-watch = Watch
magazine-shelf-watch-title = Recently added videos
magazine-shelf-listen = Listen
magazine-shelf-listen-title = Recently added audio
magazine-highlights = Highlights
magazine-blurb-open = Open this excerpt in the reader
gallery-options-aria = Gallery view options
gallery-options-title = View options
gallery-menu-view = View
gallery-menu-sort = Sort
gallery-menu-group = Group by
gallery-menu-type-size = Text size
gallery-type-small = Small
gallery-type-small-title = Smaller preview text
gallery-type-large = Large
gallery-type-large-title = Larger preview text
gallery-in-this-collection = In this collection
gallery-open-collection = Go to { $name }
gallery-groups-nav-aria = Groups
gallery-group-jump = Show { $name }
gallery-prefs-summary = { $layout } / { $sort } / { $group }
gallery-page-of = Page { $page } of { $total }
gallery-save-globally = Save as default
gallery-save-globally-title = Save this option as the default for all collections
gallery-save-globally-active-title = This collection’s setting differs from the default. Click to save it as the default.
galleryTour-settings-title = Gallery options
galleryTour-settings-desc =
    Gallery is your reading-list view for this collection (separate from Syllabus classes). Open the menu in the corner to switch layout, sort, and grouping — we’ll walk through the layouts.
galleryTour-cover-title = Cover view
galleryTour-cover-desc =
    Cover shows each item as artwork — books, papers, and web pages at a glance.
galleryTour-magazine-title = Preview view
galleryTour-magazine-desc =
    Preview shows each cover beside its excerpt, like Annotations with blurbs instead of highlights. Items without a preview sit in a cover row.
galleryTour-card-title = Card view
galleryTour-card-desc =
    Cards show title, creators, and notes in a reading column. Here they’re grouped by item type so similar items sit together.
galleryTour-choose-title = Choose your default
galleryTour-choose-desc =
    Which layout should Gallery open with? You can change this later in Zotero Syllabus preferences, or with Save as default in Gallery options.
galleryTour-skip = Skip

# Reading schedule
schedule-edit-settings = Edit reading schedule settings
schedule-empty-title = No readings scheduled
schedule-empty-desc = Add reading dates to classes to see them here.
schedule-this-week = This week
schedule-next-week = Next week
schedule-settings-title = Reading Schedule Settings
schedule-settings-library = Library collection
schedule-settings-checkbox = Generate “Reading Schedule” collection?
schedule-apply-to-pinned = Apply to Pinned
schedule-day-managed-banner = Auto-managed from your syllabi. Edits here are overwritten.
schedule-day-empty = No readings scheduled for this day.
schedule-window-empty = No readings in the schedule window yet. Add reading dates to classes to see them here.
schedule-no-dates = No dates
schedule-class-named = { $nomenclature } { $number }: { $name }
schedule-of-collection = in { $name }
schedule-of-collection-in-library = in { $collection } ({ $library })
schedule-open-syllabus = Open syllabus for { $title }
class-folder-managed-banner = Auto-managed from this syllabus. Edits in this folder are overwritten.

# Pinned (Reading Schedule)
pinned-section-heading = Pinned
pinned-hide = Hide
pinned-show = Show
pinned-item-label = Pinned item
pinned-next-up-from = Next up from { $name }
pinned-menu-pin-item = Add to Pinned
pinned-menu-unpin-item = Remove from Pinned
pinned-menu-pin-syllabus = Pin collection
pinned-menu-unpin-syllabus = Unpin collection
pinned-unpin-item = Unpin
pinned-unpin-syllabus = Unpin collection
pinned-edit-intention = Edit intention
pinned-unpin-note-title = Remove from Pinned?
pinned-unpin-note-message =
    This item has an intention note. Keep the note, delete it, or cancel.
pinned-unpin-keep = Keep note
pinned-unpin-delete = Delete note
pinned-unpin-cancel = Cancel
pinned-done-unpin-title = Unpin this item?
pinned-done-unpin-message = Remove this item from Pinned?
pinned-done-unpin-syllabus-title = Unpin this collection?
pinned-done-unpin-syllabus-message = Remove this collection from Pinned?
pinned-syllabus-progress = { $done } of { $total }

# Columns
column-reading-instructions = Reading Instructions
column-status = Status
column-reading-time = Reading Time
column-syllabus-info = Syllabus Class / Assignment
column-syllabus-priority = Syllabus Priority
column-personal-reading-order = Personal reading order
column-class-hash = #{ $number }

# Progress / dialogs
dialog-save-export = Save Syllabus Export
progress-import-success-title = Import Success
progress-import-success-text = Successfully imported and merged syllabus metadata
progress-import-error-title = Import Error
progress-import-bad-file = Please drop a .syllabus file
progress-print-preparing = Preparing syllabus…
progress-print-failed = Could not save the syllabus
progress-publish-preparing = Preparing publish…
progress-publish-uploading = Uploading { $current } of { $total }…
progress-publish-done = Published — link copied
progress-publish-failed = Could not publish
progress-publish-failed-gallery = Could not publish the reading list
progress-publish-auth = Waiting for Zotero sign-in in your browser…
progress-publish-auth-failed = Could not sign in for publish
progress-publish-oauth-unconfigured = Publish OAuth is not set up on the server
progress-publish-unconfigured = Publish hosting is not configured
publish-error-title = Publish failed
publish-error-item-title = Item share failed
publish-error-unpublish-title = Unpublish failed
publish-error-quota = Storage quota exceeded ({ $usage } of { $quota } used). Unpublish something or share fewer attachments. To request a higher quota, email zoterosyllabus.deodorant482@passmail.net.
publish-error-object-too-large = A file is too large to upload (maximum { $max }).
publish-error-auth-expired = Sign-in expired. Try publishing again.
publish-error-auth-timeout = Sign-in timed out. Try again.
publish-error-not-signed-in = Not signed in for publish
publish-error-item-invalid = This item cannot be shared via URL
publish-error-collection-missing = Collection not found
publish-error-no-url = Publish finished without a public URL
publish-error-empty-body = Upload failed because a file was empty
publish-error-network = Could not reach the publish server. Check your connection and try again.
publish-error-http = Publish server returned an error (HTTP { $status })
publish-error-server = Publish server error ({ $detail })
publish-error-with-detail = { $summary } ({ $detail })
dialog-publish-confirm-title = Publish collection online?
dialog-publish-confirm-text = This uploads the page and attached files to a public URL. Anyone with the link can open them. Only publish materials you have the right to share.
share-wizard-title = Share collection
share-wizard-step-of = Step { $step } of { $total }: { $label }
share-wizard-step-kind = Format
share-wizard-step-view = View options
share-wizard-kind-help = Choose how recipients see this collection.
share-wizard-kind-syllabus = Syllabus
share-wizard-kind-syllabus-desc = Class-structured reading list with assignments and priorities.
share-wizard-kind-gallery = Personal reading list
share-wizard-kind-gallery-desc = Flat Gallery view — covers, cards, preview, or annotations.
share-wizard-view-help = Defaults match your current view. Change them for the public page only.
share-wizard-section-view = Default view options
share-wizard-section-data = Published data
share-wizard-include-attachments = Include attachments
share-wizard-include-attachments-title = Upload PDFs and other files and link titles to them on the public page.
share-wizard-include-annotations = Include annotations
share-wizard-include-annotations-title = Upload highlight and note text. Required for the Annotations layout on the public page.
share-wizard-confirm = Anyone with the link can open the page and files. Only publish materials you have the right to share.
share-wizard-confirm-with-annotations = Anyone with the link can open the page, files, and annotations. Only publish materials you have the right to share.
share-wizard-confirm-annotations-only = Anyone with the link can open the page and annotations (no attachment files). Only publish materials you have the right to share.
share-wizard-confirm-no-files = Anyone with the link can open the page (no attachment files). Only publish materials you have the right to share.
share-wizard-cancel = Cancel
share-wizard-back = Back
share-wizard-next = Next
share-wizard-publish = Publish
share-viewer-empty = No items to show.
share-viewer-bibliography = Bibliography
share-viewer-downloads = Downloads
share-viewer-downloads-aria = Download citations
share-viewer-options-aria = View options
dialog-publish-confirm-ok = Publish
dialog-publish-confirm-cancel = Cancel
dialog-publish-done-title = Syllabus published
dialog-ok = OK
dialog-publish-done-text =
    Your syllabus is online at:
    { $url }

    The link is also shown at the top of the syllabus page and was copied to the clipboard.
publish-status-heading-busy = Publishing
publish-status-auth = Waiting for Zotero sign-in in your browser. Return here when the browser says you can close the window.
publish-status-preparing = Preparing page and files…
publish-status-uploading = Uploading { $current } of { $total }…
publish-status-done = Published
publish-status-url-label = Public link:
publish-status-sync = Sync changes
publish-status-copy = Copy link
publish-status-open = Open link
publish-status-dismiss = Dismiss
publish-status-copied = Link copied
publish-status-unpublish = Unpublish
publish-status-unpublishing = Removing online copy…
publish-status-heading-unpublishing = Unpublishing
publish-status-unpublished = Unpublished
dialog-publish-unpublish-title = Unpublish syllabus?
publish-unpublish-confirm =
    This permanently removes the online copy and attached files. Anyone with the link will see that the page is not found.
progress-publish-unpublish-failed = Could not unpublish syllabus
publish-html-download-ris = Download RIS
publish-html-download-bib = Download BibTeX
publish-html-download-rdf = Zotero RDF
publish-html-published-at = Published { $date }
publish-html-credit = Published with { $syllabus }, a plugin for organising reading lists from items you store in { $zotero } reference manager
item-share-via-url = Share via URL
item-unpublish = Unpublish shared URL
item-share-pane-multi-selected = Select a single item to share
item-share-pane-unsupported = Notes cannot be shared via URL
item-share-pane-not-shared = This item is not shared online
dialog-item-share-confirm-title = Share item online?
dialog-item-share-confirm-text = This uploads the item’s bibliographic details and attached files to a public URL. You can optionally include annotations. Anyone with the link can open them. Only share materials you have the right to share.
dialog-item-share-include-annotations = Include annotations
dialog-item-share-sync-title = Sync shared item?
dialog-item-share-sync-text = Re-upload this item’s page and files to the public URL.
dialog-item-unpublish-confirm-title = Unpublish item?
dialog-item-unpublish-confirm-text = This removes the public item page. Attached files are removed only if no published syllabus still links to them.
progress-item-share-preparing = Preparing item share…
progress-item-share-uploading = Uploading { $current } of { $total }…
progress-item-share-done = Shared — link copied
progress-item-share-failed = Could not share the item
progress-item-unpublish = Removing shared item…
progress-item-unpublish-done = Item unpublished
progress-item-unpublish-failed = Could not unpublish the item
item-share-untitled = Untitled
item-share-meta-summary = Details
item-share-meta-creators = Creators
item-share-meta-date = Date
item-share-meta-type = Type
item-share-meta-publication = Publication
item-share-meta-publisher = Publisher
item-share-meta-pages = Volume / issue / pages
item-share-meta-doi = DOI
item-share-meta-isbn = ISBN
item-share-meta-url = URL
item-share-meta-abstract = Abstract
item-share-meta-tags = Tags
item-share-files-heading = Files
item-share-cite-heading = Cite
item-share-annotations-heading = Annotations
item-share-no-files = No files attached
item-share-viewer-title = Document preview
dialog-save-pdf = Save Syllabus PDF
file-filter-pdf = PDF
progress-saving-pdf = Saving PDF…
dialog-save-word = Save Syllabus Word Document
file-filter-word = Word
dialog-save-markdown = Save Syllabus Markdown
file-filter-markdown = Markdown
dialog-save-html = Save Syllabus HTML
file-filter-html = HTML
dialog-save-file = Save File
progress-translator-install-error = Error installing reading-list scrapers
progress-migrate-start =
    { $count ->
        [one] Migrating { $count } syllabus to collection notes…
       *[other] Migrating { $count } syllabi to collection notes…
    }
progress-migrate-item = Migrating { $current } of { $total }…
progress-migrate-done =
    { $count ->
        [one] Migrated { $count } syllabus
       *[other] Migrated { $count } syllabi
    }
progress-migrate-empty-cleared =
    { $count ->
        [one] { $count } empty pref cleared
       *[other] { $count } empty prefs cleared
    }
progress-migrate-not-found =
    { $count ->
        [one] { $count } collection not found
       *[other] { $count } collections not found
    }
progress-migrate-failed = { $count } failed
progress-migrate-remaining = { $count } left in preferences
reading-time-minutes = { $minutes } min
reading-time-hours =
    { $hours ->
        [one] { $hours } hr
       *[other] { $hours } hrs
    }
reading-time-hours-and-minutes =
    { $hours ->
        [one] { $hours } hr { $minutes } min
       *[other] { $hours } hrs { $minutes } min
    }

# Explorer
explorer-configure = Configure
explorer-configure-display = Display on Home
explorer-configure-reorder = Reorder
explorer-configure-add-collection-hint = Right-click any collection to add it to Home.
explorer-library-count =
    { $count ->
        [one] { $count } item
       *[other] { $count } items
    }
explorer-nav-aria = Sections
explorer-customize = Customize
explorer-customize-done = Done
explorer-menu-add-to-home = Add to Home
explorer-menu-remove-from-home = Remove from Home
explorer-add-shelf = Add shelf
explorer-add-collection = Collection…
explorer-add-saved-search = Saved search…
explorer-shelf-upcoming-deadlines = Upcoming reading deadlines
explorer-shelf-upcoming-deadlines-desc = Due this week, or the next deadline within a month.
explorer-shelf-pinned = Pinned
explorer-shelf-pinned-desc = Items and collections you’ve pinned for quick access.
explorer-go-to-reading-schedule = Go to Reading Schedule
explorer-go-to-my-annotations = Go to Annotation Feed
explorer-shelf-watch-now = Watch now
explorer-shelf-watch-now-desc = Newest videos in this library.
explorer-shelf-listen-now = Listen now
explorer-shelf-listen-now-desc = Newest audio in this library.
explorer-shelf-recently-read = Recently read
explorer-shelf-recently-read-desc = Items you last opened.
explorer-shelf-recently-added = Recently added
explorer-shelf-recently-added-desc = Items added in the last { $days } days.
explorer-recent-in-feed = Recent in feed
explorer-recent-in-feed-desc = Latest items from your feeds.
explorer-recent-annotations = Recent annotations
explorer-recent-annotations-desc = Highlights you made recently.
my-annotations-empty = No annotations
my-annotations-empty-color-filter = No annotations match the selected colours
my-annotations-empty-tag-filter = No annotations match the selected tags
my-annotations-empty-filters = No annotations match the selected filters
my-annotations-search-placeholder = Search
my-annotations-search-aria = Search annotations and full text
my-annotations-search-clear = Clear search
my-annotations-search-scope-aria = Search in
my-annotations-search-scope-both = Annotations and Full Text
my-annotations-search-scope-annotations = Annotations Only
my-annotations-search-scope-fulltext = Full Text Only
my-annotations-empty-search = No results match this search
my-annotations-desc = Your highlights and notes across sources, in chronological order.
my-annotations-order-newest-last = Newest last
my-annotations-order-newest-last-title = Oldest at the top, newest at the bottom
my-annotations-order-newest-first = Newest first
my-annotations-order-newest-first-title = Newest at the top, oldest at the bottom
annotations-quote-order-menu = Sort annotations
annotations-quote-order-location = Location
annotations-quote-order-location-title = Order quotes by position in the document
annotations-quote-order-date-added = Added
annotations-quote-order-date-added-title = Order by when annotated (oldest first); group only consecutive highlights from the same item
annotations-activity-gap-later =
    { $unit ->
        [day] { $count ->
            [one] a day later
           *[other] { $count } days later
        }
        [week] { $count ->
            [one] a week later
           *[other] { $count } weeks later
        }
        [month] { $count ->
            [one] a month later
           *[other] { $count } months later
        }
        [year] { $count ->
            [one] a year later
           *[other] { $count } years later
        }
       *[other] later
    }
annotations-activity-gap-earlier =
    { $unit ->
        [day] { $count ->
            [one] a day earlier
           *[other] { $count } days earlier
        }
        [week] { $count ->
            [one] a week earlier
           *[other] { $count } weeks earlier
        }
        [month] { $count ->
            [one] a month earlier
           *[other] { $count } months earlier
        }
        [year] { $count ->
            [one] a year earlier
           *[other] { $count } years earlier
        }
       *[other] earlier
    }
my-annotations-load-previous = Load previous
my-annotations-load-previous-loading = Loading…
my-annotations-end = Your first annotation
my-annotations-end-search = Start of results
my-annotations-open-in-reader = Open in reader
my-annotations-area-image = Area annotation image
my-annotations-open-feed = Open annotation feed
my-annotations-isolated-for = Annotations for { $title }
my-annotations-show-all-items = Show annotations for all items
my-annotations-timeline-aria = Annotation timeline
my-annotations-timeline-untitled = Annotation
my-annotations-timeline-gap = Gap between months
my-annotations-timeline-year-gap = Gap between years
my-annotations-timeline-collapse = Collapse timeline
my-annotations-timeline-expand = Expand timeline
my-annotations-copy = Copy
my-annotations-copied = Copied
my-annotations-copy-all = Copy all
my-annotations-options-aria = Annotation Feed options
my-annotations-options-filters-active = Annotation Feed options (filters active)
my-annotations-views-aria = Saved Annotation Feed views
my-annotations-view-save = Save current filters as a view
my-annotations-view-save-title = Save view
my-annotations-view-save-prompt = Name for this Annotation Feed view:
my-annotations-view-apply = Apply view “{ $name }”
my-annotations-view-clear = Clear view “{ $name }”
my-annotations-view-clear-filters = Clear filters
my-annotations-view-delete = Delete view
my-annotations-view-delete-title = Delete view
my-annotations-view-delete-confirm = Delete the saved view “{ $name }”?
my-annotations-menu-order = Order
my-annotations-menu-color = Filter by colour
my-annotations-menu-color-clear = Clear colour filter
my-annotations-menu-tag = Filter by tag
my-annotations-menu-tag-clear = Clear tag filter
my-annotations-menu-tag-add = Add tag
my-annotations-menu-tag-remove = Remove tag “{ $tag }”
my-annotations-color-swatch = { $color }
my-annotations-color-yellow = Yellow
my-annotations-color-light-yellow = Light yellow
my-annotations-color-red = Red
my-annotations-color-green = Green
my-annotations-color-blue = Blue
my-annotations-color-purple = Purple
my-annotations-color-magenta = Magenta
my-annotations-color-orange = Orange
my-annotations-color-gray = Gray
my-annotations-menu-copy = Copy
my-annotations-menu-copy-desc = Applied when copying annotations from this feed.
my-annotations-copy-blockquote = Prefix with Markdown blockquotes (>)
my-annotations-copy-cite-key = Append Pandoc cite keys ({"[@…]"})
my-annotations-page = p. { $page }
my-annotations-stream-tags-aria = Tags
my-annotations-batch-aria = Batch annotation actions
my-annotations-batch-selected =
    { $count ->
        [one] { $count } selected
       *[other] { $count } selected
    }
my-annotations-batch-select = Select annotation
my-annotations-batch-tag = Tag
my-annotations-batch-tag-placeholder = Tag name
my-annotations-batch-tag-apply = Apply
my-annotations-batch-untag = Untag
my-annotations-batch-untag-empty = No tags on selected annotations
my-annotations-batch-untag-tag = Remove tag “{ $tag }”
my-annotations-batch-recolour = Recolour
my-annotations-batch-recolour-swatch = Recolour to { $color }
my-annotations-batch-clear = Deselect all
my-annotations-related =
    { $count ->
        [one] { $count } Related
       *[other] { $count } Related
    }
my-annotations-layout-vertical = Vertical
my-annotations-layout-vertical-title = Stacked covers with quotes underneath each other
my-annotations-layout-grid = Grid
my-annotations-layout-grid-title = Full-width wall of covers and quotes
explorer-empty = Nothing to show yet
explorer-shelf-empty = No items
explorer-move-up = Move shelf up
explorer-move-down = Move shelf down
explorer-remove-shelf = Remove shelf

# Collection tree
tree-tooltip-reading-schedule = Reading Schedule (auto-managed)
tree-tooltip-auto-managed = Auto-managed by Zotero Syllabus
tree-tooltip-syllabus = Syllabus

# User guide sample items (created at tour time; not used as match keys)
tour-sample-reading-1 = Sample reading: Getting started with course lists
tour-sample-reading-2 = Sample reading: Annotating as you go
tour-sample-reading-3 = Sample reading: Planning the week ahead

view-tab-curriculum = Curriculum
curriculum-default-name = Curriculum
curriculum-select-map = Select curriculum map
curriculum-new-map = New map
curriculum-rename-map = Rename map
curriculum-duplicate-map = Duplicate map
curriculum-copy-name = { $name } (Copy)
curriculum-delete-map = Delete map
curriculum-pick-map = Curriculum maps
curriculum-open-in-gallery = Open in Gallery
curriculum-remove-node = Remove node
curriculum-remove-edge-tooltip = Click to remove edge
curriculum-port-tooltip = Click to add the next step, or drag to another node to connect
curriculum-anchor-port-tooltip = Click to add a step after this, or drag to connect it
curriculum-zoom-to-frame = Zoom to frame
curriculum-zoom-in = Zoom in
curriculum-zoom-out = Zoom out
curriculum-fit-view = Fit
curriculum-missing-collection = Missing collection
curriculum-missing-map = Missing curriculum
curriculum-missing-stub = Target no longer exists
curriculum-empty-collection = No items
curriculum-empty-state = Create a curriculum map to connect collections and nested maps into a reading graph.
curriculum-empty-map-hint = Add a collection to start. Use + on a node to add what comes next, or drag its blue dot onto another node to connect them.
curriculum-cycle-rejected = That connection would create a cycle.
curriculum-dismiss = Dismiss
toolbar-curriculum-open = Open curriculum maps
curriculum-delete-confirm = Delete the curriculum map “{ $name }”? Collections and items are not affected.
curriculum-node-menu-replace = Replace…
curriculum-node-menu-delete = Delete…
curriculum-replace-node-title = Replace node
curriculum-replace-accept = Replace
curriculum-delete-node-confirm = Remove “{ $name }” from this curriculum map? The collection or item itself is not affected.
curriculum-add-to-map = Add collection / item
curriculum-export = Export
curriculum-export-pdf = PDF
curriculum-export-html = HTML
curriculum-dialog-save-html = Save curriculum map as HTML
curriculum-publish-confirm-title = Publish curriculum map online?
curriculum-publish-confirm-text = This uploads a snapshot of the map, including cover images, to a public URL. Attached files are not uploaded. Anyone with the link can open it.
curriculum-unpublish-title = Unpublish curriculum map?
curriculum-unpublish-confirm = Remove the online copy of this curriculum map? The public link will stop working.
curriculum-unpublish-failed = Could not unpublish curriculum map
curriculum-publish-status-button = Public link
publish-status-live = Public link is live
select-collection-window =
    .title = Add collections / items
select-collection-title = Add collections / items
select-collection-dialog =
    .buttonlabelaccept = Select
    .buttonlabelextra1 = Embed another curriculum
select-collection-accept-collection =
    { $count ->
        [one] Add collection
       *[other] Add { $count } collections
    }
select-collection-accept-item =
    { $count ->
        [one] Add item
       *[other] Add { $count } items
    }
select-collection-accept-already-on-map = Already on map
curriculum-display-mode = Node view
curriculum-view-compact = Compact
curriculum-view-card = Card
curriculum-view-cover = Cover
curriculum-item-count = { $count ->
    [one] { $count } item
   *[other] { $count } items
}
curriculum-more-items = +{ $count } more
curriculum-syllabus-badge = Syllabus
curriculum-show-all = Show all
curriculum-show-all-more = +{ $count } more — Show all
curriculum-show-less = Show less
curriculum-mark-collection-read = Mark collection as read
curriculum-mark-collection-unread = Mark collection as unread
curriculum-class-count = { $count ->
    [one] { $count } { $singular }
   *[other] { $count } { $plural }
}
curriculum-menu-add-to-curriculum = Add to curriculum

item-curriculum-pane-multi-selected = Select a single item to see its curriculum links.
item-curriculum-pane-empty = Not part of any curriculum yet.
item-curriculum-pane-part-of = Part of
item-curriculum-pane-open-curriculum = Open in Curriculum
item-curriculum-pane-via-curriculum = Via { $name }
item-curriculum-pane-preceding = Pre-reading
item-curriculum-pane-following = Read after
item-curriculum-pane-untitled-item = Untitled item
