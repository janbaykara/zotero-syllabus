startup-begin = Il componente aggiuntivo è in caricamento
startup-finish = Il componente aggiuntivo è pronto
enable-syllabus-title = Convertire in un programma del corso?
enable-syllabus-message = Convertire «{ $name }» in un programma del corso? Una nota di programma verrà salvata in questa raccolta.
enable-subcollections-title = Gestire le sottoraccolte delle lezioni?
enable-subcollections-message =
    Attivando questa opzione il componente aggiuntivo gestisce le raccolte figlie sotto «{ $name }». Ciò può eliminare o riscrivere cartelle già esistenti.

    Cosa succede:

    • Viene creata o adottata una cartella per ogni lezione con letture assegnate e rinominata in modo da corrispondere al programma (ad esempio «Lezione 1: Titolo»).

    • Le lezioni senza letture assegnate non hanno una cartella. Le cartelle esistenti di quelle lezioni vengono rimosse.

    • Le raccolte figlie che non sono quelle cartelle di lezione — e che non hanno una propria nota di programma — verranno eliminate. Gli elementi non vengono cancellati dalla libreria; restano nella raccolta padre.

    • Gli elementi di ogni cartella di lezione vengono sovrascritti a partire dalla nota del programma. Gli elementi in eccesso vengono rimossi solo dalla cartella.

    • Rimuovere una lezione dal programma elimina quella cartella di lezione.

    • Se si elimina una cartella di lezione che ha ancora letture assegnate, il componente aggiuntivo la ricrea.

    Disattivando in seguito si interrompe la gestione delle cartelle; quelle esistenti restano al loro posto.

    Continuare?
enable-reading-schedule-collection-title = Generare la raccolta Calendario delle letture?
enable-reading-schedule-collection-message =
    Attivando questa opzione si crea una raccolta di primo livello «Calendario delle letture» in Libreria personale, con una cartella per ogni data di lettura (da 10 giorni fa in poi).

    Cosa succede:

    • Le cartelle per data vengono create, rinominate e riempite automaticamente a partire dai programmi.

    • Gli elementi in quelle cartelle vengono sovrascritti a partire dal calendario. Gli elementi in eccesso vengono rimossi solo dalla cartella, non dalla libreria.

    • Se si elimina la raccolta o una cartella di data, il componente aggiuntivo la ricrea finché l’impostazione è attiva.

    • I programmi delle librerie di gruppo non sono inclusi (gli elementi non possono passare da una libreria all’altra).

    Disattivando in seguito si elimina la raccolta «Calendario delle letture» e le sue cartelle di data. Gli elementi dei programmi restano al loro posto.

    Continuare?
disable-reading-schedule-collection-title = Rimuovere la raccolta Calendario delle letture?
disable-reading-schedule-collection-message =
    Disattivando questa opzione si elimina la raccolta gestita «Calendario delle letture» e le sue cartelle di data.

    Gli elementi non vengono cancellati dalla libreria; restano nelle raccolte originali del programma.

    Continuare?
prefs-title = Zotero Syllabus
prefs-table-title = Titolo
prefs-table-detail = Dettaglio
tabpanel-lib-tab-label = Scheda libreria
tabpanel-reader-tab-label = Scheda lettore
menu-toggle-bibliography = Mostra/nascondi bibliografia
managed-folder-banner-title = Cartella gestita automaticamente
managed-folder-banner-class =
    Non aggiungere né rimuovere elementi qui. Questa cartella di lezione è tenuta in sincrono con il programma; le modifiche manuali vengono sovrascritte.
managed-folder-banner-schedule =
    Non aggiungere né rimuovere elementi qui. Questa cartella del calendario delle letture è tenuta in sincrono con i programmi; le modifiche manuali vengono sovrascritte.
managed-folder-banner-pinned =
    Don’t add or remove items here. This folder mirrors items you’ve pinned; pin or unpin elsewhere to change membership.
menuHelp-openUserGuide = Apri la guida utente di Zotero Syllabus
menuHelp-openDocumentation = Documentazione di Zotero Syllabus
menuHelp-openDiscord = Discord
menuHelp-openIssues = GitHub Issues
menuHelp-openReddit = Reddit
menuHelp-openForum = Zotero Forum
userGuide-start-title = Benvenuto in Zotero Syllabus
userGuide-start-desc =
    Two ways to use a collection: Syllabus structures a course by class or week; Gallery is a reading list with covers and your own order — no classes required. Home, due dates, and an annotation feed sit alongside.
userGuide-start-close = Ricordamelo più tardi
userGuide-exit = Esci dal tour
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
userGuide-collection-title = Parti da una raccolta
userGuide-collection-desc =
    I programmi vivono sulle raccolte. Apriremo una raccolta di prova «Syllabus Tour» con alcune letture di esempio.
userGuide-gallery-vs-syllabus-title = Gallery vs Syllabus
userGuide-gallery-vs-syllabus-desc =
    Same collection, two toolbar views. Gallery browses it as a reading list (covers and your own order). Syllabus organizes it by class or week for a course — after Turn into Syllabus. You can switch anytime; this tour continues with Syllabus.
userGuide-syllabusButton-title = Converti in un programma
userGuide-syllabusButton-desc =
    Fai clic su Converti in programma nella barra degli strumenti degli elementi per convertire questa raccolta nello schema del corso. Il tour passerà lì automaticamente.
userGuide-addClass-title = Aggiungi una lezione
userGuide-addClass-desc =
    Le lezioni (o settimane / sessioni — potrai rinominarle in seguito) sono le sezioni del programma. Aggiungine una per iniziare.
userGuide-assign-title = Assegna le letture
userGuide-assign-desc =
    Trascina gli elementi in una lezione, oppure clic destro → Assegna a una lezione. Gli elementi non assegnati restano in Letture integrative.
userGuide-itemPane-title = Modifica nel riquadro dell’elemento
userGuide-itemPane-desc =
    Seleziona una lettura per impostare numero di lezione, priorità, istruzioni e stato di completamento nella sezione Compiti di lettura.
userGuide-readingDate-title = Imposta la scadenza di una lezione
userGuide-readingDate-desc =
    Ogni lezione può avere una data di lettura. Ne imposteremo una sulla Lezione 1 quando fai clic su Avanti — poi potrai aprire il Calendario delle letture.
userGuide-readingSchedule-title = Apri il Calendario delle letture
userGuide-readingSchedule-desc =
    Il Calendario delle letture raccoglie le lezioni con scadenza da tutti i programmi. Avanti lo apre per vedere cosa arriva.
userGuide-readingSchedule-light-title = Open Reading Schedule
userGuide-readingSchedule-light-desc =
    The Reading Schedule tab gathers class due dates across your syllabi. Next opens it from the tab bar.
userGuide-home-title = Home view
userGuide-home-desc =
    Open Home from the tab bar for shelves of pinned items, recently read, and upcoming deadlines in your library. Next opens it.
userGuide-subcollections-title = Facoltativo: cartelle di lezione
userGuide-subcollections-desc =
    Vuoi specchi di cartella per lezione? Attiva Sottoraccolte delle lezioni in Impostazioni. Lascia disattivato a meno che tu non voglia che il componente aggiuntivo gestisca le cartelle figlie.
userGuide-finish-title = Sei pronto
userGuide-finish-desc =
    Puoi riaprire questo tour in qualsiasi momento da Aiuto → Apri la guida utente di Zotero Syllabus. Buono studio!
userGuide-finish-community =
    Questions, bugs, or ideas? Join the conversation:
userGuide-link-discord = Discord
userGuide-link-issues = GitHub Issues
userGuide-link-forum = Zotero Forum
userGuide-link-reddit = Reddit
userGuide-finish-prefs-title = You’re set
userGuide-finish-prefs-desc =
    Turn views on or off anytime in Preferences → Zotero Syllabus → Views. You can reopen this tour from Help.
userGuide-empty-title = Organizza questa raccolta per lezione
userGuide-empty-desc =
    Aggiungi lezioni per ogni settimana o sessione, poi assegna le letture. Puoi anche seguire un breve tour guidato.
userGuide-empty-tour = Fai il tour

# Shared
app-name = Zotero Syllabus
this-collection = questa raccolta
untitled = Senza titolo
nav-back = Indietro
nav-previous = Precedente
nav-next = Avanti

# View tabs / toolbar
view-tab-checklist = Elenco di controllo
view-tab-checklist-tooltip = Visualizza come elenco di controllo
view-tab-syllabus = Programma
view-tab-syllabus-tooltip = Visualizza come programma del corso
view-tab-create-syllabus = Converti in programma
view-tab-create-syllabus-tooltip = Converti questa raccolta in un programma del corso
view-tab-table = Tabella
view-tab-table-tooltip = Visualizza come tabella
view-tab-gallery = Galleria
view-tab-gallery-tooltip = Visualizza come galleria
view-tab-explorer = Home
toolbar-home-open = Open Home
view-tab-reading-schedule = Calendario delle letture
reading-schedule-desc = Class due dates across your syllabi, so you can see what’s next.
view-tab-my-annotations = Annotations
toolbar-my-annotations-open = Open Annotation Feed
toolbar-reading-schedule-review = Rivedi il Calendario delle letture
toolbar-reading-schedule-open = Apri il Calendario delle letture

# Context menus
menu-set-priority = Imposta priorità dell’assegnazione
menu-none = (Nessuna)
menu-assign-to-class = Assegna a una lezione
menu-no-collection = (Nessuna raccolta selezionata)
menu-class-label = { $nomenclature } { $number }
menu-add-to-new-class = Aggiungi alla nuova { $nomenclature } { $number }
menu-search-classes = Cerca lezioni…
menu-set-reading-status = Imposta stato di lettura
status-done = Completato
status-not-done = Non completato

# Syllabus page
page-toc-title = Indice
placeholder-add-title = Aggiungi un titolo…
page-density-cycle = Passa a { $next }
page-density-row = Riga
page-density-standard = Standard
page-density-expanded = Espanso
page-reader-enable = Attiva le caselle di controllo
page-reader-disable = Disattiva le caselle di controllo
page-export = Esporta file del programma
page-import = Importa file del programma
page-edit-settings = Modifica impostazioni del programma
page-lock = Blocca il programma
page-unlock = Sblocca il programma
page-lock-search = Bloccato durante la ricerca
page-view-options-aria = Syllabus view options
page-view-checkboxes = Mostra caselle di controllo
page-view-notes = Mostra note
page-print = Salva il programma come PDF, Word, Markdown o HTML
page-save-pdf = PDF
page-save-word = Word
page-save-markdown = Markdown
page-save-html = HTML
page-publish = Publish online…
print-notes-excluded = Le note di classe restano private e non verranno incluse.
placeholder-course-code = Codice dell’insegnamento
placeholder-institution = Istituzione
placeholder-add-description = Aggiungi una descrizione…
page-add-class = Aggiungi { $nomenclature } { $number }
page-drop-import-file = Rilascia i file per aggiungerli a questa raccolta
further-reading-heading = Letture integrative
sort-label = Ordina
further-reading-sort-aria = Ordina le letture integrative
further-reading-add-readings-aria = Add items to further reading
sort-by-title = Titolo
sort-by-creator = Autore
sort-by-date = Data
further-reading-empty-desc = Gli elementi in questa sezione non sono stati assegnati ad alcuna lezione.
unnumbered-add-readings-aria = Add items to the unnumbered section
unnumbered-add-note-aria = Aggiungi una nota alla sezione non numerata
unnumbered-dropzone-hint = Drag items here
further-reading-dropzone-hint = Drag items to { further-reading-heading }
toc-empty = Nessuna lezione disponibile
placeholder-url = https://
links-delete = Elimina collegamento
links-edit = Modifica collegamento
links-add = Aggiungi collegamento
bibliography-heading = Bibliografia

# Class groups / cards
mark-done = Segna come completato
mark-not-done = Segna come non completato
class-due-date-label = Scadenza:
class-reset-sort = Reimposta l’ordine
class-move-up = Sposta { $nomenclature } in alto
class-move-down = Sposta { $nomenclature } in basso
class-delete = Elimina { $nomenclature }
class-insert-here = Aggiungi { $nomenclature } qui
class-dropzone-hint = Trascina gli elementi su { $nomenclature } { $number }
class-add-readings = Add items
class-add-readings-aria = Add items to { $nomenclature } { $number }
class-add-note = Aggiungi nota
class-add-section = Aggiungi sezione
class-add-section-aria = Aggiungi una sezione a { $nomenclature } { $number }
class-section-title-placeholder = Titolo della sezione
class-section-description-placeholder = Aggiungi una descrizione della sezione…
class-section-delete = Rimuovi sezione
class-section-delete-aria = Rimuovi la sezione e sposta gli elementi nella lezione
class-section-move-up = Sposta sezione su
class-section-move-down = Sposta sezione giù
class-section-dropzone-hint = Rilascia elementi qui
class-note-priority = Nota di lezione
class-note-open = Apri nota
due-date-clear = Cancella la scadenza
due-date-add = Aggiungi scadenza
placeholder-select-date = Seleziona data
item-in-publication = in { $name }
attachment-url = URL
attachment-pdf = PDF
attachment-snapshot = Istantanea
attachment-epub = EPUB
attachment-html = HTML
attachment-doc = DOC
attachment-txt = TXT
attachment-zip = ZIP
attachment-file = File
attachment-view = Visualizza
attachment-open = Apri { $label }
assignment-duplicate = Crea assegnazione duplicata
assignment-duplicate-label = Duplica
assignment-edit-instructions = Modifica istruzioni di lettura
assignment-edit-instructions-label = Istruzioni
assignment-unassign-class = Rimuovi dalla lezione
assignment-unassign-syllabus = Rimuovi dal programma
assignment-unassign-label = Annulla assegnazione
priority-set-to = Imposta priorità su { $name }
priority-clear = Cancella priorità
priority-none = Nessuna priorità
youtube-play = Riproduci { $title } su YouTube

# Item pane
item-pane-not-found = Elemento non trovato
item-pane-none-selected = Nessun elemento selezionato
item-pane-n-selected = { $count } elementi selezionati
item-pane-current-view = vista corrente
item-pane-also-assigned = anche assegnato a
item-pane-assignment-n = Compito #{ $number }
item-pane-assignment-for = per { $title }
item-pane-due = Scadenza { $date }
item-pane-reference-material = Materiale di riferimento
item-pane-class-named = { $nomenclature } { $number }: { $title }
item-pane-mark-done = Segna come completato
placeholder-class-number = es. 1, 2, 3…
field-priority = Priorità
field-instructions = Istruzioni
placeholder-instructions = Aggiungi istruzioni per questo compito…
assignment-delete = Elimina compito
item-pane-select-collection = Seleziona una raccolta per vedere le assegnazioni del programma
item-pane-add-to-class = Aggiungi a una lezione…
item-pane-create-assignment = Crea assegnazione
item-pane-show-in-syllabus = Show in syllabus
add-to-class-window-title = Aggiungi a una lezione
add-to-class-search = Cerca syllabus e lezioni
add-to-class-empty = Nessuna lezione corrispondente
add-to-class-no-syllabi = Trasforma una raccolta in un syllabus per assegnare letture alle lezioni.
add-to-class-syllabus-in-library = { $syllabus } ({ $library })
add-to-class-choose-syllabus = Scegli un syllabus
add-to-class-choose-class = Scegli una lezione
add-to-class-search-link = Cerca…
add-to-class-back = Indietro
add-to-class-cancel = Annulla

# Settings
settings-title = Impostazioni del programma
settings-window-title = Impostazioni per { $name }
settings-view = View
settings-view-desc = Density and checkboxes for this syllabus.
settings-density = Density
settings-file = Move or copy this syllabus
settings-file-desc = Use Zotero’s built-in RDF export and import — not a separate .syllabus file.
settings-file-zotero-rdf = To move a syllabus between libraries or machines: select the collection → File → Export Library… (or right-click → Export Collection…) as Zotero RDF, then File → Import… in the destination library. Syllabus structure travels with the collection note. Do not use a bespoke .syllabus file.
settings-back = Torna alla vista programma
settings-nomenclature = Nomenclatura
settings-nomenclature-desc = Scegli il termine usato per le singole sessioni (ad es. «settimana», «lezione», «sessione», «sezione»).
settings-singular = Forma singolare
settings-nomenclature-placeholder = es. settimana, lezione, sessione, sezione
settings-plural-label = Forma plurale:
settings-subcollections = Sottoraccolte delle lezioni
settings-subcollections-desc = Se attivato, ogni lezione con letture assegnate ottiene una cartella sotto questa raccolta.
settings-subcollections-checkbox = Creare sottoraccolte?
settings-bib-style = Stile bibliografico
settings-bib-style-desc = Scegli uno stile CSL (Citation Style Language) per i riferimenti bibliografici.
settings-citation-style = Stile di citazione
settings-user-default = Predefinito utente
settings-user-default-named = Predefinito utente: { $name }
settings-priorities = Priorità
settings-priorities-desc = Personalizza nomi, colori e ordine delle priorità di questo syllabus.
settings-priorities-global-title = Priorità predefinite globali
settings-priorities-global-desc = I nuovi syllabus copiano queste priorità. Quelli esistenti mantengono le proprie liste.
settings-priorities-global-link = Modifica impostazioni globali…
settings-priorities-global-done = Fatto
settings-priorities-global-reset = Ripristina predefinite integrate
settings-priorities-set-global = Usa come impostazioni globali
settings-priorities-set-global-confirm-title = Usare come impostazioni globali?
settings-priorities-set-global-confirm-message =
    Questo sostituirà le priorità predefinite globali con quelle di questo syllabus. I nuovi syllabus copieranno questi nomi, colori e ordine. Quelli esistenti non cambiano.
settings-priorities-set-global-done = Salvato come impostazioni globali per i nuovi syllabus
settings-priorities-reset-global = Ripristina impostazioni globali
settings-priorities-reset-global-confirm-title = Ripristinare le impostazioni globali?
settings-priorities-reset-global-confirm-message =
    Questo sostituirà le priorità di questo syllabus con le impostazioni globali. Le letture che usano priorità non presenti nell’elenco globale dovranno essere spostate o rimosse.
settings-priorities-reset-global-done = Priorità ripristinate alle impostazioni globali
settings-add-priority = Aggiungi una nuova priorità
settings-add-priority-button = Aggiungi priorità
settings-new-priority-name = Nuova priorità
settings-priority-move-up = Sposta in alto
settings-priority-move-down = Sposta in basso
settings-priority-color = Colore della priorità
settings-priority-name-placeholder = Nome della priorità
settings-priority-delete = Elimina priorità
settings-priority-delete-title = Eliminare la priorità?
settings-priority-delete-message =
    { $count ->
        [one] { $count } lettura usa “{ $name }”. Scegli cosa fare prima di eliminare questa priorità.
       *[other] { $count } letture usano “{ $name }”. Scegli cosa fare prima di eliminare questa priorità.
    }
settings-priority-delete-migrate-label = Sposta le letture in
settings-priority-delete-migrate = Sposta ed elimina
settings-priority-delete-clear = Rimuovi priorità
settings-priority-delete-cancel = Annulla
settings-priority-name-label = Nome
settings-priority-preview = Anteprima:
priority-default-course-info = Informazioni sul corso
priority-default-essential = Essenziale
priority-default-recommended = Consigliato
priority-default-optional = Facoltativo

# Gallery
gallery-pinned-header =
    Items you’ve pinned for quick access. Pin or unpin from an item’s context menu or the Reading Schedule. Collections you pin stay on Home and Reading Schedule, not in this folder.
gallery-add-readings-aria = Add items to this collection
gallery-add-items = Add items
gallery-empty-filtered = Nessun elemento corrispondente.
gallery-empty = Nessun elemento in questa raccolta.
gallery-empty-title = Start a reading list
gallery-empty-desc =
    Add papers, books, or articles to this collection. Choose Reading order in the sort menu to arrange them, and optionally add a short description under the title.
gallery-untagged = Senza etichette
gallery-untagged-desc = Gli elementi in questa sezione non hanno etichette.
gallery-uncredited = Senza creatore
gallery-uncredited-desc = Gli elementi in questa sezione non hanno creatore.
gallery-empty-subcollections = Nessuna sottoraccolta o elemento in questa raccolta.
gallery-unnumbered = Senza numero
gallery-unnumbered-desc = Assegnato senza numero di lezione.
gallery-sort-auto = Auto
gallery-sort-auto-title = Automatic order (reading order when set, otherwise collection order)
gallery-sort-auto-title-syllabus = Automatic order (reading order, then class, then collection)
gallery-sort-az = A–Z
gallery-sort-az-title = Ordina A–Z
gallery-sort-date = Pubblicato
gallery-sort-date-title = Ordina per data di pubblicazione (più recenti prima)
gallery-sort-date-added = Aggiunto
gallery-sort-date-added-title = Ordina per data di aggiunta (più recenti prima)
gallery-sort-personal-order = Ordine di lettura
gallery-sort-personal-order-title = Ordine di lettura personale (trascina per riordinare)
gallery-personal-order-unordered = Non ordinati
gallery-personal-order-unordered-empty = Drag items here to remove them from your reading order
gallery-personal-order-landing-label = Reading order
gallery-personal-order-landing-empty = Drag items here to set your reading order
personal-reading-order-menu-add = Aggiungi all’ordine di lettura della collezione
personal-reading-order-menu-remove = Rimuovi dall’ordine di lettura della collezione
gallery-sort-last-read = Last Read
gallery-sort-last-read-title = Sort by last read (most recent first)
gallery-group-none = Nessuno
gallery-group-none-title = Nessun raggruppamento
gallery-group-auto = Automatico
gallery-group-auto-title = Raggruppamento automatico
gallery-group-type = Tipo
gallery-group-type-title = Raggruppa per tipo di elemento
gallery-group-creator = Creatore
gallery-group-creator-title = Raggruppa per creatore
gallery-group-tags = Etichette
gallery-group-tags-title = Raggruppa per etichette
gallery-include-automatic-tags = Includi etichette automatiche
gallery-include-automatic-tags-title = Includi le etichette che Zotero aggiunge da parole chiave e soggetti
gallery-group-subcollections = Sottoraccolte
gallery-group-subcollections-title = Raggruppa per sottoraccolte
gallery-group-classes = Lezioni
gallery-group-classes-title = Raggruppa per lezioni
gallery-layout-cover = Copertina
gallery-layout-cover-title = Immagine di copertina
gallery-layout-card = Scheda
gallery-layout-card-title = Reading cards
gallery-layout-annotations = Annotazioni
gallery-layout-annotations-title = Copertine con tutte le annotazioni
gallery-annotations-empty = Nessuna annotazione
gallery-annotations-none-heading = Nessuna annotazione
gallery-preview-none-heading = Nessuna anteprima
gallery-annotations-show-empty = Mostra elementi senza annotazioni
gallery-layout-magazine = Anteprima
gallery-layout-magazine-title = Copertine con estratti di anteprima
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
gallery-note-add = Aggiungi nota personale
gallery-note-edit = Modifica nota personale
gallery-note-remove = Rimuovi nota personale
gallery-note-label = Nota personale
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
magazine-shelf-watch = Guarda
magazine-shelf-watch-title = Video aggiunti di recente
magazine-shelf-listen = Ascolta
magazine-shelf-listen-title = Audio aggiunto di recente
magazine-highlights = Evidenziazioni
magazine-blurb-open = Apri questo estratto nel lettore
gallery-options-aria = Opzioni della vista Galleria
gallery-options-title = Opzioni di visualizzazione
gallery-menu-view = Vista
gallery-menu-sort = Ordina
gallery-menu-group = Raggruppa per
gallery-menu-type-size = Dimensione del testo
gallery-type-small = Piccolo
gallery-type-small-title = Testo di anteprima più piccolo
gallery-type-large = Grande
gallery-type-large-title = Testo di anteprima più grande
gallery-in-this-collection = In questa raccolta
gallery-open-collection = Vai a { $name }
gallery-groups-nav-aria = Gruppi
gallery-group-jump = Mostra { $name }
gallery-prefs-summary = { $layout } / { $sort } / { $group }
gallery-page-of = Pagina { $page } di { $total }
gallery-save-globally = Salva come predefinito
gallery-save-globally-title = Salva questa opzione come predefinita per tutte le raccolte
gallery-save-globally-active-title = L’impostazione di questa raccolta differisce dal predefinito. Fai clic per salvarla come predefinita.
galleryTour-settings-title = Opzioni galleria
galleryTour-settings-desc =
    Gallery is your reading-list view for this collection (separate from Syllabus classes). Open the menu in the corner to switch layout, sort, and grouping — we’ll walk through the layouts.
galleryTour-cover-title = Vista Copertina
galleryTour-cover-desc =
    Copertina mostra ogni elemento come illustrazione — libri, articoli e pagine web a colpo d’occhio.
galleryTour-magazine-title = Vista anteprima
galleryTour-magazine-desc =
    L’anteprima mostra ogni copertina accanto al suo estratto, come Annotazioni con i testi al posto dei evidenziati. Gli elementi senza anteprima restano in una riga di copertine.
galleryTour-card-title = Vista Schede
galleryTour-card-desc =
    Cards show title, creators, and notes in a reading column. Here they’re grouped by item type so similar items sit together.
galleryTour-choose-title = Scegli il predefinito
galleryTour-choose-desc =
    Con quale layout deve aprirsi la Galleria? Potrai cambiarlo più tardi nelle preferenze di Zotero Syllabus o con Salva come predefinito.
galleryTour-skip = Salta

# Reading schedule
schedule-edit-settings = Modifica impostazioni del calendario delle letture
schedule-empty-title = Nessuna lettura programmata
schedule-empty-desc = Aggiungi date di lettura alle lezioni per vederle qui.
schedule-this-week = Questa settimana
schedule-next-week = Settimana prossima
schedule-settings-title = Impostazioni del calendario delle letture
schedule-settings-library = Raccolta della libreria
schedule-settings-checkbox = Generare la raccolta «Calendario delle letture»?
schedule-apply-to-pinned = Applica a Pinned
schedule-day-managed-banner = Gestito automaticamente a partire dai programmi. Le modifiche qui vengono sovrascritte.
schedule-day-empty = Nessuna lettura programmata per questo giorno.
schedule-window-empty = Ancora nessuna lettura nella finestra del calendario. Aggiungi date di lettura alle lezioni per vederle qui.
schedule-no-dates = Nessuna data
schedule-class-named = { $nomenclature } { $number }: { $name }
schedule-of-collection = in { $name }
schedule-of-collection-in-library = in { $collection } ({ $library })
schedule-open-syllabus = Apri il programma di { $title }
class-folder-managed-banner = Gestito automaticamente a partire da questo programma. Le modifiche in questa cartella vengono sovrascritte.

# Pinned (Reading Schedule)
pinned-section-heading = Pinned
pinned-hide = Nascondi
pinned-show = Mostra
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
column-reading-instructions = Istruzioni di lettura
column-status = Stato
column-reading-time = Tempo di lettura
column-syllabus-info = Lezione / assegnazione del programma
column-syllabus-priority = Priorità del programma
column-personal-reading-order = Ordine di lettura personale
column-class-hash = #{ $number }

# Progress / dialogs
dialog-save-export = Salva esportazione del programma
progress-import-success-title = Importazione riuscita
progress-import-success-text = Metadati del programma importati e uniti con successo
progress-import-error-title = Errore di importazione
progress-import-bad-file = Rilascia un file .syllabus
progress-print-preparing = Preparazione del programma…
progress-print-failed = Impossibile salvare il programma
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
dialog-save-pdf = Salva PDF del programma
file-filter-pdf = PDF
dialog-save-word = Salva programma come Word
file-filter-word = Word
dialog-save-markdown = Salva programma come Markdown
file-filter-markdown = Markdown
dialog-save-html = Salva programma come HTML
file-filter-html = HTML
progress-saving-pdf = Salvataggio del PDF…
dialog-save-file = Salva file
progress-translator-install-error = Errore durante l’installazione degli scraper delle liste di lettura
progress-migrate-start =
    { $count ->
        [one] Migrazione di { $count } programma alle note della raccolta…
       *[other] Migrazione di { $count } programmi alle note della raccolta…
    }
progress-migrate-item = Migrazione di { $current } di { $total }…
progress-migrate-done =
    { $count ->
        [one] Migrato { $count } programma
       *[other] Migrati { $count } programmi
    }
progress-migrate-empty-cleared =
    { $count ->
        [one] { $count } preferenza vuota cancellata
       *[other] { $count } preferenze vuote cancellate
    }
progress-migrate-not-found =
    { $count ->
        [one] { $count } raccolta non trovata
       *[other] { $count } raccolte non trovate
    }
progress-migrate-failed = { $count } non riuscito/i
progress-migrate-remaining = { $count } rimanente/i nelle preferenze
reading-time-minutes = { $minutes } min
reading-time-hours =
    { $hours ->
        [one] { $hours } h
       *[other] { $hours } h
    }
reading-time-hours-and-minutes =
    { $hours ->
        [one] { $hours } h { $minutes } min
       *[other] { $hours } h { $minutes } min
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
my-annotations-empty-color-filter = Nessuna annotazione corrisponde ai colori selezionati
my-annotations-empty-tag-filter = Nessuna annotazione corrisponde ai tag selezionati
my-annotations-empty-filters = Nessuna annotazione corrisponde ai filtri selezionati
my-annotations-search-placeholder = Cerca nelle citazioni e nei commenti
my-annotations-search-aria = Cerca annotazioni
my-annotations-search-clear = Cancella ricerca
my-annotations-search-scope-aria = Search in
my-annotations-search-scope-both = Annotations and Full Text
my-annotations-search-scope-annotations = Annotations Only
my-annotations-search-scope-fulltext = Full Text Only
my-annotations-empty-search = Nessuna annotazione corrisponde a questa ricerca
my-annotations-desc = Your highlights and notes across sources, in chronological order.
my-annotations-order-newest-last = Newest last
my-annotations-order-newest-last-title = Oldest at the top, newest at the bottom
my-annotations-order-newest-first = Newest first
my-annotations-order-newest-first-title = Newest at the top, oldest at the bottom
annotations-quote-order-menu = Ordina annotazioni
annotations-quote-order-location = Posizione
annotations-quote-order-location-title = Ordina le citazioni per posizione nel documento
annotations-quote-order-date-added = Aggiunto
annotations-quote-order-date-added-title = Ordina le citazioni per data di aggiunta (più vecchie prima)
annotations-activity-gap-later =
    { $unit ->
        [day] { $count ->
            [one] un giorno dopo
           *[other] { $count } giorni dopo
        }
        [week] { $count ->
            [one] una settimana dopo
           *[other] { $count } settimane dopo
        }
        [month] { $count ->
            [one] un mese dopo
           *[other] { $count } mesi dopo
        }
        [year] { $count ->
            [one] un anno dopo
           *[other] { $count } anni dopo
        }
       *[other] dopo
    }
annotations-activity-gap-earlier =
    { $unit ->
        [day] { $count ->
            [one] un giorno prima
           *[other] { $count } giorni prima
        }
        [week] { $count ->
            [one] una settimana prima
           *[other] { $count } settimane prima
        }
        [month] { $count ->
            [one] un mese prima
           *[other] { $count } mesi prima
        }
        [year] { $count ->
            [one] un anno prima
           *[other] { $count } anni prima
        }
       *[other] prima
    }
my-annotations-load-previous = Load previous
my-annotations-load-previous-loading = Loading…
my-annotations-end = Your first annotation
my-annotations-end-search = Start of results
my-annotations-open-in-reader = Open in reader
my-annotations-area-image = Immagine annotazione area
my-annotations-open-feed = Apri il feed delle annotazioni
my-annotations-isolated-for = Annotazioni di { $title }
my-annotations-show-all-items = Mostra annotazioni di tutti gli elementi
my-annotations-timeline-aria = Cronologia annotazioni
my-annotations-timeline-untitled = Annotazione
my-annotations-timeline-gap = Intervallo tra mesi
my-annotations-timeline-year-gap = Intervallo tra anni
my-annotations-timeline-collapse = Comprimi cronologia
my-annotations-timeline-expand = Espandi cronologia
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
my-annotations-menu-color = Filtra per colore
my-annotations-menu-color-clear = Cancella il filtro colore
my-annotations-menu-tag = Filtra per tag
my-annotations-menu-tag-clear = Cancella il filtro tag
my-annotations-menu-tag-add = Aggiungi tag
my-annotations-menu-tag-remove = Rimuovi il tag “{ $tag }”
my-annotations-color-swatch = { $color }
my-annotations-color-yellow = Giallo
my-annotations-color-light-yellow = Giallo chiaro
my-annotations-color-red = Rosso
my-annotations-color-green = Verde
my-annotations-color-blue = Blu
my-annotations-color-purple = Viola
my-annotations-color-magenta = Magenta
my-annotations-color-orange = Arancione
my-annotations-color-gray = Grigio
my-annotations-menu-copy = Copy
my-annotations-menu-copy-desc = Applied when copying annotations from this feed.
my-annotations-copy-blockquote = Prefix with Markdown blockquotes (>)
my-annotations-copy-cite-key = Append Pandoc cite keys ({"[@…]"})
my-annotations-page = p. { $page }
my-annotations-stream-tags-aria = Tag
my-annotations-batch-aria = Azioni in blocco sulle annotazioni
my-annotations-batch-selected =
    { $count ->
        [one] { $count } selezionata
       *[other] { $count } selezionate
    }
my-annotations-batch-select = Seleziona annotazione
my-annotations-batch-tag = Tagga
my-annotations-batch-tag-placeholder = Nome tag
my-annotations-batch-tag-apply = Applica
my-annotations-batch-untag = Rimuovi tag
my-annotations-batch-untag-empty = Nessun tag sulle annotazioni selezionate
my-annotations-batch-untag-tag = Rimuovi tag “{ $tag }”
my-annotations-batch-recolour = Ricolora
my-annotations-batch-recolour-swatch = Ricolora in { $color }
my-annotations-batch-clear = Deseleziona tutto
my-annotations-related =
    { $count ->
        [one] { $count } Correlati
       *[other] { $count } Correlati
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
tree-tooltip-reading-schedule = Calendario delle letture (gestito automaticamente)
tree-tooltip-auto-managed = Gestito automaticamente da Zotero Syllabus
tree-tooltip-syllabus = Programma

# User guide sample items (created at tour time; not used as match keys)
tour-sample-reading-1 = Lettura di esempio: Iniziare con le liste del corso
tour-sample-reading-2 = Lettura di esempio: Annotare durante la lettura
tour-sample-reading-3 = Lettura di esempio: Pianificare la settimana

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
curriculum-export = Esporta
curriculum-export-pdf = PDF
curriculum-export-html = HTML
curriculum-dialog-save-html = Salva mappa del curriculum come HTML
curriculum-publish-confirm-title = Pubblicare online la mappa del curriculum?
curriculum-publish-confirm-text = Verrà caricata un’istantanea della mappa, comprese le immagini di copertina, su un URL pubblico. I file allegati non vengono caricati. Chiunque abbia il link può aprirla.
curriculum-unpublish-title = Annullare la pubblicazione della mappa del curriculum?
curriculum-unpublish-confirm = Rimuovere la copia online di questa mappa del curriculum? Il link pubblico smetterà di funzionare.
curriculum-unpublish-failed = Impossibile annullare la pubblicazione della mappa del curriculum
curriculum-publish-status-button = Link pubblico
publish-status-live = Il link pubblico è attivo
select-collection-window =
    .title = Add collections / items
select-collection-title = Add collections / items
select-collection-dialog =
    .buttonlabelaccept = Select
    .buttonlabelextra1 = Incorpora un altro curriculum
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
curriculum-menu-add-to-curriculum = Aggiungi al curriculum

item-curriculum-pane-multi-selected = Select a single item to see its curriculum links.
item-curriculum-pane-empty = Not part of any curriculum yet.
item-curriculum-pane-part-of = Part of
item-curriculum-pane-open-curriculum = Open in Curriculum
item-curriculum-pane-via-curriculum = Via { $name }
item-curriculum-pane-preceding = Pre-reading
item-curriculum-pane-following = Read after
item-curriculum-pane-untitled-item = Untitled item
