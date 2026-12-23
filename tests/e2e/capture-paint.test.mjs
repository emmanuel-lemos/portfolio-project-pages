import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { BASE_URL, launchBrowser, watchErrors } from './support.mjs';
import { VIEWPORTS } from './gallery-geometry.mjs';

describe('Retro desktop document tools', () => {
  let browser;
  before(async () => { browser = await launchBrowser(); });
  after(async () => { await browser?.close(); });
  // Every visit also fails on an uncaught exception or console error from the page.
  const visit = async (run, options = {}) => {
    const page = await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce',...options});
    const watch = watchErrors(page);
    try {
      await page.goto(BASE_URL + '/en/projects/fabrica-ecommerce#capturas');
      await run(page);
      assert.deepEqual(watch.errors, []);
    } finally { await page.close(); }
  };
  const launch = (p, id) => p.locator('.icons [data-launch="'+id+'"]').click();
  const command = async (p, menu, action) => {
    await p.getByRole('button',{name:menu,exact:true}).click();
    await p.locator('[data-command="'+action+'"]').click();
  };
  test('maximizing fits the same drawing to the available bed and restores its view', () => visit(async p => {
    await launch(p, 'paint');
    const canvas = p.locator('[data-paint] canvas');
    const maximize = p.locator('[data-window="paint"] [data-act="max"]');
    await canvas.click();
    const drawing = await canvas.evaluate(c => c.toDataURL());
    const original = await canvas.boundingBox();
    await maximize.click();
    const enlarged = await canvas.boundingBox();
    const bed = await p.locator('.paper-bed').boundingBox();
    assert.ok(enlarged.width > original.width && enlarged.height > original.height);
    assert.ok(Math.abs(enlarged.width - Math.min(bed.width - 12, (bed.height - 12) * 480 / 272)) < 2);
    assert.ok(Math.abs(enlarged.x + enlarged.width / 2 - bed.x - bed.width / 2) < 1);
    assert.ok(Math.abs(enlarged.y + enlarged.height / 2 - bed.y - bed.height / 2) < 1);
    await command(p, 'View', 'actual');
    assert.equal((await canvas.boundingBox()).width, 480);
    await command(p, 'View', 'fit');
    await maximize.click();
    assert.equal((await canvas.boundingBox()).width, original.width);
    assert.equal(await canvas.evaluate(c => c.toDataURL()), drawing);
  }));

  test('eight drawing tools, undo, local PNG, colors and window focus', () => visit(async p => {
    await launch(p,'paint');
    const canvas = p.locator('[data-paint] canvas');
    const pixels = () => canvas.evaluate(c=>c.toDataURL());
    const clean = await pixels();
    const pixel = (x,y) => canvas.evaluate((c,[x,y])=>[...c.getContext('2d').getImageData(x,y,1,1).data], [x,y]);
    const tool = id => p.locator('[data-tool="'+id+'"]').click();
    const stroke = async () => {
      const b = await canvas.boundingBox();
      await p.mouse.move(b.x+b.width*.25,b.y+b.height*.25);
      await p.mouse.down();
      await p.mouse.move(b.x+b.width*.6,b.y+b.height*.6,{steps:5});
      await p.mouse.up();
    };
    for (const id of ['pencil','brush','line','rect','ellipse']) {
      await tool(id);
      assert.equal(await p.locator('[data-tool="'+id+'"]').getAttribute('aria-pressed'),'true');
      await stroke();
      assert.notEqual(await pixels(),clean,id+' marks paper');
      await command(p,'Edit','undo');
      assert.equal(await pixels(),clean);
    }
    await p.locator('[data-ink="#ff6479"]').click();
    await tool('fill'); await canvas.click();
    assert.deepEqual(await pixel(0,0),[255,100,121,255]);
    await p.locator('[data-ink="#384f91"]').click();
    await tool('picker'); await canvas.click();
    assert.equal(await p.locator('[data-ink="#ff6479"]').getAttribute('aria-pressed'),'true');
    const filled = await pixels();
    await tool('eraser'); await stroke();
    const erased = await pixels(); assert.notEqual(erased,filled);
    const download = p.waitForEvent('download');
    await command(p,'File','export');
    const file = await download;
    assert.equal(file.suggestedFilename(),'portfolio-paint.png');
    const exported = await sharp(await file.path()).ensureAlpha().raw().toBuffer();
    assert.deepEqual(exported,await sharp(Buffer.from(erased.split(',')[1],'base64')).ensureAlpha().raw().toBuffer());
    await launch(p,'terminal');
    const input = p.locator('[data-console] textarea');
    await input.fill('<em>literal</em>'); await input.press('Enter');
    assert.equal(await p.locator('[role="log"] em').count(),0);
    assert.match(await p.locator('[data-console] [role="log"]').innerText(), /<em>literal<\/em>/);
    await p.locator('[data-task="paint"]').click();
    assert.equal(await pixels(),erased);
    await command(p,'Edit','undo');
    assert.equal(await pixels(),filled);
    await command(p,'File','new');
    assert.equal(await pixels(),clean);
    const menu = p.getByRole('button',{name:'View',exact:true});
    await menu.focus(); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown');
    await p.keyboard.press('Enter');
    assert.equal(await p.locator('[data-paint]').getAttribute('data-view'),'actual');
    await menu.click(); await p.keyboard.press('Escape');
    assert.equal(await menu.getAttribute('aria-expanded'),'false');
  }));

  /**
   * Where a press lands on the fixed 480×272 bitmap: the centre of the marked pixels, against the
   * pointer's position scaled from the canvas box. The pencil's 3px dot puts its centre within a
   * pixel and a half of the target, at any CSS scale.
   */
  const pressAt = async (p, positions, press) => {
    const canvas = p.locator('[data-paint] canvas');
    const results = [];
    for (const [fx, fy] of positions) {
      await command(p, 'Edit', 'clear');
      const b = await canvas.boundingBox();
      await press(b.x + b.width * fx, b.y + b.height * fy);
      results.push(await canvas.evaluate((c, [fx, fy]) => {
        const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
        const paper = [d[0], d[1], d[2]];
        let sx = 0, sy = 0, n = 0;
        for (let i = 0; i < d.length; i += 4) {
          if (d[i] === paper[0] && d[i + 1] === paper[1] && d[i + 2] === paper[2]) continue;
          const k = i / 4;
          sx += k % c.width + 0.5;
          sy += Math.floor(k / c.width) + 0.5;
          n++;
        }
        return { n, x: sx / n, y: sy / n, tx: fx * c.width, ty: fy * c.height };
      }, [fx, fy]));
    }
    for (const { n, x, y, tx, ty } of results) {
      assert.ok(n > 0, 'the press marks the paper');
      assert.ok(Math.abs(x - tx) <= 1.5 && Math.abs(y - ty) <= 1.5, `drawn at (${x.toFixed(1)}, ${y.toFixed(1)}), pointer at (${tx.toFixed(1)}, ${ty.toFixed(1)})`);
    }
  };
  const SPOTS = [[0.1, 0.15], [0.5, 0.5], [0.85, 0.8]];

  test('a click marks the bitmap pixel under the pointer, in the normal and the maximized window', () => visit(async p => {
    await launch(p, 'paint');
    await pressAt(p, SPOTS, (x, y) => p.mouse.click(x, y));
    await p.locator('[data-window="paint"] [data-act="max"]').click();
    await pressAt(p, SPOTS, (x, y) => p.mouse.click(x, y));
  }));

  test('a tap marks the bitmap pixel under the finger on a phone', () => visit(async p => {
    await launch(p, 'paint');
    await pressAt(p, SPOTS, (x, y) => p.touchscreen.tap(x, y));
  }, {viewport:{width:390,height:844},hasTouch:true}));

  test('the command prompt: Up/Down history, unknown commands, help, keyboard focus and labels', () => visit(async p => {
    await launch(p, 'terminal');
    const input = p.locator('[data-console] textarea');
    const log = p.locator('[data-console] [role="log"]');
    const run = async (line) => { await input.fill(line); await input.press('Enter'); };
    await run('echo one');
    await run('ver');
    await input.fill('draft');
    await input.press('ArrowUp');
    assert.equal(await input.inputValue(), 'ver');
    await input.press('ArrowUp');
    assert.equal(await input.inputValue(), 'echo one');
    await input.press('ArrowUp');
    assert.equal(await input.inputValue(), 'echo one', 'the oldest command stays put');
    await input.press('ArrowDown');
    assert.equal(await input.inputValue(), 'ver');
    await input.press('ArrowDown');
    assert.equal(await input.inputValue(), 'draft', 'Down past the newest command returns the unfinished line');
    await run('format c:');
    assert.match(await log.innerText(), /'format' is not recognized as an internal or external command,\s+operable program or batch file\./);
    await run('help');
    assert.match(await log.innerText(), /HELP\s+lists the commands[\s\S]*CLS\s+clears the screen[\s\S]*ECHO\s+repeats the text[\s\S]*VER\s+shows the version/);
    await run('cls');
    assert.equal(await log.innerText(), '');
    // A visible focus rectangle while the command line has keyboard focus.
    await input.focus();
    assert.equal(await p.locator('[data-console]').evaluate((c) => getComputedStyle(c).outlineStyle), 'dotted');
    assert.equal(await p.locator('[data-window="terminal"] [data-act="close"]').getAttribute('aria-label'), 'Close: Command Prompt');
    assert.equal(await p.locator('[data-window="paint"] [data-act="min"]').getAttribute('aria-label'), 'Minimize: Untitled - Paint');
  }));

  test('the command prompt speaks Portuguese on the Portuguese page', async () => {
    const page = await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
    const watch = watchErrors(page);
    try {
      await page.goto(BASE_URL + '/projects/dashboard-bling#capturas');
      await launch(page, 'terminal');
      assert.equal(await page.locator('[data-window="terminal"]').getAttribute('aria-label'), 'Prompt de comando');
      const input = page.locator('[data-console] textarea');
      assert.equal(await input.getAttribute('aria-label'), 'Linha de comando');
      await input.fill('dir'); await input.press('Enter');
      assert.match(await page.locator('[data-console] [role="log"]').innerText(), /'dir' não é reconhecido como um comando interno\s+ou externo/);
      assert.deepEqual(watch.errors, []);
    } finally { await page.close(); }
  });

  test('navigation boots the desktop once and preserves the console session on return', async () => {
    const page = await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'no-preference'});
    const watch = watchErrors(page);
    try {
      await page.goto(BASE_URL+'/projects/dashboard-bling');
      const gallery = page.locator('[data-gallery]');
      await gallery.evaluate(el => {
        window.desktopPhases = [];
        new MutationObserver(() => window.desktopPhases.push(el.dataset.phase))
          .observe(el,{attributes:true,attributeFilter:['data-phase']});
      });
      await page.locator('[data-dropdown-trigger]').click();
      await page.locator('#sections-panel [data-nav-link="capturas"]').click();
      await page.locator('[data-gallery][data-phase="ready"]').waitFor();
      await launch(page,'terminal');
      const input = page.locator('[data-console] textarea');
      await input.fill('echo teste'); await input.press('Enter');
      await page.locator('#resumo').evaluate(s=>s.scrollIntoView({behavior:'instant'}));
      await gallery.scrollIntoViewIfNeeded();
      assert.deepEqual(await page.evaluate(()=>window.desktopPhases),['boot','loading','ready']);
      assert.match(await page.locator('[data-console] [role="log"]').innerText(),/teste/);
      assert.deepEqual(watch.errors, []);
    } finally { await page.close(); }
  });

  test('touch, window bounds and wrapped console input at all eight target viewports', () => visit(async p => {
    for (const [width,height] of VIEWPORTS) {
      await p.setViewportSize({width,height});
      await launch(p,'paint');
      const canvas = p.locator('[data-paint] canvas');
      const baseline = await canvas.evaluate(c=>c.toDataURL());
      await canvas.tap();
      assert.notEqual(await canvas.evaluate(c=>c.toDataURL()),baseline);
      await command(p,'Edit','clear');
      for (const selector of ['.rack','.swatches','.status','canvas']) {
        const r = await p.locator('[data-paint] '+selector).boundingBox();
        const w = await p.locator('[data-window="paint"]').boundingBox();
        assert.ok(r.x>=w.x && r.y>=w.y && r.x+r.width<=w.x+w.width+1 && r.y+r.height<=w.y+w.height+1, width+' '+selector);
      }
      await p.locator('[data-window="paint"] [data-act="min"]').click();
      await launch(p,'terminal');
      const input = p.locator('[data-console] textarea');
      await input.fill('Long line with spaces. '.repeat(20));
      await input.press('Enter');
      assert.ok(await p.locator('[data-console]').evaluate(c=>c.scrollWidth<=c.clientWidth+1));
      assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
      await p.locator('[data-window="terminal"] [data-act="min"]').click();
    }
  }, {hasTouch:true}));
});
