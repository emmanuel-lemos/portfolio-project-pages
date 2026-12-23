import { assertTiles, galleryGeometry } from './gallery-geometry.mjs';
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { BASE_URL, LANGS, PUBLISHED_SLUGS, ROUTES, SECTION_IDS, casePathOf, launchBrowser, overflowX } from './support.mjs';

const ROUTE = { pt: '/projects/fabrica-ecommerce', en: '/en/projects/fabrica-ecommerce' };
const LANG = { pt: 'pt-BR', en: 'en' };
const CAPTURES = ['home-desktop', 'product-detail', 'erp-manual', 'institutional-store', 'factory-gallery', 'channels-desktop', 'home-mobile', 'menu-mobile', 'channels-mobile'];
const VIEWPORTS = [[320, 568], [375, 812], [390, 844], [768, 1024], [1024, 768], [1366, 768], [1440, 900], [1920, 1080]];
const OWN_404 = /Failed to load resource: the server responded with a status of 404/;

async function open(browser, path, { width = 1440, height = 900, missing = false, random } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  page.on('console', (message) => {
    if (message.type() === 'error' && !(missing && OWN_404.test(message.text()))) errors.push(message.text());
  });
  page.on('response', (response) => {
    if (response.status() >= 400 && !response.request().isNavigationRequest()) errors.push(response.url());
  });
  if (random !== undefined) await page.addInitScript((value) => { Math.random = () => value; }, random);
  const response = await page.goto(BASE_URL + path, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  return { page, response, errors, close: () => context.close() };
}

describe('Fábrica Ecommerce', () => {
  let browser;
  before(async () => { browser = await launchBrowser(); });
  after(async () => browser?.close());

  for (const locale of LANGS) {
    const other = locale === 'pt' ? 'en' : 'pt';

    test(`${locale}: localized case, navigation, SEO, and project media`, async () => {
      const { page, response, errors, close } = await open(browser, ROUTE[locale]);
      try {
        assert.equal(response.status(), 200);
        assert.equal(await page.locator('html').getAttribute('lang'), LANG[locale]);
        assert.equal(await page.getByRole('heading', { level: 1, name: 'Fábrica de Véus E-commerce' }).count(), 1);
        assert.match(await page.title(), /Fábrica de Véus — E-commerce/);
        const description = await page.locator('meta[name="description"]').getAttribute('content');
        assert.match(description, locale === 'pt' ? /padronização do catálogo/ : /product catalog standards/);
        const canonical = 'https://projects.emmanuellemos.dev' + ROUTE[locale];
        assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), canonical);
        assert.equal(await page.locator('meta[property="og:url"]').getAttribute('content'), canonical);
        assert.equal(await page.locator('meta[property="og:description"]').getAttribute('content'), description);
        assert.equal(await page.locator(`link[rel="alternate"][hreflang="${LANG[other]}"]`).getAttribute('href'), 'https://projects.emmanuellemos.dev' + ROUTE[other]);
        assert.deepEqual(await page.locator('main > section').evaluateAll((sections) => sections.map((section) => section.id)), SECTION_IDS);
        assert.equal(await page.locator('main > section[aria-labelledby]').count(), SECTION_IDS.length);
        assert.equal(await page.locator('#arquitetura [role="tab"]').count(), 5);
        assert.equal(await page.locator('#arquitetura figure').count(), 0);
        assert.deepEqual(await page.locator('[data-hero-terminal] li').allTextContents(),
          locale === 'pt'
            ? ['# entregas do projeto', 'vitrine personalizada', 'códigos padronizados', 'navegação móvel', 'manual de cadastro']
            : ['# project deliverables', 'custom storefront', 'standard product codes', 'mobile navigation', 'catalog manual']);
        assert.deepEqual(await page.locator('[data-technology-marquee] ul:not([aria-hidden]) .tech-name').allTextContents(),
          [locale === 'pt' ? 'ERP Bling' : 'Bling ERP', 'Tray', 'HTML5', 'CSS3', 'JavaScript', 'Figma']);
        assert.equal(await page.locator('footer').count(), 1);
        const images = await page.locator('main img[src]').evaluateAll(async (images) => {
          for (const image of images) image.loading = 'eager';
          return Promise.all(images.map(async (image) => {
            await image.decode();
            return { url: new URL(image.currentSrc).pathname, alt: image.alt, width: image.naturalWidth, height: image.naturalHeight };
          }));
        });
        for (const slug of ['storefront-mockup', ...CAPTURES]) {
          const image = images.find(({ url }) => url.startsWith(`/_astro/${slug}.`));
          assert.ok(image?.alt && image.width && image.height, `loaded, described asset: ${slug}`);
        }
        assert.ok(images.some(({ url, alt }) => url.includes('black-cat-4k.') && alt === ''));
        assert.ok(images.every(({ url }) => !/dashboard-bling|sample-(case|gallery)/.test(url)));
        assert.deepEqual(await page.locator('[data-shot]').evaluateAll((buttons) => buttons.map((button) => button.dataset.shot)), CAPTURES);

        await page.locator('.hero a.cta').click();
        await page.waitForURL(`**${ROUTE[locale]}#resumo`);
        await Promise.all([page.waitForURL(`**${ROUTE[other]}#resumo`), page.locator('[data-lang-link]:visible').click()]);
        assert.equal(await page.locator('html').getAttribute('lang'), LANG[other]);
        assert.deepEqual(errors, []);
      } finally {
        await close();
      }
    });

    test(`${locale}: published cases share the full template and responsive chrome`, async () => {
      const fabrica = await open(browser, ROUTE[locale]);
      const bling = await open(browser, ROUTES[locale]);
      const snapshot = (page) => page.evaluate(() => {
        const markers = [
          '#visao-geral h1', '[data-hero-media] figure img', '[data-hero-terminal]', '[data-technology-marquee]',
          '#resumo aside dl', '[data-problem-poster] picture img', '#solucao h2', '[data-gallery]',
          '[data-window="folder-shots"]', '[data-window="folder-games"]', '[data-spider]', '[data-start]', '[data-window="terminal"]', '[data-window="paint"]',
          '[data-pipeline] [role="tablist"]', '#implementacao h2', '#resultados [data-term]',
          '#resultados [data-refresh]', '#contato .portrait', 'footer',
        ];
        const style = (selector, property) => getComputedStyle(document.querySelector(selector))[property];
        const columns = (selector) => style(selector, 'gridTemplateColumns').split(' ').length;
        return {
          sections: [...document.querySelectorAll('main > section')].map((section) => section.id),
          nav: [...document.querySelectorAll('[data-dropdown-link]')].map((link) => [link.getAttribute('href'), link.textContent.trim()]),
          counts: markers.map((marker) => document.querySelectorAll(marker).length),
          columns: ['.hero .layout', '#resumo .layout', '#problema .points', '#solucao .layout', '#arquitetura .top', '#resultados .layout'].map(columns),
          bandHeight: style('[data-technology-marquee]', 'height'),
          mediaBorder: style('[data-hero-media] figure', 'borderTopWidth'),
          portraitWidth: style('#contato .portrait', 'width'),
          paper: style('[data-problem-poster] .paper', 'maskImage'),
          fibre: style('[data-problem-poster] .fibre', 'maskImage'),
          cat: document.querySelector('[data-problem-poster] img').getAttribute('src'),
          headingFont: style('#problema h2', 'fontFamily'),
          overflow: document.documentElement.scrollWidth - innerWidth,
        };
      });
      try {
        for (const [width, height] of VIEWPORTS) {
          await fabrica.page.setViewportSize({ width, height });
          await bling.page.setViewportSize({ width, height });
          const actual = await snapshot(fabrica.page);
          assert.deepEqual(actual.sections, SECTION_IDS);
          assert.ok(actual.counts.every((count) => count === 1), `${width}×${height}: mandatory chrome ${actual.counts}`);
          assert.match(actual.paper, /sheet-tear-top/);
          assert.match(actual.fibre, /sheet-tear-bottom-fibre/);
          assert.equal(actual.overflow, 0);
          assert.deepEqual(actual, await snapshot(bling.page), `${width}×${height}: shared geometry, chrome and navigation`);
        }
        assert.deepEqual([...fabrica.errors, ...bling.errors], []);
      } finally {
        await Promise.all([fabrica.close(), bling.close()]);
      }
    });

    test(`${locale}: section links, Architecture, Results and Spider through the shared controls`, async () => {
      const { page, errors, close } = await open(browser, ROUTE[locale]);
      try {
        for (const id of SECTION_IDS.slice(1, -1)) {
          await page.locator('[data-dropdown-trigger]').click();
          await page.locator(`[data-dropdown-link][href="#${id}"]`).click();
          await page.waitForURL(`**#${id}`);
          await page.waitForFunction((section) => document.getElementById(section).getBoundingClientRect().top < innerHeight / 2, id);
        }
        await page.locator('.actions .contact').click();
        await page.waitForURL('**#contato');
        await page.waitForFunction(() => document.getElementById('contato').getBoundingClientRect().top < innerHeight / 2);

        const trays = page.locator('[data-pipeline] [role="tab"]');
        await trays.nth(1).focus();
        await page.keyboard.press('Home');
        assert.equal(await trays.first().getAttribute('aria-selected'), 'true');
        await page.keyboard.press('End');
        assert.equal(await trays.last().getAttribute('aria-selected'), 'true');
        assert.equal(await page.getByRole('tabpanel').getByRole('heading', {name: 'Fábrica de Véus'}).count(), 1);
        await trays.nth(3).click();
        assert.equal(await page.getByRole('tabpanel').getByRole('heading', {name: 'JavaScript'}).count(), 1);

        const results = page.locator('#resultados [data-term]');
        await results.locator('[data-refresh]').click();
        assert.equal(await results.locator('[data-count]').textContent(), '4/4 ok');
        assert.deepEqual(await results.locator('.value .ink').allTextContents(), ['4', '2', '1']);

        const start = page.locator('[data-start]');
        const openSpider = async () => {
          await start.click();
          await page.locator('[data-sub-toggle][aria-controls$="folder-games"]').click();
          await page.locator('#capturas-start-folder-games [data-launch="spider"]').click();
        };
        const spider = page.locator('[data-window="spider"]');
        const count = spider.locator('[data-stock-count]');
        await openSpider();
        await spider.locator('[data-stock]').click();
        assert.equal(await count.textContent(), '4');
        await spider.locator('[data-act="min"]').click();
        await page.locator('[data-task="spider"]').click();
        assert.equal(await count.textContent(), '4');
        await spider.locator('[data-act="close"]').click();
        await openSpider();
        assert.equal(await count.textContent(), '4');
        const window = page.locator('[data-window="home-desktop"]');
        await page.locator('[data-task="home-desktop"]').click();
        await window.locator('[data-act="close"]').click();
        assert.equal(await window.getAttribute('data-state'), 'closed');
        await start.click();
        await page.locator('[data-sub-toggle][aria-controls$="folder-shots"]').click();
        await page.locator('#capturas-start-folder-shots [data-launch="home-desktop"]').click();
        assert.equal(await window.getAttribute('data-state'), 'open');
        assert.ok(await window.evaluate((el) => el.hasAttribute('data-active')));
        assert.deepEqual(errors, []);
      } finally {
        await close();
      }
    });

    test(`${locale}: eight viewports and a keyboard-accessible mixed-aspect inspection`, async () => {
      const { page, errors, close } = await open(browser, ROUTE[locale], { width: 320, height: 568 });
      try {
        for (const [width, height] of VIEWPORTS) {
          await page.setViewportSize({ width, height });
          assert.equal(await overflowX(page), 0, `${width}×${height}: no document overflow`);
          const geometry = await page.evaluate(() => ({
            headlines: [...document.querySelectorAll('main h1 .ink, main h2 .line')].map((element) => {
              const range = document.createRange();
              range.selectNodeContents(element);
              return [...range.getClientRects()].every(({ left, right }) => left >= -1 && right <= innerWidth + 1);
            }),
            sections: [...document.querySelectorAll('main > section')].map((section) => {
              const { top, bottom } = section.getBoundingClientRect();
              return { top, bottom };
            }),
            ratio: document.querySelector('.hero img').getBoundingClientRect().width / document.querySelector('.hero img').getBoundingClientRect().height,
          }));
          assert.ok(geometry.headlines.every(Boolean), `${width}×${height}: headline text fits`);
          assert.ok(geometry.sections.every(({ top }, i) => i === 0 || top >= geometry.sections[i - 1].bottom - 1), `${width}×${height}: section boxes follow in order`);
          assertTiles(await galleryGeometry(page), CAPTURES.length);
          assert.ok(Math.abs(geometry.ratio - 16 / 9) < 0.015, `${width}×${height}: no hero distortion`);
        }

        await page.setViewportSize({ width: 390, height: 844 });
        const trigger = page.locator('[data-shot="channels-mobile"]');
        await trigger.focus();
        await page.keyboard.press('Enter');
        const viewer = page.locator('[data-inspection][data-mode="max"]');
        await viewer.waitFor();
        const dimensions = () => viewer.locator('img').evaluate(async (image) => {
          await image.decode();
          const bounds = image.getBoundingClientRect();
          return { width: image.naturalWidth, height: image.naturalHeight, ratio: bounds.width / bounds.height };
        });
        const portrait = await dimensions();
        assert.ok(portrait.height > portrait.width && portrait.ratio < 1);
        for (let i = 0; i < CAPTURES.length - 1; i++) await page.keyboard.press('ArrowLeft');
        const landscape = await dimensions();
        assert.ok(landscape.width > landscape.height && landscape.ratio > 1);
        await page.keyboard.press('Escape');
        await viewer.waitFor({ state: 'hidden' });
        assert.ok(await trigger.evaluate((element) => element === document.activeElement));
        assert.deepEqual(errors, []);
      } finally {
        await close();
      }
    });

    const pool = PUBLISHED_SLUGS.map((slug) => casePathOf(locale, slug));
    for (const [random, target] of [[0, pool[0]], [0.999, pool.at(-1)]]) {
      test(`${locale}: 404 V5 routes to ${target} from the published pool`, async () => {
        const path = (locale === 'en' ? '/en' : '') + '/projects/not-published';
        const { page, response, errors, close } = await open(browser, path, { missing: true, random });
        try {
          assert.equal(response.status(), 404);
          const offered = await page.getByRole('button').evaluate((button, locale) => JSON.parse(button.dataset.destinations)[locale], locale);
          assert.deepEqual(offered, pool, 'the pool is every published case, in registry order');
          const arrived = page.waitForResponse((response) => response.url() === BASE_URL + target && response.request().isNavigationRequest());
          await page.keyboard.press('Space');
          assert.equal((await arrived).status(), 200);
          await page.waitForURL(`**${target}`);
          assert.equal(await page.locator('html').getAttribute('lang'), LANG[locale]);
          assert.deepEqual(errors, []);
        } finally {
          await close();
        }
      });
    }
  }
});
