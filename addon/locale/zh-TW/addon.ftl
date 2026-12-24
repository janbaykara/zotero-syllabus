startup-begin = 附加元件載入中
startup-finish = 附加元件已就緒
enable-syllabus-title = 轉為教學大綱？
enable-syllabus-message = 將「{ $name }」轉為教學大綱？將在此分類中建立一份教學大綱筆記。
enable-subcollections-title = 由外掛管理課堂子分類？
enable-subcollections-message =
    開啟後，外掛將管理「{ $name }」下的子分類。這可能刪除或改寫你已有的子分類。

    具體行為：

    • 每個有指定閱讀的課堂會建立或沿用一個子分類，並依教學大綱重新命名（例如「課堂 1: 標題」）。

    • 沒有指定閱讀的課堂不會獲得資料夾。這些課堂的既有資料夾會被刪除。

    • 不是課堂資料夾、且自身沒有教學大綱筆記的子分類會被刪除。條目不會從文獻庫中刪除，仍留在父分類中。

    • 每個課堂資料夾中的條目會依教學大綱筆記重寫。資料夾中多餘的條目只會從該資料夾移除。

    • 從教學大綱中刪除某個課堂時，對應的子分類也會被刪除。

    • 如果你刪除了仍有指定閱讀的課堂資料夾，外掛會再建立回來。

    之後關閉此選項將停止管理資料夾，已有資料夾會保留。

    要繼續嗎？
enable-reading-schedule-collection-title = 產生「閱讀日程」分類？
enable-reading-schedule-collection-message =
    開啟後，將在「我的文獻庫」中建立頂層「閱讀日程」分類，並為每個閱讀日期（從 10 天前起）各建一個子分類。

    具體行為：

    • 日期資料夾會根據教學大綱自動建立、重新命名並填入條目。

    • 這些資料夾中的條目會依日程重寫。多餘條目只會從資料夾中移除，不會從文獻庫刪除。

    • 在此設定開啟期間，若你刪除該分類或某個日期資料夾，外掛會重新建立。

    • 群組文獻庫中的教學大綱不會納入（條目不能跨庫）。

    之後關閉此選項將刪除「閱讀日程」分類及其日期子分類。教學大綱中的條目會保留。

    要繼續嗎？
disable-reading-schedule-collection-title = 刪除「閱讀日程」分類？
disable-reading-schedule-collection-message =
    關閉後將刪除由外掛管理的「閱讀日程」分類及其日期子分類。

    條目不會從文獻庫中刪除，仍留在原教學大綱分類中。

    要繼續嗎？
prefs-title = Zotero Syllabus
prefs-table-title = 標題
prefs-table-detail = 詳情
tabpanel-lib-tab-label = 文獻庫分頁
tabpanel-reader-tab-label = 閱讀器分頁
menu-toggle-bibliography = 切換參考文獻
managed-folder-banner-title = 由外掛管理的資料夾
managed-folder-banner-class =
    請勿在此新增或移除條目。此課堂資料夾會與教學大綱同步，手動變更會被覆寫。
managed-folder-banner-schedule =
    請勿在此新增或移除條目。此閱讀日程資料夾會與各教學大綱同步，手動變更會被覆寫。
managed-folder-banner-pinned =
    Don’t add or remove items here. This folder mirrors items you’ve pinned; pin or unpin elsewhere to change membership.
menuHelp-openUserGuide = 開啟 Zotero Syllabus 使用指南
menuHelp-openDocumentation = Zotero Syllabus 文件
menuHelp-openDiscord = Discord
menuHelp-openIssues = GitHub Issues
menuHelp-openReddit = Reddit
menuHelp-openForum = Zotero Forum
userGuide-start-title = 歡迎使用 Zotero Syllabus
userGuide-start-desc =
    Two ways to use a collection: Syllabus structures a course by class or week; Gallery is a reading list with covers and your own order — no classes required. Home, due dates, and an annotation feed sit alongside.
userGuide-start-close = 以後再說
userGuide-exit = 結束導覽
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
userGuide-collection-title = 從分類開始
userGuide-collection-desc =
    教學大綱建立在分類上。我們將開啟一個「Syllabus Tour」練習分類，並放入幾篇範例閱讀。
userGuide-gallery-vs-syllabus-title = Gallery vs Syllabus
userGuide-gallery-vs-syllabus-desc =
    Same collection, two toolbar views. Gallery browses it as a reading list (covers and your own order). Syllabus organizes it by class or week for a course — after Turn into Syllabus. You can switch anytime; this tour continues with Syllabus.
userGuide-syllabusButton-title = 轉為教學大綱
userGuide-syllabusButton-desc =
    在條目工具列點選「轉為教學大綱」，將此分類轉為課程大綱。本指南會自動切換過去。
userGuide-addClass-title = 新增課堂
userGuide-addClass-desc =
    課堂（或週次 / 單元——稍後可改名）是教學大綱的分節。先新增一個開始。
userGuide-assign-title = 指派閱讀
userGuide-assign-desc =
    將條目拖入課堂，或右鍵 → 指派到課堂。未指派的條目會留在「延伸閱讀」中。
userGuide-itemPane-title = 在條目面板中編輯
userGuide-itemPane-desc =
    選取一篇閱讀，即可在「閱讀作業」區域設定課堂編號、優先順序、說明和完成狀態。
userGuide-readingDate-title = 設定課堂截止日期
userGuide-readingDate-desc =
    每個課堂都可以設定閱讀日期。點選「下一步」後我們會為第 1 課設定一個日期，然後你可以開啟閱讀日程。
userGuide-readingSchedule-title = 開啟閱讀日程
userGuide-readingSchedule-desc =
    「閱讀日程」會彙整各教學大綱中帶截止日期的課堂。下一步將開啟它，方便查看接下來的安排。
userGuide-readingSchedule-light-title = Open Reading Schedule
userGuide-readingSchedule-light-desc =
    The Reading Schedule tab gathers class due dates across your syllabi. Next opens it from the tab bar.
userGuide-home-title = Home view
userGuide-home-desc =
    Open Home from the tab bar for shelves of pinned items, recently read, and upcoming deadlines in your library. Next opens it.
userGuide-subcollections-title = 選用：課堂資料夾
userGuide-subcollections-desc =
    需要按課堂鏡像資料夾嗎？在設定中啟用「課堂子分類」。除非希望外掛管理子資料夾，否則請保持關閉。
userGuide-finish-title = 準備就緒
userGuide-finish-desc =
    可隨時透過「說明 → 開啟 Zotero Syllabus 使用指南」重新開啟本教學。祝學習順利！
userGuide-finish-community =
    Questions, bugs, or ideas? Join the conversation:
userGuide-link-discord = Discord
userGuide-link-issues = GitHub Issues
userGuide-link-forum = Zotero Forum
userGuide-link-reddit = Reddit
userGuide-finish-prefs-title = You’re set
userGuide-finish-prefs-desc =
    Turn views on or off anytime in Preferences → Zotero Syllabus → Views. You can reopen this tour from Help.
userGuide-empty-title = 按課堂組織此分類
userGuide-empty-desc =
    為每週或每節課新增課堂，然後指派閱讀。也可以先跟隨簡短引導教學。
userGuide-empty-tour = 開始教學

# Shared
app-name = Zotero Syllabus
this-collection = 此分類
untitled = 未命名
nav-back = 返回
nav-previous = 上一步
nav-next = 下一步

# View tabs / toolbar
view-tab-checklist = 清單
view-tab-checklist-tooltip = 以清單檢視顯示
view-tab-syllabus = 教學大綱
view-tab-syllabus-tooltip = 以教學大綱檢視顯示
view-tab-create-syllabus = 轉為教學大綱
view-tab-create-syllabus-tooltip = 將此分類轉為教學大綱
view-tab-table = 表格
view-tab-table-tooltip = 以表格檢視顯示
view-tab-gallery = 圖庫
view-tab-gallery-tooltip = 以圖庫檢視顯示
view-tab-explorer = Home
toolbar-home-open = Open Home
view-tab-reading-schedule = 閱讀日程
reading-schedule-desc = Class due dates across your syllabi, so you can see what’s next.
view-tab-my-annotations = Annotations
toolbar-my-annotations-open = Open Annotation Feed
toolbar-reading-schedule-review = 查看閱讀日程
toolbar-reading-schedule-open = 開啟閱讀日程

# Context menus
menu-set-priority = 設定作業優先順序
menu-none = （無）
menu-assign-to-class = 指派到課堂
menu-no-collection = （未選取分類）
menu-class-label = { $nomenclature } { $number }
menu-add-to-new-class = 新增到新{ $nomenclature } { $number }
menu-search-classes = 搜尋課堂…
menu-set-reading-status = 設定閱讀狀態
status-done = 已完成
status-not-done = 未完成

# Syllabus page
page-toc-title = 目錄
placeholder-add-title = 新增標題…
page-density-cycle = 切換到{ $next }
page-density-row = 列
page-density-standard = 標準
page-density-expanded = 展開
page-reader-enable = 啟用核取方塊
page-reader-disable = 關閉核取方塊
page-export = 匯出教學大綱檔案
page-import = 匯入教學大綱檔案
page-edit-settings = 編輯教學大綱設定
page-lock = 鎖定教學大綱
page-unlock = 解鎖教學大綱
page-lock-search = 搜尋時已鎖定
page-view-options-aria = Syllabus view options
page-view-checkboxes = 顯示核取方塊
page-view-notes = 顯示筆記
page-print = 將教學大綱另存為 PDF、Word、Markdown 或 HTML
page-save-pdf = PDF
page-save-word = Word
page-save-markdown = Markdown
page-save-html = HTML
page-publish = Publish online…
print-notes-excluded = 課堂筆記保持私密，不會被包含在內。
placeholder-course-code = 課程代碼
placeholder-institution = 院校
placeholder-add-description = 新增描述…
page-add-class = 新增{ $nomenclature } { $number }
page-drop-import-file = 拖放檔案以加入此收藏集
further-reading-heading = 延伸閱讀
sort-label = 排序
further-reading-sort-aria = 排序延伸閱讀
further-reading-add-readings-aria = Add items to further reading
sort-by-title = 標題
sort-by-creator = 建立者
sort-by-date = 日期
further-reading-empty-desc = 此部分中的條目尚未指派到任何課堂。
unnumbered-add-readings-aria = Add items to the unnumbered section
unnumbered-add-note-aria = 新增筆記到無編號區段
unnumbered-dropzone-hint = Drag items here
further-reading-dropzone-hint = Drag items to { further-reading-heading }
toc-empty = 暫無課堂
placeholder-url = https://
links-delete = 刪除連結
links-edit = 編輯連結
links-add = 新增連結
bibliography-heading = 參考文獻

# Class groups / cards
mark-done = 標記為已完成
mark-not-done = 標記為未完成
class-due-date-label = 截止日期：
class-reset-sort = 重設排序
class-move-up = 上移{ $nomenclature }
class-move-down = 下移{ $nomenclature }
class-delete = 刪除{ $nomenclature }
class-insert-here = 在此新增{ $nomenclature }
class-dropzone-hint = 將條目拖到{ $nomenclature } { $number }
class-add-readings = Add items
class-add-readings-aria = Add items to { $nomenclature } { $number }
class-add-note = 新增筆記
class-add-section = 新增小節
class-add-section-aria = 新增小節至 { $nomenclature } { $number }
class-section-title-placeholder = 小節標題
class-section-description-placeholder = 新增小節說明…
class-section-delete = 移除小節
class-section-delete-aria = 移除小節並將其項目移到該堂課
class-section-move-up = 上移小節
class-section-move-down = 下移小節
class-section-dropzone-hint = 將項目拖到此處
class-note-priority = 課堂筆記
class-note-open = 開啟筆記
due-date-clear = 清除截止日期
due-date-add = 新增截止日期
placeholder-select-date = 選取日期
item-in-publication = 載於 { $name }
attachment-url = URL
attachment-pdf = PDF
attachment-snapshot = 快照
attachment-epub = EPUB
attachment-html = HTML
attachment-doc = DOC
attachment-txt = TXT
attachment-zip = ZIP
attachment-file = 檔案
attachment-view = 檢視
attachment-open = 開啟 { $label }
assignment-duplicate = 建立重複作業
assignment-duplicate-label = 重複
assignment-edit-instructions = 編輯閱讀說明
assignment-edit-instructions-label = 說明
assignment-unassign-class = 從課堂中移除
assignment-unassign-syllabus = 從教學大綱中移除
assignment-unassign-label = 取消指派
priority-set-to = 將優先順序設為 { $name }
priority-clear = 清除優先順序
priority-none = 無優先順序
youtube-play = 在 YouTube 上播放 { $title }

# Item pane
item-pane-not-found = 找不到條目
item-pane-none-selected = 未選取條目
item-pane-n-selected = 已選取 { $count } 個條目
item-pane-current-view = 目前檢視
item-pane-also-assigned = 同時指派到
item-pane-assignment-n = 作業 #{ $number }
item-pane-assignment-for = 用於 { $title }
item-pane-due = 截止 { $date }
item-pane-reference-material = 參考資料
item-pane-class-named = { $nomenclature } { $number }：{ $title }
item-pane-mark-done = 標記完成
placeholder-class-number = 例如 1、2、3…
field-priority = 優先順序
field-instructions = 說明
placeholder-instructions = 為此作業新增說明…
assignment-delete = 刪除作業
item-pane-select-collection = 選取一個分類以檢視教學大綱作業
item-pane-add-to-class = 新增到課堂…
item-pane-create-assignment = 建立作業
item-pane-show-in-syllabus = Show in syllabus
add-to-class-window-title = 新增到課堂
add-to-class-search = 搜尋課程大綱和課堂
add-to-class-empty = 沒有符合的課堂
add-to-class-no-syllabi = 請先將一個收藏集轉為課程大綱，才能把閱讀指定到課堂。
add-to-class-syllabus-in-library = { $syllabus }（{ $library }）
add-to-class-choose-syllabus = 選擇課程大綱
add-to-class-choose-class = 選擇課堂
add-to-class-search-link = 搜尋…
add-to-class-back = 返回
add-to-class-cancel = 取消

# Settings
settings-title = 教學大綱設定
settings-window-title = { $name } 的設定
settings-view = View
settings-view-desc = Density and checkboxes for this syllabus.
settings-density = Density
settings-file = Move or copy this syllabus
settings-file-desc = Use Zotero’s built-in RDF export and import — not a separate .syllabus file.
settings-file-zotero-rdf = To move a syllabus between libraries or machines: select the collection → File → Export Library… (or right-click → Export Collection…) as Zotero RDF, then File → Import… in the destination library. Syllabus structure travels with the collection note. Do not use a bespoke .syllabus file.
settings-back = 返回教學大綱檢視
settings-nomenclature = 稱謂
settings-nomenclature-desc = 選擇用於指稱各次課的用語（例如「週」「課堂」「單元」「節」）。
settings-singular = 單數形式
settings-nomenclature-placeholder = 例如：週、課堂、單元、節
settings-plural-label = 複數形式：
settings-subcollections = 課堂子分類
settings-subcollections-desc = 啟用後，每個有指定閱讀的課堂會在此分類下擁有一個資料夾。
settings-subcollections-checkbox = 建立子分類？
settings-bib-style = 參考文獻樣式
settings-bib-style-desc = 為文獻引用選擇 CSL（Citation Style Language）樣式。
settings-citation-style = 引用樣式
settings-user-default = 使用者預設
settings-user-default-named = 使用者預設：{ $name }
settings-priorities = 優先順序
settings-priorities-desc = 自訂本教學大綱的優先順序名稱、顏色與排序。
settings-priorities-global-title = 全域預設優先順序
settings-priorities-global-desc = 新建教學大綱會複製這些優先順序。既有大綱保留各自清單。
settings-priorities-global-link = 編輯全域預設…
settings-priorities-global-done = 完成
settings-priorities-global-reset = 重設為內建預設
settings-priorities-set-global = 設為全域預設
settings-priorities-set-global-confirm-title = 設為全域預設？
settings-priorities-set-global-confirm-message =
    這將以本教學大綱的優先順序取代你的全域預設優先順序。新建教學大綱會複製這些名稱、顏色與順序。既有大綱不會改變。
settings-priorities-set-global-done = 已儲存為新建教學大綱的全域預設
settings-priorities-reset-global = 重設為全域預設
settings-priorities-reset-global-confirm-title = 重設為全域預設？
settings-priorities-reset-global-confirm-message =
    這會以全域預設優先順序取代此教學大綱的優先順序。使用不在全域清單中之優先順序的閱讀需要移動或清除。
settings-priorities-reset-global-done = 已將優先順序重設為全域預設
settings-add-priority = 新增優先順序
settings-add-priority-button = 新增優先順序
settings-new-priority-name = 新優先順序
settings-priority-move-up = 上移
settings-priority-move-down = 下移
settings-priority-color = 優先順序顏色
settings-priority-name-placeholder = 優先順序名稱
settings-priority-delete = 刪除優先順序
settings-priority-delete-title = 刪除優先順序？
settings-priority-delete-message =
    { $count ->
        [one] 有 { $count } 篇閱讀使用「{ $name }」。刪除此優先順序前請選擇如何處理。
       *[other] 有 { $count } 篇閱讀使用「{ $name }」。刪除此優先順序前請選擇如何處理。
    }
settings-priority-delete-migrate-label = 將閱讀移至
settings-priority-delete-migrate = 移動並刪除
settings-priority-delete-clear = 清除優先順序
settings-priority-delete-cancel = 取消
settings-priority-name-label = 名稱
settings-priority-preview = 預覽：
priority-default-course-info = 課程資訊
priority-default-essential = 必讀
priority-default-recommended = 推薦
priority-default-optional = 選讀

# Gallery
gallery-pinned-header =
    Items you’ve pinned for quick access. Pin or unpin from an item’s context menu or the Reading Schedule. Collections you pin stay on Home and Reading Schedule, not in this folder.
gallery-add-readings-aria = Add items to this collection
gallery-add-items = Add items
gallery-empty-filtered = 沒有相符的條目。
gallery-empty = 此分類中沒有條目。
gallery-empty-title = Start a reading list
gallery-empty-desc =
    Add papers, books, or articles to this collection. Choose Reading order in the sort menu to arrange them, and optionally add a short description under the title.
gallery-untagged = 無標籤
gallery-untagged-desc = 此部分中的條目沒有標籤。
gallery-uncredited = 無建立者
gallery-uncredited-desc = 此部分中的條目沒有建立者。
gallery-empty-subcollections = 此分類中沒有子分類或條目。
gallery-unnumbered = 未編號
gallery-unnumbered-desc = 已指派但沒有課堂編號。
gallery-sort-auto = 自動
gallery-sort-auto-title = Automatic order (reading order when set, otherwise collection order)
gallery-sort-auto-title-syllabus = Automatic order (reading order, then class, then collection)
gallery-sort-az = A–Z
gallery-sort-az-title = 按 A–Z 排序
gallery-sort-date = 出版
gallery-sort-date-title = 按出版日期排序（最新優先）
gallery-sort-date-added = 新增
gallery-sort-date-added-title = 按新增日期排序（最新優先）
gallery-sort-personal-order = 閱讀順序
gallery-sort-personal-order-title = 個人閱讀順序（拖曳重排）
gallery-personal-order-unordered = 未排序
gallery-personal-order-unordered-empty = Drag items here to remove them from your reading order
gallery-personal-order-landing-label = Reading order
gallery-personal-order-landing-empty = Drag items here to set your reading order
personal-reading-order-menu-add = 新增到文集閱讀順序
personal-reading-order-menu-remove = 從文集閱讀順序移除
gallery-sort-last-read = Last Read
gallery-sort-last-read-title = Sort by last read (most recent first)
gallery-group-none = 無
gallery-group-none-title = 不分組
gallery-group-auto = 自動
gallery-group-auto-title = 自動分組
gallery-group-type = 類型
gallery-group-type-title = 按條目類型分組
gallery-group-creator = 建立者
gallery-group-creator-title = 按建立者分組
gallery-group-tags = 標籤
gallery-group-tags-title = 按標籤分組
gallery-include-automatic-tags = 包含自動標籤
gallery-include-automatic-tags-title = 包含 Zotero 根據關鍵字與主題詞自動新增的標籤
gallery-group-subcollections = 子分類
gallery-group-subcollections-title = 按子分類分組
gallery-group-classes = 課堂
gallery-group-classes-title = 按課堂分組
gallery-layout-cover = 封面
gallery-layout-cover-title = 封面圖
gallery-layout-card = 卡片
gallery-layout-card-title = Reading cards
gallery-layout-annotations = 註解
gallery-layout-annotations-title = 含全部註解的封面
gallery-annotations-empty = 沒有註解
gallery-annotations-none-heading = 沒有註解
gallery-preview-none-heading = 無預覽
gallery-annotations-show-empty = 顯示沒有註解的項目
gallery-layout-magazine = 預覽
gallery-layout-magazine-title = 封面與摘錄預覽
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
gallery-note-add = 新增個人筆記
gallery-note-edit = 編輯個人筆記
gallery-note-remove = 移除個人筆記
gallery-note-label = 個人筆記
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
magazine-shelf-watch = 觀看
magazine-shelf-watch-title = 最近新增的影片
magazine-shelf-listen = 收聽
magazine-shelf-listen-title = 最近新增的音訊
magazine-highlights = 螢光標註
magazine-blurb-open = 在閱讀器中開啟此摘錄
gallery-options-aria = 圖庫檢視選項
gallery-options-title = 檢視選項
gallery-menu-view = 檢視
gallery-menu-sort = 排序
gallery-menu-group = 分組方式
gallery-menu-type-size = 文字大小
gallery-type-small = 小
gallery-type-small-title = 較小的預覽文字
gallery-type-large = 大
gallery-type-large-title = 較大的預覽文字
gallery-in-this-collection = 本收藏集中
gallery-open-collection = 前往{ $name }
gallery-groups-nav-aria = 分組
gallery-group-jump = 顯示{ $name }
gallery-prefs-summary = { $layout } / { $sort } / { $group }
gallery-page-of = 第 { $page } 頁，共 { $total } 頁
gallery-save-globally = 儲存為預設
gallery-save-globally-title = 將此選項儲存為所有收藏的預設設定
gallery-save-globally-active-title = 此收藏的設定與預設不同。點一下以儲存為預設。
galleryTour-settings-title = 圖庫選項
galleryTour-settings-desc =
    Gallery is your reading-list view for this collection (separate from Syllabus classes). Open the menu in the corner to switch layout, sort, and grouping — we’ll walk through the layouts.
galleryTour-cover-title = 封面檢視
galleryTour-cover-desc =
    封面將每筆項目顯示為封面圖——書籍、論文與網頁一目了然。
galleryTour-magazine-title = 預覽檢視
galleryTour-magazine-desc =
    預覽在封面旁顯示摘錄，版面與註記相同，只是摘錄而非螢光標記。沒有預覽的條目排成封面列。
galleryTour-card-title = 卡片檢視
galleryTour-card-desc =
    Cards show title, creators, and notes in a reading column. Here they’re grouped by item type so similar items sit together.
galleryTour-choose-title = 選擇預設版面
galleryTour-choose-desc =
    圖庫應以哪種版面開啟？之後可在 Zotero Syllabus 偏好設定中更改，或使用「儲存為預設」。
galleryTour-skip = 略過

# Reading schedule
schedule-edit-settings = 編輯閱讀日程設定
schedule-empty-title = 尚未安排閱讀
schedule-empty-desc = 為課堂新增閱讀日期即可在此查看。
schedule-this-week = 本週
schedule-next-week = 下週
schedule-settings-title = 閱讀日程設定
schedule-settings-library = 文獻庫分類
schedule-settings-checkbox = 產生「閱讀日程」分類？
schedule-apply-to-pinned = 套用至 Pinned
schedule-day-managed-banner = 由各教學大綱自動管理。此處的變更會被覆寫。
schedule-day-empty = 當天沒有安排閱讀。
schedule-window-empty = 日程範圍內尚無閱讀。為課堂新增閱讀日期即可在此查看。
schedule-no-dates = 無日期
schedule-class-named = { $nomenclature } { $number }：{ $name }
schedule-of-collection = 於 { $name }
schedule-of-collection-in-library = 於 { $collection }（{ $library }）
schedule-open-syllabus = 開啟 { $title } 的教學大綱
class-folder-managed-banner = 由此教學大綱自動管理。此資料夾中的變更會被覆寫。

# Pinned (Reading Schedule)
pinned-section-heading = Pinned
pinned-hide = 隱藏
pinned-show = 顯示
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
column-reading-instructions = 閱讀說明
column-status = 狀態
column-reading-time = 閱讀時間
column-syllabus-info = 教學大綱課堂 / 作業
column-syllabus-priority = 教學大綱優先順序
column-personal-reading-order = 個人閱讀順序
column-class-hash = #{ $number }

# Progress / dialogs
dialog-save-export = 儲存教學大綱匯出
progress-import-success-title = 匯入成功
progress-import-success-text = 已成功匯入並合併教學大綱中繼資料
progress-import-error-title = 匯入錯誤
progress-import-bad-file = 請拖放 .syllabus 檔案
progress-print-preparing = 正在準備教學大綱…
progress-print-failed = 無法儲存教學大綱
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
dialog-save-pdf = 儲存教學大綱 PDF
file-filter-pdf = PDF
dialog-save-word = 將教學大綱另存為 Word
file-filter-word = Word
dialog-save-markdown = 將教學大綱另存為 Markdown
file-filter-markdown = Markdown
dialog-save-html = 將教學大綱另存為 HTML
file-filter-html = HTML
progress-saving-pdf = 正在儲存 PDF…
dialog-save-file = 儲存檔案
progress-translator-install-error = 安裝閱讀清單擷取器時發生錯誤
progress-migrate-start =
    { $count ->
        [one] 正在將 { $count } 份教學大綱遷移到分類筆記…
       *[other] 正在將 { $count } 份教學大綱遷移到分類筆記…
    }
progress-migrate-item = 正在遷移第 { $current } 份，共 { $total } 份…
progress-migrate-done =
    { $count ->
        [one] 已遷移 { $count } 份教學大綱
       *[other] 已遷移 { $count } 份教學大綱
    }
progress-migrate-empty-cleared =
    { $count ->
        [one] 已清除 { $count } 項空偏好設定
       *[other] 已清除 { $count } 項空偏好設定
    }
progress-migrate-not-found =
    { $count ->
        [one] 找不到 { $count } 個分類
       *[other] 找不到 { $count } 個分類
    }
progress-migrate-failed = { $count } 項失敗
progress-migrate-remaining = 偏好設定中還剩 { $count } 項
reading-time-minutes = { $minutes } 分鐘
reading-time-hours =
    { $hours ->
        [one] { $hours } 小時
       *[other] { $hours } 小時
    }
reading-time-hours-and-minutes =
    { $hours ->
        [one] { $hours } 小時 { $minutes } 分鐘
       *[other] { $hours } 小時 { $minutes } 分鐘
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
explorer-menu-add-to-home = 新增至首頁
explorer-menu-remove-from-home = 從首頁移除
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
my-annotations-empty-color-filter = 沒有符合所選顏色的註解
my-annotations-empty-tag-filter = 沒有符合所選標籤的註解
my-annotations-empty-filters = 沒有符合所選篩選條件的註解
my-annotations-search-placeholder = 搜尋摘錄和註解
my-annotations-search-aria = 搜尋註解
my-annotations-search-clear = 清除搜尋
my-annotations-search-scope-aria = Search in
my-annotations-search-scope-both = Annotations and Full Text
my-annotations-search-scope-annotations = Annotations Only
my-annotations-search-scope-fulltext = Full Text Only
my-annotations-empty-search = 沒有符合此搜尋的註解
my-annotations-desc = Your highlights and notes across sources, in chronological order.
my-annotations-order-newest-last = Newest last
my-annotations-order-newest-last-title = Oldest at the top, newest at the bottom
my-annotations-order-newest-first = Newest first
my-annotations-order-newest-first-title = Newest at the top, oldest at the bottom
annotations-quote-order-menu = 排序註解
annotations-quote-order-location = 位置
annotations-quote-order-location-title = 依文件中的位置排序引文
annotations-quote-order-date-added = 新增時間
annotations-quote-order-date-added-title = 依新增時間排序引文（最早在前）
annotations-activity-gap-later =
    { $unit ->
        [day] { $count } 天後
        [week] { $count } 週後
        [month] { $count } 個月後
        [year] { $count } 年後
       *[other] 之後
    }
annotations-activity-gap-earlier =
    { $unit ->
        [day] { $count } 天前
        [week] { $count } 週前
        [month] { $count } 個月前
        [year] { $count } 年前
       *[other] 之前
    }
my-annotations-load-previous = Load previous
my-annotations-load-previous-loading = Loading…
my-annotations-end = Your first annotation
my-annotations-end-search = Start of results
my-annotations-open-in-reader = Open in reader
my-annotations-area-image = 區域註解圖片
my-annotations-open-feed = 開啟註解動態
my-annotations-isolated-for = { $title } 的註解
my-annotations-show-all-items = 顯示所有條目的註解
my-annotations-timeline-aria = 註解時間軸
my-annotations-timeline-untitled = 註解
my-annotations-timeline-gap = 月份之間的間隔
my-annotations-timeline-year-gap = 年份之間的間隔
my-annotations-timeline-collapse = 收合時間軸
my-annotations-timeline-expand = 展開時間軸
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
my-annotations-menu-color = 依顏色篩選
my-annotations-menu-color-clear = 清除顏色篩選
my-annotations-menu-tag = 依標籤篩選
my-annotations-menu-tag-clear = 清除標籤篩選
my-annotations-menu-tag-add = 新增標籤
my-annotations-menu-tag-remove = 移除標籤「{ $tag }」
my-annotations-color-swatch = { $color }
my-annotations-color-yellow = 黃色
my-annotations-color-light-yellow = 淺黃
my-annotations-color-red = 紅色
my-annotations-color-green = 綠色
my-annotations-color-blue = 藍色
my-annotations-color-purple = 紫色
my-annotations-color-magenta = 洋紅
my-annotations-color-orange = 橙色
my-annotations-color-gray = 灰色
my-annotations-menu-copy = Copy
my-annotations-menu-copy-desc = Applied when copying annotations from this feed.
my-annotations-copy-blockquote = Prefix with Markdown blockquotes (>)
my-annotations-copy-cite-key = Append Pandoc cite keys ({"[@…]"})
my-annotations-page = p. { $page }
my-annotations-stream-tags-aria = 標籤
my-annotations-batch-aria = 註解批次操作
my-annotations-batch-selected =
    { $count ->
       *[other] 已選取 { $count } 項
    }
my-annotations-batch-select = 選取註解
my-annotations-batch-tag = 加上標籤
my-annotations-batch-tag-placeholder = 標籤名稱
my-annotations-batch-tag-apply = 套用
my-annotations-batch-untag = 移除標籤
my-annotations-batch-untag-empty = 所選註解沒有標籤
my-annotations-batch-untag-tag = 移除標籤「{ $tag }」
my-annotations-batch-recolour = 重新上色
my-annotations-batch-recolour-swatch = 重新上色為 { $color }
my-annotations-batch-clear = 取消全部選取
my-annotations-related =
    { $count ->
        [one] { $count } 個相關條目
       *[other] { $count } 個相關條目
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
tree-tooltip-reading-schedule = 閱讀日程（自動管理）
tree-tooltip-auto-managed = 由 Zotero Syllabus 自動管理
tree-tooltip-syllabus = 教學大綱

# User guide sample items (created at tour time; not used as match keys)
tour-sample-reading-1 = 範例閱讀：開始整理課程書單
tour-sample-reading-2 = 範例閱讀：邊讀邊批註
tour-sample-reading-3 = 範例閱讀：規劃下週閱讀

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
curriculum-export = 匯出
curriculum-export-pdf = PDF
curriculum-export-html = HTML
curriculum-dialog-save-html = 將課程地圖另存為 HTML
curriculum-publish-confirm-title = 線上發布課程地圖？
curriculum-publish-confirm-text = 這會將地圖的快照（包括封面圖片）上傳到公開網址。附件檔案不會上傳。任何擁有連結的人都可以開啟。
curriculum-unpublish-title = 取消發布課程地圖？
curriculum-unpublish-confirm = 刪除此課程地圖的線上副本？公開連結將失效。
curriculum-unpublish-failed = 無法取消發布課程地圖
curriculum-publish-status-button = 公開連結
publish-status-live = 公開連結已上線
select-collection-window =
    .title = Add collections / items
select-collection-title = Add collections / items
select-collection-dialog =
    .buttonlabelaccept = Select
    .buttonlabelextra1 = 嵌入另一個課程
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
curriculum-menu-add-to-curriculum = 新增至課程體系

item-curriculum-pane-multi-selected = Select a single item to see its curriculum links.
item-curriculum-pane-empty = Not part of any curriculum yet.
item-curriculum-pane-part-of = Part of
item-curriculum-pane-open-curriculum = Open in Curriculum
item-curriculum-pane-via-curriculum = Via { $name }
item-curriculum-pane-preceding = Pre-reading
item-curriculum-pane-following = Read after
item-curriculum-pane-untitled-item = Untitled item
