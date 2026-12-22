import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { BASE_URL, idle, launchBrowser } from './support.mjs';
import { assertEmphasis, assertFixed, assertOverlay, assertTiles, galleryGeometry, VIEWPORTS } from './gallery-geometry.mjs';

const CASES = {
  'fabrica-ecommerce': {
    architecture: ['bling', 'tray', 'html', 'javascript', 'storefront'],
    implementation: ['product-record', 'theme-brush', 'catalog', 'manual'],
  },
  'dashboard-bling': {
    architecture: ['bling', 'playwright', 'python', 'sheets', 'looker'],
    implementation: ['access-key', 'processing', 'mail-inbox', 'dashboard'],
  },
};
const path = (slug, lang) => (lang === 'en' ? '/en' : '') + '/projects/' + slug;

describe('Universal template V4', () => {
  let browser;
  before(async () => { browser = await launchBrowser(); });
  after(async () => browser?.close());

  async function visit(slug, lang, run) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    try {
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (error) => errors.push(String(error)));
      page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
      assert.equal((await page.goto(BASE_URL + path(slug, lang))).status(), 200);
      await page.evaluate(() => document.fonts.ready);
      await run(page);
      assert.deepEqual(errors, []);
    } finally {
      await context.close();
    }
  }

  for (const [slug, expected] of Object.entries(CASES)) {
    for (const lang of ['pt', 'en']) {
      test(path(slug, lang) + ' shares the one-line CTAs, contextual icons and Contact actions', async () => {
        await visit(slug, lang, async (page) => {
          const summary = page.locator('#resumo aside a.btn');
          assert.equal(await summary.count(), 2);
          assert.match(await summary.first().getAttribute('class'), /btn--primary/);
          assert.match(await summary.last().getAttribute('class'), /btn--ghost/);
          const contact = page.locator('#contato [data-choices] a');
          assert.deepEqual(await contact.evaluateAll((links) => links.map((link) => [link.textContent.trim(), link.getAttribute('href')])), lang === 'pt'
            ? [['Entre em contato', 'https://emmanuellemos.dev/#contact'], ['Ver portfólio', 'https://emmanuellemos.dev']]
            : [['Get in touch', 'https://emmanuellemos.dev/#contact'], ['View portfolio', 'https://emmanuellemos.dev']]);
          const tiles = page.locator('#arquitetura [role="tab"]');
          assert.deepEqual(await tiles.evaluateAll((tabs) => tabs.map((tab) => {
            const svg = tab.querySelector('svg');
            return svg.dataset.technologyIcon ?? svg.dataset.pixelIcon;
          })), expected.architecture);
          const brandIcons = page.locator('#arquitetura [data-technology-icon]');
          const colors = () => brandIcons.evaluateAll((logos) => logos.map((logo) => {
            const hero = document.querySelector('[data-technology-marquee] [data-technology-icon="' + logo.dataset.technologyIcon + '"]');
            const paths = (svg) => [...svg.querySelectorAll('path')].map((p) => p.getAttribute('d')).join(' ');
            return { matching: hero ? paths(logo) === paths(hero) : logo.dataset.technologyIcon === 'storefront', colored: [...logo.querySelectorAll('path')].some((p) => { const [r, g, b] = getComputedStyle(p).fill.match(/\d+/g); return r !== g || g !== b; }), palette: logo.dataset.palette };
          }));
          assert.ok((await colors()).every(({ matching, colored, palette }) => matching && colored && palette === 'brand'));
          await tiles.nth(1).click();
          assert.ok((await colors()).every(({ colored }) => colored), 'the selected stage also uses brand artwork');
          assert.deepEqual(await page.locator('#implementacao .socket svg').evaluateAll((icons) => icons.map((svg) => [svg.dataset.pixelIcon, svg.getAttribute('viewBox'), svg.getAttribute('shape-rendering')])), expected.implementation.map((icon) => [icon, '0 0 12 12', 'crispEdges']));

          for (const [width, height] of VIEWPORTS) {
            await page.setViewportSize({ width, height });
            await idle(page);
            const buttons = await summary.evaluateAll((links) => links.map((link) => {
              const text = [...link.childNodes].find((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
              const range = document.createRange();
              range.selectNode(text);
              const rectangles = [...range.getClientRects()].filter((rect) => rect.width > 1);
              const bounds = link.getBoundingClientRect();
              const icon = link.querySelector('svg').getBoundingClientRect();
              const panel = link.closest('aside').getBoundingClientRect();
              return { top: bounds.top, lines: rectangles.length, fits: bounds.left >= panel.left && bounds.right <= panel.right && rectangles.every((rect) => rect.left >= icon.right && rect.right <= bounds.right) };
            }));
            assert.ok(buttons.every(({ lines, fits }) => lines === 1 && fits), width + ' px: buttons and their labels fit');
            if (width >= 1024) assert.ok(Math.abs(buttons[0].top - buttons[1].top) < 1, 'the desktop CTA pair is aligned');
            if (width <= 390) assert.ok(buttons[1].top > buttons[0].top, 'phone CTA labels stack as complete units');
            assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0);
          }
        });
      });
    }
  }

  test('the taller desktop enlarges the catalog tiles and keeps hover and both focused formats clear', async () => {
    await visit('fabrica-ecommerce', 'pt', async (page) => {
      await page.goto(BASE_URL + '/projects/fabrica-ecommerce#capturas');
      await page.locator('[data-tiles][data-tiled]').waitFor();
      const normal = await galleryGeometry(page);
      assertTiles(normal, 9);
      assert.ok(normal.desktop.height >= 650 && normal.desktop.height <= 730);
      const mediaArea = normal.windows.reduce((sum, { image }) => sum + image.width * image.height, 0);
      assert.ok(mediaArea > 300_000, 'tiles use the raised screen area');
      const [lead, ...peers] = normal.windows;
      assert.ok(peers.every(({ image }) => image.width * image.height < lead.image.width * lead.image.height), 'the lead is the largest tile');
      const anchor = normal.windows.reduce((rightmost, tile) => tile.right > rightmost.right ? tile : rightmost);
      const target = page.locator('[data-shot="' + anchor.id + '"]');
      await target.hover();
      const hovered = await galleryGeometry(page);
      assertEmphasis(normal, hovered, anchor.id);
      await page.mouse.move(1, 1);
      for (const id of ['home-desktop', 'home-mobile']) {
        await page.locator('[data-shot="' + id + '"]').click();
        const maximized = await galleryGeometry(page);
        assertOverlay(maximized, 'max');
        assertFixed(normal, maximized);
        const inspection = page.locator('[data-mode="max"]');
        const chrome = await inspection.locator('.capture').evaluate((frame) => {
          const bar = frame.querySelector('.titlebar');
          const file = bar.querySelector('[data-file]');
          return { full: file.title, width: bar.getBoundingClientRect().width, frame: frame.getBoundingClientRect().width };
        });
        assert.equal(chrome.full, id + '.webp');
        assert.ok(Math.abs(chrome.frame - chrome.width - 4) < 1);
        await inspection.locator('[data-restore]').click();
        assertFixed(normal, await galleryGeometry(page));
      }
    });
  });

  test('the accented display title paints separable diacritics at desktop and phone sizes', async () => {
    await visit('fabrica-ecommerce', 'pt', async (page) => {
      for (const [width, height] of [[1440, 900], [320, 568]]) {
        await page.setViewportSize({ width, height });
        const title = page.locator('.hero h1');
        const lines = title.locator('.line:not(.line--highlighted)');
        for (const [i, word] of ['Fábrica', 'Véus'].entries()) {
          const line = lines.nth(i);
          const glyph = await line.evaluate((element, word) => {
            const node = [...element.childNodes].find((child) => child.nodeType === Node.TEXT_NODE && child.textContent.includes(word));
            const start = node.textContent.indexOf(word) + 1;
            const range = document.createRange();
            range.setStart(node, start);
            range.setEnd(node, start + 1);
            const glyph = range.getBoundingClientRect();
            const line = element.getBoundingClientRect();
            return { x: glyph.left - line.left, width: glyph.width, lineHeight: line.height };
          }, word);
          const buffer = await line.screenshot({ animations: 'disabled' });
          const { data, info } = await sharp(buffer).removeAlpha().raw().toBuffer({ resolveWithObject: true });
          const lateral = Array.from({ length: Math.floor(glyph.width) }, (_, x) => Math.floor(glyph.x) + x);
          const inkRows = Array.from({ length: info.height }, (_, y) => lateral.some((x) => {
            const index = (y * info.width + x) * info.channels;
            return data[index] > 190 && data[index + 1] > 190 && data[index + 2] > 190;
          }));
          const accentStart = inkRows.indexOf(true);
          const accentEnd = inkRows.indexOf(false, accentStart + 1);
          assert.ok(accentStart >= 0 && accentStart < glyph.lineHeight * 0.2, 'acute accent paints at the top of its own line');
          assert.ok(accentEnd > accentStart && inkRows.slice(accentEnd + 1).some(Boolean), 'visible clearance separates the acute from the capital');
        }
      }
    });
  });
});
