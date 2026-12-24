/**
 * Tiny pixel-art rasterizer for the retro desktop icons.
 *
 * Icons are described as layers of simple shapes on a 32×32 design grid.
 * At render time they are rasterized onto a pixel grid that matches the
 * requested size (1 screen pixel per art pixel for small icons, 2 for large
 * ones), so every icon stays crisp and blocky at any size. Each layer gets
 * a dark outline, a light bevel on its top-left edge and ordered-dither
 * shading, which is how classic early-2000s desktop icons were drawn.
 */

export type Shape =
  | { t: "rect"; x: number; y: number; w: number; h: number; r?: number }
  | { t: "ellipse"; cx: number; cy: number; rx: number; ry: number }
  | { t: "poly"; pts: [number, number][] }
  | { t: "line"; pts: [number, number][]; w: number };

export type Layer = {
  shapes: Shape[];
  /** Pixels inside any of these shapes are removed from the layer. */
  cut?: Shape[];
  /** Restricts the layer to this shape (e.g. hills inside a screen). */
  clip?: Shape;
  /** Colours from light (top-left) to dark (bottom-right). */
  ramp: string[];
  /** Outline colour. Omit for flat details such as text and glyphs. */
  outline?: string;
  /** Light bevel along the top-left inner edge. Defaults to true when outlined. */
  bevel?: boolean;
};

export type PixelIcon = Layer[];

export type Pixel = { x: number; y: number; w: number; color: string };

const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
].map((row) => row.map((v) => (v + 0.5) / 16));

const SHADOW = "rgba(0,0,0,0.3)";

function distToSegment(
  px: number,
  py: number,
  [ax, ay]: [number, number],
  [bx, by]: [number, number],
) {
  const dx = bx - ax;
  const dy = by - ay;
  const len = dx * dx + dy * dy;
  const t =
    len === 0
      ? 0
      : Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

function inside(s: Shape, x: number, y: number, unit: number): boolean {
  switch (s.t) {
    case "rect": {
      // Thin details never drop below one art pixel.
      const w = Math.max(s.w, unit);
      const h = Math.max(s.h, unit);
      const x0 = s.x - (w - s.w) / 2;
      const y0 = s.y - (h - s.h) / 2;
      if (x < x0 || x > x0 + w || y < y0 || y > y0 + h) return false;
      const r = Math.min(s.r ?? 0, w / 2, h / 2);
      if (r <= 0) return true;
      const cx = Math.max(x0 + r, Math.min(x, x0 + w - r));
      const cy = Math.max(y0 + r, Math.min(y, y0 + h - r));
      return Math.hypot(x - cx, y - cy) <= r;
    }
    case "ellipse": {
      const nx = (x - s.cx) / s.rx;
      const ny = (y - s.cy) / s.ry;
      return nx * nx + ny * ny <= 1;
    }
    case "poly": {
      let hit = false;
      for (let i = 0, j = s.pts.length - 1; i < s.pts.length; j = i++) {
        const [xi, yi] = s.pts[i];
        const [xj, yj] = s.pts[j];
        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi)
          hit = !hit;
      }
      return hit;
    }
    case "line": {
      const half = Math.max(s.w / 2, unit * 0.5);
      for (let i = 0; i < s.pts.length - 1; i++) {
        if (distToSegment(x, y, s.pts[i], s.pts[i + 1]) <= half) return true;
      }
      return false;
    }
  }
}

export function rasterize(icon: PixelIcon, res: number): Pixel[] {
  const unit = 32 / res;
  const grid: (string | null)[] = new Array(res * res).fill(null);

  for (const layer of icon) {
    const mask = new Uint8Array(res * res);
    let minX = res,
      minY = res,
      maxX = -1,
      maxY = -1;
    for (let py = 0; py < res; py++) {
      for (let px = 0; px < res; px++) {
        const x = (px + 0.5) * unit;
        const y = (py + 0.5) * unit;
        if (!layer.shapes.some((s) => inside(s, x, y, unit))) continue;
        if (layer.cut?.some((s) => inside(s, x, y, 0))) continue;
        if (layer.clip && !inside(layer.clip, x, y, 0)) continue;
        mask[py * res + px] = 1;
        minX = Math.min(minX, px);
        maxX = Math.max(maxX, px);
        minY = Math.min(minY, py);
        maxY = Math.max(maxY, py);
      }
    }
    if (maxX < 0) continue;

    const on = (px: number, py: number) =>
      px >= 0 && py >= 0 && px < res && py < res && mask[py * res + px] === 1;
    const edge = (px: number, py: number) =>
      !on(px - 1, py) || !on(px + 1, py) || !on(px, py - 1) || !on(px, py + 1);
    const bw = Math.max(1, maxX - minX);
    const bh = Math.max(1, maxY - minY);
    const n = layer.ramp.length;
    const bevel = layer.bevel ?? Boolean(layer.outline);

    for (let py = minY; py <= maxY; py++) {
      for (let px = minX; px <= maxX; px++) {
        if (!on(px, py)) continue;
        let color: string;
        if (layer.outline && edge(px, py)) {
          color = layer.outline;
        } else if (
          bevel &&
          res >= 14 &&
          ((layer.outline ? edge(px - 1, py) || edge(px, py - 1) : false) ||
            !on(px - 1, py) ||
            !on(px, py - 1))
        ) {
          color = layer.ramp[0];
        } else {
          const t = ((px - minX) / bw) * 0.35 + ((py - minY) / bh) * 0.65;
          const v = t * (n - 1);
          const i = Math.floor(v);
          const pick = v - i > BAYER[py % 4][px % 4] ? i + 1 : i;
          color = layer.ramp[Math.min(n - 1, pick)];
        }
        grid[py * res + px] = color;
      }
    }
  }

  // One-pixel drop shadow to the lower right.
  if (res >= 18) {
    const solid = grid.slice();
    for (let py = 1; py < res; py++) {
      for (let px = 1; px < res; px++) {
        if (
          !solid[py * res + px] &&
          solid[(py - 1) * res + (px - 1)] &&
          solid[(py - 1) * res + (px - 1)] !== SHADOW
        ) {
          grid[py * res + px] = SHADOW;
        }
      }
    }
  }

  // Merge horizontal runs of the same colour into single rects.
  const out: Pixel[] = [];
  for (let py = 0; py < res; py++) {
    let px = 0;
    while (px < res) {
      const color = grid[py * res + px];
      if (!color) {
        px++;
        continue;
      }
      let w = 1;
      while (px + w < res && grid[py * res + px + w] === color) w++;
      out.push({ x: px, y: py, w, color });
      px += w;
    }
  }
  return out;
}
