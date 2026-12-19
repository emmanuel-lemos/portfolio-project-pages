/**
 * The Architecture selector (a tablist) and the Results terminal's refresh run.
 */
import { describe, test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { launchBrowser, openPage, LANGS } from './support.mjs';

/** Index of the selected tab, and whether exactly its panel is active. */
const selection = (page) =>
  page.evaluate(() => {
    const tabs = [...document.querySelectorAll('#arquitetura [role="tab"]')];
    const selected = tabs.filter((t) => t.getAttribute('aria-selected') === 'true');
    const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')).dataset.state);
    return {
      count: tabs.length,
      index: tabs.indexOf(selected[0]),
      single: selected.length === 1,
      panelsMatch: panels.every((state, i) => state === (i === tabs.indexOf(selected[0]) ? 'active' : 'inactive')),
      focused: tabs.indexOf(document.activeElement),
      rovingTabindex: tabs.every((t) => t.tabIndex === (t === selected[0] ? 0 : -1)),
    };
  });

/** The Results terminal: running class, button state, counter, finished steps, announcement. */
const terminal = (page) =>
  page.evaluate(() => {
    const panel = document.querySelector('#resultados [data-term]');
    const steps = panel.querySelectorAll('[data-step]');
    return {
      running: panel.classList.contains('is-running'),
      disabled: panel.querySelector('[data-refresh]').disabled,
      count: panel.querySelector('[data-count]').textContent.trim(),
      done: [...steps].filter((s) => s.dataset.state === 'done').length,
      steps: steps.length,
      results: panel.querySelectorAll('[data-result]').length,
      announced: panel.querySelector('[data-announce]').textContent.trim(),
      barWidths: [...panel.querySelector('.statusbar').children].map((c) => Math.round(c.getBoundingClientRect().width)),
    };
  });

for (const lang of LANGS) {
  describe(`Interactions (${lang})`, () => {
    let browser;
    before(async () => (browser = await launchBrowser()));
    after(async () => browser?.close());

    test('architecture selector: click and arrow, Home and End keys', async () => {
      const { page, errors, close } = await openPage(browser, { lang });
      try {
        const tabs = await page.$$('#arquitetura [role="tab"]');
        let s = await selection(page);
        assert.ok(s.count > 2 && s.single && s.panelsMatch && s.rovingTabindex, 'one tab selected, its panel active');

        await tabs[1].click();
        s = await selection(page);
        assert.deepEqual([s.index, s.panelsMatch], [1, true], 'click selects');
        await page.keyboard.press('ArrowRight');
        s = await selection(page);
        assert.deepEqual([s.index, s.focused, s.panelsMatch, s.rovingTabindex], [2, 2, true, true], 'ArrowRight selects and focuses the next tab');
        await page.keyboard.press('End');
        s = await selection(page);
        assert.equal(s.index, s.count - 1, 'End selects the last tab');
        await page.keyboard.press('ArrowRight');
        assert.equal((await selection(page)).index, 0, 'ArrowRight wraps to the first tab');
        await page.keyboard.press('ArrowLeft');
        assert.equal((await selection(page)).index, s.count - 1, 'ArrowLeft wraps to the last tab');
        await page.keyboard.press('Home');
        assert.equal((await selection(page)).index, 0, 'Home selects the first tab');

        const outline = await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle);
        assert.notEqual(outline, 'none', 'the focused tab shows a focus outline');
        assert.deepEqual(errors, []);
      } finally {
        await close();
      }
    });

    test('results refresh replays the checks and ends finished (animations on)', async () => {
      const { page, errors, close } = await openPage(browser, { lang, reducedMotion: 'no-preference' });
      try {
        // Reaching the panel plays its first run; wait for it before refreshing.
        await page.evaluate(() => document.querySelector('#resultados [data-term]').scrollIntoView({ block: 'center' }));
        await page.waitForFunction(() => !document.querySelector('#resultados [data-refresh]').disabled, null, { timeout: 10000 });
        const idle = await terminal(page);

        await page.click('#resultados [data-refresh]');
        const running = await terminal(page);
        assert.ok(running.running && running.disabled, 'running, button disabled');
        assert.equal(running.count, `0/${running.results}`);
        assert.deepEqual(running.barWidths, idle.barWidths, 'the status bar keeps its widths while running');

        await page.waitForFunction(() => !document.querySelector('#resultados [data-term]').classList.contains('is-running'), null, { timeout: 10000 });
        const end = await terminal(page);
        assert.equal(end.disabled, false, 'button enabled again');
        assert.equal(end.done, end.steps, 'every step finished');
        assert.equal(end.count, `${end.results}/${end.results} ok`);
        assert.ok(end.announced.length > 0, 'the finish is announced to screen readers');
        assert.deepEqual(end.barWidths, idle.barWidths);
        assert.deepEqual(errors, []);
      } finally {
        await close();
      }
    });

    test('results refresh finishes at once with reduced motion', async () => {
      const { page, errors, close } = await openPage(browser, { lang, reducedMotion: 'reduce' });
      try {
        await page.click('#resultados [data-refresh]');
        const end = await terminal(page);
        assert.deepEqual([end.running, end.disabled, end.done], [false, false, end.steps]);
        assert.equal(end.count, `${end.results}/${end.results} ok`);
        assert.ok(end.announced.length > 0);
        assert.deepEqual(errors, []);
      } finally {
        await close();
      }
    });
  });
}
