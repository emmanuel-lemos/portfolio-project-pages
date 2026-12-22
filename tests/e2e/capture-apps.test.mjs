import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { BASE_URL, launchBrowser, watchErrors } from './support.mjs';

describe('Capture desktop applications', () => {
  let browser;
  before(async () => { browser = await launchBrowser(); });
  after(async () => { await browser?.close(); });

  for (const slug of ['dashboard-bling', 'fabrica-ecommerce']) {
    for (const prefix of ['', '/en']) {
      for (const width of [390, 1440]) {
        test(`${prefix}/projects/${slug} at ${width}px`, async () => {
          const page = await browser.newPage({ viewport: { width, height: 900 }, hasTouch: width < 640 });
          try {
            // Uncaught exceptions and console errors both fail the run.
            const { errors } = watchErrors(page);
            await page.goto(`${BASE_URL}${prefix}/projects/${slug}`);
            const gallery = page.locator('[data-gallery]');
            await gallery.scrollIntoViewIfNeeded();
            for (const phase of ['boot', 'loading', 'ready']) {
              await page.locator(`[data-phase="${phase}"]`).waitFor();
            }
            const shot = gallery.locator('[data-shot]').first();
            if (width > 640) {
              await shot.hover();
              await page.waitForFunction(() => parseFloat(getComputedStyle(document.querySelector('.shot')).scale) > 1);
            }
            await shot.click();
            await gallery.locator('[data-inspection] img').waitFor();
            await gallery.locator('[data-restore]').click();

            const launch = id => gallery.locator(`.icons [data-launch="${id}"]`).click();
            const app = id => gallery.locator(`[data-window="${id}"]`);
            await launch('terminal');
            const input = app('terminal').locator('textarea');
            await input.fill('capture session');
            await input.press('Enter');
            assert.match(await app('terminal').getByRole('log').innerText(), /capture session/);
            await app('terminal').locator('[data-act="min"]').click();
            await launch('paint');
            const canvas = app('paint').locator('canvas');
            await app('paint').locator('[data-ink]').last().click();
            // The palette is exposed before the lower canvas during the window reveal.
            await canvas.click({ trial: true });
            const {x,y,width:w,height:h} = await canvas.boundingBox();
            const pixels = () => canvas.evaluate(el => el.toDataURL());
            const clean = await pixels();
            await page.mouse.move(x+w/3,y+h/3);
            await page.mouse.down();
            await page.mouse.move(x+w/2,y+h/2, {steps:5});
            await page.mouse.up();
            assert.notEqual(await pixels(), clean);
            await app('paint').locator('[data-menu]').nth(1).click();
            await app('paint').locator('[data-clear]').click();
            assert.equal(await pixels(), clean);
            await app('paint').locator('[data-act="close"]').click();
            await launch('spider');
            await app('spider').locator('.card[data-up="1"]').first().waitFor();
            assert.deepEqual(errors, []);
          } finally {
            await page.close();
          }
        });
      }
    }
  }
});
