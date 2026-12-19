/**
 * The PT and EN routes: they exist, declare their language and alternates, link to each other
 * (keeping the section), share the same sections, have no broken in-page links, and show the
 * project facts that must match across languages.
 */
import { describe, test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { launchBrowser, openPage, BASE_URL, ROUTES, LANGS, SECTION_IDS } from './support.mjs';

const HTML_LANG = { pt: 'pt-BR', en: 'en' };
const PERIOD_LABEL = { pt: 'Período', en: 'Period' };
const other = (lang) => (lang === 'pt' ? 'en' : 'pt');

test('both routes answer 200 with HTML; an unknown case is a 404', async () => {
  for (const lang of LANGS) {
    const response = await fetch(BASE_URL + ROUTES[lang]);
    assert.equal(response.status, 200, ROUTES[lang]);
    assert.match(response.headers.get('content-type') ?? '', /text\/html/);
  }
  assert.equal((await fetch(`${BASE_URL}/projects/no-such-case`)).status, 404);
});

for (const lang of LANGS) {
  describe(`Route ${ROUTES[lang]}`, () => {
    let browser;
    let session;
    before(async () => {
      browser = await launchBrowser();
      session = await openPage(browser, { lang });
    });
    after(async () => {
      await session?.close();
      await browser?.close();
    });

    test('declares its language and both alternates', async () => {
      const head = await session.page.evaluate(() => ({
        lang: document.documentElement.lang,
        alternates: Object.fromEntries([...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => [l.hreflang, new URL(l.href).pathname])),
      }));
      assert.equal(head.lang, HTML_LANG[lang]);
      assert.deepEqual(head.alternates, { 'pt-BR': ROUTES.pt, en: ROUTES.en, 'x-default': ROUTES.pt });
    });

    test('declares the brand icons (Cat 05), each served at the size it claims', async () => {
      const links = await session.page.evaluate(() =>
        [...document.querySelectorAll('link[rel="icon"], link[rel="apple-touch-icon"]')].map((l) => ({ rel: l.rel, href: l.href, sizes: l.getAttribute('sizes'), type: l.type })),
      );
      assert.deepEqual(
        links.map(({ rel, sizes }) => `${rel} ${sizes}`),
        ['icon 16x16', 'icon 32x32', 'icon 48x48', 'apple-touch-icon 180x180'],
        'one link per drawn size, no duplicates',
      );
      for (const { href, sizes, type } of links) {
        const response = await fetch(href);
        assert.equal(response.status, 200, href);
        assert.match(response.headers.get('content-type') ?? '', /image\/png/, href);
        if (type) assert.equal(type, 'image/png');
        const png = Buffer.from(await response.arrayBuffer());
        assert.equal(png.toString('latin1', 1, 4), 'PNG', `${href} is a PNG`);
        assert.equal(`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`, sizes, `${href} is the size it declares`);
      }
      // The root fallback clients ask for without a link: an icon file holding the 16-64px drawings.
      const ico = Buffer.from(await (await fetch(`${BASE_URL}/favicon.ico`)).arrayBuffer());
      assert.deepEqual([ico.readUInt16LE(0), ico.readUInt16LE(2)], [0, 1], '/favicon.ico is an icon file');
      assert.deepEqual(
        Array.from({ length: ico.readUInt16LE(4) }, (_, i) => ico[6 + i * 16]),
        [16, 32, 48, 64],
      );
    });

    test('has every section, and every in-page link has a target', async () => {
      const ids = await session.page.evaluate((ids) => ids.filter((id) => !document.getElementById(id)), SECTION_IDS);
      assert.deepEqual(ids, [], 'missing sections');
      const broken = await session.page.evaluate(() =>
        [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href')).filter((href) => href.length > 1 && !document.getElementById(decodeURIComponent(href.slice(1)))),
      );
      assert.deepEqual(broken, [], 'in-page links without a target');
    });

    test('shows the project period 2026', async () => {
      const period = await session.page.evaluate((label) => [...document.querySelectorAll('dt')].find((dt) => dt.textContent.trim() === label)?.nextElementSibling?.textContent.trim(), PERIOD_LABEL[lang]);
      assert.equal(period, '2026');
    });

    test('the language switch opens the other route on the same section', async () => {
      const { page } = session;
      await page.evaluate(() => history.replaceState(null, '', '#arquitetura'));
      await Promise.all([page.waitForURL(`**${ROUTES[other(lang)]}#arquitetura`), page.locator('[data-lang-link]:visible').first().click()]);
      assert.equal(await page.evaluate(() => document.documentElement.lang), HTML_LANG[other(lang)]);
    });

    test('no console or page errors', () => assert.deepEqual(session.errors, []));
  });
}
