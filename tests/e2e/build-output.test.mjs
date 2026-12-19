/**
 * The production build (`pnpm build` → dist/): the published cases only, no fixture pages or
 * fixture images, and no test code. Reads files; needs no browser or server.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const dist = fileURLToPath(new URL('../../dist/', import.meta.url));
const files = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => join(e.parentPath, e.name));

test('the production build has the published cases and nothing for testing', () => {
  assert.ok(existsSync(dist), 'dist/ not found: run `pnpm build` first');
  for (const page of ['projects/dashboard-bling/index.html', 'en/projects/dashboard-bling/index.html']) {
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
  for (const page of ['projects/dashboard-bling/index.html', 'en/projects/dashboard-bling/index.html']) {
    const html = readFileSync(join(dist, page), 'utf8');
    const hrefs = [...html.matchAll(/<link\b[^>]*\brel="(?:icon|apple-touch-icon)"[^>]*>/g)].map(([tag]) => tag.match(/\bhref="([^"]+)"/)[1]);
    assert.ok(hrefs.length > 0, `${page} declares its icons`);
    for (const href of hrefs) assert.ok(existsSync(join(dist, href)), `${page}: ${href} is built`);
  }
  assert.ok(existsSync(join(dist, 'favicon.ico')), 'favicon.ico is built');
});
