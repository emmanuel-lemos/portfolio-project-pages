/**
 * The 404 title screen: the approved "Project Pages 404" art (404-handoff) over the approved night
 * city (404-city), both copied byte for byte into src/assets/not-found/. Nothing here draws, edits
 * or recolours a pixel: every position, frame, hold and speed is read from the two packs' own files.
 *
 * Title (320 × 224 logical canvas): `animation-timeline.json` gives the draw order and native
 * top-left of each layer, the localized text layers, the cat's 6-cell sheet (88 × 83, anchored at
 * 117, 32, clipped above canvas row 108 so it rises from behind the ribbon), the eye patch for
 * blinks and the 30-tick timeline. Its loop (34 s) opens with the entrance (a palette fade from
 * dark, a still beat, the cat rising) and closes with the exit; the page plays the entrance once and
 * then loops only the stretch between them, where the cat is up and the emblem is unshaded.
 *
 * City (512 × 288 logical canvas): sky, far, mid and near, stacked at 0, 0. `404-city.svg` is the
 * pack's own animated composition; it is read at build time (never shipped) for the strips'
 * speeds, the stepped reveal, its mask colour and the star glints over the sky, so the layered
 * page moves exactly like the pack's APNG preview.
 */
import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n';
import timeline from '../assets/not-found/title/animation-timeline.json';
import citySvg from '../assets/not-found/city/404-city.svg?raw';
import wingLeft from '../assets/not-found/title/404-wing-left.png';
import wingRight from '../assets/not-found/title/404-wing-right.png';
import ring from '../assets/not-found/title/404-ring.png';
import catSheet from '../assets/not-found/title/404-cat-animation-spritesheet.png';
import plateBase from '../assets/not-found/title/404-plate-base.png';
import ribbonBase from '../assets/not-found/title/404-ribbon-base.png';
import text404 from '../assets/not-found/title/404-text-404.png';
import ribbonTextPt from '../assets/not-found/title/404-ribbon-text-pt.png';
import ribbonTextEn from '../assets/not-found/title/404-ribbon-text-en.png';
import plateTextPt from '../assets/not-found/title/404-plate-text-pt.png';
import plateTextEn from '../assets/not-found/title/404-plate-text-en.png';
import sky from '../assets/not-found/city/sky.png';
import far from '../assets/not-found/city/far.png';
import mid from '../assets/not-found/city/mid.png';
import near from '../assets/not-found/city/near.png';

/** One timeline row: startTick, durationTicks, frame (null hides the cat), offsetY, shadeSteps, eyeFrame. */
type Row = [start: number, duration: number, frame: number | null, offsetY: number, shade: number, eye: number];

const files: Record<string, ImageMetadata> = {
  '404-wing-left.png': wingLeft,
  '404-wing-right.png': wingRight,
  '404-ring.png': ring,
  '404-cat-animation-spritesheet.png': catSheet,
  '404-plate-base.png': plateBase,
  '404-ribbon-base.png': ribbonBase,
  '404-text-404.png': text404,
  '404-ribbon-text-pt.png': ribbonTextPt,
  '404-ribbon-text-en.png': ribbonTextEn,
  '404-plate-text-pt.png': plateTextPt,
  '404-plate-text-en.png': plateTextEn,
};

const file = (name: string) => {
  const image = files[name];
  if (!image) throw new Error(`404 title: ${name} is in animation-timeline.json but not imported`);
  return image;
};

export interface Layer {
  image: ImageMetadata;
  x: number;
  y: number;
}

const rows = timeline.timeline as Row[];
const [canvasWidth, canvasHeight] = timeline.canvas;
const [cellWidth, cellHeight] = timeline.character.size;
const [columns] = timeline.character.grid;
const [catX, catY] = timeline.character.anchorTopLeft;
const [eyeX, eyeY, eyeWidth, eyeHeight] = timeline.character.eyesPatchXYWH;
const tick = 1000 / timeline.ticksPerSecond;

/*
 * The idle stretch: from the first row with the cat up, unshaded and unshifted, to the first row
 * after it where it sinks again (the exit). Its first and last rows are the same resting pose, so it
 * loops without a seam. Everything before it is the entrance.
 */
const settled = (row: Row) => row[2] !== null && row[3] === 0 && row[4] === 0;
const idleIndex = rows.findIndex(settled);
const exitIndex = rows.findIndex((row, i) => i > idleIndex && !settled(row));
if (idleIndex < 1 || exitIndex < 0) throw new Error('404 title: no entrance / idle / exit in animation-timeline.json');
const intro = rows.slice(0, idleIndex);
const idle = rows.slice(idleIndex, exitIndex);
const idleStart = idle[0][0];
const idleTicks = rows[exitIndex][0] - idleStart;
const introTicks = idleStart;
if (intro.some(([, , frame, , , eye]) => (frame !== null && frame !== idle[0][2]) || eye !== 0)) {
  throw new Error('404 title: the entrance shows a pose other than the idle loop’s first frame');
}

const pct = (value: number) => `${+(value * 100).toFixed(4)}%`;

/** The emblem in draw order, then the per-language text layers. The cat sits at its draw slot. */
const drawOrder = timeline.drawOrder.map(([name, x, y]) => ({ name: name as string, x: x as number, y: y as number }));
const catSlot = drawOrder.findIndex(({ name }) => name === '404-cat-animation-spritesheet.png');

export const title = {
  width: canvasWidth,
  height: canvasHeight,
  /** The opaque bounds of the assembled art (both languages): the box the page fits to the screen. */
  bounds: { x: 28, y: 32, width: 264, height: 157 },
  below: drawOrder.slice(0, catSlot).map(({ name, x, y }): Layer => ({ image: file(name), x, y })),
  above: drawOrder.slice(catSlot + 1).map(({ name, x, y }): Layer => ({ image: file(name), x, y })),
  text: Object.fromEntries(
    Object.entries(timeline.locales).map(([locale, { textLayers }]) => [locale, textLayers.map(([name, x, y]) => ({ image: file(name as string), x: x as number, y: y as number }))]),
  ) as Record<Locale, Layer[]>,
  cat: {
    sheet: catSheet,
    x: catX,
    y: catY,
    width: cellWidth,
    height: cellHeight,
    columns,
    /** Rows at or below this canvas row are hidden behind the ribbon. */
    clipY: timeline.character.clipYExclusive,
    /** The pose shown without motion: the assembled master's. */
    still: timeline.character.staticFrame,
    eyes: { x: eyeX, y: eyeY, width: eyeWidth, height: eyeHeight },
  },
  /** One-time entrance and the looping idle, in milliseconds. */
  introMs: introTicks * tick,
  idleMs: idleTicks * tick,
  idleStartTick: idleStart,
  ramp: timeline.entranceRamp,
};

/*
 * The entrance's palette steps: every emblem colour is a step of `entranceRamp`, and "shade n" draws
 * each colour n steps darker (clamped to the first). The ramp's red channel rises strictly, so the
 * step is a function of red alone: an SVG filter copies red into green and blue, then looks each
 * channel up in a 256-entry table (reds off the ramp never occur in the emblem: they map to 0; each
 * entry sits a quarter level above its 8-bit value, so it lands on it whether the renderer rounds or
 * truncates). Applied only to the emblem, only during the entrance; the files
 * are never altered.
 */
const ramp = timeline.entranceRamp.map((hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)));
if (ramp.some(([r], i) => i > 0 && r <= ramp[i - 1][0])) throw new Error('404 title: the ramp’s red channel must rise strictly');
const shadeSteps = [...new Set(intro.map((row) => row[4]).filter((n) => n > 0))].sort((a, b) => b - a);

export const shadeFilters = shadeSteps.map((steps) => {
  const channel = (c: number) =>
    Array.from({ length: 256 }, (_, red) => {
      const index = ramp.findIndex(([r]) => r === red);
      return index < 0 ? 0 : +((ramp[Math.max(0, index - steps)][c] + 0.25) / 255).toFixed(5);
    }).join(' ');
  return { id: `pp404-shade-${steps}`, r: channel(0), g: channel(1), b: channel(2) };
});

/* ---------- Keyframes, generated from the timeline (all step-end: each row holds its value) ---------- */

const keyframes = (name: string, frames: [number, string][]) => `@keyframes ${name}{${frames.map(([at, body]) => `${pct(at)}{${body}}`).join('')}}`;

const riseFrames: [number, string][] = intro.map(([start, , frame, offsetY]) => [
  start / introTicks,
  `visibility:${frame === null ? 'hidden' : 'visible'};transform:translateY(calc(var(--u) * ${offsetY}))`,
]);
riseFrames.push([1, 'visibility:visible;transform:none']);

const shadeFrames: [number, string][] = intro.map(([start, , , , shade]) => [start / introTicks, `filter:${shade ? `url(#pp404-shade-${shade})` : 'none'}`]);
shadeFrames.push([1, 'filter:none']);

const at = (start: number) => (start - idleStart) / idleTicks;
const catFrames: [number, string][] = idle.map(([start, , frame]) => [at(start), `transform:translateX(calc(-100% * ${frame} / ${columns}))`]);
catFrames.push([1, catFrames[0][1]]);
const eyeFrames: [number, string][] = idle.map(([start, , , , , eye]) => [
  at(start),
  `visibility:${eye ? 'visible' : 'hidden'};transform:translateX(calc(-100% * ${eye} / ${columns}))`,
]);
eyeFrames.push([1, eyeFrames[0][1]]);

/* ---------- City ---------- */

const svgMatch = (pattern: RegExp, what: string) => {
  const match = citySvg.match(pattern);
  if (!match) throw new Error(`404 city: ${what} not found in 404-city.svg`);
  return match;
};

/** Speed of each strip in native pixels per second: the distance and duration of its SVG keyframes. */
const strip = (name: 'far' | 'mid' | 'near') => {
  const [, distance] = svgMatch(new RegExp(`@keyframes ${name}\\{to\\{transform:translateX\\(-(\\d+)px\\)\\}\\}`), `${name} keyframes`);
  const [, seconds] = svgMatch(new RegExp(`\\.${name}\\{animation:${name} ([\\d.]+)s steps\\(\\d+,end\\) infinite\\}`), `${name} animation`);
  return +distance / +seconds;
};

const [, revealSeconds, revealSteps] = svgMatch(/\.mask\{animation:reveal ([\d.]+)s steps\((\d+),end\) both\}/, 'mask reveal');
const [, maskColor] = svgMatch(/<rect class="mask"[^>]* fill="(#[0-9A-Fa-f]{6})"/, 'mask colour');
const [, shimmerVisible] = svgMatch(/@keyframes shimmer\{0%\{opacity:1\}([\d.]+)%,100%\{opacity:0\}\}/, 'shimmer keyframes');
const glints = [...citySvg.matchAll(/<g opacity="0" style="animation:shimmer ([\d.]+)s step-end ([\d.]+)s infinite">(.*?)<\/g>/g)].map(([, period, delay, markup]) => ({
  period: +period,
  delay: +delay,
  markup,
}));
if (!glints.length) throw new Error('404 city: no glints in 404-city.svg');

export const city = {
  width: sky.width,
  height: sky.height,
  sky,
  strips: [
    { name: 'far', image: far, speed: strip('far') },
    { name: 'mid', image: mid, speed: strip('mid') },
    { name: 'near', image: near, speed: strip('near') },
  ],
  glints,
  shimmerVisible: +shimmerVisible,
  reveal: { ms: +revealSeconds * 1000, steps: +revealSteps, color: maskColor },
};

/** Every generated keyframe rule, for one inline <style>. Names are prefixed: they are global. */
export const keyframesCss = [
  keyframes('pp404-rise', riseFrames),
  keyframes('pp404-shade', shadeFrames),
  keyframes('pp404-cat', catFrames),
  keyframes('pp404-eyes', eyeFrames),
  `@keyframes pp404-glint{0%{opacity:1}${city.shimmerVisible}%,100%{opacity:0}}`,
].join('\n');
