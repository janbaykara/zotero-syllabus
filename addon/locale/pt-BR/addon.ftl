startup-begin = O complemento está carregando
startup-finish = O complemento está pronto
enable-syllabus-title = Transformar em um programa do curso?
enable-syllabus-message = Transformar “{ $name }” em um programa do curso? Uma nota de programa será armazenada nesta coleção.
enable-subcollections-title = Gerenciar subcoleções de aula?
enable-subcollections-message =
    Ativar esta opção permite que o complemento gerencie coleções filhas em “{ $name }”. Isso pode excluir ou reescrever pastas que você já tem.

    O que acontece:

    • Uma pasta é criada ou adotada por aula com leituras atribuídas e renomeada para corresponder ao programa (por exemplo, “Aula 1: Título”).

    • Aulas sem leituras atribuídas não recebem pasta. Pastas existentes dessas aulas são removidas.

    • Coleções filhas que não forem essas pastas de aula — e que não tiverem a própria nota de programa — serão excluídas. Os itens não são excluídos da biblioteca; permanecem na coleção pai.

    • Os itens de cada pasta de aula são sobrescritos a partir da nota do programa. Itens extras na pasta são removidos somente da pasta.

    • Remover uma aula do programa exclui essa pasta de aula.

    • Se você excluir uma pasta de aula que ainda tiver leituras atribuídas, o complemento a recria.

    Desativar depois interrompe o gerenciamento das pastas; as pastas existentes permanecem.

    Continuar?
enable-reading-schedule-collection-title = Gerar coleção Cronograma de leitura?
enable-reading-schedule-collection-message =
    Ativar esta opção cria uma coleção de nível superior “Cronograma de leitura” em Minha Biblioteca, com uma pasta para cada data de leitura (a partir de 10 dias atrás).

    O que acontece:

    • Pastas de data são criadas, renomeadas e preenchidas automaticamente a partir dos seus programas.

    • Os itens nessas pastas são sobrescritos a partir do cronograma. Itens extras são removidos somente da pasta — não da biblioteca.

    • Se você excluir a coleção ou uma pasta de data, o complemento a recria enquanto esta opção estiver ativa.

    • Programas de bibliotecas de grupo não são incluídos (itens não podem cruzar bibliotecas).

    Desativar depois exclui a coleção “Cronograma de leitura” e suas pastas de data. Os itens dos programas permanecem no lugar.

    Continuar?
disable-reading-schedule-collection-title = Remover coleção Cronograma de leitura?
disable-reading-schedule-collection-message =
    Desativar esta opção exclui a coleção gerenciada “Cronograma de leitura” e suas pastas de data.

    Os itens não são excluídos da sua biblioteca; permanecem nas coleções originais do programa.

    Continuar?
prefs-title = Zotero Syllabus
prefs-table-title = Título
prefs-table-detail = Detalhe
tabpanel-lib-tab-label = Aba da biblioteca
tabpanel-reader-tab-label = Aba do leitor
menu-toggle-bibliography = Alternar bibliografia
managed-folder-banner-title = Pasta gerenciada automaticamente
managed-folder-banner-class =
    Não adicione nem remova itens aqui. Esta pasta de aula é mantida em sincronia com o programa; edições manuais são sobrescritas.
managed-folder-banner-schedule =
    Não adicione nem remova itens aqui. Esta pasta do cronograma de leitura é mantida em sincronia com os seus programas; edições manuais são sobrescritas.
managed-folder-banner-pinned =
    Don’t add or remove items here. This folder mirrors items you’ve pinned; pin or unpin elsewhere to change membership.
menuHelp-openUserGuide = Abrir o guia do usuário do Zotero Syllabus
menuHelp-openDocumentation = Documentação do Zotero Syllabus
menuHelp-openDiscord = Discord
menuHelp-openIssues = GitHub Issues
menuHelp-openReddit = Reddit
menuHelp-openForum = Zotero Forum
userGuide-start-title = Bem-vindo ao Zotero Syllabus
userGuide-start-desc =
    Two ways to use a collection: Syllabus structures a course by class or week; Gallery is a reading list with covers and your own order — no classes required. Home, due dates, and an annotation feed sit alongside.
userGuide-start-close = Lembrar depois
userGuide-exit = Sair do tour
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
userGuide-collection-title = Começar por uma coleção
userGuide-collection-desc =
    Os programas ficam nas coleções. Abriremos uma coleção de prática “Syllabus Tour” com algumas leituras de exemplo.
userGuide-gallery-vs-syllabus-title = Gallery vs Syllabus
userGuide-gallery-vs-syllabus-desc =
    Same collection, two toolbar views. Gallery browses it as a reading list (covers and your own order). Syllabus organizes it by class or week for a course — after Turn into Syllabus. You can switch anytime; this tour continues with Syllabus.
userGuide-syllabusButton-title = Transformar em um programa
userGuide-syllabusButton-desc =
    Clique em Transformar em programa na barra de ferramentas dos itens para transformar esta coleção no esboço da disciplina. O tour mudará para lá automaticamente.
userGuide-addClass-title = Adicionar uma aula
userGuide-addClass-desc =
    Aulas (ou semanas / sessões — você pode renomeá-las depois) são as seções do seu programa. Adicione uma para começar.
userGuide-assign-title = Atribuir leituras
userGuide-assign-desc =
    Arraste itens para uma aula, ou clique com o botão direito → Atribuir a uma aula. Itens não atribuídos ficam em Leituras complementares.
userGuide-itemPane-title = Editar no painel do item
userGuide-itemPane-desc =
    Selecione uma leitura para definir número da aula, prioridade, instruções e status de conclusão na seção Tarefas de leitura.
userGuide-readingDate-title = Definir data de entrega da aula
userGuide-readingDate-desc =
    Cada aula pode ter uma data de leitura. Definiremos uma na Aula 1 quando você clicar em Avançar — depois você pode abrir o Cronograma de leitura.
userGuide-readingSchedule-title = Abrir Cronograma de leitura
userGuide-readingSchedule-desc =
    O Cronograma de leitura reúne aulas com datas de entrega em todos os seus programas. Avançar o abre para você ver o que vem pela frente.
userGuide-readingSchedule-light-title = Open Reading Schedule
userGuide-readingSchedule-light-desc =
    The Reading Schedule tab gathers class due dates across your syllabi. Next opens it from the tab bar.
userGuide-home-title = Home view
userGuide-home-desc =
    Open Home from the tab bar for shelves of pinned items, recently read, and upcoming deadlines in your library. Next opens it.
userGuide-subcollections-title = Opcional: pastas de aula
userGuide-subcollections-desc =
    Quer espelhos de pasta por aula? Ative Subcoleções de aula em Configurações. Deixe desligado, a menos que queira que o complemento gerencie pastas filhas.
userGuide-finish-title = Tudo pronto
userGuide-finish-desc =
    Reabra este tour a qualquer momento em Ajuda → Abrir o guia do usuário do Zotero Syllabus. Bons estudos!
userGuide-finish-community =
    Questions, bugs, or ideas? Join the conversation:
userGuide-link-discord = Discord
userGuide-link-issues = GitHub Issues
userGuide-link-forum = Zotero Forum
userGuide-link-reddit = Reddit
userGuide-finish-prefs-title = You’re set
userGuide-finish-prefs-desc =
    Turn views on or off anytime in Preferences → Zotero Syllabus → Views. You can reopen this tour from Help.
userGuide-empty-title = Organizar esta coleção por aula
userGuide-empty-desc =
    Adicione aulas para cada semana ou sessão e atribua as leituras. Você também pode fazer um tour guiado curto.
userGuide-empty-tour = Fazer o tour

# Shared
app-name = Zotero Syllabus
this-collection = esta coleção
untitled = Sem título
nav-back = Voltar
nav-previous = Anterior
nav-next = Avançar

# View tabs / toolbar
view-tab-checklist = Lista de verificação
view-tab-checklist-tooltip = Ver como lista de verificação
view-tab-syllabus = Programa
view-tab-syllabus-tooltip = Ver como programa do curso
view-tab-create-syllabus = Transformar em programa
view-tab-create-syllabus-tooltip = Transformar esta coleção em um programa do curso
view-tab-table = Tabela
view-tab-table-tooltip = Ver como tabela
view-tab-gallery = Galeria
view-tab-gallery-tooltip = Ver como galeria
view-tab-explorer = Home
toolbar-home-open = Open Home
view-tab-reading-schedule = Cronograma de leitura
reading-schedule-desc = Class due dates across your syllabi, so you can see what’s next.
view-tab-my-annotations = Annotations
toolbar-my-annotations-open = Open Annotation Feed
toolbar-reading-schedule-review = Revisar o Cronograma de leitura
toolbar-reading-schedule-open = Abrir Cronograma de leitura

# Context menus
menu-set-priority = Definir prioridade da atribuição
menu-none = (Nenhuma)
menu-assign-to-class = Atribuir a uma aula
menu-no-collection = (Nenhuma coleção selecionada)
menu-class-label = { $nomenclature } { $number }
menu-add-to-new-class = Adicionar à nova { $nomenclature } { $number }
menu-search-classes = Buscar aulas…
menu-set-reading-status = Definir status de leitura
status-done = Concluído
status-not-done = Não concluído

# Syllabus page
page-toc-title = Sumário
placeholder-add-title = Adicionar um título…
page-density-cycle = Alternar para { $next }
page-density-row = Linha
page-density-standard = Padrão
page-density-expanded = Expandido
page-reader-enable = Ativar caixas de seleção
page-reader-disable = Desativar caixas de seleção
page-export = Exportar arquivo de programa
page-import = Importar arquivo de programa
page-edit-settings = Editar configurações do programa
page-lock = Bloquear programa
page-unlock = Desbloquear programa
page-lock-search = Bloqueado durante a busca
page-view-options-aria = Syllabus view options
page-view-checkboxes = Mostrar caixas de seleção
page-view-notes = Mostrar notas
page-print = Salvar o programa como PDF, Word, Markdown ou HTML
page-save-pdf = PDF
page-save-word = Word
page-save-markdown = Markdown
page-save-html = HTML
page-publish = Publish online…
print-notes-excluded = As notas de aula são privadas e não serão incluídas.
placeholder-course-code = Código da disciplina
placeholder-institution = Instituição
placeholder-add-description = Adicionar uma descrição…
page-add-class = Adicionar { $nomenclature } { $number }
page-drop-import-file = Solte arquivos para adicioná-los a esta coleção
further-reading-heading = Leituras complementares
sort-label = Ordenar
further-reading-sort-aria = Ordenar leituras complementares
further-reading-add-readings-aria = Add items to further reading
sort-by-title = Título
sort-by-creator = Criador
sort-by-date = Data
further-reading-empty-desc = Os itens nesta seção ainda não foram atribuídos a nenhuma aula.
unnumbered-add-readings-aria = Add items to the unnumbered section
unnumbered-add-note-aria = Adicionar uma nota à seção sem número
unnumbered-dropzone-hint = Drag items here
further-reading-dropzone-hint = Drag items to { further-reading-heading }
toc-empty = Nenhuma aula disponível
placeholder-url = https://
links-delete = Excluir link
links-edit = Editar link
links-add = Adicionar link
bibliography-heading = Bibliografia

# Class groups / cards
mark-done = Marcar como concluído
mark-not-done = Marcar como não concluído
class-due-date-label = Data de entrega:
class-reset-sort = Redefinir ordem
class-move-up = Mover { $nomenclature } para cima
class-move-down = Mover { $nomenclature } para baixo
class-delete = Excluir { $nomenclature }
class-insert-here = Adicionar { $nomenclature } aqui
class-dropzone-hint = Arraste itens para { $nomenclature } { $number }
class-add-readings = Add items
class-add-readings-aria = Add items to { $nomenclature } { $number }
class-add-note = Adicionar nota
class-add-section = Adicionar seção
class-add-section-aria = Adicionar uma seção a { $nomenclature } { $number }
class-section-title-placeholder = Título da seção
class-section-description-placeholder = Adicionar uma descrição da seção…
class-section-delete = Remover seção
class-section-delete-aria = Remover a seção e mover seus itens para a aula
class-section-move-up = Mover seção para cima
class-section-move-down = Mover seção para baixo
class-section-dropzone-hint = Solte itens aqui
class-note-priority = Nota de aula
class-note-open = Abrir nota
due-date-clear = Limpar data de entrega
due-date-add = Adicionar data de entrega
placeholder-select-date = Selecionar data
item-in-publication = em { $name }
attachment-url = URL
attachment-pdf = PDF
attachment-snapshot = Instantâneo
attachment-epub = EPUB
attachment-html = HTML
attachment-doc = DOC
attachment-txt = TXT
attachment-zip = ZIP
attachment-file = Arquivo
attachment-view = Ver
attachment-open = Abrir { $label }
assignment-duplicate = Criar atribuição duplicada
assignment-duplicate-label = Duplicar
assignment-edit-instructions = Editar instruções de leitura
assignment-edit-instructions-label = Instruções
assignment-unassign-class = Remover da aula
assignment-unassign-syllabus = Remover do programa
assignment-unassign-label = Desatribuir
priority-set-to = Definir prioridade como { $name }
priority-clear = Limpar prioridade
priority-none = Sem prioridade
youtube-play = Reproduzir { $title } no YouTube

# Item pane
item-pane-not-found = Item não encontrado
item-pane-none-selected = Nenhum item selecionado
item-pane-n-selected = { $count } itens selecionados
item-pane-current-view = visão atual
item-pane-also-assigned = também atribuído a
item-pane-assignment-n = Tarefa #{ $number }
item-pane-assignment-for = para { $title }
item-pane-due = Entrega { $date }
item-pane-reference-material = Material de referência
item-pane-class-named = { $nomenclature } { $number }: { $title }
item-pane-mark-done = Marcar como concluído
placeholder-class-number = ex.: 1, 2, 3…
field-priority = Prioridade
field-instructions = Instruções
placeholder-instructions = Adicionar instruções para esta tarefa…
assignment-delete = Excluir tarefa
item-pane-select-collection = Selecione uma coleção para ver as tarefas do programa
item-pane-add-to-class = Adicionar a uma aula…
item-pane-create-assignment = Criar atribuição
item-pane-show-in-syllabus = Show in syllabus
add-to-class-window-title = Adicionar a uma aula
add-to-class-search = Buscar ementas e aulas
add-to-class-empty = Nenhuma aula correspondente
add-to-class-no-syllabi = Transforme uma coleção em ementa para atribuir leituras às aulas.
add-to-class-syllabus-in-library = { $syllabus } ({ $library })
add-to-class-choose-syllabus = Escolher uma ementa
add-to-class-choose-class = Escolher uma aula
add-to-class-search-link = Buscar…
add-to-class-back = Voltar
add-to-class-cancel = Cancelar

# Settings
settings-title = Configurações do programa
settings-window-title = Configurações de { $name }
settings-view = View
settings-view-desc = Density and checkboxes for this syllabus.
settings-density = Density
settings-file = Move or copy this syllabus
settings-file-desc = Use Zotero’s built-in RDF export and import — not a separate .syllabus file.
settings-file-zotero-rdf = To move a syllabus between libraries or machines: select the collection → File → Export Library… (or right-click → Export Collection…) as Zotero RDF, then File → Import… in the destination library. Syllabus structure travels with the collection note. Do not use a bespoke .syllabus file.
settings-back = Voltar à visão do programa
settings-nomenclature = Nomenclatura
settings-nomenclature-desc = Escolha o termo usado para as sessões individuais (por exemplo, “semana”, “aula”, “sessão”, “unidade”).
settings-singular = Forma singular
settings-nomenclature-placeholder = ex.: semana, aula, sessão, unidade
settings-plural-label = Forma plural:
settings-subcollections = Subcoleções de aula
settings-subcollections-desc = Quando ativado, cada aula com leituras atribuídas ganha uma pasta nesta coleção.
settings-subcollections-checkbox = Criar subcoleções?
settings-bib-style = Estilo de bibliografia
settings-bib-style-desc = Escolha um estilo CSL (Citation Style Language) para as referências bibliográficas.
settings-citation-style = Estilo de citação
settings-user-default = Padrão do usuário
settings-user-default-named = Padrão do usuário: { $name }
settings-priorities = Prioridades
settings-priorities-desc = Personalize nomes, cores e ordem das prioridades neste programa.
settings-priorities-global-title = Prioridades padrão globais
settings-priorities-global-desc = Novos programas copiam estas prioridades. Os existentes mantêm as próprias listas.
settings-priorities-global-link = Editar padrões globais…
settings-priorities-global-done = Concluído
settings-priorities-global-reset = Redefinir para padrões integrados
settings-priorities-set-global = Usar como padrões globais
settings-priorities-set-global-confirm-title = Usar como padrões globais?
settings-priorities-set-global-confirm-message =
    Isso substituirá suas prioridades padrão globais pelas prioridades deste programa. Novos programas copiarão estes nomes, cores e ordem. Programas existentes não mudam.
settings-priorities-set-global-done = Salvo como padrões globais para novos programas
settings-priorities-reset-global = Redefinir para padrões globais
settings-priorities-reset-global-confirm-title = Redefinir para padrões globais?
settings-priorities-reset-global-confirm-message =
    Isso substituirá as prioridades deste programa pelos seus padrões globais. Leituras que usam prioridades fora da lista global precisarão ser movidas ou limpas.
settings-priorities-reset-global-done = Prioridades redefinidas para os padrões globais
settings-add-priority = Adicionar nova prioridade
settings-add-priority-button = Adicionar prioridade
settings-new-priority-name = Nova prioridade
settings-priority-move-up = Mover para cima
settings-priority-move-down = Mover para baixo
settings-priority-color = Cor da prioridade
settings-priority-name-placeholder = Nome da prioridade
settings-priority-delete = Excluir prioridade
settings-priority-delete-title = Excluir prioridade?
settings-priority-delete-message =
    { $count ->
        [one] { $count } leitura usa “{ $name }”. Escolha o que fazer com ela antes de excluir esta prioridade.
       *[other] { $count } leituras usam “{ $name }”. Escolha o que fazer com elas antes de excluir esta prioridade.
    }
settings-priority-delete-migrate-label = Mover leituras para
settings-priority-delete-migrate = Mover e excluir
settings-priority-delete-clear = Limpar prioridade
settings-priority-delete-cancel = Cancelar
settings-priority-name-label = Nome
settings-priority-preview = Prévia:
priority-default-course-info = Informações da disciplina
priority-default-essential = Obrigatória
priority-default-recommended = Recomendada
priority-default-optional = Opcional

# Gallery
gallery-pinned-header =
    Items you’ve pinned for quick access. Pin or unpin from an item’s context menu or the Reading Schedule. Collections you pin stay on Home and Reading Schedule, not in this folder.
gallery-add-readings-aria = Add items to this collection
gallery-add-items = Add items
gallery-empty-filtered = Nenhum item correspondente.
gallery-empty = Nenhum item nesta coleção.
gallery-empty-title = Start a reading list
gallery-empty-desc =
    Add papers, books, or articles to this collection. Choose Reading order in the sort menu to arrange them, and optionally add a short description under the title.
gallery-untagged = Sem etiquetas
gallery-untagged-desc = Os itens nesta seção não têm etiquetas.
gallery-uncredited = Sem criador
gallery-uncredited-desc = Os itens nesta seção não têm criador.
gallery-empty-subcollections = Nenhuma subcoleção ou item nesta coleção.
gallery-unnumbered = Sem número
gallery-unnumbered-desc = Atribuído sem número de aula.
gallery-sort-auto = Auto
gallery-sort-auto-title = Automatic order (reading order when set, otherwise collection order)
gallery-sort-auto-title-syllabus = Automatic order (reading order, then class, then collection)
gallery-sort-az = A–Z
gallery-sort-az-title = Ordenar A–Z
gallery-sort-date = Publicado
gallery-sort-date-title = Ordenar por data de publicação (mais recentes primeiro)
gallery-sort-date-added = Adicionado
gallery-sort-date-added-title = Ordenar por data de adição (mais recentes primeiro)
gallery-sort-personal-order = Ordem de leitura
gallery-sort-personal-order-title = Ordem de leitura pessoal (arraste para reordenar)
gallery-personal-order-unordered = Sem ordem
gallery-personal-order-unordered-empty = Drag items here to remove them from your reading order
gallery-personal-order-landing-label = Reading order
gallery-personal-order-landing-empty = Drag items here to set your reading order
personal-reading-order-menu-add = Adicionar à ordem de leitura da coleção
personal-reading-order-menu-remove = Remover da ordem de leitura da coleção
gallery-sort-last-read = Last Read
gallery-sort-last-read-title = Sort by last read (most recent first)
gallery-group-none = Nenhum
gallery-group-none-title = Sem agrupamento
gallery-group-auto = Automático
gallery-group-auto-title = Agrupamento automático
gallery-group-type = Tipo
gallery-group-type-title = Agrupar por tipo de item
gallery-group-creator = Criador
gallery-group-creator-title = Agrupar por criador
gallery-group-tags = Etiquetas
gallery-group-tags-title = Agrupar por etiquetas
gallery-include-automatic-tags = Incluir etiquetas automáticas
gallery-include-automatic-tags-title = Incluir etiquetas que o Zotero adiciona a partir de palavras-chave e assuntos
gallery-group-subcollections = Subcoleções
gallery-group-subcollections-title = Agrupar por subcoleções
gallery-group-classes = Aulas
gallery-group-classes-title = Agrupar por aulas
gallery-layout-cover = Capa
gallery-layout-cover-title = Arte de capa
gallery-layout-card = Cartão
gallery-layout-card-title = Reading cards
gallery-layout-annotations = Anotações
gallery-layout-annotations-title = Capas com todas as anotações
gallery-annotations-empty = Nenhuma anotação
gallery-annotations-none-heading = Sem anotações
gallery-preview-none-heading = Sem prévia
gallery-annotations-show-empty = Mostrar itens sem anotações
gallery-layout-magazine = Prévia
gallery-layout-magazine-title = Capas com trechos de prévia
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
gallery-menu-packing = Empacotamento
gallery-packing-vertical = Vertical
gallery-packing-vertical-title = Capas com resumos em uma pilha de leitura
gallery-packing-grid = Grade
gallery-packing-grid-title = Azulejos de revista do mesmo tamanho
gallery-packing-packed = Compacto
gallery-packing-packed-title = Layout de revista com tamanhos mistos

# Gallery notes (collection-scoped child notes)
gallery-note-add = Adicionar nota pessoal
gallery-note-edit = Editar nota pessoal
gallery-note-remove = Remover nota pessoal
gallery-note-label = Nota pessoal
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
magazine-shelf-watch = Assistir
magazine-shelf-watch-title = Vídeos adicionados recentemente
magazine-shelf-listen = Ouvir
magazine-shelf-listen-title = Áudio adicionado recentemente
magazine-highlights = Destaques
magazine-blurb-open = Abrir este trecho no leitor
gallery-options-aria = Opções da visão Galeria
gallery-options-title = Opções de visualização
gallery-menu-view = Visualização
gallery-menu-sort = Ordenar
gallery-menu-group = Agrupar por
gallery-menu-type-size = Tamanho do texto
gallery-type-small = Pequeno
gallery-type-small-title = Texto de prévia menor
gallery-type-large = Grande
gallery-type-large-title = Texto de prévia maior
gallery-in-this-collection = Nesta coleção
gallery-open-collection = Ir para { $name }
gallery-groups-nav-aria = Grupos
gallery-group-jump = Mostrar { $name }
gallery-prefs-summary = { $layout } / { $sort } / { $group }
gallery-page-of = Página { $page } de { $total }
gallery-save-globally = Salvar como padrão
gallery-save-globally-title = Salvar esta opção como padrão para todas as coleções
gallery-save-globally-active-title = A configuração desta coleção difere do padrão. Clique para salvá-la como padrão.
galleryTour-settings-title = Opções da galeria
galleryTour-settings-desc =
    Gallery is your reading-list view for this collection (separate from Syllabus classes). Open the menu in the corner to switch layout, sort, and grouping — we’ll walk through the layouts.
galleryTour-cover-title = Vista Capa
galleryTour-cover-desc =
    Capa mostra cada item como arte — livros, artigos e páginas da web de relance.
galleryTour-magazine-title = Visualização Prévia
galleryTour-magazine-desc =
    A prévia mostra cada capa ao lado do trecho, como Anotações com textos em vez de destaques. Itens sem prévia ficam em uma fileira de capas.
galleryTour-card-title = Vista Cartões
galleryTour-card-desc =
    Cards show title, creators, and notes in a reading column. Here they’re grouped by item type so similar items sit together.
galleryTour-choose-title = Escolher o padrão
galleryTour-choose-desc =
    Com qual layout a Galeria deve abrir? Você pode mudar depois nas preferências do Zotero Syllabus ou com Salvar como padrão.
galleryTour-skip = Pular

# Reading schedule
schedule-edit-settings = Editar configurações do cronograma de leitura
schedule-empty-title = Nenhuma leitura agendada
schedule-empty-desc = Adicione datas de leitura às aulas para vê-las aqui.
schedule-this-week = Esta semana
schedule-next-week = Próxima semana
schedule-settings-title = Configurações do cronograma de leitura
schedule-settings-library = Coleção da biblioteca
schedule-settings-checkbox = Gerar coleção “Cronograma de leitura”?
schedule-apply-to-pinned = Aplicar a Pinned
schedule-day-managed-banner = Gerenciado automaticamente a partir dos seus programas. Edições aqui são sobrescritas.
schedule-day-empty = Nenhuma leitura agendada para este dia.
schedule-window-empty = Ainda não há leituras na janela do cronograma. Adicione datas de leitura às aulas para vê-las aqui.
schedule-no-dates = Sem datas
schedule-class-named = { $nomenclature } { $number }: { $name }
schedule-of-collection = em { $name }
schedule-of-collection-in-library = em { $collection } ({ $library })
schedule-open-syllabus = Abrir programa de { $title }
class-folder-managed-banner = Gerenciado automaticamente a partir deste programa. Edições nesta pasta são sobrescritas.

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
column-reading-instructions = Instruções de leitura
column-status = Status
column-reading-time = Tempo de leitura
column-syllabus-info = Aula / atribuição do programa
column-syllabus-priority = Prioridade do programa
column-personal-reading-order = Ordem de leitura pessoal
column-class-hash = #{ $number }

# Progress / dialogs
dialog-save-export = Salvar exportação do programa
progress-import-success-title = Importação bem-sucedida
progress-import-success-text = Metadados do programa importados e mesclados com sucesso
progress-import-error-title = Erro de importação
progress-import-bad-file = Solte um arquivo .syllabus
progress-print-preparing = Preparando o programa…
progress-print-failed = Não foi possível salvar o programa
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
dialog-save-pdf = Salvar PDF do programa
file-filter-pdf = PDF
dialog-save-word = Salvar programa como Word
file-filter-word = Word
dialog-save-markdown = Salvar programa como Markdown
file-filter-markdown = Markdown
dialog-save-html = Salvar programa como HTML
file-filter-html = HTML
progress-saving-pdf = Salvando PDF…
dialog-save-file = Salvar arquivo
progress-translator-install-error = Erro ao instalar os coletores de listas de leitura
progress-migrate-start =
    { $count ->
        [one] Migrando { $count } programa para notas de coleção…
       *[other] Migrando { $count } programas para notas de coleção…
    }
progress-migrate-item = Migrando { $current } de { $total }…
progress-migrate-done =
    { $count ->
        [one] { $count } programa migrado
       *[other] { $count } programas migrados
    }
progress-migrate-empty-cleared =
    { $count ->
        [one] { $count } preferência vazia limpa
       *[other] { $count } preferências vazias limpas
    }
progress-migrate-not-found =
    { $count ->
        [one] { $count } coleção não encontrada
       *[other] { $count } coleções não encontradas
    }
progress-migrate-failed = { $count } falhou
progress-migrate-remaining = { $count } restante(s) nas preferências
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
my-annotations-empty-color-filter = Nenhuma anotação corresponde às cores selecionadas
my-annotations-empty-tag-filter = Nenhuma anotação corresponde às etiquetas selecionadas
my-annotations-empty-filters = Nenhuma anotação corresponde aos filtros selecionados
my-annotations-search-placeholder = Pesquisar citações e comentários
my-annotations-search-aria = Pesquisar anotações
my-annotations-search-clear = Limpar pesquisa
my-annotations-search-scope-aria = Search in
my-annotations-search-scope-both = Annotations and Full Text
my-annotations-search-scope-annotations = Annotations Only
my-annotations-search-scope-fulltext = Full Text Only
my-annotations-empty-search = Nenhuma anotação corresponde a esta pesquisa
my-annotations-desc = Your highlights and notes across sources, in chronological order.
my-annotations-order-newest-last = Newest last
my-annotations-order-newest-last-title = Oldest at the top, newest at the bottom
my-annotations-order-newest-first = Newest first
my-annotations-order-newest-first-title = Newest at the top, oldest at the bottom
annotations-quote-order-menu = Ordenar anotações
annotations-quote-order-location = Local
annotations-quote-order-location-title = Ordenar citações pela posição no documento
annotations-quote-order-date-added = Adicionado
annotations-quote-order-date-added-title = Ordenar citações pela data de adição (mais antigas primeiro)
annotations-activity-gap-later =
    { $unit ->
        [day] { $count ->
            [one] um dia depois
           *[other] { $count } dias depois
        }
        [week] { $count ->
            [one] uma semana depois
           *[other] { $count } semanas depois
        }
        [month] { $count ->
            [one] um mês depois
           *[other] { $count } meses depois
        }
        [year] { $count ->
            [one] um ano depois
           *[other] { $count } anos depois
        }
       *[other] depois
    }
annotations-activity-gap-earlier =
    { $unit ->
        [day] { $count ->
            [one] um dia antes
           *[other] { $count } dias antes
        }
        [week] { $count ->
            [one] uma semana antes
           *[other] { $count } semanas antes
        }
        [month] { $count ->
            [one] um mês antes
           *[other] { $count } meses antes
        }
        [year] { $count ->
            [one] um ano antes
           *[other] { $count } anos antes
        }
       *[other] antes
    }
my-annotations-load-previous = Load previous
my-annotations-load-previous-loading = Loading…
my-annotations-end = Your first annotation
my-annotations-end-search = Start of results
my-annotations-open-in-reader = Open in reader
my-annotations-area-image = Imagem da anotação de área
my-annotations-open-feed = Abrir o feed de anotações
my-annotations-isolated-for = Anotações de { $title }
my-annotations-show-all-items = Mostrar anotações de todos os itens
my-annotations-timeline-aria = Linha do tempo das anotações
my-annotations-timeline-untitled = Anotação
my-annotations-timeline-gap = Intervalo entre meses
my-annotations-timeline-year-gap = Intervalo entre anos
my-annotations-timeline-collapse = Recolher a linha do tempo
my-annotations-timeline-expand = Expandir a linha do tempo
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
my-annotations-menu-color = Filtrar por cor
my-annotations-menu-color-clear = Limpar filtro de cor
my-annotations-menu-tag = Filtrar por etiqueta
my-annotations-menu-tag-clear = Limpar filtro de etiqueta
my-annotations-menu-tag-add = Adicionar etiqueta
my-annotations-menu-tag-remove = Remover etiqueta “{ $tag }”
my-annotations-color-swatch = { $color }
my-annotations-color-yellow = Amarelo
my-annotations-color-light-yellow = Amarelo claro
my-annotations-color-red = Vermelho
my-annotations-color-green = Verde
my-annotations-color-blue = Azul
my-annotations-color-purple = Roxo
my-annotations-color-magenta = Magenta
my-annotations-color-orange = Laranja
my-annotations-color-gray = Cinza
my-annotations-menu-copy = Copy
my-annotations-menu-copy-desc = Applied when copying annotations from this feed.
my-annotations-copy-blockquote = Prefix with Markdown blockquotes (>)
my-annotations-copy-cite-key = Append Pandoc cite keys ({"[@…]"})
my-annotations-page = p. { $page }
my-annotations-stream-tags-aria = Etiquetas
my-annotations-batch-aria = Ações em lote de anotações
my-annotations-batch-selected =
    { $count ->
        [one] { $count } selecionada
       *[other] { $count } selecionadas
    }
my-annotations-batch-select = Selecionar anotação
my-annotations-batch-tag = Etiquetar
my-annotations-batch-tag-placeholder = Nome da etiqueta
my-annotations-batch-tag-apply = Aplicar
my-annotations-batch-untag = Remover etiqueta
my-annotations-batch-untag-empty = Nenhuma etiqueta nas anotações selecionadas
my-annotations-batch-untag-tag = Remover etiqueta “{ $tag }”
my-annotations-batch-recolour = Recolorir
my-annotations-batch-recolour-swatch = Recolorir para { $color }
my-annotations-batch-clear = Desmarcar tudo
my-annotations-related =
    { $count ->
        [one] { $count } Relacionado(s)
       *[other] { $count } Relacionado(s)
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
tree-tooltip-reading-schedule = Cronograma de leitura (gerenciado automaticamente)
tree-tooltip-auto-managed = Gerenciado automaticamente pelo Zotero Syllabus
tree-tooltip-syllabus = Programa

# User guide sample items (created at tour time; not used as match keys)
tour-sample-reading-1 = Leitura de exemplo: Começando com listas da disciplina
tour-sample-reading-2 = Leitura de exemplo: Anotar enquanto lê
tour-sample-reading-3 = Leitura de exemplo: Planejar a semana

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
curriculum-dialog-save-html = Salvar mapa curricular como HTML
curriculum-publish-confirm-title = Publicar o mapa curricular on-line?
curriculum-publish-confirm-text = Isso envia um instantâneo do mapa, incluindo as imagens de capa, para uma URL pública. Os arquivos anexados não são enviados. Qualquer pessoa com o link pode abri-lo.
curriculum-unpublish-title = Despublicar o mapa curricular?
curriculum-unpublish-confirm = Remover a cópia on-line deste mapa curricular? O link público deixará de funcionar.
curriculum-unpublish-failed = Não foi possível despublicar o mapa curricular
curriculum-publish-status-button = Link público
publish-status-live = O link público está ativo
select-collection-window =
    .title = Add collections / items
select-collection-title = Add collections / items
select-collection-dialog =
    .buttonlabelaccept = Select
    .buttonlabelextra1 = Incorporar outro currículo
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
curriculum-menu-add-to-curriculum = Adicionar ao currículo

item-curriculum-pane-multi-selected = Select a single item to see its curriculum links.
item-curriculum-pane-empty = Not part of any curriculum yet.
item-curriculum-pane-part-of = Part of
item-curriculum-pane-open-curriculum = Open in Curriculum
item-curriculum-pane-via-curriculum = Via { $name }
item-curriculum-pane-preceding = Pre-reading
item-curriculum-pane-following = Read after
item-curriculum-pane-untitled-item = Untitled item
