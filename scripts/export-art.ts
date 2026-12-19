/**
 * Exports the project's original artwork as standalone files in src/assets/art/.
 *
 *   pnpm art        (node scripts/export-art.ts — Node 22.6+ strips the types natively)
 *
 * The same generators in src/art/ also render inline in the Astro components; these files are the
 * versions CSS and <img> use, and editable sources for reuse elsewhere. Every file is deterministic
 * (seeded), so re-running only changes output when a generator changes. The folder is cleared
 * first, so retired artwork never lingers.
 */
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CODE_MARK, CURSOR, pixelGlyphNames, pixelGrid, pixelIconNames } from '../src/art/icons.ts';
import { gridPath, pixelText } from '../src/art/pixels.ts';
import { dither, pixelDissolve, sheetTear, tornEdge, tornStrip } from '../src/art/textures.ts';

const VIOLET = '#9203DD';
const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'assets', 'art');
rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'icons'), { recursive: true });

const svg = (w: number, h: number, body: string, extra = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"${extra}>${body}</svg>\n`;
const crisp = ' shape-rendering="crispEdges"';
const write = (name: string, content: string | Buffer) => {
  writeFileSync(join(out, name), content);
  console.log('  art/' + name);
};

// Halftone screen tile: the site's one dot screen (6px, 45°, r 1.5) — same values as --screen-*.
write('halftone-screen.svg', svg(6, 6, '<circle cx="1.5" cy="1.5" r="1.5"/><circle cx="4.5" cy="4.5" r="1.5"/>'));

// Bit field: ordered dither, one square bit per cell with a visible gap. It radiates from the point
// (u 0.75, v 0.33) where the Architecture console's top-right corner sits, so the console looks like
// it is dissolving into bits. Shown at 6px per bit (576×384), never scaled.
const BITS = { cols: 96, rows: 64 };
const bits = dither(BITS.cols, BITS.rows, (u, v) => 0.95 - Math.hypot(u - 0.75, (v - 0.333) * 0.667) * 2.5, 3, 0.3);
write('bits-field.svg', svg(BITS.cols, BITS.rows, `<path fill="#fff" d="${bits}"/>`, crisp).replace(`width="${BITS.cols}" height="${BITS.rows}"`, `width="${BITS.cols * 6}" height="${BITS.rows * 6}"`));

// Pixel dissolve (the Hero's stack band): the violet band's two edges fading into the black of the
// Hero above and the Summary below: a stepped skyline, then blue-noise dust thinning over 9 rows.
// One unit per cell; the band shows the tile at a whole cell size (6px, 8px from 640px), so a tile
// of 240 cells repeats every 1440–1920px. The two sides use different seeds, so they never mirror.
const DISSOLVE = { cols: 240, rows: 12, steps: 3, span: 9 };
for (const [side, seed] of [['top', 71], ['bottom', 73]] as const) {
  const d = pixelDissolve({ ...DISSOLVE, side, seed });
  write(`pixel-dissolve-${side}.svg`, svg(DISSOLVE.cols, DISSOLVE.rows, `<path fill="${VIOLET}" d="${d}"/>`, crisp));
}

// Tape end (the hero headline's violet tape): the tape breaking into blocks where it stops. Six
// blocks tall, so at the tape's height a block is about the size of the horizon's blocks.
const TAPE_END = ['#.#.', '##..', '#..#', '###.', '#.#.', '##..'];
write('tape-end.svg', svg(TAPE_END[0].length, TAPE_END.length, `<path fill="${VIOLET}" d="${gridPath(TAPE_END)}"/>`, crisp + ' preserveAspectRatio="none"'));

// Torn edges for section transitions: white fibre + violet face; and the matching masks.
for (const [name, seed] of [['tear-a', 11], ['tear-b', 29]] as const) {
  const { face, fibre } = tornEdge(1600, 40, 22, seed);
  write(`${name}.svg`, svg(1600, 40, `<path fill="#fff" d="${fibre}"/><path fill="${VIOLET}" d="${face}"/>`, ' preserveAspectRatio="none"'));
  write(`${name}-mask.svg`, svg(1600, 40, `<path fill="#fff" d="${fibre}"/>`, ' preserveAspectRatio="none"'));
}

// Sheet tears (the Problem artwork sheet): hand-torn masks for its top and bottom edges, the paper
// face and the white fibre core just past it. Tiles of 2400×48, shown at natural size (cropped, never
// stretched), seamless if a screen is wider still.
const SHEET = { w: 2400, h: 48 };
for (const [edge, seed] of [['top', 47], ['bottom', 83]] as const) {
  const { face, fibre } = sheetTear(SHEET.w, SHEET.h, seed, edge);
  write(`sheet-tear-${edge}.svg`, svg(SHEET.w, SHEET.h, `<path fill="#fff" d="${face}"/>`));
  write(`sheet-tear-${edge}-fibre.svg`, svg(SHEET.w, SHEET.h, `<path fill="#fff" d="${fibre}"/>`));
}

// Rip masks (white = paper): torn bands used by RipBand.astro as CSS masks. They stretch to any box;
// only the tear stretches, the pattern fill inside stays in pixels.
const ripH = tornStrip(1600, 120, 14, 21);
write('rip-h.svg', svg(1600, 120, `<path fill="#fff" d="${ripH}"/>`, ' preserveAspectRatio="none"'));
// Tape break (the Implementation heading highlight): the ends of a violet slab breaking into
// blocks, the same idea as the hero's tape end but finer (ten rows), so at headline size each block
// is about 8px. Column 0 is solid: it continues the slab; mass thins out to the right.
const TAPE_BREAK = ['##.#.', '###..', '##...', '####.', '###..', '#.##.', '###.#', '##...', '####.', '##.#.'];
write('tape-break.svg', svg(TAPE_BREAK[0].length, TAPE_BREAK.length, `<path fill="${VIOLET}" d="${gridPath(TAPE_BREAK)}"/>`, crisp + ' preserveAspectRatio="none"'));
// Its left end: the same break mirrored, with the rows rotated by three so the two ends never read
// as a reflection.
const TAPE_BREAK_LEFT = TAPE_BREAK.map((_, y) => [...TAPE_BREAK[(y + 3) % TAPE_BREAK.length]].reverse().join(''));
write('tape-break-left.svg', svg(TAPE_BREAK_LEFT[0].length, TAPE_BREAK_LEFT.length, `<path fill="${VIOLET}" d="${gridPath(TAPE_BREAK_LEFT)}"/>`, crisp + ' preserveAspectRatio="none"'));
// The same two ends in ink: the Problem headline's black slabs (they print on the violet artwork).
write('tape-break-ink.svg', svg(TAPE_BREAK[0].length, TAPE_BREAK.length, `<path fill="#000" d="${gridPath(TAPE_BREAK)}"/>`, crisp + ' preserveAspectRatio="none"'));
write('tape-break-left-ink.svg', svg(TAPE_BREAK_LEFT[0].length, TAPE_BREAK_LEFT.length, `<path fill="#000" d="${gridPath(TAPE_BREAK_LEFT)}"/>`, crisp + ' preserveAspectRatio="none"'));
write('rip-v.svg', svg(120, 1600, `<path fill="#fff" d="${tornStrip(1600, 120, 14, 22)}" transform="rotate(90) translate(0 -120)"/>`, ' preserveAspectRatio="none"'));
write('rip-slash.svg', svg(1000, 60, `<path fill="#fff" d="${tornStrip(1000, 60, 9, 33)}"/>`, ' preserveAspectRatio="none"'));

// Flow pattern tiles: the 5×5 `next` chevron at 3px per pixel in a 24px cell (black, transparent ground).
const next = pixelGrid('next').d;
write('pattern-flow-right.svg', svg(24, 24, `<path d="${next}" transform="translate(5 5) scale(3)"/>`, crisp));
write('pattern-flow-down.svg', svg(24, 24, `<path d="${next}" transform="translate(20 5) rotate(90) scale(3)"/>`, crisp));

// Pointer print tile (the hero tear): black pointers on violet, 22×24, shown at 2px per pixel.
write('pattern-pointer.svg', svg(22, 24, `<rect width="22" height="24" fill="${VIOLET}"/><path fill="#000" d="${gridPath(CURSOR, '#o', 5, 3)}"/>`, crisp));

// Ghost code wallpaper (Contact): the small pixel `</>` glyph at 3px per pixel, staggered rows,
// in the violet; the wallpaper sets its strength with opacity. Transparent ground.
const ghostCode = pixelGrid('code').d;
write(
  'pattern-code-ghost.svg',
  svg(
    66,
    48,
    `<g fill="${VIOLET}"><path d="${ghostCode}" transform="translate(4 6) scale(3)"/><path d="${ghostCode}" transform="translate(37 30) scale(3)"/><path d="${ghostCode}" transform="translate(-29 30) scale(3)"/></g>`,
    crisp,
  ),
);

// A torn violet strip, ready to drop into compositions.
write('strip-violet.svg', svg(1200, 160, `<path fill="${VIOLET}" d="${tornStrip(1200, 160, 18, 5)}"/>`));

// Wordmark: the project name in the pixel font, rows slipped.
const mark = pixelText('BLING', { shifts: { 2: 1, 3: -2, 5: 1 } });
write('wordmark-bling.svg', svg(mark.width + 4, mark.height, `<path fill="${VIOLET}" d="${mark.d}" transform="translate(2 0)"/>`, crisp));

// Code mark </>: 2-pixel strokes.
write('code-mark.svg', svg(CODE_MARK[0].length, CODE_MARK.length, `<path fill="#fff" d="${gridPath(CODE_MARK)}"/>`, crisp));

// Pointer: white sticker border, body in the flat ink screen, solid ink outline (at 10px per pixel).
const lit = (x: number, y: number) => (CURSOR[y]?.[x] ?? '.') !== '.';
const sticker = Array.from({ length: CURSOR.length + 2 }, (_, y) =>
  Array.from({ length: CURSOR[0].length + 2 }, (_, x) => {
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (lit(x - 1 + dx, y - 1 + dy)) return '#';
    return '.';
  }).join(''),
);
const P = 10;
write(
  'pointer.svg',
  svg(
    (CURSOR[0].length + 2) * P,
    (CURSOR.length + 2) * P,
    `<defs><pattern id="s" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="scale(${1 / P})"><rect width="6" height="6" fill="#fff"/><circle cx="1.5" cy="1.5" r="1.5"/><circle cx="4.5" cy="4.5" r="1.5"/></pattern></defs>` +
      `<g transform="scale(${P})"${crisp}><path fill="#fff" d="${gridPath(sticker)}"/></g>` +
      `<g transform="translate(${P} ${P}) scale(${P})"${crisp}><path fill="url(#s)" d="${gridPath(CURSOR, 'o')}"/><path fill="#000" d="${gridPath(CURSOR, '#')}"/></g>`,
  ),
);

for (const name of [...pixelIconNames, ...pixelGlyphNames]) {
  const { d, cols, rows } = pixelGrid(name);
  writeFileSync(join(out, 'icons', `${name}.svg`), svg(cols, rows, `<path fill="currentColor" d="${d}"/>`, crisp));
}
console.log(`  art/icons/*.svg (${pixelIconNames.length} icons + ${pixelGlyphNames.length} glyphs)`);

