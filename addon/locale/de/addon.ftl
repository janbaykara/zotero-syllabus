startup-begin = Addon wird geladen
startup-finish = Addon ist bereit
enable-syllabus-title = In einen Lehrplan umwandeln?
enable-syllabus-message = „{ $name }“ in einen Lehrplan umwandeln? Eine Lehrplan-Notiz wird in dieser Sammlung gespeichert.
enable-subcollections-title = Untersammlungen für Sitzungen verwalten?
enable-subcollections-message =
    Wenn Sie dies aktivieren, verwaltet das Plugin Untersammlungen unter „{ $name }“. Bereits vorhandene Ordner können dabei gelöscht oder überschrieben werden.

    Was passiert:

    • Pro Sitzung mit zugewiesenen Texten wird ein Ordner angelegt oder übernommen und so umbenannt, dass er zum Lehrplan passt (zum Beispiel „Sitzung 1: Titel“).

    • Sitzungen ohne zugewiesene Texte erhalten keinen Ordner. Vorhandene Ordner für solche Sitzungen werden entfernt.

    • Untersammlungen, die keine solchen Sitzungsordner sind — und die keine eigene Lehrplan-Notiz haben — werden gelöscht. Einträge werden nicht aus der Bibliothek gelöscht; sie bleiben in der übergeordneten Sammlung.

    • Die Einträge jedes Sitzungsordners werden aus der Lehrplan-Notiz überschrieben. Überzählige Einträge werden nur aus dem Ordner entfernt.

    • Wenn Sie eine Sitzung aus dem Lehrplan entfernen, wird der zugehörige Sitzungsordner gelöscht.

    • Wenn Sie einen Sitzungsordner löschen, der noch zugewiesene Texte hat, legt das Plugin ihn erneut an.

    Wenn Sie dies später deaktivieren, werden Ordner nicht mehr verwaltet; vorhandene Ordner bleiben erhalten.

    Fortfahren?
enable-reading-schedule-collection-title = Sammlung „Lektüreplan“ erzeugen?
enable-reading-schedule-collection-message =
    Wenn Sie dies aktivieren, wird in Meine Bibliothek eine Sammlung oberster Ebene „Lektüreplan“ angelegt, mit einem Ordner für jedes Lesedatum (ab vor 10 Tagen).

    Was passiert:

    • Datumsordner werden automatisch aus Ihren Lehrplänen angelegt, umbenannt und gefüllt.

    • Einträge in diesen Ordnern werden aus dem Plan überschrieben. Überzählige Einträge werden nur aus dem Ordner entfernt — nicht aus der Bibliothek.

    • Wenn Sie die Sammlung oder einen Datumsordner löschen, legt das Plugin sie erneut an, solange diese Einstellung aktiv ist.

    • Lehrpläne in Gruppenbibliotheken werden nicht einbezogen (Einträge können Bibliotheken nicht überschreiten).

    Wenn Sie dies später deaktivieren, werden die Sammlung „Lektüreplan“ und ihre Datumsordner gelöscht. Die Einträge in Ihren Lehrplänen bleiben erhalten.

    Fortfahren?
disable-reading-schedule-collection-title = Sammlung „Lektüreplan“ entfernen?
disable-reading-schedule-collection-message =
    Wenn Sie dies deaktivieren, werden die verwaltete Sammlung „Lektüreplan“ und ihre Datumsordner gelöscht.

    Einträge werden nicht aus Ihrer Bibliothek gelöscht; sie bleiben in ihren ursprünglichen Lehrplan-Sammlungen.

    Fortfahren?
prefs-title = Zotero Syllabus
prefs-table-title = Titel
prefs-table-detail = Detail
tabpanel-lib-tab-label = Bibliotheks-Tab
tabpanel-reader-tab-label = Reader-Tab
menu-toggle-bibliography = Bibliografie ein-/ausblenden
managed-folder-banner-title = Automatisch verwalteter Ordner
managed-folder-banner-class =
    Fügen Sie hier keine Einträge hinzu und entfernen Sie keine. Dieser Sitzungsordner wird mit dem Lehrplan synchron gehalten; manuelle Änderungen werden überschrieben.
managed-folder-banner-schedule =
    Fügen Sie hier keine Einträge hinzu und entfernen Sie keine. Dieser Lektüreplan-Ordner wird mit Ihren Lehrplänen synchron gehalten; manuelle Änderungen werden überschrieben.
managed-folder-banner-pinned =
    Don’t add or remove items here. This folder mirrors items you’ve pinned; pin or unpin elsewhere to change membership.
menuHelp-openUserGuide = Benutzerhandbuch von Zotero Syllabus öffnen
menuHelp-openDocumentation = Zotero Syllabus-Dokumentation
menuHelp-openDiscord = Discord
menuHelp-openIssues = GitHub Issues
menuHelp-openReddit = Reddit
menuHelp-openForum = Zotero Forum
userGuide-start-title = Willkommen bei Zotero Syllabus
userGuide-start-desc =
    Two ways to use a collection: Syllabus structures a course by class or week; Gallery is a reading list with covers and your own order — no classes required. Home, due dates, and an annotation feed sit alongside.
userGuide-start-close = Später erinnern
userGuide-exit = Tour beenden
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
userGuide-collection-title = Mit einer Sammlung beginnen
userGuide-collection-desc =
    Lehrpläne liegen auf Sammlungen. Wir öffnen eine Übungs-Sammlung „Syllabus Tour“ mit einigen Beispieltexten.
userGuide-gallery-vs-syllabus-title = Gallery vs Syllabus
userGuide-gallery-vs-syllabus-desc =
    Same collection, two toolbar views. Gallery browses it as a reading list (covers and your own order). Syllabus organizes it by class or week for a course — after Turn into Syllabus. You can switch anytime; this tour continues with Syllabus.
userGuide-syllabusButton-title = In einen Lehrplan umwandeln
userGuide-syllabusButton-desc =
    Klicken Sie in der Eintrags-Werkzeugleiste auf In Lehrplan umwandeln, um diese Sammlung in eine Kursgliederung zu verwandeln. Die Tour wechselt automatisch dorthin.
userGuide-addClass-title = Eine Sitzung hinzufügen
userGuide-addClass-desc =
    Sitzungen (oder Wochen / Termine — die Bezeichnung können Sie später ändern) sind die Abschnitte Ihres Lehrplans. Fügen Sie eine hinzu, um zu beginnen.
userGuide-assign-title = Lektüre zuweisen
userGuide-assign-desc =
    Ziehen Sie Einträge in eine Sitzung, oder Rechtsklick → Einer Sitzung zuweisen. Nicht zugewiesene Einträge bleiben unter Weiterführende Literatur.
userGuide-itemPane-title = Im Eintragsbereich bearbeiten
userGuide-itemPane-desc =
    Wählen Sie eine Lektüre, um Sitzungsnummer, Priorität, Hinweise und Erledigt-Status im Abschnitt Lektüreaufgaben festzulegen.
userGuide-readingDate-title = Ein Fälligkeitsdatum setzen
userGuide-readingDate-desc =
    Jede Sitzung kann ein Lesedatum haben. Beim Klick auf Weiter setzen wir eines für Sitzung 1 — danach können Sie den Lektüreplan öffnen.
userGuide-readingSchedule-title = Lektüreplan öffnen
userGuide-readingSchedule-desc =
    Der Lektüreplan sammelt Sitzungen mit Fälligkeitsdatum aus all Ihren Lehrplänen. Weiter öffnet ihn, damit Sie sehen, was ansteht.
userGuide-readingSchedule-light-title = Open Reading Schedule
userGuide-readingSchedule-light-desc =
    The Reading Schedule tab gathers class due dates across your syllabi. Next opens it from the tab bar.
userGuide-home-title = Home view
userGuide-home-desc =
    Open Home from the tab bar for shelves of pinned items, recently read, and upcoming deadlines in your library. Next opens it.
userGuide-subcollections-title = Optional: Sitzungsordner
userGuide-subcollections-desc =
    Möchten Sie Ordner-Spiegel pro Sitzung? Aktivieren Sie Untersammlungen für Sitzungen in den Einstellungen. Lassen Sie dies aus, sofern das Plugin Unterordner nicht verwalten soll.
userGuide-finish-title = Sie sind startklar
userGuide-finish-desc =
    Diese Tour können Sie jederzeit über Hilfe → Benutzerhandbuch von Zotero Syllabus öffnen erneut aufrufen. Viel Erfolg beim Studium!
userGuide-finish-community =
    Questions, bugs, or ideas? Join the conversation:
userGuide-link-discord = Discord
userGuide-link-issues = GitHub Issues
userGuide-link-forum = Zotero Forum
userGuide-link-reddit = Reddit
userGuide-finish-prefs-title = You’re set
userGuide-finish-prefs-desc =
    Turn views on or off anytime in Preferences → Zotero Syllabus → Views. You can reopen this tour from Help.
userGuide-empty-title = Diese Sammlung nach Sitzung gliedern
userGuide-empty-desc =
    Fügen Sie Sitzungen für jede Woche oder jeden Termin hinzu und weisen Sie Lektüre zu. Sie können auch eine kurze geführte Tour machen.
userGuide-empty-tour = Tour starten

# Shared
app-name = Zotero Syllabus
this-collection = diese Sammlung
untitled = Ohne Titel
nav-back = Zurück
nav-previous = Zurück
nav-next = Weiter

# View tabs / toolbar
view-tab-checklist = Checkliste
view-tab-checklist-tooltip = Als Checkliste anzeigen
view-tab-syllabus = Lehrplan
view-tab-syllabus-tooltip = Als Lehrplan anzeigen
view-tab-create-syllabus = In Lehrplan umwandeln
view-tab-create-syllabus-tooltip = Diese Sammlung in einen Lehrplan umwandeln
view-tab-table = Tabelle
view-tab-table-tooltip = Als Tabelle anzeigen
view-tab-gallery = Galerie
view-tab-gallery-tooltip = Als Galerie anzeigen
view-tab-explorer = Startseite
toolbar-home-open = Startseite öffnen
view-tab-reading-schedule = Lektüreplan
reading-schedule-desc = Class due dates across your syllabi, so you can see what’s next.
view-tab-my-annotations = Meine Annotationen
toolbar-my-annotations-open = Open Annotation Feed
toolbar-reading-schedule-review = Lektüreplan prüfen
toolbar-reading-schedule-open = Lektüreplan öffnen

# Context menus
menu-set-priority = Zuweisungspriorität festlegen
menu-none = (Keine)
menu-assign-to-class = Einer Sitzung zuweisen
menu-no-collection = (Keine Sammlung ausgewählt)
menu-class-label = { $nomenclature } { $number }
menu-add-to-new-class = Zu neuer { $nomenclature } { $number } hinzufügen
menu-search-classes = Sitzungen durchsuchen…
menu-set-reading-status = Lesestatus festlegen
status-done = Erledigt
status-not-done = Nicht erledigt

# Syllabus page
page-toc-title = Inhaltsverzeichnis
placeholder-add-title = Titel hinzufügen…
page-density-cycle = Wechseln zu { $next }
page-density-row = Zeile
page-density-standard = Standard
page-density-expanded = Erweitert
page-reader-enable = Kontrollkästchen aktivieren
page-reader-disable = Kontrollkästchen deaktivieren
page-export = Lehrplan-Datei exportieren
page-import = Lehrplan-Datei importieren
page-edit-settings = Lehrplaneinstellungen bearbeiten
page-lock = Lehrplan sperren
page-unlock = Lehrplan entsperren
page-lock-search = Während der Suche gesperrt
page-view-options-aria = Syllabus view options
page-view-checkboxes = Kontrollkästchen anzeigen
page-view-notes = Notizen anzeigen
page-print = Syllabus als PDF, Word, Markdown oder HTML speichern
page-save-pdf = PDF
page-save-word = Word
page-save-markdown = Markdown
page-save-html = HTML
page-publish = Publish online…
print-notes-excluded = Klassenzettel bleiben privat und werden nicht einbezogen.
placeholder-course-code = Veranstaltungskennung
placeholder-institution = Hochschule
placeholder-add-description = Beschreibung hinzufügen…
page-add-class = { $nomenclature } { $number } hinzufügen
page-drop-import-file = Dateien ablegen, um sie dieser Sammlung hinzuzufügen
further-reading-heading = Weiterführende Literatur
sort-label = Sortieren
further-reading-sort-aria = Weiterführende Literatur sortieren
further-reading-add-readings-aria = Add items to further reading
sort-by-title = Titel
sort-by-creator = Verfasser
sort-by-date = Datum
further-reading-empty-desc = Einträge in diesem Abschnitt sind keiner Sitzung zugewiesen.
unnumbered-add-readings-aria = Add items to the unnumbered section
unnumbered-add-note-aria = Notiz zum unnummerierten Abschnitt hinzufügen
unnumbered-dropzone-hint = Drag items here
further-reading-dropzone-hint = Drag items to { further-reading-heading }
toc-empty = Keine Sitzungen vorhanden
placeholder-url = https://
links-delete = Link löschen
links-edit = Link bearbeiten
links-add = Link hinzufügen
bibliography-heading = Bibliografie

# Class groups / cards
mark-done = Als erledigt markieren
mark-not-done = Als nicht erledigt markieren
class-due-date-label = Fällig am:
class-reset-sort = Sortierung zurücksetzen
class-move-up = { $nomenclature } nach oben
class-move-down = { $nomenclature } nach unten
class-delete = { $nomenclature } löschen
class-insert-here = { $nomenclature } hier hinzufügen
class-dropzone-hint = Einträge auf { $nomenclature } { $number } ziehen
class-add-readings = Add items
class-add-readings-aria = Add items to { $nomenclature } { $number }
class-add-note = Notiz hinzufügen
class-add-section = Abschnitt hinzufügen
class-add-section-aria = Abschnitt zu { $nomenclature } { $number } hinzufügen
class-section-title-placeholder = Abschnittstitel
class-section-description-placeholder = Abschnittsbeschreibung hinzufügen…
class-section-delete = Abschnitt entfernen
class-section-delete-aria = Abschnitt entfernen und Einträge in die Klasse verschieben
class-section-move-up = Abschnitt nach oben verschieben
class-section-move-down = Abschnitt nach unten verschieben
class-section-dropzone-hint = Einträge hier ablegen
class-note-priority = Klassnotiz
class-note-open = Notiz öffnen
due-date-clear = Fälligkeitsdatum löschen
due-date-add = Fälligkeitsdatum hinzufügen
placeholder-select-date = Datum wählen
item-in-publication = in { $name }
attachment-url = URL
attachment-pdf = PDF
attachment-snapshot = Schnappschuss
attachment-epub = EPUB
attachment-html = HTML
attachment-doc = DOC
attachment-txt = TXT
attachment-zip = ZIP
attachment-file = Datei
attachment-view = Anzeigen
attachment-open = { $label } öffnen
assignment-duplicate = Aufgabe duplizieren
assignment-duplicate-label = Duplizieren
assignment-edit-instructions = Lesehinweise bearbeiten
assignment-edit-instructions-label = Hinweise
assignment-unassign-class = Aus Sitzung entfernen
assignment-unassign-syllabus = Aus Lehrplan entfernen
assignment-unassign-label = Zuweisung aufheben
priority-set-to = Priorität auf { $name } setzen
priority-clear = Priorität löschen
priority-none = Keine Priorität
youtube-play = { $title } auf YouTube abspielen

# Item pane
item-pane-not-found = Eintrag nicht gefunden
item-pane-none-selected = Keine Einträge ausgewählt
item-pane-n-selected = { $count } Einträge ausgewählt
item-pane-current-view = aktuelle Ansicht
item-pane-also-assigned = außerdem zugewiesen an
item-pane-assignment-n = Aufgabe #{ $number }
item-pane-assignment-for = für { $title }
item-pane-due = Fällig { $date }
item-pane-reference-material = Referenzmaterial
item-pane-class-named = { $nomenclature } { $number }: { $title }
item-pane-mark-done = Als erledigt markieren
placeholder-class-number = z. B. 1, 2, 3…
field-priority = Priorität
field-instructions = Hinweise
placeholder-instructions = Hinweise zu dieser Aufgabe hinzufügen…
assignment-delete = Aufgabe löschen
item-pane-select-collection = Wählen Sie eine Sammlung, um Lehrplan-Aufgaben anzuzeigen
item-pane-add-to-class = Zu einer Sitzung hinzufügen…
item-pane-create-assignment = Aufgabe erstellen
item-pane-show-in-syllabus = Show in syllabus
add-to-class-window-title = Zu einer Sitzung hinzufügen
add-to-class-search = Lehrpläne und Sitzungen durchsuchen
add-to-class-empty = Keine passenden Sitzungen
add-to-class-no-syllabi = Wandle zuerst eine Sammlung in einen Lehrplan um, um Lektüre Sitzungen zuzuweisen.
add-to-class-syllabus-in-library = { $syllabus } ({ $library })
add-to-class-choose-syllabus = Syllabus wählen
add-to-class-choose-class = Sitzung wählen
add-to-class-search-link = Suchen…
add-to-class-back = Zurück
add-to-class-cancel = Abbrechen

# Settings
settings-title = Lehrplaneinstellungen
settings-window-title = Einstellungen für { $name }
settings-view = View
settings-view-desc = Dichte und Kontrollkästchen für diesen Lehrplan.
settings-density = Density
settings-file = Move or copy this syllabus
settings-file-desc = Use Zotero’s built-in RDF export and import — not a separate .syllabus file.
settings-file-zotero-rdf = To move a syllabus between libraries or machines: select the collection → File → Export Library… (or right-click → Export Collection…) as Zotero RDF, then File → Import… in the destination library. Syllabus structure travels with the collection note. Do not use a bespoke .syllabus file.
settings-back = Zurück zur Lehrplan-Ansicht
settings-nomenclature = Bezeichnung
settings-nomenclature-desc = Wählen Sie die Bezeichnung für einzelne Termine (z. B. „Woche“, „Klasse“, „Sitzung“, „Abschnitt“).
settings-singular = Einzahl
settings-nomenclature-placeholder = z. B. Woche, Klasse, Sitzung, Abschnitt
settings-plural-label = Mehrzahl:
settings-subcollections = Untersammlungen für Sitzungen
settings-subcollections-desc = Wenn aktiviert, erhält jede Sitzung mit zugewiesenen Texten einen Ordner unter dieser Sammlung.
settings-subcollections-checkbox = Untersammlungen anlegen?
settings-bib-style = Bibliografiestil
settings-bib-style-desc = Wählen Sie einen CSL-Stil (Citation Style Language) für bibliografische Nachweise.
settings-citation-style = Zitierstil
settings-user-default = Nutzerstandard
settings-user-default-named = Nutzerstandard: { $name }
settings-priorities = Prioritäten
settings-priorities-desc = Prioritätsnamen, Farben und Reihenfolge für diesen Syllabus anpassen.
settings-priorities-global-title = Globale Prioritäts-Standards
settings-priorities-global-desc = Neue Syllabi kopieren diese Prioritäten. Bestehende behalten ihre eigenen Listen.
settings-priorities-global-link = Globale Standards bearbeiten…
settings-priorities-global-done = Fertig
settings-priorities-global-reset = Auf integrierte Standards zurücksetzen
settings-priorities-set-global = Als globale Standards verwenden
settings-priorities-set-global-confirm-title = Als globale Standards verwenden?
settings-priorities-set-global-confirm-message =
    Damit werden Ihre globalen Prioritäts-Standards durch die Prioritäten dieses Syllabus ersetzt. Neue Syllabi kopieren diese Namen, Farben und Reihenfolge. Bestehende Syllabi ändern sich nicht.
settings-priorities-set-global-done = Als globale Standards für neue Syllabi gespeichert
settings-priorities-reset-global = Auf globale Standards zurücksetzen
settings-priorities-reset-global-confirm-title = Auf globale Standards zurücksetzen?
settings-priorities-reset-global-confirm-message =
    Dadurch werden die Prioritäten dieses Syllabus durch Ihre globalen Standards ersetzt. Lesungen mit Prioritäten, die nicht in der globalen Liste vorkommen, müssen verschoben oder entfernt werden.
settings-priorities-reset-global-done = Prioritäten auf globale Standards zurückgesetzt
settings-add-priority = Neue Priorität hinzufügen
settings-add-priority-button = Priorität hinzufügen
settings-new-priority-name = Neue Priorität
settings-priority-move-up = Nach oben
settings-priority-move-down = Nach unten
settings-priority-color = Prioritätsfarbe
settings-priority-name-placeholder = Prioritätsname
settings-priority-delete = Priorität löschen
settings-priority-delete-title = Priorität löschen?
settings-priority-delete-message =
    { $count ->
        [one] { $count } Lesung verwendet „{ $name }“. Legen Sie fest, was damit geschehen soll, bevor Sie diese Priorität löschen.
       *[other] { $count } Lesungen verwenden „{ $name }“. Legen Sie fest, was damit geschehen soll, bevor Sie diese Priorität löschen.
    }
settings-priority-delete-migrate-label = Lesungen verschieben nach
settings-priority-delete-migrate = Verschieben und löschen
settings-priority-delete-clear = Priorität entfernen
settings-priority-delete-cancel = Abbrechen
settings-priority-name-label = Name
settings-priority-preview = Vorschau:
priority-default-course-info = Kursinformationen
priority-default-essential = Pflicht
priority-default-recommended = Empfohlen
priority-default-optional = Optional

# Gallery
gallery-pinned-header =
    Items you’ve pinned for quick access. Pin or unpin from an item’s context menu or the Reading Schedule. Collections you pin stay on Home and Reading Schedule, not in this folder.
gallery-add-readings-aria = Add items to this collection
gallery-add-items = Add items
gallery-empty-filtered = Keine passenden Einträge.
gallery-empty = Keine Einträge in dieser Sammlung.
gallery-empty-title = Start a reading list
gallery-empty-desc =
    Add papers, books, or articles to this collection. Choose Reading order in the sort menu to arrange them, and optionally add a short description under the title.
gallery-untagged = Ohne Schlagwörter
gallery-untagged-desc = Einträge in diesem Abschnitt haben keine Schlagwörter.
gallery-uncredited = Ohne Urheber
gallery-uncredited-desc = Einträge in diesem Abschnitt haben keinen Urheber.
gallery-empty-subcollections = Keine Untersammlungen oder Einträge in dieser Sammlung.
gallery-unnumbered = Unnummeriert
gallery-unnumbered-desc = Zugewiesen ohne Sitzungsnummer.
gallery-sort-auto = Auto
gallery-sort-auto-title = Automatic order (reading order when set, otherwise collection order)
gallery-sort-auto-title-syllabus = Automatic order (reading order, then class, then collection)
gallery-sort-az = A–Z
gallery-sort-az-title = Nach A–Z sortieren
gallery-sort-date = Veröffentlicht
gallery-sort-date-title = Nach Veröffentlichungsdatum sortieren (neueste zuerst)
gallery-sort-date-added = Hinzugefügt
gallery-sort-date-added-title = Nach Hinzufügedatum sortieren (neueste zuerst)
gallery-sort-personal-order = Lesereihenfolge
gallery-sort-personal-order-title = Persönliche Lesereihenfolge (Ziehen zum Umsortieren)
gallery-personal-order-unordered = Ungeordnet
gallery-personal-order-unordered-empty = Drag items here to remove them from your reading order
gallery-personal-order-landing-label = Reading order
gallery-personal-order-landing-empty = Drag items here to set your reading order
personal-reading-order-menu-add = Zur Leseordnung der Sammlung hinzufügen
personal-reading-order-menu-remove = Aus der Leseordnung der Sammlung entfernen
gallery-sort-last-read = Zuletzt gelesen
gallery-sort-last-read-title = Nach zuletzt gelesen sortieren (neueste zuerst)
gallery-group-none = Keine
gallery-group-none-title = Keine Gruppierung
gallery-group-auto = Automatisch
gallery-group-auto-title = Automatische Gruppierung
gallery-group-type = Typ
gallery-group-type-title = Nach Eintragstyp gruppieren
gallery-group-creator = Urheber
gallery-group-creator-title = Nach Urheber gruppieren
gallery-group-tags = Schlagwörter
gallery-group-tags-title = Nach Schlagwörtern gruppieren
gallery-include-automatic-tags = Automatische Schlagwörter einbeziehen
gallery-include-automatic-tags-title = Schlagwörter einbeziehen, die Zotero aus Schlagworten und Themen hinzufügt
gallery-group-subcollections = Untersammlungen
gallery-group-subcollections-title = Nach Untersammlungen gruppieren
gallery-group-classes = Sitzungen
gallery-group-classes-title = Nach Sitzungen gruppieren
gallery-layout-cover = Cover
gallery-layout-cover-title = Coverbild
gallery-layout-card = Karte
gallery-layout-card-title = Reading cards
gallery-layout-annotations = Annotationen
gallery-layout-annotations-title = Cover mit allen Annotationen
gallery-annotations-empty = Keine Annotationen
gallery-annotations-none-heading = Keine Annotationen
gallery-preview-none-heading = Keine Vorschau
gallery-annotations-show-empty = Einträge ohne Annotationen anzeigen
gallery-layout-magazine = Vorschau
gallery-layout-magazine-title = Cover mit Textvorschauen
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
gallery-menu-packing = Anordnung
gallery-packing-vertical = Vertikal
gallery-packing-vertical-title = Cover mit Abstracts in einer Leseliste
gallery-packing-grid = Raster
gallery-packing-grid-title = Gleich große Magazin-Kacheln
gallery-packing-packed = Gepackt
gallery-packing-packed-title = Magazinlayout mit gemischten Größen

# Gallery notes (collection-scoped child notes)
gallery-note-add = Persönliche Notiz hinzufügen
gallery-note-edit = Persönliche Notiz bearbeiten
gallery-note-remove = Persönliche Notiz entfernen
gallery-note-label = Persönliche Notiz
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
magazine-shelf-watch = Ansehen
magazine-shelf-watch-title = Zuletzt hinzugefügte Videos
magazine-shelf-listen = Anhören
magazine-shelf-listen-title = Zuletzt hinzugefügtes Audio
magazine-highlights = Hervorhebungen
magazine-blurb-open = Diesen Auszug im Reader öffnen
gallery-options-aria = Galerie-Ansichtsoptionen
gallery-options-title = Ansichtsoptionen
gallery-menu-view = Ansicht
gallery-menu-sort = Sortieren
gallery-menu-group = Gruppieren nach
gallery-menu-type-size = Textgröße
gallery-type-small = Klein
gallery-type-small-title = Kleinerer Vorschautext
gallery-type-large = Groß
gallery-type-large-title = Größerer Vorschautext
gallery-in-this-collection = In dieser Sammlung
gallery-open-collection = Zu { $name } wechseln
gallery-groups-nav-aria = Gruppen
gallery-group-jump = { $name } anzeigen
gallery-prefs-summary = { $layout } / { $sort } / { $group }
gallery-page-of = Seite { $page } von { $total }
gallery-save-globally = Als Standard speichern
gallery-save-globally-title = Diese Option als Standard für alle Sammlungen speichern
gallery-save-globally-active-title = Diese Sammlung weicht vom Standard ab. Klicken Sie, um sie als Standard zu speichern.
galleryTour-settings-title = Galerie-Optionen
galleryTour-settings-desc =
    Gallery is your reading-list view for this collection (separate from Syllabus classes). Open the menu in the corner to switch layout, sort, and grouping — we’ll walk through the layouts.
galleryTour-cover-title = Cover-Ansicht
galleryTour-cover-desc =
    Cover zeigt jeden Eintrag als Titelbild — Bücher, Aufsätze und Webseiten auf einen Blick.
galleryTour-magazine-title = Vorschauansicht
galleryTour-magazine-desc =
    Die Vorschau zeigt jedes Cover neben seinem Auszug – wie Annotationen, aber mit Blurbs statt Markierungen. Einträge ohne Vorschau stehen in einer Cover-Reihe.
galleryTour-card-title = Kartenansicht
galleryTour-card-desc =
    Cards show title, creators, and notes in a reading column. Here they’re grouped by item type so similar items sit together.
galleryTour-choose-title = Standard festlegen
galleryTour-choose-desc =
    Mit welchem Layout soll die Galerie öffnen? Sie können das später in den Zotero Syllabus-Einstellungen oder mit „Als Standard speichern“ ändern.
galleryTour-skip = Überspringen

# Reading schedule
schedule-edit-settings = Lektüreplan-Einstellungen bearbeiten
schedule-empty-title = Keine Lektüre geplant
schedule-empty-desc = Fügen Sie Sitzungen Lesedaten hinzu, um sie hier zu sehen.
schedule-this-week = Diese Woche
schedule-next-week = Nächste Woche
schedule-settings-title = Lektüreplan-Einstellungen
schedule-settings-library = Bibliothekssammlung
schedule-settings-checkbox = Sammlung „Lektüreplan“ erzeugen?
schedule-apply-to-pinned = Auf Pinned anwenden
schedule-day-managed-banner = Automatisch aus Ihren Lehrplänen verwaltet. Änderungen hier werden überschrieben.
schedule-day-empty = Für diesen Tag ist keine Lektüre geplant.
schedule-window-empty = Im Planungszeitraum ist noch keine Lektüre. Fügen Sie Sitzungen Lesedaten hinzu, um sie hier zu sehen.
schedule-no-dates = Keine Daten
schedule-class-named = { $nomenclature } { $number }: { $name }
schedule-of-collection = in { $name }
schedule-of-collection-in-library = in { $collection } ({ $library })
schedule-open-syllabus = Lehrplan für { $title } öffnen
class-folder-managed-banner = Automatisch aus diesem Lehrplan verwaltet. Änderungen in diesem Ordner werden überschrieben.

# Pinned (Reading Schedule)
pinned-section-heading = Pinned
pinned-hide = Ausblenden
pinned-show = Einblenden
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
column-reading-instructions = Lesehinweise
column-status = Status
column-reading-time = Lesezeit
column-syllabus-info = Lehrplan Sitzung / Aufgabe
column-syllabus-priority = Lehrplanpriorität
column-personal-reading-order = Persönliche Lesereihenfolge
column-class-hash = #{ $number }

# Progress / dialogs
dialog-save-export = Lehrplan-Export speichern
progress-import-success-title = Import erfolgreich
progress-import-success-text = Lehrplan-Metadaten erfolgreich importiert und zusammengeführt
progress-import-error-title = Importfehler
progress-import-bad-file = Bitte eine .syllabus-Datei ablegen
progress-print-preparing = Syllabus wird vorbereitet…
progress-print-failed = Syllabus konnte nicht gespeichert werden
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
dialog-save-pdf = Lehrplan-PDF speichern
file-filter-pdf = PDF
dialog-save-word = Syllabus als Word-Dokument speichern
file-filter-word = Word
dialog-save-markdown = Syllabus als Markdown speichern
file-filter-markdown = Markdown
dialog-save-html = Syllabus als HTML speichern
file-filter-html = HTML
progress-saving-pdf = PDF wird gespeichert…
dialog-save-file = Datei speichern
progress-translator-install-error = Fehler beim Installieren der Lektüreliste-Scraper
progress-migrate-start =
    { $count ->
        [one] { $count } Lehrplan wird in Sammlungsnotizen migriert…
       *[other] { $count } Lehrpläne werden in Sammlungsnotizen migriert…
    }
progress-migrate-item = { $current } von { $total } wird migriert…
progress-migrate-done =
    { $count ->
        [one] { $count } Lehrplan migriert
       *[other] { $count } Lehrpläne migriert
    }
progress-migrate-empty-cleared =
    { $count ->
        [one] { $count } leere Einstellung gelöscht
       *[other] { $count } leere Einstellungen gelöscht
    }
progress-migrate-not-found =
    { $count ->
        [one] { $count } Sammlung nicht gefunden
       *[other] { $count } Sammlungen nicht gefunden
    }
progress-migrate-failed = { $count } fehlgeschlagen
progress-migrate-remaining = { $count } verbleiben in den Einstellungen
reading-time-minutes = { $minutes } Min.
reading-time-hours =
    { $hours ->
        [one] { $hours } Std.
       *[other] { $hours } Std.
    }
reading-time-hours-and-minutes =
    { $hours ->
        [one] { $hours } Std. { $minutes } Min.
       *[other] { $hours } Std. { $minutes } Min.
    }

# Explorer
explorer-configure = Konfigurieren
explorer-configure-display = Auf der Startseite anzeigen
explorer-configure-reorder = Reihenfolge ändern
explorer-configure-add-collection-hint = Rechtsklick auf eine beliebige Sammlung, um sie zur Startseite hinzuzufügen.
explorer-library-count =
    { $count ->
        [one] { $count } Eintrag
       *[other] { $count } Einträge
    }
explorer-nav-aria = Abschnitte
explorer-customize = Anpassen
explorer-customize-done = Fertig
explorer-menu-add-to-home = Zur Startseite hinzufügen
explorer-menu-remove-from-home = Von der Startseite entfernen
explorer-add-shelf = Regal hinzufügen
explorer-add-collection = Sammlung…
explorer-add-saved-search = Gespeicherte Suche…
explorer-shelf-upcoming-deadlines = Anstehende Lektürefristen
explorer-shelf-upcoming-deadlines-desc = Fällig in dieser Woche, sonst der nächste Termin innerhalb eines Monats.
explorer-shelf-pinned = Pinned
explorer-shelf-pinned-desc = Items and collections you’ve pinned for quick access.
explorer-go-to-reading-schedule = Zum Lektüreplan
explorer-go-to-my-annotations = Zum Annotation Feed
explorer-shelf-watch-now = Jetzt ansehen
explorer-shelf-watch-now-desc = Neueste Videos in dieser Bibliothek.
explorer-shelf-listen-now = Jetzt anhören
explorer-shelf-listen-now-desc = Neueste Audiodateien in dieser Bibliothek.
explorer-shelf-recently-read = Zuletzt gelesen
explorer-shelf-recently-read-desc = Zuletzt geöffnete Einträge.
explorer-shelf-recently-added = Zuletzt hinzugefügt
explorer-shelf-recently-added-desc = In den letzten { $days } Tagen hinzugefügt.
explorer-recent-in-feed = Neu im Feed
explorer-recent-in-feed-desc = Neueste Einträge aus Ihren Feeds.
explorer-recent-annotations = Neue Annotationen
explorer-recent-annotations-desc = Markierungen, die Sie kürzlich gemacht haben.
my-annotations-empty = Keine Annotationen
my-annotations-empty-color-filter = Keine Annotationen entsprechen den ausgewählten Farben
my-annotations-empty-tag-filter = Keine Annotationen entsprechen den ausgewählten Tags
my-annotations-empty-filters = Keine Annotationen entsprechen den ausgewählten Filtern
my-annotations-search-placeholder = Zitate und Kommentare durchsuchen
my-annotations-search-aria = Annotationen durchsuchen
my-annotations-search-clear = Suche zurücksetzen
my-annotations-search-scope-aria = Search in
my-annotations-search-scope-both = Annotations and Full Text
my-annotations-search-scope-annotations = Annotations Only
my-annotations-search-scope-fulltext = Full Text Only
my-annotations-empty-search = Keine Annotationen entsprechen dieser Suche
my-annotations-desc = Your highlights and notes across sources, in chronological order.
my-annotations-order-newest-last = Newest last
my-annotations-order-newest-last-title = Oldest at the top, newest at the bottom
my-annotations-order-newest-first = Newest first
my-annotations-order-newest-first-title = Newest at the top, oldest at the bottom
annotations-quote-order-menu = Annotationen sortieren
annotations-quote-order-location = Ort
annotations-quote-order-location-title = Zitate nach Position im Dokument ordnen
annotations-quote-order-date-added = Hinzugefügt
annotations-quote-order-date-added-title = Zitate nach Hinzufügedatum ordnen (älteste zuerst)
annotations-activity-gap-later =
    { $unit ->
        [day] { $count ->
            [one] einen Tag später
           *[other] { $count } Tage später
        }
        [week] { $count ->
            [one] eine Woche später
           *[other] { $count } Wochen später
        }
        [month] { $count ->
            [one] einen Monat später
           *[other] { $count } Monate später
        }
        [year] { $count ->
            [one] ein Jahr später
           *[other] { $count } Jahre später
        }
       *[other] später
    }
annotations-activity-gap-earlier =
    { $unit ->
        [day] { $count ->
            [one] einen Tag früher
           *[other] { $count } Tage früher
        }
        [week] { $count ->
            [one] eine Woche früher
           *[other] { $count } Wochen früher
        }
        [month] { $count ->
            [one] einen Monat früher
           *[other] { $count } Monate früher
        }
        [year] { $count ->
            [one] ein Jahr früher
           *[other] { $count } Jahre früher
        }
       *[other] früher
    }
my-annotations-load-previous = Load previous
my-annotations-load-previous-loading = Loading…
my-annotations-end = Your first annotation
my-annotations-end-search = Start of results
my-annotations-open-in-reader = Open in reader
my-annotations-area-image = Bild der Flächenannotation
my-annotations-open-feed = Annotations-Feed öffnen
my-annotations-isolated-for = Annotationen für { $title }
my-annotations-show-all-items = Annotationen für alle Einträge zeigen
my-annotations-timeline-aria = Annotations-Zeitleiste
my-annotations-timeline-untitled = Annotation
my-annotations-timeline-gap = Lücke zwischen Monaten
my-annotations-timeline-year-gap = Lücke zwischen Jahren
my-annotations-timeline-collapse = Zeitleiste einklappen
my-annotations-timeline-expand = Zeitleiste ausklappen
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
my-annotations-menu-color = Nach Farbe filtern
my-annotations-menu-color-clear = Farbfilter zurücksetzen
my-annotations-menu-tag = Nach Tag filtern
my-annotations-menu-tag-clear = Tagfilter zurücksetzen
my-annotations-menu-tag-add = Tag hinzufügen
my-annotations-menu-tag-remove = Tag „{ $tag }“ entfernen
my-annotations-color-swatch = { $color }
my-annotations-color-yellow = Gelb
my-annotations-color-light-yellow = Hellgelb
my-annotations-color-red = Rot
my-annotations-color-green = Grün
my-annotations-color-blue = Blau
my-annotations-color-purple = Lila
my-annotations-color-magenta = Magenta
my-annotations-color-orange = Orange
my-annotations-color-gray = Grau
my-annotations-menu-copy = Copy
my-annotations-menu-copy-desc = Applied when copying annotations from this feed.
my-annotations-copy-blockquote = Prefix with Markdown blockquotes (>)
my-annotations-copy-cite-key = Append Pandoc cite keys ({"[@…]"})
my-annotations-page = p. { $page }
my-annotations-stream-tags-aria = Tags
my-annotations-batch-aria = Stapelaktionen für Annotationen
my-annotations-batch-selected =
    { $count ->
        [one] { $count } ausgewählt
       *[other] { $count } ausgewählt
    }
my-annotations-batch-select = Annotation auswählen
my-annotations-batch-tag = Taggen
my-annotations-batch-tag-placeholder = Tagname
my-annotations-batch-tag-apply = Anwenden
my-annotations-batch-untag = Tag entfernen
my-annotations-batch-untag-empty = Keine Tags auf den ausgewählten Annotationen
my-annotations-batch-untag-tag = Tag „{ $tag }“ entfernen
my-annotations-batch-recolour = Umfärben
my-annotations-batch-recolour-swatch = Umfärben zu { $color }
my-annotations-batch-clear = Alle abwählen
my-annotations-related =
    { $count ->
        [one] { $count } Verknüpft
       *[other] { $count } Verknüpft
    }
my-annotations-layout-vertical = Vertikal
my-annotations-layout-vertical-title = Gestapelte Cover mit untereinander stehenden Zitaten
my-annotations-layout-grid = Raster
my-annotations-layout-grid-title = Volle Breite: Cover und Zitate als Wand
explorer-empty = Noch nichts anzuzeigen
explorer-shelf-empty = Keine Einträge
explorer-move-up = Regal nach oben
explorer-move-down = Regal nach unten
explorer-remove-shelf = Regal entfernen

# Collection tree
tree-tooltip-reading-schedule = Lektüreplan (automatisch verwaltet)
tree-tooltip-auto-managed = Automatisch verwaltet von Zotero Syllabus
tree-tooltip-syllabus = Lehrplan

# User guide sample items (created at tour time; not used as match keys)
tour-sample-reading-1 = Beispieltext: Einstieg in Kurslisten
tour-sample-reading-2 = Beispieltext: Beim Lesen annotieren
tour-sample-reading-3 = Beispieltext: Die Woche vorausplanen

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
curriculum-export = Exportieren
curriculum-export-pdf = PDF
curriculum-export-html = HTML
curriculum-dialog-save-html = Curriculum-Karte als HTML speichern
curriculum-publish-confirm-title = Curriculum-Karte online veröffentlichen?
curriculum-publish-confirm-text = Dadurch wird eine Momentaufnahme der Karte einschließlich der Titelbilder unter einer öffentlichen URL hochgeladen. Angehängte Dateien werden nicht hochgeladen. Jede Person mit dem Link kann sie öffnen.
curriculum-unpublish-title = Veröffentlichung der Curriculum-Karte aufheben?
curriculum-unpublish-confirm = Die Online-Kopie dieser Curriculum-Karte entfernen? Der öffentliche Link funktioniert dann nicht mehr.
curriculum-unpublish-failed = Veröffentlichung der Curriculum-Karte konnte nicht aufgehoben werden
curriculum-publish-status-button = Öffentlicher Link
publish-status-live = Öffentlicher Link ist aktiv
select-collection-window =
    .title = Add collections / items
select-collection-title = Add collections / items
select-collection-dialog =
    .buttonlabelaccept = Select
    .buttonlabelextra1 = Weiteres Curriculum einbetten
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
curriculum-menu-add-to-curriculum = Zum Lehrplan hinzufügen

item-curriculum-pane-multi-selected = Select a single item to see its curriculum links.
item-curriculum-pane-empty = Not part of any curriculum yet.
item-curriculum-pane-part-of = Part of
item-curriculum-pane-open-curriculum = Open in Curriculum
item-curriculum-pane-via-curriculum = Via { $name }
item-curriculum-pane-preceding = Pre-reading
item-curriculum-pane-following = Read after
item-curriculum-pane-untitled-item = Untitled item
