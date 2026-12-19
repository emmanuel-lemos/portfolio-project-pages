/**
 * Pixel grids → SVG paths. Grids are arrays of equal-length strings; any character in `on` is a lit
 * pixel. Horizontal runs merge into one rectangle each, so even big glyphs stay a single short path.
 */
export function gridPath(rows: readonly string[], on = '#', x0 = 0, y0 = 0, shifts: Record<number, number> = {}): string {
  let d = '';
  rows.forEach((row, y) => {
    const dx = shifts[y] ?? 0;
    let x = 0;
    while (x < row.length) {
      if (!on.includes(row[x])) {
        x++;
        continue;
      }
      const start = x;
      while (x < row.length && on.includes(row[x])) x++;
      d += `M${x0 + start + dx} ${y0 + y}h${x - start}v1h${start - x}z`;
    }
  });
  return d;
}

/* ------------------------------------------------------------------------------------------------
 * 5×7 display font, drawn for this project. Blocky, no curves: it reads as screen type at any size.
 * ---------------------------------------------------------------------------------------------- */
const G: Record<string, string> = {
  A: '.###.|#...#|#...#|#####|#...#|#...#|#...#',
  B: '####.|#...#|#...#|####.|#...#|#...#|####.',
  C: '.####|#....|#....|#....|#....|#....|.####',
  D: '####.|#...#|#...#|#...#|#...#|#...#|####.',
  E: '#####|#....|#....|####.|#....|#....|#####',
  F: '#####|#....|#....|####.|#....|#....|#....',
  G: '.####|#....|#....|#.###|#...#|#...#|.####',
  H: '#...#|#...#|#...#|#####|#...#|#...#|#...#',
  I: '#####|..#..|..#..|..#..|..#..|..#..|#####',
  J: '..###|...#.|...#.|...#.|...#.|#..#.|.##..',
  K: '#...#|#..#.|#.#..|##...|#.#..|#..#.|#...#',
  L: '#....|#....|#....|#....|#....|#....|#####',
  M: '#...#|##.##|#.#.#|#.#.#|#...#|#...#|#...#',
  N: '#...#|##..#|#.#.#|#..##|#...#|#...#|#...#',
  O: '.###.|#...#|#...#|#...#|#...#|#...#|.###.',
  P: '####.|#...#|#...#|####.|#....|#....|#....',
  Q: '.###.|#...#|#...#|#...#|#.#.#|#..#.|.##.#',
  R: '####.|#...#|#...#|####.|#.#..|#..#.|#...#',
  S: '.####|#....|#....|.###.|....#|....#|####.',
  T: '#####|..#..|..#..|..#..|..#..|..#..|..#..',
  U: '#...#|#...#|#...#|#...#|#...#|#...#|.###.',
  V: '#...#|#...#|#...#|.#.#.|.#.#.|..#..|..#..',
  W: '#...#|#...#|#...#|#.#.#|#.#.#|##.##|#...#',
  X: '#...#|#...#|.#.#.|..#..|.#.#.|#...#|#...#',
  Y: '#...#|#...#|.#.#.|..#..|..#..|..#..|..#..',
  Z: '#####|....#|...#.|..#..|.#...|#....|#####',
  '0': '.###.|#...#|#..##|#.#.#|##..#|#...#|.###.',
  '1': '..#..|.##..|..#..|..#..|..#..|..#..|.###.',
  '2': '.###.|#...#|....#|...#.|..#..|.#...|#####',
  '3': '####.|....#|....#|.###.|....#|....#|####.',
  '4': '#...#|#...#|#...#|#####|....#|....#|....#',
  '5': '#####|#....|####.|....#|....#|#...#|.###.',
  '6': '.###.|#....|#....|####.|#...#|#...#|.###.',
  '7': '#####|....#|...#.|..#..|..#..|..#..|..#..',
  '8': '.###.|#...#|#...#|.###.|#...#|#...#|.###.',
  '9': '.###.|#...#|#...#|.####|....#|....#|.###.',
  _: '.....|.....|.....|.....|.....|.....|#####',
  '-': '.....|.....|.....|#####|.....|.....|.....',
  '/': '....#|....#|...#.|..#..|.#...|#....|#....',
  '<': '...#.|..#..|.#...|#....|.#...|..#..|...#.',
  '>': '.#...|..#..|...#.|....#|...#.|..#..|.#...',
  '?': '.###.|#...#|....#|...#.|..#..|.....|..#..',
  '.': '.....|.....|.....|.....|.....|.....|..#..',
  ':': '.....|..#..|.....|.....|.....|..#..|.....',
  ' ': '.....|.....|.....|.....|.....|.....|.....',
  ',': '.....|.....|.....|.....|.....|..#..|..#..',
  ';': '.....|..#..|.....|.....|.....|..#..|..#..',
  '!': '..#..|..#..|..#..|..#..|..#..|.....|..#..',
  "'": '..#..|..#..|.....|.....|.....|.....|.....',
  '’': '..#..|..#..|.#...|.....|.....|.....|.....',
  '"': '.#.#.|.#.#.|.....|.....|.....|.....|.....',
  '“': '.#.#.|.#.#.|.....|.....|.....|.....|.....',
  '”': '.#.#.|.#.#.|.....|.....|.....|.....|.....',
  '(': '...#.|..#..|.#...|.#...|.#...|..#..|...#.',
  ')': '.#...|..#..|...#.|...#.|...#.|..#..|.#...',
  '&': '.##..|#..#.|#.#..|.#...|#.#.#|#..#.|.##.#',
  '+': '.....|..#..|..#..|#####|..#..|..#..|.....',
  '=': '.....|.....|#####|.....|#####|.....|.....',
  '%': '##..#|##..#|...#.|..#..|.#...|#..##|#..##',
  '#': '.#.#.|.#.#.|#####|.#.#.|#####|.#.#.|.#.#.',
  '@': '.###.|#...#|#.###|#.#.#|#.###|#....|.####',
  '–': '.....|.....|.....|#####|.....|.....|.....',
  '—': '.....|.....|.....|#####|.....|.....|.....',
};

/*
 * Marks for accented capitals, drawn in the rows above the cap (two rows of mark, one of air) or
 * below it (the cedilla and the comma's tail). A text with marks needs `ascent: 3` / `descent: 2`.
 */
const ABOVE: Record<string, string> = {
  acute: '...#.|..#..',
  grave: '.#...|..#..',
  circumflex: '..#..|.#.#.',
  tilde: '.##.#|#.##.',
  diaeresis: '.....|.#.#.',
};
const BELOW: Record<string, string> = {
  cedilla: '..#..|.##..',
  tail: '.#...|.....',
};
const ACCENTED: Record<string, [base: string, mark: keyof typeof ABOVE]> = {};
for (const [marks, mark] of [
  ['ÁÉÍÓÚ', 'acute'],
  ['ÀÈÌÒÙ', 'grave'],
  ['ÂÊÎÔÛ', 'circumflex'],
  ['ÃÕÑ', 'tilde'],
  ['ÄËÏÖÜ', 'diaeresis'],
] as const) {
  for (const char of marks) ACCENTED[char] = [char.normalize('NFD')[0], mark];
}
const UNDER: Record<string, keyof typeof BELOW> = { Ç: 'cedilla', ',': 'tail', ';': 'tail' };

/** Whether every character of `text` has a glyph in the pixel font (case-insensitive). */
export function pixelSupports(text: string): boolean {
  return [...text.toUpperCase()].every((char) => char in G || char in ACCENTED || char === 'Ç');
}

export interface PixelText {
  d: string;
  width: number;
  height: number;
}

interface PixelTextOptions {
  tracking?: number;
  shifts?: Record<number, number>;
  /** Rows above the cap for accent marks (3 to draw them; 0 draws accented letters bare). */
  ascent?: number;
  /** Rows below the baseline for the cedilla and the comma's tail (2 to draw them). */
  descent?: number;
}

/**
 * Sets `text` in the pixel font. `shifts` displaces whole pixel rows (row index → columns), which
 * is the glitch: a horizontal slice of the word slips sideways, as in a torn scanline. Characters
 * without a glyph are set as spaces (check with `pixelSupports`).
 */
export function pixelText(text: string, { tracking = 1, shifts = {}, ascent = 0, descent = 0 }: PixelTextOptions = {}): PixelText {
  const chars = [...text.toUpperCase()];
  const height = ascent + 7 + descent;
  const rows: string[] = Array.from({ length: height }, () => '');
  const blank = '.....';
  chars.forEach((char, i) => {
    const [base, mark] = ACCENTED[char] ?? [char === 'Ç' ? 'C' : char];
    const cap = (G[base] ?? G[' ']).split('|');
    const above = mark && ascent >= 3 ? ABOVE[mark].split('|') : [];
    const under = UNDER[char] && descent >= 2 ? BELOW[UNDER[char]].split('|') : [];
    const glyph = [
      ...Array.from({ length: ascent }, (_, y) => above[y] ?? blank),
      ...cap,
      ...Array.from({ length: descent }, (_, y) => under[y] ?? blank),
    ];
    const gap = i < chars.length - 1 ? '.'.repeat(tracking) : '';
    glyph.forEach((line, y) => (rows[y] += line + gap));
  });
  const width = rows[0].length;
  return { d: gridPath(rows, '#', 0, 0, shifts), width, height };
}
