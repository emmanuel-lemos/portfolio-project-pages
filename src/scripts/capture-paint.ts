interface Point { x: number; y: number }
type Layer = 'fg' | 'bg';

function rgbAt(image: ImageData, offset: number) {
  return (image.data[offset] << 16) | (image.data[offset + 1] << 8) | image.data[offset + 2];
}

// Every document pixel is opaque. Mark each visited pixel as it enters the queue.
function flood(image: ImageData, point: Point, color: string) {
  const { width, height, data } = image;
  const seed = point.y * width + point.x;
  const source = rgbAt(image, seed * 4);
  const target = parseInt(color.slice(1), 16);
  if (source === target) return;
  const queue = new Int32Array(width * height);
  let head = 0, tail = 0;
  const enqueue = (index: number) => {
    const offset = index * 4;
    if (rgbAt(image, offset) !== source) return;
    data[offset] = target >> 16;
    data[offset + 1] = (target >> 8) & 255;
    data[offset + 2] = target & 255;
    queue[tail++] = index;
  };
  enqueue(seed);
  while (head < tail) {
    const i = queue[head++];
    if (i % width > 0) enqueue(i - 1);
    if (i % width < width - 1) enqueue(i + 1);
    if (i >= width) enqueue(i - width);
    if (i < width * (height - 1)) enqueue(i + width);
  }
}

export function mountPaint(app: HTMLElement) {
  const canvas = app.querySelector('canvas')!;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;
  const snapshot = () => ctx.getImageData(0, 0, canvas.width, canvas.height);
  const paper = '#ece6da';
  const colors = { fg: '#16131c', bg: paper };
  let layer: Layer = 'fg';
  let tool = 'pencil', width = 3;
  let stroke: { origin: Point; previous: Point; before: ImageData; pointer: number } | null = null;
  const undo: ImageData[] = [];
  const undoButton = app.querySelector<HTMLButtonElement>('[data-command="undo"]')!;
  const buttons = (selector: string) => [...app.querySelectorAll<HTMLButtonElement>(selector)];
  const pressed = (button: HTMLButtonElement, selected: boolean) => button.setAttribute('aria-pressed', String(selected));
  const paintPaper = () => {
    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };
  paintPaper();
  const remember = (before: ImageData) => {
    undo.push(before);
    if (undo.length > 16) undo.shift();
    undoButton.disabled = false;
  };
  const updateColors = () => {
    app.style.setProperty('--fg', colors.fg);
    app.style.setProperty('--bg', colors.bg);
    buttons('[data-layer]').forEach(b => pressed(b, b.dataset.layer === layer));
    buttons('[data-ink]').forEach(b => pressed(b, b.dataset.ink === colors[layer]));
  };
  buttons('[data-layer]').forEach(b => b.onclick = () => {
    layer = b.dataset.layer as Layer;
    updateColors();
  });
  buttons('[data-ink]').forEach(b => b.onclick = () => {
    colors[layer] = b.dataset.ink!;
    updateColors();
  });
  const status = app.querySelector('[data-status-tool]')!;
  const coordinates = app.querySelector('[data-coordinates]')!;
  const toolButtons = buttons('[data-tool]');
  toolButtons.forEach(b => b.onclick = () => {
    tool = b.dataset.tool!;
    toolButtons.forEach(item => pressed(item, item === b));
    status.textContent = b.title;
    canvas.style.cursor = tool === 'picker' ? 'copy' : tool === 'fill' ? 'cell' : 'crosshair';
  });
  const sizes = buttons('[data-width]');
  sizes.forEach(b => b.onclick = () => {
    width = Number(b.dataset.width);
    sizes.forEach(item => pressed(item, item === b));
  });
  const point = (e: PointerEvent): Point => {
    const box = canvas.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(canvas.width - 1, Math.floor((e.clientX - box.left) * canvas.width / box.width))),
      y: Math.max(0, Math.min(canvas.height - 1, Math.floor((e.clientY - box.top) * canvas.height / box.height))),
    };
  };
  const draw = (end: Point) => {
    if (!stroke) return;
    const freehand = ['pencil', 'eraser', 'brush'].includes(tool);
    const start = freehand ? stroke.previous : stroke.origin;
    if (!freehand) ctx.putImageData(stroke.before, 0, 0);
    ctx.strokeStyle = ctx.fillStyle = tool === 'eraser' ? colors.bg : colors.fg;
    ctx.lineWidth = tool === 'pencil' ? 1 : tool === 'eraser' ? width * 3 : width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    if (tool === 'rect') ctx.rect(start.x, start.y, end.x - start.x, end.y - start.y);
    else if (tool === 'ellipse') ctx.ellipse((start.x + end.x)/2, (start.y + end.y)/2, Math.abs(end.x-start.x)/2, Math.abs(end.y-start.y)/2, 0, 0, Math.PI*2);
    else if (start.x === end.x && start.y === end.y) {
      const radius = Math.floor(ctx.lineWidth / 2);
      ctx.fillRect(end.x-radius, end.y-radius, ctx.lineWidth, ctx.lineWidth);
    } else {
      ctx.moveTo(start.x + 0.5, start.y + 0.5);
      ctx.lineTo(end.x + 0.5, end.y + 0.5);
    }
    ctx.stroke();
    stroke.previous = end;
  };
  canvas.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0 || stroke) return;
    const origin = point(e);
    if (tool === 'picker') {
      const rgb = rgbAt(ctx.getImageData(origin.x, origin.y, 1, 1), 0);
      colors[layer] = '#' + rgb.toString(16).padStart(6, '0');
      updateColors();
      return;
    }
    const before = snapshot();
    if (tool === 'fill') {
      const image = snapshot();
      flood(image, origin, colors.fg);
      ctx.putImageData(image, 0, 0);
      remember(before);
      return;
    }
    canvas.setPointerCapture(e.pointerId);
    stroke = { origin, previous: origin, before, pointer: e.pointerId };
    draw(origin);
  });
  canvas.addEventListener('pointermove', e => {
    const end = point(e);
    coordinates.textContent = end.x + ', ' + end.y;
    if (e.pointerId === stroke?.pointer) draw(end);
  });
  canvas.addEventListener('pointerup', e => {
    if (!stroke || stroke.pointer !== e.pointerId) return;
    draw(point(e));
    remember(stroke.before);
    stroke = null;
  });
  canvas.addEventListener('lostpointercapture', () => {
    if (stroke) ctx.putImageData(stroke.before, 0, 0);
    stroke = null;
  });
  const commands: Record<string, () => void> = {
    undo() {
      const last = undo.pop();
      if (last) ctx.putImageData(last, 0, 0);
      undoButton.disabled = !undo.length;
    },
    clear() { remember(snapshot()); paintPaper(); },
    new() { remember(snapshot()); colors.bg = paper; updateColors(); paintPaper(); app.dataset.view = 'fit'; },
    fit() { app.dataset.view = 'fit'; },
    actual() { app.dataset.view = 'actual'; },
    swap() { [colors.fg, colors.bg] = [colors.bg, colors.fg]; updateColors(); },
    export() {
      const download = document.createElement('a');
      download.download = 'portfolio-paint.png';
      download.href = canvas.toDataURL('image/png');
      download.click();
    },
  };
  const menus = buttons('[data-menu]');
  let active: HTMLButtonElement | null = null;
  const showMenu = (next: HTMLButtonElement | null) => {
    active = next;
    menus.forEach(menu => {
      menu.setAttribute('aria-expanded', String(menu === next));
      (menu.nextElementSibling as HTMLElement).hidden = menu !== next;
    });
  };
  menus.forEach(menu => menu.onclick = () => showMenu(active === menu ? null : menu));
  buttons('[data-command]').forEach(b => b.onclick = () => {
    active?.focus({preventScroll:true});
    showMenu(null);
    commands[b.dataset.command!]();
  });
  document.addEventListener('pointerdown', e => {
    if (!app.querySelector('.menus')!.contains(e.target as Node)) showMenu(null);
  });
  app.addEventListener('focusout', e => {
    if (!app.querySelector('.menus')!.contains(e.relatedTarget as Node)) showMenu(null);
  });
  app.addEventListener('keydown', e => {
    const target = e.target as HTMLElement;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      commands.undo();
      return;
    }
    if (!target.closest('.menus')) return;
    const menu = active ?? target.closest('.menu')!.querySelector<HTMLButtonElement>('[data-menu]')!;
    if (e.key === 'Escape') { menu.focus(); showMenu(null); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const index = menus.indexOf(menu);
      const next = menus[(index + menus.length + (e.key === 'ArrowRight' ? 1 : -1)) % menus.length];
      next.focus(); showMenu(next);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      showMenu(menu);
      const options = [...menu.parentElement!.querySelectorAll<HTMLButtonElement>('[data-command]:enabled')];
      const i = options.findIndex(b => b === target);
      const forward = e.key === 'ArrowDown';
      const from = i < 0 && !forward ? 0 : i;
      const next = (from + (forward ? 1 : -1) + options.length) % options.length;
      options[next].focus();
    } else return;
    e.preventDefault();
  });
}

