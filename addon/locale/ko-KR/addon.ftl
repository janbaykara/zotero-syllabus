startup-begin = 부가 기능을 불러오는 중
startup-finish = 부가 기능을 사용할 준비가 되었습니다
enable-syllabus-title = 강의계획서로 전환할까요?
enable-syllabus-message = “{ $name }”을(를) 강의계획서로 전환할까요? 이 컬렉션에 강의계획서 노트가 저장됩니다.
enable-subcollections-title = 수업 하위 컬렉션을 관리할까요?
enable-subcollections-message =
    이 설정을 켜면 플러그인이 “{ $name }” 아래의 하위 컬렉션을 관리합니다. 이미 있는 폴더가 삭제되거나 다시 쓰일 수 있습니다.

    동작:

    • 과제가 있는 수업마다 폴더가 만들어지거나 가져와지며, 강의계획서에 맞게 이름이 바뀝니다(예: “수업 1: 제목”).

    • 과제가 없는 수업에는 폴더가 만들어지지 않습니다. 그런 수업의 기존 폴더는 삭제됩니다.

    • 그러한 수업 폴더가 아니고 자체 강의계획서 노트도 없는 하위 컬렉션은 삭제됩니다. 항목은 라이브러리에서 삭제되지 않으며 상위 컬렉션에 남습니다.

    • 각 수업 폴더의 항목은 강의계획서 노트에서 덮어씁니다. 폴더에 있는 여분 항목은 해당 폴더에서만 제거됩니다.

    • 강의계획서에서 수업을 제거하면 해당 수업 폴더가 삭제됩니다.

    • 아직 과제가 있는 수업 폴더를 삭제하면 플러그인이 다시 만듭니다.

    나중에 끄면 폴더 관리가 중단되며, 기존 폴더는 그대로 둡니다.

    계속할까요?
enable-reading-schedule-collection-title = “읽기 일정” 컬렉션을 생성할까요?
enable-reading-schedule-collection-message =
    이 설정을 켜면 내 라이브러리에 최상위 “읽기 일정” 컬렉션이 만들어지고, 각 읽기 날짜(10일 전부터)마다 폴더가 생깁니다.

    동작:

    • 날짜 폴더는 강의계획서에서 자동으로 만들고, 이름을 바꾸며, 채웁니다.

    • 해당 폴더의 항목은 일정에서 덮어씁니다. 여분 항목은 폴더에서만 제거되며 라이브러리에서는 삭제되지 않습니다.

    • 이 설정이 켜져 있는 동안 컬렉션이나 날짜 폴더를 삭제하면 플러그인이 다시 만듭니다.

    • 그룹 라이브러리의 강의계획서는 포함되지 않습니다(항목은 라이브러리를 넘나들 수 없습니다).

    나중에 끄면 “읽기 일정” 컬렉션과 날짜 폴더가 삭제됩니다. 강의계획서의 항목은 그대로 남습니다.

    계속할까요?
disable-reading-schedule-collection-title = “읽기 일정” 컬렉션을 제거할까요?
disable-reading-schedule-collection-message =
    이 설정을 끄면 관리되는 “읽기 일정” 컬렉션과 날짜 폴더가 삭제됩니다.

    항목은 라이브러리에서 삭제되지 않으며 원래 강의계획서 컬렉션에 남습니다.

    계속할까요?
prefs-title = Zotero Syllabus
prefs-table-title = 제목
prefs-table-detail = 세부 정보
tabpanel-lib-tab-label = 라이브러리 탭
tabpanel-reader-tab-label = 리더 탭
menu-toggle-bibliography = 참고문헌 표시 전환
managed-folder-banner-title = 자동 관리 폴더
managed-folder-banner-class =
    여기에 항목을 추가하거나 제거하지 마세요. 이 수업 폴더는 강의계획서와 동기화되며, 수동 편집은 덮어쓰입니다.
managed-folder-banner-schedule =
    여기에 항목을 추가하거나 제거하지 마세요. 이 읽기 일정 폴더는 강의계획서와 동기화되며, 수동 편집은 덮어쓰입니다.
managed-folder-banner-pinned =
    Don’t add or remove items here. This folder mirrors items you’ve pinned; pin or unpin elsewhere to change membership.
menuHelp-openUserGuide = Zotero Syllabus 사용자 가이드 열기
menuHelp-openDocumentation = Zotero Syllabus 문서
menuHelp-openDiscord = Discord
menuHelp-openIssues = GitHub Issues
menuHelp-openReddit = Reddit
menuHelp-openForum = Zotero Forum
userGuide-start-title = Zotero Syllabus에 오신 것을 환영합니다
userGuide-start-desc =
    Two ways to use a collection: Syllabus structures a course by class or week; Gallery is a reading list with covers and your own order — no classes required. Home, due dates, and an annotation feed sit alongside.
userGuide-start-close = 나중에 알림
userGuide-exit = 둘러보기 종료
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
userGuide-collection-title = 컬렉션에서 시작
userGuide-collection-desc =
    강의계획서는 컬렉션에 있습니다. 샘플 읽기가 몇 편 들어 있는 “Syllabus Tour” 연습 컬렉션을 엽니다.
userGuide-gallery-vs-syllabus-title = Gallery vs Syllabus
userGuide-gallery-vs-syllabus-desc =
    Same collection, two toolbar views. Gallery browses it as a reading list (covers and your own order). Syllabus organizes it by class or week for a course — after Turn into Syllabus. You can switch anytime; this tour continues with Syllabus.
userGuide-syllabusButton-title = 강의계획서로 전환
userGuide-syllabusButton-desc =
    항목 도구 모음에서 강의계획서로 전환을 클릭하면 이 컬렉션이 강의 개요로 전환됩니다. 투어가 그 화면으로 전환합니다.
userGuide-addClass-title = 수업 추가
userGuide-addClass-desc =
    수업(또는 주 / 회차 — 나중에 이름을 바꿀 수 있습니다)은 강의계획서의 구역입니다. 하나를 추가해 시작하세요.
userGuide-assign-title = 읽기 자료 배정
userGuide-assign-desc =
    항목을 수업으로 끌어다 놓거나, 마우스 오른쪽 클릭 → 수업에 배정하세요. 배정되지 않은 항목은 추가 읽기에 남습니다.
userGuide-itemPane-title = 항목 창에서 편집
userGuide-itemPane-desc =
    읽기 자료를 선택하면 읽기 과제 섹션에서 수업 번호, 우선순위, 안내, 완료 상태를 설정할 수 있습니다.
userGuide-readingDate-title = 수업 마감일 설정
userGuide-readingDate-desc =
    각 수업에 읽기 날짜를 둘 수 있습니다. 다음을 클릭하면 수업 1에 날짜를 넣은 뒤 읽기 일정을 열 수 있습니다.
userGuide-readingSchedule-title = 읽기 일정 열기
userGuide-readingSchedule-desc =
    읽기 일정은 강의계획서 전반에서 마감일이 있는 수업을 모읍니다. 다음을 누르면 열어 다가올 일정을 볼 수 있습니다.
userGuide-readingSchedule-light-title = Open Reading Schedule
userGuide-readingSchedule-light-desc =
    The Reading Schedule tab gathers class due dates across your syllabi. Next opens it from the tab bar.
userGuide-home-title = Home view
userGuide-home-desc =
    Open Home from the tab bar for shelves of pinned items, recently read, and upcoming deadlines in your library. Next opens it.
userGuide-subcollections-title = 선택 사항: 수업 폴더
userGuide-subcollections-desc =
    수업마다 폴더 미러가 필요하신가요? 설정에서 수업 하위 컬렉션을 켜세요. 플러그인이 하위 폴더를 관리하기를 원하지 않으면 꺼 두세요.
userGuide-finish-title = 준비되었습니다
userGuide-finish-desc =
    도움말 → Zotero Syllabus 사용자 가이드 열기에서 언제든 이 투어를 다시 열 수 있습니다. 공부 잘 하세요!
userGuide-finish-community =
    Questions, bugs, or ideas? Join the conversation:
userGuide-link-discord = Discord
userGuide-link-issues = GitHub Issues
userGuide-link-forum = Zotero Forum
userGuide-link-reddit = Reddit
userGuide-finish-prefs-title = You’re set
userGuide-finish-prefs-desc =
    Turn views on or off anytime in Preferences → Zotero Syllabus → Views. You can reopen this tour from Help.
userGuide-empty-title = 이 컬렉션을 수업별로 정리
userGuide-empty-desc =
    주 또는 회차마다 수업을 추가한 뒤 읽기 자료를 배정하세요. 짧은 안내 투어도 이용할 수 있습니다.
userGuide-empty-tour = 투어 시작

# Shared
app-name = Zotero Syllabus
this-collection = 이 컬렉션
untitled = 제목 없음
nav-back = 뒤로
nav-previous = 이전
nav-next = 다음

# View tabs / toolbar
view-tab-checklist = 체크리스트
view-tab-checklist-tooltip = 체크리스트로 보기
view-tab-syllabus = 강의계획서
view-tab-syllabus-tooltip = 강의계획서로 보기
view-tab-create-syllabus = 강의계획서로 전환
view-tab-create-syllabus-tooltip = 이 컬렉션을 강의계획서로 전환
view-tab-table = 표
view-tab-table-tooltip = 표로 보기
view-tab-gallery = 갤러리
view-tab-gallery-tooltip = 갤러리로 보기
view-tab-explorer = Home
toolbar-home-open = Open Home
view-tab-reading-schedule = 읽기 일정
reading-schedule-desc = Class due dates across your syllabi, so you can see what’s next.
view-tab-my-annotations = Annotations
toolbar-my-annotations-open = Open Annotation Feed
toolbar-reading-schedule-review = 읽기 일정 검토
toolbar-reading-schedule-open = 읽기 일정 열기

# Context menus
menu-set-priority = 과제 우선순위 설정
menu-none = (없음)
menu-assign-to-class = 수업에 배정
menu-no-collection = (선택한 컬렉션 없음)
menu-class-label = { $nomenclature } { $number }
menu-add-to-new-class = 새 { $nomenclature } { $number }에 추가
menu-search-classes = 수업 검색…
menu-set-reading-status = 읽기 상태 설정
status-done = 완료
status-not-done = 미완료

# Syllabus page
page-toc-title = 목차
placeholder-add-title = 제목 추가…
page-density-cycle = { $next }(으)로 전환
page-density-row = 행
page-density-standard = 표준
page-density-expanded = 확장
page-reader-enable = 체크박스 켜기
page-reader-disable = 체크박스 끄기
page-export = 강의계획서 파일 내보내기
page-import = 강의계획서 파일 가져오기
page-edit-settings = 강의계획서 설정 편집
page-lock = 강의계획서 잠그기
page-unlock = 강의계획서 잠금 해제
page-lock-search = 검색 중에는 잠깁니다
page-view-options-aria = Syllabus view options
page-view-checkboxes = 확인란 표시
page-view-notes = 노트 표시
page-print = 강의계획을 PDF, Word, Markdown 또는 HTML로 저장
page-save-pdf = PDF
page-save-word = Word
page-save-markdown = Markdown
page-save-html = HTML
page-publish = Publish online…
print-notes-excluded = 수업 노트는 비공개로 유지되며 포함되지 않습니다.
placeholder-course-code = 교과목 코드
placeholder-institution = 기관
placeholder-add-description = 설명 추가…
page-add-class = { $nomenclature } { $number } 추가
page-drop-import-file = 파일을 놓아 이 컬렉션에 추가
further-reading-heading = 추가 읽기
sort-label = 정렬
further-reading-sort-aria = 추가 읽기 정렬
further-reading-add-readings-aria = Add items to further reading
sort-by-title = 제목
sort-by-creator = 저자
sort-by-date = 날짜
further-reading-empty-desc = 이 섹션의 항목은 어떤 수업에도 배정되지 않았습니다.
unnumbered-add-readings-aria = Add items to the unnumbered section
unnumbered-add-note-aria = 번호 없는 섹션에 노트 추가
unnumbered-dropzone-hint = Drag items here
further-reading-dropzone-hint = Drag items to { further-reading-heading }
toc-empty = 수업이 없습니다
placeholder-url = https://
links-delete = 링크 삭제
links-edit = 링크 편집
links-add = 링크 추가
bibliography-heading = 참고문헌

# Class groups / cards
mark-done = 완료로 표시
mark-not-done = 미완료로 표시
class-due-date-label = 마감일:
class-reset-sort = 정렬 순서 재설정
class-move-up = { $nomenclature } 위로 이동
class-move-down = { $nomenclature } 아래로 이동
class-delete = { $nomenclature } 삭제
class-insert-here = 여기에 { $nomenclature } 추가
class-dropzone-hint = 항목을 { $nomenclature } { $number }(으)로 드래그
class-add-readings = Add items
class-add-readings-aria = Add items to { $nomenclature } { $number }
class-add-note = 노트 추가
class-add-section = 섹션 추가
class-add-section-aria = { $nomenclature } { $number }에 섹션 추가
class-section-title-placeholder = 섹션 제목
class-section-description-placeholder = 섹션 설명 추가…
class-section-delete = 섹션 삭제
class-section-delete-aria = 섹션을 삭제하고 항목을 수업으로 이동
class-section-move-up = 섹션 위로 이동
class-section-move-down = 섹션 아래로 이동
class-section-dropzone-hint = 여기에 항목 놓기
class-note-priority = 수업 노트
class-note-open = 노트 열기
due-date-clear = 마감일 지우기
due-date-add = 마감일 추가
placeholder-select-date = 날짜 선택
item-in-publication = in { $name }
attachment-url = URL
attachment-pdf = PDF
attachment-snapshot = 스냅샷
attachment-epub = EPUB
attachment-html = HTML
attachment-doc = DOC
attachment-txt = TXT
attachment-zip = ZIP
attachment-file = 파일
attachment-view = 보기
attachment-open = { $label } 열기
assignment-duplicate = 과제 복제 만들기
assignment-duplicate-label = 복제
assignment-edit-instructions = 읽기 안내 편집
assignment-edit-instructions-label = 안내
assignment-unassign-class = 수업에서 제거
assignment-unassign-syllabus = 강의계획서에서 제거
assignment-unassign-label = 배정 해제
priority-set-to = 우선순위를 { $name }(으)로 설정
priority-clear = 우선순위 지우기
priority-none = 우선순위 없음
youtube-play = YouTube에서 { $title } 재생

# Item pane
item-pane-not-found = 항목을 찾을 수 없음
item-pane-none-selected = 선택한 항목 없음
item-pane-n-selected = { $count }개 항목 선택됨
item-pane-current-view = 현재 보기
item-pane-also-assigned = 다음에도 배정됨
item-pane-assignment-n = 과제 #{ $number }
item-pane-assignment-for = { $title }용
item-pane-due = 마감 { $date }
item-pane-reference-material = 참고 자료
item-pane-class-named = { $nomenclature } { $number }: { $title }
item-pane-mark-done = 완료로 표시
placeholder-class-number = 예: 1, 2, 3…
field-priority = 우선순위
field-instructions = 안내
placeholder-instructions = 이 과제에 대한 안내 추가…
assignment-delete = 과제 삭제
item-pane-select-collection = 컬렉션을 선택하여 강의계획서 과제 보기
item-pane-add-to-class = 수업에 추가…
item-pane-create-assignment = 과제 만들기
item-pane-show-in-syllabus = Show in syllabus
add-to-class-window-title = 수업에 추가
add-to-class-search = 강의계획서와 수업 검색
add-to-class-empty = 일치하는 수업이 없습니다
add-to-class-no-syllabi = 컬렉션을 강의계획서로 만들면 수업에 읽기를 배정할 수 있습니다.
add-to-class-syllabus-in-library = { $syllabus } ({ $library })
add-to-class-choose-syllabus = 강의계획서 선택
add-to-class-choose-class = 수업 선택
add-to-class-search-link = 검색…
add-to-class-back = 뒤로
add-to-class-cancel = 취소

# Settings
settings-title = 강의계획서 설정
settings-window-title = { $name } 설정
settings-view = View
settings-view-desc = Density and checkboxes for this syllabus.
settings-density = Density
settings-file = Move or copy this syllabus
settings-file-desc = Use Zotero’s built-in RDF export and import — not a separate .syllabus file.
settings-file-zotero-rdf = To move a syllabus between libraries or machines: select the collection → File → Export Library… (or right-click → Export Collection…) as Zotero RDF, then File → Import… in the destination library. Syllabus structure travels with the collection note. Do not use a bespoke .syllabus file.
settings-back = 강의계획서 보기로 돌아가기
settings-nomenclature = 명칭
settings-nomenclature-desc = 개별 회차를 가리키는 용어를 선택하세요(예: “주”, “수업”, “회차”, “섹션”).
settings-singular = 단수형
settings-nomenclature-placeholder = 예: 주, 수업, 회차, 섹션
settings-plural-label = 복수형:
settings-subcollections = 수업 하위 컬렉션
settings-subcollections-desc = 켜면 과제가 있는 각 수업이 이 컬렉션 아래 폴더를 갖습니다.
settings-subcollections-checkbox = 하위 컬렉션을 만들까요?
settings-bib-style = 참고문헌 스타일
settings-bib-style-desc = 서지 참조에 사용할 CSL(Citation Style Language) 스타일을 선택하세요.
settings-citation-style = 인용 스타일
settings-user-default = 사용자 기본값
settings-user-default-named = 사용자 기본값: { $name }
settings-priorities = 우선순위
settings-priorities-desc = 이 강의계획서의 우선순위 이름, 색상, 순서를 사용자 지정합니다.
settings-priorities-global-title = 전역 기본 우선순위
settings-priorities-global-desc = 새 강의계획서는 이 우선순위를 복사합니다. 기존 항목은 자체 목록을 유지합니다.
settings-priorities-global-link = 전역 기본값 편집…
settings-priorities-global-done = 완료
settings-priorities-global-reset = 기본 제공 값으로 재설정
settings-priorities-set-global = 전역 기본값으로 사용
settings-priorities-set-global-confirm-title = 전역 기본값으로 사용할까요?
settings-priorities-set-global-confirm-message =
    전역 기본 우선순위가 이 강의계획서의 우선순위로 바뀝니다. 새 강의계획서는 이 이름, 색상, 순서를 복사합니다. 기존 강의계획서는 변경되지 않습니다.
settings-priorities-set-global-done = 새 강의계획서용 전역 기본값으로 저장됨
settings-priorities-reset-global = 전역 기본값으로 재설정
settings-priorities-reset-global-confirm-title = 전역 기본값으로 재설정할까요?
settings-priorities-reset-global-confirm-message =
    이 강의계획서의 우선순위를 전역 기본값으로 바꿉니다. 전역 목록에 없는 우선순위를 쓰는 읽기는 이동하거나 지워야 합니다.
settings-priorities-reset-global-done = 우선순위를 전역 기본값으로 재설정함
settings-add-priority = 새 우선순위 추가
settings-add-priority-button = 우선순위 추가
settings-new-priority-name = 새 우선순위
settings-priority-move-up = 위로
settings-priority-move-down = 아래로
settings-priority-color = 우선순위 색
settings-priority-name-placeholder = 우선순위 이름
settings-priority-delete = 우선순위 삭제
settings-priority-delete-title = 우선순위를 삭제할까요?
settings-priority-delete-message =
    { $count ->
        [one] 읽기 { $count }개가 “{ $name }”을(를) 사용합니다. 이 우선순위를 삭제하기 전에 처리할 방법을 선택하세요.
       *[other] 읽기 { $count }개가 “{ $name }”을(를) 사용합니다. 이 우선순위를 삭제하기 전에 처리할 방법을 선택하세요.
    }
settings-priority-delete-migrate-label = 읽기 이동 위치
settings-priority-delete-migrate = 이동 후 삭제
settings-priority-delete-clear = 우선순위 지우기
settings-priority-delete-cancel = 취소
settings-priority-name-label = 이름
settings-priority-preview = 미리 보기:
priority-default-course-info = 강의 정보
priority-default-essential = 필수
priority-default-recommended = 권장
priority-default-optional = 선택

# Gallery
gallery-pinned-header =
    Items you’ve pinned for quick access. Pin or unpin from an item’s context menu or the Reading Schedule. Collections you pin stay on Home and Reading Schedule, not in this folder.
gallery-add-readings-aria = Add items to this collection
gallery-add-items = Add items
gallery-empty-filtered = 일치하는 항목이 없습니다.
gallery-empty = 이 컬렉션에 항목이 없습니다.
gallery-empty-title = Start a reading list
gallery-empty-desc =
    Add papers, books, or articles to this collection. Choose Reading order in the sort menu to arrange them, and optionally add a short description under the title.
gallery-untagged = 태그 없음
gallery-untagged-desc = 이 섹션의 항목에는 태그가 없습니다.
gallery-uncredited = 창작자 없음
gallery-uncredited-desc = 이 섹션의 항목에는 창작자가 없습니다.
gallery-empty-subcollections = 이 컬렉션에 하위 컬렉션이나 항목이 없습니다.
gallery-unnumbered = 번호 없음
gallery-unnumbered-desc = 수업 번호 없이 배정됨.
gallery-sort-auto = 자동
gallery-sort-auto-title = Automatic order (reading order when set, otherwise collection order)
gallery-sort-auto-title-syllabus = Automatic order (reading order, then class, then collection)
gallery-sort-az = A–Z
gallery-sort-az-title = A–Z 정렬
gallery-sort-date = 발행
gallery-sort-date-title = 발행일순 정렬(최신 우선)
gallery-sort-date-added = 추가일
gallery-sort-date-added-title = 추가일순 정렬(최신 우선)
gallery-sort-personal-order = 읽기 순서
gallery-sort-personal-order-title = 개인 읽기 순서(드래그로 재정렬)
gallery-personal-order-unordered = 미정렬
gallery-personal-order-unordered-empty = Drag items here to remove them from your reading order
gallery-personal-order-landing-label = Reading order
gallery-personal-order-landing-empty = Drag items here to set your reading order
personal-reading-order-menu-add = 컬렉션 읽기 순서에 추가
personal-reading-order-menu-remove = 컬렉션 읽기 순서에서 제거
gallery-sort-last-read = Last Read
gallery-sort-last-read-title = Sort by last read (most recent first)
gallery-group-none = 없음
gallery-group-none-title = 그룹화 안 함
gallery-group-auto = 자동
gallery-group-auto-title = 자동 그룹화
gallery-group-type = 유형
gallery-group-type-title = 항목 유형별 그룹
gallery-group-creator = 창작자
gallery-group-creator-title = 창작자별 그룹
gallery-group-tags = 태그
gallery-group-tags-title = 태그별 그룹
gallery-include-automatic-tags = 자동 태그 포함
gallery-include-automatic-tags-title = Zotero가 키워드와 주제명에서 추가하는 태그 포함
gallery-group-subcollections = 하위 컬렉션
gallery-group-subcollections-title = 하위 컬렉션별 그룹
gallery-group-classes = 수업
gallery-group-classes-title = 수업별 그룹
gallery-layout-cover = 표지
gallery-layout-cover-title = 표지 이미지
gallery-layout-card = 카드
gallery-layout-card-title = Reading cards
gallery-layout-annotations = 주석
gallery-layout-annotations-title = 모든 주석이 있는 표지
gallery-annotations-empty = 주석 없음
gallery-annotations-none-heading = 주석 없음
gallery-preview-none-heading = 미리보기 없음
gallery-annotations-show-empty = 주석 없는 항목 표시
gallery-layout-magazine = 미리보기
gallery-layout-magazine-title = 발췌 미리보기가 있는 표지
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
gallery-note-add = 개인 노트 추가
gallery-note-edit = 개인 노트 편집
gallery-note-remove = 개인 노트 제거
gallery-note-label = 개인 노트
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
magazine-shelf-watch = 보기
magazine-shelf-watch-title = 최근 추가된 동영상
magazine-shelf-listen = 듣기
magazine-shelf-listen-title = 최근 추가된 오디오
magazine-highlights = 형광 표시
magazine-blurb-open = 이 발췌문을 리더에서 열기
gallery-options-aria = 갤러리 보기 옵션
gallery-options-title = 보기 옵션
gallery-menu-view = 보기
gallery-menu-sort = 정렬
gallery-menu-group = 그룹 기준
gallery-menu-type-size = 글자 크기
gallery-type-small = 작게
gallery-type-small-title = 더 작은 미리보기 텍스트
gallery-type-large = 크게
gallery-type-large-title = 더 큰 미리보기 텍스트
gallery-in-this-collection = 이 컬렉션에서
gallery-open-collection = { $name }(으)로 이동
gallery-groups-nav-aria = 그룹
gallery-group-jump = { $name } 표시
gallery-prefs-summary = { $layout } / { $sort } / { $group }
gallery-page-of = { $page } / { $total }페이지
gallery-save-globally = 기본값으로 저장
gallery-save-globally-title = 이 옵션을 모든 컬렉션의 기본값으로 저장
gallery-save-globally-active-title = 이 컬렉션 설정이 기본값과 다릅니다. 클릭하면 기본값으로 저장합니다.
galleryTour-settings-title = 갤러리 옵션
galleryTour-settings-desc =
    Gallery is your reading-list view for this collection (separate from Syllabus classes). Open the menu in the corner to switch layout, sort, and grouping — we’ll walk through the layouts.
galleryTour-cover-title = 표지 보기
galleryTour-cover-desc =
    표지는 각 항목을 커버 이미지로 보여 줍니다. 책, 논문, 웹 페이지를 한눈에 볼 수 있습니다.
galleryTour-magazine-title = 미리보기 보기
galleryTour-magazine-desc =
    미리보기는 주석 보기처럼 표지 옆에 발췌를 보여 줍니다. 하이라이트 대신 소개 글입니다. 미리보기가 없는 항목은 표지 행에 놓입니다.
galleryTour-card-title = 카드 보기
galleryTour-card-desc =
    Cards show title, creators, and notes in a reading column. Here they’re grouped by item type so similar items sit together.
galleryTour-choose-title = 기본값 선택
galleryTour-choose-desc =
    갤러리를 어떤 레이아웃으로 열까요? 나중에 Zotero Syllabus 환경설정이나 ‘기본값으로 저장’으로 바꿀 수 있습니다.
galleryTour-skip = 건너뛰기

# Reading schedule
schedule-edit-settings = 읽기 일정 설정 편집
schedule-empty-title = 예정된 읽기가 없습니다
schedule-empty-desc = 수업에 읽기 날짜를 추가하면 여기에 표시됩니다.
schedule-this-week = 이번 주
schedule-next-week = 다음 주
schedule-settings-title = 읽기 일정 설정
schedule-settings-library = 라이브러리 컬렉션
schedule-settings-checkbox = “읽기 일정” 컬렉션을 생성할까요?
schedule-apply-to-pinned = Pinned에 적용
schedule-day-managed-banner = 강의계획서에서 자동 관리됩니다. 여기서의 편집은 덮어쓰입니다.
schedule-day-empty = 이 날에 예정된 읽기가 없습니다.
schedule-window-empty = 일정 구간에 아직 읽기가 없습니다. 수업에 읽기 날짜를 추가하면 여기에 표시됩니다.
schedule-no-dates = 날짜 없음
schedule-class-named = { $nomenclature } { $number }: { $name }
schedule-of-collection = { $name }에서
schedule-of-collection-in-library = { $collection } ({ $library })에서
schedule-open-syllabus = { $title } 강의계획서 열기
class-folder-managed-banner = 이 강의계획서에서 자동 관리됩니다. 이 폴더의 편집은 덮어쓰입니다.

# Pinned (Reading Schedule)
pinned-section-heading = Pinned
pinned-hide = 숨기기
pinned-show = 표시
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
column-reading-instructions = 읽기 안내
column-status = 상태
column-reading-time = 읽기 시간
column-syllabus-info = 강의계획서 수업 / 과제
column-syllabus-priority = 강의계획서 우선순위
column-personal-reading-order = 개인 읽기 순서
column-class-hash = #{ $number }

# Progress / dialogs
dialog-save-export = 강의계획서 내보내기 저장
progress-import-success-title = 가져오기 성공
progress-import-success-text = 강의계획서 메타데이터를 가져와 병합했습니다
progress-import-error-title = 가져오기 오류
progress-import-bad-file = .syllabus 파일을 놓아 주세요
progress-print-preparing = 강의계획 준비 중…
progress-print-failed = 강의계획을 저장할 수 없습니다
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
dialog-save-pdf = 강의계획서 PDF 저장
file-filter-pdf = PDF
dialog-save-word = 강의계획을 Word로 저장
file-filter-word = Word
dialog-save-markdown = 강의계획을 Markdown으로 저장
file-filter-markdown = Markdown
dialog-save-html = 강의계획을 HTML로 저장
file-filter-html = HTML
progress-saving-pdf = PDF 저장 중…
dialog-save-file = 파일 저장
progress-translator-install-error = 읽기 목록 스크레이퍼 설치 오류
progress-migrate-start =
    { $count ->
        [one] 강의계획서 { $count }개를 컬렉션 노트로 이전하는 중…
       *[other] 강의계획서 { $count }개를 컬렉션 노트로 이전하는 중…
    }
progress-migrate-item = { $current } / { $total } 이전 중…
progress-migrate-done =
    { $count ->
        [one] 강의계획서 { $count }개 이전됨
       *[other] 강의계획서 { $count }개 이전됨
    }
progress-migrate-empty-cleared =
    { $count ->
        [one] 빈 설정 { $count }개 지움
       *[other] 빈 설정 { $count }개 지움
    }
progress-migrate-not-found =
    { $count ->
        [one] 컬렉션 { $count }개를 찾을 수 없음
       *[other] 컬렉션 { $count }개를 찾을 수 없음
    }
progress-migrate-failed = { $count }개 실패
progress-migrate-remaining = 환경설정에 { $count }개 남음
reading-time-minutes = { $minutes }분
reading-time-hours =
    { $hours ->
        [one] { $hours }시간
       *[other] { $hours }시간
    }
reading-time-hours-and-minutes =
    { $hours ->
        [one] { $hours }시간 { $minutes }분
       *[other] { $hours }시간 { $minutes }분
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
my-annotations-empty-color-filter = 선택한 색의 주석이 없습니다
my-annotations-empty-tag-filter = 선택한 태그의 주석이 없습니다
my-annotations-empty-filters = 선택한 필터와 일치하는 주석이 없습니다
my-annotations-search-placeholder = 인용문 및 메모 검색
my-annotations-search-aria = 주석 검색
my-annotations-search-clear = 검색 지우기
my-annotations-search-scope-aria = Search in
my-annotations-search-scope-both = Annotations and Full Text
my-annotations-search-scope-annotations = Annotations Only
my-annotations-search-scope-fulltext = Full Text Only
my-annotations-empty-search = 이 검색과 일치하는 주석이 없습니다
my-annotations-desc = Your highlights and notes across sources, in chronological order.
my-annotations-order-newest-last = Newest last
my-annotations-order-newest-last-title = Oldest at the top, newest at the bottom
my-annotations-order-newest-first = Newest first
my-annotations-order-newest-first-title = Newest at the top, oldest at the bottom
annotations-quote-order-menu = 주석 정렬
annotations-quote-order-location = 위치
annotations-quote-order-location-title = 문서 내 위치로 인용 정렬
annotations-quote-order-date-added = 추가됨
annotations-quote-order-date-added-title = 추가일로 인용 정렬 (오래된 순)
annotations-activity-gap-later =
    { $unit ->
        [day] { $count }일 후
        [week] { $count }주 후
        [month] { $count }개월 후
        [year] { $count }년 후
       *[other] 후
    }
annotations-activity-gap-earlier =
    { $unit ->
        [day] { $count }일 전
        [week] { $count }주 전
        [month] { $count }개월 전
        [year] { $count }년 전
       *[other] 전
    }
my-annotations-load-previous = Load previous
my-annotations-load-previous-loading = Loading…
my-annotations-end = Your first annotation
my-annotations-end-search = Start of results
my-annotations-open-in-reader = Open in reader
my-annotations-area-image = 영역 주석 이미지
my-annotations-open-feed = 주석 피드 열기
my-annotations-isolated-for = { $title }의 주석
my-annotations-show-all-items = 모든 항목의 주석 표시
my-annotations-timeline-aria = 주석 타임라인
my-annotations-timeline-untitled = 주석
my-annotations-timeline-gap = 월 사이 공백
my-annotations-timeline-year-gap = 연도 사이 공백
my-annotations-timeline-collapse = 타임라인 접기
my-annotations-timeline-expand = 타임라인 펼치기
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
my-annotations-menu-color = 색으로 필터
my-annotations-menu-color-clear = 색 필터 지우기
my-annotations-menu-tag = 태그로 필터
my-annotations-menu-tag-clear = 태그 필터 지우기
my-annotations-menu-tag-add = 태그 추가
my-annotations-menu-tag-remove = 태그 “{ $tag }” 제거
my-annotations-color-swatch = { $color }
my-annotations-color-yellow = 노랑
my-annotations-color-light-yellow = 연한 노랑
my-annotations-color-red = 빨강
my-annotations-color-green = 초록
my-annotations-color-blue = 파랑
my-annotations-color-purple = 보라
my-annotations-color-magenta = 자홍
my-annotations-color-orange = 주황
my-annotations-color-gray = 회색
my-annotations-menu-copy = Copy
my-annotations-menu-copy-desc = Applied when copying annotations from this feed.
my-annotations-copy-blockquote = Prefix with Markdown blockquotes (>)
my-annotations-copy-cite-key = Append Pandoc cite keys ({"[@…]"})
my-annotations-page = p. { $page }
my-annotations-stream-tags-aria = 태그
my-annotations-batch-aria = 주석 일괄 작업
my-annotations-batch-selected =
    { $count ->
       *[other] { $count }개 선택됨
    }
my-annotations-batch-select = 주석 선택
my-annotations-batch-tag = 태그
my-annotations-batch-tag-placeholder = 태그 이름
my-annotations-batch-tag-apply = 적용
my-annotations-batch-untag = 태그 제거
my-annotations-batch-untag-empty = 선택한 주석에 태그가 없습니다
my-annotations-batch-untag-tag = “{ $tag }” 태그 제거
my-annotations-batch-recolour = 색 변경
my-annotations-batch-recolour-swatch = { $color }(으)로 색 변경
my-annotations-batch-clear = 모두 선택 해제
my-annotations-related =
    { $count ->
        [one] 관련 { $count }
       *[other] 관련 { $count }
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
tree-tooltip-reading-schedule = 읽기 일정(자동 관리)
tree-tooltip-auto-managed = Zotero Syllabus가 자동 관리
tree-tooltip-syllabus = 강의계획서

# User guide sample items (created at tour time; not used as match keys)
tour-sample-reading-1 = 샘플 읽기: 강의 목록 시작하기
tour-sample-reading-2 = 샘플 읽기: 읽으면서 주석 달기
tour-sample-reading-3 = 샘플 읽기: 다음 주 계획하기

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
curriculum-export = 내보내기
curriculum-export-pdf = PDF
curriculum-export-html = HTML
curriculum-dialog-save-html = 커리큘럼 맵을 HTML로 저장
curriculum-publish-confirm-title = 커리큘럼 맵을 온라인에 게시할까요?
curriculum-publish-confirm-text = 표지 이미지를 포함한 맵의 스냅샷을 공개 URL에 업로드합니다. 첨부 파일은 업로드되지 않습니다. 링크가 있는 누구나 열 수 있습니다.
curriculum-unpublish-title = 커리큘럼 맵 게시를 취소할까요?
curriculum-unpublish-confirm = 이 커리큘럼 맵의 온라인 사본을 삭제할까요? 공개 링크가 더 이상 작동하지 않습니다.
curriculum-unpublish-failed = 커리큘럼 맵 게시를 취소할 수 없습니다
curriculum-publish-status-button = 공개 링크
publish-status-live = 공개 링크가 활성화됨
select-collection-window =
    .title = Add collections / items
select-collection-title = Add collections / items
select-collection-dialog =
    .buttonlabelaccept = Select
    .buttonlabelextra1 = 다른 커리큘럼 삽입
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
curriculum-menu-add-to-curriculum = 커리큘럼에 추가

item-curriculum-pane-multi-selected = Select a single item to see its curriculum links.
item-curriculum-pane-empty = Not part of any curriculum yet.
item-curriculum-pane-part-of = Part of
item-curriculum-pane-open-curriculum = Open in Curriculum
item-curriculum-pane-via-curriculum = Via { $name }
item-curriculum-pane-preceding = Pre-reading
item-curriculum-pane-following = Read after
item-curriculum-pane-untitled-item = Untitled item
