import type { Locale } from '../i18n';

/**
 * Interface chrome shared by every case study: the labels of the screenshot desktop, Spider
 * Solitaire and the results terminal. None of it is case-study content; anything that names a
 * project (window titles, log lines, terminal status) lives in that project's content.
 */
export const chrome = {
  pt: {
    // The gallery is a small desktop: a terminal-style title over a violet-framed screen with the
    // capture files as desktop icons, their windows (open, minimize, maximize, close), a taskbar with a
    // start menu, and one bonus app, Spider Solitaire. Labels for every control and the game's words.
    gallery: {
      title: 'Capturas de tela',
      desktop: 'Área de trabalho',
      taskbar: 'Barra de tarefas',
      start: 'Iniciar',
      startMenu: 'Menu iniciar',
      // The desktop's two folders: the case's captures, and the games (Spider Solitaire).
      folders: { shots: 'Capturas de Tela', games: 'Jogos' },
      openWindows: 'Janelas abertas',
      workspace: 'Janelas de captura',
      captureInfo: 'descricao.txt',
      minimize: 'Minimizar',
      maximize: 'Maximizar',
      restore: 'Restaurar',
      closeWindow: 'Fechar',
      open: 'Abrir',
      clock: 'Relógio',
      spider: {
        file: 'spider.exe',
        title: 'Paciência Spider',
        newGame: 'Novo jogo',
        undo: 'Desfazer',
        deal: 'Distribuir',
        dealsLeft: '{n} distribuições restantes',
        moves: 'Jogadas',
        score: 'Pontos',
        runs: 'Sequências completas',
        column: 'coluna {n}',
        emptyColumn: 'Coluna {n} vazia',
        fillFirst: 'Preencha as colunas vazias antes de distribuir.',
        noMove: 'Sem jogada para essa carta.',
        noStock: 'Não há mais cartas para distribuir.',
        runDone: 'Sequência completa!',
        won: 'Você venceu!',
        wonDetail: 'Oito sequências de K a A, cada uma de um naipe.',
        hint: 'Arraste uma carta ou sequência, ou clique para mover automaticamente.',
        suits: 'Naipes',
        suitNames: ['de espadas', 'de copas', 'de paus', 'de ouros'],
      },
    },
    resultsTerminal: {
      title: 'terminal',
      checks: 'resultados',
      figures: 'leitura',
      refresh: 'Clique aqui para atualizar',
      // The replay is a visual simulation: nothing is fetched, and screen readers are told so.
      refreshNote: ' (repete a verificação na tela, sem buscar dados)',
      refreshing: 'atualizando…',
      done: 'Verificação concluída: {n} de {n} resultados.',
    },
  },
  en: {
    gallery: {
      title: 'Screen captures',
      desktop: 'Desktop',
      taskbar: 'Taskbar',
      start: 'Start',
      startMenu: 'Start menu',
      folders: { shots: 'Screenshots', games: 'Games' },
      openWindows: 'Open windows',
      workspace: 'Capture windows',
      captureInfo: 'description.txt',
      minimize: 'Minimize',
      maximize: 'Maximize',
      restore: 'Restore',
      closeWindow: 'Close',
      open: 'Open',
      clock: 'Clock',
      spider: {
        file: 'spider.exe',
        title: 'Spider Solitaire',
        newGame: 'New game',
        undo: 'Undo',
        deal: 'Deal',
        dealsLeft: '{n} deals left',
        moves: 'Moves',
        score: 'Score',
        runs: 'Completed runs',
        column: 'column {n}',
        emptyColumn: 'Empty column {n}',
        fillFirst: 'Fill the empty columns before dealing.',
        noMove: 'No move for that card.',
        noStock: 'No cards left to deal.',
        runDone: 'Run complete!',
        won: 'You won!',
        wonDetail: 'Eight runs from K to A, each in one suit.',
        hint: 'Drag a card or run, or click it to move it automatically.',
        suits: 'Suits',
        suitNames: ['of spades', 'of hearts', 'of clubs', 'of diamonds'],
      },
    },
    resultsTerminal: {
      title: 'terminal',
      checks: 'results',
      figures: 'readout',
      refresh: 'Click here to refresh',
      refreshNote: ' (replays the on-screen check; no data is fetched)',
      refreshing: 'refreshing…',
      done: 'Check complete: {n} of {n} results.',
    },
  },
} satisfies Record<Locale, unknown>;
