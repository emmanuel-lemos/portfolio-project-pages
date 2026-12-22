export interface Size {
  width: number;
  height: number;
}

export interface Rect extends Size {
  x: number;
  y: number;
}

export const CAPTURE_CHROME = 32;
const BORDER = 4;
// Three 24px controls, their gutters, frame and title-bar padding.
const MIN_TILE_WIDTH = 84;
const tileChrome = (width: number) => width <= 146 ? 46 : CAPTURE_CHROME; // Matches the two-row CSS caption.
const MIN_INSPECTION_WIDTH = 110; // Four controls in the inspector.

export function fitCapture(image: Size, area: Size, minimumWidth = MIN_TILE_WIDTH): Size {
  const scale = Math.max(0, Math.min(1, (area.width - BORDER) / image.width, (area.height - CAPTURE_CHROME) / image.height));
  return {
    width: Math.max(minimumWidth, image.width * scale + BORDER),
    height: image.height * scale + CAPTURE_CHROME,
  };
}

function balancedRows<T>(items: T[], count: number): T[][] {
  const rows: T[][] = [];
  let offset = 0;
  for (let remaining = count; remaining > 0; remaining--) {
    const length = Math.ceil((items.length - offset) / remaining);
    rows.push(items.slice(offset, offset + length));
    offset += length;
  }
  return rows;
}

/**
 * Try balanced shelves at each density, with and without a dedicated lead shelf. Fit a common
 * media-height budget to each shelf, with a larger budget for the lead. The score uses log area
 * so several legible windows beat one large window and several unreadable ones.
 */
export function tileCaptures(images: Size[], area: Size): Rect[] {
  // Reduce gutters only where three full control strips would otherwise force an extra row.
  const densePhone = images.length > 6 && area.width < 3 * MIN_TILE_WIDTH + 32;
  const gap = densePhone ? 4 : area.width < 580 ? 8 : 14;
  const width = area.width - 2 * gap;
  const height = area.height - 2 * gap;
  const items = images.map((image, index) => ({ image, index }));
  let score = -Infinity;
  let best: Rect[] = [];

  const evaluate = (shelves: typeof items[]) => {
    const contentHeight = height - gap * (shelves.length - 1) - CAPTURE_CHROME * shelves.length;
    if (contentHeight <= 0) return;
    const leadRows = shelves.map((row) => row.some(({ index }) => index === 0));
    const weights = shelves.map((row, i) => {
      const meanRatio = row.reduce((sum, { image }) => sum + image.width / image.height, 0) / row.length;
      return (leadRows[i] ? 1.26 : 1) * (meanRatio < 0.85 ? 1.2 : 1);
    });
    const fits = shelves.map((row, i) => {
      const availableWidth = width - gap * (row.length - 1);
      if (availableWidth < row.length * MIN_TILE_WIDTH) return null;
      const sizesAt = (mediaHeight: number) => row.map(({ image, index }) => {
        const fitted = fitCapture(image, {
          width: availableWidth,
          height: mediaHeight * (index !== 0 && leadRows[i] ? 0.79 : 1) + CAPTURE_CHROME,
        });
        return { width: fitted.width, height: fitted.height - CAPTURE_CHROME + tileChrome(fitted.width) };
      });
      let low = 0;
      let high = contentHeight;
      for (let pass = 0; pass < 16; pass++) {
        const middle = (low + high) / 2;
        if (sizesAt(middle).reduce((sum, size) => sum + size.width, 0) <= availableWidth) low = middle;
        else high = middle;
      }
      const limit = low;
      return { limit, sizesAt, weight: weights[i] };
    });
    if (fits.some((fit) => fit === null)) return;
    const shelvesToFit = fits.filter((fit) => fit !== null);
    // Width-limited shelves release their unused height to the other shelves.
    let low = 0;
    let high = contentHeight;
    for (let pass = 0; pass < 16; pass++) {
      const middle = (low + high) / 2;
      const used = shelvesToFit.reduce((sum, { limit, weight, sizesAt }) =>
        sum + Math.max(...sizesAt(Math.min(limit, middle * weight)).map(size => size.height)), 0);
      if (used + gap * (shelves.length - 1) <= height) low = middle;
      else high = middle;
    }
    const rows = shelvesToFit.map(({ limit, sizesAt, weight }) => sizesAt(Math.min(limit, low * weight)));
    const heights = rows.map((row) => Math.max(...row.map((size) => size.height)));
    const totalHeight = heights.reduce((sum, h) => sum + h, 0) + gap * (rows.length - 1);
    if (totalHeight > height + 0.01) return;
    let y = (area.height - totalHeight) / 2;
    const plan: Rect[] = [];
    for (const [r, row] of rows.entries()) {
      const rowWidth = row.reduce((sum, size) => sum + size.width, 0) + gap * (row.length - 1);
      let x = (area.width - rowWidth) / 2;
      for (const [c, size] of row.entries()) {
        plan[shelves[r][c].index] = { ...size, x, y: y + (heights[r] - size.height) / 2 };
        x += size.width + gap;
      }
      y += heights[r] + gap;
    }
    const lead = plan[0];
    const distance = Math.hypot((lead.x + lead.width / 2) / area.width - 0.5, (lead.y + lead.height / 2) / area.height - 0.5);
    const mediaAreas = plan.map((box, i) => {
      const mediaHeight = box.height - tileChrome(box.width);
      return mediaHeight ** 2 * images[i].width / images[i].height;
    });
    const hierarchy = Math.log1p(Math.max(...mediaAreas)) - Math.log1p(mediaAreas[0]);
    const value = mediaAreas.reduce((sum, area, i) => sum + Math.log1p(area) * (i === 0 ? 1.38 : 1), 0)
      - distance * 1.5 - hierarchy * 7;
    if (value > score) {
      score = value;
      best = plan;
    }
  };

  const centerLead = (shelves: typeof items[]) => {
    const row = shelves.findIndex((items) => items.some(({ index }) => index === 0));
    const [leadShelf] = shelves.splice(row, 1);
    const [lead] = leadShelf.splice(leadShelf.findIndex(({ index }) => index === 0), 1);
    const ratios = leadShelf.map(({ image }) => image.width / image.height);
    const half = ratios.reduce((sum, ratio) => sum + ratio, 0) / 2;
    let width = 0;
    let middle = 0;
    for (const [i, ratio] of ratios.entries()) {
      if (Math.abs(width + ratio - half) >= Math.abs(width - half)) break;
      width += ratio;
      middle = i + 1;
    }
    leadShelf.splice(middle, 0, lead);
    shelves.splice(Math.floor(shelves.length / 2), 0, leadShelf);
    return shelves;
  };

  const portraits = items.filter(({ image }) => image.width < image.height);
  const landscapes = items.filter(({ image }) => image.width >= image.height);
  for (let rows = 1; rows <= items.length && rows * (CAPTURE_CHROME + gap) <= height + gap; rows++) {
    evaluate(centerLead(balancedRows(items, rows)));
    if (rows > 1) {
      const peers = balancedRows(items.slice(1), rows - 1);
      peers.splice(Math.floor((rows - 1) / 2), 0, [items[0]]);
      evaluate(peers);
    }
    if (portraits.length && landscapes.length && rows <= Math.max(portraits.length, landscapes.length)) {
      const portraitRows = balancedRows(portraits, rows).reverse();
      const mixed = balancedRows(landscapes, rows).map((row, i) => [...row, ...portraitRows[i]]);
      evaluate(centerLead(mixed.filter((row) => row.length)));
    }
  }

  // A portrait shelf lets tall captures use the depth without widening their landscape peers.
  if (portraits.length && landscapes.length) {
    for (let rows = 1; rows <= landscapes.length; rows++) {
      const shelves = balancedRows(landscapes, rows);
      shelves.push(portraits);
      evaluate(shelves);
    }
  }

  return best;
}

export const clampPosition = (ideal: number, extent: number, limit: number, pad: number) =>
  Math.max(pad, Math.min(ideal, limit - extent - pad));

interface InspectionPair extends Size {
  capture: Rect;
  terminal: Rect;
}

const areaOf = ({ width, height }: Size) => width * height;

/** Favor a corner cascade when it preserves most of the image's display area. */
export function inspectionPair(source: Size, terminal: Size, space: Size, narrow: boolean): InspectionPair {
  const overlap = narrow ? -8 : 2;
  const stacked = fitCapture(source, { width: space.width, height: space.height - terminal.height + overlap }, MIN_INSPECTION_WIDTH);
  const beside = narrow ? null : fitCapture(source, { width: space.width - terminal.width + overlap, height: space.height }, MIN_INSPECTION_WIDTH);
  if (beside && areaOf(beside) >= areaOf(stacked) * 0.9) {
    // Let the info window hang a little below the capture when the workspace has room.
    const drop = Math.min(16, space.height - beside.height);
    const terminalY = Math.max(0, beside.height + drop - terminal.height);
    return {
      width: beside.width + terminal.width - overlap,
      height: Math.max(beside.height, terminalY + terminal.height),
      capture: { ...beside, x: 0, y: 0 },
      terminal: { ...terminal, x: beside.width - overlap, y: terminalY },
    };
  }
  const width = Math.max(stacked.width, terminal.width);
  const captureX = (width - stacked.width) / 2;
  return {
    width,
    height: stacked.height + terminal.height - overlap,
    capture: { ...stacked, x: captureX, y: 0 },
    terminal: { ...terminal, x: narrow ? (width - terminal.width) / 2 : width - terminal.width, y: stacked.height - overlap },
  };
}

export function placeInspection(pair: InspectionPair, space: Size, pad: number) {
  const ideal = (space.width - pair.capture.width) / 2 - pair.capture.x;
  return { x: clampPosition(ideal, pair.width, space.width, pad), y: (space.height - pair.height) / 2 };
}
