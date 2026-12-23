/**
 * Shared setup for the browser tests: where the site is, how Playwright and Chromium are found, and
 * a page factory that isolates every page in its own browser context and records console errors.
 *
 * Nothing here is part of the site build: the tests drive the real pages from outside, through the
 * DOM, and add no hook to production code.
 *
 * Environment:
 *   BASE_URL           site under test (default http://localhost:4323: `pnpm preview:fixtures`, `pnpm dev`
 *                      or `pnpm preview`; the multi-project tests need the fixture case, absent from `pnpm preview`)
 *   PW_CHROMIUM_PATH   optional: another Chromium/Chrome executable instead of Playwright's own
 *                      (`pnpm test:e2e:install`)
 */
import { chromium } from 'playwright-core';

export const BASE_URL = (process.env.BASE_URL ?? 'http://localhost:4323').replace(/\/+$/, '');
export const LANGS = ['pt', 'en'];
/** Dashboard Bling, the published case most tests exercise. */
export const ROUTES = { pt: '/projects/dashboard-bling', en: '/en/projects/dashboard-bling' };
export const pageUrl = (lang) => BASE_URL + ROUTES[lang];

/** The published cases, in registry order (src/content/cases.ts): the production build and the 404 pool. */
export const PUBLISHED_SLUGS = ['dashboard-bling', 'fabrica-ecommerce', 'api-pedidos', 'crm-bling', 'emmanuel-portfolio'];
export const casePathOf = (lang, slug) => (lang === 'en' ? '/en' : '') + '/projects/' + slug;

/** Dashboard Bling's section ids, in page order. They are the same in both languages. */
export const SECTION_IDS = ['visao-geral', 'resumo', 'problema', 'solucao', 'capturas', 'arquitetura', 'implementacao', 'resultados', 'contato'];

async function assertServer() {
  try {
    const response = await fetch(pageUrl('pt'));
    if (response.ok) return;
    throw new Error(`HTTP ${response.status}`);
  } catch (error) {
    throw new Error(`The site is not reachable at ${pageUrl('pt')} (${error.message}). Start \`pnpm dev\` or \`pnpm preview\`, or set BASE_URL.`);
  }
}

/** Launches headless Chromium once the site answers. Close it in an `after` hook. */
export async function launchBrowser() {
  await assertServer();
  try {
    return await chromium.launch({ executablePath: process.env.PW_CHROMIUM_PATH || undefined });
  } catch (error) {
    if (!/Executable doesn't exist/.test(error.message)) throw error;
    throw new Error(`Chromium for this project's Playwright is not installed: run \`pnpm test:e2e:install\`. See tests/README.md.\n${error.message}`);
  }
}

/**
 * Opens a case-study page in a fresh context (own history, storage and cache).
 * `init` runs in the page before any of its scripts (Playwright `addInitScript`).
 * Returns the page, the console/page errors collected so far, and `close()`.
 */
export async function openPage(browser, { lang = 'pt', width = 1440, height = 900, reducedMotion = 'reduce', hasTouch = false, init } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion, hasTouch });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  if (init) await page.addInitScript(init);
  await page.goto(pageUrl(lang), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  return { page, errors, close: () => context.close() };
}

/** Lets pending zero-delay timers and two frames run (enough for every reduced-motion update). */
export const idle = (page) => page.evaluate(() => new Promise((done) => setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(done)), 0)));

/** Waits until the page stops scrolling: four equal readings 100ms apart and no Lenis glide. */
export async function settleScroll(page, timeout = 8000) {
  let last = -1;
  let same = 0;
  for (const end = Date.now() + timeout; Date.now() < end; ) {
    await page.waitForTimeout(100);
    const { y, gliding } = await page.evaluate(() => ({ y: scrollY, gliding: document.documentElement.classList.contains('lenis-scrolling') }));
    same = y === last && !gliding ? same + 1 : 0;
    if (same >= 4) return y;
    last = y;
  }
  throw new Error(`scrolling did not settle within ${timeout}ms (last scrollY ${last})`);
}

/**
 * Opens a desktop file the visitor's way: its folder's icon on the desktop (which opens the folder
 * window or brings it forward), then the file inside the folder window.
 */
export async function openFromFolder(page, folderId, fileId) {
  await page.click(`.icons [data-launch="${folderId}"]`);
  await page.waitForSelector(`[data-window="${folderId}"][data-state="open"]`, { state: 'attached' });
  await page.click(`[data-window="${folderId}"] .files [data-launch="${fileId}"]`);
}

/**
 * Watches a page for application errors: uncaught exceptions and `console.error` messages. `allow`
 * lists patterns for browser messages a test expects and knows to be harmless (say why next to each
 * one); those are kept apart in `ignored`, everything else lands in `errors`, which a test asserts
 * empty. Nothing is silently dropped.
 */
export function watchErrors(page, { allow = [] } = {}) {
  const errors = [];
  const ignored = [];
  page.on('pageerror', (error) => errors.push(`uncaught: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() !== 'error') return;
    const text = message.text();
    (allow.some((pattern) => pattern.test(text)) ? ignored : errors).push(`console.error: ${text}`);
  });
  return { errors, ignored };
}

/** Horizontal overflow of the document, in CSS px (0 when nothing sticks out). */
export const overflowX = (page) => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
