startup-begin = Додаток завантажується
startup-finish = Додаток готовий
enable-syllabus-title = Перетворити на силабус?
enable-syllabus-message = Перетворити «{ $name }» на силабус? У цій колекції буде збережено нотатку силабуса.
enable-subcollections-title = Керувати підколекціями занять?
enable-subcollections-message =
    Увімкнення цієї опції дозволяє додатку керувати дочірніми колекціями в «{ $name }». Це може вилучити або перезаписати вже наявні теки.

    Що станеться:

    • Для кожного заняття з призначеними текстами створюється або переймається одна тека, яку перейменовують відповідно до силабуса (наприклад, «Заняття 1: Назва»).

    • Заняття без призначених текстів не отримують теку. Наявні теки таких занять вилучаються.

    • Дочірні колекції, які не є цими теками занять — і які не мають власної нотатки силабуса — буде вилучено. Записи не вилучаються з бібліотеки; вони залишаються в батьківській колекції.

    • Записи в кожній теці заняття перезаписуються з нотатки силабуса. Зайві записи вилучаються лише з теки.

    • Вилучення заняття із силабуса вилучає відповідну теку.

    • Якщо ви вилучите теку заняття, в якій ще є призначені тексти, додаток створить її знову.

    Пізніше вимкнення припиняє керування теками; наявні теки залишаються на місці.

    Продовжити?
enable-reading-schedule-collection-title = Створити колекцію «Графік читання»?
enable-reading-schedule-collection-message =
    Увімкнення цієї опції створює колекцію верхнього рівня «Графік читання» в «Моя бібліотека» з текою для кожної дати читання (починаючи з 10 днів тому).

    Що станеться:

    • Теки дат створюються, перейменовуються й заповнюються автоматично на основі ваших силабусів.

    • Записи в цих теках перезаписуються з графіка. Зайві записи вилучаються лише з теки — не з бібліотеки.

    • Якщо ви вилучите колекцію або теку дати, додаток створить її знову, поки цей параметр увімкнено.

    • Силабуси з групових бібліотек не включаються (записи не можуть переходити між бібліотеками).

    Пізніше вимкнення вилучає колекцію «Графік читання» та її теки дат. Записи силабусів залишаються на місці.

    Продовжити?
disable-reading-schedule-collection-title = Вилучити колекцію «Графік читання»?
disable-reading-schedule-collection-message =
    Вимкнення цієї опції вилучає керовану колекцію «Графік читання» та її теки дат.

    Записи не вилучаються з бібліотеки; вони залишаються в початкових колекціях силабусів.

    Продовжити?
prefs-title = Zotero Syllabus
prefs-table-title = Назва
prefs-table-detail = Подробиці
tabpanel-lib-tab-label = Вкладка бібліотеки
tabpanel-reader-tab-label = Вкладка переглядача
menu-toggle-bibliography = Показати/сховати бібліографію
managed-folder-banner-title = Автоматично керована тека
managed-folder-banner-class =
    Не додавайте й не вилучайте записи тут. Ця тека заняття синхронізується із силабусом; ручні зміни буде перезаписано.
managed-folder-banner-schedule =
    Не додавайте й не вилучайте записи тут. Ця тека графіка читання синхронізується з вашими силабусами; ручні зміни буде перезаписано.
managed-folder-banner-pinned =
    Don’t add or remove items here. This folder mirrors items you’ve pinned; pin or unpin elsewhere to change membership.
menuHelp-openUserGuide = Відкрити посібник користувача Zotero Syllabus
menuHelp-openDocumentation = Документація Zotero Syllabus
menuHelp-openDiscord = Discord
menuHelp-openIssues = GitHub Issues
menuHelp-openReddit = Reddit
menuHelp-openForum = Zotero Forum
userGuide-start-title = Ласкаво просимо до Zotero Syllabus
userGuide-start-desc =
    Two ways to use a collection: Syllabus structures a course by class or week; Gallery is a reading list with covers and your own order — no classes required. Home, due dates, and an annotation feed sit alongside.
userGuide-start-close = Нагадати пізніше
userGuide-exit = Вийти з туру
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
userGuide-collection-title = Почніть із колекції
userGuide-collection-desc =
    Силабуси прив’язані до колекцій. Ми відкриємо навчальну колекцію «Екскурсія силабусом» із кількома зразками літератури.
userGuide-gallery-vs-syllabus-title = Gallery vs Syllabus
userGuide-gallery-vs-syllabus-desc =
    Same collection, two toolbar views. Gallery browses it as a reading list (covers and your own order). Syllabus organizes it by class or week for a course — after Turn into Syllabus. You can switch anytime; this tour continues with Syllabus.
userGuide-syllabusButton-title = Перетворити на силабус
userGuide-syllabusButton-desc =
    Натисніть «Перетворити на силабус» на панелі інструментів записів, щоб перетворити цю колекцію на план курсу. Екскурсія перемкне вигляд за вас.
userGuide-addClass-title = Додайте заняття
userGuide-addClass-desc =
    Заняття (або тижні / сесії — назви можна змінити пізніше) — це розділи силабуса. Додайте одне, щоб почати.
userGuide-assign-title = Призначте літературу
userGuide-assign-desc =
    Перетягніть записи до заняття або клацніть правою кнопкою → Призначити до заняття. Непризначені записи залишаються в розділі «Додаткова література».
userGuide-itemPane-title = Редагуйте в панелі запису
userGuide-itemPane-desc =
    Виберіть читання, щоб задати номер заняття, пріоритет, інструкції та стан виконання в розділі «Завдання з читання».
userGuide-readingDate-title = Задайте термін заняття
userGuide-readingDate-desc =
    Кожне заняття може мати дату читання. Ми задамо її для Заняття 1, коли ви натиснете «Далі» — тоді можна відкрити «Графік читання».
userGuide-readingSchedule-title = Відкрийте «Графік читання»
userGuide-readingSchedule-desc =
    «Графік читання» збирає заняття з термінами з усіх ваших силабусів. «Далі» відкриє його, щоб показати заплановане.
userGuide-readingSchedule-light-title = Open Reading Schedule
userGuide-readingSchedule-light-desc =
    The Reading Schedule tab gathers class due dates across your syllabi. Next opens it from the tab bar.
userGuide-home-title = Home view
userGuide-home-desc =
    Open Home from the tab bar for shelves of pinned items, recently read, and upcoming deadlines in your library. Next opens it.
userGuide-subcollections-title = За бажанням: теки занять
userGuide-subcollections-desc =
    Потрібні дзеркальні теки для кожного заняття? Увімкніть «Підколекції занять» у параметрах. Залиште вимкненим, якщо додаток не має керувати дочірніми теками.
userGuide-finish-title = Усе готово
userGuide-finish-desc =
    Цю екскурсію можна знову відкрити будь-коли: Довідка → Відкрити посібник користувача Zotero Syllabus. Успіхів у навчанні!
userGuide-finish-community =
    Questions, bugs, or ideas? Join the conversation:
userGuide-link-discord = Discord
userGuide-link-issues = GitHub Issues
userGuide-link-forum = Zotero Forum
userGuide-link-reddit = Reddit
userGuide-finish-prefs-title = You’re set
userGuide-finish-prefs-desc =
    Turn views on or off anytime in Preferences → Zotero Syllabus → Views. You can reopen this tour from Help.
userGuide-empty-title = Організуйте цю колекцію за заняттями
userGuide-empty-desc =
    Додайте заняття для кожного тижня або сесії, потім призначте літературу. Можна також пройти коротку екскурсію.
userGuide-empty-tour = Пройти екскурсію

# Shared
app-name = Zotero Syllabus
this-collection = ця колекція
untitled = Без назви
nav-back = Назад
nav-previous = Попередній
nav-next = Далі

# View tabs / toolbar
view-tab-checklist = Контрольний список
view-tab-checklist-tooltip = Показати як контрольний список
view-tab-syllabus = Силабус
view-tab-syllabus-tooltip = Показати як силабус
view-tab-create-syllabus = Перетворити на силабус
view-tab-create-syllabus-tooltip = Перетворити цю колекцію на силабус
view-tab-table = Таблиця
view-tab-table-tooltip = Показати як таблицю
view-tab-gallery = Галерея
view-tab-gallery-tooltip = Показати як галерею
view-tab-explorer = Home
toolbar-home-open = Open Home
view-tab-reading-schedule = Графік читання
reading-schedule-desc = Class due dates across your syllabi, so you can see what’s next.
view-tab-my-annotations = Annotations
toolbar-my-annotations-open = Open Annotation Feed
toolbar-reading-schedule-review = Переглянути графік читання
toolbar-reading-schedule-open = Відкрити графік читання

# Context menus
menu-set-priority = Задати пріоритет завдання
menu-none = (Немає)
menu-assign-to-class = Призначити до заняття
menu-no-collection = (Колекцію не вибрано)
menu-class-label = { $nomenclature } { $number }
menu-add-to-new-class = Додати до { $nomenclature } { $number }
menu-search-classes = Шукати заняття…
menu-set-reading-status = Задати стан читання
status-done = Виконано
status-not-done = Не виконано

# Syllabus page
page-toc-title = Зміст
placeholder-add-title = Додати назву…
page-density-cycle = Перемкнути на { $next }
page-density-row = Рядок
page-density-standard = Стандартна
page-density-expanded = Розширена
page-reader-enable = Увімкнути прапорці
page-reader-disable = Вимкнути прапорці
page-export = Експортувати файл силабуса
page-import = Імпортувати файл силабуса
page-edit-settings = Змінити параметри силабуса
page-lock = Заблокувати силабус
page-unlock = Розблокувати силабус
page-lock-search = Заблоковано під час пошуку
page-view-options-aria = Syllabus view options
page-view-checkboxes = Показати прапорці
page-view-notes = Показати нотатки
page-print = Зберегти силабус як PDF, Word, Markdown або HTML
page-save-pdf = PDF
page-save-word = Word
page-save-markdown = Markdown
page-save-html = HTML
page-publish = Publish online…
print-notes-excluded = Нотатки до занять залишаються приватними і не включаються.
placeholder-course-code = Код курсу
placeholder-institution = Заклад освіти
placeholder-add-description = Додати опис…
page-add-class = Додати { $nomenclature } { $number }
page-drop-import-file = Перетягніть файли, щоб додати їх до цієї колекції
further-reading-heading = Додаткова література
sort-label = Сортування
further-reading-sort-aria = Сортувати додаткову літературу
further-reading-add-readings-aria = Add items to further reading
sort-by-title = Назва
sort-by-creator = Автор
sort-by-date = Дата
further-reading-empty-desc = Записи в цьому розділі не призначені жодному заняттю.
unnumbered-add-readings-aria = Add items to the unnumbered section
unnumbered-add-note-aria = Додати нотатку до ненумерованого розділу
unnumbered-dropzone-hint = Drag items here
further-reading-dropzone-hint = Drag items to { further-reading-heading }
toc-empty = Немає доступних занять
placeholder-url = https://
links-delete = Вилучити посилання
links-edit = Змінити посилання
links-add = Додати посилання
bibliography-heading = Бібліографія

# Class groups / cards
mark-done = Позначити як виконане
mark-not-done = Позначити як невиконане
class-due-date-label = Термін:
class-reset-sort = Скинути порядок сортування
class-move-up = Перемістити { $nomenclature } вгору
class-move-down = Перемістити { $nomenclature } вниз
class-delete = Вилучити { $nomenclature }
class-insert-here = Додати { $nomenclature } сюди
class-dropzone-hint = Перетягніть записи до { $nomenclature } { $number }
class-add-readings = Add items
class-add-readings-aria = Add items to { $nomenclature } { $number }
class-add-note = Додати нотатку
class-add-section = Додати розділ
class-add-section-aria = Додати розділ до { $nomenclature } { $number }
class-section-title-placeholder = Назва розділу
class-section-description-placeholder = Додати опис розділу…
class-section-delete = Видалити розділ
class-section-delete-aria = Видалити розділ і перенести записи до заняття
class-section-move-up = Перемістити розділ вгору
class-section-move-down = Перемістити розділ вниз
class-section-dropzone-hint = Перетягніть елементи сюди
class-note-priority = Нотатка до заняття
class-note-open = Відкрити нотатку
due-date-clear = Очистити термін
due-date-add = Додати термін
placeholder-select-date = Виберіть дату
item-in-publication = у { $name }
attachment-url = URL
attachment-pdf = PDF
attachment-snapshot = Знімок
attachment-epub = EPUB
attachment-html = HTML
attachment-doc = DOC
attachment-txt = TXT
attachment-zip = ZIP
attachment-file = Файл
attachment-view = Перегляд
attachment-open = Відкрити { $label }
assignment-duplicate = Створити дублікат завдання
assignment-duplicate-label = Дублювати
assignment-edit-instructions = Редагувати інструкції до читання
assignment-edit-instructions-label = Інструкції
assignment-unassign-class = Прибрати із заняття
assignment-unassign-syllabus = Прибрати із силабуса
assignment-unassign-label = Скасувати призначення
priority-set-to = Задати пріоритет: { $name }
priority-clear = Зняти пріоритет
priority-none = Без пріоритету
youtube-play = Відтворити { $title } на YouTube

# Item pane
item-pane-not-found = Запис не знайдено
item-pane-none-selected = Записи не вибрано
item-pane-n-selected = Вибрано записів: { $count }
item-pane-current-view = поточний вигляд
item-pane-also-assigned = також призначено
item-pane-assignment-n = Завдання №{ $number }
item-pane-assignment-for = для { $title }
item-pane-due = Термін { $date }
item-pane-reference-material = Довідкові матеріали
item-pane-class-named = { $nomenclature } { $number }: { $title }
item-pane-mark-done = Позначити виконаним
placeholder-class-number = напр., 1, 2, 3…
field-priority = Пріоритет
field-instructions = Інструкції
placeholder-instructions = Додайте інструкції до цього завдання…
assignment-delete = Вилучити завдання
item-pane-select-collection = Виберіть колекцію, щоб переглянути завдання силабуса
item-pane-add-to-class = Додати до заняття…
item-pane-create-assignment = Створити призначення
item-pane-show-in-syllabus = Show in syllabus
add-to-class-window-title = Додати до заняття
add-to-class-search = Шукати навчальні плани й заняття
add-to-class-empty = Немає відповідних занять
add-to-class-no-syllabi = Перетворіть колекцію на навчальний план, щоб призначати читання заняттям.
add-to-class-syllabus-in-library = { $syllabus } ({ $library })
add-to-class-choose-syllabus = Виберіть навчальний план
add-to-class-choose-class = Виберіть заняття
add-to-class-search-link = Пошук…
add-to-class-back = Назад
add-to-class-cancel = Скасувати

# Settings
settings-title = Параметри силабуса
settings-window-title = Налаштування: { $name }
settings-view = View
settings-view-desc = Density and checkboxes for this syllabus.
settings-density = Density
settings-file = Move or copy this syllabus
settings-file-desc = Use Zotero’s built-in RDF export and import — not a separate .syllabus file.
settings-file-zotero-rdf = To move a syllabus between libraries or machines: select the collection → File → Export Library… (or right-click → Export Collection…) as Zotero RDF, then File → Import… in the destination library. Syllabus structure travels with the collection note. Do not use a bespoke .syllabus file.
settings-back = Назад до вигляду силабуса
settings-nomenclature = Найменування
settings-nomenclature-desc = Виберіть термін для окремих занять (напр., «тиждень», «заняття», «сесія», «розділ»).
settings-singular = Форма однини
settings-nomenclature-placeholder = напр., тиждень, заняття, сесія, розділ
settings-plural-label = Форма множини:
settings-subcollections = Підколекції занять
settings-subcollections-desc = Якщо увімкнено, кожне заняття з призначеними текстами отримує теку в цій колекції.
settings-subcollections-checkbox = Створювати підколекції?
settings-bib-style = Стиль бібліографії
settings-bib-style-desc = Виберіть стиль CSL (Citation Style Language) для бібліографічних посилань.
settings-citation-style = Стиль цитування
settings-user-default = Типово для користувача
settings-user-default-named = Типово для користувача: { $name }
settings-priorities = Пріоритети
settings-priorities-desc = Налаштуйте назви, кольори та порядок пріоритетів для цієї програми.
settings-priorities-global-title = Глобальні пріоритети за замовчуванням
settings-priorities-global-desc = Нові програми копіюють ці пріоритети. Існуючі зберігають власні списки.
settings-priorities-global-link = Редагувати глобальні налаштування…
settings-priorities-global-done = Готово
settings-priorities-global-reset = Скинути до вбудованих значень
settings-priorities-set-global = Зробити глобальними за замовчуванням
settings-priorities-set-global-confirm-title = Зробити глобальними за замовчуванням?
settings-priorities-set-global-confirm-message =
    Це замінить ваші глобальні пріоритети за замовчуванням пріоритетами цієї програми. Нові програми скопіюють ці назви, кольори та порядок. Існуючі не зміняться.
settings-priorities-set-global-done = Збережено як глобальні налаштування для нових програм
settings-priorities-reset-global = Скинути до глобальних
settings-priorities-reset-global-confirm-title = Скинути до глобальних?
settings-priorities-reset-global-confirm-message =
    Це замінить пріоритети цієї програми вашими глобальними налаштуваннями. Читання з пріоритетами поза глобальним списком потрібно буде перемістити або скинути.
settings-priorities-reset-global-done = Пріоритети скинуто до глобальних налаштувань
settings-add-priority = Додати новий пріоритет
settings-add-priority-button = Додати пріоритет
settings-new-priority-name = Новий пріоритет
settings-priority-move-up = Перемістити вгору
settings-priority-move-down = Перемістити вниз
settings-priority-color = Колір пріоритету
settings-priority-name-placeholder = Назва пріоритету
settings-priority-delete = Вилучити пріоритет
settings-priority-delete-title = Видалити пріоритет?
settings-priority-delete-message =
    { $count ->
        [one] { $count } читання використовує «{ $name }». Виберіть, що з ним зробити, перш ніж видалити цей пріоритет.
       *[other] { $count } читань використовують «{ $name }». Виберіть, що з ними зробити, перш ніж видалити цей пріоритет.
    }
settings-priority-delete-migrate-label = Перемістити читання до
settings-priority-delete-migrate = Перемістити й видалити
settings-priority-delete-clear = Скинути пріоритет
settings-priority-delete-cancel = Скасувати
settings-priority-name-label = Назва
settings-priority-preview = Попередній перегляд:
priority-default-course-info = Відомості про курс
priority-default-essential = Обов’язкове
priority-default-recommended = Рекомендоване
priority-default-optional = Факультативне

# Gallery
gallery-pinned-header =
    Items you’ve pinned for quick access. Pin or unpin from an item’s context menu or the Reading Schedule. Collections you pin stay on Home and Reading Schedule, not in this folder.
gallery-add-readings-aria = Add items to this collection
gallery-add-items = Add items
gallery-empty-filtered = Немає відповідних записів.
gallery-empty = У цій колекції немає записів.
gallery-empty-title = Start a reading list
gallery-empty-desc =
    Add papers, books, or articles to this collection. Choose Reading order in the sort menu to arrange them, and optionally add a short description under the title.
gallery-untagged = Без міток
gallery-untagged-desc = Записи в цьому розділі не мають міток.
gallery-uncredited = Без автора
gallery-uncredited-desc = Записи в цьому розділі не мають автора.
gallery-empty-subcollections = У цій колекції немає підколекцій і записів.
gallery-unnumbered = Без номера
gallery-unnumbered-desc = Призначено без номера заняття.
gallery-sort-auto = Авто
gallery-sort-auto-title = Automatic order (reading order when set, otherwise collection order)
gallery-sort-auto-title-syllabus = Automatic order (reading order, then class, then collection)
gallery-sort-az = А–Я
gallery-sort-az-title = Сортувати А–Я
gallery-sort-date = Опубліковано
gallery-sort-date-title = Сортувати за датою публікації (спочатку нові)
gallery-sort-date-added = Додано
gallery-sort-date-added-title = Сортувати за датою додавання (спочатку нові)
gallery-sort-personal-order = Порядок читання
gallery-sort-personal-order-title = Особистий порядок читання (перетягніть, щоб змінити)
gallery-personal-order-unordered = Без порядку
gallery-personal-order-unordered-empty = Drag items here to remove them from your reading order
gallery-personal-order-landing-label = Reading order
gallery-personal-order-landing-empty = Drag items here to set your reading order
personal-reading-order-menu-add = Додати до порядку читання колекції
personal-reading-order-menu-remove = Вилучити з порядку читання колекції
gallery-sort-last-read = Last Read
gallery-sort-last-read-title = Sort by last read (most recent first)
gallery-group-none = Немає
gallery-group-none-title = Без групування
gallery-group-auto = Автоматично
gallery-group-auto-title = Автоматичне групування
gallery-group-type = Тип
gallery-group-type-title = Групувати за типом запису
gallery-group-creator = Автор
gallery-group-creator-title = Групувати за автором
gallery-group-tags = Мітки
gallery-group-tags-title = Групувати за мітками
gallery-include-automatic-tags = Включати автоматичні мітки
gallery-include-automatic-tags-title = Включати мітки, які Zotero додає з ключових слів і тем
gallery-group-subcollections = Підколекції
gallery-group-subcollections-title = Групувати за підколекціями
gallery-group-classes = Заняття
gallery-group-classes-title = Групувати за заняттями
gallery-layout-cover = Обкладинка
gallery-layout-cover-title = Зображення обкладинки
gallery-layout-card = Картка
gallery-layout-card-title = Reading cards
gallery-layout-annotations = Анотації
gallery-layout-annotations-title = Обкладинки з усіма анотаціями
gallery-annotations-empty = Немає анотацій
gallery-annotations-none-heading = Немає анотацій
gallery-preview-none-heading = Немає попереднього перегляду
gallery-annotations-show-empty = Показувати елементи без анотацій
gallery-layout-magazine = Попередній перегляд
gallery-layout-magazine-title = Обкладинки з уривками попереднього перегляду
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
gallery-note-add = Додати особисту нотатку
gallery-note-edit = Редагувати особисту нотатку
gallery-note-remove = Видалити особисту нотатку
gallery-note-label = Особиста нотатка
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
magazine-shelf-watch = Дивитися
magazine-shelf-watch-title = Нещодавно додані відео
magazine-shelf-listen = Слухати
magazine-shelf-listen-title = Нещодавно додане аудіо
magazine-highlights = Виділення
magazine-blurb-open = Відкрити цей уривок у читачі
gallery-options-aria = Параметри вигляду галереї
gallery-options-title = Параметри вигляду
gallery-menu-view = Вигляд
gallery-menu-sort = Сортування
gallery-menu-group = Групувати за
gallery-menu-type-size = Розмір тексту
gallery-type-small = Дрібний
gallery-type-small-title = Менший текст попереднього перегляду
gallery-type-large = Великий
gallery-type-large-title = Більший текст попереднього перегляду
gallery-in-this-collection = У цій колекції
gallery-open-collection = Перейти до { $name }
gallery-groups-nav-aria = Групи
gallery-group-jump = Показати { $name }
gallery-prefs-summary = { $layout } / { $sort } / { $group }
gallery-page-of = Сторінка { $page } з { $total }
gallery-save-globally = Зберегти як типове
gallery-save-globally-title = Зберегти цей параметр як типовий для всіх колекцій
gallery-save-globally-active-title = Параметр цієї колекції відрізняється від типового. Натисніть, щоб зберегти його як типовий.
galleryTour-settings-title = Параметри галереї
galleryTour-settings-desc =
    Gallery is your reading-list view for this collection (separate from Syllabus classes). Open the menu in the corner to switch layout, sort, and grouping — we’ll walk through the layouts.
galleryTour-cover-title = Вигляд обкладинки
galleryTour-cover-desc =
    Обкладинка показує кожен елемент як зображення — книжки, статті й вебсторінки одразу видно.
galleryTour-magazine-title = Вигляд попереднього перегляду
galleryTour-magazine-desc =
    Попередній перегляд показує обкладинку поруч з уривком, як анотації, але з текстом замість позначок. Елементи без попереднього перегляду — в ряду обкладинок.
galleryTour-card-title = Вигляд карток
galleryTour-card-desc =
    Cards show title, creators, and notes in a reading column. Here they’re grouped by item type so similar items sit together.
galleryTour-choose-title = Виберіть типове
galleryTour-choose-desc =
    З яким макетом має відкриватися Галерея? Пізніше це можна змінити в параметрах Zotero Syllabus або через «Зберегти як типове».
galleryTour-skip = Пропустити

# Reading schedule
schedule-edit-settings = Змінити параметри графіка читання
schedule-empty-title = Немає запланованих читань
schedule-empty-desc = Додайте дати читання до занять, щоб побачити їх тут.
schedule-this-week = Цього тижня
schedule-next-week = Наступного тижня
schedule-settings-title = Параметри графіка читання
schedule-settings-library = Колекція в бібліотеці
schedule-settings-checkbox = Створювати колекцію «Графік читання»?
schedule-apply-to-pinned = Застосувати до Pinned
schedule-day-managed-banner = Керується автоматично на основі ваших силабусів. Зміни тут буде перезаписано.
schedule-day-empty = На цей день читань не заплановано.
schedule-window-empty = У вікні графіка ще немає читань. Додайте дати читання до занять, щоб побачити їх тут.
schedule-no-dates = Немає дат
schedule-class-named = { $nomenclature } { $number }: { $name }
schedule-of-collection = у { $name }
schedule-of-collection-in-library = у { $collection } ({ $library })
schedule-open-syllabus = Відкрити силабус: { $title }
class-folder-managed-banner = Керується автоматично на основі цього силабуса. Зміни в цій теці буде перезаписано.

# Pinned (Reading Schedule)
pinned-section-heading = Pinned
pinned-hide = Приховати
pinned-show = Показати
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
column-reading-instructions = Інструкції з читання
column-status = Стан
column-reading-time = Час читання
column-syllabus-info = Заняття / завдання силабуса
column-syllabus-priority = Пріоритет силабуса
column-personal-reading-order = Особистий порядок читання
column-class-hash = №{ $number }

# Progress / dialogs
dialog-save-export = Зберегти експорт силабуса
progress-import-success-title = Імпорт виконано
progress-import-success-text = Метадані силабуса успішно імпортовано й об’єднано
progress-import-error-title = Помилка імпорту
progress-import-bad-file = Перетягніть файл .syllabus
progress-print-preparing = Підготовка силабуса…
progress-print-failed = Не вдалося зберегти силабус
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
dialog-save-pdf = Зберегти PDF силабуса
file-filter-pdf = PDF
dialog-save-word = Зберегти силабус як Word
file-filter-word = Word
dialog-save-markdown = Зберегти силабус як Markdown
file-filter-markdown = Markdown
dialog-save-html = Зберегти силабус як HTML
file-filter-html = HTML
progress-saving-pdf = Збереження PDF…
dialog-save-file = Зберегти файл
progress-translator-install-error = Помилка встановлення збирачів списків літератури
progress-migrate-start =
    { $count ->
        [one] Перенесення { $count } силабуса до нотаток колекцій…
        [few] Перенесення { $count } силабусів до нотаток колекцій…
       *[many] Перенесення { $count } силабусів до нотаток колекцій…
    }
progress-migrate-item = Перенесення { $current } з { $total }…
progress-migrate-done =
    { $count ->
        [one] Перенесено { $count } силабус
        [few] Перенесено { $count } силабуси
       *[many] Перенесено { $count } силабусів
    }
progress-migrate-empty-cleared =
    { $count ->
        [one] Очищено { $count } порожній параметр
        [few] Очищено { $count } порожні параметри
       *[many] Очищено { $count } порожніх параметрів
    }
progress-migrate-not-found =
    { $count ->
        [one] { $count } колекцію не знайдено
        [few] { $count } колекції не знайдено
       *[many] { $count } колекцій не знайдено
    }
progress-migrate-failed = Помилок: { $count }
progress-migrate-remaining = Залишилось у параметрах: { $count }
reading-time-minutes = { $minutes } хв
reading-time-hours =
    { $hours ->
        [one] { $hours } год
        [few] { $hours } год
       *[many] { $hours } год
    }
reading-time-hours-and-minutes =
    { $hours ->
        [one] { $hours } год { $minutes } хв
        [few] { $hours } год { $minutes } хв
       *[many] { $hours } год { $minutes } хв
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
my-annotations-empty-color-filter = Немає анотацій вибраних кольорів
my-annotations-empty-tag-filter = Немає анотацій з вибраними мітками
my-annotations-empty-filters = Немає анотацій, що відповідають вибраним фільтрам
my-annotations-search-placeholder = Пошук за цитатами та коментарями
my-annotations-search-aria = Пошук анотацій
my-annotations-search-clear = Очистити пошук
my-annotations-search-scope-aria = Search in
my-annotations-search-scope-both = Annotations and Full Text
my-annotations-search-scope-annotations = Annotations Only
my-annotations-search-scope-fulltext = Full Text Only
my-annotations-empty-search = Немає анотацій за цим запитом
my-annotations-desc = Your highlights and notes across sources, in chronological order.
my-annotations-order-newest-last = Newest last
my-annotations-order-newest-last-title = Oldest at the top, newest at the bottom
my-annotations-order-newest-first = Newest first
my-annotations-order-newest-first-title = Newest at the top, oldest at the bottom
annotations-quote-order-menu = Сортувати анотації
annotations-quote-order-location = Місце
annotations-quote-order-location-title = Впорядковувати цитати за позицією в документі
annotations-quote-order-date-added = Додано
annotations-quote-order-date-added-title = Впорядковувати цитати за датою додавання (спочатку старі)
annotations-activity-gap-later =
    { $unit ->
        [day] { $count ->
            [one] день потому
            [few] { $count } дні потому
           *[many] { $count } днів потому
        }
        [week] { $count ->
            [one] тиждень потому
            [few] { $count } тижні потому
           *[many] { $count } тижнів потому
        }
        [month] { $count ->
            [one] місяць потому
            [few] { $count } місяці потому
           *[many] { $count } місяців потому
        }
        [year] { $count ->
            [one] рік потому
            [few] { $count } роки потому
           *[many] { $count } років потому
        }
       *[other] потому
    }
annotations-activity-gap-earlier =
    { $unit ->
        [day] { $count ->
            [one] днем раніше
            [few] { $count } дні раніше
           *[many] { $count } днів раніше
        }
        [week] { $count ->
            [one] тижнем раніше
            [few] { $count } тижні раніше
           *[many] { $count } тижнів раніше
        }
        [month] { $count ->
            [one] місяцем раніше
            [few] { $count } місяці раніше
           *[many] { $count } місяців раніше
        }
        [year] { $count ->
            [one] роком раніше
            [few] { $count } роки раніше
           *[many] { $count } років раніше
        }
       *[other] раніше
    }
my-annotations-load-previous = Load previous
my-annotations-load-previous-loading = Loading…
my-annotations-end = Your first annotation
my-annotations-end-search = Start of results
my-annotations-open-in-reader = Open in reader
my-annotations-area-image = Зображення анотації області
my-annotations-open-feed = Відкрити стрічку анотацій
my-annotations-isolated-for = Анотації до «{ $title }»
my-annotations-show-all-items = Показати анотації всіх записів
my-annotations-timeline-aria = Часова шкала анотацій
my-annotations-timeline-untitled = Анотація
my-annotations-timeline-gap = Проміжок між місяцями
my-annotations-timeline-year-gap = Проміжок між роками
my-annotations-timeline-collapse = Згорнути часову шкалу
my-annotations-timeline-expand = Розгорнути часову шкалу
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
my-annotations-menu-color = Фільтр за кольором
my-annotations-menu-color-clear = Скинути фільтр за кольором
my-annotations-menu-tag = Фільтр за міткою
my-annotations-menu-tag-clear = Скинути фільтр за міткою
my-annotations-menu-tag-add = Додати мітку
my-annotations-menu-tag-remove = Видалити мітку «{ $tag }»
my-annotations-color-swatch = { $color }
my-annotations-color-yellow = Жовтий
my-annotations-color-light-yellow = Світло-жовтий
my-annotations-color-red = Червоний
my-annotations-color-green = Зелений
my-annotations-color-blue = Синій
my-annotations-color-purple = Фіолетовий
my-annotations-color-magenta = Пурпуровий
my-annotations-color-orange = Помаранчевий
my-annotations-color-gray = Сірий
my-annotations-menu-copy = Copy
my-annotations-menu-copy-desc = Applied when copying annotations from this feed.
my-annotations-copy-blockquote = Prefix with Markdown blockquotes (>)
my-annotations-copy-cite-key = Append Pandoc cite keys ({"[@…]"})
my-annotations-page = p. { $page }
my-annotations-stream-tags-aria = Мітки
my-annotations-batch-aria = Пакетні дії з анотаціями
my-annotations-batch-selected =
    { $count ->
        [one] { $count } вибрано
        [few] { $count } вибрано
       *[many] { $count } вибрано
    }
my-annotations-batch-select = Вибрати анотацію
my-annotations-batch-tag = Позначити
my-annotations-batch-tag-placeholder = Назва мітки
my-annotations-batch-tag-apply = Застосувати
my-annotations-batch-untag = Зняти мітку
my-annotations-batch-untag-empty = У вибраних анотацій немає міток
my-annotations-batch-untag-tag = Видалити мітку «{ $tag }»
my-annotations-batch-recolour = Перефарбувати
my-annotations-batch-recolour-swatch = Перефарбувати на { $color }
my-annotations-batch-clear = Зняти весь вибір
my-annotations-related =
    { $count ->
        [one] Пов’язані: { $count }
       *[other] Пов’язані: { $count }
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
tree-tooltip-reading-schedule = Графік читання (автоматичне керування)
tree-tooltip-auto-managed = Автоматично керується Zotero Syllabus
tree-tooltip-syllabus = Силабус

# User guide sample items (created at tour time; not used as match keys)
tour-sample-reading-1 = Зразок читання: Початок роботи зі списками курсу
tour-sample-reading-2 = Зразок читання: Анотування під час читання
tour-sample-reading-3 = Зразок читання: Планування наступного тижня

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
curriculum-export = Експорт
curriculum-export-pdf = PDF
curriculum-export-html = HTML
curriculum-dialog-save-html = Зберегти карту програми як HTML
curriculum-publish-confirm-title = Опублікувати карту навчальної програми онлайн?
curriculum-publish-confirm-text = Знімок карти, включно з обкладинками, буде завантажено за загальнодоступною URL-адресою. Прикріплені файли не завантажуються. Будь-хто з посиланням зможе її відкрити.
curriculum-unpublish-title = Скасувати публікацію карти навчальної програми?
curriculum-unpublish-confirm = Видалити онлайн-копію цієї карти навчальної програми? Загальнодоступне посилання перестане працювати.
curriculum-unpublish-failed = Не вдалося скасувати публікацію карти навчальної програми
curriculum-publish-status-button = Публічне посилання
publish-status-live = Публічне посилання активне
select-collection-window =
    .title = Add collections / items
select-collection-title = Add collections / items
select-collection-dialog =
    .buttonlabelaccept = Select
    .buttonlabelextra1 = Вставити інший навчальний план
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
curriculum-menu-add-to-curriculum = Додати до навчального плану

item-curriculum-pane-multi-selected = Select a single item to see its curriculum links.
item-curriculum-pane-empty = Not part of any curriculum yet.
item-curriculum-pane-part-of = Part of
item-curriculum-pane-open-curriculum = Open in Curriculum
item-curriculum-pane-via-curriculum = Via { $name }
item-curriculum-pane-preceding = Pre-reading
item-curriculum-pane-following = Read after
item-curriculum-pane-untitled-item = Untitled item
