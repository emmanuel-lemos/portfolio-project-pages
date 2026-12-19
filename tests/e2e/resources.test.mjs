/**
 * The Architecture section's external link comes from the case's `resource`: its type picks the
 * label and the glyph. GitHub (Dashboard Bling), Behance (sample-case), documentation
 * (sample-gallery-6), and none at all (sample-gallery-2, whose Architecture still works).
 *
 * Needs the fixtures build (`pnpm build:fixtures` + `pnpm preview:fixtures`) or `pnpm dev`.
 */
import { describe, test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { launchBrowser, BASE_URL, LANGS } from './support.mjs';

const SCENARIOS = [
  {
    slug: 'dashboard-bling',
    type: 'github',
    href: 'https://github.com/emmanuel-lemos/api_bling_bot_social_media',
    label: { pt: 'Ver código no GitHub', en: 'View code on GitHub' },
    // A glyph drawn elsewhere on the page with the same icon: the Start button's code mark.
    sameIconAs: '[data-start] svg',
  },
  {
    slug: 'sample-case',
    type: 'behance',
    href: 'https://example.com/sample-case-behance',
    label: { pt: 'Ver projeto no Behance', en: 'View project on Behance' },
    sameIconAs: '[data-task="sample-overview"] svg', // the picture glyph
    notIconAs: '[data-start] svg', // never the code mark
  },
  {
    slug: 'sample-gallery-6',
    type: 'documentation',
    href: 'https://example.com/sample-docs',
    label: { pt: 'Ler documentação', en: 'Read documentation' },
    notIconAs: '[data-start] svg',
  },
  { slug: 'sample-gallery-2', type: null },
];

describe('Architecture: the project resource link', () => {
  let browser;
  before(async () => (browser = await launchBrowser()));
  after(async () => browser?.close());

  for (const { slug, type, href, label, sameIconAs, notIconAs } of SCENARIOS) {
    for (const lang of LANGS) {
      test(`${slug} ${lang}: ${type ?? 'no link'}`, async () => {
        const context = await browser.newContext({ reducedMotion: 'reduce' });
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', (error) => errors.push(String(error)));
        page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
        try {
          const response = await page.goto(`${BASE_URL}${lang === 'en' ? '/en' : ''}/projects/${slug}`, { waitUntil: 'networkidle' });
          assert.equal(response.status(), 200);
          const r = await page.evaluate(() => {
            const story = document.querySelector('#arquitetura .story');
            const link = story.querySelector('a');
            return {
              links: story.querySelectorAll('a').length,
              type: link?.dataset.resource,
              href: link?.getAttribute('href'),
              text: link?.textContent.trim(),
              target: link?.target,
              rel: link?.rel,
              icon: link?.querySelector('svg path')?.getAttribute('d'),
              lastIsLead: story.lastElementChild?.classList.contains('lead'),
              tabs: document.querySelectorAll('#arquitetura [role="tab"]').length,
            };
          });
          assert.ok(r.tabs >= 2, 'the Architecture section and its selector are there');
          if (!type) {
            assert.equal(r.links, 0, 'no link and no empty placeholder');
            assert.ok(r.lastIsLead, 'the story ends with its lead paragraph');
            return;
          }
          assert.equal(r.links, 1);
          assert.equal(r.type, type);
          assert.equal(r.href, href);
          assert.equal(r.text, label[lang]);
          assert.equal(r.target, '_blank');
          assert.match(r.rel, /noopener/);
          if (sameIconAs) assert.equal(r.icon, await page.$eval(`${sameIconAs} path`, (p) => p.getAttribute('d')), `${type} glyph`);
          if (notIconAs) assert.notEqual(r.icon, await page.$eval(`${notIconAs} path`, (p) => p.getAttribute('d')), 'not the code (GitHub) glyph');
          assert.deepEqual(errors, []);
        } finally {
          await context.close();
        }
      });
    }
  }
});
