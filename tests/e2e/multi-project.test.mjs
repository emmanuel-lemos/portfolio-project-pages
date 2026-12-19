/**
 * Project Pages as a multi-project site: a second, structurally different case (the fictional
 * `sample-case` fixture) gets its own localized routes, metadata, navigation and media from its
 * definition alone, and none of the sections it leaves out (with their scripts).
 *
 * The fixture exists only in `astro dev` and in the fixtures build (`pnpm build:fixtures`, served
 * by `pnpm preview:fixtures`); against a production build these tests stop with that advice.
 */
import { describe, test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { launchBrowser, openPage, overflowX, BASE_URL, ROUTES, LANGS } from './support.mjs';

const SITE = 'https://projects.emmanuellemos.dev';
const FIXTURE = 'sample-case';
const FIXTURE_ROUTES = { pt: `/projects/${FIXTURE}`, en: `/en/projects/${FIXTURE}` };
const FIXTURE_SECTIONS = ['visao-geral', 'implementacao', 'capturas', 'arquitetura', 'resumo', 'contato'];
const OMITTED_SECTIONS = ['problema', 'solucao', 'resultados'];
const HTML_LANG = { pt: 'pt-BR', en: 'en' };
// Selectors the scripts of the sections the fixture omits look for: the Solution run and the
// results terminal. (The screenshot desktop and the architecture selector are shared: it has both.)
const SPECIALIZED = ['[data-progress]', '[data-term]'];
const DASHBOARD_MEDIA = /dashboard-screen|screenshot-|black-cat/;
const FIXTURE_MEDIA = /\/cover\.|\/screen-\d-/;

/** Opens a page by path and records every URL it requests and every script it receives. */
async function openPath(browser, path, { width = 1440, height = 900 } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const errors = [];
  const requests = [];
  const scripts = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  page.on('request', (request) => requests.push(request.url()));
  page.on('response', async (response) => {
    if (response.request().resourceType() === 'script') scripts.push(await response.text().catch(() => ''));
  });
  const response = await page.goto(BASE_URL + path, { waitUntil: 'networkidle' });
  return { page, response, errors, requests, scripts, close: () => context.close() };
}

/** Page metadata: language, title, description, canonical, Open Graph URL and alternates. */
const readMeta = (page) =>
  page.evaluate(() => ({
    lang: document.documentElement.lang,
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.content,
    canonical: document.querySelector('link[rel="canonical"]')?.href,
    ogUrl: document.querySelector('meta[property="og:url"]')?.content,
    ogTitle: document.querySelector('meta[property="og:title"]')?.content,
    alternates: Object.fromEntries([...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => [l.hreflang, l.href])),
  }));

before(async () => {
  const response = await fetch(BASE_URL + FIXTURE_ROUTES.pt);
  if (response.status === 404) {
    throw new Error(`The ${FIXTURE} fixture is not served at ${BASE_URL}. Run the suite against \`pnpm build:fixtures\` + \`pnpm preview:fixtures\`, or \`pnpm dev\`.`);
  }
});

test('every registered case has PT and EN routes; unknown slugs are 404 in both languages', async () => {
  for (const path of [...Object.values(ROUTES), ...Object.values(FIXTURE_ROUTES)]) {
    assert.equal((await fetch(BASE_URL + path)).status, 200, path);
  }
  for (const path of ['/projects/no-such-case', '/en/projects/no-such-case', '/projects/dashboard-bling-2', '/en/projects/sample', '/pt/projects/dashboard-bling']) {
    assert.equal((await fetch(BASE_URL + path)).status, 404, path);
  }
});

describe('Second case study (fixture)', () => {
  let browser;
  before(async () => (browser = await launchBrowser()));
  after(async () => browser?.close());

  for (const lang of LANGS) {
    test(`${lang}: its own metadata, canonical URL on the Project Pages domain, and alternates`, async () => {
      const { page, close } = await openPath(browser, FIXTURE_ROUTES[lang]);
      try {
        const meta = await readMeta(page);
        assert.equal(meta.lang, HTML_LANG[lang]);
        assert.match(meta.title, lang === 'pt' ? /^Caso de exemplo/ : /^Sample case/);
        assert.ok(meta.description && !/Bling/.test(meta.description), 'its own description');
        assert.equal(meta.canonical, SITE + FIXTURE_ROUTES[lang]);
        assert.equal(meta.ogUrl, meta.canonical);
        assert.equal(meta.ogTitle, meta.title);
        assert.deepEqual(meta.alternates, { 'pt-BR': SITE + FIXTURE_ROUTES.pt, en: SITE + FIXTURE_ROUTES.en, 'x-default': SITE + FIXTURE_ROUTES.pt });
      } finally {
        await close();
      }
    });

    test(`${lang}: only its sections, in its own order, and navigation built from them`, async () => {
      const { page, errors, close } = await openPath(browser, FIXTURE_ROUTES[lang]);
      try {
        const r = await page.evaluate(
          ([all]) => ({
            order: [...document.querySelectorAll('main section[id]')].map((s) => s.id),
            present: all.filter((id) => document.getElementById(id)),
            dropdown: [...document.querySelectorAll('#sections-panel [data-nav-link]')].map((a) => a.dataset.navLink),
            menu: [...document.querySelectorAll('#site-menu [data-nav-link]')].map((a) => a.dataset.navLink),
            home: document.querySelector('.primary [data-nav-link]')?.getAttribute('href'),
            contact: document.querySelector('.site-header a.contact')?.getAttribute('href'),
            broken: [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href')).filter((h) => h.length > 1 && !document.getElementById(h.slice(1))),
          }),
          [OMITTED_SECTIONS],
        );
        assert.deepEqual(r.order, FIXTURE_SECTIONS, 'sections render in the order the case lists them');
        assert.deepEqual(r.present, [], 'omitted sections are not rendered');
        assert.deepEqual(r.dropdown, ['implementacao', 'capturas', 'arquitetura', 'resumo'], 'the Sections dropdown lists the middle sections');
        assert.deepEqual(r.menu, ['visao-geral', 'implementacao', 'capturas', 'arquitetura', 'resumo'], 'the phone menu lists them after Início/Home');
        assert.equal(r.home, '#visao-geral');
        assert.equal(r.contact, '#contato');
        assert.deepEqual(r.broken, []);
        assert.deepEqual(errors, []);
      } finally {
        await close();
      }
    });
  }

  test('the sections it omits are neither rendered nor shipped', async () => {
    const fixture = await openPath(browser, FIXTURE_ROUTES.pt);
    const dashboard = await openPath(browser, ROUTES.pt);
    try {
      for (const selector of SPECIALIZED) {
        assert.equal(await fixture.page.$(selector), null, `no ${selector} on the fixture`);
        assert.ok(await dashboard.page.$(selector), `${selector} on Dashboard Bling (control)`);
      }
      assert.equal(await fixture.page.$('.hero .log'), null, 'no hero log window (it is optional content)');
      assert.equal(await fixture.page.$('.problem .cat'), null, 'no Problem poster');
      // Scripts arrive as files or inline in the page (Astro inlines small ones).
      const code = async ({ page, scripts }) => [...scripts, ...(await page.evaluate(() => [...document.scripts].map((s) => s.textContent)))];
      const shipped = (scripts) => SPECIALIZED.filter((selector) => scripts.some((text) => text.includes(selector.slice(1, -1))));
      assert.deepEqual(shipped(await code(fixture)), [], 'none of their scripts is loaded on the fixture');
      assert.deepEqual(shipped(await code(dashboard)), SPECIALIZED, 'all of them load on Dashboard Bling (control)');
    } finally {
      await fixture.close();
      await dashboard.close();
    }
  });

  test('media stay with their case', async () => {
    const fixture = await openPath(browser, FIXTURE_ROUTES.en);
    const dashboard = await openPath(browser, ROUTES.en);
    try {
      // Every lazy image is requested too.
      for (const { page } of [fixture, dashboard]) {
        await page.evaluate(async () => {
          for (const img of document.querySelectorAll('img')) {
            img.loading = 'eager';
            await img.decode().catch(() => {});
          }
        });
      }
      const html = async (page) => page.content();
      assert.ok(fixture.requests.some((url) => FIXTURE_MEDIA.test(url)), 'the fixture loads its own image');
      assert.deepEqual(fixture.requests.filter((url) => DASHBOARD_MEDIA.test(url)), [], 'and no Dashboard Bling image');
      assert.doesNotMatch(await html(fixture.page), DASHBOARD_MEDIA);
      assert.deepEqual(dashboard.requests.filter((url) => FIXTURE_MEDIA.test(url)), [], 'Dashboard Bling loads no fixture image');
      assert.doesNotMatch(await html(dashboard.page), FIXTURE_MEDIA);
      const titles = await Promise.all([fixture, dashboard].map(({ page }) => page.textContent('.hero .viewer .titlebar')));
      assert.match(titles[0], /sample-case\.svg/, 'the hero window is titled from the slug and image format');
      assert.match(titles[1], /dashboard-bling\.webp/);
    } finally {
      await fixture.close();
      await dashboard.close();
    }
  });

  test('the language switch keeps the project and the section', async () => {
    const { page, close } = await openPath(browser, FIXTURE_ROUTES.pt);
    try {
      await page.evaluate(() => history.replaceState(null, '', '#resumo'));
      await Promise.all([page.waitForURL(`**${FIXTURE_ROUTES.en}#resumo`), page.locator('[data-lang-link]:visible').first().click()]);
      await Promise.all([page.waitForURL(`**${FIXTURE_ROUTES.pt}#resumo`), page.locator('[data-lang-link]:visible').first().click()]);
    } finally {
      await close();
    }
  });

  for (const [width, height] of [[1440, 900], [375, 812]]) {
    test(`fits without horizontal overflow and its CTA lands its section (${width}x${height})`, async () => {
      const { page, errors, close } = await openPage(browser, { lang: 'en', width, height });
      try {
        await page.goto(BASE_URL + FIXTURE_ROUTES.en, { waitUntil: 'networkidle' });
        assert.equal(await overflowX(page), 0);
        await page.click('.hero .cta');
        await page.waitForFunction(() => {
          const s = document.getElementById('resumo');
          return Math.abs(s.getBoundingClientRect().top - parseFloat(getComputedStyle(s).scrollMarginTop)) <= 3;
        });
        assert.deepEqual(errors, []);
      } finally {
        await close();
      }
    });
  }
});

test('Dashboard Bling keeps its canonical URLs on the Project Pages domain', async () => {
  for (const lang of LANGS) {
    const html = await (await fetch(BASE_URL + ROUTES[lang])).text();
    assert.ok(html.includes(`<link rel="canonical" href="${SITE}${ROUTES[lang]}">`), `${lang} canonical`);
  }
});
