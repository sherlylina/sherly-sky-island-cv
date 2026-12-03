export type Ctx = CanvasRenderingContext2D;

/** Fill a pixel-aligned rectangle. */
export const R = (g: Ctx, c: string, x: number, y: number, w: number, h: number) => {
  g.fillStyle = c;
  g.fillRect(Math.floor(x), Math.floor(y), w, h);
};

export const mix = (a: number[], b: number[], t: number) =>
  `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(",")})`;

export function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Filled pixel disc. */
export function disc(g: Ctx, cx: number, cy: number, r: number, color: string) {
  for (let dy = -r; dy <= r; dy++) {
    const hw = Math.round(Math.sqrt(Math.max(0, r * r - dy * dy)));
    R(g, color, cx - hw, cy + dy, hw * 2 + 1, 1);
  }
}

/** Half-ellipse dome, widest at the bottom (baseY). */
export function dome(
  g: Ctx, cx: number, baseY: number, rx: number, ry: number,
  color: string, dark: string, light: string, stripe = 7,
) {
  for (let i = 0; i < ry; i++) {
    const hw = Math.round(rx * Math.sqrt(1 - (i / ry) * (i / ry)));
    const y = baseY - 1 - i;
    R(g, color, cx - hw, y, hw * 2, 1);
    for (let sx = -rx + stripe; sx < rx; sx += stripe) {
      if (Math.abs(sx) < hw) R(g, dark, cx + sx, y, 1, 1);
    }
    R(g, light, cx - hw, y, Math.min(3, hw), 1);
    R(g, "rgba(40,20,80,.16)", cx + hw - Math.min(3, hw), y, Math.min(3, hw), 1);
  }
}

/** Pointed cone roof, widest at the bottom (baseY). */
export function cone(
  g: Ctx, cx: number, baseY: number, rx: number, h: number,
  color: string, dark: string, light: string, shingle = 4,
) {
  for (let i = 0; i < h; i++) {
    const hw = Math.max(1, Math.round(rx * (1 - i / h)));
    const y = baseY - 1 - i;
    R(g, color, cx - hw, y, hw * 2, 1);
    if (i % shingle === shingle - 1) R(g, dark, cx - hw, y, hw * 2, 1);
    R(g, light, cx - hw, y, Math.min(2, hw), 1);
    R(g, "rgba(40,20,80,.2)", cx + hw - Math.min(4, hw), y, Math.min(4, hw), 1);
  }
}
