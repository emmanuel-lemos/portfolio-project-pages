/**
 * Navigation: every section link lands its section below the sticky header (at its
 * scroll-margin-top) and marks itself current; the Hero call to action lands the Summary; back and
 * forward return to the previous positions. Desktop uses the Sections dropdown, phones the menu.
 */
import { describe, test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { launchBrowser, openPage, settleScroll, overflowX, LANGS, SECTION_IDS } from './support.mjs';

const TOLERANCE = 3; // px

/** How far the section's top is from where it should land, and whether its link is current. */
const landing = (page, id) =>
  page.evaluate((id) => {
    const section = document.getElementById(id);
    const off = section.getBoundingClientRect().top - parseFloat(getComputedStyle(section).scrollMarginTop);
    const atEnd = Math.abs(scrollY - (document.documentElement.scrollHeight - innerHeight)) < 2;
    return { off: Math.round(off), atEnd, current: document.querySelector(`[data-nav-link="${id}"][aria-current="true"]`) !== null, hash: location.hash };
  }, id);

/** Clicks the visitor's way to section `id`: the dropdown or menu entry, or the header's Contact link. */
async function goTo(page, id, mobile) {
  const listed = await page.$(`#site-menu [data-nav-link="${id}"]`);
  if (mobile) {
    await page.click('.menu-toggle');
    await page.click(listed ? `#site-menu [data-nav-link="${id}"]` : `#site-menu a[href="#${id}"]`);
  } else if (!listed) await page.click('.site-header a.contact');
  else if (id === 'visao-geral') await page.click(`.primary [data-nav-link="${id}"]`);
  else {
    await page.click('[data-dropdown-trigger]');
    await page.click(`#sections-panel [data-nav-link="${id}"]`);
  }
  return Boolean(listed);
}

const lands = (r) => Math.abs(r.off) <= TOLERANCE || (r.off > 0 && r.atEnd); // the last section may stop at the page end

for (const lang of LANGS) {
  describe(`Navigation (${lang})`, () => {
    let browser;
    before(async () => (browser = await launchBrowser()));
    after(async () => browser?.close());

    test('a wheel gesture settles near a section entry and the next gesture can leave it', async () => {
      const reducedMotion = lang === 'en' ? 'reduce' : 'no-preference';
      const { page, close } = await openPage(browser, { lang, reducedMotion });
      try {
        const entry = await page.locator('#problema').evaluate(section =>
          scrollY + section.getBoundingClientRect().top - parseFloat(getComputedStyle(section).scrollMarginTop));
        await page.evaluate(y => window.scrollTo({ top: y - 230, behavior: 'instant' }), entry);
        await settleScroll(page);
        await page.mouse.move(80, 340);
        await page.mouse.wheel(0, 180);
        assert.ok(Math.abs(await settleScroll(page) - entry) <= TOLERANCE, 'lands at the torn edge');
        await page.mouse.wheel(0, 62);
        const beyond = await settleScroll(page);
        assert.ok(beyond > entry + 40 && beyond < entry + 80, 'can read just below the entry');
        assert.equal(await page.evaluate(() => location.hash), '');
      } finally {
        await close();
      }
    });

    for (const [width, height, reducedMotion] of [[1366, 768, 'no-preference'], [375, 812, 'reduce']]) {
      const mobile = width < 1024;

      test(`every section link lands its section (${width}x${height}, ${reducedMotion})`, async () => {
        const { page, errors, close } = await openPage(browser, { lang, width, height, reducedMotion });
        try {
          for (const id of SECTION_IDS) {
            const listed = await goTo(page, id, mobile);
            await page.waitForFunction(
              ([id, tol]) => {
                const s = document.getElementById(id);
                return Math.abs(s.getBoundingClientRect().top - parseFloat(getComputedStyle(s).scrollMarginTop)) <= tol || innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
              },
              [id, TOLERANCE],
              { timeout: 4000 },
            );
            await settleScroll(page);
            const r = await landing(page, id);
            assert.ok(lands(r), `#${id} lands at its scroll margin (off by ${r.off}px)`);
            assert.equal(r.hash, `#${id}`);
            if (listed) assert.ok(r.current, `#${id} is marked current`);
          }
          assert.equal(await overflowX(page), 0, 'no horizontal overflow');
          assert.deepEqual(errors, []);
        } finally {
          await close();
        }
      });

      test(`the Hero call to action lands the Summary (${width}x${height}, ${reducedMotion})`, async () => {
        const { page, errors, close } = await openPage(browser, { lang, width, height, reducedMotion });
        try {
          await page.click('.hero .cta');
          await settleScroll(page);
          const r = await landing(page, 'resumo');
          assert.ok(Math.abs(r.off) <= TOLERANCE, `#resumo off by ${r.off}px`);
          assert.equal(r.hash, '#resumo');
          assert.deepEqual(errors, []);
        } finally {
          await close();
        }
      });
    }

    for (const reducedMotion of ['no-preference', 'reduce']) {
      test(`back and forward return to each position (1366x768, ${reducedMotion})`, async () => {
        const { page, close } = await openPage(browser, { lang, width: 1366, height: 768, reducedMotion });
        try {
          const top = (id) => page.evaluate((id) => Math.round(document.getElementById(id).getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(document.getElementById(id)).scrollMarginTop)), id);
          const where = async () => {
            await settleScroll(page);
            return page.evaluate(() => ({ hash: location.hash, y: scrollY }));
          };
          const expectAt = (got, hash, y, step) => {
            assert.equal(got.hash, hash, `${step}: hash`);
            assert.ok(Math.abs(got.y - y) <= TOLERANCE, `${step}: scrollY ${got.y}, expected ${y}`);
          };
          const problem = await top('problema');
          const architecture = await top('arquitetura');

          await goTo(page, 'problema', false);
          await where();
          await goTo(page, 'arquitetura', false);
          await where();

          await page.goBack();
          expectAt(await where(), '#problema', problem, 'back');
          await page.goBack();
          expectAt(await where(), '', 0, 'back to the top');
          await page.goForward();
          expectAt(await where(), '#problema', problem, 'forward');
          await page.goForward();
          expectAt(await where(), '#arquitetura', architecture, 'forward again');
        } finally {
          await close();
        }
      });
    }
  });
}
