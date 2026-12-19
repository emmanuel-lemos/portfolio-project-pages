import { pixelGrid } from '../art/icons';

/**
 * Spider Solitaire: the bonus app on the Screenshots desktop. Loaded on demand, the first time its
 * window opens.
 *
 * Rules (the classic game): 104 cards (eight runs of A–K, in one, two or four suits: spades;
 * spades and hearts; all four), ten columns dealt 6·6·6·6·5·5·5·5·5·5 with only the last card of
 * each face up, 50 left in the stock (five deals of ten). Any card may go onto a card one rank
 * higher, or into an empty column, but only a descending run of one suit moves as a group. A full
 * K→A run of one suit leaves the table. Dealing needs every column filled. Score: 500, −1 per
 * move, +100 per run.
 *
 * Every card is one persistent element positioned with a transform, so any change of state (move,
 * deal, undo, a run leaving) is just a new layout and the cards glide there by CSS transition.
 * Drag a card or a run with the pointer; a click (or Enter on a focused card) moves it to the best
 * legal place automatically.
 */
export interface SpiderText {
  newGame: string;
  undo: string;
  deal: string;
  dealsLeft: string;
  moves: string;
  score: string;
  runs: string;
  column: string;
  emptyColumn: string;
  fillFirst: string;
  noMove: string;
  noStock: string;
  runDone: string;
  won: string;
  wonDetail: string;
  hint: string;
  suits: string;
  suitNames: string[];
}

interface Card {
  id: number;
  rank: number;
  suit: number;
  up: boolean;
  el: HTMLButtonElement;
}

interface Snapshot {
  cols: number[][];
  up: number[];
  stock: number[];
  done: number[][];
  moves: number;
  score: number;
}

const RANK = ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const COLS = 10;
// Suits in the order the modes add them: spades, then hearts, then clubs and diamonds.
const SUITS = ['suit-spade', 'suit-heart', 'suit-club', 'suit-diamond'] as const;
const RED = new Set([1, 3]);
const MODES = [1, 2, 4];

const svg = (name: Parameters<typeof pixelGrid>[0], cls: string) => {
  const { d, cols, rows } = pixelGrid(name);
  return `<svg class="${cls}" viewBox="0 0 ${cols} ${rows}" aria-hidden="true" focusable="false" shape-rendering="crispEdges"><path fill="currentColor" d="${d}"/></svg>`;
};

export function mountSpider(root: HTMLElement, text: SpiderText) {
  const board = root.querySelector<HTMLElement>('[data-board]')!;
  const newBtn = root.querySelector<HTMLButtonElement>('[data-new]')!;
  const suitsBtn = root.querySelector<HTMLButtonElement>('[data-suits]')!;
  const suitsOut = root.querySelector<HTMLElement>('[data-suits-count]')!;
  const undoBtn = root.querySelector<HTMLButtonElement>('[data-undo]')!;
  const stockBtn = root.querySelector<HTMLButtonElement>('[data-stock]')!;
  const stockCount = root.querySelector<HTMLElement>('[data-stock-count]')!;
  const stockBacks = root.querySelector<HTMLElement>('[data-stock-backs]')!;
  const movesOut = root.querySelector<HTMLElement>('[data-moves]')!;
  const scoreOut = root.querySelector<HTMLElement>('[data-score]')!;
  const runPips = [...root.querySelectorAll<HTMLElement>('[data-runs] li')];
  const status = root.querySelector<HTMLElement>('[data-status]')!;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  const cards: Card[] = [];
  let cols: Card[][] = [];
  let stock: Card[] = [];
  let done: Card[][] = [];
  let moves = 0;
  let score = 500;
  let history: Snapshot[] = [];
  let mode = 1;
  const slots: HTMLElement[] = [];
  const geo = { cw: 0, ch: 0, gap: 0, step: 0, x: (c: number) => c, y: [] as number[][] };

  // ---------- Elements ----------
  for (let c = 0; c < COLS; c++) {
    const slot = document.createElement('span');
    slot.className = 'slot-outline';
    slot.setAttribute('aria-hidden', 'true');
    board.append(slot);
    slots.push(slot);
  }
  for (let id = 0; id < 104; id++) {
    const rank = (id % 13) + 1;
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'card';
    el.dataset.id = String(id);
    el.innerHTML = `<span class="card-inner"><span class="face"></span><span class="back">${svg('spider-lg', 'back-mark')}</span></span>`;
    board.append(el);
    cards.push({ id, rank, suit: 0, up: false, el });
  }
  // The suits follow the mode: each of the eight runs (ids 13k…13k+12) takes the next suit in turn.
  const dress = () => {
    for (const card of cards) {
      card.suit = Math.floor(card.id / 13) % mode;
      const face = card.el.querySelector('.face')!;
      face.innerHTML = `<span class="idx">${RANK[card.rank]}${svg(SUITS[card.suit], 'suit')}</span>${svg(SUITS[card.suit], 'pip')}`;
      card.el.classList.toggle('card--red', RED.has(card.suit));
    }
    suitsOut.textContent = String(mode);
    suitsBtn.setAttribute('aria-label', `${text.suits}: ${mode}`);
  };
  const name = (card: Card) => `${RANK[card.rank]} ${text.suitNames[card.suit]}`;
  const won = document.createElement('div');
  won.className = 'won';
  won.hidden = true;
  won.innerHTML = `${svg('spider-lg', 'won-mark')}<p class="won-title">${text.won}</p><p class="won-detail">${text.wonDetail}</p>`;
  const again = document.createElement('button');
  again.type = 'button';
  again.className = 'game-btn game-btn--primary';
  again.textContent = text.newGame;
  won.append(again);
  board.append(won);

  // ---------- Helpers ----------
  const say = (message: string) => {
    status.textContent = message;
  };
  const top = (c: number) => cols[c][cols[c].length - 1];
  const locate = (card: Card) => {
    for (let c = 0; c < COLS; c++) {
      const i = cols[c].indexOf(card);
      if (i >= 0) return { c, i };
    }
    return null;
  };
  // A movable run: face up, one suit, descending by one from index i to the column's end.
  const follows = (a: Card, b: Card) => b.up && b.suit === a.suit && b.rank === a.rank - 1;
  const isRun = (c: number, i: number) => {
    const col = cols[c];
    if (!col[i]?.up) return false;
    for (let k = i + 1; k < col.length; k++) if (!follows(col[k - 1], col[k])) return false;
    return true;
  };
  const legal = (moving: Card, to: number) => (cols[to].length === 0 ? true : top(to).up && top(to).rank === moving.rank + 1);

  const snapshot = (): Snapshot => ({
    cols: cols.map((col) => col.map((card) => card.id)),
    up: cards.filter((card) => card.up).map((card) => card.id),
    stock: stock.map((card) => card.id),
    done: done.map((run) => run.map((card) => card.id)),
    moves,
    score,
  });
  const remember = () => {
    history.push(snapshot());
    if (history.length > 300) history.shift();
  };

  // ---------- Layout ----------
  const stockPoint = () => {
    const b = board.getBoundingClientRect();
    const s = stockBtn.getBoundingClientRect();
    return { x: s.left - b.left, y: s.top - b.top, scale: Math.min(1, s.height / Math.max(1, geo.ch)) };
  };
  const pipPoint = () => {
    const b = board.getBoundingClientRect();
    const p = runPips[Math.min(done.length, runPips.length) - 1]?.getBoundingClientRect() ?? stockBtn.getBoundingClientRect();
    return { x: p.left - b.left, y: p.top - b.top, scale: Math.min(1, p.height / Math.max(1, geo.ch)) };
  };

  const measure = () => {
    const W = board.clientWidth;
    const H = board.clientHeight;
    const gap = Math.max(3, Math.round(W * 0.012));
    const cw = Math.max(20, Math.floor((W - gap * (COLS + 1)) / COLS));
    const ch = Math.min(Math.round(cw * 1.4), Math.round(H * 0.4));
    geo.cw = cw;
    geo.ch = ch;
    geo.gap = gap;
    geo.x = (c: number) => gap + c * (cw + gap);
    board.style.setProperty('--cw', `${cw}px`);
    board.style.setProperty('--ch', `${ch}px`);
    // Each column's offsets: face-down cards show a sliver, face-up ones their index; a column that
    // would run off the board closes up evenly.
    geo.y = cols.map((col) => {
      const down = Math.max(3, Math.round(ch * 0.1));
      const up = Math.max(11, Math.round(ch * 0.26));
      const steps = col.slice(0, -1).map((card) => (card.up ? up : down));
      const total = steps.reduce((a, b) => a + b, 0);
      const room = H - ch - gap * 2;
      const f = total > room && total > 0 ? room / total : 1;
      let y = gap;
      return col.map((_, i) => {
        const at = y;
        y += (steps[i] ?? 0) * f;
        return Math.round(at);
      });
    });
  };

  const place = (card: Card, x: number, y: number, scale = 1) => {
    card.el.style.transform = `translate(${x}px, ${y}px)${scale !== 1 ? ` scale(${scale})` : ''}`;
  };

  let liftTimer = 0;
  /** Lays every card out. `lifted` cards fly above the others until they land; `stagger` delays each in turn. */
  const layout = ({ lifted = [] as Card[], stagger = 0 } = {}) => {
    measure();
    slots.forEach((slot, c) => {
      slot.style.transform = `translate(${geo.x(c)}px, ${geo.gap}px)`;
      slot.setAttribute('aria-label', text.emptyColumn.replace('{n}', String(c + 1)));
    });
    const sp = stockPoint();
    stock.forEach((card) => {
      card.el.dataset.zone = 'stock';
      card.el.style.zIndex = '1';
      card.el.tabIndex = -1;
      place(card, sp.x, sp.y, sp.scale);
    });
    cols.forEach((col, c) => {
      col.forEach((card, i) => {
        card.el.dataset.zone = 'table';
        card.el.dataset.up = card.up ? '1' : '';
        const lift = lifted.indexOf(card);
        card.el.style.zIndex = String(lift >= 0 ? 400 + lift : 10 + i);
        if (stagger && lift >= 0) card.el.style.transitionDelay = `${lift * stagger}ms`;
        card.el.tabIndex = card.up && isRun(c, i) ? 0 : -1;
        card.el.setAttribute(
          'aria-label',
          card.up ? `${name(card)}, ${text.column.replace('{n}', String(c + 1))}` : text.column.replace('{n}', String(c + 1)),
        );
        card.el.setAttribute('aria-disabled', String(!(card.up && isRun(c, i))));
        place(card, geo.x(c), geo.y[c][i]);
      });
    });
    done.flat().forEach((card) => {
      card.el.dataset.zone = 'done';
      card.el.tabIndex = -1;
    });
    if (lifted.length || stagger) {
      clearTimeout(liftTimer);
      liftTimer = window.setTimeout(() => {
        cols.forEach((col) => col.forEach((card, i) => ((card.el.style.zIndex = String(10 + i)), (card.el.style.transitionDelay = ''))));
      }, 320 + lifted.length * stagger);
    }
    sync();
  };

  const sync = () => {
    movesOut.textContent = String(moves);
    scoreOut.textContent = String(score);
    const deals = stock.length / 10;
    stockCount.textContent = String(deals);
    stockBacks.style.setProperty('--n', String(deals));
    stockBtn.disabled = deals === 0;
    stockBtn.setAttribute('aria-label', `${text.deal}: ${text.dealsLeft.replace('{n}', String(deals))}`);
    undoBtn.disabled = history.length === 0;
    runPips.forEach((pip, i) => pip.toggleAttribute('data-on', i < done.length));
  };

  const flip = (card: Card) => {
    if (card.up) return;
    card.up = true;
    card.el.dataset.up = '1';
    if (reduce.matches) return;
    card.el.querySelector('.card-inner')?.animate(
      [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
      { duration: 180, easing: 'cubic-bezier(0.3, 0.7, 0.4, 1)' },
    );
  };
  const flipTop = (c: number) => {
    const card = top(c);
    if (card && !card.up) flip(card);
  };

  const nudge = (els: HTMLElement[]) => {
    say(text.noMove);
    if (reduce.matches) return;
    for (const el of els)
      el.querySelector('.card-inner')?.animate(
        [{ translate: '0' }, { translate: '-4px' }, { translate: '4px' }, { translate: '-2px' }, { translate: '0' }],
        { duration: 260, easing: 'ease-out' },
      );
  };

  // ---------- Runs leaving the table, and the win ----------
  const collect = (c: number) => {
    const col = cols[c];
    if (col.length < 13) return false;
    const run = col.slice(-13);
    if (!run.every((card, k) => card.up && card.suit === run[0].suit && card.rank === 13 - k)) return false;
    col.splice(-13);
    done.push(run);
    score += 100;
    sync();
    const pip = pipPoint();
    // The run folds away into its slot in the counter, from the ace up.
    [...run].reverse().forEach((card, k) => {
      card.el.dataset.zone = 'leaving';
      card.el.style.zIndex = String(600 + k);
      card.el.style.transitionDelay = reduce.matches ? '' : `${k * 28}ms`;
      place(card, pip.x, pip.y, pip.scale);
    });
    // Both timers check the game is still where it was: an undo or a new game meanwhile wins.
    window.setTimeout(() => {
      const gone = done.includes(run);
      run.forEach((card) => {
        if (gone) card.el.dataset.zone = 'done';
        card.el.style.transitionDelay = '';
      });
    }, reduce.matches ? 0 : 13 * 28 + 300);
    flipTop(c);
    say(text.runDone);
    if (done.length === 8) window.setTimeout(() => (won.hidden = done.length !== 8), reduce.matches ? 0 : 700);
    return true;
  };

  // ---------- Actions ----------
  const move = (from: number, i: number, to: number) => {
    remember();
    const moving = cols[from].splice(i);
    cols[to].push(...moving);
    moves++;
    score = Math.max(0, score - 1);
    flipTop(from);
    layout({ lifted: moving });
    window.setTimeout(() => collect(to) && layout(), reduce.matches ? 0 : 260);
    say('');
  };

  // The best place for a run: onto the next rank up (a card of its own suit first, then the column
  // holding the longer run), else an empty column, but never just shuffling a whole column into
  // another empty one.
  const autoMove = (from: number, i: number) => {
    const first = cols[from][i];
    let best = -1;
    let bestScore = -1;
    for (let c = 0; c < COLS; c++) {
      if (c === from || !cols[c].length || !legal(first, c)) continue;
      const t = cols[c].length - 1;
      let run = 0;
      while (t - run - 1 >= 0 && follows(cols[c][t - run - 1], cols[c][t - run])) run++;
      const value = (top(c).suit === first.suit ? 100 : 0) + run + 1;
      if (value > bestScore) (best = c), (bestScore = value);
    }
    if (best < 0 && i > 0) best = cols.findIndex((col, c) => c !== from && col.length === 0);
    if (best < 0) return nudge(cols[from].slice(i).map((card) => card.el));
    move(from, i, best);
  };

  const deal = () => {
    if (!stock.length) return say(text.noStock);
    if (cols.some((col) => col.length === 0)) return say(text.fillFirst);
    remember();
    const dealt: Card[] = [];
    for (let c = 0; c < COLS; c++) {
      const card = stock.pop()!;
      card.up = true;
      cols[c].push(card);
      dealt.push(card);
    }
    moves++;
    layout({ lifted: dealt, stagger: reduce.matches ? 0 : 45 });
    window.setTimeout(() => {
      let any = false;
      for (let c = 0; c < COLS; c++) any = collect(c) || any;
      if (any) layout();
    }, reduce.matches ? 0 : 45 * 10 + 280);
    say('');
  };

  const undo = () => {
    const last = history.pop();
    if (!last) return;
    cols = last.cols.map((col) => col.map((id) => cards[id]));
    stock = last.stock.map((id) => cards[id]);
    done = last.done.map((run) => run.map((id) => cards[id]));
    const up = new Set(last.up);
    cards.forEach((card) => (card.up = up.has(card.id)));
    moves = last.moves;
    score = last.score;
    won.hidden = true;
    layout();
    say('');
  };

  const newGame = () => {
    const deck = [...cards];
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    deck.forEach((card) => (card.up = false));
    cols = Array.from({ length: COLS }, () => []);
    let k = 0;
    for (let row = 0; row < 6; row++) for (let c = 0; c < COLS; c++) if (row < 5 || c < 4) cols[c].push(deck[k++]);
    stock = deck.slice(k);
    cols.forEach((col) => (col[col.length - 1].up = true));
    done = [];
    moves = 0;
    score = 500;
    history = [];
    won.hidden = true;
    // Every card gathers on the stock first, then the deal sweeps out from it, row by row.
    const sp = stockPoint();
    cards.forEach((card) => {
      card.el.style.transition = 'none';
      card.el.dataset.zone = 'stock';
      card.el.dataset.up = '';
      place(card, sp.x, sp.y, sp.scale);
    });
    void board.offsetWidth;
    cards.forEach((card) => (card.el.style.transition = ''));
    measure();
    if (!reduce.matches) {
      // Row order (the way a dealer goes round the table), not column order.
      const order: Card[] = [];
      for (let row = 0; row < 6; row++) for (let c = 0; c < COLS; c++) if (cols[c][row]) order.push(cols[c][row]);
      order.forEach((card, n) => (card.el.style.transitionDelay = `${n * 14}ms`));
    }
    layout({ lifted: [] });
    if (!reduce.matches) {
      window.setTimeout(() => cards.forEach((card) => (card.el.style.transitionDelay = '')), 54 * 14 + 320);
    }
    say(text.hint);
  };

  // ---------- Pointer: drag a run, or click it to auto-move ----------
  let drag: null | {
    from: number;
    i: number;
    moving: Card[];
    x0: number;
    y0: number;
    base: { x: number; y: number }[];
    moved: boolean;
    el: HTMLElement;
    pointer: number;
  } = null;

  board.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    const el = (event.target as Element).closest<HTMLButtonElement>('.card');
    if (!el) return;
    const card = cards[Number(el.dataset.id)];
    const at = locate(card);
    if (!at || !card.up) return;
    if (!isRun(at.c, at.i)) return nudge([el]);
    const moving = cols[at.c].slice(at.i);
    drag = {
      from: at.c,
      i: at.i,
      moving,
      x0: event.clientX,
      y0: event.clientY,
      base: moving.map((_, k) => ({ x: geo.x(at.c), y: geo.y[at.c][at.i + k] })),
      moved: false,
      el,
      pointer: event.pointerId,
    };
    el.setPointerCapture(event.pointerId);
  });

  board.addEventListener('pointermove', (event) => {
    if (!drag || event.pointerId !== drag.pointer) return;
    const dx = event.clientX - drag.x0;
    const dy = event.clientY - drag.y0;
    if (!drag.moved && Math.hypot(dx, dy) < 5) return;
    if (!drag.moved) {
      drag.moved = true;
      drag.moving.forEach((card, k) => {
        card.el.dataset.drag = '';
        card.el.style.zIndex = String(800 + k);
      });
    }
    drag.moving.forEach((card, k) => place(card, drag!.base[k].x + dx, drag!.base[k].y + dy));
  });

  const endDrag = (event: PointerEvent, cancelled: boolean) => {
    if (!drag || event.pointerId !== drag.pointer) return;
    const { from, i, moving, moved } = drag;
    drag = null;
    moving.forEach((card) => delete card.el.dataset.drag);
    if (!moved) {
      if (!cancelled) autoMove(from, i);
      return;
    }
    // Drop on the column under the dragged card's centre.
    const b = board.getBoundingClientRect();
    const first = moving[0].el.getBoundingClientRect();
    const cx = first.left + first.width / 2 - b.left;
    const to = Math.max(0, Math.min(COLS - 1, Math.floor((cx - geo.gap / 2) / (geo.cw + geo.gap))));
    if (!cancelled && to !== from && legal(moving[0], to)) move(from, i, to);
    else layout({ lifted: moving });
  };
  board.addEventListener('pointerup', (event) => endDrag(event, false));
  board.addEventListener('pointercancel', (event) => endDrag(event, true));
  // Keyboard: Enter or Space on a focused card (a click with no pointer) moves it automatically.
  board.addEventListener('click', (event) => {
    if ((event as MouseEvent).detail !== 0) return;
    const el = (event.target as Element).closest<HTMLButtonElement>('.card');
    if (!el) return;
    const at = locate(cards[Number(el.dataset.id)]);
    if (at && isRun(at.c, at.i)) autoMove(at.c, at.i);
  });

  newBtn.addEventListener('click', newGame);
  // One, two or four suits: each press moves to the next and deals a new game.
  suitsBtn.addEventListener('click', () => {
    mode = MODES[(MODES.indexOf(mode) + 1) % MODES.length];
    dress();
    newGame();
  });
  again.addEventListener('click', newGame);
  undoBtn.addEventListener('click', undo);
  stockBtn.addEventListener('click', deal);

  let size = '';
  new ResizeObserver(() => {
    const now = `${board.clientWidth}x${board.clientHeight}`;
    if (now === size) return;
    const first = !size;
    size = now;
    if (first) return;
    // Resizing never animates: the cards just take their new places.
    cards.forEach((card) => (card.el.style.transition = 'none'));
    layout();
    void board.offsetWidth;
    cards.forEach((card) => (card.el.style.transition = ''));
  }).observe(board);

  dress();
  // The first deal waits until the window is on screen (the desktop calls start once it has opened).
  return { start: newGame };
}

