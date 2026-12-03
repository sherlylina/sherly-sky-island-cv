import { R, mix, rng, type Ctx } from "./draw";

export function renderOcean(vw: number, vh: number): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = vw;
  c.height = vh;
  const g = c.getContext("2d")!;
  const stops: [number, number[]][] = [
    [0, [86, 186, 226]], [0.5, [68, 166, 214]], [1, [54, 142, 196]],
  ];
  for (let y = 0; y < vh; y += 3) {
    const u = y / vh;
    let i = 0;
    while (i < stops.length - 2 && u > stops[i + 1][0]) i++;
    const [u0, c0] = stops[i], [u1, c1] = stops[i + 1];
    R(g, mix(c0, c1, Math.min(1, Math.max(0, (u - u0) / (u1 - u0)))), 0, y, vw, 3);
  }
  return c;
}

export function renderSky(vw: number, vh: number): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = vw;
  c.height = vh;
  const g = c.getContext("2d")!;
  const horizon = Math.round(vh * 0.54);
  const skyStops: [number, number[]][] = [
    [0, [104, 176, 238]], [0.5, [168, 206, 248]], [1, [242, 224, 232]],
  ];
  for (let y = 0; y < horizon; y += 3) {
    const u = y / horizon;
    let i = 0;
    while (i < skyStops.length - 2 && u > skyStops[i + 1][0]) i++;
    const [u0, c0] = skyStops[i], [u1, c1] = skyStops[i + 1];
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
  // ocean below horizon
  const seaStops: [number, number[]][] = [
    [0, [118, 204, 236]], [0.35, [76, 174, 218]], [1, [54, 142, 196]],
  ];
  for (let y = horizon; y < vh; y += 3) {
    const u = (y - horizon) / Math.max(1, vh - horizon);
    let i = 0;
    while (i < seaStops.length - 2 && u > seaStops[i + 1][0]) i++;
    const [u0, c0] = seaStops[i], [u1, c1] = seaStops[i + 1];
    R(g, mix(c0, c1, Math.min(1, Math.max(0, (u - u0) / (u1 - u0)))), 0, y, vw, 3);
  }
  // subtle horizon highlight
  R(g, "rgba(255,255,255,.35)", 0, horizon, vw, 1);
  return c;
}

export function drawWaveSparkles(g: Ctx, vw: number, vh: number, t: number, startY = 0) {
  const r = rng(42);
  for (let i = 0; i < 36; i++) {
    const bx = r() * vw;
    const by = startY + r() * Math.max(1, vh - startY);
    const ph = r() * 6.28;
    const w = 4 + Math.floor(r() * 6);
    const drift = ((bx + t * (4 + (i % 3) * 2)) % (vw + 20)) - 10;
    const alpha = 0.18 + 0.22 * (0.5 + 0.5 * Math.sin(t * 2 + ph));
    g.globalAlpha = alpha;
    R(g, "#d8f6ff", Math.round(drift), Math.round(by), w, 1);
  }
  g.globalAlpha = 1;
}

export function drawCloud(g: Ctx, x: number, y: number, s: number) {
  const u = s * 4;
  R(g, "#ffffff", x + u * 2, y, u * 3, u);
  R(g, "#ffffff", x + u, y + u, u * 6, u);
  R(g, "#ffffff", x, y + u * 2, u * 8, u);
  R(g, "#f6dcef", x, y + u * 3, u * 8, Math.max(1, u / 2));
}

export function drawIslet(g: Ctx, x: number, y: number, s: number, t: number, ph: number, tree = true) {
  const cy = Math.round(y);
  const cx = Math.round(x);
  const a = Math.round(24 * s), th = Math.round(4 * s);
  const ripple = Math.sin(t * 2.2 + ph) > 0 ? 1 : 0;
  // shallow turquoise water & gentle seafoam ring
  for (let dy = -th - 2; dy <= th + 5; dy++) {
    const ry = th + 4;
    const hw = Math.round((a + 7 + ripple) * Math.sqrt(Math.max(0, 1 - (dy * dy) / (ry * ry + 0.01))));
    R(g, "rgba(155, 240, 248, 0.38)", cx - hw, cy + dy + 2, hw * 2, 1);
  }
  // sandy beach rim
  for (let dy = -th - 1; dy <= th + 3; dy++) {
    const ry = th + 2.5;
    const hw = Math.round((a + 4) * Math.sqrt(Math.max(0, 1 - (dy * dy) / (ry * ry + 0.01))));
    R(g, dy > th + 1 ? "#d9b574" : "#f5deb3", cx - hw, cy + dy + 1, hw * 2, 1);
  }
  // green grass top
  for (let dy = -th; dy <= th; dy++) {
    const hw = Math.round(a * Math.sqrt(Math.max(0, 1 - (dy * dy) / (th * th + 0.01))));
    R(g, dy > th - 2 ? "#5aa86a" : "#8fd68c", cx - hw, cy + dy, hw * 2, 1);
  }
  if (!tree) return;
  R(g, "#6b4a3a", cx - 1, cy - 6, 2, 6);
  const rows: [number, string][] = [[8, "#ffd1e3"], [14, "#ffb3d1"], [16, "#ff9bc0"], [10, "#ee80ab"]];
  rows.forEach(([w, c], i) => R(g, c, cx - w / 2, cy - 18 + i * 3, w, 3));
}

