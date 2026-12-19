import { n, rng } from './prng.ts';

/* ------------------------------------------------------------------------------------------------
 * Torn paper. A tear is a jittered line: mostly small fibres, now and then a deeper bite. The paper
 * shape is the area below the line; a second, slightly higher line is the white fibre core that a
 * real tear exposes.
 * ---------------------------------------------------------------------------------------------- */
function tearLine(width: number, depth: number, seed: number, from: 'left' | 'right' = 'left'): [number, number][] {
  const r = rng(seed);
  const pts: [number, number][] = [];
  let x = 0;
  while (x < width) {
    const bite = r() < 0.12 ? depth : depth * 0.45;
    pts.push([x, depth * 0.2 + r() * bite * 0.8]);
    x += 3 + r() * 9;
  }
  pts.push([width, depth * 0.2 + r() * depth * 0.4]);
  return from === 'left' ? pts : pts.reverse();
}

/** Paper torn along its top edge, filling `height`. Returns the fibre and the paper face. */
export function tornEdge(width: number, height: number, depth: number, seed: number) {
  const line = tearLine(width, depth, seed);
  const face = `M${line.map(([x, y]) => `${n(x)} ${n(y + 3)}`).join('L')}L${width} ${height}L0 ${height}z`;
  const fibre = `M${line.map(([x, y]) => `${n(x)} ${n(Math.max(0, y - 1.5 - (x % 7) / 4))}`).join('L')}L${width} ${height}L0 ${height}z`;
  return { face, fibre };
}

/** A strip of paper torn along both long edges: `length` × `thickness`, before rotation. */
export function tornStrip(length: number, thickness: number, depth: number, seed: number): string {
  const top = tearLine(length, depth, seed);
  const bottom = tearLine(length, depth, seed + 101, 'right').map(([x, y]) => [x, thickness - y] as [number, number]);
  return `M${[...top, ...bottom].map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}z`;
}

/* ------------------------------------------------------------------------------------------------
 * Sheet tear: a hand-torn edge for a whole printed sheet. Three scales, so it never reads as a
 * zigzag: long, gentle swells (where the hand pulled), uneven notches along them, and now and then
 * a deeper bite or a tongue of paper left hanging. The white fibre core varies too: a hairline along most of the edge, a wider
 * exposed band where the paper peeled. Periodic over `width`, so the tile meets itself seamlessly.
 * ---------------------------------------------------------------------------------------------- */
export function periodicNoise(width: number, step: number, r: () => number) {
  const count = Math.max(2, Math.round(width / step));
  const knots = Array.from({ length: count }, () => r());
  return (x: number) => {
    const t = (((x / width) * count) % count + count) % count;
    const i = Math.floor(t);
    const f = t - i;
    const s = f * f * (3 - 2 * f);
    return knots[i] * (1 - s) + knots[(i + 1) % count] * s;
  };
}

/**
 * Returns paths (in a `width` × `height` box) for a sheet torn along its bottom edge: `face` is the
 * printed paper, `fibre` the white core showing just past it. `edge: 'top'` mirrors both, for a
 * sheet torn along its top. White = paper, for use as masks.
 */
export function sheetTear(width: number, height: number, seed: number, edge: 'top' | 'bottom' = 'bottom') {
  const r = rng(seed);
  const swell = periodicNoise(width, 340, r);
  const ripple = periodicNoise(width, 36, r);
  const peel = periodicNoise(width, 190, r);
  const pts: { x: number; y: number; f: number }[] = [];
  let bite = 0;
  let biteW = 0;
  let biteD = 0; // > 0 bites into the paper, < 0 leaves a tongue
  for (let x = 0; x < width; ) {
    // Paper reaches between ~20% and ~75% of the box; the rest is room for bites and fibre.
    let y = height * (0.2 + swell(x) * 0.34 + ripple(x) * 0.18) + (r() - 0.5) * 3.6;
    if (bite <= 0 && x > 40 && x < width - 120 && r() < 0.03) {
      biteW = 16 + r() * 70;
      biteD = height * (r() < 0.7 ? 0.1 + r() * 0.16 : -(0.08 + r() * 0.1));
      bite = biteW;
    }
    let f = 1 + Math.max(0, peel(x) - 0.55) * 14;
    const step = bite > 0 ? 2 + r() * 3 : 3 + r() * (r() < 0.2 ? 22 : 9);
    if (bite > 0) {
      const p = 1 - bite / biteW;
      y -= biteD * Math.sin(Math.PI * Math.pow(p, 0.7));
      f += 2;
      bite -= step;
    }
    pts.push({ x, y: Math.max(1, y), f });
    x += step;
  }
  pts.push({ x: width, y: pts[0].y, f: pts[0].f });
  const flip = (y: number) => (edge === 'bottom' ? y : height - y);
  const close = edge === 'bottom' ? `L${width} 0L0 0z` : `L${width} ${height}L0 ${height}z`;
  const line = (dy: (p: { f: number }) => number) => `M${pts.map((p) => `${n(p.x)} ${n(flip(Math.min(height, p.y + dy(p))))}`).join('L')}${close}`;
  return { face: line(() => 0), fibre: line((p) => p.f) };
}

/* ------------------------------------------------------------------------------------------------
 * Pixel dissolve: the edge of a solid band fading into the dark around it, one cell size only.
 * Two parts, both on the same grid:
 *
 *  - A skyline: the solid edge itself, drawn as pixel-art steps. It follows a slow wave, but only
 *    moves one row at a time and only after a minimum run, so it reads as long, even terraces.
 *  - Dust: past the skyline, cells lit against a blue-noise threshold map. Blue noise keeps lit
 *    cells evenly apart (no clumps, no rows, no stripes) while staying irregular, and the density
 *    eases off over `span` rows, so the band thins out instead of crumbling.
 * Periodic across `cols` (the wave, the noise map and the steps), so the tile repeats seamlessly.
 * ---------------------------------------------------------------------------------------------- */

/**
 * Void-and-cluster ranks (Ulichney) on a `cols` × `rows` grid that wraps along x: each cell gets a
 * threshold in (0, 1), and any threshold level lights an evenly spread set of cells.
 */
function blueNoise(cols: number, rows: number, seed: number, sigma = 1.6) {
  const r = rng(seed);
  const size = cols * rows;
  const reach = Math.ceil(sigma * 3);
  const on = new Uint8Array(size);
  const energy = new Float64Array(size);
  // Each lit cell spreads a Gaussian over its neighbours; crowded cells have high energy.
  const splat = (i: number, sign: 1 | -1) => {
    const x0 = i % cols;
    const y0 = Math.floor(i / cols);
    for (let dy = -reach; dy <= reach; dy++) {
      const y = y0 + dy;
      if (y < 0 || y >= rows) continue;
      for (let dx = -reach; dx <= reach; dx++) {
        energy[y * cols + ((x0 + dx + cols) % cols)] += sign * Math.exp(-(dx * dx + dy * dy) / (2 * sigma * sigma));
      }
    }
  };
  const tightest = () => {
    let k = -1;
    for (let i = 0; i < size; i++) if (on[i] && (k < 0 || energy[i] > energy[k])) k = i;
    return k;
  };
  const emptiest = () => {
    let k = -1;
    for (let i = 0; i < size; i++) if (!on[i] && (k < 0 || energy[i] < energy[k])) k = i;
    return k;
  };
  const toggle = (i: number) => {
    on[i] ^= 1;
    splat(i, on[i] ? 1 : -1);
  };

  // A random 10% seed pattern, relaxed until the tightest cell is also the emptiest spot.
  const initial = Math.round(size * 0.1);
  for (let lit = 0; lit < initial; ) {
    const i = Math.floor(r() * size);
    if (!on[i]) {
      toggle(i);
      lit++;
    }
  }
  for (let pass = 0; pass < size; pass++) {
    const crowded = tightest();
    toggle(crowded);
    const gap = emptiest();
    toggle(gap);
    if (gap === crowded) break;
  }

  // Rank the seed cells by removing the most crowded first, then fill the largest voids.
  const rank = new Float64Array(size);
  const seedOn = on.slice();
  const seedEnergy = energy.slice();
  for (let k = initial - 1; k >= 0; k--) {
    const i = tightest();
    toggle(i);
    rank[i] = k;
  }
  on.set(seedOn);
  energy.set(seedEnergy);
  for (let k = initial; k < size; k++) {
    const i = emptiest();
    toggle(i);
    rank[i] = k;
  }
  return (x: number, t: number) => (rank[t * cols + x] + 0.5) / size;
}

export function pixelDissolve(opts: {
  cols: number;
  rows: number;
  seed: number;
  /** Which side of the band the dissolve is on: `top` grows upwards from the tile's bottom row. */
  side: 'top' | 'bottom';
  /** Height of the skyline's terraces, in rows above the band. */
  steps?: number;
  /** Shortest terrace, in cells. */
  minRun?: number;
  /** Rows of dust past the skyline. */
  span?: number;
  /** Dust density right against the skyline (0–1); it eases to nothing over `span`. */
  density?: number;
  /** Below this density the dust stops, so no lone cell strays far from the band. */
  floor?: number;
}): string {
  const { cols, rows, seed, side, steps = 3, minRun = 10, span = 9, density = 0.4, floor = 0.04 } = opts;
  const r = rng(seed);
  const threshold = blueNoise(cols, rows, seed + 1);

  // The skyline follows a slow wave of whole periods (so it tiles), held in terraces.
  const phase = [r(), r(), r()].map((p) => p * 2 * Math.PI);
  const wave = (x: number) => {
    const u = (x / cols) * 2 * Math.PI;
    return 0.5 + 0.32 * Math.sin(2 * u + phase[0]) + 0.13 * Math.sin(5 * u + phase[1]) + 0.05 * Math.sin(9 * u + phase[2]);
  };
  const skyline: number[] = [];
  let level = Math.round(wave(0) * steps);
  let run = 0;
  for (let x = 0; x < cols; x++) {
    const target = wave(x) * steps;
    if (run >= minRun && Math.abs(target - level) > 0.6) {
      level += Math.sign(target - level);
      run = 0;
    }
    skyline.push(level);
    run++;
  }

  const lit = (x: number, t: number) => {
    const past = t - skyline[x];
    if (past < 0) return true;
    const tone = past < span ? density * (1 - past / span) ** 1.5 : 0;
    return tone >= floor && tone > threshold(x, t);
  };

  const y = (t: number) => (side === 'bottom' ? t : rows - 1 - t);
  let d = '';
  for (let t = 0; t < rows; t++) {
    let x = 0;
    while (x < cols) {
      if (!lit(x, t)) {
        x++;
        continue;
      }
      const start = x;
      while (x < cols && lit(x, t)) x++;
      d += `M${start} ${y(t)}h${x - start}v1h${start - x}z`;
    }
  }
  return d;
}

/* ------------------------------------------------------------------------------------------------
 * Ordered dither (8×8 Bayer): the pixel dissolve of an old screen. Lit squares where tone beats the
 * threshold; horizontal runs are merged.
 * ---------------------------------------------------------------------------------------------- */
const BAYER = [
  [0, 48, 12, 60, 3, 51, 15, 63],
  [32, 16, 44, 28, 35, 19, 47, 31],
  [8, 56, 4, 52, 11, 59, 7, 55],
  [40, 24, 36, 20, 43, 27, 39, 23],
  [2, 50, 14, 62, 1, 49, 13, 61],
  [34, 18, 46, 30, 33, 17, 45, 29],
  [10, 58, 6, 54, 9, 57, 5, 53],
  [42, 26, 38, 22, 41, 25, 37, 21],
];

/**
 * With `gap` > 0 every lit pixel is drawn on its own, `1 - gap` wide, so the grid stays visible
 * (a field of bits rather than a smooth dissolve).
 */
export function dither(cols: number, rows: number, tone: (u: number, v: number) => number, seed = 7, gap = 0): string {
  const r = rng(seed);
  const size = n(1 - gap);
  let d = '';
  for (let y = 0; y < rows; y++) {
    let x = 0;
    while (x < cols) {
      const lit = (i: number) => tone(i / cols, y / rows) + (r() - 0.5) * 0.08 > (BAYER[y % 8][i % 8] + 0.5) / 64;
      if (!lit(x)) {
        x++;
        continue;
      }
      if (gap > 0) {
        d += `M${x} ${y}h${size}v${size}h-${size}z`;
        x++;
        continue;
      }
      const start = x;
      while (x < cols && lit(x)) x++;
      d += `M${start} ${y}h${x - start}v1h${start - x}z`;
    }
  }
  return d;
}
