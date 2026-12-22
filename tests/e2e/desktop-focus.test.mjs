/**
 * Keyboard focus through the screenshot desktop's boot (audit F-02). The desktop boots once, the
 * first time it scrolls into view, behind a boot screen. Focus that arrives on the desktop must stay
 * where it landed: the boot ends at once rather than invalidating the focused control, nothing is
 * launched by arriving, and the boot never replays. Driven with real Tab presses.
 */
import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { BASE_URL, launchBrowser, watchErrors } from './support.mjs';

const FIRST_ICON = '.icons [data-launch]';

describe('Screenshot desktop: keyboard focus through the boot', () => {
  let browser;
  before(async () => { browser = await launchBrowser(); });
  after(async () => { await browser?.close(); });

  const open = async ({ reducedMotion = 'no-preference', path = '/projects/dashboard-bling' } = {}) => {
    const context = await browser.newContext({ viewport: { width: 1366, height: 768 }, reducedMotion });
    const page = await context.newPage();
    const watch = watchErrors(page);
    await page.goto(BASE_URL + path, { waitUntil: 'networkidle' });
    // Every phase the desktop goes through, from here on.
    await page.locator('[data-gallery]').evaluate((gallery) => {
      window.phases = [];
      new MutationObserver(() => window.phases.push(gallery.dataset.phase)).observe(gallery, { attributes: true, attributeFilter: ['data-phase'] });
    });
    return { page, watch, close: () => context.close() };
  };

  /** Focuses the last focusable control before the Screenshots section, without scrolling to it. */
  const focusBeforeDesktop = (page) => page.evaluate(() => {
    const section = document.querySelector('#capturas');
    const focusable = [...document.querySelectorAll('a[href], button, textarea, input, [tabindex]:not([tabindex="-1"])')]
      .filter((el) => !el.closest('[hidden]') && el.getClientRects().length && section.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_PRECEDING);
    focusable.at(-1).focus({ preventScroll: true });
  });

  const state = (page) => page.evaluate((first) => {
    const active = document.activeElement;
    const screen = document.querySelector('[data-screen]');
    return {
      phase: document.querySelector('[data-gallery]').dataset.phase,
      onFirstIcon: active === document.querySelector(first),
      active: active === document.body ? 'BODY' : `${active.tagName.toLowerCase()}${active.dataset.launch ? `[data-launch=${active.dataset.launch}]` : ''}${active.id ? `#${active.id}` : ''}`,
      inert: screen.inert,
      busy: screen.getAttribute('aria-busy'),
      phases: window.phases,
      windows: [...document.querySelectorAll('[data-window]')].map((win) => `${win.dataset.window}:${win.dataset.state}`).join(' '),
    };
  }, FIRST_ICON);

  test('Tab into the waiting desktop keeps focus on the first icon, ends the boot and launches nothing', async () => {
    const { page, watch, close } = await open();
    try {
      const start = await state(page);
      assert.equal(start.phase, 'waiting', 'the desktop has not been reached yet');
      await focusBeforeDesktop(page);
      await page.keyboard.press('Tab');
      const arrived = await state(page);
      assert.ok(arrived.onFirstIcon, `focus is on the first desktop icon (got ${arrived.active})`);
      assert.equal(arrived.phase, 'ready');
      assert.equal(arrived.inert, false);
      assert.equal(arrived.busy, null);
      // Well past the boot's own schedule: still focused, never rebooted, nothing opened.
      await page.waitForTimeout(1600);
      const later = await state(page);
      assert.ok(later.onFirstIcon, `focus stays on the first icon (got ${later.active})`);
      assert.deepEqual(later.phases, ['ready'], 'the boot ended once, without replaying');
      assert.equal(later.windows, start.windows, 'arriving by keyboard opens or closes no window');
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate((first) => document.activeElement === document.querySelectorAll(first)[1], FIRST_ICON), true, 'the next Tab reaches the second icon');
      assert.deepEqual(watch.errors, []);
    } finally {
      await close();
    }
  });

  test('Tab during the boot animation lands on the first icon and the boot ends at once', async () => {
    const { page, watch, close } = await open();
    try {
      await page.locator('[data-screen]').scrollIntoViewIfNeeded();
      await page.locator('[data-gallery][data-phase="boot"]').waitFor({ state: 'attached' });
      assert.equal((await state(page)).busy, 'true', 'assistive technology hears the desktop as busy while it boots');
      await focusBeforeDesktop(page);
      await page.keyboard.press('Tab');
      const arrived = await state(page);
      assert.ok(arrived.onFirstIcon, `focus is on the first desktop icon (got ${arrived.active})`);
      assert.equal(arrived.phase, 'ready');
      assert.equal(arrived.busy, null);
      await page.waitForTimeout(1600);
      const later = await state(page);
      assert.ok(later.onFirstIcon, `focus stays on the first icon (got ${later.active})`);
      assert.equal(later.phases.at(-1), 'ready');
      assert.equal(later.phases.filter((phase) => phase === 'ready').length, 1, `ready once (${later.phases.join(' → ')})`);
      assert.deepEqual(watch.errors, []);
    } finally {
      await close();
    }
  });

  test('reduced motion: the desktop is ready at once and Tab reaches the first icon', async () => {
    const { page, watch, close } = await open({ reducedMotion: 'reduce', path: '/en/projects/fabrica-ecommerce' });
    try {
      const start = await state(page);
      assert.equal(start.phase, 'ready');
      assert.equal(start.busy, null);
      await focusBeforeDesktop(page);
      await page.keyboard.press('Tab');
      const arrived = await state(page);
      assert.ok(arrived.onFirstIcon, `focus is on the first desktop icon (got ${arrived.active})`);
      assert.deepEqual(arrived.phases, [], 'no boot sequence with reduced motion');
      assert.deepEqual(watch.errors, []);
    } finally {
      await close();
    }
  });

  test('anchor navigation: the section takes focus, the boot plays once, and Tab then enters the desktop', async () => {
    const { page, watch, close } = await open();
    try {
      await page.locator('[data-dropdown-trigger]').click();
      await page.locator('#sections-panel [data-nav-link="capturas"]').click();
      await page.locator('[data-gallery][data-phase="ready"]').waitFor({ state: 'attached' });
      const landed = await state(page);
      assert.equal(landed.active, 'section#capturas', 'the anchor focuses its section, as a native jump would');
      assert.deepEqual(landed.phases, ['boot', 'loading', 'ready']);
      await page.keyboard.press('Tab');
      assert.ok((await state(page)).onFirstIcon, 'Tab from the section enters the desktop');
      // Leaving and coming back never reboots.
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      await page.locator('#capturas').evaluate((section) => section.scrollIntoView({ behavior: 'instant' }));
      await page.waitForTimeout(300);
      assert.deepEqual((await state(page)).phases, ['boot', 'loading', 'ready']);
      assert.deepEqual(watch.errors, []);
    } finally {
      await close();
    }
  });

  test('a pointer press during the boot opens nothing: the boot screen takes it', async () => {
    const { page, watch, close } = await open();
    try {
      const before = (await state(page)).windows;
      await page.locator('[data-screen]').scrollIntoViewIfNeeded();
      await page.locator('[data-gallery][data-phase="boot"]').waitFor({ state: 'attached' });
      const icon = await page.locator(FIRST_ICON).first().boundingBox();
      await page.mouse.click(icon.x + icon.width / 2, icon.y + icon.height / 2);
      await page.locator('[data-gallery][data-phase="ready"]').waitFor({ state: 'attached' });
      await page.waitForTimeout(400);
      assert.equal((await state(page)).windows, before, 'no window opened from a click on the boot screen');
      assert.deepEqual(watch.errors, []);
    } finally {
      await close();
    }
  });
});
