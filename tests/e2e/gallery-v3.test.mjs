import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { BASE_URL, idle, launchBrowser, openFromFolder } from './support.mjs';
import { assertEmphasis, assertFixed, assertOverlay, assertTiles, galleryGeometry, VIEWPORTS } from './gallery-geometry.mjs';

describe('Universal Gallery V3', () => {
  let browser;
  before(async () => { browser = await launchBrowser(); });
  after(async () => browser?.close());

  async function visit(path, run, options = {}) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce', ...options });
    try {
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (error) => errors.push(String(error)));
      page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
      assert.equal((await page.goto(BASE_URL + path + '#capturas')).status(), 200);
      await page.locator('[data-tiles][data-tiled]').waitFor();
      await page.evaluate(() => document.fonts.ready);
      await run(page);
      assert.deepEqual(errors, []);
    } finally {
      await context.close();
    }
  }

  for (const locale of ['pt', 'en']) {
    for (const [slug, count] of [['fabrica-ecommerce', 9], ['dashboard-bling', 3]]) {
      const path = (locale === 'en' ? '/en' : '') + '/projects/' + slug;
      test(path + ' keeps its fixed viewport throughout the responsive matrix', async () => {
        await visit(path, async (page) => {
          for (const [width, height] of VIEWPORTS) {
            await page.setViewportSize({ width, height });
            await page.mouse.move(0, 0);
            await idle(page);
            const normal = await galleryGeometry(page);
            assert.equal(normal.registered, count);
            assertTiles(normal, count);
            const [lead, second] = normal.windows;
            assert.ok(lead.image.width * lead.image.height > second.image.width * second.image.height);
            const requested = slug === 'fabrica-ecommerce' && width > 700 ? 'home-mobile' : lead.id;
            const control = page.locator('[data-window="' + requested + '"] [data-act="max"]');
            await control.click();
            const maximized = await galleryGeometry(page);
            assertFixed(normal, maximized);
            assertOverlay(maximized, 'max');
            const desktopImage = normal.windows.find(({ id }) => id === requested).image;
            assert.ok(maximized.overlay.image.width * maximized.overlay.image.height > desktopImage.width * desktopImage.height, JSON.stringify({ width, desktopImage, max: maximized.overlay.image }));
            await page.locator('[data-restore]').click();
            const restored = await galleryGeometry(page);
            assertFixed(normal, restored);
            assertTiles(restored, count);
            assert.deepEqual(restored.windows.map(({ id, slot }) => [id, slot.left, slot.width]), normal.windows.map(({ id, slot }) => [id, slot.left, slot.width]));
            assert.ok(await control.evaluate((element) => element === document.activeElement));
          }
        });
      });
    }
  }

  test('portrait capture controls fit their caption and remain reachable', async () => {
    await visit('/projects/fabrica-ecommerce', async page => {
      const shot = page.locator('[data-window="channels-mobile"]');
      for (const [width, height] of VIEWPORTS) {
        await page.setViewportSize({ width, height });
        await idle(page);
        await shot.scrollIntoViewIfNeeded();
        const media = await shot.locator('img').boundingBox();
        assert.ok(media.height >= 48, 'caption leaves room for the portrait at ' + width);
        const controls = await shot.evaluate(win => {
          const bar = win.querySelector('.titlebar').getBoundingClientRect();
          return [...win.querySelectorAll('[data-act]')].map(button => {
            const box = button.getBoundingClientRect();
            const hit = document.elementFromPoint(box.x + box.width/2, box.y + box.height/2);
            return {
              size: Math.min(box.width, box.height),
              inside: box.left >= bar.left && box.right <= bar.right && box.top >= bar.top && box.bottom <= bar.bottom,
              reachable: button.contains(hit),
            };
          });
        });
        assert.equal(controls.length, 3);
        for (const control of controls) {
          assert.ok(control.size >= 24 && control.inside && control.reachable, JSON.stringify({ width, control }));
        }
      }
    });
  });

  test('a 12-capture mixed fixture fits on desktop, tablet, and phone', async () => {
    await visit('/projects/sample-gallery-12', async (page) => {
      for (const [width, height] of VIEWPORTS) {
        await page.setViewportSize({ width, height });
        await idle(page);
        const geometry = await galleryGeometry(page);
        assertTiles(geometry, 12);
        assert.ok(geometry.windows.some(({ ratio }) => ratio < 0.6));
        assert.ok(geometry.windows.some(({ ratio }) => ratio > 2));
      }
    });
  });

  for (const locale of ['pt', 'en']) {
    test(locale + ' emphasizes only the existing window on hover and keyboard focus', async () => {
      const prefix = locale === 'en' ? '/en' : '';
      await visit(prefix + '/projects/fabrica-ecommerce', async (page) => {
        const shot = page.locator('[data-shot="channels-mobile"]');
        const normal = await galleryGeometry(page);
        const metadata = {
          title: await shot.getAttribute('data-title'),
          description: await shot.getAttribute('data-description'),
        };
        assert.equal(await shot.getAttribute('aria-describedby'), null);
        assert.equal(await page.locator('[data-tiles] .shot [title]').count(), 0, 'normal window chrome has no hover tooltip');
        const images = page.locator('[data-gallery] img:visible');
        const initialImages = await images.count();
        await shot.hover();
        const scale = assertEmphasis(normal, await galleryGeometry(page), 'channels-mobile');
        assert.equal(await images.count(), initialImages);
        assert.equal(await page.locator('[data-capture-details]').isHidden(), true);
        assert.equal(await page.locator('[data-capture-details] [data-description]').textContent(), '');
        await shot.click();
        assertOverlay(await galleryGeometry(page), 'max');
        assert.equal(await page.locator('[data-capture-details] [data-description]').textContent(), metadata.description);
        await page.locator('[data-restore]').click();
        await page.mouse.move(0, 0);
        await page.keyboard.press('Shift+Tab');
        await page.keyboard.press('Tab');
        assert.ok(await shot.evaluate((node) => node.matches(':focus-visible')));
        assert.equal(assertEmphasis(normal, await galleryGeometry(page), 'channels-mobile'), scale);
        await page.keyboard.press('Space');
        assertOverlay(await galleryGeometry(page), 'max');
        assert.equal(await page.locator('[data-capture-details] h3').textContent(), metadata.title);
        await page.keyboard.press('Escape');
        assert.ok(await shot.evaluate((element) => element === document.activeElement));
        assertFixed(normal, await galleryGeometry(page));
      });
    });
  }

  test('focus, minimize, close from maximized view and reopen keep the tiles and taskbar geometry', async () => {
    await visit('/projects/fabrica-ecommerce', async (page) => {
      const normal = await galleryGeometry(page);
      const id = 'product-detail';
      const frame = page.locator('[data-window="' + id + '"]');
      const task = page.locator('[data-task="' + id + '"]');
      await task.click();
      assert.equal(await frame.evaluate((element) => element.hasAttribute('data-active')), true);
      assertFixed(normal, await galleryGeometry(page));
      await frame.locator('[data-act="min"]').click();
      assertTiles(await galleryGeometry(page), 8);
      await task.click();
      await frame.locator('[data-shot]').click();
      const overlay = page.locator('[data-mode="max"]');
      assertOverlay(await galleryGeometry(page), 'max');
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');
      assert.equal(await overlay.evaluate((element) => element.contains(document.activeElement)), false, 'normal Tab order exits the overlay');
      await overlay.locator('[data-close]').click();
      assert.equal(await frame.getAttribute('data-state'), 'closed');
      const closed = await galleryGeometry(page);
      assertFixed(normal, closed);
      assertTiles(closed, 8);
      await openFromFolder(page, 'folder-shots', id);
      const reopened = await galleryGeometry(page);
      assertFixed(normal, reopened);
      assertTiles(reopened, 9);
      assert.deepEqual(reopened.windows.map(({ id, slot }) => [id, slot.left, slot.width]), normal.windows.map(({ id, slot }) => [id, slot.left, slot.width]));
    });
  });

  test('touch opens the image directly at 320 px with localized metadata and controls', async () => {
    await visit('/en/projects/fabrica-ecommerce', async (page) => {
      const normal = await galleryGeometry(page);
      const trigger = page.locator('[data-shot="home-mobile"]');
      await trigger.tap();
      const inspected = await galleryGeometry(page);
      assertFixed(normal, inspected);
      assertOverlay(inspected, 'max');
      const terminal = page.locator('[data-capture-details]');
      assert.equal(await terminal.locator('h3').textContent(), await trigger.getAttribute('data-title'));
      await terminal.locator('h3').scrollIntoViewIfNeeded();
      assert.equal(await page.locator('[data-restore]').isVisible(), true);
      await page.locator('[data-restore]').tap();
      const restored = await galleryGeometry(page);
      assertFixed(normal, restored);
      assertTiles(restored, 9);
    }, { viewport: { width: 320, height: 568 }, hasTouch: true, isMobile: true });
  });
});
