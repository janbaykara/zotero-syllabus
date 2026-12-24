startup-begin = 插件加载中
startup-finish = 插件已就绪
enable-syllabus-title = 转为教学大纲？
enable-syllabus-message = 将“{ $name }”转为教学大纲？将在此分类中创建一份教学大纲笔记。
enable-subcollections-title = 由插件管理课堂子分类？
enable-subcollections-message =
    开启后，插件将管理“{ $name }”下的子分类。这可能删除或改写你已有的子分类，造成数据丢失。

    具体行为：

    • 每个有指定阅读的课堂会创建或沿用一个子分类，并按教学大纲重命名（例如“Class 1: Title”）。

    • 没有指定阅读的课堂不会获得文件夹。这些课堂的现有文件夹会被删除。

    • 不是课堂文件夹、且自身没有教学大纲笔记的子分类会被删除。条目不会从文献库中删除，仍留在父分类中。

    • 每个课堂文件夹中的条目会按教学大纲笔记重写。文件夹中多余的条目只会从该文件夹移除。

    • 从教学大纲中删除某个课堂时，对应的子分类也会被删除。

    • 如果你删除了仍有指定阅读的课堂文件夹，插件会再创建回来。

    之后关闭此选项将停止管理文件夹，已有文件夹会保留。

    要继续吗？
enable-reading-schedule-collection-title = 生成“阅读日程”分类？
enable-reading-schedule-collection-message =
    开启后，将在每个有教学大纲的文献库中创建顶层“阅读日程”分类，并为每个阅读日期（从 10 天前起）各建一个子分类。群组教学大纲会有自己的日程（条目不能跨库）。

    具体行为：

    • 日期文件夹会根据教学大纲自动创建、重命名并填充条目。

    • 这些文件夹中的条目会按日程重写。多余条目只会从文件夹中移除，不会从文献库删除。

    • 在此设置开启期间，若你删除该分类或某个日期文件夹，插件会重新创建。

    之后关闭此选项将删除这些“阅读日程”分类及其日期子分类。教学大纲中的条目会保留。

    要继续吗？
disable-reading-schedule-collection-title = 删除“阅读日程”分类？
disable-reading-schedule-collection-message =
    关闭后将删除由插件管理的“阅读日程”分类及其日期子分类。

    条目不会从文献库中删除，仍留在原教学大纲分类中。

    要继续吗？
prefs-title = Zotero Syllabus
prefs-table-title = 标题
prefs-table-detail = 详情
tabpanel-lib-tab-label = 库标签
tabpanel-reader-tab-label = 阅读器标签
menu-toggle-bibliography = 切换参考文献
managed-folder-banner-title = 由插件管理的文件夹
managed-folder-banner-class =
    请勿在此添加或移除条目。此课堂文件夹会与教学大纲同步，手动更改会被覆盖。
managed-folder-banner-schedule =
    请勿在此添加或移除条目。此阅读日程文件夹会与各教学大纲同步，手动更改会被覆盖。
managed-folder-banner-pinned =
    Don’t add or remove items here. This folder mirrors items you’ve pinned; pin or unpin elsewhere to change membership.
menuHelp-openUserGuide = 打开 Zotero Syllabus 用户指南
menuHelp-openDocumentation = Zotero Syllabus 文档
menuHelp-openDiscord = Discord
menuHelp-openIssues = GitHub Issues
menuHelp-openReddit = Reddit
menuHelp-openForum = Zotero Forum
userGuide-start-title = 欢迎使用 Zotero Syllabus
userGuide-start-desc =
    Two ways to use a collection: Syllabus structures a course by class or week; Gallery is a reading list with covers and your own order — no classes required. Home, due dates, and an annotation feed sit alongside.
userGuide-start-close = 以后再说
userGuide-exit = 退出导览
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
userGuide-collection-title = 从分类开始
userGuide-collection-desc =
    教学大纲建立在分类上。我们将打开一个“Syllabus Tour”练习分类，并放入几篇示例阅读。
userGuide-gallery-vs-syllabus-title = Gallery vs Syllabus
userGuide-gallery-vs-syllabus-desc =
    Same collection, two toolbar views. Gallery browses it as a reading list (covers and your own order). Syllabus organizes it by class or week for a course — after Turn into Syllabus. You can switch anytime; this tour continues with Syllabus.
userGuide-syllabusButton-title = 转为教学大纲
userGuide-syllabusButton-desc =
    在条目工具栏点击「转为教学大纲」，将此分类转为课程大纲。本指南会自动切换过去。
userGuide-addClass-title = 添加课堂
userGuide-addClass-desc =
    课堂（或周次 / 单元——稍后可改名）是教学大纲的分节。先添加一个开始。
userGuide-assign-title = 分配阅读
userGuide-assign-desc =
    将条目拖入课堂，或右键 → 分配到课堂。未分配的条目会留在「扩展阅读」中。
userGuide-itemPane-title = 在条目面板中编辑
userGuide-itemPane-desc =
    选中一篇阅读，即可在「阅读作业」区域设置课堂编号、优先级、说明和完成状态。
userGuide-readingDate-title = 设置课堂截止日期
userGuide-readingDate-desc =
    每个课堂都可以设置阅读日期。点击「下一步」后我们会为第 1 课设置一个日期，然后你可以打开阅读日程。
userGuide-readingSchedule-title = 打开阅读日程
userGuide-readingSchedule-desc =
    「阅读日程」会汇总各教学大纲中带截止日期的课堂。下一步将打开它，方便查看接下来的安排。
userGuide-readingSchedule-light-title = Open Reading Schedule
userGuide-readingSchedule-light-desc =
    The Reading Schedule tab gathers class due dates across your syllabi. Next opens it from the tab bar.
userGuide-home-title = Home view
userGuide-home-desc =
    Open Home from the tab bar for shelves of pinned items, recently read, and upcoming deadlines in your library. Next opens it.
userGuide-subcollections-title = 可选：课堂文件夹
userGuide-subcollections-desc =
    需要按课堂镜像文件夹吗？在设置中启用「课堂子分类」。除非希望插件管理子文件夹，否则请保持关闭。
userGuide-finish-title = 准备就绪
userGuide-finish-desc =
    可随时通过「帮助 → 打开 Zotero Syllabus 用户指南」重新打开本教程。祝学习顺利！
userGuide-finish-community =
    Questions, bugs, or ideas? Join the conversation:
userGuide-link-discord = Discord
userGuide-link-issues = GitHub Issues
userGuide-link-forum = Zotero Forum
userGuide-link-reddit = Reddit
userGuide-finish-prefs-title = You’re set
userGuide-finish-prefs-desc =
    Turn views on or off anytime in Preferences → Zotero Syllabus → Views. You can reopen this tour from Help.
userGuide-empty-title = 按课堂组织此分类
userGuide-empty-desc =
    为每周或每节课添加课堂，然后分配阅读。也可以先跟随简短引导教程。
userGuide-empty-tour = 开始教程

# Shared
app-name = Zotero Syllabus
this-collection = 此分类
untitled = 未命名
nav-back = 返回
nav-previous = 上一步
nav-next = 下一步

# View tabs / toolbar
view-tab-checklist = 清单
view-tab-checklist-tooltip = 以清单视图显示
view-tab-syllabus = 教学大纲
view-tab-syllabus-tooltip = 以教学大纲视图显示
view-tab-create-syllabus = 转为教学大纲
view-tab-create-syllabus-tooltip = 将此分类转为教学大纲
view-tab-table = 表格
view-tab-table-tooltip = 以表格视图显示
view-tab-gallery = 图库
view-tab-gallery-tooltip = 以图库视图显示
view-tab-explorer = 主页
toolbar-home-open = 打开主页
view-tab-reading-schedule = 阅读日程
reading-schedule-desc = Class due dates across your syllabi, so you can see what’s next.
view-tab-my-annotations = 批注动态
toolbar-my-annotations-open = Open Annotation Feed
toolbar-reading-schedule-review = 查看阅读日程
toolbar-reading-schedule-open = 打开阅读日程

# Context menus
menu-set-priority = 设置作业优先级
menu-none = （无）
menu-assign-to-class = 分配到课堂
menu-no-collection = （未选择分类）
menu-class-label = { $nomenclature } { $number }
menu-add-to-new-class = 添加到新{ $nomenclature } { $number }
menu-search-classes = 搜索课堂…
menu-set-reading-status = 设置阅读状态
status-done = 已完成
status-not-done = 未完成

# Syllabus page
page-toc-title = 目录
placeholder-add-title = 添加标题…
page-density-cycle = 切换到{ $next }
page-density-row = 行
page-density-standard = 标准
page-density-expanded = 展开
page-reader-enable = 启用复选框
page-reader-disable = 关闭复选框
page-export = 导出教学大纲文件
page-import = 导入教学大纲文件
page-edit-settings = 编辑教学大纲设置
page-lock = 锁定教学大纲
page-unlock = 解锁教学大纲
page-lock-search = 搜索时已锁定
page-view-options-aria = Syllabus view options
page-view-checkboxes = 显示复选框
page-view-notes = 显示笔记
page-print = 将教学大纲另存为 PDF、Word、Markdown 或 HTML
page-save-pdf = PDF
page-save-word = Word
page-save-markdown = Markdown
page-save-html = HTML
page-publish = Publish online…
print-notes-excluded = 课堂笔记保持私密，不会被包含在内。
placeholder-course-code = 课程代码
placeholder-institution = 院校
placeholder-add-description = 添加描述…
page-add-class = 添加{ $nomenclature } { $number }
page-drop-import-file = 拖放文件以添加到此文献集
further-reading-heading = 扩展阅读
sort-label = 排序
further-reading-sort-aria = 排序扩展阅读
further-reading-add-readings-aria = Add items to further reading
sort-by-title = 标题
sort-by-creator = 创建者
sort-by-date = 日期
further-reading-empty-desc = 此部分中的条目尚未分配到任何课堂。
unnumbered-add-readings-aria = Add items to the unnumbered section
unnumbered-add-note-aria = 添加笔记到无编号部分
unnumbered-dropzone-hint = Drag items here
further-reading-dropzone-hint = Drag items to { further-reading-heading }
toc-empty = 暂无课堂
placeholder-url = https://
links-delete = 删除链接
links-edit = 编辑链接
links-add = 添加链接
bibliography-heading = 参考文献

# Class groups / cards
mark-done = 标记为已完成
mark-not-done = 标记为未完成
class-due-date-label = 截止日期：
class-reset-sort = 重置排序
class-move-up = 上移{ $nomenclature }
class-move-down = 下移{ $nomenclature }
class-delete = 删除{ $nomenclature }
class-insert-here = 在此添加{ $nomenclature }
class-dropzone-hint = 将条目拖到{ $nomenclature } { $number }
class-add-readings = Add items
class-add-readings-aria = Add items to { $nomenclature } { $number }
class-add-note = 添加笔记
class-add-section = 添加小节
class-add-section-aria = 向{ $nomenclature } { $number }添加小节
class-section-title-placeholder = 小节标题
class-section-description-placeholder = 添加小节说明…
class-section-delete = 删除小节
class-section-delete-aria = 删除小节并将其条目移到该课次
class-section-move-up = 上移小节
class-section-move-down = 下移小节
class-section-dropzone-hint = 将条目拖到此处
class-note-priority = 课堂笔记
class-note-open = 打开笔记
due-date-clear = 清除截止日期
due-date-add = 添加截止日期
placeholder-select-date = 选择日期
item-in-publication = 载于 { $name }
attachment-url = URL
attachment-pdf = PDF
attachment-snapshot = 快照
attachment-epub = EPUB
attachment-html = HTML
attachment-doc = DOC
attachment-txt = TXT
attachment-zip = ZIP
attachment-file = 文件
attachment-view = 查看
attachment-open = 打开 { $label }
assignment-duplicate = 创建重复作业
assignment-duplicate-label = 重复
assignment-edit-instructions = 编辑阅读说明
assignment-edit-instructions-label = 说明
assignment-unassign-class = 从课堂中移除
assignment-unassign-syllabus = 从教学大纲中移除
assignment-unassign-label = 取消分配
priority-set-to = 将优先级设为 { $name }
priority-clear = 清除优先级
priority-none = 无优先级
youtube-play = 在 YouTube 上播放 { $title }

# Item pane
item-pane-not-found = 未找到条目
item-pane-none-selected = 未选择条目
item-pane-n-selected = 已选择 { $count } 个条目
item-pane-current-view = 当前视图
item-pane-also-assigned = 同时分配到
item-pane-assignment-n = 作业 #{ $number }
item-pane-assignment-for = 用于 { $title }
item-pane-due = 截止 { $date }
item-pane-reference-material = 参考资料
item-pane-class-named = { $nomenclature } { $number }：{ $title }
item-pane-mark-done = 标记完成
placeholder-class-number = 例如 1、2、3…
field-priority = 优先级
field-instructions = 说明
placeholder-instructions = 为此作业添加说明…
assignment-delete = 删除作业
item-pane-select-collection = 选择一个分类以查看教学大纲作业
item-pane-add-to-class = 添加到课堂…
item-pane-create-assignment = 创建作业
item-pane-show-in-syllabus = Show in syllabus
add-to-class-window-title = 添加到课堂
add-to-class-search = 搜索教学大纲和课堂
add-to-class-empty = 没有匹配的课堂
add-to-class-no-syllabi = 请先将一个分类转为教学大纲，才能把阅读分配到课堂。
add-to-class-syllabus-in-library = { $syllabus }（{ $library }）
add-to-class-choose-syllabus = 选择教学大纲
add-to-class-choose-class = 选择课堂
add-to-class-search-link = 搜索…
add-to-class-back = 返回
add-to-class-cancel = 取消

# Settings
settings-title = 教学大纲设置
settings-window-title = { $name } 的设置
settings-view = View
settings-view-desc = Density and checkboxes for this syllabus.
settings-density = Density
settings-file = Move or copy this syllabus
settings-file-desc = Use Zotero’s built-in RDF export and import — not a separate .syllabus file.
settings-file-zotero-rdf = To move a syllabus between libraries or machines: select the collection → File → Export Library… (or right-click → Export Collection…) as Zotero RDF, then File → Import… in the destination library. Syllabus structure travels with the collection note. Do not use a bespoke .syllabus file.
settings-back = 返回教学大纲视图
settings-nomenclature = 称谓
settings-nomenclature-desc = 选择用于指称各次课的用语（例如“周”“课堂”“单元”“节”）。
settings-singular = 单数形式
settings-nomenclature-placeholder = 例如：周、课堂、单元、节
settings-plural-label = 复数形式：
settings-subcollections = 课堂子分类
settings-subcollections-desc = 启用后，每个有指定阅读的课堂会在此分类下拥有一个文件夹。
settings-subcollections-checkbox = 创建子分类？
settings-bib-style = 参考文献样式
settings-bib-style-desc = 为文献引用选择 CSL（Citation Style Language）样式。
settings-citation-style = 引用样式
settings-user-default = 用户默认
settings-user-default-named = 用户默认：{ $name }
settings-priorities = 优先级
settings-priorities-desc = 自定义本教学大纲的优先级名称、颜色和排序。
settings-priorities-global-title = 全局默认优先级
settings-priorities-global-desc = 新建教学大纲会复制这些优先级。已有大纲保留各自列表。
settings-priorities-global-link = 编辑全局默认…
settings-priorities-global-done = 完成
settings-priorities-global-reset = 重置为内置默认
settings-priorities-set-global = 设为全局默认
settings-priorities-set-global-confirm-title = 设为全局默认？
settings-priorities-set-global-confirm-message =
    这将用本教学大纲的优先级替换你的全局默认优先级。新建教学大纲会复制这些名称、颜色和顺序。已有大纲不会改变。
settings-priorities-set-global-done = 已保存为新建教学大纲的全局默认
settings-priorities-reset-global = 重置为全局默认
settings-priorities-reset-global-confirm-title = 重置为全局默认？
settings-priorities-reset-global-confirm-message =
    这将用全局默认优先级替换本教学大纲的优先级。使用不在全局列表中的优先级的阅读需要移动或清除。
settings-priorities-reset-global-done = 已将优先级重置为全局默认
settings-add-priority = 添加新优先级
settings-add-priority-button = 添加优先级
settings-new-priority-name = 新优先级
settings-priority-move-up = 上移
settings-priority-move-down = 下移
settings-priority-color = 优先级颜色
settings-priority-name-placeholder = 优先级名称
settings-priority-delete = 删除优先级
settings-priority-delete-title = 删除优先级？
settings-priority-delete-message =
    { $count ->
        [one] 有 { $count } 篇阅读使用“{ $name }”。删除此优先级前请选择如何处理。
       *[other] 有 { $count } 篇阅读使用“{ $name }”。删除此优先级前请选择如何处理。
    }
settings-priority-delete-migrate-label = 将阅读移至
settings-priority-delete-migrate = 移动并删除
settings-priority-delete-clear = 清除优先级
settings-priority-delete-cancel = 取消
settings-priority-name-label = 名称
settings-priority-preview = 预览：
priority-default-course-info = 课程信息
priority-default-essential = 必读
priority-default-recommended = 推荐
priority-default-optional = 选读

# Gallery
gallery-pinned-header =
    Items you’ve pinned for quick access. Pin or unpin from an item’s context menu or the Reading Schedule. Collections you pin stay on Home and Reading Schedule, not in this folder.
gallery-add-readings-aria = Add items to this collection
gallery-add-items = Add items
gallery-empty-filtered = 没有匹配的条目。
gallery-empty = 此分类中没有条目。
gallery-empty-title = Start a reading list
gallery-empty-desc =
    Add papers, books, or articles to this collection. Choose Reading order in the sort menu to arrange them, and optionally add a short description under the title.
gallery-untagged = 无标签
gallery-untagged-desc = 此部分中的条目没有标签。
gallery-uncredited = 无创建者
gallery-uncredited-desc = 此部分中的条目没有创建者。
gallery-empty-subcollections = 此分类中没有子分类或条目。
gallery-unnumbered = 未编号
gallery-unnumbered-desc = 已分配但没有课堂编号。
gallery-sort-auto = 自动
gallery-sort-auto-title = Automatic order (reading order when set, otherwise collection order)
gallery-sort-auto-title-syllabus = Automatic order (reading order, then class, then collection)
gallery-sort-az = A–Z
gallery-sort-az-title = 按 A–Z 排序
gallery-sort-date = 出版
gallery-sort-date-title = 按出版日期排序（最新优先）
gallery-sort-date-added = 添加
gallery-sort-date-added-title = 按添加日期排序（最新优先）
gallery-sort-personal-order = 阅读顺序
gallery-sort-personal-order-title = 个人阅读顺序（拖拽重排）
gallery-personal-order-unordered = 未排序
gallery-personal-order-unordered-empty = Drag items here to remove them from your reading order
gallery-personal-order-landing-label = Reading order
gallery-personal-order-landing-empty = Drag items here to set your reading order
personal-reading-order-menu-add = 添加到文集阅读顺序
personal-reading-order-menu-remove = 从文集阅读顺序移除
gallery-sort-last-read = 最近阅读
gallery-sort-last-read-title = 按最近阅读排序（最新优先）
gallery-group-none = 无
gallery-group-none-title = 不分组
gallery-group-auto = 自动
gallery-group-auto-title = 自动分组
gallery-group-type = 类型
gallery-group-type-title = 按条目类型分组
gallery-group-creator = 创建者
gallery-group-creator-title = 按创建者分组
gallery-group-tags = 标签
gallery-group-tags-title = 按标签分组
gallery-include-automatic-tags = 包含自动标签
gallery-include-automatic-tags-title = 包含 Zotero 根据关键词和主题词自动添加的标签
gallery-group-subcollections = 子分类
gallery-group-subcollections-title = 按子分类分组
gallery-group-classes = 课堂
gallery-group-classes-title = 按课堂分组
gallery-layout-cover = 封面
gallery-layout-cover-title = 封面图
gallery-layout-card = 卡片
gallery-layout-card-title = Reading cards
gallery-layout-annotations = 批注
gallery-layout-annotations-title = 带全部批注的封面
gallery-annotations-empty = 暂无批注
gallery-annotations-none-heading = 无批注
gallery-preview-none-heading = 无预览
gallery-annotations-show-empty = 显示无批注的条目
gallery-layout-magazine = 预览
gallery-layout-magazine-title = 封面与摘录预览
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
gallery-menu-packing = 排布
gallery-packing-vertical = 纵向
gallery-packing-vertical-title = 封面与摘要的阅读列表
gallery-packing-grid = 网格
gallery-packing-grid-title = 等大杂志卡片
gallery-packing-packed = 混排
gallery-packing-packed-title = 混合尺寸的杂志布局

# Gallery notes (collection-scoped child notes)
gallery-note-add = 添加个人笔记
gallery-note-edit = 编辑个人笔记
gallery-note-remove = 移除个人笔记
gallery-note-label = 个人笔记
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
magazine-shelf-watch = 观看
magazine-shelf-watch-title = 最近添加的视频
magazine-shelf-listen = 收听
magazine-shelf-listen-title = 最近添加的音频
magazine-highlights = 高亮
magazine-blurb-open = 在阅读器中打开此摘录
gallery-options-aria = 图库视图选项
gallery-options-title = 视图选项
gallery-menu-view = 视图
gallery-menu-sort = 排序
gallery-menu-group = 分组方式
gallery-menu-type-size = 文字大小
gallery-type-small = 小
gallery-type-small-title = 更小的预览文字
gallery-type-large = 大
gallery-type-large-title = 更大的预览文字
gallery-in-this-collection = 本收藏中
gallery-open-collection = 转到{ $name }
gallery-groups-nav-aria = 分组
gallery-group-jump = 显示{ $name }
gallery-prefs-summary = { $layout } / { $sort } / { $group }
gallery-page-of = 第 { $page } 页，共 { $total } 页
gallery-save-globally = 保存为默认
gallery-save-globally-title = 将此选项保存为所有分类的默认设置
gallery-save-globally-active-title = 此分类的设置与默认不同。点击以保存为默认。
galleryTour-settings-title = 图库选项
galleryTour-settings-desc =
    Gallery is your reading-list view for this collection (separate from Syllabus classes). Open the menu in the corner to switch layout, sort, and grouping — we’ll walk through the layouts.
galleryTour-cover-title = 封面视图
galleryTour-cover-desc =
    封面将每条条目显示为封面图——图书、论文和网页一目了然。
galleryTour-magazine-title = 预览视图
galleryTour-magazine-desc =
    预览在封面旁显示摘录，布局与批注相同，只是摘录而非高亮。没有预览的条目排成封面行。
galleryTour-card-title = 卡片视图
galleryTour-card-desc =
    Cards show title, creators, and notes in a reading column. Here they’re grouped by item type so similar items sit together.
galleryTour-choose-title = 选择默认布局
galleryTour-choose-desc =
    图库应以哪种布局打开？之后可在 Zotero Syllabus 首选项中更改，或使用“保存为默认”。
galleryTour-skip = 跳过

# Reading schedule
schedule-edit-settings = 编辑阅读日程设置
schedule-empty-title = 尚未安排阅读
schedule-empty-desc = 为课堂添加阅读日期即可在此查看。
schedule-this-week = 本周
schedule-next-week = 下周
schedule-settings-title = 阅读日程设置
schedule-settings-library = 文库分类
schedule-settings-checkbox = 生成“阅读日程”分类？
schedule-apply-to-pinned = 应用于 Pinned
schedule-day-managed-banner = 由各教学大纲自动管理。此处的更改会被覆盖。
schedule-day-empty = 当天没有安排阅读。
schedule-window-empty = 日程范围内尚无阅读。为课堂添加阅读日期即可在此查看。
schedule-no-dates = 无日期
schedule-class-named = { $nomenclature } { $number }：{ $name }
schedule-of-collection = 在 { $name }
schedule-of-collection-in-library = 在 { $collection }（{ $library }）
schedule-open-syllabus = 打开 { $title } 的教学大纲
class-folder-managed-banner = 由此教学大纲自动管理。此文件夹中的更改会被覆盖。

# Pinned (Reading Schedule)
pinned-section-heading = Pinned
pinned-hide = 隐藏
pinned-show = 显示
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
column-reading-instructions = 阅读说明
column-status = 状态
column-reading-time = 阅读时间
column-syllabus-info = 教学大纲课堂 / 作业
column-syllabus-priority = 教学大纲优先级
column-personal-reading-order = 个人阅读顺序
column-class-hash = #{ $number }

# Progress / dialogs
dialog-save-export = 保存教学大纲导出
progress-import-success-title = 导入成功
progress-import-success-text = 已成功导入并合并教学大纲元数据
progress-import-error-title = 导入错误
progress-import-bad-file = 请拖放 .syllabus 文件
progress-print-preparing = 正在准备教学大纲…
progress-print-failed = 无法保存教学大纲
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
dialog-save-pdf = 保存教学大纲 PDF
file-filter-pdf = PDF
dialog-save-word = 将教学大纲另存为 Word
file-filter-word = Word
dialog-save-markdown = 将教学大纲另存为 Markdown
file-filter-markdown = Markdown
dialog-save-html = 将教学大纲另存为 HTML
file-filter-html = HTML
progress-saving-pdf = 正在保存 PDF…
dialog-save-file = 保存文件
progress-translator-install-error = 安装阅读清单抓取器时出错
progress-migrate-start =
    { $count ->
        [one] 正在将 { $count } 份教学大纲迁移到分类笔记…
       *[other] 正在将 { $count } 份教学大纲迁移到分类笔记…
    }
progress-migrate-item = 正在迁移第 { $current } 份，共 { $total } 份…
progress-migrate-done =
    { $count ->
        [one] 已迁移 { $count } 份教学大纲
       *[other] 已迁移 { $count } 份教学大纲
    }
progress-migrate-empty-cleared =
    { $count ->
        [one] 已清除 { $count } 项空偏好设置
       *[other] 已清除 { $count } 项空偏好设置
    }
progress-migrate-not-found =
    { $count ->
        [one] 未找到 { $count } 个分类
       *[other] 未找到 { $count } 个分类
    }
progress-migrate-failed = { $count } 项失败
progress-migrate-remaining = 偏好设置中还剩 { $count } 项
reading-time-minutes = { $minutes } 分钟
reading-time-hours =
    { $hours ->
        [one] { $hours } 小时
       *[other] { $hours } 小时
    }
reading-time-hours-and-minutes =
    { $hours ->
        [one] { $hours } 小时 { $minutes } 分钟
       *[other] { $hours } 小时 { $minutes } 分钟
    }

# Explorer
explorer-configure = 配置
explorer-configure-display = 在主页显示
explorer-configure-reorder = 重新排序
explorer-configure-add-collection-hint = 右键点击任意分类即可添加到主页。
explorer-library-count = { $count } 个条目
explorer-nav-aria = 栏目
explorer-customize = 自定义
explorer-customize-done = 完成
explorer-menu-add-to-home = 添加到主页
explorer-menu-remove-from-home = 从主页移除
explorer-add-shelf = 添加书架
explorer-add-collection = 分类…
explorer-add-saved-search = 保存的检索…
explorer-shelf-upcoming-deadlines = 即将到来的阅读截止日期
explorer-shelf-upcoming-deadlines-desc = 本周到期，若无则显示一个月内的下一个截止日期。
explorer-shelf-pinned = Pinned
explorer-shelf-pinned-desc = Items and collections you’ve pinned for quick access.
explorer-go-to-reading-schedule = 前往阅读日程
explorer-go-to-my-annotations = 前往批注动态
explorer-shelf-watch-now = 立即观看
explorer-shelf-watch-now-desc = 本文献库中最新的视频。
explorer-shelf-listen-now = 立即收听
explorer-shelf-listen-now-desc = 本文献库中最新的音频。
explorer-shelf-recently-read = 最近阅读
explorer-shelf-recently-read-desc = 最近打开过的条目。
explorer-shelf-recently-added = 最近添加
explorer-shelf-recently-added-desc = 最近 { $days } 天内添加的条目。
explorer-recent-in-feed = 订阅源最近更新
explorer-recent-in-feed-desc = 订阅源中的最新条目。
explorer-recent-annotations = 最近批注
explorer-recent-annotations-desc = 最近做的高亮批注。
my-annotations-empty = 暂无批注
my-annotations-empty-color-filter = 没有与所选颜色匹配的批注
my-annotations-empty-tag-filter = 没有与所选标签匹配的批注
my-annotations-empty-filters = 没有与所选筛选条件匹配的批注
my-annotations-search-placeholder = 搜索摘录和批注
my-annotations-search-aria = 搜索批注
my-annotations-search-clear = 清除搜索
my-annotations-search-scope-aria = Search in
my-annotations-search-scope-both = Annotations and Full Text
my-annotations-search-scope-annotations = Annotations Only
my-annotations-search-scope-fulltext = Full Text Only
my-annotations-empty-search = 没有与此搜索匹配的批注
my-annotations-desc = Your highlights and notes across sources, in chronological order.
my-annotations-order-newest-last = Newest last
my-annotations-order-newest-last-title = Oldest at the top, newest at the bottom
my-annotations-order-newest-first = Newest first
my-annotations-order-newest-first-title = Newest at the top, oldest at the bottom
annotations-quote-order-menu = 排序批注
annotations-quote-order-location = 位置
annotations-quote-order-location-title = 按文档中的位置排序摘录
annotations-quote-order-date-added = 添加时间
annotations-quote-order-date-added-title = 按添加时间排序摘录（最早在前）
annotations-activity-gap-later =
    { $unit ->
        [day] { $count } 天后
        [week] { $count } 周后
        [month] { $count } 个月后
        [year] { $count } 年后
       *[other] 之后
    }
annotations-activity-gap-earlier =
    { $unit ->
        [day] { $count } 天前
        [week] { $count } 周前
        [month] { $count } 个月前
        [year] { $count } 年前
       *[other] 之前
    }
my-annotations-load-previous = Load previous
my-annotations-load-previous-loading = Loading…
my-annotations-end = Your first annotation
my-annotations-end-search = Start of results
my-annotations-open-in-reader = Open in reader
my-annotations-area-image = 区域批注图片
my-annotations-open-feed = 打开批注动态
my-annotations-isolated-for = { $title } 的批注
my-annotations-show-all-items = 显示所有条目的批注
my-annotations-timeline-aria = 批注时间线
my-annotations-timeline-untitled = 批注
my-annotations-timeline-gap = 月份之间的间隔
my-annotations-timeline-year-gap = 年份之间的间隔
my-annotations-timeline-collapse = 收起时间线
my-annotations-timeline-expand = 展开时间线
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
my-annotations-menu-color = 按颜色筛选
my-annotations-menu-color-clear = 清除颜色筛选
my-annotations-menu-tag = 按标签筛选
my-annotations-menu-tag-clear = 清除标签筛选
my-annotations-menu-tag-add = 添加标签
my-annotations-menu-tag-remove = 移除标签“{ $tag }”
my-annotations-color-swatch = { $color }
my-annotations-color-yellow = 黄色
my-annotations-color-light-yellow = 浅黄
my-annotations-color-red = 红色
my-annotations-color-green = 绿色
my-annotations-color-blue = 蓝色
my-annotations-color-purple = 紫色
my-annotations-color-magenta = 品红
my-annotations-color-orange = 橙色
my-annotations-color-gray = 灰色
my-annotations-menu-copy = Copy
my-annotations-menu-copy-desc = Applied when copying annotations from this feed.
my-annotations-copy-blockquote = Prefix with Markdown blockquotes (>)
my-annotations-copy-cite-key = Append Pandoc cite keys ({"[@…]"})
my-annotations-page = p. { $page }
my-annotations-stream-tags-aria = 标签
my-annotations-batch-aria = 批注批量操作
my-annotations-batch-selected =
    { $count ->
       *[other] 已选择 { $count } 项
    }
my-annotations-batch-select = 选择批注
my-annotations-batch-tag = 添加标签
my-annotations-batch-tag-placeholder = 标签名称
my-annotations-batch-tag-apply = 应用
my-annotations-batch-untag = 移除标签
my-annotations-batch-untag-empty = 所选批注没有标签
my-annotations-batch-untag-tag = 移除标签“{ $tag }”
my-annotations-batch-recolour = 重新着色
my-annotations-batch-recolour-swatch = 重新着色为 { $color }
my-annotations-batch-clear = 取消全部选择
my-annotations-related =
    { $count ->
        [one] { $count } 个相关条目
       *[other] { $count } 个相关条目
    }
my-annotations-layout-vertical = 纵向
my-annotations-layout-vertical-title = 封面与摘录纵向排列
my-annotations-layout-grid = 网格
my-annotations-layout-grid-title = 全宽封面与摘录墙
explorer-empty = 暂无内容
explorer-shelf-empty = 没有条目
explorer-move-up = 上移书架
explorer-move-down = 下移书架
explorer-remove-shelf = 移除书架

# Collection tree
tree-tooltip-reading-schedule = 阅读日程（自动管理）
tree-tooltip-auto-managed = 由 Zotero Syllabus 自动管理
tree-tooltip-syllabus = 教学大纲

# User guide sample items (created at tour time; not used as match keys)
tour-sample-reading-1 = 示例阅读：开始整理课程书单
tour-sample-reading-2 = 示例阅读：边读边批注
tour-sample-reading-3 = 示例阅读：规划下周阅读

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
curriculum-export = 导出
curriculum-export-pdf = PDF
curriculum-export-html = HTML
curriculum-dialog-save-html = 将课程地图另存为 HTML
curriculum-publish-confirm-title = 在线发布课程地图？
curriculum-publish-confirm-text = 这会将地图的快照（包括封面图片）上传到公开网址。附件文件不会上传。任何拥有链接的人都可以打开。
curriculum-unpublish-title = 取消发布课程地图？
curriculum-unpublish-confirm = 删除此课程地图的在线副本？公开链接将失效。
curriculum-unpublish-failed = 无法取消发布课程地图
curriculum-publish-status-button = 公开链接
publish-status-live = 公开链接已上线
select-collection-window =
    .title = Add collections / items
select-collection-title = Add collections / items
select-collection-dialog =
    .buttonlabelaccept = Select
    .buttonlabelextra1 = 嵌入另一个课程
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
curriculum-menu-add-to-curriculum = 添加到课程体系

item-curriculum-pane-multi-selected = Select a single item to see its curriculum links.
item-curriculum-pane-empty = Not part of any curriculum yet.
item-curriculum-pane-part-of = Part of
item-curriculum-pane-open-curriculum = Open in Curriculum
item-curriculum-pane-via-curriculum = Via { $name }
item-curriculum-pane-preceding = Pre-reading
item-curriculum-pane-following = Read after
item-curriculum-pane-untitled-item = Untitled item
