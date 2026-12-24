startup-begin = Дополнение загружается
startup-finish = Дополнение готово
enable-syllabus-title = Превратить в силлабус?
enable-syllabus-message = Превратить «{ $name }» в силлабус? В этой коллекции будет сохранена заметка силлабуса.
enable-subcollections-title = Управлять подколлекциями занятий?
enable-subcollections-message =
    Включение этой опции позволяет дополнению управлять дочерними коллекциями в «{ $name }». Это может удалить или перезаписать уже существующие папки.

    Что произойдёт:

    • Для каждого занятия с назначенными текстами создаётся или принимается одна папка, которая переименовывается в соответствии с силлабусом (например, «Занятие 1: Название»).

    • Занятия без назначенных текстов не получают папку. Существующие папки таких занятий удаляются.

    • Дочерние коллекции, которые не являются этими папками занятий — и у которых нет собственной заметки силлабуса — будут удалены. Записи не удаляются из библиотеки; они остаются в родительской коллекции.

    • Записи в каждой папке занятия перезаписываются из заметки силлабуса. Лишние записи удаляются только из папки.

    • Удаление занятия из силлабуса удаляет соответствующую папку.

    • Если вы удалите папку занятия, в которой ещё есть назначенные тексты, дополнение создаст её заново.

    Позднее отключение прекращает управление папками; существующие папки остаются на месте.

    Продолжить?
enable-reading-schedule-collection-title = Создать коллекцию «График чтения»?
enable-reading-schedule-collection-message =
    Включение этой опции создаёт коллекцию верхнего уровня «График чтения» в «Моя библиотека» с папкой для каждой даты чтения (начиная с 10 дней назад).

    Что произойдёт:

    • Папки дат создаются, переименовываются и заполняются автоматически на основе ваших силлабусов.

    • Записи в этих папках перезаписываются из графика. Лишние записи удаляются только из папки — не из библиотеки.

    • Если вы удалите коллекцию или папку даты, дополнение создаст её заново, пока эта настройка включена.

    • Силлабусы из групповых библиотек не включаются (записи не могут пересекать библиотеки).

    Позднее отключение удаляет коллекцию «График чтения» и её папки дат. Записи силлабусов остаются на месте.

    Продолжить?
disable-reading-schedule-collection-title = Удалить коллекцию «График чтения»?
disable-reading-schedule-collection-message =
    Отключение этой опции удаляет управляемую коллекцию «График чтения» и её папки дат.

    Записи не удаляются из библиотеки; они остаются в исходных коллекциях силлабусов.

    Продолжить?
prefs-title = Zotero Syllabus
prefs-table-title = Название
prefs-table-detail = Подробности
tabpanel-lib-tab-label = Вкладка библиотеки
tabpanel-reader-tab-label = Вкладка просмотрщика
menu-toggle-bibliography = Показать/скрыть библиографию
managed-folder-banner-title = Автоматически управляемая папка
managed-folder-banner-class =
    Не добавляйте и не удаляйте записи здесь. Эта папка занятия синхронизируется с силлабусом; ручные правки будут перезаписаны.
managed-folder-banner-schedule =
    Не добавляйте и не удаляйте записи здесь. Эта папка графика чтения синхронизируется с вашими силлабусами; ручные правки будут перезаписаны.
managed-folder-banner-pinned =
    Don’t add or remove items here. This folder mirrors items you’ve pinned; pin or unpin elsewhere to change membership.
menuHelp-openUserGuide = Открыть руководство пользователя Zotero Syllabus
menuHelp-openDocumentation = Документация Zotero Syllabus
menuHelp-openDiscord = Discord
menuHelp-openIssues = GitHub Issues
menuHelp-openReddit = Reddit
menuHelp-openForum = Zotero Forum
userGuide-start-title = Добро пожаловать в Zotero Syllabus
userGuide-start-desc =
    Two ways to use a collection: Syllabus structures a course by class or week; Gallery is a reading list with covers and your own order — no classes required. Home, due dates, and an annotation feed sit alongside.
userGuide-start-close = Напомнить позже
userGuide-exit = Выйти из тура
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
userGuide-collection-title = Начните с коллекции
userGuide-collection-desc =
    Силлабусы привязаны к коллекциям. Мы откроем учебную коллекцию «Экскурсия по силлабусу» с несколькими образцами литературы.
userGuide-gallery-vs-syllabus-title = Gallery vs Syllabus
userGuide-gallery-vs-syllabus-desc =
    Same collection, two toolbar views. Gallery browses it as a reading list (covers and your own order). Syllabus organizes it by class or week for a course — after Turn into Syllabus. You can switch anytime; this tour continues with Syllabus.
userGuide-syllabusButton-title = Превратить в силлабус
userGuide-syllabusButton-desc =
    Нажмите «Превратить в силлабус» на панели инструментов записей, чтобы превратить эту коллекцию в план курса. Экскурсия переключит вид за вас.
userGuide-addClass-title = Добавьте занятие
userGuide-addClass-desc =
    Занятия (или недели / сессии — названия можно изменить позже) — это разделы силлабуса. Добавьте одно, чтобы начать.
userGuide-assign-title = Назначьте литературу
userGuide-assign-desc =
    Перетащите записи в занятие или щёлкните правой кнопкой → Назначить занятию. Неназначенные записи остаются в разделе «Дополнительная литература».
userGuide-itemPane-title = Редактируйте в панели записи
userGuide-itemPane-desc =
    Выберите чтение, чтобы задать номер занятия, приоритет, инструкции и статус выполнения в разделе «Задания по чтению».
userGuide-readingDate-title = Задайте срок занятия
userGuide-readingDate-desc =
    У каждого занятия может быть дата чтения. Мы зададим её для Занятия 1, когда вы нажмёте «Далее» — затем можно открыть «График чтения».
userGuide-readingSchedule-title = Откройте «График чтения»
userGuide-readingSchedule-desc =
    «График чтения» собирает занятия со сроками из всех ваших силлабусов. «Далее» откроет его, чтобы показать предстоящее.
userGuide-readingSchedule-light-title = Open Reading Schedule
userGuide-readingSchedule-light-desc =
    The Reading Schedule tab gathers class due dates across your syllabi. Next opens it from the tab bar.
userGuide-home-title = Home view
userGuide-home-desc =
    Open Home from the tab bar for shelves of pinned items, recently read, and upcoming deadlines in your library. Next opens it.
userGuide-subcollections-title = По желанию: папки занятий
userGuide-subcollections-desc =
    Нужны зеркальные папки для каждого занятия? Включите «Подколлекции занятий» в настройках. Оставьте выключенным, если дополнение не должно управлять дочерними папками.
userGuide-finish-title = Всё готово
userGuide-finish-desc =
    Эту экскурсию можно снова открыть в любой момент: Справка → Открыть руководство пользователя Zotero Syllabus. Успехов в учёбе!
userGuide-finish-community =
    Questions, bugs, or ideas? Join the conversation:
userGuide-link-discord = Discord
userGuide-link-issues = GitHub Issues
userGuide-link-forum = Zotero Forum
userGuide-link-reddit = Reddit
userGuide-finish-prefs-title = You’re set
userGuide-finish-prefs-desc =
    Turn views on or off anytime in Preferences → Zotero Syllabus → Views. You can reopen this tour from Help.
userGuide-empty-title = Организуйте эту коллекцию по занятиям
userGuide-empty-desc =
    Добавьте занятия для каждой недели или сессии, затем назначьте литературу. Можно также пройти краткую экскурсию.
userGuide-empty-tour = Пройти экскурсию

# Shared
app-name = Zotero Syllabus
this-collection = эта коллекция
untitled = Без названия
nav-back = Назад
nav-previous = Предыдущий
nav-next = Далее

# View tabs / toolbar
view-tab-checklist = Контрольный список
view-tab-checklist-tooltip = Показать как контрольный список
view-tab-syllabus = Силлабус
view-tab-syllabus-tooltip = Показать как силлабус
view-tab-create-syllabus = Превратить в силлабус
view-tab-create-syllabus-tooltip = Превратить эту коллекцию в силлабус
view-tab-table = Таблица
view-tab-table-tooltip = Показать как таблицу
view-tab-gallery = Галерея
view-tab-gallery-tooltip = Показать как галерею
view-tab-explorer = Home
toolbar-home-open = Open Home
view-tab-reading-schedule = График чтения
reading-schedule-desc = Class due dates across your syllabi, so you can see what’s next.
view-tab-my-annotations = Annotations
toolbar-my-annotations-open = Open Annotation Feed
toolbar-reading-schedule-review = Просмотреть график чтения
toolbar-reading-schedule-open = Открыть график чтения

# Context menus
menu-set-priority = Задать приоритет задания
menu-none = (Нет)
menu-assign-to-class = Назначить занятию
menu-no-collection = (Коллекция не выбрана)
menu-class-label = { $nomenclature } { $number }
menu-add-to-new-class = Добавить в { $nomenclature } { $number }
menu-search-classes = Найти занятие…
menu-set-reading-status = Задать статус чтения
status-done = Выполнено
status-not-done = Не выполнено

# Syllabus page
page-toc-title = Оглавление
placeholder-add-title = Добавить название…
page-density-cycle = Переключить на { $next }
page-density-row = Строка
page-density-standard = Стандартная
page-density-expanded = Расширенная
page-reader-enable = Включить флажки
page-reader-disable = Выключить флажки
page-export = Экспортировать файл силлабуса
page-import = Импортировать файл силлабуса
page-edit-settings = Изменить параметры силлабуса
page-lock = Заблокировать силлабус
page-unlock = Разблокировать силлабус
page-lock-search = Заблокировано во время поиска
page-view-options-aria = Syllabus view options
page-view-checkboxes = Показать флажки
page-view-notes = Показать заметки
page-print = Сохранить силубус как PDF, Word, Markdown или HTML
page-save-pdf = PDF
page-save-word = Word
page-save-markdown = Markdown
page-save-html = HTML
page-publish = Publish online…
print-notes-excluded = Заметки к занятиям остаются личными и не включаются.
placeholder-course-code = Код курса
placeholder-institution = Учебное заведение
placeholder-add-description = Добавить описание…
page-add-class = Добавить { $nomenclature } { $number }
page-drop-import-file = Перетащите файлы, чтобы добавить их в эту коллекцию
further-reading-heading = Дополнительная литература
sort-label = Сортировка
further-reading-sort-aria = Сортировать дополнительную литературу
further-reading-add-readings-aria = Add items to further reading
sort-by-title = Название
sort-by-creator = Автор
sort-by-date = Дата
further-reading-empty-desc = Записи в этом разделе не назначены ни одному занятию.
unnumbered-add-readings-aria = Add items to the unnumbered section
unnumbered-add-note-aria = Добавить заметку в ненумерованный раздел
unnumbered-dropzone-hint = Drag items here
further-reading-dropzone-hint = Drag items to { further-reading-heading }
toc-empty = Нет доступных занятий
placeholder-url = https://
links-delete = Удалить ссылку
links-edit = Изменить ссылку
links-add = Добавить ссылку
bibliography-heading = Библиография

# Class groups / cards
mark-done = Отметить как выполненное
mark-not-done = Отметить как невыполненное
class-due-date-label = Срок:
class-reset-sort = Сбросить порядок сортировки
class-move-up = Переместить { $nomenclature } вверх
class-move-down = Переместить { $nomenclature } вниз
class-delete = Удалить { $nomenclature }
class-insert-here = Добавить { $nomenclature } сюда
class-dropzone-hint = Перетащите записи в { $nomenclature } { $number }
class-add-readings = Add items
class-add-readings-aria = Add items to { $nomenclature } { $number }
class-add-note = Добавить заметку
class-add-section = Добавить раздел
class-add-section-aria = Добавить раздел в { $nomenclature } { $number }
class-section-title-placeholder = Название раздела
class-section-description-placeholder = Добавить описание раздела…
class-section-delete = Удалить раздел
class-section-delete-aria = Удалить раздел и перенести записи в занятие
class-section-move-up = Переместить раздел вверх
class-section-move-down = Переместить раздел вниз
class-section-dropzone-hint = Перетащите элементы сюда
class-note-priority = Заметка к занятию
class-note-open = Открыть заметку
due-date-clear = Очистить срок
due-date-add = Добавить срок
placeholder-select-date = Выберите дату
item-in-publication = в { $name }
attachment-url = URL
attachment-pdf = PDF
attachment-snapshot = Снимок
attachment-epub = EPUB
attachment-html = HTML
attachment-doc = DOC
attachment-txt = TXT
attachment-zip = ZIP
attachment-file = Файл
attachment-view = Просмотр
attachment-open = Открыть { $label }
assignment-duplicate = Создать дубликат задания
assignment-duplicate-label = Дублировать
assignment-edit-instructions = Изменить инструкции к чтению
assignment-edit-instructions-label = Инструкции
assignment-unassign-class = Убрать из занятия
assignment-unassign-syllabus = Убрать из силлабуса
assignment-unassign-label = Снять назначение
priority-set-to = Задать приоритет: { $name }
priority-clear = Снять приоритет
priority-none = Без приоритета
youtube-play = Воспроизвести { $title } на YouTube

# Item pane
item-pane-not-found = Запись не найдена
item-pane-none-selected = Записи не выбраны
item-pane-n-selected = Выбрано записей: { $count }
item-pane-current-view = текущий вид
item-pane-also-assigned = также назначено
item-pane-assignment-n = Задание №{ $number }
item-pane-assignment-for = для { $title }
item-pane-due = Срок { $date }
item-pane-reference-material = Справочные материалы
item-pane-class-named = { $nomenclature } { $number }: { $title }
item-pane-mark-done = Отметить выполненным
placeholder-class-number = напр., 1, 2, 3…
field-priority = Приоритет
field-instructions = Инструкции
placeholder-instructions = Добавьте инструкции к этому заданию…
assignment-delete = Удалить задание
item-pane-select-collection = Выберите коллекцию, чтобы увидеть задания силлабуса
item-pane-add-to-class = Добавить к занятию…
item-pane-create-assignment = Создать назначение
item-pane-show-in-syllabus = Show in syllabus
add-to-class-window-title = Добавить к занятию
add-to-class-search = Искать учебные планы и занятия
add-to-class-empty = Подходящих занятий нет
add-to-class-no-syllabi = Превратите коллекцию в учебный план, чтобы назначать чтения занятиям.
add-to-class-syllabus-in-library = { $syllabus } ({ $library })
add-to-class-choose-syllabus = Выберите учебный план
add-to-class-choose-class = Выберите занятие
add-to-class-search-link = Поиск…
add-to-class-back = Назад
add-to-class-cancel = Отмена

# Settings
settings-title = Параметры силлабуса
settings-window-title = Настройки: { $name }
settings-view = View
settings-view-desc = Density and checkboxes for this syllabus.
settings-density = Density
settings-file = Move or copy this syllabus
settings-file-desc = Use Zotero’s built-in RDF export and import — not a separate .syllabus file.
settings-file-zotero-rdf = To move a syllabus between libraries or machines: select the collection → File → Export Library… (or right-click → Export Collection…) as Zotero RDF, then File → Import… in the destination library. Syllabus structure travels with the collection note. Do not use a bespoke .syllabus file.
settings-back = Назад к виду силлабуса
settings-nomenclature = Наименования
settings-nomenclature-desc = Выберите термин для отдельных занятий (напр., «неделя», «занятие», «сессия», «раздел»).
settings-singular = Форма единственного числа
settings-nomenclature-placeholder = напр., неделя, занятие, сессия, раздел
settings-plural-label = Форма множественного числа:
settings-subcollections = Подколлекции занятий
settings-subcollections-desc = При включении каждое занятие с назначенными текстами получает папку в этой коллекции.
settings-subcollections-checkbox = Создавать подколлекции?
settings-bib-style = Стиль библиографии
settings-bib-style-desc = Выберите стиль CSL (Citation Style Language) для библиографических ссылок.
settings-citation-style = Стиль цитирования
settings-user-default = По умолчанию пользователя
settings-user-default-named = По умолчанию пользователя: { $name }
settings-priorities = Приоритеты
settings-priorities-desc = Настройте названия, цвета и порядок приоритетов для этой программы.
settings-priorities-global-title = Глобальные приоритеты по умолчанию
settings-priorities-global-desc = Новые программы копируют эти приоритеты. Существующие сохраняют свои списки.
settings-priorities-global-link = Изменить глобальные настройки…
settings-priorities-global-done = Готово
settings-priorities-global-reset = Сбросить к встроенным значениям
settings-priorities-set-global = Сделать глобальными по умолчанию
settings-priorities-set-global-confirm-title = Сделать глобальными по умолчанию?
settings-priorities-set-global-confirm-message =
    Это заменит ваши глобальные приоритеты по умолчанию приоритетами этой программы. Новые программы скопируют эти названия, цвета и порядок. Существующие не изменятся.
settings-priorities-set-global-done = Сохранено как глобальные настройки для новых программ
settings-priorities-reset-global = Сбросить к глобальным
settings-priorities-reset-global-confirm-title = Сбросить к глобальным?
settings-priorities-reset-global-confirm-message =
    Это заменит приоритеты этой программы вашими глобальными настройками. Чтения с приоритетами вне глобального списка нужно будет переместить или очистить.
settings-priorities-reset-global-done = Приоритеты сброшены к глобальным настройкам
settings-add-priority = Добавить новый приоритет
settings-add-priority-button = Добавить приоритет
settings-new-priority-name = Новый приоритет
settings-priority-move-up = Переместить вверх
settings-priority-move-down = Переместить вниз
settings-priority-color = Цвет приоритета
settings-priority-name-placeholder = Название приоритета
settings-priority-delete = Удалить приоритет
settings-priority-delete-title = Удалить приоритет?
settings-priority-delete-message =
    { $count ->
        [one] { $count } чтение использует «{ $name }». Выберите, что сделать с ним, прежде чем удалить этот приоритет.
       *[other] { $count } чтений используют «{ $name }». Выберите, что сделать с ними, прежде чем удалить этот приоритет.
    }
settings-priority-delete-migrate-label = Переместить чтения в
settings-priority-delete-migrate = Переместить и удалить
settings-priority-delete-clear = Сбросить приоритет
settings-priority-delete-cancel = Отмена
settings-priority-name-label = Название
settings-priority-preview = Предпросмотр:
priority-default-course-info = Сведения о курсе
priority-default-essential = Обязательное
priority-default-recommended = Рекомендуемое
priority-default-optional = Факультативное

# Gallery
gallery-pinned-header =
    Items you’ve pinned for quick access. Pin or unpin from an item’s context menu or the Reading Schedule. Collections you pin stay on Home and Reading Schedule, not in this folder.
gallery-add-readings-aria = Add items to this collection
gallery-add-items = Add items
gallery-empty-filtered = Нет подходящих записей.
gallery-empty = В этой коллекции нет записей.
gallery-empty-title = Start a reading list
gallery-empty-desc =
    Add papers, books, or articles to this collection. Choose Reading order in the sort menu to arrange them, and optionally add a short description under the title.
gallery-untagged = Без меток
gallery-untagged-desc = У записей в этом разделе нет меток.
gallery-uncredited = Без автора
gallery-uncredited-desc = У записей в этом разделе нет автора.
gallery-empty-subcollections = В этой коллекции нет подколлекций и записей.
gallery-unnumbered = Без номера
gallery-unnumbered-desc = Назначено без номера занятия.
gallery-sort-auto = Авто
gallery-sort-auto-title = Automatic order (reading order when set, otherwise collection order)
gallery-sort-auto-title-syllabus = Automatic order (reading order, then class, then collection)
gallery-sort-az = А–Я
gallery-sort-az-title = Сортировать А–Я
gallery-sort-date = Опубликовано
gallery-sort-date-title = Сортировать по дате публикации (сначала новые)
gallery-sort-date-added = Добавлено
gallery-sort-date-added-title = Сортировать по дате добавления (сначала новые)
gallery-sort-personal-order = Порядок чтения
gallery-sort-personal-order-title = Личный порядок чтения (перетащите для изменения)
gallery-personal-order-unordered = Без порядка
gallery-personal-order-unordered-empty = Drag items here to remove them from your reading order
gallery-personal-order-landing-label = Reading order
gallery-personal-order-landing-empty = Drag items here to set your reading order
personal-reading-order-menu-add = Добавить в порядок чтения коллекции
personal-reading-order-menu-remove = Удалить из порядка чтения коллекции
gallery-sort-last-read = Last Read
gallery-sort-last-read-title = Sort by last read (most recent first)
gallery-group-none = Нет
gallery-group-none-title = Без группировки
gallery-group-auto = Автоматически
gallery-group-auto-title = Автоматическая группировка
gallery-group-type = Тип
gallery-group-type-title = Группировать по типу записи
gallery-group-creator = Автор
gallery-group-creator-title = Группировать по автору
gallery-group-tags = Метки
gallery-group-tags-title = Группировать по меткам
gallery-include-automatic-tags = Включать автоматические метки
gallery-include-automatic-tags-title = Включать метки, которые Zotero добавляет из ключевых слов и тематик
gallery-group-subcollections = Подколлекции
gallery-group-subcollections-title = Группировать по подколлекциям
gallery-group-classes = Занятия
gallery-group-classes-title = Группировать по занятиям
gallery-layout-cover = Обложка
gallery-layout-cover-title = Изображение обложки
gallery-layout-card = Карточка
gallery-layout-card-title = Reading cards
gallery-layout-annotations = Аннотации
gallery-layout-annotations-title = Обложки со всеми аннотациями
gallery-annotations-empty = Нет аннотаций
gallery-annotations-none-heading = Нет аннотаций
gallery-preview-none-heading = Нет предпросмотра
gallery-annotations-show-empty = Показывать элементы без аннотаций
gallery-layout-magazine = Предпросмотр
gallery-layout-magazine-title = Обложки с фрагментами предпросмотра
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
gallery-note-add = Добавить личную заметку
gallery-note-edit = Редактировать личную заметку
gallery-note-remove = Удалить личную заметку
gallery-note-label = Личная заметка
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
magazine-shelf-watch = Смотреть
magazine-shelf-watch-title = Недавно добавленные видео
magazine-shelf-listen = Слушать
magazine-shelf-listen-title = Недавно добавленное аудио
magazine-highlights = Выделения
magazine-blurb-open = Открыть этот отрывок в читалке
gallery-options-aria = Параметры вида галереи
gallery-options-title = Параметры вида
gallery-menu-view = Вид
gallery-menu-sort = Сортировка
gallery-menu-group = Группировать по
gallery-menu-type-size = Размер текста
gallery-type-small = Мелкий
gallery-type-small-title = Мелкий текст предпросмотра
gallery-type-large = Крупный
gallery-type-large-title = Крупный текст предпросмотра
gallery-in-this-collection = В этой коллекции
gallery-open-collection = Перейти к { $name }
gallery-groups-nav-aria = Группы
gallery-group-jump = Показать { $name }
gallery-prefs-summary = { $layout } / { $sort } / { $group }
gallery-page-of = Страница { $page } из { $total }
gallery-save-globally = Сохранить как значение по умолчанию
gallery-save-globally-title = Сохранить этот параметр как значение по умолчанию для всех коллекций
gallery-save-globally-active-title = Настройка этой коллекции отличается от значения по умолчанию. Нажмите, чтобы сохранить её по умолчанию.
galleryTour-settings-title = Параметры галереи
galleryTour-settings-desc =
    Gallery is your reading-list view for this collection (separate from Syllabus classes). Open the menu in the corner to switch layout, sort, and grouping — we’ll walk through the layouts.
galleryTour-cover-title = Вид обложки
galleryTour-cover-desc =
    Обложка показывает каждый элемент как изображение — книги, статьи и веб-страницы сразу видны.
galleryTour-magazine-title = Режим предпросмотра
galleryTour-magazine-desc =
    Предпросмотр показывает обложку рядом с отрывком — как аннотации, но с текстом вместо выделений. Элементы без предпросмотра идут в ряду обложек.
galleryTour-card-title = Вид карточек
galleryTour-card-desc =
    Cards show title, creators, and notes in a reading column. Here they’re grouped by item type so similar items sit together.
galleryTour-choose-title = Выберите значение по умолчанию
galleryTour-choose-desc =
    С каким макетом должна открываться Галерея? Позже это можно изменить в настройках Zotero Syllabus или через «Сохранить как значение по умолчанию».
galleryTour-skip = Пропустить

# Reading schedule
schedule-edit-settings = Изменить параметры графика чтения
schedule-empty-title = Нет запланированных чтений
schedule-empty-desc = Добавьте даты чтения к занятиям, чтобы увидеть их здесь.
schedule-this-week = На этой неделе
schedule-next-week = На следующей неделе
schedule-settings-title = Параметры графика чтения
schedule-settings-library = Коллекция в библиотеке
schedule-settings-checkbox = Создавать коллекцию «График чтения»?
schedule-apply-to-pinned = Применить к Pinned
schedule-day-managed-banner = Управляется автоматически на основе ваших силлабусов. Правки здесь будут перезаписаны.
schedule-day-empty = На этот день чтений не запланировано.
schedule-window-empty = В окне графика пока нет чтений. Добавьте даты чтения к занятиям, чтобы увидеть их здесь.
schedule-no-dates = Нет дат
schedule-class-named = { $nomenclature } { $number }: { $name }
schedule-of-collection = в { $name }
schedule-of-collection-in-library = в { $collection } ({ $library })
schedule-open-syllabus = Открыть силлабус: { $title }
class-folder-managed-banner = Управляется автоматически на основе этого силлабуса. Правки в этой папке будут перезаписаны.

# Pinned (Reading Schedule)
pinned-section-heading = Pinned
pinned-hide = Скрыть
pinned-show = Показать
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
column-reading-instructions = Инструкции по чтению
column-status = Статус
column-reading-time = Время чтения
column-syllabus-info = Занятие / задание силлабуса
column-syllabus-priority = Приоритет силлабуса
column-personal-reading-order = Личный порядок чтения
column-class-hash = №{ $number }

# Progress / dialogs
dialog-save-export = Сохранить экспорт силлабуса
progress-import-success-title = Импорт выполнен
progress-import-success-text = Метаданные силлабуса успешно импортированы и объединены
progress-import-error-title = Ошибка импорта
progress-import-bad-file = Перетащите файл .syllabus
progress-print-preparing = Подготовка силубуса…
progress-print-failed = Не удалось сохранить силубус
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
dialog-save-pdf = Сохранить PDF силлабуса
file-filter-pdf = PDF
dialog-save-word = Сохранить силубус как Word
file-filter-word = Word
dialog-save-markdown = Сохранить силубус как Markdown
file-filter-markdown = Markdown
dialog-save-html = Сохранить силубус как HTML
file-filter-html = HTML
progress-saving-pdf = Сохранение PDF…
dialog-save-file = Сохранить файл
progress-translator-install-error = Ошибка установки сборщиков списков литературы
progress-migrate-start =
    { $count ->
        [one] Перенос { $count } силлабуса в заметки коллекций…
        [few] Перенос { $count } силлабусов в заметки коллекций…
       *[many] Перенос { $count } силлабусов в заметки коллекций…
    }
progress-migrate-item = Перенос { $current } из { $total }…
progress-migrate-done =
    { $count ->
        [one] Перенесён { $count } силлабус
        [few] Перенесено { $count } силлабуса
       *[many] Перенесено { $count } силлабусов
    }
progress-migrate-empty-cleared =
    { $count ->
        [one] Очищена { $count } пустая настройка
        [few] Очищены { $count } пустые настройки
       *[many] Очищено { $count } пустых настроек
    }
progress-migrate-not-found =
    { $count ->
        [one] { $count } коллекция не найдена
        [few] { $count } коллекции не найдены
       *[many] { $count } коллекций не найдено
    }
progress-migrate-failed = Ошибок: { $count }
progress-migrate-remaining = Осталось в настройках: { $count }
reading-time-minutes = { $minutes } мин
reading-time-hours =
    { $hours ->
        [one] { $hours } ч
        [few] { $hours } ч
       *[many] { $hours } ч
    }
reading-time-hours-and-minutes =
    { $hours ->
        [one] { $hours } ч { $minutes } мин
        [few] { $hours } ч { $minutes } мин
       *[many] { $hours } ч { $minutes } мин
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
my-annotations-empty-color-filter = Нет аннотаций выбранных цветов
my-annotations-empty-tag-filter = Нет аннотаций с выбранными метками
my-annotations-empty-filters = Нет аннотаций, соответствующих выбранным фильтрам
my-annotations-search-placeholder = Поиск по цитатам и комментариям
my-annotations-search-aria = Поиск аннотаций
my-annotations-search-clear = Очистить поиск
my-annotations-search-scope-aria = Search in
my-annotations-search-scope-both = Annotations and Full Text
my-annotations-search-scope-annotations = Annotations Only
my-annotations-search-scope-fulltext = Full Text Only
my-annotations-empty-search = Нет аннотаций по этому запросу
my-annotations-desc = Your highlights and notes across sources, in chronological order.
my-annotations-order-newest-last = Newest last
my-annotations-order-newest-last-title = Oldest at the top, newest at the bottom
my-annotations-order-newest-first = Newest first
my-annotations-order-newest-first-title = Newest at the top, oldest at the bottom
annotations-quote-order-menu = Сортировать аннотации
annotations-quote-order-location = Место
annotations-quote-order-location-title = Упорядочивать цитаты по позиции в документе
annotations-quote-order-date-added = Добавлено
annotations-quote-order-date-added-title = Упорядочивать цитаты по дате добавления (сначала старые)
annotations-activity-gap-later =
    { $unit ->
        [day] { $count ->
            [one] день спустя
            [few] { $count } дня спустя
           *[many] { $count } дней спустя
        }
        [week] { $count ->
            [one] неделю спустя
            [few] { $count } недели спустя
           *[many] { $count } недель спустя
        }
        [month] { $count ->
            [one] месяц спустя
            [few] { $count } месяца спустя
           *[many] { $count } месяцев спустя
        }
        [year] { $count ->
            [one] год спустя
            [few] { $count } года спустя
           *[many] { $count } лет спустя
        }
       *[other] спустя
    }
annotations-activity-gap-earlier =
    { $unit ->
        [day] { $count ->
            [one] днём ранее
            [few] { $count } дня ранее
           *[many] { $count } дней ранее
        }
        [week] { $count ->
            [one] неделей ранее
            [few] { $count } недели ранее
           *[many] { $count } недель ранее
        }
        [month] { $count ->
            [one] месяцем ранее
            [few] { $count } месяца ранее
           *[many] { $count } месяцев ранее
        }
        [year] { $count ->
            [one] годом ранее
            [few] { $count } года ранее
           *[many] { $count } лет ранее
        }
       *[other] ранее
    }
my-annotations-load-previous = Load previous
my-annotations-load-previous-loading = Loading…
my-annotations-end = Your first annotation
my-annotations-end-search = Start of results
my-annotations-open-in-reader = Open in reader
my-annotations-area-image = Изображение выделения области
my-annotations-open-feed = Открыть ленту аннотаций
my-annotations-isolated-for = Аннотации к «{ $title }»
my-annotations-show-all-items = Показать аннотации всех записей
my-annotations-timeline-aria = Лента аннотаций по времени
my-annotations-timeline-untitled = Аннотация
my-annotations-timeline-gap = Пропуск между месяцами
my-annotations-timeline-year-gap = Пропуск между годами
my-annotations-timeline-collapse = Свернуть шкалу времени
my-annotations-timeline-expand = Развернуть шкалу времени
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
my-annotations-menu-color = Фильтр по цвету
my-annotations-menu-color-clear = Сбросить фильтр по цвету
my-annotations-menu-tag = Фильтр по метке
my-annotations-menu-tag-clear = Сбросить фильтр по метке
my-annotations-menu-tag-add = Добавить метку
my-annotations-menu-tag-remove = Удалить метку «{ $tag }»
my-annotations-color-swatch = { $color }
my-annotations-color-yellow = Жёлтый
my-annotations-color-light-yellow = Светло-жёлтый
my-annotations-color-red = Красный
my-annotations-color-green = Зелёный
my-annotations-color-blue = Синий
my-annotations-color-purple = Фиолетовый
my-annotations-color-magenta = Пурпурный
my-annotations-color-orange = Оранжевый
my-annotations-color-gray = Серый
my-annotations-menu-copy = Copy
my-annotations-menu-copy-desc = Applied when copying annotations from this feed.
my-annotations-copy-blockquote = Prefix with Markdown blockquotes (>)
my-annotations-copy-cite-key = Append Pandoc cite keys ({"[@…]"})
my-annotations-page = p. { $page }
my-annotations-stream-tags-aria = Метки
my-annotations-batch-aria = Пакетные действия с аннотациями
my-annotations-batch-selected =
    { $count ->
        [one] { $count } выбрана
        [few] { $count } выбраны
       *[many] { $count } выбрано
    }
my-annotations-batch-select = Выбрать аннотацию
my-annotations-batch-tag = Пометить
my-annotations-batch-tag-placeholder = Имя метки
my-annotations-batch-tag-apply = Применить
my-annotations-batch-untag = Снять метку
my-annotations-batch-untag-empty = У выбранных аннотаций нет меток
my-annotations-batch-untag-tag = Удалить метку «{ $tag }»
my-annotations-batch-recolour = Перекрасить
my-annotations-batch-recolour-swatch = Перекрасить в { $color }
my-annotations-batch-clear = Снять весь выбор
my-annotations-related =
    { $count ->
        [one] Связанные: { $count }
       *[other] Связанные: { $count }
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
tree-tooltip-reading-schedule = График чтения (автоматическое управление)
tree-tooltip-auto-managed = Автоматически управляется Zotero Syllabus
tree-tooltip-syllabus = Силлабус

# User guide sample items (created at tour time; not used as match keys)
tour-sample-reading-1 = Образец чтения: Начало работы со списками курса
tour-sample-reading-2 = Образец чтения: Аннотирование по ходу чтения
tour-sample-reading-3 = Образец чтения: Планирование предстоящей недели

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
curriculum-export = Экспорт
curriculum-export-pdf = PDF
curriculum-export-html = HTML
curriculum-dialog-save-html = Сохранить карту программы как HTML
curriculum-publish-confirm-title = Опубликовать карту учебной программы онлайн?
curriculum-publish-confirm-text = Снимок карты, включая обложки, будет загружен по общедоступному URL. Прикреплённые файлы не загружаются. Любой, у кого есть ссылка, сможет её открыть.
curriculum-unpublish-title = Отменить публикацию карты учебной программы?
curriculum-unpublish-confirm = Удалить онлайн-копию этой карты учебной программы? Общедоступная ссылка перестанет работать.
curriculum-unpublish-failed = Не удалось отменить публикацию карты учебной программы
curriculum-publish-status-button = Публичная ссылка
publish-status-live = Публичная ссылка активна
select-collection-window =
    .title = Add collections / items
select-collection-title = Add collections / items
select-collection-dialog =
    .buttonlabelaccept = Select
    .buttonlabelextra1 = Встроить другой учебный план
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
curriculum-menu-add-to-curriculum = Добавить в учебный план

item-curriculum-pane-multi-selected = Select a single item to see its curriculum links.
item-curriculum-pane-empty = Not part of any curriculum yet.
item-curriculum-pane-part-of = Part of
item-curriculum-pane-open-curriculum = Open in Curriculum
item-curriculum-pane-via-curriculum = Via { $name }
item-curriculum-pane-preceding = Pre-reading
item-curriculum-pane-following = Read after
item-curriculum-pane-untitled-item = Untitled item
