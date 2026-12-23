/**
 * Editorial guards for the published cases, checked on the rendered pages. Each case's figures must
 * be the reviewed, source-backed values (a new number needs a source and an entry here); PT and EN
 * must tell the same story with the same structure (counts per section, figure values, step lists,
 * described captures); and claims retired after the source review must not come back: the CRM's
 * unsourced outcome numbers, FastAPI or real-time claims, a linear PENDENTE → FINALIZADO → CANCELADO
 * lifecycle, the portfolio's "first portfolio" / 2024 / Vercel attributions, and unmeasured
 * percentages. The template itself stays free of slug-specific branches.
 */
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { BASE_URL, LANGS, PUBLISHED_SLUGS, casePathOf, launchBrowser, watchErrors } from './support.mjs';

/** The reviewed figures of every case, in order (see the evidence note at the top of each record). */
const FIGURES = {
  'dashboard-bling': ['1', '3', '3'],
  'fabrica-ecommerce': ['4', '1'],
  'api-pedidos': ['14', '3', '3'],
  'crm-bling': ['20', '2'],
  'emmanuel-portfolio': ['5', '2', '2'],
};

/** Claims the source review retired, per case ('*' applies to every case). Matched on the page text. */
const RETIRED = {
  '*': [/\b100\s?%/, /∞/],
  'dashboard-bling': [/fastapi/i, /tempo real|real[- ]time/i],
  'crm-bling': [/120\+/, /10k\+/i, /650\+/, /fastapi/i, /inteligente|\bsmart\b/i],
  'api-pedidos': [/primeira aplicação|first complete/i, /\b403\b/, /finaliz\w*\s*(→|->)\s*cancel/i],
  'emmanuel-portfolio': [/vercel/i, /\b2024\b/, /primeiro portfólio|first (professional )?portfolio/i],
};

/** Facts a case must state, in both languages, in the section given. */
const REQUIRED = {
  'crm-bling': { '#resumo': /Dashboard Bling/ },
  'api-pedidos': { '#resultados': /roadmap/i },
  'emmanuel-portfolio': { '#resumo': /2026/ },
};

describe('Case facts and PT/EN parity', () => {
  let browser;
  before(async () => { browser = await launchBrowser(); });
  after(async () => { await browser?.close(); });

  /** The page's text and the structure that must match across languages. */
  const read = async (lang, slug) => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    const watch = watchErrors(page);
    try {
      const response = await page.goto(BASE_URL + casePathOf(lang, slug), { waitUntil: 'networkidle' });
      assert.equal(response.status(), 200);
      const data = await page.evaluate((required) => {
        const all = (selector) => [...document.querySelectorAll(selector)];
        const text = (selector) => all(selector).map((el) => el.textContent.replace(/\s+/g, ' ').trim());
        return {
          text: document.querySelector('main').textContent.replace(/\s+/g, ' '),
          title: document.title,
          description: document.querySelector('meta[name="description"]').content,
          heroAlt: document.querySelector('#visao-geral [data-hero-media] img')?.alt ?? '',
          required: Object.fromEntries(Object.keys(required).map((s) => [s, document.querySelector(s)?.textContent ?? ''])),
          structure: {
            problem: all('#problema .point').length,
            solution: all('#solucao [data-stage]').length,
            stages: all('#arquitetura [role="tab"]').map((tab) => tab.id),
            implementation: all('#implementacao .step').map((step) => step.querySelectorAll('.sequence li').length),
            checks: all('#resultados .check').length,
            figures: text('#resultados .figure .ink'),
            captures: all('#capturas [data-shot]').map((shot) => shot.getAttribute('data-shot')),
          },
          sequences: all('#implementacao .step .sequence').map((list) => [...list.querySelectorAll('li')].map((li) => li.textContent.trim())),
          alts: all('#capturas [data-shot] img').map((img) => img.alt.trim()),
        };
      }, REQUIRED[slug] ?? {});
      assert.deepEqual(watch.errors, []);
      return data;
    } finally {
      await context.close();
    }
  };

  for (const slug of PUBLISHED_SLUGS) {
    test(`${slug}: reviewed figures, retired claims, required facts and PT/EN parity`, async () => {
      const seen = {};
      for (const lang of LANGS) {
        const page = (seen[lang] = await read(lang, slug));
        const where = `${slug} (${lang})`;
        assert.deepEqual(page.structure.figures, FIGURES[slug], `${where}: figures must be the reviewed values`);
        for (const pattern of [...RETIRED['*'], ...(RETIRED[slug] ?? [])]) {
          for (const [field, value] of [['page', page.text], ['title', page.title], ['description', page.description], ['hero alt', page.heroAlt]]) {
            assert.doesNotMatch(value, pattern, `${where}: retired claim in the ${field}`);
          }
        }
        for (const [selector, pattern] of Object.entries(REQUIRED[slug] ?? {})) {
          assert.match(page.required[selector], pattern, `${where}: ${selector} must state ${pattern}`);
        }
        // Every capture is described, and no Implementation step list runs a closed state into another.
        assert.ok(page.alts.length && page.alts.every(Boolean), `${where}: every capture has alt text`);
        assert.ok(page.heroAlt.trim(), `${where}: the hero image has alt text`);
        for (const steps of page.sequences) {
          const closed = steps.findIndex((step) => /^(finalizad|finalized|cancelad|cancelled)/i.test(step));
          assert.ok(closed === -1 || closed === steps.length - 1, `${where}: a sequence continues past a final order state: ${steps.join(' → ')}`);
        }
      }
      assert.deepEqual(seen.en.structure, seen.pt.structure, `${slug}: PT and EN differ in structure`);
    });
  }

  test('emmanuel-portfolio: the hero image names the Project Pages screen it shows', async () => {
    for (const lang of LANGS) {
      const { heroAlt } = await read(lang, 'emmanuel-portfolio');
      assert.match(heroAlt, /Project Pages/, lang);
    }
  });

  test('the template has no slug-specific branches', () => {
    const root = new URL('../../src/', import.meta.url);
    const files = ['components', 'layouts', 'pages'].flatMap((dir) =>
      readdirSync(new URL(dir + '/', root), { recursive: true })
        .filter((file) => /\.(astro|ts|mjs|css)$/.test(file))
        .map((file) => new URL(`${dir}/${file.replaceAll('\\', '/')}`, root)));
    assert.ok(files.length > 10);
    for (const file of files) {
      const source = readFileSync(file, 'utf8');
      for (const slug of PUBLISHED_SLUGS) {
        assert.doesNotMatch(source, new RegExp(`['"\`]${slug}['"\`]`), `${file.pathname} names the ${slug} case`);
      }
    }
  });
});
