startup-begin = Le module complémentaire se charge
startup-finish = Le module complémentaire est prêt
enable-syllabus-title = Transformer en syllabus ?
enable-syllabus-message = Transformer « { $name } » en syllabus ? Une note de syllabus sera enregistrée dans cette collection.
enable-subcollections-title = Gérer les sous-collections de séance ?
enable-subcollections-message =
    En activant cette option, le module gère les collections enfants sous « { $name } ». Cela peut supprimer ou réécrire des dossiers que vous avez déjà.

    Ce qui se passe :

    • Un dossier est créé ou adopté par séance qui a des lectures assignées, et renommé pour correspondre au syllabus (par exemple « Séance 1 : Titre »).

    • Les séances sans lectures assignées n’ont pas de dossier. Les dossiers existants pour ces séances sont supprimés.

    • Les collections enfants qui ne sont pas ces dossiers de séance — et qui n’ont pas leur propre note de syllabus — seront supprimées. Les documents ne sont pas supprimés de la bibliothèque ; ils restent dans la collection parente.

    • Les documents de chaque dossier de séance sont écrasés à partir de la note de syllabus. Les documents en trop sont retirés du dossier uniquement.

    • Retirer une séance du syllabus supprime ce dossier de séance.

    • Si vous supprimez un dossier de séance qui a encore des lectures assignées, le module le recrée.

    Désactiver plus tard arrête la gestion des dossiers ; les dossiers existants sont conservés.

    Continuer ?
enable-reading-schedule-collection-title = Générer la collection Planning des lectures ?
enable-reading-schedule-collection-message =
    En activant cette option, une collection de premier niveau « Planning des lectures » est créée dans Ma bibliothèque, avec un dossier pour chaque date de lecture (à partir d’il y a 10 jours).

    Ce qui se passe :

    • Les dossiers de date sont créés, renommés et remplis automatiquement à partir de vos syllabus.

    • Les documents de ces dossiers sont écrasés à partir du planning. Les documents en trop sont retirés du dossier uniquement — pas de la bibliothèque.

    • Si vous supprimez la collection ou un dossier de date, le module le recrée tant que ce paramètre est activé.

    • Les syllabus des bibliothèques de groupe ne sont pas inclus (les documents ne peuvent pas traverser les bibliothèques).

    Désactiver plus tard supprime la collection « Planning des lectures » et ses dossiers de date. Les documents de vos syllabus restent en place.

    Continuer ?
disable-reading-schedule-collection-title = Retirer la collection Planning des lectures ?
disable-reading-schedule-collection-message =
    Désactiver cette option supprime la collection gérée « Planning des lectures » et ses dossiers de date.

    Les documents ne sont pas supprimés de votre bibliothèque ; ils restent dans leurs collections de syllabus d’origine.

    Continuer ?
prefs-title = Zotero Syllabus
prefs-table-title = Titre
prefs-table-detail = Détail
tabpanel-lib-tab-label = Onglet bibliothèque
tabpanel-reader-tab-label = Onglet lecteur
menu-toggle-bibliography = Afficher/masquer la bibliographie
managed-folder-banner-title = Dossier géré automatiquement
managed-folder-banner-class =
    N’ajoutez ni ne retirez de documents ici. Ce dossier de séance est synchronisé avec le syllabus ; les modifications manuelles sont écrasées.
managed-folder-banner-schedule =
    N’ajoutez ni ne retirez de documents ici. Ce dossier du planning des lectures est synchronisé avec vos syllabus ; les modifications manuelles sont écrasées.
managed-folder-banner-pinned =
    Don’t add or remove items here. This folder mirrors items you’ve pinned; pin or unpin elsewhere to change membership.
menuHelp-openUserGuide = Ouvrir le guide d’utilisation de Zotero Syllabus
menuHelp-openDocumentation = Documentation de Zotero Syllabus
menuHelp-openDiscord = Discord
menuHelp-openIssues = GitHub Issues
menuHelp-openReddit = Reddit
menuHelp-openForum = Zotero Forum
userGuide-start-title = Bienvenue dans Zotero Syllabus
userGuide-start-desc =
    Two ways to use a collection: Syllabus structures a course by class or week; Gallery is a reading list with covers and your own order — no classes required. Home, due dates, and an annotation feed sit alongside.
userGuide-start-close = Me le rappeler plus tard
userGuide-exit = Quitter le tour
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
userGuide-collection-title = Partir d’une collection
userGuide-collection-desc =
    Les syllabus sont liés aux collections. Nous ouvrirons une collection d’essai « Syllabus Tour » avec quelques lectures d’exemple.
userGuide-gallery-vs-syllabus-title = Gallery vs Syllabus
userGuide-gallery-vs-syllabus-desc =
    Same collection, two toolbar views. Gallery browses it as a reading list (covers and your own order). Syllabus organizes it by class or week for a course — after Turn into Syllabus. You can switch anytime; this tour continues with Syllabus.
userGuide-syllabusButton-title = Transformer en syllabus
userGuide-syllabusButton-desc =
    Cliquez sur Transformer en syllabus dans la barre d’outils des documents pour transformer cette collection en plan du cours. La visite basculera automatiquement.
userGuide-addClass-title = Ajouter une séance
userGuide-addClass-desc =
    Les séances (ou semaines / sessions — vous pourrez les renommer plus tard) sont les sections de votre syllabus. Ajoutez-en une pour commencer.
userGuide-assign-title = Attribuer des lectures
userGuide-assign-desc =
    Faites glisser des documents dans une séance, ou clic droit → Attribuer à une séance. Les documents non attribués restent sous Lectures complémentaires.
userGuide-itemPane-title = Modifier dans le panneau du document
userGuide-itemPane-desc =
    Sélectionnez une lecture pour définir le numéro de séance, la priorité, les consignes et l’état « lu » dans la section Travaux de lecture.
userGuide-readingDate-title = Définir une date d’échéance
userGuide-readingDate-desc =
    Chaque séance peut avoir une date de lecture. Nous en définirons une pour la Séance 1 lorsque vous cliquerez sur Suivant — puis vous pourrez ouvrir le Planning des lectures.
userGuide-readingSchedule-title = Ouvrir le Planning des lectures
userGuide-readingSchedule-desc =
    Le Planning des lectures rassemble les séances avec date d’échéance de tous vos syllabus. Suivant l’ouvre pour voir ce qui arrive.
userGuide-readingSchedule-light-title = Open Reading Schedule
userGuide-readingSchedule-light-desc =
    The Reading Schedule tab gathers class due dates across your syllabi. Next opens it from the tab bar.
userGuide-home-title = Home view
userGuide-home-desc =
    Open Home from the tab bar for shelves of pinned items, recently read, and upcoming deadlines in your library. Next opens it.
userGuide-subcollections-title = Facultatif : dossiers de séance
userGuide-subcollections-desc =
    Vous voulez un miroir de dossier par séance ? Activez Sous-collections de séance dans les Paramètres. Laissez désactivé sauf si vous voulez que le module gère les dossiers enfants.
userGuide-finish-title = Vous êtes prêt
userGuide-finish-desc =
    Rouvrez cette visite à tout moment depuis Aide → Ouvrir le guide d’utilisation de Zotero Syllabus. Bonnes études !
userGuide-finish-community =
    Questions, bugs, or ideas? Join the conversation:
userGuide-link-discord = Discord
userGuide-link-issues = GitHub Issues
userGuide-link-forum = Zotero Forum
userGuide-link-reddit = Reddit
userGuide-finish-prefs-title = You’re set
userGuide-finish-prefs-desc =
    Turn views on or off anytime in Preferences → Zotero Syllabus → Views. You can reopen this tour from Help.
userGuide-empty-title = Organiser cette collection par séance
userGuide-empty-desc =
    Ajoutez des séances pour chaque semaine ou session, puis attribuez les lectures. Vous pouvez aussi suivre une courte visite guidée.
userGuide-empty-tour = Faire la visite

# Shared
app-name = Zotero Syllabus
this-collection = cette collection
untitled = Sans titre
nav-back = Retour
nav-previous = Précédent
nav-next = Suivant

# View tabs / toolbar
view-tab-checklist = Liste de contrôle
view-tab-checklist-tooltip = Afficher comme liste de contrôle
view-tab-syllabus = Syllabus
view-tab-syllabus-tooltip = Afficher comme syllabus
view-tab-create-syllabus = Transformer en syllabus
view-tab-create-syllabus-tooltip = Transformer cette collection en syllabus
view-tab-table = Tableau
view-tab-table-tooltip = Afficher comme tableau
view-tab-gallery = Galerie
view-tab-gallery-tooltip = Afficher comme galerie
view-tab-explorer = Accueil
toolbar-home-open = Ouvrir l’accueil
view-tab-reading-schedule = Planning des lectures
reading-schedule-desc = Class due dates across your syllabi, so you can see what’s next.
view-tab-my-annotations = Mes annotations
toolbar-my-annotations-open = Open Annotation Feed
toolbar-reading-schedule-review = Consulter le Planning des lectures
toolbar-reading-schedule-open = Ouvrir le Planning des lectures

# Context menus
menu-set-priority = Définir la priorité de l’affectation
menu-none = (Aucune)
menu-assign-to-class = Attribuer à une séance
menu-no-collection = (Aucune collection sélectionnée)
menu-class-label = { $nomenclature } { $number }
menu-add-to-new-class = Ajouter à la nouvelle { $nomenclature } { $number }
menu-search-classes = Rechercher des séances…
menu-set-reading-status = Définir l’état de lecture
status-done = Lu
status-not-done = Non lu

# Syllabus page
page-toc-title = Table des matières
placeholder-add-title = Ajouter un titre…
page-density-cycle = Passer à { $next }
page-density-row = Ligne
page-density-standard = Standard
page-density-expanded = Étendu
page-reader-enable = Activer les cases à cocher
page-reader-disable = Désactiver les cases à cocher
page-export = Exporter le fichier syllabus
page-import = Importer un fichier syllabus
page-edit-settings = Modifier les paramètres du syllabus
page-lock = Verrouiller le syllabus
page-unlock = Déverrouiller le syllabus
page-lock-search = Verrouillé pendant la recherche
page-view-options-aria = Syllabus view options
page-view-checkboxes = Afficher les cases à cocher
page-view-notes = Afficher les notes
page-print = Enregistrer le syllabus en PDF, Word, Markdown ou HTML
page-save-pdf = PDF
page-save-word = Word
page-save-markdown = Markdown
page-save-html = HTML
page-publish = Publish online…
print-notes-excluded = Les notes de cours restent privées et ne seront pas incluses.
placeholder-course-code = Code du cours
placeholder-institution = Établissement
placeholder-add-description = Ajouter une description…
page-add-class = Ajouter { $nomenclature } { $number }
page-drop-import-file = Déposez des fichiers pour les ajouter à cette collection
further-reading-heading = Lectures complémentaires
sort-label = Trier
further-reading-sort-aria = Trier les lectures complémentaires
further-reading-add-readings-aria = Add items to further reading
sort-by-title = Titre
sort-by-creator = Créateur
sort-by-date = Date
further-reading-empty-desc = Les documents de cette section n’ont été attribués à aucune séance.
unnumbered-add-readings-aria = Add items to the unnumbered section
unnumbered-add-note-aria = Ajouter une note à la section non numérotée
unnumbered-dropzone-hint = Drag items here
further-reading-dropzone-hint = Drag items to { further-reading-heading }
toc-empty = Aucune séance disponible
placeholder-url = https://
links-delete = Supprimer le lien
links-edit = Modifier le lien
links-add = Ajouter un lien
bibliography-heading = Bibliographie

# Class groups / cards
mark-done = Marquer comme lu
mark-not-done = Marquer comme non lu
class-due-date-label = Date d’échéance :
class-reset-sort = Réinitialiser l’ordre
class-move-up = Déplacer { $nomenclature } vers le haut
class-move-down = Déplacer { $nomenclature } vers le bas
class-delete = Supprimer { $nomenclature }
class-insert-here = Ajouter { $nomenclature } ici
class-dropzone-hint = Faites glisser des documents vers { $nomenclature } { $number }
class-add-readings = Add items
class-add-readings-aria = Add items to { $nomenclature } { $number }
class-add-note = Ajouter une note
class-add-section = Ajouter une section
class-add-section-aria = Ajouter une section à { $nomenclature } { $number }
class-section-title-placeholder = Titre de la section
class-section-description-placeholder = Ajouter une description de section…
class-section-delete = Supprimer la section
class-section-delete-aria = Supprimer la section et déplacer ses éléments vers la séance
class-section-move-up = Déplacer la section vers le haut
class-section-move-down = Déplacer la section vers le bas
class-section-dropzone-hint = Déposer des éléments ici
class-note-priority = Note de cours
class-note-open = Ouvrir la note
due-date-clear = Effacer la date d’échéance
due-date-add = Ajouter une échéance
placeholder-select-date = Sélectionner une date
item-in-publication = dans { $name }
attachment-url = URL
attachment-pdf = PDF
attachment-snapshot = Instantané
attachment-epub = EPUB
attachment-html = HTML
attachment-doc = DOC
attachment-txt = TXT
attachment-zip = ZIP
attachment-file = Fichier
attachment-view = Afficher
attachment-open = Ouvrir { $label }
assignment-duplicate = Créer une attribution en double
assignment-duplicate-label = Dupliquer
assignment-edit-instructions = Modifier les consignes de lecture
assignment-edit-instructions-label = Consignes
assignment-unassign-class = Retirer de la séance
assignment-unassign-syllabus = Retirer du syllabus
assignment-unassign-label = Désattribuer
priority-set-to = Définir la priorité sur { $name }
priority-clear = Effacer la priorité
priority-none = Aucune priorité
youtube-play = Lire { $title } sur YouTube

# Item pane
item-pane-not-found = Document introuvable
item-pane-none-selected = Aucun document sélectionné
item-pane-n-selected = { $count } documents sélectionnés
item-pane-current-view = vue actuelle
item-pane-also-assigned = aussi attribué à
item-pane-assignment-n = Travail n°{ $number }
item-pane-assignment-for = pour { $title }
item-pane-due = Échéance { $date }
item-pane-reference-material = Documents de référence
item-pane-class-named = { $nomenclature } { $number } : { $title }
item-pane-mark-done = Marquer comme lu
placeholder-class-number = p. ex. 1, 2, 3…
field-priority = Priorité
field-instructions = Consignes
placeholder-instructions = Ajouter des consignes pour ce travail…
assignment-delete = Supprimer le travail
item-pane-select-collection = Sélectionnez une collection pour voir les attributions du syllabus
item-pane-add-to-class = Ajouter à une séance…
item-pane-create-assignment = Créer une assignation
item-pane-show-in-syllabus = Show in syllabus
add-to-class-window-title = Ajouter à une séance
add-to-class-search = Rechercher des syllabus et des séances
add-to-class-empty = Aucune séance correspondante
add-to-class-no-syllabi = Transformez une collection en syllabus pour attribuer des lectures aux séances.
add-to-class-syllabus-in-library = { $syllabus } ({ $library })
add-to-class-choose-syllabus = Choisir un syllabus
add-to-class-choose-class = Choisir une séance
add-to-class-search-link = Rechercher…
add-to-class-back = Retour
add-to-class-cancel = Annuler

# Settings
settings-title = Paramètres du syllabus
settings-window-title = Paramètres de { $name }
settings-view = View
settings-view-desc = Density and checkboxes for this syllabus.
settings-density = Density
settings-file = Move or copy this syllabus
settings-file-desc = Use Zotero’s built-in RDF export and import — not a separate .syllabus file.
settings-file-zotero-rdf = To move a syllabus between libraries or machines: select the collection → File → Export Library… (or right-click → Export Collection…) as Zotero RDF, then File → Import… in the destination library. Syllabus structure travels with the collection note. Do not use a bespoke .syllabus file.
settings-back = Retour à la vue syllabus
settings-nomenclature = Nomenclature
settings-nomenclature-desc = Choisissez le terme utilisé pour désigner les séances individuelles (p. ex. « semaine », « cours », « séance », « section »).
settings-singular = Forme au singulier
settings-nomenclature-placeholder = p. ex. semaine, cours, séance, section
settings-plural-label = Forme au pluriel :
settings-subcollections = Sous-collections de séance
settings-subcollections-desc = Une fois activé, chaque séance avec des lectures assignées obtient un dossier sous cette collection.
settings-subcollections-checkbox = Créer des sous-collections ?
settings-bib-style = Style bibliographique
settings-bib-style-desc = Choisissez un style CSL (Citation Style Language) pour les références bibliographiques.
settings-citation-style = Style de citation
settings-user-default = Défaut utilisateur
settings-user-default-named = Défaut utilisateur : { $name }
settings-priorities = Priorités
settings-priorities-desc = Personnalisez les noms, couleurs et l’ordre des priorités de ce syllabus.
settings-priorities-global-title = Priorités par défaut globales
settings-priorities-global-desc = Les nouveaux syllabus copient ces priorités. Les existants gardent leurs propres listes.
settings-priorities-global-link = Modifier les valeurs globales…
settings-priorities-global-done = Terminé
settings-priorities-global-reset = Réinitialiser aux valeurs intégrées
settings-priorities-set-global = Utiliser comme valeurs globales
settings-priorities-set-global-confirm-title = Utiliser comme valeurs globales ?
settings-priorities-set-global-confirm-message =
    Cela remplacera vos priorités par défaut globales par celles de ce syllabus. Les nouveaux syllabus copieront ces noms, couleurs et ordre. Les syllabus existants ne changent pas.
settings-priorities-set-global-done = Enregistré comme valeurs globales pour les nouveaux syllabus
settings-priorities-reset-global = Réinitialiser aux valeurs globales
settings-priorities-reset-global-confirm-title = Réinitialiser aux valeurs globales ?
settings-priorities-reset-global-confirm-message =
    Cela remplacera les priorités de ce syllabus par vos valeurs globales. Les lectures utilisant des priorités absentes de la liste globale devront être déplacées ou effacées.
settings-priorities-reset-global-done = Priorités réinitialisées aux valeurs globales
settings-add-priority = Ajouter une nouvelle priorité
settings-add-priority-button = Ajouter une priorité
settings-new-priority-name = Nouvelle priorité
settings-priority-move-up = Monter
settings-priority-move-down = Descendre
settings-priority-color = Couleur de la priorité
settings-priority-name-placeholder = Nom de la priorité
settings-priority-delete = Supprimer la priorité
settings-priority-delete-title = Supprimer la priorité ?
settings-priority-delete-message =
    { $count ->
        [one] { $count } lecture utilise « { $name } ». Choisissez quoi en faire avant de supprimer cette priorité.
       *[other] { $count } lectures utilisent « { $name } ». Choisissez quoi en faire avant de supprimer cette priorité.
    }
settings-priority-delete-migrate-label = Déplacer les lectures vers
settings-priority-delete-migrate = Déplacer et supprimer
settings-priority-delete-clear = Effacer la priorité
settings-priority-delete-cancel = Annuler
settings-priority-name-label = Nom
settings-priority-preview = Aperçu :
priority-default-course-info = Informations du cours
priority-default-essential = Essentiel
priority-default-recommended = Recommandé
priority-default-optional = Facultatif

# Gallery
gallery-pinned-header =
    Items you’ve pinned for quick access. Pin or unpin from an item’s context menu or the Reading Schedule. Collections you pin stay on Home and Reading Schedule, not in this folder.
gallery-add-readings-aria = Add items to this collection
gallery-add-items = Add items
gallery-empty-filtered = Aucun document correspondant.
gallery-empty = Aucun document dans cette collection.
gallery-empty-title = Start a reading list
gallery-empty-desc =
    Add papers, books, or articles to this collection. Choose Reading order in the sort menu to arrange them, and optionally add a short description under the title.
gallery-untagged = Sans marqueurs
gallery-untagged-desc = Les documents de cette section n’ont pas de marqueurs.
gallery-uncredited = Sans créateur
gallery-uncredited-desc = Les documents de cette section n’ont pas de créateur.
gallery-empty-subcollections = Aucune sous-collection ni document dans cette collection.
gallery-unnumbered = Non numéroté
gallery-unnumbered-desc = Attribué sans numéro de séance.
gallery-sort-auto = Auto
gallery-sort-auto-title = Automatic order (reading order when set, otherwise collection order)
gallery-sort-auto-title-syllabus = Automatic order (reading order, then class, then collection)
gallery-sort-az = A–Z
gallery-sort-az-title = Trier de A à Z
gallery-sort-date = Publié
gallery-sort-date-title = Trier par date de publication (plus récent d’abord)
gallery-sort-date-added = Ajouté
gallery-sort-date-added-title = Trier par date d’ajout (plus récent d’abord)
gallery-sort-personal-order = Ordre de lecture
gallery-sort-personal-order-title = Ordre de lecture personnel (glisser pour réordonner)
gallery-personal-order-unordered = Non ordonnés
gallery-personal-order-unordered-empty = Drag items here to remove them from your reading order
gallery-personal-order-landing-label = Reading order
gallery-personal-order-landing-empty = Drag items here to set your reading order
personal-reading-order-menu-add = Ajouter à l’ordre de lecture de la collection
personal-reading-order-menu-remove = Retirer de l’ordre de lecture de la collection
gallery-sort-last-read = Dernière lecture
gallery-sort-last-read-title = Trier par dernière lecture (plus récent d’abord)
gallery-group-none = Aucun
gallery-group-none-title = Pas de regroupement
gallery-group-auto = Automatique
gallery-group-auto-title = Regroupement automatique
gallery-group-type = Type
gallery-group-type-title = Grouper par type de document
gallery-group-creator = Créateur
gallery-group-creator-title = Grouper par créateur
gallery-group-tags = Marqueurs
gallery-group-tags-title = Grouper par marqueurs
gallery-include-automatic-tags = Inclure les marqueurs automatiques
gallery-include-automatic-tags-title = Inclure les marqueurs que Zotero ajoute à partir des mots-clés et des sujets
gallery-group-subcollections = Sous-collections
gallery-group-subcollections-title = Grouper par sous-collections
gallery-group-classes = Séances
gallery-group-classes-title = Grouper par séances
gallery-layout-cover = Couverture
gallery-layout-cover-title = Image de couverture
gallery-layout-card = Carte
gallery-layout-card-title = Reading cards
gallery-layout-annotations = Annotations
gallery-layout-annotations-title = Couvertures avec toutes les annotations
gallery-annotations-empty = Aucune annotation
gallery-annotations-none-heading = Aucune annotation
gallery-preview-none-heading = Aucun aperçu
gallery-annotations-show-empty = Afficher les éléments sans annotations
gallery-layout-magazine = Aperçu
gallery-layout-magazine-title = Couvertures avec extraits d’aperçu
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
gallery-menu-packing = Disposition
gallery-packing-vertical = Vertical
gallery-packing-vertical-title = Couvertures avec résumés en pile de lecture
gallery-packing-grid = Grille
gallery-packing-grid-title = Tuiles magazine de taille égale
gallery-packing-packed = Compact
gallery-packing-packed-title = Mise en page magazine à tailles mixtes

# Gallery notes (collection-scoped child notes)
gallery-note-add = Ajouter une note personnelle
gallery-note-edit = Modifier la note personnelle
gallery-note-remove = Supprimer la note personnelle
gallery-note-label = Note personnelle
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
magazine-shelf-watch = À regarder
magazine-shelf-watch-title = Vidéos ajoutées récemment
magazine-shelf-listen = À écouter
magazine-shelf-listen-title = Audio ajouté récemment
magazine-highlights = Surlignages
magazine-blurb-open = Ouvrir cet extrait dans le lecteur
gallery-options-aria = Options de la vue Galerie
gallery-options-title = Options d’affichage
gallery-menu-view = Affichage
gallery-menu-sort = Trier
gallery-menu-group = Grouper par
gallery-menu-type-size = Taille du texte
gallery-type-small = Petit
gallery-type-small-title = Texte d’aperçu plus petit
gallery-type-large = Grand
gallery-type-large-title = Texte d’aperçu plus grand
gallery-in-this-collection = Dans cette collection
gallery-open-collection = Aller à { $name }
gallery-groups-nav-aria = Groupes
gallery-group-jump = Afficher { $name }
gallery-prefs-summary = { $layout } / { $sort } / { $group }
gallery-page-of = Page { $page } sur { $total }
gallery-save-globally = Enregistrer par défaut
gallery-save-globally-title = Enregistrer cette option comme valeur par défaut pour toutes les collections
gallery-save-globally-active-title = Le réglage de cette collection diffère du défaut. Cliquez pour l’enregistrer comme défaut.
galleryTour-settings-title = Options de la galerie
galleryTour-settings-desc =
    Gallery is your reading-list view for this collection (separate from Syllabus classes). Open the menu in the corner to switch layout, sort, and grouping — we’ll walk through the layouts.
galleryTour-cover-title = Vue Couverture
galleryTour-cover-desc =
    Couverture montre chaque notice comme une image — livres, articles et pages web d’un coup d’œil.
galleryTour-magazine-title = Vue Aperçu
galleryTour-magazine-desc =
    L’aperçu affiche chaque couverture à côté de son extrait, comme Annotations avec des textes plutôt que des surlignages. Les documents sans aperçu forment une rangée de couvertures.
galleryTour-card-title = Vue Cartes
galleryTour-card-desc =
    Cards show title, creators, and notes in a reading column. Here they’re grouped by item type so similar items sit together.
galleryTour-choose-title = Choisir le défaut
galleryTour-choose-desc =
    Avec quelle mise en page la Galerie doit-elle s’ouvrir ? Vous pourrez changer cela plus tard dans les préférences de Zotero Syllabus, ou avec Enregistrer par défaut.
galleryTour-skip = Ignorer

# Reading schedule
schedule-edit-settings = Modifier les paramètres du planning des lectures
schedule-empty-title = Aucune lecture planifiée
schedule-empty-desc = Ajoutez des dates de lecture aux séances pour les voir ici.
schedule-this-week = Cette semaine
schedule-next-week = Semaine prochaine
schedule-settings-title = Paramètres du planning des lectures
schedule-settings-library = Collection de la bibliothèque
schedule-settings-checkbox = Générer la collection « Planning des lectures » ?
schedule-apply-to-pinned = Appliquer à Pinned
schedule-day-managed-banner = Géré automatiquement à partir de vos syllabus. Les modifications ici sont écrasées.
schedule-day-empty = Aucune lecture planifiée pour ce jour.
schedule-window-empty = Pas encore de lectures dans la fenêtre du planning. Ajoutez des dates de lecture aux séances pour les voir ici.
schedule-no-dates = Aucune date
schedule-class-named = { $nomenclature } { $number } : { $name }
schedule-of-collection = dans { $name }
schedule-of-collection-in-library = dans { $collection } ({ $library })
schedule-open-syllabus = Ouvrir le syllabus de { $title }
class-folder-managed-banner = Géré automatiquement à partir de ce syllabus. Les modifications dans ce dossier sont écrasées.

# Pinned (Reading Schedule)
pinned-section-heading = Pinned
pinned-hide = Masquer
pinned-show = Afficher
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
column-reading-instructions = Consignes de lecture
column-status = État
column-reading-time = Temps de lecture
column-syllabus-info = Séance / attribution du syllabus
column-syllabus-priority = Priorité du syllabus
column-personal-reading-order = Ordre de lecture personnel
column-class-hash = n°{ $number }

# Progress / dialogs
dialog-save-export = Enregistrer l’export du syllabus
progress-import-success-title = Import réussi
progress-import-success-text = Métadonnées du syllabus importées et fusionnées avec succès
progress-import-error-title = Erreur d’import
progress-import-bad-file = Veuillez déposer un fichier .syllabus
progress-print-preparing = Préparation du syllabus…
progress-print-failed = Impossible d’enregistrer le syllabus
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
dialog-save-pdf = Enregistrer le PDF du syllabus
file-filter-pdf = PDF
dialog-save-word = Enregistrer le syllabus en Word
file-filter-word = Word
dialog-save-markdown = Enregistrer le syllabus en Markdown
file-filter-markdown = Markdown
dialog-save-html = Enregistrer le syllabus en HTML
file-filter-html = HTML
progress-saving-pdf = Enregistrement du PDF…
dialog-save-file = Enregistrer le fichier
progress-translator-install-error = Erreur lors de l’installation des extracteurs de listes de lectures
progress-migrate-start =
    { $count ->
        [one] Migration de { $count } syllabus vers des notes de collection…
       *[other] Migration de { $count } syllabus vers des notes de collection…
    }
progress-migrate-item = Migration de { $current } sur { $total }…
progress-migrate-done =
    { $count ->
        [one] { $count } syllabus migré
       *[other] { $count } syllabus migrés
    }
progress-migrate-empty-cleared =
    { $count ->
        [one] { $count } préférence vide effacée
       *[other] { $count } préférences vides effacées
    }
progress-migrate-not-found =
    { $count ->
        [one] { $count } collection introuvable
       *[other] { $count } collections introuvables
    }
progress-migrate-failed = { $count } échec(s)
progress-migrate-remaining = { $count } restant(s) dans les préférences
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
explorer-configure = Configurer
explorer-configure-display = Afficher sur l’accueil
explorer-configure-reorder = Réorganiser
explorer-configure-add-collection-hint = Cliquez avec le bouton droit sur n’importe quelle collection pour l’ajouter à l’accueil.
explorer-library-count =
    { $count ->
        [one] { $count } document
       *[other] { $count } documents
    }
explorer-nav-aria = Sections
explorer-customize = Personnaliser
explorer-customize-done = Terminé
explorer-menu-add-to-home = Ajouter à l’accueil
explorer-menu-remove-from-home = Retirer de l’accueil
explorer-add-shelf = Ajouter une étagère
explorer-add-collection = Collection…
explorer-add-saved-search = Recherche enregistrée…
explorer-shelf-upcoming-deadlines = Échéances de lecture à venir
explorer-shelf-upcoming-deadlines-desc = Pour cette semaine, ou la prochaine échéance dans le mois.
explorer-shelf-pinned = Pinned
explorer-shelf-pinned-desc = Items and collections you’ve pinned for quick access.
explorer-go-to-reading-schedule = Aller au planning des lectures
explorer-go-to-my-annotations = Aller à Annotation Feed
explorer-shelf-watch-now = Regarder
explorer-shelf-watch-now-desc = Les vidéos les plus récentes de cette bibliothèque.
explorer-shelf-listen-now = Écouter
explorer-shelf-listen-now-desc = Les fichiers audio les plus récents de cette bibliothèque.
explorer-shelf-recently-read = Lu récemment
explorer-shelf-recently-read-desc = Documents ouverts récemment.
explorer-shelf-recently-added = Ajoutés récemment
explorer-shelf-recently-added-desc = Ajoutés au cours des { $days } derniers jours.
explorer-recent-in-feed = Récent dans le flux
explorer-recent-in-feed-desc = Derniers éléments de vos flux.
explorer-recent-annotations = Annotations récentes
explorer-recent-annotations-desc = Surlignages que vous avez faits récemment.
my-annotations-empty = Aucune annotation
my-annotations-empty-color-filter = Aucune annotation ne correspond aux couleurs sélectionnées
my-annotations-empty-tag-filter = Aucune annotation ne correspond aux étiquettes sélectionnées
my-annotations-empty-filters = Aucune annotation ne correspond aux filtres sélectionnés
my-annotations-search-placeholder = Rechercher dans les citations et commentaires
my-annotations-search-aria = Rechercher des annotations
my-annotations-search-clear = Effacer la recherche
my-annotations-search-scope-aria = Search in
my-annotations-search-scope-both = Annotations and Full Text
my-annotations-search-scope-annotations = Annotations Only
my-annotations-search-scope-fulltext = Full Text Only
my-annotations-empty-search = Aucune annotation ne correspond à cette recherche
my-annotations-desc = Your highlights and notes across sources, in chronological order.
my-annotations-order-newest-last = Newest last
my-annotations-order-newest-last-title = Oldest at the top, newest at the bottom
my-annotations-order-newest-first = Newest first
my-annotations-order-newest-first-title = Newest at the top, oldest at the bottom
annotations-quote-order-menu = Trier les annotations
annotations-quote-order-location = Emplacement
annotations-quote-order-location-title = Ordonner les citations par position dans le document
annotations-quote-order-date-added = Ajout
annotations-quote-order-date-added-title = Ordonner les citations par date d’ajout (plus anciennes d’abord)
annotations-activity-gap-later =
    { $unit ->
        [day] { $count ->
            [one] un jour plus tard
           *[other] { $count } jours plus tard
        }
        [week] { $count ->
            [one] une semaine plus tard
           *[other] { $count } semaines plus tard
        }
        [month] { $count ->
            [one] un mois plus tard
           *[other] { $count } mois plus tard
        }
        [year] { $count ->
            [one] un an plus tard
           *[other] { $count } ans plus tard
        }
       *[other] plus tard
    }
annotations-activity-gap-earlier =
    { $unit ->
        [day] { $count ->
            [one] un jour plus tôt
           *[other] { $count } jours plus tôt
        }
        [week] { $count ->
            [one] une semaine plus tôt
           *[other] { $count } semaines plus tôt
        }
        [month] { $count ->
            [one] un mois plus tôt
           *[other] { $count } mois plus tôt
        }
        [year] { $count ->
            [one] un an plus tôt
           *[other] { $count } ans plus tôt
        }
       *[other] plus tôt
    }
my-annotations-load-previous = Load previous
my-annotations-load-previous-loading = Loading…
my-annotations-end = Your first annotation
my-annotations-end-search = Start of results
my-annotations-open-in-reader = Open in reader
my-annotations-area-image = Image d’annotation de zone
my-annotations-open-feed = Ouvrir le fil d’annotations
my-annotations-isolated-for = Annotations pour { $title }
my-annotations-show-all-items = Afficher les annotations de tous les documents
my-annotations-timeline-aria = Chronologie des annotations
my-annotations-timeline-untitled = Annotation
my-annotations-timeline-gap = Intervalle entre mois
my-annotations-timeline-year-gap = Intervalle entre années
my-annotations-timeline-collapse = Réduire la chronologie
my-annotations-timeline-expand = Développer la chronologie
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
my-annotations-menu-color = Filtrer par couleur
my-annotations-menu-color-clear = Effacer le filtre de couleur
my-annotations-menu-tag = Filtrer par étiquette
my-annotations-menu-tag-clear = Effacer le filtre d’étiquette
my-annotations-menu-tag-add = Ajouter une étiquette
my-annotations-menu-tag-remove = Retirer l’étiquette « { $tag } »
my-annotations-color-swatch = { $color }
my-annotations-color-yellow = Jaune
my-annotations-color-light-yellow = Jaune clair
my-annotations-color-red = Rouge
my-annotations-color-green = Vert
my-annotations-color-blue = Bleu
my-annotations-color-purple = Violet
my-annotations-color-magenta = Magenta
my-annotations-color-orange = Orange
my-annotations-color-gray = Gris
my-annotations-menu-copy = Copy
my-annotations-menu-copy-desc = Applied when copying annotations from this feed.
my-annotations-copy-blockquote = Prefix with Markdown blockquotes (>)
my-annotations-copy-cite-key = Append Pandoc cite keys ({"[@…]"})
my-annotations-page = p. { $page }
my-annotations-stream-tags-aria = Étiquettes
my-annotations-batch-aria = Actions groupées sur les annotations
my-annotations-batch-selected =
    { $count ->
        [one] { $count } sélectionnée
       *[other] { $count } sélectionnées
    }
my-annotations-batch-select = Sélectionner l’annotation
my-annotations-batch-tag = Étiqueter
my-annotations-batch-tag-placeholder = Nom de l’étiquette
my-annotations-batch-tag-apply = Appliquer
my-annotations-batch-untag = Retirer l’étiquette
my-annotations-batch-untag-empty = Aucune étiquette sur les annotations sélectionnées
my-annotations-batch-untag-tag = Retirer l’étiquette « { $tag } »
my-annotations-batch-recolour = Recolorier
my-annotations-batch-recolour-swatch = Recolorier en { $color }
my-annotations-batch-clear = Tout désélectionner
my-annotations-related =
    { $count ->
        [one] { $count } Associé(s)
       *[other] { $count } Associé(s)
    }
my-annotations-layout-vertical = Vertical
my-annotations-layout-vertical-title = Couvertures empilées avec citations les unes sous les autres
my-annotations-layout-grid = Grille
my-annotations-layout-grid-title = Mur pleine largeur de couvertures et citations
explorer-empty = Rien à afficher pour l’instant
explorer-shelf-empty = Aucun élément
explorer-move-up = Monter l’étagère
explorer-move-down = Descendre l’étagère
explorer-remove-shelf = Supprimer l’étagère

# Collection tree
tree-tooltip-reading-schedule = Planning des lectures (géré automatiquement)
tree-tooltip-auto-managed = Géré automatiquement par Zotero Syllabus
tree-tooltip-syllabus = Syllabus

# User guide sample items (created at tour time; not used as match keys)
tour-sample-reading-1 = Lecture d’exemple : Prendre en main les listes de cours
tour-sample-reading-2 = Lecture d’exemple : Annoter au fil de la lecture
tour-sample-reading-3 = Lecture d’exemple : Planifier la semaine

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
curriculum-export = Exporter
curriculum-export-pdf = PDF
curriculum-export-html = HTML
curriculum-dialog-save-html = Enregistrer la carte du cursus en HTML
curriculum-publish-confirm-title = Publier la carte du cursus en ligne ?
curriculum-publish-confirm-text = Cela téléverse un instantané de la carte, y compris les images de couverture, vers une URL publique. Les fichiers joints ne sont pas téléversés. Toute personne disposant du lien peut l’ouvrir.
curriculum-unpublish-title = Dépublier la carte du cursus ?
curriculum-unpublish-confirm = Supprimer la copie en ligne de cette carte du cursus ? Le lien public ne fonctionnera plus.
curriculum-unpublish-failed = Impossible de dépublier la carte du cursus
curriculum-publish-status-button = Lien public
publish-status-live = Le lien public est actif
select-collection-window =
    .title = Add collections / items
select-collection-title = Add collections / items
select-collection-dialog =
    .buttonlabelaccept = Select
    .buttonlabelextra1 = Intégrer un autre curriculum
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
curriculum-menu-add-to-curriculum = Ajouter au programme

item-curriculum-pane-multi-selected = Select a single item to see its curriculum links.
item-curriculum-pane-empty = Not part of any curriculum yet.
item-curriculum-pane-part-of = Part of
item-curriculum-pane-open-curriculum = Open in Curriculum
item-curriculum-pane-via-curriculum = Via { $name }
item-curriculum-pane-preceding = Pre-reading
item-curriculum-pane-following = Read after
item-curriculum-pane-untitled-item = Untitled item
