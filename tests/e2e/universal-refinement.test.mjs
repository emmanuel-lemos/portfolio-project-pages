import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { BASE_URL, ROUTES, launchBrowser } from './support.mjs';

const MANUAL = 'https://www.behance.net/gallery/253799561/Manual-do-Bling-ERP-Demo';
const STORE = 'https://fabricadeveus.com.br';
const REPO = 'https://github.com/emmanuel-lemos/api_bling_bot_social_media';
const FABRICA_ICONS = ['bling', 'tray', 'html', 'css', 'javascript', 'figma'];
const DASHBOARD_ICONS = ['bling', 'python', 'playwright', 'chromium', 'whatsapp', 'instagram', 'tiktok', 'sheets', 'looker', 'gmail'];
const fabrica = (locale) => ROUTES[locale].replace('dashboard-bling', 'fabrica-ecommerce');

describe('Universal template refinements', () => {
  let browser;
  before(async () => { browser = await launchBrowser(); });
  after(async () => browser?.close());

  async function visit(path, run, options = {}) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce', ...options });
    try {
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (error) => errors.push(String(error)));
      page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
      assert.equal((await page.goto(BASE_URL + path)).status(), 200);
      await page.evaluate(() => document.fonts.ready);
      await run(page, context);
      assert.deepEqual(errors, []);
    } finally {
      await context.close();
    }
  }

  for (const locale of ['pt', 'en']) {
    test(`${locale}: Website precedes Manual Demo and both manual actions open a separate tab`, async () => {
      await visit(fabrica(locale), async (page, context) => {
        const links = page.locator('#resumo aside a');
        assert.deepEqual(await links.allTextContents().then((values) => values.map((text) => text.trim())), locale === 'pt'
          ? ['Site da loja', 'Demonstração do manual'] : ['Website', 'Manual Demo']);
        assert.equal(await links.first().getAttribute('href'), STORE);
        assert.match(await links.first().getAttribute('class'), /btn--primary/);
        const arch = page.locator('#arquitetura').getByRole('link', { name: locale === 'pt' ? 'Ver demonstração do manual' : 'View manual demonstration' });
        await context.route(MANUAL, (route) => route.fulfill({ status: 200, body: 'External destination intercepted by test.' }));
        for (const action of [links.nth(1), arch]) {
          assert.match(await action.getAttribute('class'), /btn--ghost/);
          assert.equal(await action.getAttribute('target'), '_blank');
          assert.equal(await action.getAttribute('rel'), 'noopener noreferrer');
          await action.focus();
          assert.ok(await action.evaluate((el) => el.matches(':focus-visible') && getComputedStyle(el).outlineStyle !== 'none'));
          const requested = context.waitForEvent('request', (request) => request.url() === MANUAL && request.isNavigationRequest());
          const [popup] = await Promise.all([page.waitForEvent('popup'), page.keyboard.press('Enter')]);
          await requested;
          await popup.waitForLoadState();
          assert.equal(popup.url(), MANUAL);
          assert.equal(await popup.evaluate(() => window.opener), null);
          assert.equal(page.url(), BASE_URL + fabrica(locale));
          await popup.close();
        }
      });
    });

    test(`${locale}: Dashboard keeps its original actions and terminal output`, async () => {
      await visit(ROUTES[locale], async (page) => {
        assert.deepEqual(await page.locator('#resumo aside a').evaluateAll((links) => links.map((link) => link.href)), [REPO, REPO + '/blob/main/readme.md']);
        assert.equal(await page.locator('#arquitetura [data-resource]').getAttribute('href'), REPO);
        assert.equal((await page.locator('[data-hero-terminal] .titlebar .title').textContent()).trim(), 'pipeline.log');
        assert.deepEqual(await page.locator('[data-hero-terminal] li').allTextContents(), locale === 'pt'
          ? ['$ python pipeline.py', 'vendas do Bling ....... ok', 'mensagens dos canais .. ok', 'log na planilha ....... ok', 'próxima execução em 5 min']
          : ['$ python pipeline.py', 'Bling sales ........... ok', 'channel inboxes ....... ok', 'sheet run log ......... ok', 'next run in 5 min']);
      });
    });
  }

  for (const [path, ids] of [[fabrica('pt'), FABRICA_ICONS], [ROUTES.en, DASHBOARD_ICONS]]) {
    test(`${path}: each registered pixel logo has neutral, brand hover and keyboard focus palettes`, async () => {
      await visit(path, async (page) => {
        const band = page.locator('[data-technology-marquee]');
        const logos = band.locator('ul:not([aria-hidden]) [data-technology]');
        assert.deepEqual(await logos.evaluateAll((entries) => entries.map((el) => el.dataset.technology)), ids);
        assert.equal(await band.locator('[aria-hidden] [tabindex="0"]').count(), 0);
        const palette = (item) => item.evaluate((el) => {
          const svg = el.querySelector('svg');
          const normalize = (value) => {
            const canvas = document.createElement('canvas').getContext('2d');
            canvas.fillStyle = value;
            return canvas.fillStyle;
          };
          return {
            viewBox: svg.getAttribute('viewBox'),
            crisp: svg.getAttribute('shape-rendering'),
            focus: el.matches(':focus-visible'),
            fills: [...svg.querySelectorAll('path')].map((path) => ({
              active: normalize(getComputedStyle(path).fill),
              mono: normalize(path.style.getPropertyValue('--mono')),
              brand: normalize(path.style.getPropertyValue('--brand')),
            })),
          };
        });
        for (const [i, id] of ids.entries()) {
          const logo = logos.nth(i);
          const neutral = await palette(logo);
          assert.equal(neutral.viewBox, '0 0 16 16');
          assert.equal(neutral.crisp, 'crispEdges');
          assert.ok(neutral.fills.length && neutral.fills.every(({ active, mono }) => active === mono), id + ' neutral');
          assert.ok(neutral.fills.some(({ mono, brand }) => mono !== brand), id + ' verified distinct palette');
          await logo.hover();
          assert.ok((await palette(logo)).fills.every(({ active, brand }) => active === brand), id + ' hover');
          await page.mouse.move(0, 0);
        }
        await band.scrollIntoViewIfNeeded();
        await logos.first().focus();
        for (const [i, id] of ids.entries()) {
          if (i) await page.keyboard.press('Tab');
          const focused = await palette(logos.nth(i));
          assert.ok(focused.focus && focused.fills.every(({ active, brand }) => active === brand), id + ' keyboard focus');
          assert.ok(await logos.nth(i).evaluate((el) => getComputedStyle(el).outlineStyle !== 'none'));
        }
        await page.keyboard.press('Tab');
        assert.equal(await band.evaluate((el) => el.contains(document.activeElement)), false, 'Tab leaves the marquee');
      });
    });
  }
});
