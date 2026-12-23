import { gridPath } from './pixels.ts';
import type { Locale } from '../i18n';

/**
 * The stack in pixel art: the technologies and channels of the case, redrawn on 16×16 grids in the
 * same pixel as the rest of the page (never the vendors' vector files, which would break the
 * system). Each colour of a logo is one layer with two fills:
 *
 * - `mono`: the neutral state, a grey ramp that keeps the logo's own light/dark structure, so it
 *   still reads in black and white;
 * - `brand`: the logo's colours (approximate where the source is a gradient or the vendor's
 *   palette is not public; the Looker Studio mark is a stylized chart, not the vendor's logo).
 *
 * `.` is empty: the black key the logo sits on shows through, so a hole is black in both states.
 */
interface Layer {
  brand: string;
  mono: string;
}

interface Logo {
  name: string;
  label?: Partial<Record<Locale, string>>;
  rows: readonly string[];
  layers: Record<string, Layer>;
}

const SIZE = 16;
const blank = () => Array.from({ length: SIZE }, () => Array<string>(SIZE).fill('.'));
const toRows = (cells: string[][]) => cells.map((row) => row.join(''));

/** Chromium: three sectors turning around a ring and a core, each sector edge tangent to the ring. */
function chromiumRows() {
  const cells = blank();
  const c = (SIZE - 1) / 2;
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const dx = x - c;
      const dy = y - c;
      const d = Math.hypot(dx, dy);
      if (d > 7.9) continue;
      if (d < 2.6) cells[y][x] = 'c';
      else if (d < 3.9) cells[y][x] = 'w';
      else {
        const twist = (Math.asin(Math.min(1, 3.4 / d)) * 180) / Math.PI;
        const angle = (((Math.atan2(dy, dx) * 180) / Math.PI + 90 - twist) % 360 + 360) % 360;
        cells[y][x] = 'abd'[Math.floor(angle / 120)];
      }
    }
  }
  return toRows(cells);
}

/** FastAPI: the teal disc with its white lightning bolt. */
function fastapiRows() {
  const bolt = [
    '................',
    '................',
    '.........ww.....',
    '........ww......',
    '.......ww.......',
    '......ww........',
    '.....wwwwww.....',
    '.....wwwwww.....',
    '........ww......',
    '.......ww.......',
    '......ww........',
    '.....ww.........',
    '....ww..........',
    '................',
    '................',
    '................',
  ];
  const cells = blank();
  const c = (SIZE - 1) / 2;
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (bolt[y][x] === 'w') cells[y][x] = 'w';
      else if (Math.hypot(x - c, y - c) <= 7.7) cells[y][x] = 'g';
    }
  }
  return toRows(cells);
}

/** Instagram: the camera outline, coloured in five diagonal steps (the gradient, in pixels). */
function instagramRows() {
  const outline = [
    '..############..',
    '.##############.',
    '##............##',
    '##.........##.##',
    '##.........##.##',
    '##....####....##',
    '##...######...##',
    '##..##....##..##',
    '##..##....##..##',
    '##..##....##..##',
    '##..##....##..##',
    '##...######...##',
    '##....####....##',
    '##............##',
    '.##############.',
    '..############..',
  ];
  return outline.map((row, y) =>
    [...row].map((ch, x) => (ch === '#' ? '12345'[Math.min(4, Math.floor(((x + (SIZE - 1 - y)) / 31) * 5))] : '.')).join(''),
  );
}

/** Two masks, the front one cut out of the back one with a one-pixel gap. */
function playwrightRows() {
  const smile = [
    '#########',
    '#########',
    '#..###..#',
    '#..###..#',
    '#########',
    '#.#####.#',
    '##.....##',
    '.#######.',
    '..#####..',
    '...###...',
  ];
  const frown = [
    '#########',
    '#########',
    '#..###..#',
    '#..###..#',
    '#########',
    '##.....##',
    '#.#####.#',
    '.#######.',
    '..#####..',
    '...###...',
  ];
  const cells = blank();
  const stamp = (mask: string[], ox: number, oy: number, ch: string, knockout: boolean) => {
    mask.forEach((row, y) =>
      [...row].forEach((m, x) => {
        if (knockout) {
          // Clear a one-pixel border around the front mask's whole silhouette.
          for (let dy = -1; dy <= 1; dy++)
            for (let dx = -1; dx <= 1; dx++) {
              const cy = oy + y + dy;
              const cx = ox + x + dx;
              if (silhouette(mask, x, y) && cells[cy]?.[cx] !== undefined) cells[cy][cx] = '.';
            }
        } else if (m === '#') cells[oy + y][ox + x] = ch;
      }),
    );
  };
  const silhouette = (mask: string[], x: number, y: number) => {
    const row = mask[y];
    return row.indexOf('#') <= x && x <= row.lastIndexOf('#');
  };
  stamp(frown, 7, 0, 'r', false);
  stamp(smile, 0, 5, 'g', true);
  stamp(smile, 0, 5, 'g', false);
  return toRows(cells);
}

const LOGOS = {
  bling: {
    name: 'Bling ERP',
    label: { pt: 'ERP Bling' },
    rows: [
      '................',
      '...####.........',
      '...####.........',
      '...####.........',
      '...####.........',
      '...##########...',
      '...###########..',
      '...####....####.',
      '...####.....###.',
      '...####.....###.',
      '...####.....###.',
      '...####....####.',
      '...###########..',
      '...##########...',
      '................',
      '................',
    ],
    layers: { '#': { brand: '#3fb54a', mono: '#d9d9d9' } },
  },
  python: {
    name: 'Python',
    rows: [
      '.....bbbbbb.....',
      '....b.bbbbbb....',
      '....bbbbbbbb....',
      '.........bbb....',
      '.bbbbbbbbbb.....',
      'bbbbbbbbbbb.....',
      'bbbbbbbbbbb.yyy.',
      'bbbbbbbbbb..yyyy',
      'bbbb..yyyyyyyyyy',
      '.bbb.yyyyyyyyyyy',
      '.....yyyyyyyyyyy',
      '.....yyyyyyyyyy.',
      '....yyy.........',
      '....yyyyyyyy....',
      '....yyyyyy.y....',
      '.....yyyyyy.....',
    ],
    layers: {
      b: { brand: '#4b8bbe', mono: '#8c8c8c' },
      y: { brand: '#ffd43b', mono: '#e6e6e6' },
    },
  },
  playwright: {
    name: 'Playwright',
    rows: playwrightRows(),
    layers: {
      r: { brand: '#e2574c', mono: '#8c8c8c' },
      g: { brand: '#2ead33', mono: '#e6e6e6' },
    },
  },
  chromium: {
    name: 'Chromium',
    rows: chromiumRows(),
    layers: {
      a: { brand: '#8ab4f8', mono: '#bfbfbf' },
      b: { brand: '#4285f4', mono: '#8c8c8c' },
      d: { brand: '#aecbfa', mono: '#d9d9d9' },
      w: { brand: '#ffffff', mono: '#ffffff' },
      c: { brand: '#1a73e8', mono: '#737373' },
    },
  },
  whatsapp: {
    name: 'WhatsApp',
    rows: [
      '.....gggggg.....',
      '...gggggggggg...',
      '..gggggggggggg..',
      '.gggggggggggggg.',
      '.gggwwgggggggggg',
      'ggggwwwggggggggg',
      'ggggwwgggggggggg',
      'gggggwwggggggggg',
      'gggggwwggggggggg',
      'ggggggwwggwwgggg',
      'gggggggwwwwwgggg',
      '.gggggggggwwggg.',
      '.gggggggggggggg.',
      '.ggggggggggggg..',
      'gggggggggggg....',
      'gg...gggggg.....',
    ],
    layers: {
      g: { brand: '#25d366', mono: '#d9d9d9' },
      w: { brand: '#ffffff', mono: '#000000' },
    },
  },
  instagram: {
    name: 'Instagram',
    rows: instagramRows(),
    layers: {
      '1': { brand: '#feda75', mono: '#d9d9d9' },
      '2': { brand: '#fa7e1e', mono: '#d9d9d9' },
      '3': { brand: '#d62976', mono: '#d9d9d9' },
      '4': { brand: '#962fbf', mono: '#d9d9d9' },
      '5': { brand: '#4f5bd5', mono: '#d9d9d9' },
    },
  },
  tiktok: {
    name: 'TikTok Shop',
    // The note three times: cyan one pixel up-left, red one pixel down-right, white on top.
    rows: [
      '........cc......',
      '........ccc.....',
      '........cwww....',
      '........cwwww...',
      '........cwwcwww.',
      '........cwwrcwwr',
      '........cwwr..rr',
      '........cwwr....',
      '....ccccwwwr....',
      '...cwwwwwwwr....',
      '..cwwwrrrwwr....',
      '..cwwr..cwwr....',
      '..cwwr.cwwwr....',
      '...wwwwwwwrr....',
      '....wwwwwrr.....',
      '.....rrrrr......',
    ],
    layers: {
      c: { brand: '#25f4ee', mono: '#a6a6a6' },
      r: { brand: '#fe2c55', mono: '#595959' },
      w: { brand: '#ffffff', mono: '#e6e6e6' },
    },
  },
  sheets: {
    name: 'Google Sheets',
    rows: [
      '..ggggggggg.....',
      '..gggggggggd....',
      '..gggggggggdd...',
      '..gggggggggddd..',
      '..gggggggggggg..',
      '..gggggggggggg..',
      '..ggwwwwwwwwgg..',
      '..ggwggwgggwgg..',
      '..ggwwwwwwwwgg..',
      '..ggwggwgggwgg..',
      '..ggwwwwwwwwgg..',
      '..ggwggwgggwgg..',
      '..ggwwwwwwwwgg..',
      '..gggggggggggg..',
      '..gggggggggggg..',
      '..gggggggggggg..',
    ],
    layers: {
      g: { brand: '#0f9d58', mono: '#bfbfbf' },
      d: { brand: '#87ceac', mono: '#f2f2f2' },
      w: { brand: '#ffffff', mono: '#000000' },
    },
  },
  looker: {
    name: 'Looker Studio',
    // Stylized: a report card with a rising line over three bars.
    rows: [
      '................',
      '.............ll.',
      '............lll.',
      '...........ll...',
      '..........ll....',
      '...ll....ll.....',
      '..llll..ll......',
      '.ll..llll.......',
      'll....ll........',
      '................',
      '.........ccc....',
      '.....bbb.ccc....',
      '.aaa.bbb.ccc....',
      '.aaa.bbb.ccc....',
      '.aaa.bbb.ccc....',
      '................',
    ],
    layers: {
      a: { brand: '#aecbfa', mono: '#8c8c8c' },
      b: { brand: '#669df6', mono: '#a6a6a6' },
      c: { brand: '#4285f4', mono: '#bfbfbf' },
      l: { brand: '#fbbc04', mono: '#f2f2f2' },
    },
  },
  gmail: {
    name: 'Gmail SMTP',
    rows: [
      '................',
      '................',
      'RRR..........yyy',
      'RRRr........ryyy',
      'bbbrr......rrggg',
      'bbb.rr....rr.ggg',
      'bbb..rr..rr..ggg',
      'bbb...rrrr...ggg',
      'bbb....rr....ggg',
      'bbb..........ggg',
      'bbb..........ggg',
      'bbb..........ggg',
      'bbb..........ggg',
      'bbb..........ggg',
      '................',
      '................',
    ],
    layers: {
      R: { brand: '#c5221f', mono: '#bfbfbf' },
      r: { brand: '#ea4335', mono: '#f2f2f2' },
      b: { brand: '#4285f4', mono: '#a6a6a6' },
      g: { brand: '#34a853', mono: '#a6a6a6' },
      y: { brand: '#fbbc04', mono: '#bfbfbf' },
    },
  },
  javascript: {
    name: 'JavaScript',
    rows: [
      '................',
      '................',
      '.yyyyyyyyyyyyyy.',
      '.yyyyyyyyyyyyyy.',
      '.yyyyyyyyyyyyyy.',
      '.yyyyyyyyyyyyyy.',
      '.yyyyyykyykkkyy.',
      '.yyyyyykykyyyyy.',
      '.yyyyyykykyyyyy.',
      '.yyyyyykyykkkyy.',
      '.yyyyyykyyyyyky.',
      '.yyyykykyyyyyky.',
      '.yyyyykkykkkkyy.',
      '.yyyyyyyyyyyyyy.',
      '................',
      '................',
    ],
    layers: {
      y: { brand: '#f7df1e', mono: '#d9d9d9' },
      k: { brand: '#111111', mono: '#191919' },
    },
  },
  tray: {
    name: 'Tray',
    rows: [
      '................',
      '................',
      '..nnnnnnnnnnnn..',
      '.nnnnnnnnnnnnnn.',
      '.nwwccwccccccnn.',
      '.nnwccwccccccnn.',
      '.nnwwcwccccccnn.',
      '.nnnwwwcccccnnn.',
      '.nnnwwnnnnnnnnn.',
      '.nnwwnnnnnnnnnn.',
      '.nnwnnnnnnnnnnn.',
      '.nnnnnnnnnnnnnn.',
      '.nnwwnnnnwwnnnn.',
      '..nnnnnnnnnnnn..',
      '................',
      '................',
    ],
    layers: {
      n: { brand: '#002f68', mono: '#4a4a4a' },
      c: { brand: '#46a1db', mono: '#a6a6a6' },
      w: { brand: '#ffffff', mono: '#f2f2f2' },
    },
  },
  storefront: {
    name: 'Storefront',
    label: { pt: 'Loja', en: 'Storefront' },
    rows: [
      '................',
      '................',
      '...rrrwwrrrrr...',
      '..rrrrwwrrrrrr..',
      '.wrrwwwrrrwwwrr.',
      '.wrrwwwrrrwwwrr.',
      '..rr.w...r..w...',
      '..y..........y..',
      '..y.wwww.ww..y..',
      '..y.wbbw.wb..y..',
      '..y.wwww.wb..y..',
      '..y......wb..y..',
      '..y......ww..y..',
      '..yyyyyyyyyyyy..',
      '................',
      '................',
    ],
    layers: {
      r: { brand: '#f75b68', mono: '#a6a6a6' },
      w: { brand: '#ffffff', mono: '#f2f2f2' },
      y: { brand: '#ffce65', mono: '#bfbfbf' },
      b: { brand: '#48d5e7', mono: '#737373' },
    },
  },
  figma: {
    name: 'Figma',
    rows: [
      '................',
      '.....rrrooo.....',
      '....rrrroooo....',
      '...rrrrrooooo...',
      '...rrrrrooooo...',
      '....rrrroooo....',
      '.....pppbbb.....',
      '....ppppbbbb....',
      '...pppppbbbbb...',
      '...pppppbbbbb...',
      '....ppppbbbb....',
      '.....ggg........',
      '....gggg........',
      '...ggggg........',
      '....ggg.........',
      '.....g..........',
    ],
    layers: {
      r: { brand: '#f24e1e', mono: '#bfbfbf' },
      o: { brand: '#ff7262', mono: '#e6e6e6' },
      p: { brand: '#a259ff', mono: '#8c8c8c' },
      b: { brand: '#1abcfe', mono: '#d9d9d9' },
      g: { brand: '#0acf83', mono: '#bfbfbf' },
    },
  },
  html: {
    name: 'HTML5',
    rows: [
      '................',
      '..ddddddssssss..',
      '..ddddddssssss..',
      '..dwwwwwwwwwss..',
      '..dwwddddsssss..',
      '..dwwddddsssss..',
      '...wwwwwwwwss...',
      '...ddddddwwss...',
      '...ddddddwwss...',
      '...dwwdddwwss...',
      '...dwwwdwwwss...',
      '...ddwwwwwsss...',
      '....dddwwsss....',
      '......dwss......',
      '.......ds.......',
      '................',
    ],
    layers: {
      d: { brand: '#e34f26', mono: '#8c8c8c' },
      s: { brand: '#f06529', mono: '#bfbfbf' },
      w: { brand: '#ffffff', mono: '#f2f2f2' },
    },
  },
  css: {
    name: 'CSS3',
    rows: [
      '................',
      '..ddddddssssss..',
      '..ddddddssssss..',
      '..dwwwwwwwwwss..',
      '..dddddddwwwss..',
      '..ddddddwwwsss..',
      '...wwwwwwwsss...',
      '...dddddwwwss...',
      '...ddddddwwss...',
      '...dwwdddwwss...',
      '...dwwwdwwwss...',
      '...ddwwwwwsss...',
      '....dddwwsss....',
      '......dwss......',
      '.......ds.......',
      '................',
    ],
    layers: {
      d: { brand: '#1572b6', mono: '#8c8c8c' },
      s: { brand: '#33a9dc', mono: '#bfbfbf' },
      w: { brand: '#ffffff', mono: '#f2f2f2' },
    },
  },
  fastapi: {
    name: 'FastAPI',
    rows: fastapiRows(),
    layers: {
      g: { brand: '#009688', mono: '#8c8c8c' },
      w: { brand: '#ffffff', mono: '#f2f2f2' },
    },
  },
  // A stylized flask (the "alchemy"), not the vendor's wordmark.
  sqlalchemy: {
    name: 'SQLAlchemy',
    rows: [
      '................',
      '......rrrr......',
      '.......rr.......',
      '.......rr.......',
      '.......rr.......',
      '......rrrr......',
      '.....rrrrrr.....',
      '....rrrrrrrr....',
      '...rrllllllrr...',
      '..rrllllllllrr..',
      '..rllllllllllr..',
      '..rllllllllllr..',
      '..rrrrrrrrrrrr..',
      '................',
      '................',
      '................',
    ],
    layers: {
      r: { brand: '#d71f00', mono: '#8c8c8c' },
      l: { brand: '#ff6b4a', mono: '#bfbfbf' },
    },
  },
  jwt: {
    name: 'JWT',
    rows: [
      '................',
      '.......pp.......',
      '.......pp.......',
      '..v....pp....b..',
      '...v...pp...b...',
      '....v..pp..b....',
      '................',
      '.wwwww....bbbbb.',
      '.wwwww....bbbbb.',
      '................',
      '....t..pp..v....',
      '...t...pp...v...',
      '..t....pp....v..',
      '.......pp.......',
      '.......pp.......',
      '................',
    ],
    layers: {
      p: { brand: '#fb015b', mono: '#bfbfbf' },
      v: { brand: '#d63aff', mono: '#8c8c8c' },
      b: { brand: '#00b9f1', mono: '#d9d9d9' },
      t: { brand: '#00f2e6', mono: '#e6e6e6' },
      w: { brand: '#ffffff', mono: '#f2f2f2' },
    },
  },
  // A stylized database drum in SQLite's blues, not the vendor's feather mark.
  sqlite: {
    name: 'SQLite',
    rows: [
      '................',
      '...dddddddddd...',
      '..dlllllllllld..',
      '..dddddddddddd..',
      '..dlllllllllld..',
      '..dlllllllllld..',
      '..dddddddddddd..',
      '..dlllllllllld..',
      '..dlllllllllld..',
      '..dddddddddddd..',
      '..dlllllllllld..',
      '..dlllllllllld..',
      '...dddddddddd...',
      '................',
      '................',
      '................',
    ],
    layers: {
      d: { brand: '#003b57', mono: '#4a4a4a' },
      l: { brand: '#0f80cc', mono: '#a6a6a6' },
    },
  },
  docker: {
    name: 'Docker',
    rows: [
      '................',
      '.......cc.......',
      '....cc.cc.......',
      '....cc.cc.......',
      '.cc.cc.cc.cc....',
      '.cc.cc.cc.cc..b.',
      'bbbbbbbbbbbbbbb.',
      'bbbbbbbbbbbbbbbb',
      'bbbbbbbbbbbbbbb.',
      '.bbbbbbbbbbbbb..',
      '.bbwbbbbbbbbb...',
      '..bbbbbbbbbb....',
      '...bbbbbbbb.....',
      '.....bbbb.......',
      '................',
      '................',
    ],
    layers: {
      b: { brand: '#1d63ed', mono: '#8c8c8c' },
      c: { brand: '#2496ed', mono: '#bfbfbf' },
      w: { brand: '#ffffff', mono: '#f2f2f2' },
    },
  },
  // A stylized script page in Google's colours, not the vendor's mark.
  'apps-script': {
    name: 'Google Apps Script',
    rows: [
      '................',
      '...wwwwwwww.....',
      '...w......ww....',
      '...w.......ww...',
      '...w........w...',
      '...w.yyyyy..w...',
      '...w........w...',
      '...w.bbbbbbbw...',
      '...w........w...',
      '...w.gggggg.w...',
      '...w........w...',
      '...w.yyyy...w...',
      '...w........w...',
      '...wwwwwwwwww...',
      '................',
      '................',
    ],
    layers: {
      w: { brand: '#ffffff', mono: '#f2f2f2' },
      y: { brand: '#f6b704', mono: '#e6e6e6' },
      b: { brand: '#4285f4', mono: '#a6a6a6' },
      g: { brand: '#0f9d58', mono: '#8c8c8c' },
    },
  },
  json: {
    name: 'JSON',
    label: { pt: 'Cache JSON', en: 'JSON cache' },
    rows: [
      '................',
      '................',
      '...aaa....aaa...',
      '..a..........a..',
      '..a..........a..',
      '..a..........a..',
      '..a..........a..',
      'aa............aa',
      '..a..........a..',
      '..a..........a..',
      '..a..........a..',
      '..a..........a..',
      '...aaa....aaa...',
      '................',
      '................',
      '................',
    ],
    layers: {
      a: { brand: '#f5a623', mono: '#bfbfbf' },
    },
  },
  tailwind: {
    name: 'Tailwind CSS',
    rows: [
      '................',
      '................',
      '................',
      '.......cccc.....',
      '.....cccccccc..c',
      '...ccc.....cccc.',
      '.cc.............',
      '................',
      '....cccc........',
      '..cccccccc..c...',
      'ccc.....cccc....',
      'c...............',
      '................',
      '................',
      '................',
      '................',
    ],
    layers: {
      c: { brand: '#38bdf8', mono: '#bfbfbf' },
    },
  },
  vite: {
    name: 'Vite',
    rows: [
      '................',
      '................',
      '................',
      '................',
      'pppppppppppppppp',
      '.ppppppyyyppppp.',
      '..pppppyyppppp..',
      '...ppyyyyyppp...',
      '....pppyyppp....',
      '.....ppyypp.....',
      '......pyyp......',
      '.......pp.......',
      '................',
      '................',
      '................',
      '................',
    ],
    layers: {
      p: { brand: '#646cff', mono: '#8c8c8c' },
      y: { brand: '#ffc517', mono: '#e6e6e6' },
    },
  },
  vercel: {
    name: 'Vercel',
    rows: [
      '................',
      '................',
      '................',
      '.......ww.......',
      '......wwww......',
      '.....wwwwww.....',
      '....wwwwwwww....',
      '...wwwwwwwwww...',
      '..wwwwwwwwwwww..',
      '.wwwwwwwwwwwwww.',
      'wwwwwwwwwwwwwwww',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
    layers: {
      w: { brand: '#ffffff', mono: '#f2f2f2' },
    },
  },
} as const satisfies Record<string, Logo>;

export type LogoName = keyof typeof LOGOS;
export const logoNames = Object.keys(LOGOS) as LogoName[];

export function technologyName(id: LogoName, locale: Locale): string {
  const technology: Logo = LOGOS[id];
  return technology.label?.[locale] ?? technology.name;
}

/** A logo's layers as paths on its 16×16 grid, in paint order. */
export function logoLayers(name: LogoName): { d: string; brand: string; mono: string }[] {
  const { rows, layers } = LOGOS[name] as Logo;
  return Object.entries(layers)
    .map(([ch, layer]) => ({ d: gridPath(rows, ch), ...layer }))
    .filter(({ d }) => d);
}

export const LOGO_SIZE = SIZE;
