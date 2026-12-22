/**
 * Vercel's real HTTP behaviour on a deployed Preview: what the local server cannot prove (redirects
 * and trailing slashes from vercel.json, the 404 status for unknown paths, the preview noindex
 * header). Plain HTTP requests, no browser.
 *
 *   PREVIEW_URL=https://<deployment>.vercel.app pnpm test:preview
 *
 * Deployment Protection: with "Vercel Authentication" on, set VERCEL_AUTOMATION_BYPASS_SECRET to the
 * project's "Protection Bypass for Automation" secret (Vercel dashboard → Settings → Deployment
 * Protection); it is sent as the x-vercel-protection-bypass header. Never commit it. Without
 * PREVIEW_URL every test is skipped. Never point this at the production domain for a release check
 * of an unmerged branch.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';

const base = (process.env.PREVIEW_URL ?? '').replace(/\/+$/, '');
const skip = base ? false : 'set PREVIEW_URL to a deployed Preview';
const headers = process.env.VERCEL_AUTOMATION_BYPASS_SECRET ? { 'x-vercel-protection-bypass': process.env.VERCEL_AUTOMATION_BYPASS_SECRET } : {};
const get = (path) => fetch(base + path, { redirect: 'manual', headers });

const CASE = { pt: '/projects/dashboard-bling', en: '/en/projects/dashboard-bling' };
const PUBLISHED = [...Object.values(CASE), '/projects/fabrica-ecommerce', '/en/projects/fabrica-ecommerce'];
const UNKNOWN = ['/caminho-qualquer', '/projects/nao-existe', '/en/projects/does-not-exist', '/projects/a/b/c/d'];
// Linked from the main portfolio and served by the old app; not in the Astro registry yet (docs/MIGRATION.md).
const LEGACY = ['/projects/api-pedidos', '/projects/crm-bling', '/projects/emmanuel-portfolio'];

test('the deployment is reachable (not behind the login wall)', { skip }, async () => {
  const response = await get(CASE.pt);
  assert.ok(!/vercel\.com\/sso-api/.test(response.headers.get('location') ?? ''), 'Deployment Protection answered: set VERCEL_AUTOMATION_BYPASS_SECRET');
  assert.equal(response.status, 200);
});

test('/ is a temporary HTTP redirect to Dashboard Bling', { skip }, async () => {
  const response = await get('/');
  assert.equal(response.status, 307);
  assert.equal(new URL(response.headers.get('location'), base).pathname, CASE.pt);
});

test('the case pages answer 200 with HTML in both languages, indexable markup', { skip }, async () => {
  for (const path of PUBLISHED) {
    const response = await get(path);
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get('content-type') ?? '', /text\/html/);
    assert.doesNotMatch(await response.text(), /<meta[^>]+name="robots"/, `${path}: no robots meta`);
  }
});

test('a trailing slash redirects to the one URL without it', { skip }, async () => {
  const response = await get(`${CASE.pt}/`);
  assert.ok([301, 308].includes(response.status), `status ${response.status}`);
  assert.equal(new URL(response.headers.get('location'), base).pathname, CASE.pt);
});

test('unknown paths answer 404 with the custom page (no SPA fallback, no redirect)', { skip }, async () => {
  for (const path of UNKNOWN) {
    const response = await get(path);
    assert.equal(response.status, 404, path);
    assert.match(await response.text(), /class="emblem/, `${path}: the custom 404`);
  }
});

test('legacy case routes not yet ported answer 404, not a 200 fallback (release blocker until treated)', { skip }, async () => {
  for (const path of LEGACY) {
    assert.equal((await get(path)).status, 404, path);
    assert.equal((await get('/en' + path)).status, 404, '/en' + path);
  }
});

test('the brand icons are served', { skip }, async () => {
  for (const path of ['/favicon.ico', '/favicon-16.png', '/favicon-32.png', '/favicon-48.png', '/apple-touch-icon.png']) {
    assert.equal((await get(path)).status, 200, path);
  }
});

test('a preview deployment is kept out of search engines by the platform header', { skip }, async () => {
  assert.match((await get(CASE.pt)).headers.get('x-robots-tag') ?? '', /noindex/);
});
