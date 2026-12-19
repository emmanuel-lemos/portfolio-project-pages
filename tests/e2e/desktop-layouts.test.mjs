/**
 * The shared screenshot desktop with any number of captures: Dashboard Bling (3) and the fictional
 * fixtures sample-gallery-2 (2), sample-gallery-6 (6) and sample-case (8), plus sample-gallery-mixed
 * (captures that are not 16:9). Folders and the start menu list the case's own files; two captures
 * form an even pair; four or more cascade with every title bar and its controls in reach; windows
 * open, focus, minimize, restore, close and reopen without duplicates; any image shape shows whole.
 *
 * Needs the fixtures build (`pnpm build:fixtures` + `pnpm preview:fixtures`) or `pnpm dev`.
 */
import { describe, test, before, after } from 'node:test';
import assert from 'node:assert/strict';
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
const TITLE_STEP = 34; // a cascade window sits one title bar below the one before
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
    const desk = document.querySelector('[data-desk]').getBoundingClientRect();
    return {
      desk: { left: desk.left, right: desk.right },
      cascade: document.querySelector('.windows--cascade') !== null,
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
          assert.deepEqual(await labels(page, '.icons .icon-label'), FOLDERS[lang].map((name) => name.replace(/\s+/g, '')), 'two localized folders on the desktop');
          assert.deepEqual(await labels(page, '[data-window="folder-shots"] .files .icon-label'), files, 'the Screenshots folder lists the case files in order');
          assert.deepEqual(await labels(page, '[data-window="folder-games"] .files .icon-label'), ['spider.exe']);
          assert.deepEqual(await labels(page, '[data-start-menu] [data-sub-toggle] > span:not(.mini-tile)'), FOLDERS[lang].map((name) => name.replace(/\s+/g, '')));
          assert.deepEqual(await labels(page, '#capturas-start-folder-shots [data-launch]'), files, 'the Screenshots submenu lists the same files');
          assert.deepEqual(await labels(page, '#capturas-start-folder-games [data-launch]'), ['spider.exe']);
          const w = await readWindows(page);
          assert.deepEqual(w.shots.map((s) => s.id), ids, 'one window per capture');
          assert.equal(w.all, count + 3, 'plus two folder windows and Spider, nothing else');
          assert.equal(w.cascade, count > 3, 'four or more captures cascade');
          assert.deepEqual(w.shots.filter((s) => s.active).map((s) => s.id), [count > 3 ? ids.at(-1) : ids[0]], 'the lead (row) or the newest (cascade) is active');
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
          const { desk, shots } = await readWindows(page);
          for (const s of shots) {
            assert.equal(s.state, 'open');
            assert.ok(s.left >= desk.left - 1 && s.right <= desk.right + 1, `${s.id} stays inside the desktop (${Math.round(s.left)}–${Math.round(s.right)} in ${Math.round(desk.left)}–${Math.round(desk.right)})`);
          }
          if (count > 3) {
            for (let i = 1; i < shots.length; i++) {
              assert.ok(Math.abs(shots[i].top - shots[i - 1].top - TITLE_STEP) <= 1, `${shots[i].id} is one title bar below ${shots[i - 1].id}`);
              assert.ok(shots[i].left > shots[i - 1].left, `${shots[i].id} steps right`);
              assert.ok(shots[i].z > shots[i - 1].z, 'later windows stack in front');
            }
          } else if (width >= 1200) {
            for (let i = 1; i < shots.length; i++) assert.ok(shots[i].left >= shots[i - 1].right, 'a row: side by side, no overlap');
          }
          if (count === 2 && width >= 640) {
            // An even pair: the same width, side by side, centred in the windows area (no empty column).
            const [a, b] = shots;
            const area = await page.$eval('.windows', (el) => { const r = el.getBoundingClientRect(); return { left: r.left, right: r.right }; });
            assert.ok(Math.abs(a.right - a.left - (b.right - b.left)) <= 1, 'both windows equally wide');
            assert.ok(b.left >= a.right, 'side by side');
            assert.ok(Math.abs(a.left - area.left - (area.right - b.right)) <= 2, `centred (${Math.round(a.left - area.left)}px left, ${Math.round(area.right - b.right)}px right)`);
          }
          // Every window's controls can be reached, also those of the windows behind a cascade.
          for (const id of ids) {
            for (const act of ['min', 'max', 'close']) assert.ok(await reachable(page, `[data-window="${id}"] [data-act="${act}"]`), `${id}: ${act} is not covered`);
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
 * fits; other combinations (cascades on screens 768px tall or less, phones and tablets) scroll.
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
        const shots = await page.$$eval('.win.shot .media img', (imgs) =>
          imgs.map((img) => {
            const box = img.getBoundingClientRect();
            const frame = img.closest('.media').getBoundingClientRect();
            const ratio = img.naturalWidth / img.naturalHeight;
            // The picture `contain` draws inside the element's box.
            const drawn = ratio > box.width / box.height ? { w: box.width, h: box.width / ratio } : { w: box.height * ratio, h: box.height };
            const widths = img.srcset.split(',').map((s) => parseInt(s.trim().split(' ')[1], 10));
            // The original's width (naturalWidth follows the chosen srcset candidate and density).
            const original = Number(img.closest('[data-shot]').dataset.width);
            return { fit: getComputedStyle(img).objectFit, inFrame: box.width <= frame.width + 0.5 && box.height <= frame.height + 0.5, drawn, frame: { w: frame.width, h: frame.height }, natural: original, widths };
          }),
        );
        for (const s of shots) {
          assert.equal(s.fit, 'contain', 'letterboxed, never cropped');
          assert.ok(s.inFrame && s.drawn.w <= s.frame.w + 0.5 && s.drawn.h <= s.frame.h + 0.5, 'the whole picture is inside its window');
          assert.ok(s.widths.every((w) => w <= s.natural), `no upscaled size in the srcset (${s.widths.join(', ')} for a ${s.natural}px original)`);
        }
        // The viewer shows each one at its own proportions, entirely on screen.
        for (const id of ['mixed-phone', 'mixed-square', 'mixed-ultrawide']) {
          await page.click(`[data-shot="${id}"]`);
          await page.waitForFunction(() => { const i = document.querySelector('dialog.viewer img'); return i.complete && i.naturalWidth > 0; });
          const v = await page.$eval('dialog.viewer img', (img) => {
            const b = img.getBoundingClientRect();
            return { shown: b.width / b.height, natural: img.naturalWidth / img.naturalHeight, inside: b.left >= 0 && b.top >= 0 && b.right <= innerWidth + 0.5 && b.bottom <= innerHeight + 0.5 };
          });
          assert.ok(Math.abs(v.shown / v.natural - 1) < 0.02, `${id}: shown at its own proportions`);
          assert.ok(v.inside, `${id}: entirely on screen`);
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
    await session.page.evaluate((ids) => {
      const t0 = performance.now();
      window.__openedAt = {};
      for (const id of ids) {
        const win = document.querySelector(`[data-window="${id}"]`);
        new MutationObserver(() => win.dataset.state === 'open' && !(id in window.__openedAt) && (window.__openedAt[id] = performance.now() - t0)).observe(win, { attributes: true, attributeFilter: ['data-state'] });
      }
    }, ids);
    const closed = await session.page.$$eval('.win.shot', (wins) => wins.every((w) => w.dataset.state === 'closed'));
    await session.page.evaluate(() => document.getElementById('capturas').scrollIntoView({ block: 'start' }));
    await session.page.waitForSelector('.win.shot[data-state="open"]', { state: 'attached', timeout: 8000 });
    return { ...session, ids, closed };
  };

  test('sample-gallery-6, whose desktop is on screen at load: no run, the final stack at once', async () => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
    const page = await context.newPage();
    try {
      await page.goto(`${BASE_URL}/projects/sample-gallery-6`, { waitUntil: 'networkidle' });
      const wins = await page.$$eval('.win.shot', (all) => all.map((w) => ({ state: w.dataset.state, active: w.hasAttribute('data-active') })));
      assert.equal(wins.length, 6);
      assert.ok(wins.every((w) => w.state === 'open'), 'all open');
      assert.ok(wins.at(-1).active, 'the newest in front');
    } finally {
      await context.close();
    }
  });

  for (const slug of ['sample-case']) {
    test(`${slug}: every capture opens, in order, within ~2s, the newest in front`, async () => {
      const s = await arrive(slug, 1440, 900);
      try {
        assert.ok(s.closed, 'closed before the desktop is reached');
        await s.page.waitForFunction((n) => Object.keys(window.__openedAt).length === n, s.ids.length, { timeout: 5000 });
        const times = await s.page.evaluate((ids) => ids.map((id) => window.__openedAt[id]), s.ids);
        for (let i = 1; i < times.length; i++) assert.ok(times[i] >= times[i - 1], 'in order');
        assert.ok(times.at(-1) - times[0] < 2000, `the run takes ${Math.round(times.at(-1) - times[0])}ms`);
        await s.page.waitForTimeout(400);
        assert.equal(await s.page.$eval('.win.shot[data-active]', (w) => w.dataset.window), s.ids.at(-1));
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
