/**
 * The shared screenshot desktop with any number of captures: Dashboard Bling (3) and the fictional
 * fixtures sample-gallery-2 (2), sample-gallery-6 (6) and sample-case (8), plus sample-gallery-mixed
 * (captures that are not 16:9). Folders and the start menu list the case's own files; two captures
 * and more tile within a fixed workspace with their controls in reach; windows
 * open, focus, minimize, restore, close and reopen without duplicates; any image shape shows whole.
 *
 * Needs the fixtures build (`pnpm build:fixtures` + `pnpm preview:fixtures`) or `pnpm dev`.
 */
import { describe, test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { assertTiles, galleryGeometry } from './gallery-geometry.mjs';
import { readFileSync } from 'node:fs';
import { launchBrowser, openFromFolder, overflowX, BASE_URL, idle } from './support.mjs';

const FIXTURE_IDS = ['sample-overview', 'sample-orders', 'sample-customers', 'sample-inventory', 'sample-reports', 'sample-settings', 'sample-alerts', 'sample-activity'];
const DASHBOARD_IDS = ['sales-dashboard', 'sales-ranking', 'pending-messages'];
const CASES = [
  { count: 2, slug: 'sample-gallery-2', ids: FIXTURE_IDS.slice(0, 2) },
  { count: 3, slug: 'dashboard-bling', ids: DASHBOARD_IDS },
  { count: 6, slug: 'sample-gallery-6', ids: FIXTURE_IDS.slice(0, 6) },
  { count: 8, slug: 'sample-case', ids: FIXTURE_IDS },
];
const FOLDERS = { pt: ['Capturas de Tela', 'Jogos'], en: ['Screenshots', 'Games'] };
const VIEWPORTS = [[375, 812], [768, 1024], [1024, 768], [1366, 768], [1440, 900], [1920, 1080]];
const path = (lang, slug) => `${lang === 'en' ? '/en' : ''}/projects/${slug}`;

async function open(browser, lang, slug, { width = 1440, height = 900, reducedMotion = 'reduce' } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion, hasTouch: width < 640 });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  const response = await page.goto(BASE_URL + path(lang, slug), { waitUntil: 'networkidle' });
  assert.equal(response.status(), 200, `${slug} is served (fixtures build or dev server?)`);
  return { page, errors, close: () => context.close() };
}

/** Shot windows (page order) with state, activity, stacking and geometry, plus the desktop's box. */
const readWindows = (page) =>
  page.evaluate(() => {
    return {
      shots: [...document.querySelectorAll('.win.shot')].map((w) => {
        const r = w.getBoundingClientRect();
        return { id: w.dataset.window, state: w.dataset.state, active: w.hasAttribute('data-active'), z: Number(w.style.zIndex), left: r.left, right: r.right, top: r.top + scrollY, bottom: r.bottom + scrollY };
      }),
      all: document.querySelectorAll('[data-window]').length,
    };
  });

/** Whether the window's own control (or title) is the element actually under the pointer at its centre. */
const reachable = (page, selector) =>
  page.evaluate((selector) => {
    const el = document.querySelector(selector);
    el.scrollIntoView({ block: 'center' });
    const r = el.getBoundingClientRect();
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return el === hit || el.contains(hit);
  }, selector);

const labels = (page, selector) => page.$$eval(selector, (els) => els.map((el) => el.textContent.replace(/\s+/g, '')));

describe('Screenshot desktop: content from the case', () => {
  let browser;
  before(async () => (browser = await launchBrowser()));
  after(async () => browser?.close());

  for (const { count, slug, ids } of CASES) {
    for (const lang of ['pt', 'en']) {
      test(`${slug} (${count}) ${lang}: folders, folder contents, start submenus and windows`, async () => {
        const { page, errors, close } = await open(browser, lang, slug);
        try {
          const files = ids.map((id) => `${id}.webp`);
          assert.deepEqual(await labels(page, '.icons .icon-label'), [...FOLDERS[lang], 'Terminal', 'Paint', 'Spider'].map((name) => name.replace(/\s+/g, '')), 'localized folders and app shortcuts');
          assert.deepEqual(await labels(page, '[data-window="folder-shots"] .files .icon-label'), files, 'the Screenshots folder lists the case files in order');
          assert.deepEqual(await labels(page, '[data-window="folder-games"] .files .icon-label'), ['spider.exe']);
          assert.deepEqual(await labels(page, '[data-start-menu] [data-sub-toggle] > span:not(.mini-tile)'), FOLDERS[lang].map((name) => name.replace(/\s+/g, '')));
          assert.deepEqual(await labels(page, '#capturas-start-folder-shots [data-launch]'), files, 'the Screenshots submenu lists the same files');
          assert.deepEqual(await labels(page, '#capturas-start-folder-games [data-launch]'), ['spider.exe']);
          const w = await readWindows(page);
          assert.deepEqual(w.shots.map((s) => s.id), ids, 'one window per capture');
          assert.equal(w.all, count + 5, 'plus two folders and three applications');
          assert.deepEqual(w.shots.filter((s) => s.active).map((s) => s.id), [ids[0]], 'the lead capture is active');
          assert.deepEqual(errors, []);
        } finally {
          await close();
        }
      });
    }
  }

  test('no Dashboard Bling file name in the shared desktop code; none crosses cases', async () => {
    for (const file of ['src/components/Gallery.astro', 'src/content/chrome.ts']) {
      const source = readFileSync(new URL(`../../${file}`, import.meta.url), 'utf8');
      assert.doesNotMatch(source, /sales-dashboard|sales-ranking|pending-messages/, file);
    }
    const dashboard = await (await fetch(`${BASE_URL}/projects/dashboard-bling`)).text();
    const sample = await (await fetch(`${BASE_URL}/projects/sample-case`)).text();
    assert.doesNotMatch(dashboard, /sample-(overview|orders|activity)/);
    assert.doesNotMatch(sample, /sales-dashboard|sales-ranking|pending-messages/);
  });
});

describe('Screenshot desktop: layout at every size', () => {
  let browser;
  before(async () => (browser = await launchBrowser()));
  after(async () => browser?.close());

  for (const { count, slug, ids } of CASES) {
    for (const [width, height] of VIEWPORTS) {
      test(`${slug} (${count}) at ${width}x${height}`, async () => {
        const { page, errors, close } = await open(browser, 'pt', slug, { width, height });
        try {
          assert.equal(await overflowX(page), 0, 'no horizontal page overflow');
          const geometry = await galleryGeometry(page);
          assertTiles(geometry, count);
          const [lead, peer] = geometry.windows;
          assert.ok(lead.image.width * lead.image.height > peer.image.width * peer.image.height, 'the lead capture is larger');
          for (const id of ids) {
            for (const act of ['min', 'max', 'close']) {
              assert.ok(await reachable(page, '[data-window="' + id + '"] [data-act="' + act + '"]'), id + ': ' + act + ' is reachable');
            }
          }
          assert.deepEqual(errors, []);
        } finally {
          await close();
        }
      });
    }
  }
});

/*
 * One view: after an anchor landing, the section from its title to the frame's bottom edge (with
 * the taskbar) sits between the sticky header and the bottom of the screen. These are the measured
 * fits; shorter viewports can scroll vertically.
 */
const FITS = {
  2: [[1024, 768], [1280, 720], [1366, 768], [1440, 900], [1920, 1080]],
  3: [[1280, 720], [1366, 768], [1440, 900], [1920, 1080]],
  6: [[1440, 900], [1920, 1080]],
  8: [[1920, 1080]],
};

describe('Screenshot desktop: fits below the header where measured', () => {
  let browser;
  before(async () => (browser = await launchBrowser()));
  after(async () => browser?.close());

  for (const { count, slug } of CASES) {
    for (const [width, height] of FITS[count]) {
      for (const lang of ['pt', 'en']) {
        test(`${slug} (${count}) ${lang} at ${width}x${height}`, async () => {
          const { page, close } = await open(browser, lang, slug, { width, height });
          try {
            const m = await page.evaluate(() => {
              const section = document.getElementById('capturas');
              section.scrollIntoView({ block: 'start' });
              const header = document.querySelector('.site-header').getBoundingClientRect().height;
              return { header, title: section.querySelector('.term-title').getBoundingClientRect().top, frame: section.querySelector('.rig').getBoundingClientRect().bottom };
            });
            assert.ok(m.title >= m.header, `the title starts below the header (${Math.round(m.title)} ≥ ${Math.round(m.header)})`);
            assert.ok(m.frame <= height, `the frame ends on screen (${Math.round(m.frame)} ≤ ${height})`);
          } finally {
            await close();
          }
        });
      }
    }
  }
});

describe('Screenshot desktop: any image shape, shown whole', () => {
  let browser;
  before(async () => (browser = await launchBrowser()));
  after(async () => browser?.close());

  for (const [width, height] of [[1440, 900], [375, 812]]) {
    test(`phone, square and ultrawide captures (PNG, JPEG, WebP) at ${width}x${height}`, async () => {
      const { page, errors, close } = await open(browser, 'pt', 'sample-gallery-mixed', { width, height });
      try {
        assert.deepEqual(await labels(page, '.win.shot .titlebar .title'), ['mixed-phone.png', 'mixed-square.jpg', 'mixed-ultrawide.webp'], 'file names keep their own format');
        const shots = await page.$$eval('.win.shot img', (imgs) =>
          imgs.map((img) => {
            const box = img.getBoundingClientRect();
            const frame = img.closest('button').getBoundingClientRect();
            const window = img.closest('[data-window]').getBoundingClientRect();
            const source = img.closest('[data-shot]').dataset;
            const widths = img.srcset.split(',').map((entry) => parseInt(entry.trim().split(' ')[1], 10));
            return { display: box.width / box.height, natural: Number(source.width) / Number(source.height), fitted: box.width <= frame.width + 0.5 && Math.abs(box.height - frame.height) < 0.5, windowWidth: window.width, imageWidth: box.width, widths, originalWidth: Number(source.width) };
          }),
        );
        for (const s of shots) {
          assert.ok(Math.abs(s.display / s.natural - 1) < 0.02);
          assert.ok(s.fitted && s.windowWidth - s.imageWidth <= 4.5, 'only the frame surrounds the image');
          assert.ok(s.widths.every((w) => w <= s.originalWidth), 'no upscaled source');
        }
        assert.ok(shots[0].display < 1 && Math.abs(shots[1].display - 1) < 0.02 && shots[2].display > 2);
        for (const id of ['mixed-phone', 'mixed-square', 'mixed-ultrawide']) {
          await page.click('[data-shot="' + id + '"]');
          const view = page.locator('[data-inspection][data-mode="max"]');
          const v = await view.locator('img').evaluate(async (img) => {
            await img.decode();
            const b = img.getBoundingClientRect();
            return { shown: b.width / b.height, natural: img.naturalWidth / img.naturalHeight, inside: b.left >= 0 && b.right <= innerWidth + 0.5 };
          });
          assert.ok(Math.abs(v.shown / v.natural - 1) < 0.02, id + ': shown at its own proportions');
          assert.ok(v.inside, id + ': fits horizontally in the workspace');
          await view.locator('[data-capture-details]').scrollIntoViewIfNeeded();
          const accessible = await view.locator('[data-capture-details]').evaluate((note) => {
            const text = note.querySelector('h3').getBoundingClientRect();
            const pane = note.closest('[data-inspection][data-mode="max"]').getBoundingClientRect();
            return text.top >= pane.top && text.bottom <= pane.bottom;
          });
          assert.ok(accessible, 'context terminal is reachable inside the inspection workspace');
          await page.keyboard.press('Escape');
        }
        assert.deepEqual(errors, []);
      } finally {
        await close();
      }
    });
  }
});

describe('Screenshot desktop: windows, folders and the start menu (8 captures)', () => {
  let browser;
  let session;
  let page;
  const state = (id) => page.$eval(`[data-window="${id}"]`, (w) => ({ state: w.dataset.state, active: w.hasAttribute('data-active') }));
  const task = (id) => page.$eval(`[data-task-row="${id}"]`, (r) => ({ state: r.dataset.state, hidden: r.hidden }));
  const topmost = (id) => reachable(page, `[data-window="${id}"] .titlebar .title`);

  before(async () => {
    browser = await launchBrowser();
    session = await open(browser, 'pt', 'sample-case');
    page = session.page;
    await page.evaluate(() => document.getElementById('capturas').scrollIntoView({ block: 'start' }));
  });
  after(async () => {
    await session?.close();
    await browser?.close();
  });

  test('a window behind comes forward when its title bar is clicked', async () => {
    await page.click('[data-window="sample-overview"] .titlebar .title');
    assert.deepEqual(await state('sample-overview'), { state: 'open', active: true });
    assert.ok(await topmost('sample-overview'), 'now drawn over the stack');
  });

  test('the Screenshots folder opens, and its file of an open window focuses it without a duplicate', async () => {
    await page.click('.icons [data-launch="folder-shots"]');
    assert.deepEqual(await state('folder-shots'), { state: 'open', active: true });
    assert.deepEqual(await task('folder-shots'), { state: 'open', hidden: false }, 'an open folder is on the taskbar');
    await page.click('[data-window="folder-shots"] .files [data-launch="sample-orders"]');
    await idle(page);
    assert.deepEqual(await state('sample-orders'), { state: 'open', active: true });
    assert.equal(await page.locator('[data-window="sample-orders"]').count(), 1, 'one window per file');
    assert.ok(await topmost('sample-orders'));
  });

  test('minimize to the taskbar; the folder file restores it', async () => {
    await page.click('[data-window="sample-alerts"] [data-act="min"]');
    assert.deepEqual(await state('sample-alerts'), { state: 'min', active: false });
    assert.deepEqual(await task('sample-alerts'), { state: 'min', hidden: false }, 'a minimized window stays on the taskbar');
    await openFromFolder(page, 'folder-shots', 'sample-alerts');
    assert.deepEqual(await state('sample-alerts'), { state: 'open', active: true });
  });

  test('the taskbar restores a minimized window', async () => {
    await page.click('[data-window="sample-settings"] [data-act="min"]');
    await page.click('[data-task="sample-settings"]');
    assert.deepEqual(await state('sample-settings'), { state: 'open', active: true });
  });

  test('close removes it from the taskbar; Start → Screenshots reopens it', async () => {
    await page.click('[data-window="sample-reports"] [data-act="close"]');
    assert.deepEqual(await state('sample-reports'), { state: 'closed', active: false });
    assert.deepEqual(await task('sample-reports'), { state: 'closed', hidden: true });
    await page.click('[data-start]');
    await page.click('[data-sub-toggle][aria-controls$="folder-shots"]');
    await page.click('#capturas-start-folder-shots [data-launch="sample-reports"]');
    assert.equal(await page.$eval('[data-start-menu]', (m) => m.hidden), true, 'launching closes the menu');
    assert.deepEqual(await state('sample-reports'), { state: 'open', active: true });
    assert.ok(await topmost('sample-reports'));
  });

  test('Start → Games → spider.exe opens Spider in front; the Games folder lists it too', async () => {
    await page.click('[data-start]');
    await page.click('[data-sub-toggle][aria-controls$="folder-games"]');
    assert.equal(await page.$eval('#capturas-start-folder-shots', (s) => s.hidden), true, 'one submenu at a time');
    await page.click('#capturas-start-folder-games [data-launch="spider"]');
    await page.waitForSelector('[data-window="spider"] .board .card');
    assert.deepEqual(await state('spider'), { state: 'open', active: true });
    assert.ok(await topmost('spider'));
    await page.click('[data-window="spider"] [data-act="close"]');
    await openFromFolder(page, 'folder-games', 'spider');
    assert.deepEqual(await state('spider'), { state: 'open', active: true });
    await page.click('[data-window="spider"] [data-act="close"]');
  });

  test('folder windows close back to the desktop and reopen', async () => {
    for (const id of ['folder-shots', 'folder-games']) {
      await page.click('.icons [data-launch="' + id + '"]');
      assert.deepEqual(await state(id), { state: 'open', active: true });
      await page.click(`[data-window="${id}"] [data-act="close"]`);
      assert.deepEqual(await state(id), { state: 'closed', active: false });
      await page.click(`.icons [data-launch="${id}"]`);
      assert.deepEqual(await state(id), { state: 'open', active: true });
      await page.click(`[data-window="${id}"] [data-act="close"]`);
    }
  });

  test('start menu keyboard: arrows, Right into a folder, Escape out level by level', async () => {
    const focused = () => page.evaluate(() => {
      const a = document.activeElement;
      return a.dataset.launch ?? a.getAttribute('aria-controls') ?? a.className;
    });
    await page.focus('[data-start]');
    await page.keyboard.press('Enter');
    assert.equal(await focused(), 'capturas-start-folder-shots', 'Start focuses the first folder');
    await page.keyboard.press('ArrowDown');
    assert.equal(await focused(), 'capturas-start-folder-games');
    await page.keyboard.press('ArrowUp');
    await page.keyboard.press('ArrowRight');
    assert.equal(await page.getAttribute('[aria-controls="capturas-start-folder-shots"]', 'aria-expanded'), 'true');
    assert.equal(await focused(), 'sample-overview', 'Right opens the submenu on its first file');
    await page.keyboard.press('End');
    assert.equal(await focused(), 'sample-activity');
    await page.keyboard.press('Escape');
    assert.equal(await focused(), 'capturas-start-folder-shots', 'Escape returns to the folder');
    assert.equal(await page.$eval('#capturas-start-folder-shots', (s) => s.hidden), true);
    await page.keyboard.press('Enter');
    assert.equal(await focused(), 'sample-overview', 'Enter opens it too');
    await page.keyboard.press('ArrowLeft');
    assert.equal(await focused(), 'capturas-start-folder-shots');
    await page.keyboard.press('Escape');
    assert.equal(await page.$eval('[data-start-menu]', (m) => m.hidden), true, 'Escape at the top closes the menu');
    assert.ok(await page.evaluate(() => document.activeElement.hasAttribute('data-start')), 'focus returns to Start');
  });

  test('start menu pointer: hover opens, a diagonal path keeps the submenu, outside click dismisses', async () => {
    await page.click('[data-start]');
    const box = async (selector) => page.locator(selector).boundingBox();
    const shots = await box('[aria-controls="capturas-start-folder-shots"]');
    await page.mouse.move(shots.x + 20, shots.y + shots.height / 2);
    assert.equal(await page.$eval('#capturas-start-folder-shots', (s) => s.hidden), false, 'hover opens the folder');
    // Towards a file high in the submenu, crossing the Games row on the way.
    const games = await box('[aria-controls="capturas-start-folder-games"]');
    await page.mouse.move(games.x + games.width - 10, games.y + games.height / 2, { steps: 2 });
    const file = await box('#capturas-start-folder-shots [data-launch="sample-orders"]');
    await page.mouse.move(file.x + 20, file.y + file.height / 2, { steps: 3 });
    await page.waitForTimeout(500);
    assert.equal(await page.$eval('#capturas-start-folder-shots', (s) => s.hidden), false, 'the open submenu survives the crossing');
    assert.equal(await page.$eval('#capturas-start-folder-games', (s) => s.hidden), true);
    await page.mouse.click(5, 5);
    assert.equal(await page.$eval('[data-start-menu]', (m) => m.hidden), true, 'a click outside closes the menu');
  });

  test('no console or page errors', () => assert.deepEqual(session.errors, []));
});

describe('Screenshot desktop: first arrival with many captures (animations on)', () => {
  let browser;
  before(async () => (browser = await launchBrowser()));
  after(async () => browser?.close());

  const arrive = async (slug, width, height) => {
    const session = await open(browser, 'pt', slug, { width, height, reducedMotion: 'no-preference' });
    const ids = await session.page.$$eval('.win.shot', (wins) => wins.map((w) => w.dataset.window));
    const alreadyOpen = await session.page.locator('[data-tiles] [data-state="open"]').count();
    await session.page.evaluate(() => document.getElementById('capturas').scrollIntoView({ block: 'start' }));
    return { ...session, ids, alreadyOpen };
  };

  test('sample-gallery-6, whose desktop is on screen at load: the complete workspace at once', async () => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
    const page = await context.newPage();
    try {
      await page.goto(`${BASE_URL}/projects/sample-gallery-6`, { waitUntil: 'networkidle' });
      const wins = await page.$$eval('.win.shot', (all) => all.map((w) => ({ state: w.dataset.state, active: w.hasAttribute('data-active') })));
      assert.equal(wins.length, 6);
      assert.ok(wins.every((w) => w.state === 'open'), 'all open');
      assert.ok(wins[0].active, 'the lead capture is active');
    } finally {
      await context.close();
    }
  });

  for (const slug of ['sample-case']) {
    test(slug + ': every capture opens without changing the active window', async () => {
      const s = await arrive(slug, 1440, 900);
      try {
        assert.equal(s.alreadyOpen, s.ids.length);
        assert.equal(await s.page.locator('[data-tiles] [data-state="open"]').count(), s.ids.length);
        assert.equal(await s.page.$eval('.win.shot[data-active]', (w) => w.dataset.window), s.ids[0]);
        assert.deepEqual(s.errors, []);
      } finally {
        await s.close();
      }
    });
  }

  for (const [width, height] of [[1440, 900], [375, 812]]) {
    test(`sample-case: Spider opened during the run stays in front (${width}x${height})`, async () => {
      const s = await arrive('sample-case', width, height);
      try {
        await openFromFolder(s.page, 'folder-games', 'spider');
        await s.page.waitForTimeout(2600); // past the end of the run
        const r = await s.page.evaluate(() => {
          const deal = document.querySelector('[data-stock]');
          deal.scrollIntoView({ block: 'center' });
          const b = deal.getBoundingClientRect();
          const hit = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
          return { active: document.querySelector('.desk .win[data-active]')?.dataset.window, reachable: Boolean(hit?.closest('[data-stock]')), open: [...document.querySelectorAll('.win.shot')].every((w) => w.dataset.state === 'open') };
        });
        assert.equal(r.active, 'spider');
        assert.ok(r.reachable, 'nothing covers its deal button');
        assert.ok(r.open, 'the captures still all opened behind it');
        assert.deepEqual(s.errors, []);
      } finally {
        await s.close();
      }
    });
  }
});
