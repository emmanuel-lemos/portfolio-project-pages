import assert from 'node:assert/strict';

export const VIEWPORTS = [[320, 568], [375, 812], [390, 844], [768, 1024], [1024, 768], [1366, 768], [1440, 900], [1920, 1080]];

export const galleryGeometry = (page) => page.locator('[data-gallery]').evaluate((gallery) => {
  const box = (element) => {
    const { left, top, right, bottom, width, height } = element.getBoundingClientRect();
    return { left, top, right, bottom, width, height };
  };
  const workspace = gallery.querySelector('[data-workspace]');
  const tiles = workspace.querySelector('[data-tiles]');
  const inspection = workspace.querySelector('[data-inspection]');
  const registered = [...tiles.querySelectorAll('[data-window]')];
  const windows = registered.filter((element) => !tiles.hidden && getComputedStyle(element).visibility === 'visible').map((element) => {
    const trigger = element.querySelector('[data-shot]');
    const slot = element.closest('.slot');
    return { id: element.dataset.window, ...box(element), slot: box(slot), image: box(trigger.querySelector('img')), ratio: Number(trigger.dataset.width) / Number(trigger.dataset.height) };
  });
  const image = inspection.querySelector('img');
  const terminal = inspection.querySelector('[data-capture-details]');
  return {
    viewport: [innerWidth, innerHeight],
    desktop: box(gallery),
    workspace: box(workspace),
    taskbar: box(gallery.querySelector('.taskbar')),
    icons: box(gallery.querySelector('.icons')),
    registered: registered.length,
    open: registered.filter((element) => element.dataset.state === 'open').length,
    windows,
    scroll: {
      page: document.documentElement.scrollWidth - innerWidth,
      horizontal: workspace.scrollWidth - workspace.clientWidth,
      vertical: workspace.scrollHeight - workspace.clientHeight,
      taskbar: gallery.querySelector('.taskbar').scrollWidth - gallery.querySelector('.taskbar').clientWidth,
    },
    overlay: inspection.hidden ? null : {
      mode: inspection.dataset.mode,
      capture: box(inspection.querySelector('.capture')),
      image: box(image),
      ratio: Number(image.getAttribute('width')) / Number(image.getAttribute('height')),
      terminal: box(terminal),
      color: getComputedStyle(terminal.querySelector('[data-capture-copy]')).backgroundColor,
    },
  };
});

export const intersection = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left))
  * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));

export const inside = (box, space) => box.left >= space.left - 1 && box.top >= space.top - 1
  && box.right <= space.right + 1 && box.bottom <= space.bottom + 1;

export function assertTiles(geometry, total = geometry.open) {
  const { workspace, taskbar, icons, windows, scroll } = geometry;
  assert.equal(windows.length, total);
  assert.ok(Object.values(scroll).every((value) => value <= 1), JSON.stringify(scroll));
  for (const [i, window] of windows.entries()) {
    assert.ok(inside(window, workspace) && window.width > 0 && window.height > 0, window.id + ' fits the workspace');
    assert.equal(intersection(window, taskbar) + intersection(window, icons), 0);
    assert.ok(Math.abs(window.image.width / window.image.height / window.ratio - 1) < 0.025, window.id + ' retains its image ratio');
    assert.ok(windows.slice(0, i).every((other) => intersection(window, other) < 0.5), window.id + ' has no overlap');
  }
}

export function assertOverlay(geometry, mode) {
  const { overlay, workspace, scroll } = geometry;
  assert.equal(overlay?.mode, mode);
  assert.ok(inside(overlay.capture, workspace), 'image window is contained');
  assert.ok(inside(overlay.terminal, workspace), 'terminal window is contained');
  assert.ok(scroll.horizontal <= 1 && scroll.vertical <= 1);
  assert.ok(Math.abs(overlay.image.width / overlay.image.height / overlay.ratio - 1) < 0.025);
  const color = overlay.color.match(/\d+/g).slice(0, 3).map(Number);
  assert.ok(color.every((value) => value < 48), overlay.color + ' is dark');
  const overlap = intersection(overlay.image, overlay.terminal);
  const fraction = overlap / (overlay.image.width * overlay.image.height);
  assert.ok(fraction < 0.02, 'the terminal leaves the image content visible');
  assert.ok(overlay.terminal.width <= 283, 'the terminal has its own compact width');
  if (mode === 'max' && workspace.width >= 520) {
    assert.ok(intersection(overlay.capture, overlay.terminal) > 0, 'desktop terminal meets the frame edge');
    assert.ok(overlap < 1, 'the frame overlap stays outside the image');
  }
  return fraction;
}

export function assertFixed(before, after) {
  for (const name of ['desktop', 'workspace', 'taskbar', 'icons']) {
    const old = before[name];
    const next = after[name];
    assert.ok(Math.abs(old.width - next.width) < 1 && Math.abs(old.height - next.height) < 1, name + ' size stays fixed');
    assert.ok(Math.abs((old.top - before.desktop.top) - (next.top - after.desktop.top)) < 1, name + ' stays anchored in the desktop');
  }
}

export function assertEmphasis(before, after, id) {
  assertFixed(before, after);
  assertTiles(after);
  assert.equal(after.overlay, null);
  assert.deepEqual(after.windows.map((tile) => tile.slot), before.windows.map((tile) => tile.slot));
  const index = before.windows.findIndex((tile) => tile.id === id);
  const normal = before.windows[index];
  const emphasized = after.windows[index];
  const scale = emphasized.width / normal.width;
  assert.ok(scale > 1 && scale <= 1.026, 'window scale: ' + scale);
  assert.ok(Math.abs(emphasized.left + emphasized.right - normal.left - normal.right) < 1);
  assert.deepEqual(after.windows.filter((tile) => tile.id !== id), before.windows.filter((tile) => tile.id !== id));
  return scale;
}
