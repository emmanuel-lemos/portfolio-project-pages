/** Seeded PRNG (mulberry32): the same seed always draws the same tear, so builds are reproducible. */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Trim to two decimals so generated paths stay compact. */
export const n = (value: number): string => String(Math.round(value * 100) / 100);
