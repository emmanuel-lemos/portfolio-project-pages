/**
 * How a row-based card grid arranges `count` items when at most `maxColumns` fit a row. Cards keep
 * the width they have in a full row; the grid only decides how many columns it uses and where an
 * incomplete last row starts, so that row can sit centred under the full ones. Derived from the
 * content alone, never from a project.
 *
 * - Up to `maxColumns` items: one row of exactly that many.
 * - More: the widest column count that fills every row (6 of 3 → 3 + 3, 4 of 3 → 2 + 2); when none
 *   does, the one that leaves the fullest last row (5 of 3 → 3 + 2, 7 of 4 → 4 + 3), never a lone
 *   card where a fuller row is possible.
 */
export interface CardGrid {
  columns: number;
  rows: number;
  /** Items in the incomplete last row; 0 when every row is full. */
  remainder: number;
  /** Index of the first item of the incomplete last row (`count` when there is none). */
  lastRowStart: number;
}

export function cardGrid(count: number, maxColumns: number): CardGrid {
  let columns = Math.max(1, Math.min(count, maxColumns));
  if (count > maxColumns) {
    const options = Array.from({ length: maxColumns - 1 }, (_, i) => maxColumns - i);
    columns = options.find((option) => count % option === 0) ?? options.reduce((best, option) => (count % option > count % best ? option : best));
  }
  const remainder = count % columns;
  return { columns, rows: Math.ceil(count / columns), remainder, lastRowStart: count - remainder };
}
