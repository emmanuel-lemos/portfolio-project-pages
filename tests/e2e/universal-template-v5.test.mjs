import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { BASE_URL, idle, launchBrowser } from './support.mjs';
import { assertEmphasis, assertOverlay, galleryGeometry, VIEWPORTS } from './gallery-geometry.mjs';

const evidence = process.env.V5_EVIDENCE_DIR;
let browser;
before(async () => {
  browser = await launchBrowser();
  if (evidence) await mkdir(evidence, { recursive: true });
});
after(async () => browser?.close());

const headings = (page) => page.evaluate(() => {
  const firstCharacter = (element) => {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const start = walker.currentNode.textContent.search(/\S/);
      if (start < 0) continue;
      const range = document.createRange();
      range.setStart(walker.currentNode, start);
      range.setEnd(walker.currentNode, start + 1);
      return range.getBoundingClientRect();
    }
  };
  const measurements = [...document.querySelectorAll('main :is(h1,h2):has(.line)')].map((heading) => {
    const lines = [...heading.querySelectorAll('.line')];
    const starts = lines.map((line) => {
      const glyph = line.querySelector('.word svg')?.getBoundingClientRect() ?? firstCharacter(line);
      return glyph.left;
    });
    const wrapped = heading.classList.contains('headline') && lines.some((line) => {
      const range = document.createRange();
      const rows = new Set();
      const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        if (!walker.currentNode.textContent.trim()) continue;
        range.selectNodeContents(walker.currentNode);
        for (const { width, top } of range.getClientRects()) {
          if (width > 0) rows.add(Math.round(top));
        }
      }
      return rows.size > 1;
    });
    return { id: heading.id, spread: Math.max(...starts) - Math.min(...starts), wrapped };
  });
  const accents = [...document.querySelectorAll('main :is(h1,h2) .heading-highlight')].map((accent) => {
    const style = getComputedStyle(accent);
    const bounds = accent.getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(accent);
    const text = accent.querySelector('svg')?.getBoundingClientRect() ?? range.getBoundingClientRect();
    const edge = getComputedStyle(accent, '::after');
    const backing = getComputedStyle(accent, '::before');
    return {
      heading: accent.closest('h1,h2').id,
      fits: bounds.width > 0 && text.width > 0 && text.left >= bounds.left - 1 && text.right <= bounds.right + 1,
      color: style.color,
      background: style.backgroundColor,
      fill: edge.backgroundColor,
      stepped: edge.clipPath.startsWith('polygon('),
      clean: edge.backgroundImage === 'none' && edge.maskImage === 'none'
        && edge.boxShadow === 'none' && edge.filter === 'none'
        && getComputedStyle(accent.querySelector('svg') ?? accent).filter === 'none',
      decorative: edge.pointerEvents === 'none',
      before: backing.content,
      after: edge.content,
    };
  });
  return { measurements, accents, overflow: document.documentElement.scrollWidth - innerWidth };
});

async function assertProtectedWindows(page, selectors) {
  for (const selector of selectors) {
    const windows = page.locator(selector);
    assert.ok(await windows.count(), selector);
    assert.ok(await windows.evaluateAll((elements) => elements.every((element) => {
      const style = getComputedStyle(element);
      return !element.matches('.heading-highlight, .pixel-frame')
        && style.borderTopWidth === '2px'
        && getComputedStyle(element, '::before').content === 'none'
        && getComputedStyle(element, '::after').content === 'none';
    })), selector);
  }
}

async function assertProtectedActions(page, slug) {
  const actions = page.locator('.hero .cta, #resumo .links a, #arquitetura a.repo, #contato .choice');
  assert.equal(await actions.count(), 6);
  assert.ok(await actions.evaluateAll((links) => links.every((link) =>
    !link.matches('.heading-highlight, .heading-highlight--violet, .pixel-frame')
      && !link.querySelector('.heading-highlight')
      && getComputedStyle(link, '::after').backgroundImage === 'none')));

  const hero = page.locator('.hero .cta');
  const print = (link) => link.evaluate((element) => getComputedStyle(element, '::after').backgroundColor);
  assert.equal(await hero.getAttribute('href'), '#resumo');
  assert.equal(await print(hero), 'rgb(255, 255, 255)');
  assert.ok(await hero.evaluate((element) => {
    const bounds = element.getBoundingClientRect();
    const key = element.querySelector('.cta-key');
    const arrow = key.getBoundingClientRect();
    return bounds.height === 60 && arrow.width === 48 && bounds.right - arrow.right === 6
      && getComputedStyle(key).backgroundColor === 'rgb(0, 0, 0)';
  }));
  await hero.hover();
  assert.equal(await print(hero), 'rgb(146, 3, 221)');
  await page.mouse.move(0, 0);
  await page.keyboard.press('Tab');
  await hero.focus();
  assert.ok(await hero.evaluate((element) => element.matches(':focus-visible')));
  assert.equal(await print(hero), 'rgb(146, 3, 221)');

  const summary = page.locator('#resumo .links a');
  assert.match(await summary.first().getAttribute('class'), /btn--primary/);
  assert.match(await summary.last().getAttribute('class'), /btn--ghost/);
  if (slug === 'fabrica-ecommerce') {
    const manual = 'https://www.behance.net/gallery/253799561/Manual-do-Bling-ERP-Demo';
    assert.equal(await summary.last().getAttribute('href'), manual);
    assert.equal(await summary.last().getAttribute('target'), '_blank');
    assert.equal(await page.locator('#arquitetura a.repo').getAttribute('href'), manual);
  }

  const contact = page.locator('#contato .choice');
  assert.match(await contact.first().getAttribute('class'), /choice--primary/);
  assert.equal(await contact.first().getAttribute('href'), 'https://emmanuellemos.dev/#contact');
  assert.equal(await contact.last().getAttribute('href'), 'https://emmanuellemos.dev');
  const readContactFaces = () => contact.evaluateAll((buttons) => buttons.map((button) => {
    const face = getComputedStyle(button, '::before');
    const print = getComputedStyle(button, '::after');
    return {
      face: face.backgroundColor,
      text: getComputedStyle(button).color,
      glyph: getComputedStyle(button.querySelector('.glyph')).color,
      print: print.backgroundColor,
      shape: face.clipPath.startsWith('polygon(') && face.clipPath === print.clipPath,
      offset: parseFloat(print.translate),
      plain: print.backgroundImage === 'none' && print.maskImage === 'none',
    };
  }));
  assert.deepEqual(await readContactFaces(), [
    { face: 'rgb(146, 3, 221)', text: 'rgb(255, 255, 255)', glyph: 'rgb(255, 255, 255)', print: 'rgb(255, 255, 255)', shape: true, offset: 4, plain: true },
    { face: 'rgb(255, 255, 255)', text: 'rgb(0, 0, 0)', glyph: 'rgb(146, 3, 221)', print: 'rgb(146, 3, 221)', shape: true, offset: 4, plain: true },
  ]);
  await contact.last().hover();
  assert.equal((await readContactFaces())[1].face, 'rgb(255, 255, 255)');
  assert.ok(await contact.last().locator('.cursor').isVisible());
  assert.ok(await page.locator('#contato .app').evaluate((app) => {
    const style = getComputedStyle(app);
    const portrait = getComputedStyle(app.querySelector('.portrait'));
    const dialogue = getComputedStyle(app.querySelector('.message'), '::before');
    return style.outlineWidth === '4px' && style.boxShadow.includes('10px 10px')
      && portrait.borderTopWidth === '2px' && portrait.boxShadow.includes('6px 6px')
      && dialogue.clipPath.startsWith('polygon(') && dialogue.backgroundImage === 'none';
  }));
}

for (const slug of ['fabrica-ecommerce', 'dashboard-bling']) {
  for (const locale of ['pt', 'en']) {
    test(slug + ' ' + locale + ' shared template geometry and artwork', async () => {
      const context = await browser.newContext({ reducedMotion: 'reduce' });
      try {
        const page = await context.newPage();
        const prefix = locale === 'en' ? '/en' : '';
        assert.equal((await page.goto(BASE_URL + prefix + '/projects/' + slug)).status(), 200);
        await page.evaluate(() => document.fonts.ready);
        await page.locator('[data-tiles][data-tiled]').waitFor();
        const name = slug + '-' + locale;
        const capture = (selector, suffix) => evidence && page.locator(selector).screenshot({
          path: join(evidence, name + '-' + suffix + '.png'),
          animations: 'disabled',
        });
        const matrix = [];
        for (const [width, height] of VIEWPORTS) {
          await page.setViewportSize({ width, height });
          await page.mouse.move(0, 0);
          await idle(page);
          const geometry = await headings(page);
          assert.ok(geometry.measurements.length >= 8);
          for (const heading of geometry.measurements) {
            assert.equal(heading.wrapped, false, JSON.stringify({ width, heading }));
            if (heading.id !== 'implementacao-title') {
              assert.ok(heading.spread < 0.5, JSON.stringify({ width, heading }));
            }
          }
          assert.equal(await page.locator('#implementacao h2').evaluate((title) => getComputedStyle(title).textAlign), 'center');
          assert.equal(new Set(geometry.accents.map(({ heading }) => heading)).size, 8);
          for (const accent of geometry.accents) {
            assert.ok(accent.fits, JSON.stringify({ width, accent }));
            assert.equal(accent.color, 'rgb(255, 255, 255)');
            if (accent.heading === 'problema-title') {
              assert.equal(accent.background, 'rgb(0, 0, 0)');
              assert.equal(accent.before, 'none');
              assert.equal(accent.after, 'none');
              continue;
            }
            assert.equal(accent.fill, 'rgb(146, 3, 221)');
            assert.ok(accent.stepped && accent.clean && accent.decorative, JSON.stringify(accent));
            assert.equal(accent.before, 'none');
            assert.equal(accent.background, 'rgba(0, 0, 0, 0)');
          }
          assert.equal(geometry.overflow, 0);
          if (evidence) {
            await page.locator('.hero h1').scrollIntoViewIfNeeded();
            const clip = await page.locator('.hero h1').evaluate((title) => {
              const box = title.getBoundingClientRect();
              const x = Math.max(0, box.left - 48);
              return { x, y: box.top + scrollY - 4, width: Math.min(innerWidth, box.right + 48) - x, height: box.height + 10 };
            });
            await page.screenshot({ clip, path: join(evidence, name + '-' + width + '-hero.png'), animations: 'disabled' });
          }
          const first = page.locator('[data-shot]').first();
          await first.scrollIntoViewIfNeeded();
          const normal = await galleryGeometry(page);
          const scale = [];
          for (const tile of [normal.windows[0], normal.windows.at(-1)]) {
            const target = page.locator('[data-shot="' + tile.id + '"]');
            // Keep the pointer target clear of the sticky header before measuring viewport coordinates.
            await target.evaluate(button => button.scrollIntoView({ block: 'center', behavior: 'instant' }));
            await idle(page);
            const before = await galleryGeometry(page);
            await target.hover();
            const after = await galleryGeometry(page);
            scale.push({
              id: tile.id, factor: assertEmphasis(before, after, tile.id),
              desktopBefore: [before.desktop.width, before.desktop.height],
              desktopAfter: [after.desktop.width, after.desktop.height], overflow: after.scroll,
            });
            await page.mouse.move(0, 0);
          }
          matrix.push({ width, height, ...geometry, scale });
        }

        await page.setViewportSize({ width: 1440, height: 900 });
        await idle(page);
        await assertProtectedActions(page, slug);
        await assertProtectedWindows(page, [
          '.hero .viewer', '.hero .log', '#resumo aside', '[data-pipeline]',
          '#implementacao .popup', '#resultados .monitor', '#contato .app', '[data-tiles] .shot',
        ]);
        const brands = page.locator('[data-pipeline] [data-technology-icon]');
        assert.deepEqual(await brands.evaluateAll((icons) => icons.map((icon) => icon.dataset.technologyIcon)),
          slug === 'fabrica-ecommerce' ? ['bling', 'figma', 'tray', 'html', 'css', 'javascript', 'storefront'] : ['bling', 'playwright', 'python', 'sheets', 'looker']);
        for (const logo of await brands.all()) {
          const artwork = await logo.evaluate((icon) => ({
            palette: icon.dataset.palette,
            crisp: icon.getAttribute('shape-rendering'),
            paths: [...icon.querySelectorAll('path')].every((path) => {
              const sample = document.createElement('span');
              sample.style.color = path.style.getPropertyValue('--brand');
              icon.parentElement.append(sample);
              const expected = getComputedStyle(sample).color;
              sample.remove();
              return path.getAttribute('d').length > 0 && getComputedStyle(path).fill === expected;
            }),
          }));
          assert.deepEqual(artwork, { palette: 'brand', crisp: 'crispEdges', paths: true });
        }
        const tabs = page.getByRole('tablist').locator('[role="tab"]');
        await tabs.last().click();
        assert.equal(await tabs.last().getAttribute('aria-selected'), 'true');
        assert.equal(await tabs.last().evaluate((tab) => getComputedStyle(tab).borderColor), 'rgb(255, 255, 255)');
        await capture('[data-pipeline]', 'architecture');

        const implementation = page.locator('#implementacao .socket [data-pixel-icon]');
        assert.deepEqual(await implementation.evaluateAll((icons) => icons.map((icon) => icon.dataset.pixelIcon)),
          slug === 'fabrica-ecommerce' ? ['product-record', 'theme-brush', 'catalog', 'manual'] : ['access-key', 'processing', 'mail-inbox', 'dashboard']);
        assert.ok(await implementation.evaluateAll((icons) => icons.every((icon) =>
          icon.getAttribute('viewBox') === '0 0 12 12' && icon.querySelector('path').getAttribute('d').length > 0)));
        await capture('#implementacao', 'implementation');

        const shot = page.locator('[data-shot]').first();
        if (evidence && locale === 'pt') {
          await capture('[data-gallery]', 'gallery-normal');
          await shot.hover();
          await capture('[data-gallery]', 'gallery-hover');
        }
        await shot.click();
        assertOverlay(await galleryGeometry(page), 'max');
        await assertProtectedWindows(page, ['[data-inspection] .capture', '[data-capture-details]']);
        assert.equal(await page.locator('[data-capture-details] [data-description]').textContent(), await shot.getAttribute('data-description'));
        if (locale === 'pt') await capture('[data-gallery]', 'gallery-max');
        if (evidence) await writeFile(join(evidence, name + '-geometry.json'), JSON.stringify(matrix, null, 2) + '\n');
      } finally {
        await context.close();
      }
    });
  }
}
