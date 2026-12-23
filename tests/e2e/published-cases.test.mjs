/**
 * Every published case, PT and EN, through the one template: metadata (canonical, alternates, Open
 * Graph with a real social image), the canonical section sequence, language switch, CTAs and
 * external links, the same Architecture stages and default in both languages, capture images that
 * load and tile without overlap, and a responsive sweep (no horizontal overflow, no clipped
 * headings) at the eight target viewports. Console errors fail every page.
 */
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { assertTiles, galleryGeometry, VIEWPORTS } from './gallery-geometry.mjs';
import { BASE_URL, LANGS, PUBLISHED_SLUGS, SECTION_IDS, casePathOf, launchBrowser, watchErrors } from './support.mjs';

const SITE = 'https://projects.emmanuellemos.dev';
const HTML_LANG = { pt: 'pt-BR', en: 'en' };

describe('Published cases', () => {
  let browser;
  before(async () => { browser = await launchBrowser(); });
  after(async () => { await browser?.close(); });

  const open = async (path, { width = 1440, height = 900 } = {}) => {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    const watch = watchErrors(page);
    const response = await page.goto(BASE_URL + path, { waitUntil: 'networkidle' });
    return { page, response, watch, close: () => context.close() };
  };

  /** The Architecture stage ids and the default (selected) one, from the selector markup. */
  const stages = (page) => page.locator('#arquitetura [role="tab"]').evaluateAll((tabs) => ({
    ids: tabs.map((tab) => tab.id),
    selected: tabs.find((tab) => tab.getAttribute('aria-selected') === 'true')?.id,
  }));

  for (const slug of PUBLISHED_SLUGS) {
    test(`${slug}: PT and EN pages, metadata, sections, links and Architecture structure`, async () => {
      const seen = {};
      for (const lang of LANGS) {
        const other = lang === 'pt' ? 'en' : 'pt';
        const path = casePathOf(lang, slug);
        const { page, response, watch, close } = await open(path);
        try {
          assert.equal(response.status(), 200, path);
          const meta = await page.evaluate(() => {
            const attr = (selector, name = 'content') => document.querySelector(selector)?.getAttribute(name) ?? null;
            return {
              lang: document.documentElement.lang,
              title: document.title,
              description: attr('meta[name="description"]'),
              canonical: attr('link[rel="canonical"]', 'href'),
              alternates: Object.fromEntries([...document.querySelectorAll('link[rel="alternate"]')].map((l) => [l.hreflang, l.href])),
              og: Object.fromEntries([...document.querySelectorAll('meta[property^="og:"], meta[name^="twitter:"]')].map((m) => [m.getAttribute('property') ?? m.getAttribute('name'), m.content])),
              heroAlt: document.querySelector('#visao-geral [data-hero-media] img')?.alt ?? null,
              sections: [...document.querySelectorAll('main section[id]')].map((s) => s.id).filter((id) => id !== 'conteudo'),
              langHref: new URL(document.querySelector('[data-lang-link]').href).pathname,
              cta: document.querySelector('#visao-geral .cta')?.getAttribute('href'),
              external: [...document.querySelectorAll('#resumo a[href^="http"], #arquitetura a[href^="http"]')].map((a) => ({ href: a.href, target: a.target, rel: a.rel })),
              contact: [...document.querySelectorAll('#contato a[href^="http"]')].map((a) => a.href),
            };
          });
          assert.equal(meta.lang, HTML_LANG[lang]);
          assert.ok(meta.title.trim() && meta.description?.trim(), 'title and description');
          assert.equal(meta.canonical, SITE + path);
          assert.equal(meta.alternates[HTML_LANG[other]], SITE + casePathOf(other, slug));
          assert.equal(meta.alternates['x-default'], SITE + casePathOf('pt', slug));
          assert.equal(meta.og['og:url'], SITE + path);
          assert.equal(meta.og['og:title'], meta.title);
          assert.equal(meta.og['og:locale'], HTML_LANG[lang].replace('-', '_'));
          assert.equal(meta.og['og:locale:alternate'], HTML_LANG[other].replace('-', '_'));
          assert.equal(meta.og['twitter:card'], 'summary_large_image');
          // The social image: an absolute URL on the site, a real 1200px JPEG, described by the hero alt.
          const image = new URL(meta.og['og:image']);
          assert.equal(image.origin, SITE);
          assert.equal(meta.og['og:image:width'], '1200');
          assert.equal(meta.og['og:image:alt'], meta.heroAlt);
          const served = await page.request.get(BASE_URL + image.pathname);
          assert.equal(served.status(), 200, 'og:image is built');
          assert.equal(served.headers()['content-type'], 'image/jpeg');
          // One template: the canonical sequence, the language switch, CTA and links.
          assert.deepEqual(meta.sections, SECTION_IDS);
          assert.equal(meta.langHref, casePathOf(other, slug));
          assert.equal(meta.cta, '#resumo');
          assert.ok(meta.external.length >= 2, 'summary and architecture links');
          for (const link of meta.external) {
            assert.equal(link.target, '_blank', link.href);
            assert.match(link.rel, /noopener/, link.href);
          }
          assert.deepEqual(meta.contact, ['https://emmanuellemos.dev/#contact', 'https://emmanuellemos.dev/']);
          seen[lang] = await stages(page);
          assert.ok(seen[lang].ids.length >= 2 && seen[lang].selected, 'a pipeline with a selected default stage');
          // Every capture image loads.
          const broken = await page.locator('#capturas [data-shot] img').evaluateAll(async (images) => {
            await Promise.all(images.map((img) => { img.loading = 'eager'; return img.decode().catch(() => {}); }));
            return images.filter((img) => !img.naturalWidth).map((img) => img.currentSrc);
          });
          assert.deepEqual(broken, []);
          assert.deepEqual(watch.errors, []);
        } finally {
          await close();
        }
      }
      // Stage ids and the default selection are structure: identical in both languages.
      assert.deepEqual(seen.en, seen.pt);
    });
  }

  for (const [width, height] of VIEWPORTS) {
    test(`all published cases at ${width}x${height}: no overflow, whole headings, tiled captures`, async () => {
      for (const slug of PUBLISHED_SLUGS) {
        for (const lang of LANGS) {
          const path = casePathOf(lang, slug);
          const { page, watch, close } = await open(path, { width, height });
          try {
            const layout = await page.evaluate(() => ({
              overflow: document.documentElement.scrollWidth - innerWidth,
              clipped: [...document.querySelectorAll('main h1, main h2, main h3')]
                .filter((h) => h.getClientRects().length && h.scrollWidth > h.clientWidth + 1)
                .map((h) => h.textContent.trim().slice(0, 40)),
            }));
            assert.ok(layout.overflow <= 1, `${path}: horizontal overflow ${layout.overflow}px`);
            assert.deepEqual(layout.clipped, [], `${path}: clipped headings`);
            await page.locator('#capturas').scrollIntoViewIfNeeded();
            assertTiles(await galleryGeometry(page));
            assert.deepEqual(watch.errors, [], path);
          } finally {
            await close();
          }
        }
      }
    });
  }
});
