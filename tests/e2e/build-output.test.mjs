/**
 * The production build (`pnpm build` → dist/): the published cases only, no fixture pages or
 * fixture images, and no test code. Reads files; needs no browser or server.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { PUBLISHED_SLUGS, casePathOf } from './support.mjs';

const dist = fileURLToPath(new URL('../../dist/', import.meta.url));
const casePages = ['', 'en/'].flatMap((prefix) =>
  PUBLISHED_SLUGS.map((slug) => `${prefix}projects/${slug}/index.html`),
);
const files = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => join(e.parentPath, e.name));

test('the production build has the published cases and nothing for testing', () => {
  assert.ok(existsSync(dist), 'dist/ not found: run `pnpm build` first');
  for (const page of casePages) {
    assert.ok(existsSync(join(dist, page)), `${page} is built`);
  }
  const all = files(dist);
  assert.deepEqual(all.filter((f) => /sample-|[\\/](cover|screen-\d-[a-z]+|mixed-[a-z]+)\./.test(f)), [], 'no fixture page or image');
  const leaks = all
    .filter((f) => /\.(html|js|css)$/.test(f))
    .filter((f) => /sample-(case|gallery|overview)|__designedRandoms|__openedAt|tests\/e2e/.test(readFileSync(f, 'utf8')));
  assert.deepEqual(leaks, [], 'no fixture or test code in the output');
});

test('every icon the pages declare is in the production build, plus the root favicon.ico', () => {
  for (const page of casePages) {
    const html = readFileSync(join(dist, page), 'utf8');
    const hrefs = [...html.matchAll(/<link\b[^>]*\brel="(?:icon|apple-touch-icon)"[^>]*>/g)].map(([tag]) => tag.match(/\bhref="([^"]+)"/)[1]);
    assert.ok(hrefs.length > 0, `${page} declares its icons`);
    for (const href of hrefs) assert.ok(existsSync(join(dist, href)), `${page}: ${href} is built`);
  }
  assert.ok(existsSync(join(dist, 'favicon.ico')), 'favicon.ico is built');
});

test('the 404 page is built, with its own icons, and the case pages carry no robots meta', () => {
  assert.ok(existsSync(join(dist, '404.html')), '404.html is built (the host serves it for unknown paths)');
  const notFound = readFileSync(join(dist, '404.html'), 'utf8');
  assert.match(notFound, /<meta name="robots" content="noindex"/, 'the 404 itself is noindex');
  assert.match(notFound, /rel="icon"[^>]*href="\/favicon-32\.png"/, 'the 404 has the brand icon');
  for (const page of casePages) {
    assert.doesNotMatch(readFileSync(join(dist, page), 'utf8'), /<meta[^>]+name="robots"/, `${page} is indexable`);
  }
});

test('both 404 builds offer precisely the localized case routes in the production build', () => {
  const routes = (prefix) => readdirSync(join(dist, prefix, 'projects'), { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(entry.parentPath, entry.name, 'index.html')))
    .map(({ name }) => `/${prefix ? prefix + '/' : ''}projects/${name}`)
    .sort();
  const published = { pt: routes(''), en: routes('en') };
  // Exactly the registry: every published case in both languages, nothing else.
  assert.deepEqual(published.pt, PUBLISHED_SLUGS.map((slug) => casePathOf('pt', slug)).sort());
  assert.deepEqual(published.en, PUBLISHED_SLUGS.map((slug) => casePathOf('en', slug)).sort());
  const fixtures = fileURLToPath(new URL('../../dist-fixtures/', import.meta.url));
  assert.ok(existsSync(join(fixtures, 'projects/sample-case/index.html')), 'a fixture is built for comparison');
  for (const output of [dist, fixtures]) {
    const html = readFileSync(join(output, '404.html'), 'utf8');
    const [, attribute] = html.match(/data-destinations="([^"]+)"/) ?? [];
    assert.ok(attribute, `the 404 includes a destination pool in ${output}`);
    const pool = JSON.parse(attribute.replaceAll('&quot;', '"'));
    assert.deepEqual({ pt: pool.pt.sort(), en: pool.en.sort() }, published);
  }
});

test('vercel.json: static Astro output, no SPA fallback, a temporary redirect for / to a built page', () => {
  const config = JSON.parse(readFileSync(new URL('../../vercel.json', import.meta.url), 'utf8'));
  assert.equal(config.framework, 'astro');
  assert.equal(config.outputDirectory, 'dist');
  assert.equal(config.trailingSlash, false, 'one URL per page: /path/ redirects to /path');
  assert.equal(config.rewrites, undefined, 'no rewrites: unknown paths must reach the 404, not /index.html');
  const root = (config.redirects ?? []).filter((r) => r.source === '/');
  assert.equal(root.length, 1, 'one rule for /');
  assert.equal(root[0].permanent, false, 'temporary (307) until there is a project index');
  assert.ok(existsSync(join(dist, root[0].destination, 'index.html')), `${root[0].destination} is a built page (no redirect to a 404)`);
  // Both declarations are needed (Vercel answers with a real 307; astro.config's page serves dev,
  // preview and any other host), so they must agree: the built / page refreshes to the same target.
  const page = readFileSync(join(dist, 'index.html'), 'utf8');
  const refresh = /<meta http-equiv="refresh" content="0;url=([^"]+)"/.exec(page)?.[1];
  assert.equal(refresh, root[0].destination, 'astro.config.mjs and vercel.json redirect / to the same page');
});
