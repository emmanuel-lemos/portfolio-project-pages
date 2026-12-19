/**
 * The screenshot desktop (Capturas): window controls, taskbar, start menu, the screenshot viewer,
 * and the first-arrival run that opens the captures one by one.
 */
import { describe, test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { launchBrowser, openPage, openFromFolder, idle } from './support.mjs';

const CAPTURES = ['sales-dashboard', 'sales-ranking', 'pending-messages'];

/** Every window as { state, active, max }, and every visible taskbar row as its state. */
const readDesk = (page) =>
  page.evaluate(() => ({
    windows: Object.fromEntries(
      [...document.querySelectorAll('[data-window]')].map((w) => [w.dataset.window, { state: w.dataset.state, active: w.hasAttribute('data-active'), max: w.hasAttribute('data-max') }]),
    ),
    tasks: Object.fromEntries([...document.querySelectorAll('[data-task-row]')].filter((row) => !row.hidden).map((row) => [row.dataset.taskRow, row.dataset.state])),
  }));
const waitState = (page, id, state) => page.waitForSelector(`[data-window="${id}"][data-state="${state}"]`, { state: 'attached' });

// Window controls with reduced motion: every state change is immediate.
for (const [lang, width, height] of [['pt', 1440, 900], ['en', 375, 812]]) {
  describe(`Screenshot desktop controls (${lang}, ${width}x${height})`, () => {
    let browser;
    let session;
    let page;
    const narrow = width < 768;

    before(async () => {
      browser = await launchBrowser();
      session = await openPage(browser, { lang, width, height, hasTouch: narrow });
      page = session.page;
      await page.evaluate(() => document.getElementById('capturas').scrollIntoView({ block: 'start' }));
    });
    after(async () => {
      await session?.close();
      await browser?.close();
    });

    test('the captures are open on arrival, Spider is closed', async () => {
      const desk = await readDesk(page);
      for (const id of CAPTURES) assert.equal(desk.windows[id].state, 'open', `${id} open`);
      assert.equal(desk.windows.spider.state, 'closed');
      assert.deepEqual(Object.keys(desk.tasks).sort(), [...CAPTURES].sort(), 'one taskbar entry per open window');
    });

    test('minimize to the taskbar and restore from it', async () => {
      await page.click('[data-window="sales-ranking"] [data-act="min"]');
      await waitState(page, 'sales-ranking', 'min');
      assert.equal((await readDesk(page)).tasks['sales-ranking'], 'min');
      await page.click('[data-task="sales-ranking"]');
      await waitState(page, 'sales-ranking', 'open');
      const desk = await readDesk(page);
      assert.ok(desk.windows['sales-ranking'].active, 'the restored window is in front');
    });

    test(narrow ? 'maximize opens the full-screen viewer on a phone' : 'maximize, and restore by double-clicking the title bar', async () => {
      await page.click('[data-window="sales-dashboard"] [data-act="max"]');
      await idle(page);
      if (narrow) {
        assert.ok(await page.$eval('dialog.viewer', (d) => d.open), 'the viewer opened');
        await page.keyboard.press('Escape');
        assert.equal(await page.$eval('dialog.viewer', (d) => d.open), false, 'Escape closes it');
        return;
      }
      assert.ok((await readDesk(page)).windows['sales-dashboard'].max, 'maximized');
      await page.dblclick('[data-window="sales-dashboard"] .titlebar .title');
      await idle(page);
      assert.equal((await readDesk(page)).windows['sales-dashboard'].max, false, 'restored');
    });

    test('close removes the window and its taskbar entry; the Screenshots folder reopens it', async () => {
      await page.click('[data-window="pending-messages"] [data-act="close"]');
      await waitState(page, 'pending-messages', 'closed');
      assert.equal((await readDesk(page)).tasks['pending-messages'], undefined);
      await openFromFolder(page, 'folder-shots', 'pending-messages');
      await waitState(page, 'pending-messages', 'open');
      assert.equal((await readDesk(page)).tasks['pending-messages'], 'open');
    });

    test('start menu opens, closes with Escape, and launches Spider from Games', async () => {
      await page.click('[data-start]');
      assert.equal(await page.$eval('[data-start-menu]', (m) => m.hidden), false, 'menu open');
      assert.equal(await page.getAttribute('[data-start]', 'aria-expanded'), 'true');
      await page.keyboard.press('Escape');
      assert.equal(await page.$eval('[data-start-menu]', (m) => m.hidden), true, 'Escape closes it');
      assert.ok(await page.evaluate(() => document.activeElement?.hasAttribute('data-start')), 'focus returns to the start button');

      await page.click('[data-start]');
      await page.click('[data-sub-toggle][aria-controls$="folder-games"]');
      await page.click('[data-start-menu] [data-launch="spider"]');
      await waitState(page, 'spider', 'open');
      await page.waitForSelector('[data-window="spider"] .board .card');
      const desk = await readDesk(page);
      assert.ok(desk.windows.spider.active, 'Spider is in front');
      assert.equal(desk.tasks.spider, 'open');
    });

    test('the screenshot viewer pages through the captures and closes with Escape', async () => {
      // Spider is in front from the last test: bring the capture forward from the taskbar first.
      await page.click('[data-task="sales-dashboard"]');
      await page.waitForSelector('[data-window="sales-dashboard"][data-active]');
      await page.click('[data-window="sales-dashboard"] [data-shot]');
      assert.ok(await page.$eval('dialog.viewer', (d) => d.open), 'viewer open');
      const first = await page.textContent('dialog.viewer [data-count]');
      await page.keyboard.press('ArrowRight');
      const second = await page.textContent('dialog.viewer [data-count]');
      assert.notEqual(second, first, 'ArrowRight shows the next capture');
      await page.keyboard.press('Escape');
      assert.equal(await page.$eval('dialog.viewer', (d) => d.open), false);
    });

    test('no console or page errors', () => assert.deepEqual(session.errors, []));
  });
}

// The first-arrival run plays only with animations, when the desktop starts off screen.
describe('Screenshot desktop first arrival (pt, animations on)', () => {
  let browser;
  before(async () => (browser = await launchBrowser()));
  after(async () => browser?.close());

  // Loads the page at the top, then brings the desktop into view, recording when each capture opens.
  const arrive = async (width, height) => {
    const session = await openPage(browser, { width, height, reducedMotion: 'no-preference', hasTouch: width < 768 });
    const closed = await session.page.evaluate((ids) => {
      const t0 = performance.now();
      window.__openedAt = {};
      for (const id of ids) {
        const win = document.querySelector(`[data-window="${id}"]`);
        new MutationObserver(() => win.dataset.state === 'open' && !(id in window.__openedAt) && (window.__openedAt[id] = performance.now() - t0)).observe(win, { attributes: true, attributeFilter: ['data-state'] });
      }
      return ids.every((id) => document.querySelector(`[data-window="${id}"]`).dataset.state === 'closed');
    }, CAPTURES);
    await session.page.evaluate(() => document.getElementById('capturas').scrollIntoView({ block: 'start' }));
    await session.page.waitForSelector('.desk .win[data-state="open"]:not([data-window="spider"])', { state: 'attached', timeout: 8000 });
    return { ...session, closed };
  };

  test('the captures start closed and open in order once the desktop is in view', async () => {
    const session = await arrive(1440, 900);
    try {
      assert.ok(session.closed, 'closed before the desktop is reached');
      await session.page.waitForFunction((n) => Object.keys(window.__openedAt).length === n, CAPTURES.length, { timeout: 5000 });
      const times = await session.page.evaluate((ids) => ids.map((id) => window.__openedAt[id]), CAPTURES);
      // Only the order is asserted: the 280ms spacing comes from timers a busy headless browser may bunch up.
      for (let i = 1; i < times.length; i++) assert.ok(times[i] >= times[i - 1], `capture ${i + 1} opens after capture ${i} (${Math.round(times[i - 1])}ms, ${Math.round(times[i])}ms)`);
      assert.deepEqual(session.errors, []);
    } finally {
      await session.close();
    }
  });

  // Regression: Spider opened during the run used to end up buried behind the arriving captures.
  for (const [width, height] of [[1440, 900], [375, 812]]) {
    test(`Spider opened during the run stays in front (${width}x${height})`, async () => {
      const session = await arrive(width, height);
      try {
        await session.page.waitForTimeout(100);
        await openFromFolder(session.page, 'folder-games', 'spider');
        await session.page.waitForTimeout(2500); // past the end of the run
        const r = await session.page.evaluate(() => {
          const deal = document.querySelector('[data-stock]').getBoundingClientRect();
          const hit = document.elementFromPoint(deal.left + deal.width / 2, deal.top + deal.height / 2);
          return { active: document.querySelector('.desk .win[data-active]')?.dataset.window, reachable: Boolean(hit?.closest('[data-stock]')) };
        });
        assert.equal(r.active, 'spider');
        assert.ok(r.reachable, 'nothing covers its deal button');
        assert.deepEqual(session.errors, []);
      } finally {
        await session.close();
      }
    });
  }
});
