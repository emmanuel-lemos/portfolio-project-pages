/**
 * Responsive safety: no horizontal overflow from a 320px phone to a 1920px desktop, in both
 * languages, and no errors while loading.
 */
import { describe, test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { launchBrowser, openPage, overflowX, LANGS } from './support.mjs';

const VIEWPORTS = [[320, 640], [375, 812], [768, 1024], [1024, 768], [1280, 800], [1366, 768], [1440, 900], [1920, 1080]];

describe('No horizontal overflow', () => {
  let browser;
  before(async () => (browser = await launchBrowser()));
  after(async () => browser?.close());

  for (const lang of LANGS) {
    for (const [width, height] of VIEWPORTS) {
      test(`${lang} ${width}x${height}`, async () => {
        const { page, errors, close } = await openPage(browser, { lang, width, height });
        try {
          // Images load lazily; make them all present so late layout counts too.
          await page.evaluate(async () => {
            for (const img of document.querySelectorAll('img')) {
              img.loading = 'eager';
              await img.decode().catch(() => {});
            }
          });
          assert.equal(await overflowX(page), 0, 'document wider than the viewport');
          assert.deepEqual(errors, []);
        } finally {
          await close();
        }
      });
    }
  }
});
