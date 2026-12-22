/**
 * Variable content in the universal template (audit F-03, F-05, F-06): the fictional fixtures
 * `sample-cardinality-1` … `-6` carry 1–6 Problem points, Implementation cards and Results checks;
 * odd ones have no figures (qualitative only), even ones N / 2. At each target viewport this measures
 * the real layout: the arrangement card-grid.ts promises, equal card widths across counts, no overlap
 * or clipping, text inside its card, the Implementation bus only behind a single row, and Results
 * without an empty figures pane. Needs the fixtures build (`pnpm build:fixtures` + `pnpm preview:fixtures`).
 */
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { cardGrid } from '../../src/components/card-grid.ts';
import { VIEWPORTS } from './gallery-geometry.mjs';
import { BASE_URL, launchBrowser, watchErrors } from './support.mjs';

const COUNTS = [1, 2, 3, 4, 5, 6];

/** Everything measured in one pass over the page. */
const measure = (page) => page.evaluate(() => {
  const box = (el) => {
    const { left, top, right, bottom, width, height } = el.getBoundingClientRect();
    return { left, top, right, bottom, width, height };
  };
  const cards = (selector) => [...document.querySelectorAll(selector)].map((card) => ({
    ...box(card),
    // Text that does not fit its own box (clipped or spilling sideways).
    overflowing: [...card.querySelectorAll('h3, p, li')].filter((el) => el.scrollWidth > el.clientWidth + 1).map((el) => el.textContent.trim().slice(0, 30)),
  }));
  const results = document.querySelector('#resultados');
  const readout = results.querySelector('.readout');
  return {
    viewport: innerWidth,
    overflowX: document.documentElement.scrollWidth - innerWidth,
    problem: { section: box(document.querySelector('#problema')), cards: cards('#problema .point') },
    implementation: {
      section: box(document.querySelector('#implementacao')),
      cards: cards('#implementacao .step'),
      bus: getComputedStyle(document.querySelector('#implementacao .steps'), '::before').display,
    },
    results: {
      section: box(results),
      checks: results.querySelectorAll('.check').length,
      figuresPane: Boolean(results.querySelector('.figures-pane')),
      figures: [...results.querySelectorAll('.figure')].map(box),
      readout: box(readout),
      checksPane: box(results.querySelector('.checks-pane')),
    },
  };
});

/** Rows of cards: grouped by their top edge. */
const rows = (cards) => {
  const tops = [...new Set(cards.map(({ top }) => Math.round(top)))].sort((a, b) => a - b);
  return tops.map((top) => cards.filter((card) => Math.abs(card.top - top) < 1.5));
};

const centre = (cards) => (Math.min(...cards.map(({ left }) => left)) + Math.max(...cards.map(({ right }) => right))) / 2;

/** The shared checks for a set of cards in a section, against the arrangement expected. */
function checkCards(label, { section, cards }, expected, viewport) {
  const lines = rows(cards);
  assert.equal(lines.length, expected.rows, `${label}: ${expected.rows} row(s), got ${lines.map((r) => r.length).join('+')}`);
  assert.equal(Math.max(...lines.map((r) => r.length)), expected.columns, `${label}: ${expected.columns} per full row`);
  if (expected.remainder) assert.equal(lines.at(-1).length, expected.remainder, `${label}: last row holds ${expected.remainder}`);
  // Centred incomplete row (only meaningful when it sits under a fuller one).
  if (expected.remainder && lines.length > 1) {
    assert.ok(Math.abs(centre(lines.at(-1)) - centre(lines[0])) < 2, `${label}: the last row is centred under the first`);
  }
  for (const line of lines) {
    const heights = line.map(({ height }) => height);
    assert.ok(Math.max(...heights) - Math.min(...heights) < 1.5, `${label}: cards in a row share one height`);
  }
  const widths = cards.map(({ width }) => width);
  assert.ok(Math.max(...widths) - Math.min(...widths) < 1.5, `${label}: every card has the same width`);
  for (const [i, a] of cards.entries()) {
    assert.ok(a.left >= -0.5 && a.right <= viewport + 0.5, `${label}: card ${i + 1} inside the viewport`);
    assert.ok(a.top >= section.top - 0.5 && a.bottom <= section.bottom + 0.5, `${label}: card ${i + 1} inside its section`);
    assert.deepEqual(a.overflowing, [], `${label}: card ${i + 1} text fits`);
    for (const b of cards.slice(i + 1)) {
      const overlap = Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0.5 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 0.5;
      assert.ok(!overlap, `${label}: cards do not overlap`);
    }
  }
  return widths[0];
}

describe('Universal template: variable cardinality', () => {
  let browser;
  before(async () => { browser = await launchBrowser(); });
  after(async () => { await browser?.close(); });

  for (const [width, height] of VIEWPORTS) {
    test(`1–6 points, cards and checks at ${width}x${height}`, async () => {
      const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
      try {
        const widths = { problem: new Set(), implementation: new Set() };
        for (const count of COUNTS) {
          const page = await context.newPage();
          const watch = watchErrors(page);
          const response = await page.goto(`${BASE_URL}/projects/sample-cardinality-${count}`, { waitUntil: 'networkidle' });
          assert.equal(response.status(), 200, 'the cardinality fixtures are served (fixtures build or dev server?)');
          await page.evaluate(() => document.fonts.ready);
          const m = await measure(page);
          const label = (section) => `${section} ${count} @${width}`;
          assert.ok(m.overflowX <= 1, `no horizontal overflow (${m.overflowX}px)`);

          // Problem: stacked below 1024px, rows of up to three above.
          const problem = width >= 1024 ? cardGrid(count, 3) : { columns: 1, rows: count, remainder: 0 };
          assert.equal(m.problem.cards.length, count);
          widths.problem.add(Math.round(checkCards(label('Problem'), m.problem, problem, width)));

          // Implementation: stacked on phones, two per row on tablets, up to four on desktop.
          const implementation = width >= 1200 ? cardGrid(count, 4) : width >= 640 ? cardGrid(count, 2) : { columns: 1, rows: count, remainder: 0 };
          assert.equal(m.implementation.cards.length, count);
          widths.implementation.add(Math.round(checkCards(label('Implementation'), m.implementation, implementation, width)));
          if (width >= 1200) assert.equal(m.implementation.bus, implementation.rows === 1 ? 'block' : 'none', `${label('Implementation')}: the bus runs only behind a single row`);

          // Results: the checks, and figures only when the case has them (no empty pane).
          const figures = count % 2 ? 0 : count / 2;
          assert.equal(m.results.checks, count);
          assert.equal(m.results.figuresPane, figures > 0, `${label('Results')}: figures pane only with figures`);
          assert.equal(m.results.figures.length, figures);
          if (!figures) assert.ok(Math.abs(m.results.checksPane.width - m.results.readout.width) < 1.5, `${label('Results')}: the checks take the whole readout`);
          if (figures && width < 640) {
            const perRow = rows(m.results.figures)[0].length;
            assert.equal(perRow, Math.min(figures, 3), `${label('Results')}: the phone strip has one column per figure (max 3)`);
          }
          for (const id of ['problem', 'implementation', 'results']) {
            assert.ok(m[id].section.right <= width + 0.5, `${id} section inside the viewport`);
          }
          assert.deepEqual(watch.errors, []);
          await page.close();
        }
        // Whatever the count, a card keeps the width it has in its full row (one width per section).
        // Problem below 1024 and Implementation on phones are single columns: one width there too.
        assert.equal(widths.problem.size, 1, `Problem cards share one width across counts: ${[...widths.problem]}`);
        assert.equal(widths.implementation.size, 1, `Implementation cards share one width across counts: ${[...widths.implementation]}`);
      } finally {
        await context.close();
      }
    });
  }
});
