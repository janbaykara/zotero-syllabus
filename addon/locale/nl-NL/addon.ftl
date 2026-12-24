startup-begin = De add-on wordt geladen
startup-finish = De add-on is gereed
enable-syllabus-title = Omzetten naar een syllabus?
enable-syllabus-message = “{ $name }” omzetten naar een syllabus? Er wordt een syllabusnotitie in deze collectie opgeslagen.
enable-subcollections-title = Subcollecties per bijeenkomst beheren?
enable-subcollections-message =
    Als u dit inschakelt, beheert de plug-in kindcollecties onder “{ $name }”. Dat kan mappen die u al hebt verwijderen of overschrijven.

    Wat er gebeurt:

    • Per bijeenkomst met toegewezen lectuur wordt een map aangemaakt of overgenomen, en hernoemd zodat die bij de syllabus past (bijvoorbeeld “Bijeenkomst 1: Titel”).

    • Bijeenkomsten zonder toegewezen lectuur krijgen geen map. Bestaande mappen voor die bijeenkomsten worden verwijderd.

    • Kindcollecties die niet die bijeenkomstmappen zijn — en die geen eigen syllabusnotitie hebben — worden verwijderd. Items worden niet uit de bibliotheek verwijderd; ze blijven in de bovenliggende collectie.

    • De items in elke bijeenkomstmap worden overschreven vanuit de syllabusnotitie. Extra items in een map worden alleen uit de map verwijderd.

    • Een bijeenkomst uit de syllabus halen verwijdert die bijeenkomstmap.

    • Als u een bijeenkomstmap verwijdert die nog toegewezen lectuur heeft, maakt de plug-in die opnieuw.

    Later uitschakelen stopt het beheer van mappen; bestaande mappen blijven staan.

    Doorgaan?
enable-reading-schedule-collection-title = Collectie Leesschema genereren?
enable-reading-schedule-collection-message =
    Als u dit inschakelt, wordt in Mijn bibliotheek een collectie op het hoogste niveau “Leesschema” aangemaakt, met een map voor elke leesdatum (vanaf 10 dagen geleden).

    Wat er gebeurt:

    • Datum-mappen worden automatisch aangemaakt, hernoemd en gevuld vanuit uw syllabi.

    • Items in die mappen worden overschreven vanuit het schema. Extra items worden alleen uit de map verwijderd — niet uit de bibliotheek.

    • Als u de collectie of een datum-map verwijdert, maakt de plug-in die opnieuw zolang deze instelling aanstaat.

    • Syllabi uit groepsbibliotheken worden niet meegenomen (items kunnen niet tussen bibliotheken).

    Later uitschakelen verwijdert de collectie “Leesschema” en de datum-mappen. De items in uw syllabi blijven staan.

    Doorgaan?
disable-reading-schedule-collection-title = Collectie Leesschema verwijderen?
disable-reading-schedule-collection-message =
    Uitschakelen verwijdert de beheerde collectie “Leesschema” en de datum-mappen.

    Items worden niet uit uw bibliotheek verwijderd; ze blijven in hun oorspronkelijke syllabuscollecties.

    Doorgaan?
prefs-title = Zotero Syllabus
prefs-table-title = Titel
prefs-table-detail = Detail
tabpanel-lib-tab-label = Bibliotheektab
tabpanel-reader-tab-label = Readertab
menu-toggle-bibliography = Bibliografie tonen/verbergen
managed-folder-banner-title = Automatisch beheerde map
managed-folder-banner-class =
    Voeg hier geen items toe en verwijder er geen. Deze bijeenkomstmap wordt gesynchroniseerd met de syllabus; handmatige wijzigingen worden overschreven.
managed-folder-banner-schedule =
    Voeg hier geen items toe en verwijder er geen. Deze leesschema-map wordt gesynchroniseerd met uw syllabi; handmatige wijzigingen worden overschreven.
managed-folder-banner-pinned =
    Don’t add or remove items here. This folder mirrors items you’ve pinned; pin or unpin elsewhere to change membership.
menuHelp-openUserGuide = Gebruikershandleiding van Zotero Syllabus openen
menuHelp-openDocumentation = Zotero Syllabus-documentatie
menuHelp-openDiscord = Discord
menuHelp-openIssues = GitHub Issues
menuHelp-openReddit = Reddit
menuHelp-openForum = Zotero Forum
userGuide-start-title = Welkom bij Zotero Syllabus
userGuide-start-desc =
    Two ways to use a collection: Syllabus structures a course by class or week; Gallery is a reading list with covers and your own order — no classes required. Home, due dates, and an annotation feed sit alongside.
userGuide-start-close = Later herinneren
userGuide-exit = Tour afsluiten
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
userGuide-collection-title = Beginnen vanuit een collectie
userGuide-collection-desc =
    Syllabi horen bij collecties. We openen een oefencollectie “Syllabus Tour” met een paar voorbeeldteksten.
userGuide-gallery-vs-syllabus-title = Gallery vs Syllabus
userGuide-gallery-vs-syllabus-desc =
    Same collection, two toolbar views. Gallery browses it as a reading list (covers and your own order). Syllabus organizes it by class or week for a course — after Turn into Syllabus. You can switch anytime; this tour continues with Syllabus.
userGuide-syllabusButton-title = Omzetten naar een syllabus
userGuide-syllabusButton-desc =
    Klik op Omzetten naar syllabus in de itemwerkbalk om deze collectie om te zetten naar uw cursusoverzicht. De rondleiding schakelt daar automatisch naartoe.
userGuide-addClass-title = Een bijeenkomst toevoegen
userGuide-addClass-desc =
    Bijeenkomsten (of weken / sessies — u kunt de naam later wijzigen) zijn de onderdelen van uw syllabus. Voeg er een toe om te beginnen.
userGuide-assign-title = Lectuur toewijzen
userGuide-assign-desc =
    Sleep items naar een bijeenkomst, of rechtsklik → Toewijzen aan een bijeenkomst. Niet-toegewezen items blijven onder Verdere literatuur.
userGuide-itemPane-title = Bewerken in het itemdeelvenster
userGuide-itemPane-desc =
    Selecteer een tekst om bijeenkomstnummer, prioriteit, aanwijzingen en afrondingsstatus in te stellen in het gedeelte Leesopdrachten.
userGuide-readingDate-title = Een inleverdatum instellen
userGuide-readingDate-desc =
    Elke bijeenkomst kan een leesdatum hebben. We zetten er een op Bijeenkomst 1 als u op Volgende klikt — daarna kunt u het Leesschema openen.
userGuide-readingSchedule-title = Leesschema openen
userGuide-readingSchedule-desc =
    Het Leesschema verzamelt bijeenkomsten met inleverdatum uit al uw syllabi. Volgende opent het zodat u ziet wat er aankomt.
userGuide-readingSchedule-light-title = Open Reading Schedule
userGuide-readingSchedule-light-desc =
    The Reading Schedule tab gathers class due dates across your syllabi. Next opens it from the tab bar.
userGuide-home-title = Home view
userGuide-home-desc =
    Open Home from the tab bar for shelves of pinned items, recently read, and upcoming deadlines in your library. Next opens it.
userGuide-subcollections-title = Optioneel: bijeenkomstmappen
userGuide-subcollections-desc =
    Wilt u mapspiegels per bijeenkomst? Schakel Subcollecties per bijeenkomst in bij Instellingen. Laat dit uit, tenzij u wilt dat de plug-in kindmappen beheert.
userGuide-finish-title = U bent er klaar voor
userGuide-finish-desc =
    Open deze rondleiding wanneer u wilt via Help → Gebruikershandleiding van Zotero Syllabus openen. Succes met studeren!
userGuide-finish-community =
    Questions, bugs, or ideas? Join the conversation:
userGuide-link-discord = Discord
userGuide-link-issues = GitHub Issues
userGuide-link-forum = Zotero Forum
userGuide-link-reddit = Reddit
userGuide-finish-prefs-title = You’re set
userGuide-finish-prefs-desc =
    Turn views on or off anytime in Preferences → Zotero Syllabus → Views. You can reopen this tour from Help.
userGuide-empty-title = Deze collectie per bijeenkomst ordenen
userGuide-empty-desc =
    Voeg bijeenkomsten toe voor elke week of sessie en wijs lectuur toe. U kunt ook een korte rondleiding volgen.
userGuide-empty-tour = Rondleiding starten

# Shared
app-name = Zotero Syllabus
this-collection = deze collectie
untitled = Naamloos
nav-back = Terug
nav-previous = Vorige
nav-next = Volgende

# View tabs / toolbar
view-tab-checklist = Checklist
view-tab-checklist-tooltip = Weergeven als checklist
view-tab-syllabus = Syllabus
view-tab-syllabus-tooltip = Weergeven als syllabus
view-tab-create-syllabus = Omzetten naar syllabus
view-tab-create-syllabus-tooltip = Deze collectie omzetten naar een syllabus
view-tab-table = Tabel
view-tab-table-tooltip = Weergeven als tabel
view-tab-gallery = Galerij
view-tab-gallery-tooltip = Weergeven als galerij
view-tab-explorer = Home
toolbar-home-open = Open Home
view-tab-reading-schedule = Leesschema
reading-schedule-desc = Class due dates across your syllabi, so you can see what’s next.
view-tab-my-annotations = Annotations
toolbar-my-annotations-open = Open Annotation Feed
toolbar-reading-schedule-review = Leesschema bekijken
toolbar-reading-schedule-open = Leesschema openen

# Context menus
menu-set-priority = Opdrachtprioriteit instellen
menu-none = (Geen)
menu-assign-to-class = Toewijzen aan een bijeenkomst
menu-no-collection = (Geen collectie geselecteerd)
menu-class-label = { $nomenclature } { $number }
menu-add-to-new-class = Toevoegen aan nieuwe { $nomenclature } { $number }
menu-search-classes = Bijeenkomsten zoeken…
menu-set-reading-status = Leesstatus instellen
status-done = Afgerond
status-not-done = Niet afgerond

# Syllabus page
page-toc-title = Inhoudsopgave
placeholder-add-title = Een titel toevoegen…
page-density-cycle = Overschakelen naar { $next }
page-density-row = Rij
page-density-standard = Standaard
page-density-expanded = Uitgebreid
page-reader-enable = Selectievakjes inschakelen
page-reader-disable = Selectievakjes uitschakelen
page-export = Syllabusbestand exporteren
page-import = Syllabusbestand importeren
page-edit-settings = Syllabusinstellingen bewerken
page-lock = Syllabus vergrendelen
page-unlock = Syllabus ontgrendelen
page-lock-search = Vergrendeld tijdens zoeken
page-view-options-aria = Syllabus view options
page-view-checkboxes = Selectievakjes tonen
page-view-notes = Toon notities
page-print = Syllabus opslaan als PDF, Word, Markdown of HTML
page-save-pdf = PDF
page-save-word = Word
page-save-markdown = Markdown
page-save-html = HTML
page-publish = Publish online…
print-notes-excluded = Klassennotities blijven privé en worden niet meegenomen.
placeholder-course-code = Cursuscode
placeholder-institution = Instelling
placeholder-add-description = Een beschrijving toevoegen…
page-add-class = { $nomenclature } { $number } toevoegen
page-drop-import-file = Zet bestanden neer om ze aan deze collectie toe te voegen
further-reading-heading = Verdere literatuur
sort-label = Sorteren
further-reading-sort-aria = Verdere literatuur sorteren
further-reading-add-readings-aria = Add items to further reading
sort-by-title = Titel
sort-by-creator = Auteur
sort-by-date = Datum
further-reading-empty-desc = Items in dit gedeelte zijn aan geen enkele bijeenkomst toegewezen.
unnumbered-add-readings-aria = Add items to the unnumbered section
unnumbered-add-note-aria = Notitie toevoegen aan het ongenummerde gedeelte
unnumbered-dropzone-hint = Drag items here
further-reading-dropzone-hint = Drag items to { further-reading-heading }
toc-empty = Geen bijeenkomsten beschikbaar
placeholder-url = https://
links-delete = Koppeling verwijderen
links-edit = Koppeling bewerken
links-add = Koppeling toevoegen
bibliography-heading = Bibliografie

# Class groups / cards
mark-done = Markeren als afgerond
mark-not-done = Markeren als niet afgerond
class-due-date-label = Inleverdatum:
class-reset-sort = Sorteervolgorde herstellen
class-move-up = { $nomenclature } omhoog
class-move-down = { $nomenclature } omlaag
class-delete = { $nomenclature } verwijderen
class-insert-here = { $nomenclature } hier toevoegen
class-dropzone-hint = Sleep items naar { $nomenclature } { $number }
class-add-readings = Add items
class-add-readings-aria = Add items to { $nomenclature } { $number }
class-add-note = Notitie toevoegen
class-add-section = Sectie toevoegen
class-add-section-aria = Sectie toevoegen aan { $nomenclature } { $number }
class-section-title-placeholder = Sectietitel
class-section-description-placeholder = Sectiebeschrijving toevoegen…
class-section-delete = Sectie verwijderen
class-section-delete-aria = Sectie verwijderen en items naar de les verplaatsen
class-section-move-up = Sectie omhoog verplaatsen
class-section-move-down = Sectie omlaag verplaatsen
class-section-dropzone-hint = Sleep items hierheen
class-note-priority = Classnotitie
class-note-open = Notitie openen
due-date-clear = Inleverdatum wissen
due-date-add = Inleverdatum toevoegen
placeholder-select-date = Datum selecteren
item-in-publication = in { $name }
attachment-url = URL
attachment-pdf = PDF
attachment-snapshot = Snapshot
attachment-epub = EPUB
attachment-html = HTML
attachment-doc = DOC
attachment-txt = TXT
attachment-zip = ZIP
attachment-file = Bestand
attachment-view = Weergeven
attachment-open = { $label } openen
assignment-duplicate = Dubbele toewijzing maken
assignment-duplicate-label = Dupliceren
assignment-edit-instructions = Leesaanwijzingen bewerken
assignment-edit-instructions-label = Aanwijzingen
assignment-unassign-class = Uit bijeenkomst verwijderen
assignment-unassign-syllabus = Uit syllabus verwijderen
assignment-unassign-label = Toewijzing opheffen
priority-set-to = Prioriteit instellen op { $name }
priority-clear = Prioriteit wissen
priority-none = Geen prioriteit
youtube-play = { $title } afspelen op YouTube

# Item pane
item-pane-not-found = Item niet gevonden
item-pane-none-selected = Geen items geselecteerd
item-pane-n-selected = { $count } items geselecteerd
item-pane-current-view = huidige weergave
item-pane-also-assigned = ook toegewezen aan
item-pane-assignment-n = Opdracht #{ $number }
item-pane-assignment-for = voor { $title }
item-pane-due = Inleveren { $date }
item-pane-reference-material = Referentiemateriaal
item-pane-class-named = { $nomenclature } { $number }: { $title }
item-pane-mark-done = Als afgerond markeren
placeholder-class-number = bijv. 1, 2, 3…
field-priority = Prioriteit
field-instructions = Aanwijzingen
placeholder-instructions = Aanwijzingen voor deze opdracht toevoegen…
assignment-delete = Opdracht verwijderen
item-pane-select-collection = Selecteer een collectie om syllabustoewijzingen te zien
item-pane-add-to-class = Toevoegen aan een bijeenkomst…
item-pane-create-assignment = Opdracht maken
item-pane-show-in-syllabus = Show in syllabus
add-to-class-window-title = Toevoegen aan een bijeenkomst
add-to-class-search = Syllabi en bijeenkomsten zoeken
add-to-class-empty = Geen overeenkomende bijeenkomsten
add-to-class-no-syllabi = Zet eerst een collectie om in een syllabus om lectuur aan bijeenkomsten toe te wijzen.
add-to-class-syllabus-in-library = { $syllabus } ({ $library })
add-to-class-choose-syllabus = Kies een syllabus
add-to-class-choose-class = Kies een bijeenkomst
add-to-class-search-link = Zoeken…
add-to-class-back = Terug
add-to-class-cancel = Annuleren

# Settings
settings-title = Syllabusinstellingen
settings-window-title = Instellingen voor { $name }
settings-view = View
settings-view-desc = Density and checkboxes for this syllabus.
settings-density = Density
settings-file = Move or copy this syllabus
settings-file-desc = Use Zotero’s built-in RDF export and import — not a separate .syllabus file.
settings-file-zotero-rdf = To move a syllabus between libraries or machines: select the collection → File → Export Library… (or right-click → Export Collection…) as Zotero RDF, then File → Import… in the destination library. Syllabus structure travels with the collection note. Do not use a bespoke .syllabus file.
settings-back = Terug naar syllabusweergave
settings-nomenclature = Benaming
settings-nomenclature-desc = Kies de term voor afzonderlijke sessies (bijv. “week”, “college”, “bijeenkomst”, “onderdeel”).
settings-singular = Enkelvoud
settings-nomenclature-placeholder = bijv. week, college, bijeenkomst, onderdeel
settings-plural-label = Meervoud:
settings-subcollections = Subcollecties per bijeenkomst
settings-subcollections-desc = Als dit aanstaat, krijgt elke bijeenkomst met toegewezen lectuur een map onder deze collectie.
settings-subcollections-checkbox = Subcollecties aanmaken?
settings-bib-style = Bibliografiestijl
settings-bib-style-desc = Kies een CSL-stijl (Citation Style Language) voor bibliografische verwijzingen.
settings-citation-style = Citatestijl
settings-user-default = Gebruikersstandaard
settings-user-default-named = Gebruikersstandaard: { $name }
settings-priorities = Prioriteiten
settings-priorities-desc = Pas prioriteitsnamen, kleuren en volgorde voor dit syllabus aan.
settings-priorities-global-title = Globale standaardprioriteiten
settings-priorities-global-desc = Nieuwe syllabi kopiëren deze prioriteiten. Bestaande behouden hun eigen lijsten.
settings-priorities-global-link = Globale standaarden bewerken…
settings-priorities-global-done = Klaar
settings-priorities-global-reset = Herstellen naar ingebouwde standaarden
settings-priorities-set-global = Gebruik als globale standaarden
settings-priorities-set-global-confirm-title = Gebruiken als globale standaarden?
settings-priorities-set-global-confirm-message =
    Dit vervangt je globale standaardprioriteiten door de prioriteiten van dit syllabus. Nieuwe syllabi kopiëren deze namen, kleuren en volgorde. Bestaande syllabi veranderen niet.
settings-priorities-set-global-done = Opgeslagen als globale standaarden voor nieuwe syllabi
settings-priorities-reset-global = Herstellen naar globale standaarden
settings-priorities-reset-global-confirm-title = Herstellen naar globale standaarden?
settings-priorities-reset-global-confirm-message =
    Dit vervangt de prioriteiten van dit syllabus door je globale standaarden. Lezingen met prioriteiten die niet in de globale lijst staan, moeten worden verplaatst of gewist.
settings-priorities-reset-global-done = Prioriteiten hersteld naar globale standaarden
settings-add-priority = Nieuwe prioriteit toevoegen
settings-add-priority-button = Prioriteit toevoegen
settings-new-priority-name = Nieuwe prioriteit
settings-priority-move-up = Omhoog
settings-priority-move-down = Omlaag
settings-priority-color = Prioriteitskleur
settings-priority-name-placeholder = Prioriteitsnaam
settings-priority-delete = Prioriteit verwijderen
settings-priority-delete-title = Prioriteit verwijderen?
settings-priority-delete-message =
    { $count ->
        [one] { $count } lezing gebruikt “{ $name }”. Kies wat je ermee wilt doen voordat je deze prioriteit verwijdert.
       *[other] { $count } lezingen gebruiken “{ $name }”. Kies wat je ermee wilt doen voordat je deze prioriteit verwijdert.
    }
settings-priority-delete-migrate-label = Lezingen verplaatsen naar
settings-priority-delete-migrate = Verplaatsen en verwijderen
settings-priority-delete-clear = Prioriteit wissen
settings-priority-delete-cancel = Annuleren
settings-priority-name-label = Naam
settings-priority-preview = Voorbeeld:
priority-default-course-info = Cursusinformatie
priority-default-essential = Verplicht
priority-default-recommended = Aanbevolen
priority-default-optional = Optioneel

# Gallery
gallery-pinned-header =
    Items you’ve pinned for quick access. Pin or unpin from an item’s context menu or the Reading Schedule. Collections you pin stay on Home and Reading Schedule, not in this folder.
gallery-add-readings-aria = Add items to this collection
gallery-add-items = Add items
gallery-empty-filtered = Geen overeenkomende items.
gallery-empty = Geen items in deze collectie.
gallery-empty-title = Start a reading list
gallery-empty-desc =
    Add papers, books, or articles to this collection. Choose Reading order in the sort menu to arrange them, and optionally add a short description under the title.
gallery-untagged = Zonder tags
gallery-untagged-desc = Items in dit gedeelte hebben geen tags.
gallery-uncredited = Zonder maker
gallery-uncredited-desc = Items in dit gedeelte hebben geen maker.
gallery-empty-subcollections = Geen subcollecties of items in deze collectie.
gallery-unnumbered = Ongenummerd
gallery-unnumbered-desc = Toegewezen zonder bijeenkomstnummer.
gallery-sort-auto = Auto
gallery-sort-auto-title = Automatic order (reading order when set, otherwise collection order)
gallery-sort-auto-title-syllabus = Automatic order (reading order, then class, then collection)
gallery-sort-az = A–Z
gallery-sort-az-title = Sorteren A–Z
gallery-sort-date = Gepubliceerd
gallery-sort-date-title = Sorteren op publicatiedatum (nieuwste eerst)
gallery-sort-date-added = Toegevoegd
gallery-sort-date-added-title = Sorteren op toevoegdatum (nieuwste eerst)
gallery-sort-personal-order = Leesvolgorde
gallery-sort-personal-order-title = Persoonlijke leesvolgorde (slepen om te herschikken)
gallery-personal-order-unordered = Ongesorteerd
gallery-personal-order-unordered-empty = Drag items here to remove them from your reading order
gallery-personal-order-landing-label = Reading order
gallery-personal-order-landing-empty = Drag items here to set your reading order
personal-reading-order-menu-add = Toevoegen aan leesvolgorde van collectie
personal-reading-order-menu-remove = Verwijderen uit leesvolgorde van collectie
gallery-sort-last-read = Last Read
gallery-sort-last-read-title = Sort by last read (most recent first)
gallery-group-none = Geen
gallery-group-none-title = Geen groepering
gallery-group-auto = Automatisch
gallery-group-auto-title = Automatische groepering
gallery-group-type = Type
gallery-group-type-title = Groeperen op itemtype
gallery-group-creator = Maker
gallery-group-creator-title = Groeperen op maker
gallery-group-tags = Tags
gallery-group-tags-title = Groeperen op tags
gallery-include-automatic-tags = Automatische tags opnemen
gallery-include-automatic-tags-title = Tags opnemen die Zotero toevoegt vanuit trefwoorden en onderwerpen
gallery-group-subcollections = Subcollecties
gallery-group-subcollections-title = Groeperen op subcollecties
gallery-group-classes = Bijeenkomsten
gallery-group-classes-title = Groeperen op bijeenkomsten
gallery-layout-cover = Omslag
gallery-layout-cover-title = Omslagafbeelding
gallery-layout-card = Kaart
gallery-layout-card-title = Reading cards
gallery-layout-annotations = Annotaties
gallery-layout-annotations-title = Omslagen met alle annotaties
gallery-annotations-empty = Geen annotaties
gallery-annotations-none-heading = Geen annotaties
gallery-preview-none-heading = Geen voorvertoning
gallery-annotations-show-empty = Items zonder annotaties tonen
gallery-layout-magazine = Voorvertoning
gallery-layout-magazine-title = Omslagen met fragmentvoorvertoningen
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
gallery-note-add = Persoonlijke notitie toevoegen
gallery-note-edit = Persoonlijke notitie bewerken
gallery-note-remove = Persoonlijke notitie verwijderen
gallery-note-label = Persoonlijke notitie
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
magazine-shelf-watch = Kijken
magazine-shelf-watch-title = Onlangs toegevoegde video’s
magazine-shelf-listen = Luisteren
magazine-shelf-listen-title = Onlangs toegevoegde audio
magazine-highlights = Markeringen
magazine-blurb-open = Dit fragment in de lezer openen
gallery-options-aria = Opties voor galerijweergave
gallery-options-title = Weergaveopties
gallery-menu-view = Weergave
gallery-menu-sort = Sorteren
gallery-menu-group = Groeperen op
gallery-menu-type-size = Tekstgrootte
gallery-type-small = Klein
gallery-type-small-title = Kleinere voorvertoningstekst
gallery-type-large = Groot
gallery-type-large-title = Grotere voorvertoningstekst
gallery-in-this-collection = In deze collectie
gallery-open-collection = Ga naar { $name }
gallery-groups-nav-aria = Groepen
gallery-group-jump = { $name } tonen
gallery-prefs-summary = { $layout } / { $sort } / { $group }
gallery-page-of = Pagina { $page } van { $total }
gallery-save-globally = Opslaan als standaard
gallery-save-globally-title = Deze optie als standaard voor alle collecties opslaan
gallery-save-globally-active-title = De instelling van deze collectie wijkt af van de standaard. Klik om als standaard op te slaan.
galleryTour-settings-title = Galerijopties
galleryTour-settings-desc =
    Gallery is your reading-list view for this collection (separate from Syllabus classes). Open the menu in the corner to switch layout, sort, and grouping — we’ll walk through the layouts.
galleryTour-cover-title = Omslagweergave
galleryTour-cover-desc =
    Omslag toont elk item als omslagbeeld — boeken, artikelen en webpagina’s in één oogopslag.
galleryTour-magazine-title = Voorvertoningsweergave
galleryTour-magazine-desc =
    Voorvertoning toont elke omslag naast het fragment, zoals Annotaties maar met blurbs in plaats van markeringen. Items zonder voorvertoning staan in een omslagrij.
galleryTour-card-title = Kaartweergave
galleryTour-card-desc =
    Cards show title, creators, and notes in a reading column. Here they’re grouped by item type so similar items sit together.
galleryTour-choose-title = Standaard kiezen
galleryTour-choose-desc =
    Met welke lay-out moet Galerij openen? Je kunt dit later wijzigen in de Zotero Syllabus-voorkeuren of met Opslaan als standaard.
galleryTour-skip = Overslaan

# Reading schedule
schedule-edit-settings = Instellingen van het leesschema bewerken
schedule-empty-title = Geen lectuur ingepland
schedule-empty-desc = Voeg leesdata toe aan bijeenkomsten om ze hier te zien.
schedule-this-week = Deze week
schedule-next-week = Volgende week
schedule-settings-title = Instellingen van het leesschema
schedule-settings-library = Bibliotheekcollectie
schedule-settings-checkbox = Collectie “Leesschema” genereren?
schedule-apply-to-pinned = Toepassen op Pinned
schedule-day-managed-banner = Automatisch beheerd vanuit uw syllabi. Wijzigingen hier worden overschreven.
schedule-day-empty = Geen lectuur ingepland voor deze dag.
schedule-window-empty = Nog geen lectuur in het schemavenster. Voeg leesdata toe aan bijeenkomsten om ze hier te zien.
schedule-no-dates = Geen data
schedule-class-named = { $nomenclature } { $number }: { $name }
schedule-of-collection = in { $name }
schedule-of-collection-in-library = in { $collection } ({ $library })
schedule-open-syllabus = Syllabus van { $title } openen
class-folder-managed-banner = Automatisch beheerd vanuit deze syllabus. Wijzigingen in deze map worden overschreven.

# Pinned (Reading Schedule)
pinned-section-heading = Pinned
pinned-hide = Verbergen
pinned-show = Tonen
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
column-reading-instructions = Leesaanwijzingen
column-status = Status
column-reading-time = Leestijd
column-syllabus-info = Syllabus bijeenkomst / opdracht
column-syllabus-priority = Syllabusprioriteit
column-personal-reading-order = Persoonlijke leesvolgorde
column-class-hash = #{ $number }

# Progress / dialogs
dialog-save-export = Syllabusexport opslaan
progress-import-success-title = Import geslaagd
progress-import-success-text = Syllabusmetadata succesvol geïmporteerd en samengevoegd
progress-import-error-title = Importfout
progress-import-bad-file = Zet een .syllabus-bestand neer
progress-print-preparing = Syllabus voorbereiden…
progress-print-failed = Syllabus kon niet worden opgeslagen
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
dialog-save-pdf = Syllabus-PDF opslaan
file-filter-pdf = PDF
dialog-save-word = Syllabus als Word opslaan
file-filter-word = Word
dialog-save-markdown = Syllabus als Markdown opslaan
file-filter-markdown = Markdown
dialog-save-html = Syllabus als HTML opslaan
file-filter-html = HTML
progress-saving-pdf = PDF opslaan…
dialog-save-file = Bestand opslaan
progress-translator-install-error = Fout bij het installeren van leeslijst-scrapers
progress-migrate-start =
    { $count ->
        [one] { $count } syllabus migreren naar collectienotities…
       *[other] { $count } syllabi migreren naar collectienotities…
    }
progress-migrate-item = { $current } van { $total } migreren…
progress-migrate-done =
    { $count ->
        [one] { $count } syllabus gemigreerd
       *[other] { $count } syllabi gemigreerd
    }
progress-migrate-empty-cleared =
    { $count ->
        [one] { $count } lege voorkeur gewist
       *[other] { $count } lege voorkeuren gewist
    }
progress-migrate-not-found =
    { $count ->
        [one] { $count } collectie niet gevonden
       *[other] { $count } collecties niet gevonden
    }
progress-migrate-failed = { $count } mislukt
progress-migrate-remaining = { $count } over in voorkeuren
reading-time-minutes = { $minutes } min
reading-time-hours =
    { $hours ->
        [one] { $hours } uur
       *[other] { $hours } uur
    }
reading-time-hours-and-minutes =
    { $hours ->
        [one] { $hours } uur { $minutes } min
       *[other] { $hours } uur { $minutes } min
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
my-annotations-empty-color-filter = Geen annotaties komen overeen met de geselecteerde kleuren
my-annotations-empty-tag-filter = Geen annotaties komen overeen met de geselecteerde tags
my-annotations-empty-filters = Geen annotaties komen overeen met de geselecteerde filters
my-annotations-search-placeholder = Citaten en opmerkingen doorzoeken
my-annotations-search-aria = Annotaties zoeken
my-annotations-search-clear = Zoekopdracht wissen
my-annotations-search-scope-aria = Search in
my-annotations-search-scope-both = Annotations and Full Text
my-annotations-search-scope-annotations = Annotations Only
my-annotations-search-scope-fulltext = Full Text Only
my-annotations-empty-search = Geen annotaties komen overeen met deze zoekopdracht
my-annotations-desc = Your highlights and notes across sources, in chronological order.
my-annotations-order-newest-last = Newest last
my-annotations-order-newest-last-title = Oldest at the top, newest at the bottom
my-annotations-order-newest-first = Newest first
my-annotations-order-newest-first-title = Newest at the top, oldest at the bottom
annotations-quote-order-menu = Annotaties sorteren
annotations-quote-order-location = Locatie
annotations-quote-order-location-title = Citaten ordenen op positie in het document
annotations-quote-order-date-added = Toegevoegd
annotations-quote-order-date-added-title = Citaten ordenen op toevoegdatum (oudste eerst)
annotations-activity-gap-later =
    { $unit ->
        [day] { $count ->
            [one] een dag later
           *[other] { $count } dagen later
        }
        [week] { $count ->
            [one] een week later
           *[other] { $count } weken later
        }
        [month] { $count ->
            [one] een maand later
           *[other] { $count } maanden later
        }
        [year] { $count ->
            [one] een jaar later
           *[other] { $count } jaar later
        }
       *[other] later
    }
annotations-activity-gap-earlier =
    { $unit ->
        [day] { $count ->
            [one] een dag eerder
           *[other] { $count } dagen eerder
        }
        [week] { $count ->
            [one] een week eerder
           *[other] { $count } weken eerder
        }
        [month] { $count ->
            [one] een maand eerder
           *[other] { $count } maanden eerder
        }
        [year] { $count ->
            [one] een jaar eerder
           *[other] { $count } jaar eerder
        }
       *[other] eerder
    }
my-annotations-load-previous = Load previous
my-annotations-load-previous-loading = Loading…
my-annotations-end = Your first annotation
my-annotations-end-search = Start of results
my-annotations-open-in-reader = Open in reader
my-annotations-area-image = Afbeelding van gebiedsannotatie
my-annotations-open-feed = Annotatiefeed openen
my-annotations-isolated-for = Annotaties voor { $title }
my-annotations-show-all-items = Annotaties van alle items tonen
my-annotations-timeline-aria = Annotatietijdlijn
my-annotations-timeline-untitled = Annotatie
my-annotations-timeline-gap = Onderbreking tussen maanden
my-annotations-timeline-year-gap = Onderbreking tussen jaren
my-annotations-timeline-collapse = Tijdlijn inklappen
my-annotations-timeline-expand = Tijdlijn uitklappen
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
my-annotations-menu-color = Filteren op kleur
my-annotations-menu-color-clear = Kleurfilter wissen
my-annotations-menu-tag = Filteren op tag
my-annotations-menu-tag-clear = Tagfilter wissen
my-annotations-menu-tag-add = Tag toevoegen
my-annotations-menu-tag-remove = Tag “{ $tag }” verwijderen
my-annotations-color-swatch = { $color }
my-annotations-color-yellow = Geel
my-annotations-color-light-yellow = Lichtgeel
my-annotations-color-red = Rood
my-annotations-color-green = Groen
my-annotations-color-blue = Blauw
my-annotations-color-purple = Paars
my-annotations-color-magenta = Magenta
my-annotations-color-orange = Oranje
my-annotations-color-gray = Grijs
my-annotations-menu-copy = Copy
my-annotations-menu-copy-desc = Applied when copying annotations from this feed.
my-annotations-copy-blockquote = Prefix with Markdown blockquotes (>)
my-annotations-copy-cite-key = Append Pandoc cite keys ({"[@…]"})
my-annotations-page = p. { $page }
my-annotations-stream-tags-aria = Tags
my-annotations-batch-aria = Batchacties voor annotaties
my-annotations-batch-selected =
    { $count ->
        [one] { $count } geselecteerd
       *[other] { $count } geselecteerd
    }
my-annotations-batch-select = Annotatie selecteren
my-annotations-batch-tag = Taggen
my-annotations-batch-tag-placeholder = Tagnaam
my-annotations-batch-tag-apply = Toepassen
my-annotations-batch-untag = Tag verwijderen
my-annotations-batch-untag-empty = Geen tags op geselecteerde annotaties
my-annotations-batch-untag-tag = Tag “{ $tag }” verwijderen
my-annotations-batch-recolour = Van kleur veranderen
my-annotations-batch-recolour-swatch = Verander kleur naar { $color }
my-annotations-batch-clear = Alles deselecteren
my-annotations-related =
    { $count ->
        [one] { $count } Gerelateerd
       *[other] { $count } Gerelateerd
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
tree-tooltip-reading-schedule = Leesschema (automatisch beheerd)
tree-tooltip-auto-managed = Automatisch beheerd door Zotero Syllabus
tree-tooltip-syllabus = Syllabus

# User guide sample items (created at tour time; not used as match keys)
tour-sample-reading-1 = Voorbeeldtekst: Aan de slag met cursuslijsten
tour-sample-reading-2 = Voorbeeldtekst: Annoteren tijdens het lezen
tour-sample-reading-3 = Voorbeeldtekst: De week vooruit plannen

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
curriculum-export = Exporteren
curriculum-export-pdf = PDF
curriculum-export-html = HTML
curriculum-dialog-save-html = Curriculumkaart als HTML opslaan
curriculum-publish-confirm-title = Curriculumkaart online publiceren?
curriculum-publish-confirm-text = Hiermee wordt een momentopname van de kaart, inclusief omslagafbeeldingen, naar een openbare URL geüpload. Bijlagen worden niet geüpload. Iedereen met de link kan hem openen.
curriculum-unpublish-title = Publicatie van curriculumkaart intrekken?
curriculum-unpublish-confirm = De online kopie van deze curriculumkaart verwijderen? De openbare link werkt dan niet meer.
curriculum-unpublish-failed = Kan publicatie van curriculumkaart niet intrekken
curriculum-publish-status-button = Openbare link
publish-status-live = Openbare link is actief
select-collection-window =
    .title = Add collections / items
select-collection-title = Add collections / items
select-collection-dialog =
    .buttonlabelaccept = Select
    .buttonlabelextra1 = Een ander curriculum insluiten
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
curriculum-menu-add-to-curriculum = Toevoegen aan curriculum

item-curriculum-pane-multi-selected = Select a single item to see its curriculum links.
item-curriculum-pane-empty = Not part of any curriculum yet.
item-curriculum-pane-part-of = Part of
item-curriculum-pane-open-curriculum = Open in Curriculum
item-curriculum-pane-via-curriculum = Via { $name }
item-curriculum-pane-preceding = Pre-reading
item-curriculum-pane-following = Read after
item-curriculum-pane-untitled-item = Untitled item
