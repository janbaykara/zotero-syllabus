startup-begin = Pengaya sedang dimuat
startup-finish = Pengaya siap
enable-syllabus-title = Jadikan silabus?
enable-syllabus-message = Jadikan “{ $name }” sebagai silabus? Catatan silabus akan disimpan dalam koleksi ini.
enable-subcollections-title = Kelola subkoleksi kelas?
enable-subcollections-message =
    Mengaktifkan opsi ini memungkinkan pengaya mengelola koleksi turunan di bawah “{ $name }”. Hal itu dapat menghapus atau menimpa folder yang sudah ada.

    Yang terjadi:

    • Satu folder dibuat atau diadopsi per kelas yang punya bacaan tertugas, lalu namanya disesuaikan dengan silabus (misalnya “Kelas 1: Judul”).

    • Kelas tanpa bacaan tertugas tidak mendapat folder. Folder yang sudah ada untuk kelas itu dihapus.

    • Koleksi turunan yang bukan folder kelas tersebut — dan yang tidak memiliki catatan silabus sendiri — akan dihapus. Item tidak dihapus dari pustaka; item tetap berada di koleksi induk.

    • Item di setiap folder kelas ditimpa dari catatan silabus. Item tambahan di folder hanya dihapus dari folder itu.

    • Menghapus kelas dari silabus menghapus folder kelas tersebut.

    • Jika Anda menghapus folder kelas yang masih punya bacaan tertugas, pengaya akan membuatnya kembali.

    Menonaktifkan nanti menghentikan pengelolaan folder; folder yang ada dibiarkan di tempatnya.

    Lanjutkan?
enable-reading-schedule-collection-title = Buat koleksi Jadwal Bacaan?
enable-reading-schedule-collection-message =
    Mengaktifkan opsi ini membuat koleksi tingkat atas “Jadwal Bacaan” di Pustaka Saya dengan folder untuk setiap tanggal bacaan (mulai 10 hari yang lalu).

    Yang terjadi:

    • Folder tanggal dibuat, diganti namanya, dan diisi secara otomatis dari silabus Anda.

    • Item di folder tersebut ditimpa dari jadwal. Item tambahan hanya dihapus dari folder — bukan dari pustaka.

    • Jika Anda menghapus koleksi atau folder tanggal, pengaya akan membuatnya kembali selama pengaturan ini aktif.

    • Silabus pustaka kelompok tidak disertakan (item tidak dapat lintas pustaka).

    Menonaktifkan nanti menghapus koleksi “Jadwal Bacaan” beserta folder tanggalnya. Item silabus Anda tetap di tempatnya.

    Lanjutkan?
disable-reading-schedule-collection-title = Hapus koleksi Jadwal Bacaan?
disable-reading-schedule-collection-message =
    Menonaktifkan opsi ini menghapus koleksi “Jadwal Bacaan” yang dikelola beserta folder tanggalnya.

    Item tidak dihapus dari pustaka; item tetap berada di koleksi silabus asalnya.

    Lanjutkan?
prefs-title = Zotero Syllabus
prefs-table-title = Judul
prefs-table-detail = Rincian
tabpanel-lib-tab-label = Tab pustaka
tabpanel-reader-tab-label = Tab pembaca
menu-toggle-bibliography = Tampilkan/sembunyikan bibliografi
managed-folder-banner-title = Folder dikelola otomatis
managed-folder-banner-class =
    Jangan menambah atau menghapus item di sini. Folder kelas ini diselaraskan dengan silabus; suntingan manual akan ditimpa.
managed-folder-banner-schedule =
    Jangan menambah atau menghapus item di sini. Folder jadwal bacaan ini diselaraskan dengan silabus Anda; suntingan manual akan ditimpa.
managed-folder-banner-pinned =
    Don’t add or remove items here. This folder mirrors items you’ve pinned; pin or unpin elsewhere to change membership.
menuHelp-openUserGuide = Buka Panduan Pengguna Zotero Syllabus
menuHelp-openDocumentation = Dokumentasi Zotero Syllabus
menuHelp-openDiscord = Discord
menuHelp-openIssues = GitHub Issues
menuHelp-openReddit = Reddit
menuHelp-openForum = Zotero Forum
userGuide-start-title = Selamat datang di Zotero Syllabus
userGuide-start-desc =
    Two ways to use a collection: Syllabus structures a course by class or week; Gallery is a reading list with covers and your own order — no classes required. Home, due dates, and an annotation feed sit alongside.
userGuide-start-close = Ingatkan nanti
userGuide-exit = Keluar dari tur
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
userGuide-collection-title = Mulai dari sebuah koleksi
userGuide-collection-desc =
    Silabus melekat pada koleksi. Kami akan membuka koleksi latihan “Tur Silabus” dengan beberapa bacaan contoh.
userGuide-gallery-vs-syllabus-title = Gallery vs Syllabus
userGuide-gallery-vs-syllabus-desc =
    Same collection, two toolbar views. Gallery browses it as a reading list (covers and your own order). Syllabus organizes it by class or week for a course — after Turn into Syllabus. You can switch anytime; this tour continues with Syllabus.
userGuide-syllabusButton-title = Jadikan silabus
userGuide-syllabusButton-desc =
    Klik Jadikan silabus pada bilah alat item untuk menjadikan koleksi ini sebagai kerangka mata kuliah. Tur akan berpindah ke sana untuk Anda.
userGuide-addClass-title = Tambah kelas
userGuide-addClass-desc =
    Kelas (atau minggu / sesi — nama dapat diubah nanti) adalah bagian-bagian silabus. Tambahkan satu untuk memulai.
userGuide-assign-title = Tetapkan bacaan
userGuide-assign-desc =
    Seret item ke sebuah kelas, atau klik kanan → Tetapkan ke kelas. Item yang belum ditetapkan tetap berada di Bacaan lanjutan.
userGuide-itemPane-title = Sunting di panel item
userGuide-itemPane-desc =
    Pilih bacaan untuk mengatur nomor kelas, prioritas, instruksi, dan status selesai di bagian Tugas bacaan.
userGuide-readingDate-title = Tetapkan tenggat kelas
userGuide-readingDate-desc =
    Setiap kelas dapat memiliki tanggal bacaan. Kami akan menetapkannya pada Kelas 1 saat Anda mengklik Berikutnya — lalu Anda dapat membuka Jadwal Bacaan.
userGuide-readingSchedule-title = Buka Jadwal Bacaan
userGuide-readingSchedule-desc =
    Jadwal Bacaan menghimpun kelas yang memiliki tenggat di seluruh silabus Anda. Berikutnya membukanya agar Anda melihat yang akan datang.
userGuide-readingSchedule-light-title = Open Reading Schedule
userGuide-readingSchedule-light-desc =
    The Reading Schedule tab gathers class due dates across your syllabi. Next opens it from the tab bar.
userGuide-home-title = Home view
userGuide-home-desc =
    Open Home from the tab bar for shelves of pinned items, recently read, and upcoming deadlines in your library. Next opens it.
userGuide-subcollections-title = Opsional: folder kelas
userGuide-subcollections-desc =
    Ingin cermin folder per kelas? Aktifkan Subkoleksi kelas di Pengaturan. Biarkan nonaktif kecuali Anda ingin pengaya mengelola folder turunan.
userGuide-finish-title = Anda siap
userGuide-finish-desc =
    Buka kembali tur ini kapan saja dari Bantuan → Buka Panduan Pengguna Zotero Syllabus. Selamat belajar!
userGuide-finish-community =
    Questions, bugs, or ideas? Join the conversation:
userGuide-link-discord = Discord
userGuide-link-issues = GitHub Issues
userGuide-link-forum = Zotero Forum
userGuide-link-reddit = Reddit
userGuide-finish-prefs-title = You’re set
userGuide-finish-prefs-desc =
    Turn views on or off anytime in Preferences → Zotero Syllabus → Views. You can reopen this tour from Help.
userGuide-empty-title = Susun koleksi ini menurut kelas
userGuide-empty-desc =
    Tambahkan kelas untuk setiap minggu atau sesi, lalu tetapkan bacaan. Anda juga dapat mengikuti tur berpandu singkat.
userGuide-empty-tour = Ikuti tur

# Shared
app-name = Zotero Syllabus
this-collection = koleksi ini
untitled = Tanpa judul
nav-back = Kembali
nav-previous = Sebelumnya
nav-next = Berikutnya

# View tabs / toolbar
view-tab-checklist = Daftar periksa
view-tab-checklist-tooltip = Tampilkan sebagai daftar periksa
view-tab-syllabus = Silabus
view-tab-syllabus-tooltip = Tampilkan sebagai silabus
view-tab-create-syllabus = Jadikan silabus
view-tab-create-syllabus-tooltip = Jadikan koleksi ini sebagai silabus
view-tab-table = Tabel
view-tab-table-tooltip = Tampilkan sebagai tabel
view-tab-gallery = Galeri
view-tab-gallery-tooltip = Tampilkan sebagai galeri
view-tab-explorer = Home
toolbar-home-open = Open Home
view-tab-reading-schedule = Jadwal Bacaan
reading-schedule-desc = Class due dates across your syllabi, so you can see what’s next.
view-tab-my-annotations = Annotations
toolbar-my-annotations-open = Open Annotation Feed
toolbar-reading-schedule-review = Tinjau Jadwal Bacaan Anda
toolbar-reading-schedule-open = Buka Jadwal Bacaan

# Context menus
menu-set-priority = Atur prioritas tugas
menu-none = (Tidak ada)
menu-assign-to-class = Tetapkan ke kelas
menu-no-collection = (Tidak ada koleksi yang dipilih)
menu-class-label = { $nomenclature } { $number }
menu-add-to-new-class = Tambahkan ke { $nomenclature } { $number } baru
menu-search-classes = Cari kelas…
menu-set-reading-status = Atur status bacaan
status-done = Selesai
status-not-done = Belum selesai

# Syllabus page
page-toc-title = Daftar isi
placeholder-add-title = Tambahkan judul…
page-density-cycle = Beralih ke { $next }
page-density-row = Baris
page-density-standard = Standar
page-density-expanded = Diperluas
page-reader-enable = Aktifkan kotak centang
page-reader-disable = Nonaktifkan kotak centang
page-export = Ekspor berkas silabus
page-import = Impor berkas silabus
page-edit-settings = Sunting pengaturan silabus
page-lock = Kunci silabus
page-unlock = Buka kunci silabus
page-lock-search = Terkunci saat mencari
page-view-options-aria = Syllabus view options
page-view-checkboxes = Tampilkan kotak centang
page-view-notes = Tampilkan catatan
page-print = Simpan silabus sebagai PDF, Word, Markdown, atau HTML
page-save-pdf = PDF
page-save-word = Word
page-save-markdown = Markdown
page-save-html = HTML
page-publish = Publish online…
print-notes-excluded = Catatan kelas tetap pribadi dan tidak akan disertakan.
placeholder-course-code = Kode mata kuliah
placeholder-institution = Institusi
placeholder-add-description = Tambahkan deskripsi…
page-add-class = Tambah { $nomenclature } { $number }
page-drop-import-file = Letakkan berkas untuk menambahkannya ke koleksi ini
further-reading-heading = Bacaan lanjutan
sort-label = Urutkan
further-reading-sort-aria = Urutkan bacaan lanjutan
further-reading-add-readings-aria = Add items to further reading
sort-by-title = Judul
sort-by-creator = Pencipta
sort-by-date = Tanggal
further-reading-empty-desc = Item di bagian ini belum ditetapkan ke kelas mana pun.
unnumbered-add-readings-aria = Add items to the unnumbered section
unnumbered-add-note-aria = Tambah catatan ke bagian tanpa nomor
unnumbered-dropzone-hint = Drag items here
further-reading-dropzone-hint = Drag items to { further-reading-heading }
toc-empty = Tidak ada kelas tersedia
placeholder-url = https://
links-delete = Hapus tautan
links-edit = Sunting tautan
links-add = Tambah tautan
bibliography-heading = Bibliografi

# Class groups / cards
mark-done = Tandai selesai
mark-not-done = Tandai belum selesai
class-due-date-label = Tenggat:
class-reset-sort = Atur ulang urutan
class-move-up = Pindahkan { $nomenclature } ke atas
class-move-down = Pindahkan { $nomenclature } ke bawah
class-delete = Hapus { $nomenclature }
class-insert-here = Tambah { $nomenclature } di sini
class-dropzone-hint = Seret item ke { $nomenclature } { $number }
class-add-readings = Add items
class-add-readings-aria = Add items to { $nomenclature } { $number }
class-add-note = Tambah catatan
class-add-section = Tambah bagian
class-add-section-aria = Tambah bagian ke { $nomenclature } { $number }
class-section-title-placeholder = Judul bagian
class-section-description-placeholder = Tambah deskripsi bagian…
class-section-delete = Hapus bagian
class-section-delete-aria = Hapus bagian dan pindahkan itemnya ke kelas
class-section-move-up = Pindahkan bagian ke atas
class-section-move-down = Pindahkan bagian ke bawah
class-section-dropzone-hint = Lepaskan item di sini
class-note-priority = Catatan kelas
class-note-open = Buka catatan
due-date-clear = Hapus tenggat
due-date-add = Tambah tenggat
placeholder-select-date = Pilih tanggal
item-in-publication = dalam { $name }
attachment-url = URL
attachment-pdf = PDF
attachment-snapshot = Cuplikan
attachment-epub = EPUB
attachment-html = HTML
attachment-doc = DOC
attachment-txt = TXT
attachment-zip = ZIP
attachment-file = Berkas
attachment-view = Lihat
attachment-open = Buka { $label }
assignment-duplicate = Buat tugas duplikat
assignment-duplicate-label = Duplikat
assignment-edit-instructions = Edit instruksi bacaan
assignment-edit-instructions-label = Instruksi
assignment-unassign-class = Hapus dari kelas
assignment-unassign-syllabus = Hapus dari silabus
assignment-unassign-label = Batalkan penetapan
priority-set-to = Atur prioritas ke { $name }
priority-clear = Hapus prioritas
priority-none = Tanpa prioritas
youtube-play = Putar { $title } di YouTube

# Item pane
item-pane-not-found = Item tidak ditemukan
item-pane-none-selected = Tidak ada item yang dipilih
item-pane-n-selected = { $count } item dipilih
item-pane-current-view = tampilan saat ini
item-pane-also-assigned = juga ditetapkan ke
item-pane-assignment-n = Tugas #{ $number }
item-pane-assignment-for = untuk { $title }
item-pane-due = Tenggat { $date }
item-pane-reference-material = Bahan rujukan
item-pane-class-named = { $nomenclature } { $number }: { $title }
item-pane-mark-done = Tandai selesai
placeholder-class-number = mis., 1, 2, 3…
field-priority = Prioritas
field-instructions = Instruksi
placeholder-instructions = Tambahkan instruksi untuk tugas ini…
assignment-delete = Hapus tugas
item-pane-select-collection = Pilih koleksi untuk melihat tugas silabus
item-pane-add-to-class = Tambahkan ke kelas…
item-pane-create-assignment = Buat penugasan
item-pane-show-in-syllabus = Show in syllabus
add-to-class-window-title = Tambahkan ke kelas
add-to-class-search = Cari silabus dan kelas
add-to-class-empty = Tidak ada kelas yang cocok
add-to-class-no-syllabi = Ubah koleksi menjadi silabus untuk menetapkan bacaan ke kelas.
add-to-class-syllabus-in-library = { $syllabus } ({ $library })
add-to-class-choose-syllabus = Pilih silabus
add-to-class-choose-class = Pilih kelas
add-to-class-search-link = Cari…
add-to-class-back = Kembali
add-to-class-cancel = Batal

# Settings
settings-title = Pengaturan silabus
settings-window-title = Pengaturan untuk { $name }
settings-view = View
settings-view-desc = Density and checkboxes for this syllabus.
settings-density = Density
settings-file = Move or copy this syllabus
settings-file-desc = Use Zotero’s built-in RDF export and import — not a separate .syllabus file.
settings-file-zotero-rdf = To move a syllabus between libraries or machines: select the collection → File → Export Library… (or right-click → Export Collection…) as Zotero RDF, then File → Import… in the destination library. Syllabus structure travels with the collection note. Do not use a bespoke .syllabus file.
settings-back = Kembali ke tampilan silabus
settings-nomenclature = Tata nama
settings-nomenclature-desc = Pilih istilah untuk merujuk sesi individual (mis. “minggu”, “kelas”, “sesi”, “bagian”).
settings-singular = Bentuk tunggal
settings-nomenclature-placeholder = mis., minggu, kelas, sesi, bagian
settings-plural-label = Bentuk jamak:
settings-subcollections = Subkoleksi kelas
settings-subcollections-desc = Jika diaktifkan, setiap kelas dengan bacaan tertugas mendapat folder di bawah koleksi ini.
settings-subcollections-checkbox = Buat subkoleksi?
settings-bib-style = Gaya bibliografi
settings-bib-style-desc = Pilih gaya CSL (Citation Style Language) untuk rujukan bibliografi.
settings-citation-style = Gaya sitasi
settings-user-default = Bawaan pengguna
settings-user-default-named = Bawaan pengguna: { $name }
settings-priorities = Prioritas
settings-priorities-desc = Sesuaikan nama, warna, dan urutan prioritas untuk silabus ini.
settings-priorities-global-title = Prioritas bawaan global
settings-priorities-global-desc = Silabus baru menyalin prioritas ini. Yang sudah ada mempertahankan daftarnya sendiri.
settings-priorities-global-link = Edit bawaan global…
settings-priorities-global-done = Selesai
settings-priorities-global-reset = Reset ke bawaan default
settings-priorities-set-global = Gunakan sebagai bawaan global
settings-priorities-set-global-confirm-title = Gunakan sebagai bawaan global?
settings-priorities-set-global-confirm-message =
    Ini akan mengganti prioritas bawaan global Anda dengan prioritas silabus ini. Silabus baru akan menyalin nama, warna, dan urutan ini. Silabus yang sudah ada tidak berubah.
settings-priorities-set-global-done = Disimpan sebagai bawaan global untuk silabus baru
settings-priorities-reset-global = Reset ke bawaan global
settings-priorities-reset-global-confirm-title = Reset ke bawaan global?
settings-priorities-reset-global-confirm-message =
    Ini akan mengganti prioritas silabus ini dengan bawaan global Anda. Bacaan yang memakai prioritas di luar daftar global perlu dipindahkan atau dibersihkan.
settings-priorities-reset-global-done = Prioritas di-reset ke bawaan global
settings-add-priority = Tambah prioritas baru
settings-add-priority-button = Tambah prioritas
settings-new-priority-name = Prioritas baru
settings-priority-move-up = Pindah ke atas
settings-priority-move-down = Pindah ke bawah
settings-priority-color = Warna prioritas
settings-priority-name-placeholder = Nama prioritas
settings-priority-delete = Hapus prioritas
settings-priority-delete-title = Hapus prioritas?
settings-priority-delete-message =
    { $count ->
        [one] { $count } bacaan menggunakan “{ $name }”. Pilih apa yang akan dilakukan sebelum menghapus prioritas ini.
       *[other] { $count } bacaan menggunakan “{ $name }”. Pilih apa yang akan dilakukan sebelum menghapus prioritas ini.
    }
settings-priority-delete-migrate-label = Pindahkan bacaan ke
settings-priority-delete-migrate = Pindahkan dan hapus
settings-priority-delete-clear = Hapus prioritas
settings-priority-delete-cancel = Batal
settings-priority-name-label = Nama
settings-priority-preview = Pratinjau:
priority-default-course-info = Informasi mata kuliah
priority-default-essential = Wajib
priority-default-recommended = Dianjurkan
priority-default-optional = Opsional

# Gallery
gallery-pinned-header =
    Items you’ve pinned for quick access. Pin or unpin from an item’s context menu or the Reading Schedule. Collections you pin stay on Home and Reading Schedule, not in this folder.
gallery-add-readings-aria = Add items to this collection
gallery-add-items = Add items
gallery-empty-filtered = Tidak ada item yang cocok.
gallery-empty = Tidak ada item dalam koleksi ini.
gallery-empty-title = Start a reading list
gallery-empty-desc =
    Add papers, books, or articles to this collection. Choose Reading order in the sort menu to arrange them, and optionally add a short description under the title.
gallery-untagged = Tanpa tag
gallery-untagged-desc = Item di bagian ini tidak memiliki tag.
gallery-uncredited = Tanpa pencipta
gallery-uncredited-desc = Item di bagian ini tidak memiliki pencipta.
gallery-empty-subcollections = Tidak ada subkoleksi atau item dalam koleksi ini.
gallery-unnumbered = Tanpa nomor
gallery-unnumbered-desc = Ditetapkan tanpa nomor kelas.
gallery-sort-auto = Otomatis
gallery-sort-auto-title = Automatic order (reading order when set, otherwise collection order)
gallery-sort-auto-title-syllabus = Automatic order (reading order, then class, then collection)
gallery-sort-az = A–Z
gallery-sort-az-title = Urutkan A–Z
gallery-sort-date = Diterbitkan
gallery-sort-date-title = Urutkan menurut tanggal terbit (terbaru dulu)
gallery-sort-date-added = Ditambahkan
gallery-sort-date-added-title = Urutkan menurut tanggal ditambahkan (terbaru dulu)
gallery-sort-personal-order = Urutan baca
gallery-sort-personal-order-title = Urutan baca pribadi (seret untuk menyusun ulang)
gallery-personal-order-unordered = Belum diurutkan
gallery-personal-order-unordered-empty = Drag items here to remove them from your reading order
gallery-personal-order-landing-label = Reading order
gallery-personal-order-landing-empty = Drag items here to set your reading order
personal-reading-order-menu-add = Tambahkan ke urutan baca koleksi
personal-reading-order-menu-remove = Hapus dari urutan baca koleksi
gallery-sort-last-read = Last Read
gallery-sort-last-read-title = Sort by last read (most recent first)
gallery-group-none = Tidak ada
gallery-group-none-title = Tanpa pengelompokan
gallery-group-auto = Otomatis
gallery-group-auto-title = Pengelompokan otomatis
gallery-group-type = Jenis
gallery-group-type-title = Kelompokkan menurut jenis item
gallery-group-creator = Pencipta
gallery-group-creator-title = Kelompokkan menurut pencipta
gallery-group-tags = Tag
gallery-group-tags-title = Kelompokkan menurut tag
gallery-include-automatic-tags = Sertakan tag otomatis
gallery-include-automatic-tags-title = Sertakan tag yang ditambahkan Zotero dari kata kunci dan subjek
gallery-group-subcollections = Subkoleksi
gallery-group-subcollections-title = Kelompokkan menurut subkoleksi
gallery-group-classes = Kelas
gallery-group-classes-title = Kelompokkan menurut kelas
gallery-layout-cover = Sampul
gallery-layout-cover-title = Gambar sampul
gallery-layout-card = Kartu
gallery-layout-card-title = Reading cards
gallery-layout-annotations = Anotasi
gallery-layout-annotations-title = Sampul dengan semua anotasi
gallery-annotations-empty = Tidak ada anotasi
gallery-annotations-none-heading = Tidak ada anotasi
gallery-preview-none-heading = Tidak ada pratinjau
gallery-annotations-show-empty = Tampilkan item tanpa anotasi
gallery-layout-magazine = Pratinjau
gallery-layout-magazine-title = Sampul dengan kutipan pratinjau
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
gallery-note-add = Tambah catatan pribadi
gallery-note-edit = Edit catatan pribadi
gallery-note-remove = Hapus catatan pribadi
gallery-note-label = Catatan pribadi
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
magazine-shelf-watch = Tonton
magazine-shelf-watch-title = Video yang baru ditambahkan
magazine-shelf-listen = Dengar
magazine-shelf-listen-title = Audio yang baru ditambahkan
magazine-highlights = Sorotan
magazine-blurb-open = Buka kutipan ini di pembaca
gallery-options-aria = Opsi tampilan galeri
gallery-options-title = Opsi tampilan
gallery-menu-view = Tampilan
gallery-menu-sort = Urutkan
gallery-menu-group = Kelompokkan menurut
gallery-menu-type-size = Ukuran teks
gallery-type-small = Kecil
gallery-type-small-title = Teks pratinjau lebih kecil
gallery-type-large = Besar
gallery-type-large-title = Teks pratinjau lebih besar
gallery-in-this-collection = Di koleksi ini
gallery-open-collection = Buka { $name }
gallery-groups-nav-aria = Grup
gallery-group-jump = Tampilkan { $name }
gallery-prefs-summary = { $layout } / { $sort } / { $group }
gallery-page-of = Halaman { $page } dari { $total }
gallery-save-globally = Simpan sebagai default
gallery-save-globally-title = Simpan opsi ini sebagai default untuk semua koleksi
gallery-save-globally-active-title = Pengaturan koleksi ini berbeda dari default. Klik untuk menyimpannya sebagai default.
galleryTour-settings-title = Opsi galeri
galleryTour-settings-desc =
    Gallery is your reading-list view for this collection (separate from Syllabus classes). Open the menu in the corner to switch layout, sort, and grouping — we’ll walk through the layouts.
galleryTour-cover-title = Tampilan sampul
galleryTour-cover-desc =
    Sampul menampilkan setiap item sebagai gambar — buku, artikel, dan halaman web sekilas.
galleryTour-magazine-title = Tampilan pratinjau
galleryTour-magazine-desc =
    Pratinjau menampilkan setiap sampul di samping kutipannya, seperti Anotasi dengan teks alih-alih sorotan. Item tanpa pratinjau berada dalam baris sampul.
galleryTour-card-title = Tampilan kartu
galleryTour-card-desc =
    Cards show title, creators, and notes in a reading column. Here they’re grouped by item type so similar items sit together.
galleryTour-choose-title = Pilih default
galleryTour-choose-desc =
    Tata letak mana yang dipakai Galeri saat dibuka? Anda dapat mengubahnya nanti di preferensi Zotero Syllabus atau dengan Simpan sebagai default.
galleryTour-skip = Lewati

# Reading schedule
schedule-edit-settings = Sunting pengaturan jadwal bacaan
schedule-empty-title = Tidak ada bacaan terjadwal
schedule-empty-desc = Tambahkan tanggal bacaan ke kelas agar tampil di sini.
schedule-this-week = Minggu ini
schedule-next-week = Minggu depan
schedule-settings-title = Pengaturan Jadwal Bacaan
schedule-settings-library = Koleksi pustaka
schedule-settings-checkbox = Buat koleksi “Jadwal Bacaan”?
schedule-apply-to-pinned = Terapkan ke Pinned
schedule-day-managed-banner = Dikelola otomatis dari silabus Anda. Suntingan di sini akan ditimpa.
schedule-day-empty = Tidak ada bacaan terjadwal untuk hari ini.
schedule-window-empty = Belum ada bacaan dalam jendela jadwal. Tambahkan tanggal bacaan ke kelas agar tampil di sini.
schedule-no-dates = Tidak ada tanggal
schedule-class-named = { $nomenclature } { $number }: { $name }
schedule-of-collection = di { $name }
schedule-of-collection-in-library = di { $collection } ({ $library })
schedule-open-syllabus = Buka silabus { $title }
class-folder-managed-banner = Dikelola otomatis dari silabus ini. Suntingan di folder ini akan ditimpa.

# Pinned (Reading Schedule)
pinned-section-heading = Pinned
pinned-hide = Sembunyikan
pinned-show = Tampilkan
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
column-reading-instructions = Instruksi bacaan
column-status = Status
column-reading-time = Waktu baca
column-syllabus-info = Kelas / tugas silabus
column-syllabus-priority = Prioritas silabus
column-personal-reading-order = Urutan baca pribadi
column-class-hash = #{ $number }

# Progress / dialogs
dialog-save-export = Simpan ekspor silabus
progress-import-success-title = Impor berhasil
progress-import-success-text = Metadata silabus berhasil diimpor dan digabungkan
progress-import-error-title = Kesalahan impor
progress-import-bad-file = Letakkan berkas .syllabus
progress-print-preparing = Menyiapkan silabus…
progress-print-failed = Tidak dapat menyimpan silabus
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
dialog-save-pdf = Simpan PDF silabus
file-filter-pdf = PDF
dialog-save-word = Simpan silabus sebagai Word
file-filter-word = Word
dialog-save-markdown = Simpan silabus sebagai Markdown
file-filter-markdown = Markdown
dialog-save-html = Simpan silabus sebagai HTML
file-filter-html = HTML
progress-saving-pdf = Menyimpan PDF…
dialog-save-file = Simpan berkas
progress-translator-install-error = Kesalahan saat memasang pengikis daftar bacaan
progress-migrate-start =
    { $count ->
        [one] Memindahkan { $count } silabus ke catatan koleksi…
       *[other] Memindahkan { $count } silabus ke catatan koleksi…
    }
progress-migrate-item = Memindahkan { $current } dari { $total }…
progress-migrate-done =
    { $count ->
        [one] { $count } silabus dipindahkan
       *[other] { $count } silabus dipindahkan
    }
progress-migrate-empty-cleared =
    { $count ->
        [one] { $count } preferensi kosong dibersihkan
       *[other] { $count } preferensi kosong dibersihkan
    }
progress-migrate-not-found =
    { $count ->
        [one] { $count } koleksi tidak ditemukan
       *[other] { $count } koleksi tidak ditemukan
    }
progress-migrate-failed = { $count } gagal
progress-migrate-remaining = { $count } tersisa di preferensi
reading-time-minutes = { $minutes } mnt
reading-time-hours =
    { $hours ->
        [one] { $hours } jam
       *[other] { $hours } jam
    }
reading-time-hours-and-minutes =
    { $hours ->
        [one] { $hours } jam { $minutes } mnt
       *[other] { $hours } jam { $minutes } mnt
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
my-annotations-empty-color-filter = Tidak ada anotasi yang cocok dengan warna yang dipilih
my-annotations-empty-tag-filter = Tidak ada anotasi yang cocok dengan tag yang dipilih
my-annotations-empty-filters = Tidak ada anotasi yang cocok dengan filter yang dipilih
my-annotations-search-placeholder = Cari kutipan dan komentar
my-annotations-search-aria = Cari anotasi
my-annotations-search-clear = Hapus pencarian
my-annotations-search-scope-aria = Search in
my-annotations-search-scope-both = Annotations and Full Text
my-annotations-search-scope-annotations = Annotations Only
my-annotations-search-scope-fulltext = Full Text Only
my-annotations-empty-search = Tidak ada anotasi yang cocok dengan pencarian ini
my-annotations-desc = Your highlights and notes across sources, in chronological order.
my-annotations-order-newest-last = Newest last
my-annotations-order-newest-last-title = Oldest at the top, newest at the bottom
my-annotations-order-newest-first = Newest first
my-annotations-order-newest-first-title = Newest at the top, oldest at the bottom
annotations-quote-order-menu = Urutkan anotasi
annotations-quote-order-location = Lokasi
annotations-quote-order-location-title = Urutkan kutipan menurut posisi di dokumen
annotations-quote-order-date-added = Ditambahkan
annotations-quote-order-date-added-title = Urutkan kutipan menurut tanggal ditambahkan (terlama dulu)
annotations-activity-gap-later =
    { $unit ->
        [day] { $count ->
            [one] sehari kemudian
           *[other] { $count } hari kemudian
        }
        [week] { $count ->
            [one] seminggu kemudian
           *[other] { $count } minggu kemudian
        }
        [month] { $count ->
            [one] sebulan kemudian
           *[other] { $count } bulan kemudian
        }
        [year] { $count ->
            [one] setahun kemudian
           *[other] { $count } tahun kemudian
        }
       *[other] kemudian
    }
annotations-activity-gap-earlier =
    { $unit ->
        [day] { $count ->
            [one] sehari sebelumnya
           *[other] { $count } hari sebelumnya
        }
        [week] { $count ->
            [one] seminggu sebelumnya
           *[other] { $count } minggu sebelumnya
        }
        [month] { $count ->
            [one] sebulan sebelumnya
           *[other] { $count } bulan sebelumnya
        }
        [year] { $count ->
            [one] setahun sebelumnya
           *[other] { $count } tahun sebelumnya
        }
       *[other] sebelumnya
    }
my-annotations-load-previous = Load previous
my-annotations-load-previous-loading = Loading…
my-annotations-end = Your first annotation
my-annotations-end-search = Start of results
my-annotations-open-in-reader = Open in reader
my-annotations-area-image = Gambar anotasi area
my-annotations-open-feed = Buka umpan anotasi
my-annotations-isolated-for = Anotasi untuk { $title }
my-annotations-show-all-items = Tampilkan anotasi semua item
my-annotations-timeline-aria = Linimasa anotasi
my-annotations-timeline-untitled = Anotasi
my-annotations-timeline-gap = Celah antar bulan
my-annotations-timeline-year-gap = Celah antar tahun
my-annotations-timeline-collapse = Ciutkan linimasa
my-annotations-timeline-expand = Bentangkan linimasa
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
my-annotations-menu-color = Filter menurut warna
my-annotations-menu-color-clear = Hapus filter warna
my-annotations-menu-tag = Filter menurut tag
my-annotations-menu-tag-clear = Hapus filter tag
my-annotations-menu-tag-add = Tambah tag
my-annotations-menu-tag-remove = Hapus tag “{ $tag }”
my-annotations-color-swatch = { $color }
my-annotations-color-yellow = Kuning
my-annotations-color-light-yellow = Kuning muda
my-annotations-color-red = Merah
my-annotations-color-green = Hijau
my-annotations-color-blue = Biru
my-annotations-color-purple = Ungu
my-annotations-color-magenta = Magenta
my-annotations-color-orange = Oranye
my-annotations-color-gray = Abu-abu
my-annotations-menu-copy = Copy
my-annotations-menu-copy-desc = Applied when copying annotations from this feed.
my-annotations-copy-blockquote = Prefix with Markdown blockquotes (>)
my-annotations-copy-cite-key = Append Pandoc cite keys ({"[@…]"})
my-annotations-page = p. { $page }
my-annotations-stream-tags-aria = Tag
my-annotations-batch-aria = Tindakan batch anotasi
my-annotations-batch-selected =
    { $count ->
        [one] { $count } dipilih
       *[other] { $count } dipilih
    }
my-annotations-batch-select = Pilih anotasi
my-annotations-batch-tag = Tandai
my-annotations-batch-tag-placeholder = Nama tag
my-annotations-batch-tag-apply = Terapkan
my-annotations-batch-untag = Hapus tag
my-annotations-batch-untag-empty = Tidak ada tag pada anotasi yang dipilih
my-annotations-batch-untag-tag = Hapus tag “{ $tag }”
my-annotations-batch-recolour = Ubah warna
my-annotations-batch-recolour-swatch = Ubah warna menjadi { $color }
my-annotations-batch-clear = Batalkan semua pilihan
my-annotations-related =
    { $count ->
        [one] { $count } Terkait
       *[other] { $count } Terkait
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
tree-tooltip-reading-schedule = Jadwal Bacaan (dikelola otomatis)
tree-tooltip-auto-managed = Dikelola otomatis oleh Zotero Syllabus
tree-tooltip-syllabus = Silabus

# User guide sample items (created at tour time; not used as match keys)
tour-sample-reading-1 = Bacaan contoh: Memulai daftar mata kuliah
tour-sample-reading-2 = Bacaan contoh: Memberi anotasi sambil membaca
tour-sample-reading-3 = Bacaan contoh: Merencanakan minggu depan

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
curriculum-export = Ekspor
curriculum-export-pdf = PDF
curriculum-export-html = HTML
curriculum-dialog-save-html = Simpan peta kurikulum sebagai HTML
curriculum-publish-confirm-title = Terbitkan peta kurikulum secara online?
curriculum-publish-confirm-text = Ini mengunggah cuplikan peta, termasuk gambar sampul, ke URL publik. File lampiran tidak diunggah. Siapa pun yang memiliki tautan dapat membukanya.
curriculum-unpublish-title = Batalkan penerbitan peta kurikulum?
curriculum-unpublish-confirm = Hapus salinan online peta kurikulum ini? Tautan publik tidak akan berfungsi lagi.
curriculum-unpublish-failed = Tidak dapat membatalkan penerbitan peta kurikulum
curriculum-publish-status-button = Tautan publik
publish-status-live = Tautan publik aktif
select-collection-window =
    .title = Add collections / items
select-collection-title = Add collections / items
select-collection-dialog =
    .buttonlabelaccept = Select
    .buttonlabelextra1 = Sematkan kurikulum lain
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
curriculum-menu-add-to-curriculum = Tambahkan ke kurikulum

item-curriculum-pane-multi-selected = Select a single item to see its curriculum links.
item-curriculum-pane-empty = Not part of any curriculum yet.
item-curriculum-pane-part-of = Part of
item-curriculum-pane-open-curriculum = Open in Curriculum
item-curriculum-pane-via-curriculum = Via { $name }
item-curriculum-pane-preceding = Pre-reading
item-curriculum-pane-following = Read after
item-curriculum-pane-untitled-item = Untitled item
