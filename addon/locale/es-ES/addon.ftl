startup-begin = El complemento se está cargando
startup-finish = El complemento está listo
enable-syllabus-title = ¿Convertir en un programa del curso?
enable-syllabus-message = ¿Convertir «{ $name }» en un programa del curso? Se guardará una nota de programa en esta colección.
enable-subcollections-title = ¿Gestionar subcolecciones de clase?
enable-subcollections-message =
    Al activar esta opción, el complemento gestiona las colecciones hijas de «{ $name }». Eso puede eliminar o reescribir carpetas que ya tenga.

    Qué ocurre:

    • Se crea o se adopta una carpeta por clase con lecturas asignadas y se renombra para que coincida con el programa (por ejemplo, «Clase 1: Título»).

    • Las clases sin lecturas asignadas no tienen carpeta. Las carpetas existentes de esas clases se eliminan.

    • Las colecciones hijas que no sean esas carpetas de clase —y que no tengan su propia nota de programa— se eliminarán. Los elementos no se borran de la biblioteca; permanecen en la colección padre.

    • Los elementos de cada carpeta de clase se sobrescriben a partir de la nota del programa. Los elementos de más se quitan solo de la carpeta.

    • Quitar una clase del programa elimina esa carpeta de clase.

    • Si elimina una carpeta de clase que aún tiene lecturas asignadas, el complemento la vuelve a crear.

    Desactivar más tarde deja de gestionar las carpetas; las existentes se conservan.

    ¿Continuar?
enable-reading-schedule-collection-title = ¿Generar la colección Calendario de lecturas?
enable-reading-schedule-collection-message =
    Al activar esta opción se crea una colección de nivel superior «Calendario de lecturas» en Mi biblioteca, con una carpeta por cada fecha de lectura (desde hace 10 días).

    Qué ocurre:

    • Las carpetas de fecha se crean, se renombran y se rellenan automáticamente a partir de sus programas.

    • Los elementos de esas carpetas se sobrescriben a partir del calendario. Los elementos de más se quitan solo de la carpeta, no de la biblioteca.

    • Si elimina la colección o una carpeta de fecha, el complemento la vuelve a crear mientras esta opción esté activa.

    • No se incluyen programas de bibliotecas de grupo (los elementos no pueden cruzar bibliotecas).

    Desactivar más tarde elimina la colección «Calendario de lecturas» y sus carpetas de fecha. Los elementos de los programas permanecen en su sitio.

    ¿Continuar?
disable-reading-schedule-collection-title = ¿Quitar la colección Calendario de lecturas?
disable-reading-schedule-collection-message =
    Al desactivar esta opción se elimina la colección gestionada «Calendario de lecturas» y sus carpetas de fecha.

    Los elementos no se borran de su biblioteca; permanecen en las colecciones originales del programa.

    ¿Continuar?
prefs-title = Zotero Syllabus
prefs-table-title = Título
prefs-table-detail = Detalle
tabpanel-lib-tab-label = Pestaña de biblioteca
tabpanel-reader-tab-label = Pestaña del lector
menu-toggle-bibliography = Mostrar u ocultar bibliografía
managed-folder-banner-title = Carpeta gestionada automáticamente
managed-folder-banner-class =
    No añada ni quite elementos aquí. Esta carpeta de clase se mantiene sincronizada con el programa; las ediciones manuales se sobrescriben.
managed-folder-banner-schedule =
    No añada ni quite elementos aquí. Esta carpeta del calendario de lecturas se mantiene sincronizada con sus programas; las ediciones manuales se sobrescriben.
managed-folder-banner-pinned =
    Don’t add or remove items here. This folder mirrors items you’ve pinned; pin or unpin elsewhere to change membership.
menuHelp-openUserGuide = Abrir la guía de usuario de Zotero Syllabus
menuHelp-openDocumentation = Documentación de Zotero Syllabus
menuHelp-openDiscord = Discord
menuHelp-openIssues = GitHub Issues
menuHelp-openReddit = Reddit
menuHelp-openForum = Zotero Forum
userGuide-start-title = Bienvenido a Zotero Syllabus
userGuide-start-desc =
    Two ways to use a collection: Syllabus structures a course by class or week; Gallery is a reading list with covers and your own order — no classes required. Home, due dates, and an annotation feed sit alongside.
userGuide-start-close = Recordármelo más tarde
userGuide-exit = Salir del recorrido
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
userGuide-collection-title = Empezar por una colección
userGuide-collection-desc =
    Los programas viven en las colecciones. Abriremos una colección de práctica «Syllabus Tour» con algunas lecturas de ejemplo.
userGuide-gallery-vs-syllabus-title = Gallery vs Syllabus
userGuide-gallery-vs-syllabus-desc =
    Same collection, two toolbar views. Gallery browses it as a reading list (covers and your own order). Syllabus organizes it by class or week for a course — after Turn into Syllabus. You can switch anytime; this tour continues with Syllabus.
userGuide-syllabusButton-title = Convertir en un programa
userGuide-syllabusButton-desc =
    Pulse Convertir en programa en la barra de herramientas de elementos para convertir esta colección en el esquema del curso. El recorrido cambiará allí por usted.
userGuide-addClass-title = Añadir una clase
userGuide-addClass-desc =
    Las clases (o semanas / sesiones — puede cambiar el nombre más adelante) son las secciones de su programa. Añada una para empezar.
userGuide-assign-title = Asignar lecturas
userGuide-assign-desc =
    Arrastre elementos a una clase, o clic derecho → Asignar a una clase. Los elementos no asignados permanecen en Lecturas complementarias.
userGuide-itemPane-title = Editar en el panel del elemento
userGuide-itemPane-desc =
    Seleccione una lectura para fijar el número de clase, la prioridad, las instrucciones y el estado de hecho en la sección Tareas de lectura.
userGuide-readingDate-title = Fijar la fecha de entrega de una clase
userGuide-readingDate-desc =
    Cada clase puede tener una fecha de lectura. Fijaremos una en la Clase 1 al pulsar Siguiente; después podrá abrir el Calendario de lecturas.
userGuide-readingSchedule-title = Abrir el Calendario de lecturas
userGuide-readingSchedule-desc =
    El Calendario de lecturas reúne las clases con fecha de entrega de todos sus programas. Siguiente lo abre para ver lo que se avecina.
userGuide-readingSchedule-light-title = Open Reading Schedule
userGuide-readingSchedule-light-desc =
    The Reading Schedule tab gathers class due dates across your syllabi. Next opens it from the tab bar.
userGuide-home-title = Home view
userGuide-home-desc =
    Open Home from the tab bar for shelves of pinned items, recently read, and upcoming deadlines in your library. Next opens it.
userGuide-subcollections-title = Opcional: carpetas de clase
userGuide-subcollections-desc =
    ¿Quiere espejos de carpeta por clase? Active Subcolecciones de clase en Ajustes. Déjelo desactivado salvo que quiera que el complemento gestione las carpetas hijas.
userGuide-finish-title = Ya está listo
userGuide-finish-desc =
    Puede reabrir este recorrido en cualquier momento desde Ayuda → Abrir la guía de usuario de Zotero Syllabus. ¡Buen estudio!
userGuide-finish-community =
    Questions, bugs, or ideas? Join the conversation:
userGuide-link-discord = Discord
userGuide-link-issues = GitHub Issues
userGuide-link-forum = Zotero Forum
userGuide-link-reddit = Reddit
userGuide-finish-prefs-title = You’re set
userGuide-finish-prefs-desc =
    Turn views on or off anytime in Preferences → Zotero Syllabus → Views. You can reopen this tour from Help.
userGuide-empty-title = Organizar esta colección por clase
userGuide-empty-desc =
    Añada clases para cada semana o sesión y asigne las lecturas. También puede seguir un breve recorrido guiado.
userGuide-empty-tour = Hacer el recorrido

# Shared
app-name = Zotero Syllabus
this-collection = esta colección
untitled = Sin título
nav-back = Atrás
nav-previous = Anterior
nav-next = Siguiente

# View tabs / toolbar
view-tab-checklist = Lista de comprobación
view-tab-checklist-tooltip = Ver como lista de comprobación
view-tab-syllabus = Programa
view-tab-syllabus-tooltip = Ver como programa del curso
view-tab-create-syllabus = Convertir en programa
view-tab-create-syllabus-tooltip = Convertir esta colección en un programa del curso
view-tab-table = Tabla
view-tab-table-tooltip = Ver como tabla
view-tab-gallery = Galería
view-tab-gallery-tooltip = Ver como galería
view-tab-explorer = Inicio
toolbar-home-open = Abrir inicio
view-tab-reading-schedule = Calendario de lecturas
reading-schedule-desc = Class due dates across your syllabi, so you can see what’s next.
view-tab-my-annotations = Mis anotaciones
toolbar-my-annotations-open = Open Annotation Feed
toolbar-reading-schedule-review = Revisar el Calendario de lecturas
toolbar-reading-schedule-open = Abrir el Calendario de lecturas

# Context menus
menu-set-priority = Establecer prioridad de asignación
menu-none = (Ninguna)
menu-assign-to-class = Asignar a una clase
menu-no-collection = (Ninguna colección seleccionada)
menu-class-label = { $nomenclature } { $number }
menu-add-to-new-class = Añadir a la nueva { $nomenclature } { $number }
menu-search-classes = Buscar clases…
menu-set-reading-status = Establecer estado de lectura
status-done = Hecho
status-not-done = No hecho

# Syllabus page
page-toc-title = Índice
placeholder-add-title = Añadir un título…
page-density-cycle = Cambiar a { $next }
page-density-row = Fila
page-density-standard = Estándar
page-density-expanded = Expandido
page-reader-enable = Activar casillas
page-reader-disable = Desactivar casillas
page-export = Exportar archivo de programa
page-import = Importar archivo de programa
page-edit-settings = Editar ajustes del programa
page-lock = Bloquear programa
page-unlock = Desbloquear programa
page-lock-search = Bloqueado durante la búsqueda
page-view-options-aria = Syllabus view options
page-view-checkboxes = Mostrar casillas
page-view-notes = Mostrar notas
page-print = Guardar el programa como PDF, Word, Markdown o HTML
page-save-pdf = PDF
page-save-word = Word
page-save-markdown = Markdown
page-save-html = HTML
page-publish = Publish online…
print-notes-excluded = Las notas de clase son privadas y no se incluirán.
placeholder-course-code = Código de la asignatura
placeholder-institution = Institución
placeholder-add-description = Añadir una descripción…
page-add-class = Añadir { $nomenclature } { $number }
page-drop-import-file = Suelte archivos para añadirlos a esta colección
further-reading-heading = Lecturas complementarias
sort-label = Ordenar
further-reading-sort-aria = Ordenar lecturas complementarias
further-reading-add-readings-aria = Add items to further reading
sort-by-title = Título
sort-by-creator = Creador
sort-by-date = Fecha
further-reading-empty-desc = Los elementos de esta sección no se han asignado a ninguna clase.
unnumbered-add-readings-aria = Add items to the unnumbered section
unnumbered-add-note-aria = Añadir una nota a la sección sin número
unnumbered-dropzone-hint = Drag items here
further-reading-dropzone-hint = Drag items to { further-reading-heading }
toc-empty = No hay clases disponibles
placeholder-url = https://
links-delete = Eliminar enlace
links-edit = Editar enlace
links-add = Añadir enlace
bibliography-heading = Bibliografía

# Class groups / cards
mark-done = Marcar como hecho
mark-not-done = Marcar como no hecho
class-due-date-label = Fecha de entrega:
class-reset-sort = Restablecer el orden
class-move-up = Subir { $nomenclature }
class-move-down = Bajar { $nomenclature }
class-delete = Eliminar { $nomenclature }
class-insert-here = Añadir { $nomenclature } aquí
class-dropzone-hint = Arrastre elementos a { $nomenclature } { $number }
class-add-readings = Add items
class-add-readings-aria = Add items to { $nomenclature } { $number }
class-add-note = Añadir nota
class-add-section = Añadir sección
class-add-section-aria = Añadir una sección a { $nomenclature } { $number }
class-section-title-placeholder = Título de la sección
class-section-description-placeholder = Añadir una descripción de la sección…
class-section-delete = Eliminar sección
class-section-delete-aria = Eliminar la sección y mover sus elementos a la clase
class-section-move-up = Mover sección arriba
class-section-move-down = Mover sección abajo
class-section-dropzone-hint = Suelta elementos aquí
class-note-priority = Nota de clase
class-note-open = Abrir nota
due-date-clear = Borrar fecha de entrega
due-date-add = Añadir fecha de entrega
placeholder-select-date = Seleccionar fecha
item-in-publication = en { $name }
attachment-url = URL
attachment-pdf = PDF
attachment-snapshot = Instantánea
attachment-epub = EPUB
attachment-html = HTML
attachment-doc = DOC
attachment-txt = TXT
attachment-zip = ZIP
attachment-file = Archivo
attachment-view = Ver
attachment-open = Abrir { $label }
assignment-duplicate = Crear asignación duplicada
assignment-duplicate-label = Duplicar
assignment-edit-instructions = Editar instrucciones de lectura
assignment-edit-instructions-label = Instrucciones
assignment-unassign-class = Quitar de la clase
assignment-unassign-syllabus = Quitar del programa
assignment-unassign-label = Desasignar
priority-set-to = Establecer prioridad en { $name }
priority-clear = Quitar prioridad
priority-none = Sin prioridad
youtube-play = Reproducir { $title } en YouTube

# Item pane
item-pane-not-found = Elemento no encontrado
item-pane-none-selected = Ningún elemento seleccionado
item-pane-n-selected = { $count } elementos seleccionados
item-pane-current-view = vista actual
item-pane-also-assigned = también asignado a
item-pane-assignment-n = Tarea #{ $number }
item-pane-assignment-for = para { $title }
item-pane-due = Entrega { $date }
item-pane-reference-material = Material de referencia
item-pane-class-named = { $nomenclature } { $number }: { $title }
item-pane-mark-done = Marcar como hecho
placeholder-class-number = p. ej., 1, 2, 3…
field-priority = Prioridad
field-instructions = Instrucciones
placeholder-instructions = Añadir instrucciones para esta tarea…
assignment-delete = Eliminar tarea
item-pane-select-collection = Seleccione una colección para ver las asignaciones del programa
item-pane-add-to-class = Añadir a una clase…
item-pane-create-assignment = Crear asignación
item-pane-show-in-syllabus = Show in syllabus
add-to-class-window-title = Añadir a una clase
add-to-class-search = Buscar temarios y clases
add-to-class-empty = No hay clases coincidentes
add-to-class-no-syllabi = Convierte una colección en un temario para asignar lecturas a las clases.
add-to-class-syllabus-in-library = { $syllabus } ({ $library })
add-to-class-choose-syllabus = Elegir un temario
add-to-class-choose-class = Elegir una clase
add-to-class-search-link = Buscar…
add-to-class-back = Atrás
add-to-class-cancel = Cancelar

# Settings
settings-title = Ajustes del programa
settings-window-title = Ajustes de { $name }
settings-view = View
settings-view-desc = Density and checkboxes for this syllabus.
settings-density = Density
settings-file = Move or copy this syllabus
settings-file-desc = Use Zotero’s built-in RDF export and import — not a separate .syllabus file.
settings-file-zotero-rdf = To move a syllabus between libraries or machines: select the collection → File → Export Library… (or right-click → Export Collection…) as Zotero RDF, then File → Import… in the destination library. Syllabus structure travels with the collection note. Do not use a bespoke .syllabus file.
settings-back = Volver a la vista del programa
settings-nomenclature = Nomenclatura
settings-nomenclature-desc = Elija el término con el que se denominan las sesiones individuales (p. ej., «semana», «clase», «sesión», «sección»).
settings-singular = Forma singular
settings-nomenclature-placeholder = p. ej., semana, clase, sesión, sección
settings-plural-label = Forma plural:
settings-subcollections = Subcolecciones de clase
settings-subcollections-desc = Al activarlo, cada clase con lecturas asignadas obtiene una carpeta bajo esta colección.
settings-subcollections-checkbox = ¿Crear subcolecciones?
settings-bib-style = Estilo de bibliografía
settings-bib-style-desc = Elija un estilo CSL (Citation Style Language) para las referencias bibliográficas.
settings-citation-style = Estilo de cita
settings-user-default = Predeterminado del usuario
settings-user-default-named = Predeterminado del usuario: { $name }
settings-priorities = Prioridades
settings-priorities-desc = Personaliza nombres, colores y orden de prioridades de este programa.
settings-priorities-global-title = Prioridades predeterminadas globales
settings-priorities-global-desc = Los programas nuevos copian estas prioridades. Los existentes mantienen las suyas.
settings-priorities-global-link = Editar valores globales…
settings-priorities-global-done = Listo
settings-priorities-global-reset = Restablecer valores integrados
settings-priorities-set-global = Usar como valores globales
settings-priorities-set-global-confirm-title = ¿Usar como valores globales?
settings-priorities-set-global-confirm-message =
    Esto reemplazará tus prioridades predeterminadas globales por las de este programa. Los programas nuevos copiarán estos nombres, colores y orden. Los existentes no cambian.
settings-priorities-set-global-done = Guardado como valores globales para programas nuevos
settings-priorities-reset-global = Restablecer valores globales
settings-priorities-reset-global-confirm-title = ¿Restablecer valores globales?
settings-priorities-reset-global-confirm-message =
    Esto reemplazará las prioridades de este programa con tus valores globales. Las lecturas que usen prioridades que no estén en la lista global deberán moverse o quitarse.
settings-priorities-reset-global-done = Prioridades restablecidas a los valores globales
settings-add-priority = Añadir una prioridad nueva
settings-add-priority-button = Añadir prioridad
settings-new-priority-name = Prioridad nueva
settings-priority-move-up = Subir
settings-priority-move-down = Bajar
settings-priority-color = Color de la prioridad
settings-priority-name-placeholder = Nombre de la prioridad
settings-priority-delete = Eliminar prioridad
settings-priority-delete-title = ¿Eliminar prioridad?
settings-priority-delete-message =
    { $count ->
        [one] { $count } lectura usa “{ $name }”. Elige qué hacer con ella antes de eliminar esta prioridad.
       *[other] { $count } lecturas usan “{ $name }”. Elige qué hacer con ellas antes de eliminar esta prioridad.
    }
settings-priority-delete-migrate-label = Mover lecturas a
settings-priority-delete-migrate = Mover y eliminar
settings-priority-delete-clear = Quitar prioridad
settings-priority-delete-cancel = Cancelar
settings-priority-name-label = Nombre
settings-priority-preview = Vista previa:
priority-default-course-info = Información del curso
priority-default-essential = Esencial
priority-default-recommended = Recomendada
priority-default-optional = Opcional

# Gallery
gallery-pinned-header =
    Items you’ve pinned for quick access. Pin or unpin from an item’s context menu or the Reading Schedule. Collections you pin stay on Home and Reading Schedule, not in this folder.
gallery-add-readings-aria = Add items to this collection
gallery-add-items = Add items
gallery-empty-filtered = No hay elementos coincidentes.
gallery-empty = No hay elementos en esta colección.
gallery-empty-title = Start a reading list
gallery-empty-desc =
    Add papers, books, or articles to this collection. Choose Reading order in the sort menu to arrange them, and optionally add a short description under the title.
gallery-untagged = Sin etiquetas
gallery-untagged-desc = Los elementos de esta sección no tienen etiquetas.
gallery-uncredited = Sin creador
gallery-uncredited-desc = Los elementos de esta sección no tienen creador.
gallery-empty-subcollections = No hay subcolecciones ni elementos en esta colección.
gallery-unnumbered = Sin número
gallery-unnumbered-desc = Asignado sin número de clase.
gallery-sort-auto = Auto
gallery-sort-auto-title = Automatic order (reading order when set, otherwise collection order)
gallery-sort-auto-title-syllabus = Automatic order (reading order, then class, then collection)
gallery-sort-az = A–Z
gallery-sort-az-title = Ordenar A–Z
gallery-sort-date = Publicado
gallery-sort-date-title = Ordenar por fecha de publicación (más recientes primero)
gallery-sort-date-added = Añadido
gallery-sort-date-added-title = Ordenar por fecha de añadido (más recientes primero)
gallery-sort-personal-order = Orden de lectura
gallery-sort-personal-order-title = Orden de lectura personal (arrastrar para reordenar)
gallery-personal-order-unordered = Sin orden
gallery-personal-order-unordered-empty = Drag items here to remove them from your reading order
gallery-personal-order-landing-label = Reading order
gallery-personal-order-landing-empty = Drag items here to set your reading order
personal-reading-order-menu-add = Añadir al orden de lectura de la colección
personal-reading-order-menu-remove = Quitar del orden de lectura de la colección
gallery-sort-last-read = Última lectura
gallery-sort-last-read-title = Ordenar por última lectura (más recientes primero)
gallery-group-none = Ninguno
gallery-group-none-title = Sin agrupación
gallery-group-auto = Automático
gallery-group-auto-title = Agrupación automática
gallery-group-type = Tipo
gallery-group-type-title = Agrupar por tipo de elemento
gallery-group-creator = Creador
gallery-group-creator-title = Agrupar por creador
gallery-group-tags = Etiquetas
gallery-group-tags-title = Agrupar por etiquetas
gallery-include-automatic-tags = Incluir etiquetas automáticas
gallery-include-automatic-tags-title = Incluir etiquetas que Zotero añade a partir de palabras clave y materias
gallery-group-subcollections = Subcolecciones
gallery-group-subcollections-title = Agrupar por subcolecciones
gallery-group-classes = Clases
gallery-group-classes-title = Agrupar por clases
gallery-layout-cover = Portada
gallery-layout-cover-title = Imagen de portada
gallery-layout-card = Tarjeta
gallery-layout-card-title = Reading cards
gallery-layout-annotations = Anotaciones
gallery-layout-annotations-title = Portadas con todas las anotaciones
gallery-annotations-empty = Sin anotaciones
gallery-annotations-none-heading = Sin anotaciones
gallery-preview-none-heading = Sin vista previa
gallery-annotations-show-empty = Mostrar elementos sin anotaciones
gallery-layout-magazine = Vista previa
gallery-layout-magazine-title = Cubiertas con extractos de vista previa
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
gallery-menu-packing = Disposición
gallery-packing-vertical = Vertical
gallery-packing-vertical-title = Portadas con resúmenes en una pila de lectura
gallery-packing-grid = Cuadrícula
gallery-packing-grid-title = Baldosas de revista del mismo tamaño
gallery-packing-packed = Empaquetado
gallery-packing-packed-title = Diseño de revista de tamaños mixtos

# Gallery notes (collection-scoped child notes)
gallery-note-add = Añadir nota personal
gallery-note-edit = Editar nota personal
gallery-note-remove = Quitar nota personal
gallery-note-label = Nota personal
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
magazine-shelf-watch = Ver
magazine-shelf-watch-title = Vídeos añadidos recientemente
magazine-shelf-listen = Escuchar
magazine-shelf-listen-title = Audio añadido recientemente
magazine-highlights = Resaltados
magazine-blurb-open = Abrir este extracto en el lector
gallery-options-aria = Opciones de la vista Galería
gallery-options-title = Opciones de vista
gallery-menu-view = Vista
gallery-menu-sort = Ordenar
gallery-menu-group = Agrupar por
gallery-menu-type-size = Tamaño del texto
gallery-type-small = Pequeño
gallery-type-small-title = Texto de vista previa más pequeño
gallery-type-large = Grande
gallery-type-large-title = Texto de vista previa más grande
gallery-in-this-collection = En esta colección
gallery-open-collection = Ir a { $name }
gallery-groups-nav-aria = Grupos
gallery-group-jump = Mostrar { $name }
gallery-prefs-summary = { $layout } / { $sort } / { $group }
gallery-page-of = Página { $page } de { $total }
gallery-save-globally = Guardar como predeterminado
gallery-save-globally-title = Guardar esta opción como predeterminada para todas las colecciones
gallery-save-globally-active-title = El ajuste de esta colección difiere del predeterminado. Pulse para guardarlo como predeterminado.
galleryTour-settings-title = Opciones de galería
galleryTour-settings-desc =
    Gallery is your reading-list view for this collection (separate from Syllabus classes). Open the menu in the corner to switch layout, sort, and grouping — we’ll walk through the layouts.
galleryTour-cover-title = Vista Portada
galleryTour-cover-desc =
    Portada muestra cada elemento como ilustración: libros, artículos y páginas web de un vistazo.
galleryTour-magazine-title = Vista previa
galleryTour-magazine-desc =
    La vista previa muestra cada cubierta junto a su extracto, como Anotaciones con textos en lugar de resaltados. Los elementos sin vista previa van en una fila de cubiertas.
galleryTour-card-title = Vista Tarjetas
galleryTour-card-desc =
    Cards show title, creators, and notes in a reading column. Here they’re grouped by item type so similar items sit together.
galleryTour-choose-title = Elegir el predeterminado
galleryTour-choose-desc =
    ¿Con qué disposición debe abrirse la Galería? Puede cambiarlo después en las preferencias de Zotero Syllabus o con Guardar como predeterminado.
galleryTour-skip = Omitir

# Reading schedule
schedule-edit-settings = Editar ajustes del calendario de lecturas
schedule-empty-title = No hay lecturas programadas
schedule-empty-desc = Añada fechas de lectura a las clases para verlas aquí.
schedule-this-week = Esta semana
schedule-next-week = La semana que viene
schedule-settings-title = Ajustes del calendario de lecturas
schedule-settings-library = Colección de la biblioteca
schedule-settings-checkbox = ¿Generar la colección «Calendario de lecturas»?
schedule-apply-to-pinned = Aplicar a Pinned
schedule-day-managed-banner = Gestionado automáticamente a partir de sus programas. Las ediciones aquí se sobrescriben.
schedule-day-empty = No hay lecturas programadas para este día.
schedule-window-empty = Aún no hay lecturas en la ventana del calendario. Añada fechas de lectura a las clases para verlas aquí.
schedule-no-dates = Sin fechas
schedule-class-named = { $nomenclature } { $number }: { $name }
schedule-of-collection = en { $name }
schedule-of-collection-in-library = en { $collection } ({ $library })
schedule-open-syllabus = Abrir el programa de { $title }
class-folder-managed-banner = Gestionado automáticamente a partir de este programa. Las ediciones en esta carpeta se sobrescriben.

# Pinned (Reading Schedule)
pinned-section-heading = Pinned
pinned-hide = Ocultar
pinned-show = Mostrar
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
column-reading-instructions = Instrucciones de lectura
column-status = Estado
column-reading-time = Tiempo de lectura
column-syllabus-info = Clase / asignación del programa
column-syllabus-priority = Prioridad del programa
column-personal-reading-order = Orden de lectura personal
column-class-hash = #{ $number }

# Progress / dialogs
dialog-save-export = Guardar exportación del programa
progress-import-success-title = Importación correcta
progress-import-success-text = Metadatos del programa importados y fusionados correctamente
progress-import-error-title = Error de importación
progress-import-bad-file = Suelte un archivo .syllabus
progress-print-preparing = Preparando el programa…
progress-print-failed = No se pudo guardar el programa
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
dialog-save-pdf = Guardar PDF del programa
file-filter-pdf = PDF
dialog-save-word = Guardar programa como Word
file-filter-word = Word
dialog-save-markdown = Guardar programa como Markdown
file-filter-markdown = Markdown
dialog-save-html = Guardar programa como HTML
file-filter-html = HTML
progress-saving-pdf = Guardando PDF…
dialog-save-file = Guardar archivo
progress-translator-install-error = Error al instalar los extractores de listas de lectura
progress-migrate-start =
    { $count ->
        [one] Migrando { $count } programa a notas de colección…
       *[other] Migrando { $count } programas a notas de colección…
    }
progress-migrate-item = Migrando { $current } de { $total }…
progress-migrate-done =
    { $count ->
        [one] Se ha migrado { $count } programa
       *[other] Se han migrado { $count } programas
    }
progress-migrate-empty-cleared =
    { $count ->
        [one] { $count } preferencia vacía borrada
       *[other] { $count } preferencias vacías borradas
    }
progress-migrate-not-found =
    { $count ->
        [one] { $count } colección no encontrada
       *[other] { $count } colecciones no encontradas
    }
progress-migrate-failed = { $count } fallido(s)
progress-migrate-remaining = { $count } restante(s) en las preferencias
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
explorer-configure = Configurar
explorer-configure-display = Mostrar en inicio
explorer-configure-reorder = Reordenar
explorer-configure-add-collection-hint = Haz clic derecho en cualquier colección para añadirla a Inicio.
explorer-library-count =
    { $count ->
        [one] { $count } documento
       *[other] { $count } documentos
    }
explorer-nav-aria = Secciones
explorer-customize = Personalizar
explorer-customize-done = Listo
explorer-menu-add-to-home = Añadir a Inicio
explorer-menu-remove-from-home = Quitar de Inicio
explorer-add-shelf = Añadir estante
explorer-add-collection = Colección…
explorer-add-saved-search = Búsqueda guardada…
explorer-shelf-upcoming-deadlines = Próximas fechas de lectura
explorer-shelf-upcoming-deadlines-desc = Para esta semana, o la próxima fecha límite en un mes.
explorer-shelf-pinned = Pinned
explorer-shelf-pinned-desc = Items and collections you’ve pinned for quick access.
explorer-go-to-reading-schedule = Ir al calendario de lecturas
explorer-go-to-my-annotations = Ir a Annotation Feed
explorer-shelf-watch-now = Ver ahora
explorer-shelf-watch-now-desc = Vídeos más recientes de esta biblioteca.
explorer-shelf-listen-now = Escuchar ahora
explorer-shelf-listen-now-desc = Audio más reciente de esta biblioteca.
explorer-shelf-recently-read = Leído recientemente
explorer-shelf-recently-read-desc = Elementos que abriste por última vez.
explorer-shelf-recently-added = Añadidos recientemente
explorer-shelf-recently-added-desc = Añadidos en los últimos { $days } días.
explorer-recent-in-feed = Reciente en el feed
explorer-recent-in-feed-desc = Novedades de tus canales.
explorer-recent-annotations = Anotaciones recientes
explorer-recent-annotations-desc = Resaltados que hiciste recientemente.
my-annotations-empty = No hay anotaciones
my-annotations-empty-color-filter = Ninguna anotación coincide con los colores seleccionados
my-annotations-empty-tag-filter = Ninguna anotación coincide con las etiquetas seleccionadas
my-annotations-empty-filters = Ninguna anotación coincide con los filtros seleccionados
my-annotations-search-placeholder = Buscar citas y comentarios
my-annotations-search-aria = Buscar anotaciones
my-annotations-search-clear = Borrar búsqueda
my-annotations-search-scope-aria = Search in
my-annotations-search-scope-both = Annotations and Full Text
my-annotations-search-scope-annotations = Annotations Only
my-annotations-search-scope-fulltext = Full Text Only
my-annotations-empty-search = Ninguna anotación coincide con esta búsqueda
my-annotations-desc = Your highlights and notes across sources, in chronological order.
my-annotations-order-newest-last = Newest last
my-annotations-order-newest-last-title = Oldest at the top, newest at the bottom
my-annotations-order-newest-first = Newest first
my-annotations-order-newest-first-title = Newest at the top, oldest at the bottom
annotations-quote-order-menu = Ordenar anotaciones
annotations-quote-order-location = Ubicación
annotations-quote-order-location-title = Ordenar citas por posición en el documento
annotations-quote-order-date-added = Añadido
annotations-quote-order-date-added-title = Ordenar citas por fecha de añadido (más antiguas primero)
annotations-activity-gap-later =
    { $unit ->
        [day] { $count ->
            [one] un día después
           *[other] { $count } días después
        }
        [week] { $count ->
            [one] una semana después
           *[other] { $count } semanas después
        }
        [month] { $count ->
            [one] un mes después
           *[other] { $count } meses después
        }
        [year] { $count ->
            [one] un año después
           *[other] { $count } años después
        }
       *[other] después
    }
annotations-activity-gap-earlier =
    { $unit ->
        [day] { $count ->
            [one] un día antes
           *[other] { $count } días antes
        }
        [week] { $count ->
            [one] una semana antes
           *[other] { $count } semanas antes
        }
        [month] { $count ->
            [one] un mes antes
           *[other] { $count } meses antes
        }
        [year] { $count ->
            [one] un año antes
           *[other] { $count } años antes
        }
       *[other] antes
    }
my-annotations-load-previous = Load previous
my-annotations-load-previous-loading = Loading…
my-annotations-end = Your first annotation
my-annotations-end-search = Start of results
my-annotations-open-in-reader = Open in reader
my-annotations-area-image = Imagen de anotación de área
my-annotations-open-feed = Abrir el feed de anotaciones
my-annotations-isolated-for = Anotaciones de { $title }
my-annotations-show-all-items = Mostrar anotaciones de todos los elementos
my-annotations-timeline-aria = Línea de tiempo de anotaciones
my-annotations-timeline-untitled = Anotación
my-annotations-timeline-gap = Hueco entre meses
my-annotations-timeline-year-gap = Hueco entre años
my-annotations-timeline-collapse = Contraer la línea de tiempo
my-annotations-timeline-expand = Expandir la línea de tiempo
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
my-annotations-menu-color = Filtrar por color
my-annotations-menu-color-clear = Quitar el filtro de color
my-annotations-menu-tag = Filtrar por etiqueta
my-annotations-menu-tag-clear = Quitar el filtro de etiqueta
my-annotations-menu-tag-add = Añadir etiqueta
my-annotations-menu-tag-remove = Quitar la etiqueta “{ $tag }”
my-annotations-color-swatch = { $color }
my-annotations-color-yellow = Amarillo
my-annotations-color-light-yellow = Amarillo claro
my-annotations-color-red = Rojo
my-annotations-color-green = Verde
my-annotations-color-blue = Azul
my-annotations-color-purple = Morado
my-annotations-color-magenta = Magenta
my-annotations-color-orange = Naranja
my-annotations-color-gray = Gris
my-annotations-menu-copy = Copy
my-annotations-menu-copy-desc = Applied when copying annotations from this feed.
my-annotations-copy-blockquote = Prefix with Markdown blockquotes (>)
my-annotations-copy-cite-key = Append Pandoc cite keys ({"[@…]"})
my-annotations-page = p. { $page }
my-annotations-stream-tags-aria = Etiquetas
my-annotations-batch-aria = Acciones por lotes de anotaciones
my-annotations-batch-selected =
    { $count ->
        [one] { $count } seleccionada
       *[other] { $count } seleccionadas
    }
my-annotations-batch-select = Seleccionar anotación
my-annotations-batch-tag = Etiquetar
my-annotations-batch-tag-placeholder = Nombre de etiqueta
my-annotations-batch-tag-apply = Aplicar
my-annotations-batch-untag = Quitar etiqueta
my-annotations-batch-untag-empty = No hay etiquetas en las anotaciones seleccionadas
my-annotations-batch-untag-tag = Quitar etiqueta “{ $tag }”
my-annotations-batch-recolour = Recolorear
my-annotations-batch-recolour-swatch = Recolorear a { $color }
my-annotations-batch-clear = Deseleccionar todo
my-annotations-related =
    { $count ->
        [one] { $count } Relacionado(s)
       *[other] { $count } Relacionado(s)
    }
my-annotations-layout-vertical = Vertical
my-annotations-layout-vertical-title = Portadas apiladas con citas una debajo de otra
my-annotations-layout-grid = Cuadrícula
my-annotations-layout-grid-title = Muro a todo el ancho de portadas y citas
explorer-empty = Nada que mostrar todavía
explorer-shelf-empty = Sin elementos
explorer-move-up = Subir estante
explorer-move-down = Bajar estante
explorer-remove-shelf = Quitar estante

# Collection tree
tree-tooltip-reading-schedule = Calendario de lecturas (gestionado automáticamente)
tree-tooltip-auto-managed = Gestionado automáticamente por Zotero Syllabus
tree-tooltip-syllabus = Programa

# User guide sample items (created at tour time; not used as match keys)
tour-sample-reading-1 = Lectura de ejemplo: Primeros pasos con las listas del curso
tour-sample-reading-2 = Lectura de ejemplo: Anotar sobre la marcha
tour-sample-reading-3 = Lectura de ejemplo: Planificar la semana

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
curriculum-export = Exportar
curriculum-export-pdf = PDF
curriculum-export-html = HTML
curriculum-dialog-save-html = Guardar mapa curricular como HTML
curriculum-publish-confirm-title = ¿Publicar el mapa curricular en línea?
curriculum-publish-confirm-text = Esto sube una instantánea del mapa, incluidas las imágenes de portada, a una URL pública. Los archivos adjuntos no se suben. Cualquiera con el enlace puede abrirlo.
curriculum-unpublish-title = ¿Despublicar el mapa curricular?
curriculum-unpublish-confirm = ¿Eliminar la copia en línea de este mapa curricular? El enlace público dejará de funcionar.
curriculum-unpublish-failed = No se pudo despublicar el mapa curricular
curriculum-publish-status-button = Enlace público
publish-status-live = El enlace público está activo
select-collection-window =
    .title = Add collections / items
select-collection-title = Add collections / items
select-collection-dialog =
    .buttonlabelaccept = Select
    .buttonlabelextra1 = Insertar otro currículo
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
curriculum-menu-add-to-curriculum = Añadir al plan de estudios

item-curriculum-pane-multi-selected = Select a single item to see its curriculum links.
item-curriculum-pane-empty = Not part of any curriculum yet.
item-curriculum-pane-part-of = Part of
item-curriculum-pane-open-curriculum = Open in Curriculum
item-curriculum-pane-via-curriculum = Via { $name }
item-curriculum-pane-preceding = Pre-reading
item-curriculum-pane-following = Read after
item-curriculum-pane-untitled-item = Untitled item
