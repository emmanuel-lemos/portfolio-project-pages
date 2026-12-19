/**
 * The 404 page (src/pages/404.astro) as the local server serves it: `astro preview` answers unknown
 * paths with dist/404.html and status 404, like Vercel does with static output. This proves the page
 * and its behaviour, not Vercel's routing: tests/preview/ checks the deployed Preview's real HTTP.
 *
 * A retro title screen: the approved 404 emblem over the approved night city, no visible text, no
 * link, no redirect. The pixels are checked against the art itself: the expected canvas is assembled
 * here from the same copied layers (src/assets/not-found/title) in the handoff's draw order, and
 * must equal the approved masters (tests/e2e/reference, byte copies of 404-title-{pt,en}-final.png).
 * The page's render is then sampled art pixel by art pixel, every corner of every block, so a wrong
 * position, a wrong frame, a blur or a stretch all fail. Animation states are reached by pausing and
 * seeking the page's own animations (Web Animations API), never by guessing at timing.
 */
import { describe, test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import sharp from 'sharp';
import { launchBrowser, overflowX, BASE_URL, ROUTES, LANGS } from './support.mjs';

const ROOT = new URL('../../', import.meta.url);
const TITLE = new URL('src/assets/not-found/title/', ROOT);
const timeline = JSON.parse(readFileSync(new URL('animation-timeline.json', TITLE), 'utf8'));
const TICK = 1000 / timeline.ticksPerSecond;
/** The middle of a tick, in page time: clear of the step boundaries on either side. */
const at = (tick) => (tick + 0.5) * TICK;

const UNKNOWN = {
  pt: ['/projects/nao-existe', '/caminho-qualquer', '/projects/a/b/c/d'],
  en: ['/en/projects/does-not-exist', '/en/x/y/z'],
};
const COPY = {
  pt: { lang: 'pt-BR', heading: '404 — Não tem nada aqui', title: '404 — Não tem nada aqui · Emmanuel Lemos' },
  en: { lang: 'en', heading: '404 — There is nothing here', title: '404 — There is nothing here · Emmanuel Lemos' },
};
const VIEWPORTS = [[320, 568], [375, 812], [768, 1024], [1024, 768], [1366, 768], [1440, 900], [1920, 1080]];
// Chromium logs the document's own 404 status as a console error; anything else is a real error.
const OWN_STATUS = /Failed to load resource: the server responded with a status of 404/;

/* ---------- The expected art, assembled from the copied layers ---------- */

const raw = async (input) => {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
};
const file = (name) => readFileSync(new URL(name, TITLE));
const { size: [CELL_W, CELL_H], anchorTopLeft: [CAT_X, CAT_Y], clipYExclusive: CLIP, eyesPatchXYWH: [EX, EY, EW, EH] } = timeline.character;

/** The canvas at one timeline state: the emblem in draw order, the cat in its slot (frame, offset, eyes, clip). */
async function assemble(locale, { frame = timeline.character.staticFrame, offsetY = 0, eye = 0, shade = 0 } = {}) {
  const [W, H] = timeline.canvas;
  const layers = [];
  for (const [name, x, y] of timeline.drawOrder) {
    if (name !== '404-cat-animation-spritesheet.png') {
      layers.push({ input: file(name), left: x, top: y });
      continue;
    }
    if (frame === null) continue;
    const sheet = file(name);
    let cell = await sharp(sheet).extract({ left: frame * CELL_W, top: 0, width: CELL_W, height: CELL_H }).png().toBuffer();
    if (eye) {
      const patch = await sharp(sheet).extract({ left: eye * CELL_W + EX, top: EY, width: EW, height: EH }).png().toBuffer();
      cell = await sharp(cell).composite([{ input: patch, left: EX, top: EY }]).png().toBuffer();
    }
    const rows = Math.min(CELL_H, CLIP - (CAT_Y + offsetY));
    if (rows > 0) layers.push({ input: await sharp(cell).extract({ left: 0, top: 0, width: CELL_W, height: rows }).png().toBuffer(), left: CAT_X, top: CAT_Y + offsetY });
  }
  for (const [name, x, y] of timeline.locales[locale].textLayers) layers.push({ input: file(name), left: x, top: y });
  const canvas = await raw(await sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(layers).png().toBuffer());
  if (shade) {
    const ramp = timeline.entranceRamp.map((hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)));
    for (let i = 0; i < canvas.data.length; i += 4) {
      if (!canvas.data[i + 3]) continue;
      const index = ramp.findIndex(([r]) => r === canvas.data[i]);
      assert.ok(index >= 0, 'every emblem colour is on the ramp');
      canvas.data.set(ramp[Math.max(0, index - shade)], i);
    }
  }
  return canvas;
}

/** Compares a render of the canvas (u CSS px per art pixel) with the art: every block's four corners and centre. */
function compare(render, art, u, label) {
  let wrong = 0;
  let first;
  for (let y = 0; y < art.height; y++) {
    for (let x = 0; x < art.width; x++) {
      const a = (y * art.width + x) * 4;
      if ((y + 1) * u > render.height || (x + 1) * u > render.width) {
        // Off screen (the canvas's transparent margin can pass the viewport's edge): must be empty art.
        assert.equal(art.data[a + 3], 0, `${label}: art pixel ${x},${y} is off screen`);
        continue;
      }
      for (const [dx, dy] of [[0, 0], [u - 1, 0], [0, u - 1], [u - 1, u - 1], [u >> 1, u >> 1]]) {
        const r = ((y * u + dy) * render.width + x * u + dx) * 4;
        const same = art.data[a + 3] === 0 ? render.data[r + 3] === 0 : [0, 1, 2, 3].every((c) => render.data[r + c] === art.data[a + c]);
        if (!same) {
          wrong++;
          first ??= { x, y, art: [...art.data.subarray(a, a + 4)], page: [...render.data.subarray(r, r + 4)] };
        }
      }
    }
  }
  assert.equal(wrong, 0, `${label}: ${wrong} samples differ from the art; first ${JSON.stringify(first)}`);
}

/* ---------- Pages ---------- */

/** Pauses every animation the moment the entrance starts, so a test can seek through it. */
const freezeAtIntro = () =>
  new MutationObserver(() => {
    if (document.documentElement.dataset.state === 'intro') for (const animation of document.getAnimations()) animation.pause();
  }).observe(document, { attributes: true, subtree: true, attributeFilter: ['data-state'] });

async function open(browser, path, { width = 1440, height = 900, reducedMotion = 'reduce', javaScriptEnabled = true, init } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion, javaScriptEnabled });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  page.on('console', (message) => message.type() === 'error' && !OWN_STATUS.test(message.text()) && errors.push(message.text()));
  if (init) await page.addInitScript(init);
  const response = await page.goto(BASE_URL + path, { waitUntil: 'networkidle' });
  return { context, page, response, errors, close: () => context.close() };
}

const state = (page) => page.evaluate(() => document.documentElement.dataset.state);
const seek = (page, ms) =>
  page.evaluate((t) => {
    for (const animation of document.getAnimations()) animation.currentTime = t;
    return new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  }, ms);
const unit = (page) => page.evaluate(() => parseFloat(getComputedStyle(document.querySelector('.emblem')).getPropertyValue('--u')));

/** The emblem's canvas alone (city hidden, page transparent), as raw RGBA. */
async function shootCanvas(page) {
  await page.addStyleTag({ content: 'html, body { background: transparent !important } .city { visibility: hidden !important }' });
  const box = await page.locator('.emblem .canvas').boundingBox();
  return raw(await page.screenshot({ clip: box, omitBackground: true, animations: 'allow' }));
}

describe('404 page', () => {
  let browser;
  before(async () => (browser = await launchBrowser()));
  after(async () => browser?.close());

  test('unknown paths answer 404 with the title screen; the case pages answer 200 (local server)', async () => {
    for (const path of [...UNKNOWN.pt, ...UNKNOWN.en]) {
      const response = await fetch(BASE_URL + path, { redirect: 'manual' });
      assert.equal(response.status, 404, path);
      assert.match(await response.text(), /class="emblem/, `${path}: the custom 404 document`);
    }
    for (const lang of LANGS) assert.equal((await fetch(BASE_URL + ROUTES[lang], { redirect: 'manual' })).status, 200, ROUTES[lang]);
  });

  for (const lang of LANGS) {
    for (const path of UNKNOWN[lang]) {
      test(`${path}: ${lang.toUpperCase()} art, heading for assistive technology, nothing else`, async () => {
        const { page, response, errors, close } = await open(browser, path);
        try {
          assert.equal(response.status(), 404);
          const r = await page.evaluate(() => {
            const shown = (el) => el.checkVisibility();
            const words = [];
            const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
            while (walk.nextNode()) {
              const text = walk.currentNode;
              if (text.textContent.trim() && text.parentElement.checkVisibility() && !text.parentElement.closest('.visually-hidden, script, style')) words.push(text.textContent.trim());
            }
            return {
              lang: document.documentElement.lang,
              title: document.title,
              heading: [...document.querySelectorAll('h1 [data-locale]')].filter(shown).map((el) => ({ text: el.textContent.trim(), lang: el.lang })),
              headingHidden: document.querySelector('h1').classList.contains('visually-hidden'),
              text: [...document.querySelectorAll('.text')].filter(shown).map((img) => img.dataset.locale),
              controls: document.querySelectorAll('a, button, input, select, textarea, [tabindex]').length,
              words,
              robots: document.querySelector('meta[name="robots"]')?.content,
              refresh: document.querySelectorAll('meta[http-equiv="refresh" i]').length,
            };
          });
          assert.equal(r.lang, COPY[lang].lang);
          assert.equal(r.title, COPY[lang].title);
          assert.deepEqual(r.heading, [{ text: COPY[lang].heading, lang: COPY[lang].lang }], 'one heading, in the page language');
          assert.ok(r.headingHidden, 'the heading is for assistive technology only: the art carries the words');
          assert.deepEqual(r.text, [lang, lang], 'the ribbon and plate text of this language only');
          assert.equal(r.controls, 0, 'no link, button or other control');
          assert.deepEqual(r.words, [], 'no visible text outside the art');
          assert.equal(r.robots, 'noindex');
          assert.equal(r.refresh, 0);
          assert.deepEqual(errors, []);
        } finally {
          await close();
        }
      });
    }
  }

  test('no redirect: the address stays put', async () => {
    const { page, close } = await open(browser, UNKNOWN.pt[0], { reducedMotion: 'no-preference' });
    try {
      await page.waitForTimeout(3000);
      assert.equal(new URL(page.url()).pathname, UNKNOWN.pt[0]);
    } finally {
      await close();
    }
  });

  test('the assembly from the copied layers is the approved master (PT and EN)', async () => {
    for (const locale of LANGS) {
      const master = await raw(readFileSync(new URL(`reference/404-title-${locale}-final.png`, import.meta.url)));
      compare(master, await assemble(locale), 1, `${locale} master`);
    }
  });

  for (const lang of LANGS) {
    test(`reduced motion: the settled master, pixel for pixel, nothing animated (${lang.toUpperCase()})`, async () => {
      const { page, errors, close } = await open(browser, UNKNOWN[lang][0]);
      try {
        assert.equal(await state(page), 'reduced-motion');
        const still = await page.evaluate(() => ({
          animations: document.getAnimations().length,
          mask: getComputedStyle(document.querySelector('.mask')).opacity,
          strips: [...document.querySelectorAll('.strip')].map((el) => getComputedStyle(el).transform),
          eyes: getComputedStyle(document.querySelector('.eye-sheet')).visibility,
        }));
        assert.deepEqual(still, { animations: 0, mask: '0', strips: ['none', 'none', 'none'], eyes: 'hidden' });
        const u = await unit(page);
        compare(await shootCanvas(page), await assemble(lang), u, `${lang} reduced motion`);
        assert.deepEqual(errors, []);
      } finally {
        await close();
      }
    });
  }

  test('the entrance and the idle, frame by frame, as the timeline draws them', async () => {
    const { page, errors, close } = await open(browser, UNKNOWN.pt[0], { reducedMotion: 'no-preference', init: freezeAtIntro });
    try {
      await page.waitForFunction(() => document.documentElement.dataset.state === 'intro');
      const u = await unit(page);
      const rows = timeline.timeline.map(([start, , frame, offsetY, shade, eye]) => ({ start, frame, offsetY, shade, eye }));
      const row = (tick) => rows.findLast((r) => r.start <= tick);
      // The entrance (palette steps, the still beat, the rise), then idle poses: rest, paw up, blink with the paw up, paw in, closed eyes.
      for (const tick of [0, 2, 4, 6, 10, 26, 27, 28, 30, 50, 202, 222, 404, 690]) {
        await seek(page, at(tick));
        const { frame, offsetY, shade, eye } = row(tick);
        compare(await shootCanvas(page), await assemble('pt', { frame, offsetY, shade, eye }), u, `tick ${tick}`);
      }
      assert.equal(await state(page), 'idle', 'past the entrance the screen is settled');
      assert.deepEqual(errors, []);
    } finally {
      await close();
    }
  });

  test('the entrance plays once: loops, resizes, focus and visibility changes never replay it', async () => {
    const counts = () => {
      window.__starts = {};
      window.__loops = {};
      addEventListener('animationstart', (e) => (window.__starts[e.animationName] = (window.__starts[e.animationName] ?? 0) + 1));
      addEventListener('animationiteration', (e) => (window.__loops[e.animationName] = (window.__loops[e.animationName] ?? 0) + 1));
    };
    const { context, page, errors, close } = await open(browser, UNKNOWN.en[0], { reducedMotion: 'no-preference', init: counts });
    try {
      await page.waitForFunction(() => document.documentElement.dataset.state === 'idle');
      const cdp = await context.newCDPSession(page);
      await cdp.send('Animation.enable');
      await cdp.send('Animation.setPlaybackRate', { playbackRate: 25 }); // 34 s of art in ~1.4 s
      for (const [width, height] of [[1024, 768], [375, 812], [1440, 900]]) {
        await page.setViewportSize({ width, height });
        await page.evaluate(() => {
          dispatchEvent(new Event('blur'));
          dispatchEvent(new Event('focus'));
          document.dispatchEvent(new Event('visibilitychange'));
          scrollTo(0, 500);
        });
        await page.waitForTimeout(1500);
      }
      await cdp.send('Animation.setPlaybackRate', { playbackRate: 1 });
      const r = await page.evaluate(() => ({
        state: document.documentElement.dataset.state,
        starts: window.__starts,
        loops: window.__loops,
        running: [...new Set(document.getAnimations().filter((a) => a.playState === 'running').map((a) => a.animationName))].sort(),
      }));
      assert.equal(r.state, 'idle');
      for (const name of ['pp404-rise', 'pp404-shade', 'pp404-reveal']) assert.equal(r.starts[name], 1, `${name} started once`);
      assert.ok(r.loops['pp404-cat'] >= 2, `the cat looped (${r.loops['pp404-cat']})`);
      assert.ok(r.loops['pp404-scroll'] >= 6, `the city looped (${r.loops['pp404-scroll']})`);
      assert.deepEqual(r.running, ['pp404-cat', 'pp404-eyes', 'pp404-glint', 'pp404-scroll'], 'only the idle runs: the entrance is gone');
      assert.deepEqual(errors, []);
    } finally {
      await close();
    }
  });

  test('the city: three strips stepping one art pixel at a time, wrapping without a seam', async () => {
    const { page, close } = await open(browser, UNKNOWN.pt[0], { width: 1366, height: 768, reducedMotion: 'no-preference', init: freezeAtIntro });
    try {
      await page.waitForFunction(() => document.documentElement.dataset.state === 'intro');
      await seek(page, 5000); // past the entrance
      const geometry = await page.evaluate(() => {
        const frame = document.querySelector('.frame').getBoundingClientRect();
        return {
          b: frame.width / 512,
          frame: [frame.left, frame.right, frame.bottom],
          strips: [...document.querySelectorAll('.strip')].map((strip) => {
            const [a, b] = [...strip.querySelectorAll('img')].map((img) => img.getBoundingClientRect());
            return { layer: strip.dataset.layer, period: parseFloat(getComputedStyle(strip).animationDuration) * 1000, widths: [a.width, b.width], gap: b.left - a.right };
          }),
        };
      });
      const { b } = geometry;
      assert.ok(Number.isInteger(b) && b >= 1, `whole-pixel city scale (${b})`);
      assert.ok(geometry.frame[0] <= 0 && geometry.frame[1] >= 1366 && geometry.frame[2] === 768, 'the city covers the screen, its base on the bottom edge');
      const speeds = { far: 16, mid: 32, near: 48 };
      for (const strip of geometry.strips) {
        assert.deepEqual(strip.widths, [512 * b, 512 * b], `${strip.layer}: two whole copies`);
        assert.equal(strip.gap, 0, `${strip.layer}: the copies touch`);
        assert.ok(Math.abs(strip.period - (512 / speeds[strip.layer]) * 1000) < 1, `${strip.layer}: ${speeds[strip.layer]} art px/s`);
      }
      // floor(t × speed) art pixels to the left, at any time, after any number of loops.
      const shifts = (t) =>
        page.evaluate((t) => {
          for (const animation of document.getAnimations()) animation.currentTime = t;
          return [...document.querySelectorAll('.strip')].map((strip) => new DOMMatrix(getComputedStyle(strip).transform).m41);
        }, t);
      for (const t of [0, 999, 1000, 10_666, 10_667, 31_999, 32_000, 96_500]) {
        const actual = await shifts(t);
        const expected = Object.values(speeds).map((speed) => -(Math.floor((t / 1000) * speed + 1e-9) % 512) * b);
        assert.deepEqual(actual.map((x) => x + 0), expected.map((x) => x + 0), `shift at ${t} ms`);
      }
      // The wrap, on screen: the city at t and one whole cycle (32 s, every strip and glint) later are the same picture.
      await page.addStyleTag({ content: '.emblem { visibility: hidden !important }' });
      for (const t of [5_000, 31_990]) {
        await seek(page, t);
        const before = await page.screenshot();
        await seek(page, t + 3 * 32_000);
        assert.ok(before.equals(await page.screenshot()), `no jump after three loops (t = ${t} ms)`);
      }
    } finally {
      await close();
    }
  });

  for (const [width, height] of VIEWPORTS) {
    test(`${width}x${height}: the whole emblem large and on screen, whole art pixels, no overflow, PT and EN`, async () => {
      for (const lang of LANGS) {
        const { page, errors, close } = await open(browser, UNKNOWN[lang][0], { width, height, reducedMotion: 'no-preference' });
        try {
          await page.waitForFunction(() => document.documentElement.dataset.state === 'idle');
          const shift = await page.evaluate(
            () => new Promise((done) => new PerformanceObserver((list, observer) => (observer.disconnect(), done(list.getEntries().reduce((sum, e) => sum + e.value, 0)))).observe({ type: 'layout-shift', buffered: true }) || setTimeout(() => done(0), 500)),
          );
          const r = await page.evaluate(() => {
            const box = document.querySelector('.emblem').getBoundingClientRect();
            const frame = document.querySelector('.frame').getBoundingClientRect();
            return {
              u: parseFloat(getComputedStyle(document.querySelector('.emblem')).getPropertyValue('--u')),
              box: { left: box.left, top: box.top, right: box.right, bottom: box.bottom, width: box.width },
              covers: frame.left <= 0 && frame.top <= 0 && frame.right >= innerWidth && frame.bottom >= innerHeight,
              scrollY: document.documentElement.scrollHeight - innerHeight,
              images: [...document.images].filter((img) => img.checkVisibility()).map((img) => ({ ok: img.complete && img.naturalWidth > 0, rendering: getComputedStyle(img).imageRendering })),
            };
          });
          assert.ok(Number.isInteger(r.u) && r.u >= 1, `whole art pixels (u = ${r.u})`);
          assert.ok(r.box.left >= 0 && r.box.top >= 0 && r.box.right <= width && r.box.bottom <= height, `the emblem is whole on screen: ${JSON.stringify(r.box)}`);
          assert.ok(r.box.width / width >= (width >= 600 ? 0.6 : 0.68), `the emblem fills most of the width (${Math.round((r.box.width / width) * 100)}%)`);
          assert.ok(r.covers, 'the city covers the screen');
          assert.equal(await overflowX(page), 0);
          assert.ok(r.scrollY <= 0, 'nothing to scroll');
          assert.ok(r.images.length >= 14 && r.images.every((i) => i.ok && i.rendering === 'pixelated'), 'every layer loaded, nearest-neighbour');
          assert.equal(shift, 0, 'no layout shift');
          assert.deepEqual(errors, []);
        } finally {
          await close();
        }
      }
    });
  }

  test('without JavaScript: the entrance still plays (CSS), then the Portuguese title holds', async () => {
    const { page, close } = await open(browser, UNKNOWN.pt[0], { reducedMotion: 'no-preference', javaScriptEnabled: false });
    try {
      await page.waitForTimeout(1500);
      assert.ok(await page.locator('.emblem').isVisible());
      assert.ok(await page.locator('.text[data-locale="pt"]').first().isVisible());
      assert.ok(!(await page.locator('.text[data-locale="en"]').first().isVisible()));
    } finally {
      await close();
    }
  });
});

test('case pages are indexable: no robots meta in either language', async () => {
  for (const lang of LANGS) {
    const html = await (await fetch(BASE_URL + ROUTES[lang])).text();
    assert.doesNotMatch(html, /<meta[^>]+name="robots"/, ROUTES[lang]);
  }
});
