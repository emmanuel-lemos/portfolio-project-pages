/**
 * Contact, the closing RPG scene: the `contato.exe` window with the cat's room (a four-frame sprite,
 * still with reduced motion), the project on the monitor (aligned to the art's screen, or blank),
 * and the dialogue: the portrait, the question (the section heading), the supporting line and the
 * two choices (real links, arrow keys between them, selection following pointer and focus). Plus
 * the room's whole-pixel scale per viewport, the one-view fit, the footer links, no overflow. And
 * the final screen: the Contact link landing with the window and the footer in one view where
 * they fit (the window whole everywhere), the skyline backdrop above a black footer.
 *
 * Dashboard Bling (hero image on the monitor); fixtures `sample-case` (`monitor: false`, blank
 * screen) and `sample-gallery-mixed` (a phone capture picked by the case, shown whole). Needs the
 * fixtures build (`pnpm build:fixtures` + `pnpm preview:fixtures`) or `pnpm dev`.
 */
import { describe, test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { launchBrowser, overflowX, settleScroll, BASE_URL } from './support.mjs';

const PORTFOLIO = { contact: 'https://emmanuellemos.dev/#contact', home: 'https://emmanuellemos.dev' };
const FOOTER = { GitHub: 'https://emmanuellemos.dev/github', LinkedIn: 'https://emmanuellemos.dev/linkedin' };
const DIALOGUE = {
  pt: {
    app: 'contato.exe',
    question: 'Precisa dos seus números em um só lugar?',
    lead: 'APIs, automações e dashboards que juntam tudo sem relatórios manuais. Vamos conversar sobre o seu caso.',
    choices: ['Entre em contato', 'Ver portfólio'],
    portfolio: 'Portfólio',
  },
  en: {
    app: 'contact.exe',
    question: 'Need all your numbers in one place?',
    lead: 'APIs, automations, and dashboards that bring it all together without manual reports. Let’s talk about your case.',
    choices: ['Get in touch', 'View portfolio'],
    portfolio: 'Portfolio',
  },
};
/** The art pack's room frame and the monitor's display in it (contact-art-v2 README). */
const ROOM = { width: 320, height: 180 };
const SCREEN = { x: 46, y: 65, width: 107, height: 52 };
/** The room's rendered width per viewport: a whole multiple of 320, or the width itself under one frame. */
const SCALES = [
  [320, 568, null],
  [375, 812, 320],
  [768, 1024, 640],
  [1024, 768, 640],
  [1280, 720, 640],
  [1366, 768, 640],
  [1440, 900, 640],
  [1920, 1080, 960],
];
/**
 * After the Contact link: whether the window and the whole footer share the view (else the window
 * is whole below the header and the footer is a scroll further: too short, or a phone too narrow).
 */
const FINAL = [
  [320, 568, false],
  [375, 812, true],
  [768, 1024, true],
  [1024, 768, true],
  [1280, 720, false],
  [1366, 768, true],
  [1440, 900, true],
  [1920, 1080, true],
];
/** The skyline's art grid (contact-01-skyline: 480 × 270, drawn 4× in a 1920 × 1080 file). */
const CITY = { unit: 480, max: 1920 };
/** Where the window fits below the header after landing on the section (shorter or narrower screens scroll). */
const FITS = [[1024, 768], [1280, 720], [1366, 768], [1440, 900], [1920, 1080]];
const path = (lang, slug) => `${lang === 'en' ? '/en' : ''}/projects/${slug}`;

async function open(browser, lang, slug = 'dashboard-bling', { width = 1440, height = 900, reducedMotion = 'reduce', hash = '' } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion, hasTouch: width < 640 });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  // The choices lead off-site: answer those requests locally, so following one never needs the network.
  await context.route('https://emmanuellemos.dev/**', (route) => route.fulfill({ status: 200, contentType: 'text/html', body: '<title>portfolio</title>' }));
  const response = await page.goto(BASE_URL + path(lang, slug) + hash, { waitUntil: 'networkidle' });
  assert.equal(response.status(), 200, `${slug} is served (fixtures build or dev server?)`);
  await page.evaluate(() => document.fonts.ready);
  return { page, errors, close: () => context.close() };
}

/** Brings the section in and waits for its (lazy) art to load. */
async function showContact(page) {
  await page.evaluate(() => document.getElementById('contato').scrollIntoView({ block: 'start' }));
  await page.waitForFunction(() => [...document.querySelectorAll('#contato img')].every((img) => img.complete && img.naturalWidth > 0));
}

/** Geometry of the scene, its monitor, the portrait and the window, in CSS px. */
const readScene = (page) =>
  page.evaluate(() => {
    const box = (el) => el && el.getBoundingClientRect().toJSON();
    const s = document.getElementById('contato');
    const monitor = s.querySelector('[data-monitor]');
    const shot = monitor?.querySelector('img');
    return {
      app: box(s.querySelector('.app')),
      scene: box(s.querySelector('.scene')),
      monitor: box(monitor),
      monitorSrc: shot?.currentSrc ?? null,
      monitorNatural: shot && [shot.naturalWidth, shot.naturalHeight],
      monitorFit: shot && getComputedStyle(shot).objectFit,
      monitorRendering: shot && getComputedStyle(shot).imageRendering,
      monitorBox: shot && shot.getBoundingClientRect().toJSON(),
      heroSources: [...document.querySelectorAll('.hero img')].flatMap((img) => [img.currentSrc, ...(img.srcset || '').split(',').map((c) => new URL(c.trim().split(' ')[0], location.href).href)]),
      portrait: box(s.querySelector('.portrait .sprite')),
      highlightClip: getComputedStyle(s.querySelector('.question .hl')).clipPath,
      // Every pixel drawing's unit (CSS px per font pixel), and whether its words stay inside the dialogue box.
      units: [...s.querySelectorAll('.question .px, .choice svg.label, .titlebar svg.title-art')].map((svg) => svg.getBoundingClientRect().width / svg.viewBox.baseVal.width),
      wordsInside: [...s.querySelectorAll('.question .word')].every((w) => {
        const r = w.getBoundingClientRect();
        const b = s.querySelector('.message').getBoundingClientRect();
        return r.left >= b.left && r.right <= b.right;
      }),
      rendering: [...s.querySelectorAll('.sprite img')].map((img) => getComputedStyle(img).imageRendering),
    };
  });

/** Each sprite's source file, animation and the visible frame's offset after seeking to frame `f` (0-based). */
const readSprites = (page, f = 0) =>
  page.evaluate((f) =>
    ['.room img', '.portrait img'].map((sel) => {
      const img = document.querySelector(`#contato ${sel}`);
      const [anim] = img.getAnimations();
      if (anim) {
        anim.pause();
        anim.currentTime = (f + 0.5) * (anim.effect.getComputedTiming().duration / 4);
      }
      return {
        file: img.currentSrc.split('/').pop(),
        animated: Boolean(anim),
        duration: anim?.effect.getComputedTiming().duration ?? null,
        offset: new DOMMatrix(getComputedStyle(img).transform).m41,
        frame: img.parentElement.getBoundingClientRect().width,
        width: img.getBoundingClientRect().width,
      };
    }),
  f);

/** The two choices and their visible interaction states. */
const readChoices = (page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('#contato [data-choices] a')].map((a) => {
      const style = getComputedStyle(a);
      const r = a.getBoundingClientRect();
      return {
        label: a.textContent.trim(),
        href: a.href,
        whiteFace: getComputedStyle(a, '::before').backgroundColor === 'rgb(255, 255, 255)',
        cursor: getComputedStyle(a.querySelector('.cursor')).visibility === 'visible',
        outline: style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) >= 2,
        focused: document.activeElement === a,
        top: r.top,
        left: r.left,
        height: r.height,
        width: r.width,
      };
    }),
  );

for (const lang of ['pt', 'en']) {
  describe(`Contact dialogue (${lang})`, () => {
    let browser;
    before(async () => (browser = await launchBrowser()));
    after(async () => browser?.close());
    const t = DIALOGUE[lang];

    test('the question heads the section; the line, the choices and their destinations', async () => {
      const { page, errors, close } = await open(browser, lang);
      try {
        const r = await page.evaluate(() => {
          const s = document.getElementById('contato');
          const heading = document.getElementById(s.getAttribute('aria-labelledby'));
          return {
            headingTag: heading?.tagName,
            inDialogue: Boolean(heading?.closest('[data-dialogue]')),
            question: heading?.textContent.replace(/\s+/g, ' ').trim(),
            lead: s.querySelector('.lead').textContent.trim(),
            title: s.querySelector('.app .titlebar .title').textContent.trim(),
            titleHidden: s.querySelector('.app .titlebar .title').getAttribute('aria-hidden'),
            sceneLabel: s.querySelector('.scene').getAttribute('aria-label'),
            sceneRole: s.querySelector('.scene').getAttribute('role'),
            portraitHidden: s.querySelector('.portrait').getAttribute('aria-hidden'),
            buttons: s.querySelectorAll('.app .titlebar button').length,
            highlight: [...s.querySelectorAll('.question .hl')].map((w) => w.dataset.word).join(' '),
            drawnWords: [...s.querySelectorAll('.question .word')].map((w) => w.dataset.word).join(' '),
            // Pixel type: every drawing hidden from assistive technology, the real text beside it.
            drawings: [...s.querySelectorAll('.question .art, .choice svg.label, .titlebar svg.title-art')].map((el) => el.closest('[aria-hidden="true"]') !== null),
            hiddenTexts: [...s.querySelectorAll('.question > .visually-hidden, .choice > .visually-hidden, .titlebar .visually-hidden')].length,
            // The choices are one piece each: no box inside, the glyph inline in the link.
            keys: s.querySelectorAll('.choice .key').length,
            glyphs: [...s.querySelectorAll('.choice')].map((a) => [...a.querySelectorAll('.glyph')].filter((g) => g.parentElement === a).length),
          };
        });
        assert.equal(r.headingTag, 'H2');
        assert.ok(r.inDialogue, 'the heading is the dialogue’s question');
        assert.equal(r.question.toLowerCase(), t.question.toLowerCase());
        assert.equal(r.lead, t.lead);
        assert.equal(r.title, t.app);
        assert.equal(r.titleHidden, 'true', 'the window title is decorative');
        assert.equal(r.sceneRole, 'img');
        assert.ok(r.sceneLabel && r.sceneLabel.length > 20, 'the room is described');
        assert.equal(r.portraitHidden, 'true', 'the portrait repeats the room’s cat: decorative');
        assert.equal(r.buttons, 0, 'the window controls are ornaments, not fake buttons');
        assert.ok(r.highlight && t.question.toLowerCase().endsWith(r.highlight.toLowerCase()), 'the accent run is the highlighted reply');
        assert.equal(r.drawnWords.toLowerCase(), t.question.toLowerCase(), 'the question is drawn word by word in the pixel font');
        assert.ok(r.drawings.length === 4 && r.drawings.every(Boolean), 'the drawings (question, two labels, title) are hidden from assistive technology');
        assert.equal(r.hiddenTexts, 4, 'the real text sits beside each drawing');
        assert.equal(r.keys, 0, 'no box inside a choice');
        assert.deepEqual(r.glyphs, [1, 1], 'each choice carries its glyph inline');
        const choices = await readChoices(page);
        assert.deepEqual(choices.map(({ label, href }) => [label, href]), [[t.choices[0], PORTFOLIO.contact], [t.choices[1], `${PORTFOLIO.home}/`]]);
        assert.deepEqual(choices.map((c) => [c.whiteFace, c.cursor]), [[false, true], [true, false]], 'Contact opens with a purple primary and white Portfolio choice');
        assert.notEqual(await page.evaluate(() => document.activeElement?.closest('#contato')), true, 'nothing takes focus on arrival');
        assert.deepEqual(errors, []);
      } finally {
        await close();
      }
    });

    test('keyboard: Tab reaches the choices, arrows move between them, Tab leaves, Enter follows the link', async () => {
      const { page, errors, close } = await open(browser, lang);
      try {
        await showContact(page);
        // The last focusable element before the dialogue's choices is the in-page content above it; start from the primary's predecessor.
        await page.evaluate(() => {
          const probe = document.createElement('button');
          probe.id = 'probe';
          document.querySelector('#contato [data-choices]').before(probe);
          probe.focus();
        });
        await page.keyboard.press('Tab');
        await page.evaluate(() => document.getElementById('probe').remove());
        let c = await readChoices(page);
        assert.ok(c[0].focused, 'Tab lands on the primary choice');
        assert.ok(c[0].outline && c[0].whiteFace && c[0].cursor, 'the focused action has a visible outline and face');

        await page.keyboard.press('ArrowDown');
        c = await readChoices(page);
        assert.ok(c[1].focused, 'ArrowDown moves to the second choice');
        assert.ok(c[1].outline && c[1].whiteFace && c[1].cursor, 'the selection follows the focus');
        assert.ok(!c[0].whiteFace && !c[0].cursor, 'the primary returns to its resting face');

        await page.keyboard.press('ArrowDown');
        assert.ok((await readChoices(page))[0].focused, 'ArrowDown wraps to the first');
        await page.keyboard.press('ArrowUp');
        assert.ok((await readChoices(page))[1].focused, 'ArrowUp wraps to the last');
        await page.keyboard.press('ArrowLeft');
        assert.ok((await readChoices(page))[0].focused, 'ArrowLeft moves back');

        // Focus is not trapped: Tab past the second choice leaves the group.
        await page.keyboard.press('ArrowRight');
        await page.keyboard.press('Tab');
        assert.equal(await page.evaluate(() => Boolean(document.activeElement?.closest('[data-choices]'))), false, 'Tab leaves the choices');

        // Arrows elsewhere are not taken: the page still scrolls.
        await page.evaluate(() => document.activeElement?.blur());
        const prevented = await page.evaluate(() => {
          const event = new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true });
          document.body.dispatchEvent(event);
          return event.defaultPrevented;
        });
        assert.equal(prevented, false, 'arrow keys outside the choices are left alone');

        // Enter on a focused choice is a native link activation.
        await showContact(page);
        await page.focus('#contato [data-choices] a.choice--primary');
        await Promise.all([page.waitForURL(PORTFOLIO.contact), page.keyboard.press('Enter')]);
        assert.equal(page.url(), PORTFOLIO.contact);
        assert.deepEqual(errors, []);
      } finally {
        await close();
      }
    });

    test('pointer: hovering a choice selects it; a click follows it', async () => {
      const { page, close } = await open(browser, lang, 'dashboard-bling', { width: 1366, height: 768 });
      try {
        await showContact(page);
        await page.hover('#contato [data-choices] li:nth-child(2) a');
        const c = await readChoices(page);
        assert.deepEqual(c.map((x) => [x.whiteFace, x.cursor]), [[false, false], [true, true]], 'the hover cursor follows the white Portfolio choice');
        await Promise.all([page.waitForURL(`${PORTFOLIO.home}/`), page.click('#contato [data-choices] li:nth-child(2) a')]);
      } finally {
        await close();
      }
    });
  });
}

describe('Contact art: sprites, reduced motion, monitor', () => {
  let browser;
  before(async () => (browser = await launchBrowser()));
  after(async () => browser?.close());

  test('animated: both sheets step through 4 whole frames on one 1.25 s loop, pixelated', async () => {
    const { page, errors, close } = await open(browser, 'pt', 'dashboard-bling', { reducedMotion: 'no-preference' });
    try {
      await showContact(page);
      for (let f = 0; f < 4; f++) {
        const [room, portrait] = await readSprites(page, f);
        assert.match(room.file, /^contact-room-idle-spritesheet\./);
        assert.match(portrait.file, /^contact-cat-portrait-idle-spritesheet\./);
        for (const sprite of [room, portrait]) {
          assert.ok(sprite.animated);
          assert.equal(sprite.duration, 1250);
          assert.equal(sprite.width, sprite.frame * 4, 'the sheet is four frames wide');
          assert.equal(sprite.offset + f * sprite.frame, 0, `frame ${f + 1} sits exactly in the window (offset ${sprite.offset})`);
        }
      }
      const { rendering } = await readScene(page);
      assert.ok(rendering.length === 2 && rendering.every((r) => r === 'pixelated'), 'room and portrait are pixelated');
      assert.deepEqual(errors, []);
    } finally {
      await close();
    }
  });

  test('reduced motion: the still frames, no animation, nothing moving', async () => {
    const { page, errors, close } = await open(browser, 'en', 'dashboard-bling', { reducedMotion: 'reduce' });
    try {
      await showContact(page);
      const [room, portrait] = await readSprites(page);
      assert.match(room.file, /^contact-room-static\./);
      assert.match(portrait.file, /^contact-cat-portrait-static\./);
      for (const sprite of [room, portrait]) {
        assert.equal(sprite.animated, false);
        assert.equal(sprite.width, sprite.frame, 'the still fills its frame');
        assert.equal(sprite.offset, 0);
      }
      const moving = await page.evaluate(() => document.querySelector('#contato').getAnimations({ subtree: true }).length);
      assert.equal(moving, 0, 'no animation in the section');
      assert.equal(await page.evaluate(() => document.querySelector('[data-dialogue]').dataset.state ?? null), null, 'no opening run');
      assert.deepEqual(errors, []);
    } finally {
      await close();
    }
  });

  test('first arrival: the dialogue opens when it scrolls in, and its choices work throughout', async () => {
    const { page, errors, close } = await open(browser, 'pt', 'dashboard-bling', { reducedMotion: 'no-preference' });
    try {
      assert.equal(await page.evaluate(() => document.querySelector('[data-dialogue]').dataset.state), 'idle');
      await showContact(page);
      await page.waitForFunction(() => document.querySelector('[data-dialogue]').dataset.state === 'open');
      await page.waitForFunction(() => getComputedStyle(document.querySelector('#contato .choices')).opacity === '1');
      assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('#contato .choices')).pointerEvents), 'auto');
      assert.deepEqual(errors, []);
    } finally {
      await close();
    }
  });

  for (const [width, height] of [[1440, 900], [1366, 768], [375, 812], [320, 568]]) {
    test(`Dashboard Bling's hero image sits on the monitor's screen at ${width}x${height}`, async () => {
      const { page, close } = await open(browser, 'pt', 'dashboard-bling', { width, height });
      try {
        await showContact(page);
        const r = await readScene(page);
        assert.match(r.monitorSrc, /dashboard-screen/, 'the hero image, not a new screenshot');
        assert.notEqual(r.monitorRendering, 'pixelated', 'the image itself, smooth, not redrawn in pixels');
        assert.ok(r.monitorNatural[0] >= r.monitorBox.width, 'never upscaled');
        assert.equal(r.monitorFit, 'cover', 'close to the screen’s shape: it fills the screen');
        assert.ok(r.heroSources.includes(r.monitorSrc), 'the same file the hero loads (no second download)');
        const k = r.scene.width / ROOM.width;
        assert.ok(Math.abs(r.scene.height - ROOM.height * k) < 0.5, 'the room keeps 16:9');
        const near = (a, b, what) => assert.ok(Math.abs(a - b) <= 0.5, `${what}: ${a.toFixed(2)} vs ${b.toFixed(2)}`);
        near(r.monitor.left - r.scene.left, SCREEN.x * k, 'left');
        near(r.monitor.top - r.scene.top, SCREEN.y * k, 'top');
        near(r.monitor.width, SCREEN.width * k, 'width');
        near(r.monitor.height, SCREEN.height * k, 'height');
      } finally {
        await close();
      }
    });
  }

  test('a case with `monitor: false` keeps the screen blank (sample-case)', async () => {
    const { page, errors, close } = await open(browser, 'pt', 'sample-case');
    try {
      await showContact(page);
      const r = await readScene(page);
      assert.equal(r.monitor, null);
      assert.ok(r.scene.width > 0);
      assert.deepEqual(errors, []);
    } finally {
      await close();
    }
  });

  test('a case-picked monitor image of another shape is shown whole and centred (sample-gallery-mixed)', async () => {
    const { page, errors, close } = await open(browser, 'en', 'sample-gallery-mixed');
    try {
      await showContact(page);
      const r = await readScene(page);
      assert.match(r.monitorSrc, /mixed-phone/);
      const k = r.scene.width / ROOM.width;
      assert.equal(r.monitorFit, 'contain', 'far from the screen’s shape: shown whole');
      assert.notEqual(r.monitorRendering, 'pixelated');
      const near = (a, b) => Math.abs(a - b) <= 0.5;
      assert.ok(near(r.monitor.left - r.scene.left, SCREEN.x * k) && near(r.monitor.width, SCREEN.width * k) && near(r.monitor.height, SCREEN.height * k), 'set into the screen’s rectangle');
      assert.deepEqual(errors, []);
    } finally {
      await close();
    }
  });
});

describe('Contact layout', () => {
  let browser;
  before(async () => (browser = await launchBrowser()));
  after(async () => browser?.close());

  for (const [width, height, room] of SCALES) {
    for (const lang of ['pt', 'en']) {
      test(`${lang} at ${width}x${height}: room ${room ? `${room / ROOM.width}×` : 'follows the width'}, dialogue, footer, no overflow`, async () => {
        const { page, errors, close } = await open(browser, lang, 'dashboard-bling', { width, height });
        try {
          await showContact(page);
          const r = await readScene(page);
          if (room) assert.equal(r.scene.width, room, 'a whole multiple of the 320px frame');
          else assert.ok(r.scene.width < ROOM.width && r.scene.width > 250, `narrower than one frame: follows the width (${r.scene.width})`);
          assert.ok(r.app.left >= 0 && r.app.right <= width, 'the window is inside the screen');
          assert.equal(r.portrait.width, room === 960 ? 192 : 96, 'the portrait at a whole scale: 2× in the widest window, else 1×');
          assert.ok(r.portrait.top < r.scene.bottom && r.portrait.top > r.scene.bottom - 0.25 * r.scene.height, 'the portrait card rises into the room’s lower edge only');
          if (r.monitor) assert.ok(r.portrait.top > r.monitor.bottom, '…below the monitor');
          assert.equal(r.highlightClip, 'none', 'the highlight is never clipped (a wrapped piece would vanish)');
          assert.ok(r.units.every((u) => Number.isInteger(u) && u >= 2), `pixel type at whole units (${[...new Set(r.units)]})`);
          assert.ok(r.wordsInside, 'the question wraps between words inside the box');
          const c = await readChoices(page);
          assert.ok(c.every((x) => x.height >= 44), 'touch-sized choices');
          if (width < 640) {
            assert.ok(c[1].top > c[0].top && c[1].left === c[0].left, 'phones: the choices stack');
            const right = await page.locator('#contato .choices').evaluate((choices) => choices.getBoundingClientRect().right);
            assert.ok(c.every((choice) => choice.left + choice.width <= right + 0.5), 'stacked choices fit inside the dialogue');
          }
          const footer = await page.evaluate(() =>
            [...document.querySelectorAll('.site-footer nav a')].map((a) => [a.textContent.trim(), a.href]),
          );
          assert.deepEqual(footer, [['GitHub', FOOTER.GitHub], ['LinkedIn', FOOTER.LinkedIn], [DIALOGUE[lang].portfolio, `${PORTFOLIO.home}/`]]);
          const ending = await page.evaluate(() => ({
            marks: [...document.querySelectorAll('.site-footer nav a')].map((a) => a.querySelectorAll('svg.pixel-icon[aria-hidden="true"]').length),
            signature: [...document.querySelectorAll('.site-footer .copyright img.mark')].map((img) => ({
              file: img.currentSrc.split('/').pop(),
              alt: img.getAttribute('alt'),
              natural: [img.naturalWidth, img.naturalHeight],
              shown: [img.getBoundingClientRect().width, img.getBoundingClientRect().height],
              rendering: getComputedStyle(img).imageRendering,
            })),
            wallpaper: [document.querySelector('#contato .atmos'), document.querySelector('.results .drift'), document.querySelector('.site-footer')]
              .filter(Boolean)
              .flatMap((el) => [el, ...el.querySelectorAll('*')])
              .flatMap((el) => [getComputedStyle(el).backgroundImage, getComputedStyle(el, '::before').backgroundImage])
              .filter((bg) => /pattern-code-ghost/.test(bg)).length,
          }));
          assert.deepEqual(ending.marks, [1, 1, 1], 'one pixel mark per footer link');
          assert.equal(ending.signature.length, 1, 'the signature’s mark');
          const [mark] = ending.signature;
          assert.match(mark.file, /^project-pages-cat-outline-28x30\.[\w-]+\.png$/, 'the Cat 05 brand mark (violet outline, for dark grounds)');
          assert.equal(mark.alt, '', 'decorative beside the signature');
          assert.deepEqual(mark.natural, [28, 30], 'loaded: one file pixel per art pixel');
          assert.deepEqual(mark.shown, [28, 30], 'shown 1:1');
          assert.equal(mark.rendering, 'pixelated');
          assert.equal(ending.wallpaper, 0, 'no </> wallpaper behind the ending');
          assert.equal(await overflowX(page), 0, 'no horizontal overflow');
          assert.deepEqual(errors, []);
        } finally {
          await close();
        }
      });
    }
  }

  for (const [width, height] of FITS) {
    for (const lang of ['pt', 'en']) {
      test(`${lang} at ${width}x${height}: the window fits below the header`, async () => {
        const { page, close } = await open(browser, lang, 'dashboard-bling', { width, height });
        try {
          await showContact(page);
          const m = await page.evaluate(() => {
            const header = document.querySelector('.site-header').getBoundingClientRect().height;
            const app = document.querySelector('#contato .app').getBoundingClientRect();
            return { header, top: app.top, bottom: app.bottom };
          });
          assert.ok(m.top >= m.header, `the window starts below the header (${Math.round(m.top)} ≥ ${Math.round(m.header)})`);
          assert.ok(m.bottom <= height, `the window ends on screen (${Math.round(m.bottom)} ≤ ${height})`);
        } finally {
          await close();
        }
      });
    }
  }
});


/** Clicks the page's own Contact link (the header's; on phones, the menu's) and waits for the landing. */
async function clickContact(page) {
  const header = page.locator('.site-header a.contact');
  if (await header.isVisible()) await header.click();
  else {
    await page.locator('.menu-toggle').click();
    await page.locator('#site-menu a.btn').click();
  }
  await settleScroll(page);
}

/** The final screen as the visitor sees it: header, window (with its ring and print), footer, backdrop. */
const readFinal = (page) =>
  page.evaluate(() => {
    const box = (el) => el.getBoundingClientRect();
    const app = box(document.querySelector('#contato .app'));
    const section = box(document.getElementById('contato'));
    const footer = document.querySelector('.site-footer');
    const city = document.querySelector('#contato .city');
    const c = city && box(city);
    return {
      hash: location.hash,
      headerBottom: box(document.querySelector('.site-header')).bottom,
      windowTop: app.top - 4,
      windowBottom: app.bottom + 10,
      sectionBottom: section.bottom,
      footerTop: box(footer).top,
      footerBottom: box(footer).bottom,
      footerBg: getComputedStyle(footer).backgroundColor,
      links: [...footer.querySelectorAll('a')].map((a) => box(a)).map((r) => [r.top, r.bottom]),
      city: c && {
        width: c.width,
        height: c.height,
        left: c.left,
        bottom: c.bottom,
        rendering: getComputedStyle(city).imageRendering,
        mask: getComputedStyle(city).maskImage,
        hidden: city.closest('[aria-hidden="true"]') !== null,
        alt: city.getAttribute('alt'),
        layerEvents: getComputedStyle(city.parentElement).pointerEvents,
        file: city.currentSrc.split('/').pop(),
      },
      scrollY,
      maxScroll: document.documentElement.scrollHeight - innerHeight,
    };
  });

describe('Contact: the final screen', () => {
  let browser;
  before(async () => (browser = await launchBrowser()));
  after(async () => browser?.close());

  for (const [width, height, shared] of FINAL) {
    for (const lang of ['pt', 'en']) {
      test(`${lang} at ${width}x${height}: the Contact link lands on ${shared ? 'the window and the footer in one view' : 'the whole window, the footer a scroll further'}`, async () => {
        const { page, errors, close } = await open(browser, lang, 'dashboard-bling', { width, height });
        try {
          await clickContact(page);
          const m = await readFinal(page);
          assert.equal(m.hash, '#contato');
          assert.ok(m.windowTop >= m.headerBottom, `the header never covers the window (${m.windowTop} ≥ ${m.headerBottom})`);
          // Sub-pixel positions of the page above can leave the landing up to 1px off.
          const px = 1;
          if (width >= 375) assert.ok(m.windowBottom <= height + px, `the window is whole on screen (${m.windowBottom} ≤ ${height})`);
          if (shared) {
            assert.ok(m.footerBottom <= height + px && m.links.every(([top, bottom]) => top >= 0 && bottom <= height + px), `the footer and its links share the view (${m.footerBottom} ≤ ${height})`);
            assert.ok(m.scrollY >= m.maxScroll - px, 'the page ends there: the final screen');
          } else {
            assert.ok(m.footerTop > height - px, 'the footer is below the view');
            await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
            await settleScroll(page);
            const end = await readFinal(page);
            assert.ok(end.links.every(([top, bottom]) => top >= 0 && bottom <= height + px), 'one scroll on, the footer links are in view');
          }
          assert.ok(Math.abs(m.footerTop - m.sectionBottom) < 0.5, 'the footer follows the section with no gap');
          assert.equal(m.footerBg, 'rgb(0, 0, 0)', 'the footer is black');
          assert.equal(await overflowX(page), 0, 'no horizontal overflow');
          assert.deepEqual(errors, []);
        } finally {
          await close();
        }
      });
    }

    test(`at ${width}x${height}: the skyline stands on the footer at whole art pixels, decorative`, async () => {
      const { page, errors, close } = await open(browser, 'pt', 'dashboard-bling', { width, height });
      try {
        await clickContact(page);
        await page.waitForFunction(() => document.querySelector('#contato .city')?.complete);
        const { city, footerTop } = await readFinal(page);
        assert.match(city.file, /^contact-01-skyline\.[\w-]+\.png$/, 'the approved artwork, as is (the build only adds a content hash)');
        const k = city.width / CITY.unit;
        assert.ok(Number.isInteger(k) && city.width >= Math.min(width, CITY.max) && city.width - CITY.unit < width, `the smallest whole multiple of its 480px grid that covers the width (${city.width})`);
        assert.equal(city.height, (city.width * 9) / 16, 'never stretched');
        assert.ok(Number.isInteger(city.left) && Math.abs(city.left + city.width / 2 - width / 2) <= 0.5, 'centred at a whole pixel');
        assert.ok(Math.abs(city.bottom - footerTop) <= 1.5, `its base stands on the footer's top edge (${city.bottom} vs ${footerTop})`);
        assert.equal(city.rendering, 'pixelated');
        assert.match(city.mask, /linear-gradient/, 'faded into black at its ends');
        assert.ok(city.hidden && city.alt === '', 'decorative: hidden from assistive technology');
        assert.equal(city.layerEvents, 'none', 'the backdrop never takes a click');
        assert.deepEqual(errors, []);
      } finally {
        await close();
      }
    });
  }

  /*
   * The ending's background as rendered: one pixel column in the left gutter (clear of all content),
   * from just above the Results → Contact seam to the footer. Results ends on the haze, Contact
   * starts on it and never drops back towards black (the old dark band under the seam) until the
   * skyline, which settles into the black footer.
   */
  for (const [width, height] of [[320, 568], [375, 812], [1366, 768], [1440, 900], [1920, 1080]]) {
    test(`at ${width}x${height}: Results flows into Contact with no dark band, and Contact into the black footer`, async () => {
      const { page, errors, close } = await open(browser, 'pt', 'dashboard-bling', { width, height });
      try {
        await clickContact(page);
        await page.waitForFunction(() => document.querySelector('#contato .city')?.complete);
        await page.evaluate(() => window.scrollTo(0, 0));
        await settleScroll(page);
        const at = await page.evaluate(() => {
          const top = (el) => el.getBoundingClientRect().top + scrollY;
          const contact = document.getElementById('contato');
          return { seam: top(contact), bottom: top(contact) + contact.offsetHeight, footer: top(document.querySelector('.site-footer')) };
        });
        const from = Math.floor(at.seam) - 40;
        const png = await page.screenshot({ fullPage: true, clip: { x: 0, y: from, width: 4, height: Math.ceil(at.footer) + 4 - from } });
        const column = await page.evaluate(async (b64) => {
          const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${b64}`)).blob());
          const ctx = new OffscreenCanvas(bitmap.width, bitmap.height).getContext('2d');
          ctx.drawImage(bitmap, 0, 0);
          const d = ctx.getImageData(2, 0, 1, bitmap.height).data;
          return Array.from({ length: bitmap.height }, (_, y) => [d[y * 4], d[y * 4 + 1], d[y * 4 + 2]]);
        }, png.toString('base64'));
        const px = (pageY) => column[Math.round(pageY) - from];
        const seam = Math.round(at.seam);
        const [above, below] = [px(seam - 3), px(seam + 3)];
        assert.ok(below[2] >= 8, `Contact starts on the violet haze, not black (${below})`);
        assert.ok(Math.abs(above[2] - below[2]) <= 2 && Math.abs(above[0] - below[0]) <= 2, `no step at the seam (${above} → ${below})`);
        // Down to where the haze hands over to the skyline's lower sky (140px above the section's bottom).
        let darkest = { y: seam, c: below };
        for (let y = seam + 3; y < at.bottom - 140; y++) if (px(y)[2] < darkest.c[2]) darkest = { y, c: px(y) };
        assert.ok(darkest.c[2] >= below[2] - 2, `no darker band below the seam (${darkest.c} at ${Math.round(darkest.y - seam)}px)`);
        assert.ok(Math.max(...px(at.footer - 1)) <= 16, `the skyline settles into black at the footer (${px(at.footer - 1)})`);
        assert.deepEqual(px(at.footer + 2), [0, 0, 0], 'the footer is black');
        assert.deepEqual(errors, []);
      } finally {
        await close();
      }
    });
  }

  test('with motion (Lenis): the Contact link lands on the final screen; Back returns to the top', async () => {
    const { page, errors, close } = await open(browser, 'pt', 'dashboard-bling', { width: 1366, height: 768, reducedMotion: 'no-preference' });
    try {
      await clickContact(page);
      const m = await readFinal(page);
      assert.equal(m.hash, '#contato');
      assert.ok(m.windowTop >= m.headerBottom && m.footerBottom <= 768 + 1, 'window and footer in one view');
      await page.goBack();
      await settleScroll(page);
      assert.equal(await page.evaluate(() => location.hash), '');
      assert.ok((await page.evaluate(() => scrollY)) < 10, 'Back restores the position before the jump');
      await page.goForward();
      await settleScroll(page);
      assert.equal(await page.evaluate(() => location.hash), '#contato');
      assert.deepEqual(errors, []);
    } finally {
      await close();
    }
  });

  test('keyboard: from the last choice, Tab reaches the footer links in order, each with a visible focus', async () => {
    const { page, errors, close } = await open(browser, 'en', 'dashboard-bling', { width: 1440, height: 900 });
    try {
      await clickContact(page);
      await page.locator('#contato .choice').nth(1).focus();
      const reached = [];
      for (let i = 0; i < 3; i++) {
        await page.keyboard.press('Tab');
        reached.push(
          await page.evaluate(() => {
            const a = document.activeElement;
            const style = getComputedStyle(a);
            return [a.closest('.site-footer') ? a.textContent.trim() : null, style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0];
          }),
        );
      }
      assert.deepEqual(reached, [['GitHub', true], ['LinkedIn', true], ['Portfolio', true]]);
      assert.deepEqual(errors, []);
    } finally {
      await close();
    }
  });
});
