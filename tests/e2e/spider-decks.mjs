/**
 * Designed Spider Solitaire deals, as fixtures for spider.test.mjs.
 *
 * The game has no test hook. Its new game shuffles with Fisher–Yates (`for i = 103..1:
 * j = floor(Math.random() * (i + 1)); swap(i, j)`), so the test replaces Math.random in the test
 * browser with values that make that shuffle produce an exact deck (`randomsFor`).
 *
 * Deck layout (as `newGame` deals it): table rows 0–4 take deck[0..49] row by row (`r * 10 + c`),
 * row 5 takes deck[50..53] for columns 0–3; the stock is deck[54..103], and deal d (1–5) gives
 * column c the card deck[103 - 10(d - 1) - c].
 *
 * Card ids: run k (0–7) holds ids 13k..13k+12; rank = id % 13 + 1; suit = k % mode, so in the
 * 1-suit mode every card shares a suit and in the 2-suit mode runs 0 and 2 do.
 */
export const COLUMNS = 10;
export const cardId = (run, rank) => 13 * run + (rank - 1);
export const rankOf = (id) => (id % 13) + 1;
export const suitOf = (id, mode) => Math.floor(id / 13) % mode;

const rowsOf = (c) => (c < 4 ? 6 : 5);
const tableIndex = (row, c) => (row < 5 ? row * 10 + c : 50 + c);
const dealIndex = (d, c) => 103 - 10 * (d - 1) - c;

function finish(deck) {
  if (deck.includes(null) || new Set(deck).size !== 104) throw new Error('designed deck is not a permutation of 0..103');
  return deck;
}

/**
 * A deal that wins in 53 moves (5 deals + 48 card moves), the same in every suit mode.
 *
 * Phase 1, runs 0–4: columns pair up (a, b). Column a shows a K and receives Q..8 from the five
 * deals; column b shows a 7 with the A under it and receives 6..2. Moving b's 7..2 onto a's 8 as
 * one group, then the A, completes the run.
 * Phase 2, runs 5–7: what was under them, as ascending stacks poured onto a K one card at a time
 * (see `PHASE_2_MOVES`).
 *
 * `swapAces`: the aces of runs 0 and 1 trade places, so pair (0, 1) ends as K..A of two suits.
 */
export function victoryDeck({ swapAces = false } = {}) {
  const deck = new Array(104).fill(null);
  const put = (i, value) => {
    if (deck[i] !== null) throw new Error(`deck slot ${i} used twice`);
    deck[i] = value;
  };
  VICTORY_PAIRS.forEach(([a, b], run) => {
    put(tableIndex(rowsOf(a) - 1, a), cardId(run, 13));
    put(tableIndex(rowsOf(b) - 1, b), cardId(run, 7));
    put(tableIndex(rowsOf(b) - 2, b), cardId(run, 1));
    for (let d = 1; d <= 5; d++) {
      put(dealIndex(d, a), cardId(run, 13 - d));
      put(dealIndex(d, b), cardId(run, 7 - d));
    }
  });
  // Column → its cards from the bottom row up, as [run, rank].
  const rest = {
    0: [[7, 9], [7, 10], [7, 11], [7, 12], [5, 13]],
    1: [[5, 9], [5, 10], [5, 11], [5, 12]],
    2: [[5, 4], [5, 5], [5, 6], [5, 7], [5, 8]],
    3: [[6, 10], [6, 11], [6, 12], [6, 13]],
    4: [[6, 6], [6, 7], [6, 8], [6, 9]],
    5: [[5, 1], [5, 2], [5, 3]],
    6: [[7, 5], [7, 6], [7, 7], [7, 8]],
    7: [[6, 3], [6, 4], [6, 5]],
    8: [[7, 1], [7, 2], [7, 3], [7, 4]],
    9: [[6, 1], [6, 2], [7, 13]],
  };
  for (const [c, cards] of Object.entries(rest)) cards.forEach(([run, rank], row) => put(tableIndex(row, Number(c)), cardId(run, rank)));
  if (swapAces) {
    const i0 = tableIndex(rowsOf(1) - 2, 1);
    const i1 = tableIndex(rowsOf(3) - 2, 3);
    [deck[i0], deck[i1]] = [deck[i1], deck[i0]];
  }
  return finish(deck);
}

/** Phase 1 column pairs of the victory deal: run k completes on column a of pair k. */
export const VICTORY_PAIRS = [[0, 1], [2, 3], [4, 5], [6, 7], [8, 9]];

/**
 * Phase 2 of the victory deal, after the five pairs: [from, to, count] single-card pours, and
 * the number of completed runs expected after each group.
 */
export const PHASE_2_MOVES = [
  { pours: [[1, 0, 4], [2, 0, 5], [5, 0, 3]], runs: 6 }, // run 5 onto the K on column 0
  { pours: [[3, 1, 1], [3, 1, 3], [4, 1, 4], [7, 1, 3], [9, 2, 1], [9, 1, 2]], runs: 7 }, // K of run 6 into empty column 1; K of run 7 into empty column 2
  { pours: [[0, 2, 4], [6, 2, 4], [8, 2, 3]], runs: 7 }, // run 7 one card (its A) short
  { pours: [[8, 2, 1]], runs: 8 }, // the last A: victory
];

/**
 * A deal where a column can be emptied with all five deals still in the stock: column 4 holds
 * 5..9 of run 0 (the 9 face up) and column 0 shows the 10 of run 0, so pouring column 4 onto
 * column 0 one card at a time empties it. Every other card is in id order.
 */
export function emptyColumnDeck() {
  const deck = new Array(104).fill(null);
  deck[tableIndex(5, 0)] = cardId(0, 10);
  [5, 6, 7, 8, 9].forEach((rank, row) => (deck[tableIndex(row, 4)] = cardId(0, rank)));
  const used = new Set(deck.filter((v) => v !== null));
  let next = 0;
  for (let i = 0; i < 104; i++) {
    if (deck[i] !== null) continue;
    while (used.has(next)) next++;
    deck[i] = next++;
  }
  return finish(deck);
}

/** The Math.random values that make the game's shuffle of [0..103] produce `target`. */
export function randomsFor(target) {
  const deck = [...Array(104).keys()];
  const values = [];
  for (let i = 103; i > 0; i--) {
    const j = deck.indexOf(target[i]);
    values.push((j + 0.5) / (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  if (deck.some((v, i) => v !== target[i])) throw new Error('randomsFor: the shuffle does not reproduce the target deck');
  return values;
}
