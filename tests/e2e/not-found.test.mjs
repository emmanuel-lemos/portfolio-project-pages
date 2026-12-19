/**
 * The 404 page (src/pages/404.astro) as the local server serves it: `astro preview` answers unknown
 * paths with dist/404.html and status 404, like Vercel does with static output. This proves the page
 * and its behaviour, not Vercel's routing: tests/preview/ checks the deployed Preview's real HTTP.
 *
 * One document for every unknown path, Portuguese by default and English under /en/; without
 * JavaScript the language link swaps it through :target. No redirect, real links, the cat's portrait
 * sprite (the still with reduced motion). Case pages carry no robots meta; the 404 says noindex.
 */
import { describe, test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { launchBrowser, overflowX, BASE_URL, ROUTES, LANGS } from './support.mjs';

const UNKNOWN = {
  pt: ['/projects/nao-existe', '/caminho-qualquer', '/projects/a/b/c/d'],
  en: ['/en/projects/does-not-exist', '/en/x/y/z'],
};
const COPY = {
  pt: { lang: 'pt-BR', heading: '404 — Projeto não encontrado', title: '404 — Projeto não encontrado · Emmanuel Lemos', primary: 'Ver projeto', secondary: 'Voltar ao portfólio', other: 'English' },
  en: { lang: 'en', heading: '404 — Project not found', title: '404 — Project not found · Emmanuel Lemos', primary: 'View project', secondary: 'Back to portfolio', other: 'Português' },
};
const PORTFOLIO = 'https://emmanuellemos.dev';
// Chromium logs the document's own 404 status as a console error; anything else is a real error.
const OWN_STATUS = /Failed to load resource: the server responded with a status of 404/;

async function open(browser, path, { width = 1440, height = 900, reducedMotion = 'reduce', javaScriptEnabled = true } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion, javaScriptEnabled });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  page.on('console', (message) => message.type() === 'error' && !OWN_STATUS.test(message.text()) && errors.push(message.text()));
  await context.route('https://emmanuellemos.dev/**', (route) => route.fulfill({ status: 200, contentType: 'text/html', body: '<title>portfolio</title>' }));
  const response = await page.goto(BASE_URL + path, { waitUntil: 'networkidle' });
  return { page, response, errors, close: () => context.close() };
}

/** What the visitor sees: the visible language block, its copy and links, the page language and title. */
const read = (page) =>
  page.evaluate(() => {
    const visible = [...document.querySelectorAll('.copy')].filter((el) => el.offsetParent !== null);
    const block = visible[0];
    const link = (selector) => {
      const a = block?.querySelector(selector);
      return a && { text: a.textContent.trim(), href: a.href };
    };
    return {
      visible: visible.map((el) => el.dataset.locale),
      lang: document.documentElement.lang,
      title: document.title,
      heading: block?.querySelector('h1')?.textContent.replace(/\s+/g, ' ').trim(),
      primary: link('.btn--primary'),
      secondary: link('.btn--ghost'),
      other: link('.lang'),
      refresh: document.querySelectorAll('meta[http-equiv="refresh" i]').length,
      robots: document.querySelector('meta[name="robots"]')?.content,
    };
  });

test('unknown paths answer 404 with the custom page; the case pages answer 200 (local server)', async () => {
  for (const path of [...UNKNOWN.pt, ...UNKNOWN.en]) {
    const response = await fetch(BASE_URL + path, { redirect: 'manual' });
    assert.equal(response.status, 404, path);
    assert.match(await response.text(), /class="copy"[^>]*data-locale="pt"/, `${path}: the custom 404 document`);
  }
  for (const lang of LANGS) assert.equal((await fetch(BASE_URL + ROUTES[lang], { redirect: 'manual' })).status, 200, ROUTES[lang]);
});

describe('404 page', () => {
  let browser;
  before(async () => (browser = await launchBrowser()));
  after(async () => browser?.close());

  for (const lang of LANGS) {
    for (const path of UNKNOWN[lang]) {
      test(`${path}: ${lang.toUpperCase()} copy, real links, nothing else shown`, async () => {
        const { page, response, errors, close } = await open(browser, path);
        try {
          assert.equal(response.status(), 404);
          const r = await read(page);
          assert.deepEqual(r.visible, [lang], 'one language at a time, chosen from the address');
          assert.equal(r.lang, COPY[lang].lang);
          assert.equal(r.title, COPY[lang].title);
          assert.equal(r.heading, COPY[lang].heading, 'the heading reads as text (the pixel drawing is hidden)');
          assert.deepEqual(r.primary, { text: COPY[lang].primary, href: BASE_URL + ROUTES[lang] }, 'primary: the published case, in this language');
          assert.deepEqual(r.secondary, { text: COPY[lang].secondary, href: `${PORTFOLIO}/` }, 'secondary: the portfolio');
          assert.equal(r.other.text, COPY[lang].other);
          assert.equal(r.robots, 'noindex');
          assert.equal(await page.locator('.copy:visible .path').textContent(), path, 'the terminal line shows the requested path');
          assert.deepEqual(errors, []);
        } finally {
          await close();
        }
      });
    }
  }

  test('no redirect: no meta refresh, the address stays put', async () => {
    const { page, close } = await open(browser, UNKNOWN.pt[0]);
    try {
      assert.equal((await read(page)).refresh, 0);
      await page.waitForTimeout(3000);
      assert.equal(new URL(page.url()).pathname, UNKNOWN.pt[0]);
      assert.deepEqual((await read(page)).visible, ['pt'], 'still the 404');
    } finally {
      await close();
    }
  });

  test('the language link switches the copy, with and without JavaScript', async () => {
    for (const javaScriptEnabled of [true, false]) {
      const { page, close } = await open(browser, UNKNOWN.pt[0], { javaScriptEnabled });
      try {
        assert.deepEqual((await read(page)).visible, ['pt']);
        await page.locator('.copy:visible .lang').click();
        assert.deepEqual((await read(page)).visible, ['en'], `English after the link (JS ${javaScriptEnabled ? 'on' : 'off'})`);
        await page.locator('.copy:visible .lang').click();
        assert.deepEqual((await read(page)).visible, ['pt'], 'and back');
      } finally {
        await close();
      }
    }
  });

  test('keyboard: Tab reaches the two actions and the language link, each with a visible focus', async () => {
    const { page, close } = await open(browser, UNKNOWN.en[0]);
    try {
      const reached = [];
      for (let i = 0; i < 3; i++) {
        await page.keyboard.press('Tab');
        reached.push(await page.evaluate(() => ({ text: document.activeElement.textContent.trim(), outline: getComputedStyle(document.activeElement).outlineStyle })));
      }
      assert.deepEqual(reached.map((r) => r.text), [COPY.en.primary, COPY.en.secondary, COPY.en.other]);
      assert.ok(reached.every((r) => r.outline !== 'none'), 'focus is visible');
    } finally {
      await close();
    }
  });

  test('the portrait: the idle sprite with motion, the still and no animation with reduced motion', async () => {
    const sprite = (page) =>
      page.evaluate(() => {
        const block = document.querySelector('.copy[data-locale="pt"]');
        const img = block.querySelector('.sprite img');
        return { file: img.currentSrc.split('/').pop(), animation: getComputedStyle(img).animationName, rendering: getComputedStyle(img).imageRendering, cursor: getComputedStyle(block.querySelector('.cursor')).animationName };
      });
    const moving = await open(browser, UNKNOWN.pt[0], { reducedMotion: 'no-preference' });
    try {
      const s = await sprite(moving.page);
      assert.match(s.file, /^contact-cat-portrait-idle-spritesheet\./, 'the Contact portrait sheet, reused');
      assert.equal(s.animation, 'sprite');
      assert.equal(s.rendering, 'pixelated');
    } finally {
      await moving.close();
    }
    const still = await open(browser, UNKNOWN.pt[0]);
    try {
      const s = await sprite(still.page);
      assert.match(s.file, /^contact-cat-portrait-static\./);
      assert.equal(s.animation, 'none');
      assert.equal(s.cursor, 'none', 'the cursor holds still too');
    } finally {
      await still.close();
    }
  });

  for (const [width, height] of [[320, 568], [375, 812], [768, 1024], [1024, 768], [1366, 768], [1440, 900], [1920, 1080]]) {
    test(`no horizontal overflow at ${width}x${height}, the actions on screen`, async () => {
      const { page, close } = await open(browser, UNKNOWN.en[0], { width, height });
      try {
        assert.equal(await overflowX(page), 0);
        const actions = await page.evaluate(() => [...document.querySelectorAll('.copy:not([data-locale="pt"]) .btn')].map((a) => a.getBoundingClientRect().height));
        assert.ok(actions.length === 2 && actions.every((h) => h >= 44), 'touch-sized actions');
      } finally {
        await close();
      }
    });
  }
});

test('case pages are indexable: no robots meta in either language', async () => {
  for (const lang of LANGS) {
    const html = await (await fetch(BASE_URL + ROUTES[lang])).text();
    assert.doesNotMatch(html, /<meta[^>]+name="robots"/, ROUTES[lang]);
  }
});
