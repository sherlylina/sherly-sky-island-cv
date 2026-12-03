import { R, mix, rng, type Ctx } from "./draw";

export function renderSky(vw: number, vh: number): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = vw;
  c.height = vh;
  const g = c.getContext("2d")!;
  const stops: [number, number[]][] = [
    [0, [104, 176, 238]], [0.35, [178, 196, 248]], [0.65, [246, 200, 238]], [1, [255, 226, 210]],
  ];
  for (let y = 0; y < vh; y += 3) {
    const u = y / vh;
    let i = 0;
    while (i < stops.length - 2 && u > stops[i + 1][0]) i++;
    const [u0, c0] = stops[i], [u1, c1] = stops[i + 1];
    R(g, mix(c0, c1, Math.min(1, Math.max(0, (u - u0) / (u1 - u0)))), 0, y, vw, 3);
  }
  // sun with a soft halo
  const sx = Math.round(vw * 0.8), sy = Math.round(vh * 0.2);
  const halo = g.createRadialGradient(sx, sy, 6, sx, sy, 60);
  halo.addColorStop(0, "rgba(255,248,210,.55)");
  halo.addColorStop(1, "rgba(255,248,210,0)");
  g.fillStyle = halo;
  g.fillRect(sx - 60, sy - 60, 120, 120);
  for (let dy = -13; dy <= 13; dy++) {
    const hw = Math.round(Math.sqrt(169 - dy * dy));
    R(g, "#fff6d0", sx - hw, sy + dy, hw * 2, 1);
  }
  return c;
}

export function drawCloud(g: Ctx, x: number, y: number, s: number) {
  const u = s * 4;
  R(g, "#ffffff", x + u * 2, y, u * 3, u);
  R(g, "#ffffff", x + u, y + u, u * 6, u);
  R(g, "#ffffff", x, y + u * 2, u * 8, u);
  R(g, "#f6dcef", x, y + u * 3, u * 8, Math.max(1, u / 2));
}

export function drawIslet(g: Ctx, x: number, y: number, s: number, t: number, ph: number, tree = true) {
  const cy = Math.round(y) + Math.round(Math.sin(t * 0.7 + ph) * 3);
  const cx = Math.round(x);
  const a = Math.round(24 * s), th = Math.round(4 * s), depth = Math.round(30 * s);
  for (let k = 0; k < depth; k++) {
    const hw = Math.round(a * Math.pow(1 - k / depth, 0.8));
    R(g, k < 2 ? "#c9a07c" : mix([170, 152, 180], [104, 92, 136], k / depth), cx - hw, cy + th + k, hw * 2, 1);
  }
  for (let dy = -th; dy <= th; dy++) {
    const hw = Math.round(a * Math.sqrt(Math.max(0, 1 - (dy * dy) / (th * th + 0.01))));
    R(g, dy > th - 2 ? "#5aa86a" : "#8fd68c", cx - hw, cy + dy, hw * 2, 1);
  }
  if (!tree) return;
  R(g, "#6b4a3a", cx - 1, cy - 6, 2, 6);
  const rows: [number, string][] = [[8, "#ffd1e3"], [14, "#ffb3d1"], [16, "#ff9bc0"], [10, "#ee80ab"]];
  rows.forEach(([w, c], i) => R(g, c, cx - w / 2, cy - 18 + i * 3, w, 3));
}

