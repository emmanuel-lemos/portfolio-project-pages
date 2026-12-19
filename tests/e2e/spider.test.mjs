/**
 * Spider Solitaire rules, per suit mode (1, 2, 4), in both languages.
 *
 * Deterministic: each game starts from a designed deal (spider-decks.mjs). The test browser's
 * Math.random is replaced before the page loads (`addInitScript`, test-only) so that clicking
 * "New game" shuffles into that deal; the site itself has no test hook.
 *
 * Most tests run with reduced motion, where every game update lands within a frame. The two timing
 * regressions switch animations on for their last move only.
 */
import { describe, test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { launchBrowser, openPage, openFromFolder, idle, LANGS } from './support.mjs';
import { victoryDeck, emptyColumnDeck, randomsFor, cardId, rankOf, suitOf, VICTORY_PAIRS, PHASE_2_MOVES } from './spider-decks.mjs';

const TEXT = {
  pt: { runDone: 'Sequência completa!', fillFirst: 'Preencha as colunas vazias antes de distribuir.', won: 'Você venceu!' },
  en: { runDone: 'Run complete!', fillFirst: 'Fill the empty columns before dealing.', won: 'You won!' },
};
const MODES = ['1', '2', '4'];

// Runs in the test browser before the page's scripts: Math.random serves queued values first.
function queueRandoms() {
  const original = Math.random.bind(Math);
  window.__designedRandoms = [];
  Math.random = () => (window.__designedRandoms.length ? window.__designedRandoms.shift() : original());
}

/** Game state read from the DOM. Columns list card ids bottom to top; face-down cards as ~id. */
function readState() {
  const q = (s) => document.querySelector(s);
  const cols = Array.from({ length: 10 }, () => []);
  for (const card of document.querySelectorAll('.board .card[data-zone="table"]')) {
    const col = Number(card.getAttribute('aria-label').match(/(\d+)\s*$/)[1]) - 1;
    const y = Number(/translate\([-\d.]+px, ([-\d.]+)px\)/.exec(card.style.transform)[1]);
    cols[col].push({ id: Number(card.dataset.id), up: card.dataset.up === '1', y });
  }
  return {
    cols: cols.map((list) => list.sort((a, b) => a.y - b.y).map((c) => (c.up ? c.id : ~c.id))),
    onTable: document.querySelectorAll('.board .card[data-zone="table"]').length,
    offTable: document.querySelectorAll('.board .card[data-zone="done"], .board .card[data-zone="leaving"]').length,
    runs: document.querySelectorAll('[data-runs] li[data-on]').length,
    moves: Number(q('[data-moves]').textContent),
    score: Number(q('[data-score]').textContent),
    stock: Number(q('[data-stock-count]').textContent),
    stockDisabled: q('[data-stock]').disabled,
    canUndo: !q('[data-undo]').disabled,
    status: q('[data-status]').textContent,
    won: !q('.board .won').hidden,
    mode: q('[data-suits-count]').textContent,
  };
}

/** Actions on the open Spider window of `page`. */
function spider(page) {
  const state = () => page.evaluate(readState);
  const length = async (c) => (await state()).cols[c].length;

  const play = {
    state,
    async setMode(mode) {
      for (let i = 0; i < 4 && (await state()).mode !== mode; i++) {
        await page.click('[data-suits]');
        await idle(page);
      }
      assert.equal((await state()).mode, mode, `suit mode ${mode} selected`);
    },
    /** New game, shuffled into `deck`. */
    async newGame(deck) {
      await page.evaluate((values) => {
        window.__designedRandoms = values;
        document.querySelector('[data-new]').click();
      }, randomsFor(deck));
      await idle(page);
      const left = await page.evaluate(() => window.__designedRandoms.length);
      assert.equal(left, 0, 'the shuffle used every designed random value (did the shuffle change?)');
    },
    /** Drags the card at index `i` of column `from` (with everything above it) onto column `to`. */
    async drag(from, i, to) {
      const at = await page.evaluate(
        ([from, i, to]) => {
          const board = document.querySelector('.board');
          const column = (c) =>
            [...board.querySelectorAll('.card[data-zone="table"]')]
              .filter((el) => Number(el.getAttribute('aria-label').match(/(\d+)\s*$/)[1]) - 1 === c)
              .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
          const source = column(from)[i].getBoundingClientRect();
          const target = column(to);
          const t = (target.length ? target[target.length - 1] : board.querySelectorAll('.slot-outline')[to]).getBoundingClientRect();
          return { sx: source.left + source.width / 2, sy: source.top + 6, tx: t.left + t.width / 2, ty: t.top + 20 };
        },
        [from, i, to],
      );
      await page.mouse.move(at.sx, at.sy);
      await page.mouse.down();
      await page.mouse.move((at.sx + at.tx) / 2, (at.sy + at.ty) / 2, { steps: 4 });
      await page.mouse.move(at.tx, at.ty, { steps: 4 });
      await page.mouse.up();
      await idle(page);
    },
    /** Moves the top card of `from` onto `to`, `count` times. */
    async pour(from, to, count) {
      for (let k = 0; k < count; k++) await play.drag(from, (await length(from)) - 1, to);
    },
    /** Phase 1 of the victory deal for pair (a, b): b's 7..2 onto a's 8, then the A. */
    async completePair(a, b) {
      await play.drag(b, (await length(b)) - 6, a);
      await play.drag(b, (await length(b)) - 1, a);
    },
    async deal() {
      await page.click('[data-stock]');
      await idle(page);
    },
    async undo() {
      await page.click('[data-undo]');
      await idle(page);
    },
  };
  return play;
}

/** Opens the page with designed randoms and the Spider window, scrolled to the desktop. */
async function openSpider(browser, lang, options = {}) {
  const session = await openPage(browser, { lang, init: queueRandoms, ...options });
  const { page } = session;
  await page.evaluate(() => document.getElementById('capturas').scrollIntoView({ block: 'start' }));
  await openFromFolder(page, 'folder-games', 'spider');
  await page.waitForSelector('[data-window="spider"][data-state="open"] .board .card');
  await idle(page);
  return session;
}

test('designed deals are valid shuffles', () => {
  // Mirrors the game's Fisher–Yates; the browser tests also check every value is consumed.
  for (const deck of [victoryDeck(), victoryDeck({ swapAces: true }), emptyColumnDeck()]) {
    const values = randomsFor(deck);
    const shuffled = [...Array(104).keys()];
    let n = 0;
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(values[n++] * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    assert.deepEqual(shuffled, deck);
  }
});

for (const lang of LANGS) {
  describe(`Spider Solitaire rules (${lang}, reduced motion)`, () => {
    const T = TEXT[lang];
    let browser;
    let session;
    let play;

    before(async () => {
      browser = await launchBrowser();
      session = await openSpider(browser, lang);
      play = spider(session.page);
    });
    after(async () => {
      await session?.close();
      await browser?.close();
    });

    for (const mode of MODES) {
      test(`${mode} suit(s): an empty column blocks the deal; undo restores a deal`, async () => {
        await play.setMode(mode);
        await play.newGame(emptyColumnDeck());
        let s = await play.state();
        assert.equal(s.stock, 5);
        assert.equal(s.cols[0].at(-1), cardId(0, 10), 'column 1 shows the designed 10');

        await play.pour(4, 0, 5);
        s = await play.state();
        assert.equal(s.cols[4].length, 0, 'column 5 is empty after pouring it onto column 1');
        assert.deepEqual(s.cols[0].slice(-6), [10, 9, 8, 7, 6, 5].map((r) => cardId(0, r)));

        const blocked = s;
        await play.deal();
        s = await play.state();
        assert.equal(s.status, T.fillFirst, 'the deal is refused with the fill-first message');
        assert.deepEqual(s.cols, blocked.cols, 'nothing was dealt');
        assert.equal(s.stock, 5);
        assert.equal(s.moves, blocked.moves);

        await play.drag(0, (await play.state()).cols[0].length - 1, 4);
        const filled = await play.state();
        assert.equal(filled.cols[4].length, 1, 'a card moved into the empty column');

        await play.deal();
        s = await play.state();
        assert.equal(s.stock, 4);
        s.cols.forEach((col, c) => {
          assert.equal(col.length, filled.cols[c].length + 1, `column ${c + 1} got one card`);
          assert.ok(col.at(-1) >= 0, `column ${c + 1}'s new card is face up`);
        });

        await play.undo();
        s = await play.state();
        assert.equal(s.stock, 5, 'undo returns the deal to the stock');
        assert.deepEqual(s.cols, filled.cols);
        assert.equal(s.moves, filled.moves);
        assert.equal(s.score, filled.score);
      });

      test(`${mode} suit(s): K..A of mixed suits does not leave the table`, async () => {
        await play.setMode(mode);
        await play.newGame(victoryDeck({ swapAces: true }));
        for (let d = 0; d < 5; d++) await play.deal();
        await play.completePair(0, 1);
        const s = await play.state();
        const run = s.cols[0].slice(-13);
        if (mode === '1') {
          // With one suit the swapped aces are alike, so the run is a real one.
          assert.equal(s.runs, 1);
          assert.equal(s.status, T.runDone);
          return;
        }
        assert.deepEqual(run.map(rankOf), [13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1], 'thirteen descending ranks, all face up');
        assert.ok(new Set(run.map((id) => suitOf(id, Number(mode)))).size > 1, 'the run mixes suits');
        assert.equal(s.runs, 0, 'no run completed');
        assert.equal(s.offTable, 0, 'no card left the table');
        assert.notEqual(s.status, T.runDone);
      });

      test(`${mode} suit(s): every run, counters, undo of a run, victory and restart`, async () => {
        await play.setMode(mode);
        await play.newGame(victoryDeck());
        let s = await play.state();
        assert.deepEqual([s.moves, s.score, s.runs, s.canUndo, s.won], [0, 500, 0, false, false], 'fresh game: 0 moves, 500, no runs, no undo');

        for (let d = 0; d < 5; d++) await play.deal();
        s = await play.state();
        assert.equal(s.stock, 0);
        assert.ok(s.stockDisabled, 'the deal button is disabled with an empty stock');
        assert.equal(s.moves, 5, 'deals count as moves');

        for (const [k, [a, b]] of VICTORY_PAIRS.entries()) {
          const before = await play.state();
          await play.completePair(a, b);
          s = await play.state();
          assert.equal(s.runs, k + 1, `run ${k + 1} completes`);
          assert.equal(s.offTable, 13 * (k + 1), `run ${k + 1} leaves the table`);
          assert.equal(s.score, before.score - 2 + 100, 'two moves (−1 each), one run (+100)');
          assert.equal(s.status, T.runDone);

          if (k === 0) {
            await play.undo();
            const undone = await play.state();
            assert.equal(undone.runs, 0, 'undo after a completed run takes the run back');
            assert.equal(undone.offTable, 0);
            assert.equal(undone.score, before.score - 1);
            assert.equal(undone.cols[b].at(-1), cardId(0, 1), 'the A is back on its column');
            await play.drag(b, undone.cols[b].length - 1, a);
            const redone = await play.state();
            assert.equal(redone.runs, 1, 'the A again completes the run');
            assert.equal(redone.score, s.score);
          }
        }

        for (const { pours, runs } of PHASE_2_MOVES.slice(0, -1)) {
          for (const [from, to, count] of pours) await play.pour(from, to, count);
          s = await play.state();
          assert.equal(s.runs, runs);
        }
        assert.equal(s.won, false, 'no victory one card short');

        await play.pour(8, 2, 1);
        s = await play.state();
        const panel = await session.page.evaluate(() => {
          const won = document.querySelector('.board .won');
          const box = won.getBoundingClientRect();
          return { title: won.querySelector('.won-title').textContent, visible: !won.hidden && box.width > 0 && box.height > 0 };
        });
        assert.equal(s.runs, 8);
        assert.equal(s.offTable, 104);
        assert.ok(panel.visible, 'the victory panel is shown');
        assert.equal(panel.title, T.won);
        assert.equal(s.moves, 53);
        assert.equal(s.score, 1252, '500 − 48 card moves + 8 × 100 (deals cost no score)');

        await play.undo();
        s = await play.state();
        assert.equal(s.won, false, 'undo after the win hides the panel');
        assert.equal(s.runs, 7);
        await play.pour(8, 2, 1);
        assert.equal((await play.state()).won, true, 'the same move wins again');

        await session.page.click('.board .won button');
        await idle(session.page);
        s = await play.state();
        assert.equal(s.won, false);
        assert.equal(s.mode, mode, 'a new game keeps the suit mode');
        assert.deepEqual([s.onTable, s.stock, s.moves, s.score, s.runs, s.canUndo], [54, 5, 0, 500, 0, false], 'new game: 54 on the table, 5 deals, 0 moves, 500');
      });
    }

    test('minimize, restore, close and reopen keep the game in progress', async () => {
      const { page } = session;
      await play.newGame(emptyColumnDeck());
      await play.pour(4, 0, 2);
      const mid = await play.state();

      await page.click('[data-window="spider"] [data-act="min"]');
      await page.waitForSelector('[data-window="spider"][data-state="min"]', { state: 'attached' });
      await page.click('[data-task="spider"]');
      await page.waitForSelector('[data-window="spider"][data-state="open"]');
      let s = await play.state();
      assert.deepEqual([s.cols, s.moves, s.score, s.canUndo], [mid.cols, mid.moves, mid.score, true], 'minimize + restore keep the game');

      await page.click('[data-window="spider"] [data-act="close"]');
      await page.waitForSelector('[data-window="spider"][data-state="closed"]', { state: 'attached' });
      assert.ok(await page.evaluate(() => document.querySelector('[data-task-row="spider"]').hidden), 'closing removes the taskbar entry');

      // Current design: reopening resumes the same game, with its undo history.
      await openFromFolder(page, 'folder-games', 'spider');
      await page.waitForSelector('[data-window="spider"][data-state="open"]');
      await idle(page);
      s = await play.state();
      assert.deepEqual([s.cols, s.moves, s.score, s.canUndo], [mid.cols, mid.moves, mid.score, true], 'reopening resumes the same game');
    });

    test('no console or page errors', () => assert.deepEqual(session.errors, []));
  });
}

describe('Spider Solitaire timing regressions (pt, animations on)', () => {
  let browser;
  let session;
  let play;
  const animate = (on) => session.page.emulateMedia({ reducedMotion: on ? 'no-preference' : 'reduce' });
  const waitRuns = (n) => session.page.waitForFunction((n) => document.querySelectorAll('[data-runs] li[data-on]').length === n, n);

  before(async () => {
    browser = await launchBrowser();
    session = await openSpider(browser, 'pt');
    play = spider(session.page);
  });
  after(async () => {
    await session?.close();
    await browser?.close();
  });

  test('undo right after a run completes brings all 13 cards back to the table', async () => {
    await play.newGame(victoryDeck());
    for (let d = 0; d < 5; d++) await play.deal();
    await play.drag(1, (await play.state()).cols[1].length - 6, 0);
    await animate(true);
    await play.drag(1, (await play.state()).cols[1].length - 1, 0);
    await waitRuns(1); // the run is folding away (its cleanup timer is pending)
    await session.page.click('[data-undo]');
    await session.page.waitForTimeout(1200); // past every animation timer
    const s = await play.state();
    await animate(false);
    assert.equal(s.runs, 0);
    assert.equal(s.onTable, 104, 'every card is back on the table, none left marked as gone');
  });

  test('undo within the victory delay shows no victory panel', async () => {
    await play.newGame(victoryDeck());
    for (let d = 0; d < 5; d++) await play.deal();
    for (const [a, b] of VICTORY_PAIRS) await play.completePair(a, b);
    for (const { pours } of PHASE_2_MOVES.slice(0, -1)) for (const [from, to, count] of pours) await play.pour(from, to, count);
    await animate(true);
    await play.pour(8, 2, 1);
    await waitRuns(8); // the panel's delay has started
    await session.page.click('[data-undo]');
    await session.page.waitForTimeout(1200);
    const s = await play.state();
    await animate(false);
    assert.equal(s.runs, 7);
    assert.equal(s.won, false, 'no victory panel on seven runs');
  });

  test('no console or page errors', () => assert.deepEqual(session.errors, []));
});
