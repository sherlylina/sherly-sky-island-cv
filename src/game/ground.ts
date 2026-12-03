import { WORLD_W, ISLE, islandBounds, buildings, trees, roads, plaza } from "./world";
import { R, mix, rng, type Ctx } from "./draw";

const CLIFF = 34;
const CONE = 110;
const TOTAL_ROCK = CLIFF + CONE;
const GROUND_H = ISLE.BOT + TOTAL_ROCK + 10;

export function buildStatic(): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = WORLD_W;
  c.height = GROUND_H;
  const g = c.getContext("2d")!;
  const r = rng(11);

  const CX = (ISLE.L + ISLE.R) / 2;
  const HW0 = (ISLE.R - ISLE.L) / 2 - ISLE.RAD;

  // smooth jagged noise for the rock outline
  const jag: number[] = [];
  let j = 0;
  for (let y = 0; y < GROUND_H; y++) {
    j = Math.max(-9, Math.min(9, j + (r() - 0.5) * 3));
    jag.push(j);
  }
  const rockRange = (y: number): [number, number] | null => {
    if (y <= ISLE.BOT) return islandBounds(y);
    const d = y - ISLE.BOT;
    if (d > TOTAL_ROCK) return null;
    const f = Math.pow(1 - d / TOTAL_ROCK, 0.7);
    const hw = HW0 * f + jag[y] * Math.min(1, f * 2);
    return hw > 1 ? [CX - hw, CX + hw] : null;
  };

  // --- rocky underside ---
  for (let y = ISLE.BOT - 12; y < GROUND_H; y++) {
    const rg = rockRange(y);
    if (!rg) continue;
    const d = y - ISLE.BOT;
    const col = d < 5 ? "#c9a07c" : d < 9 ? "#a88068" : mix([170, 152, 180], [78, 66, 108], Math.min(1, (d - 9) / (TOTAL_ROCK - 9)));
    R(g, col, rg[0], y, rg[1] - rg[0], 1);
    R(g, "rgba(255,255,255,.14)", rg[0], y, 5, 1); // left highlight
    R(g, "rgba(40,28,80,.22)", rg[1] - 9, y, 9, 1); // right shade
    if (r() < 0.12) {
      const sx = rg[0] + r() * (rg[1] - rg[0] - 30);
      R(g, r() < 0.5 ? "rgba(255,255,255,.12)" : "rgba(30,20,60,.18)", sx, y, 10 + r() * 30, 1);
    }
  }
  // boulder blotches for texture
  for (let i = 0; i < 320; i++) {
    const y = ISLE.BOT + 6 + r() * (TOTAL_ROCK - 10);
    const rg = rockRange(y);
    if (!rg) continue;
    const bw = 6 + r() * 16, bh = 3 + r() * 6;
    const bx = rg[0] + r() * Math.max(1, rg[1] - rg[0] - bw);
    const light = r() < 0.45;
    R(g, light ? "rgba(255,240,255,.13)" : "rgba(40,28,80,.16)", bx, y, bw, bh);
    R(g, light ? "rgba(255,255,255,.12)" : "rgba(30,20,60,.2)", bx, y + bh, bw, 1);
  }
  // cracks
  for (let i = 0; i < 46; i++) {
    const y0 = ISLE.BOT + 8 + r() * 100;
    const rg = rockRange(y0);
    if (!rg) continue;
    let x = rg[0] + 12 + r() * (rg[1] - rg[0] - 24);
    const len = 6 + r() * 12;
    for (let k = 0; k < len; k++) {
      R(g, "rgba(40,30,70,.38)", x, y0 + k, 1, 1);
      x += r() < 0.3 ? (r() < 0.5 ? -1 : 1) : 0;
    }
  }
  // crystals embedded in the rock
  for (let i = 0; i < 10; i++) {
    const y = ISLE.BOT + 16 + r() * 80;
    const rg = rockRange(y);
    if (!rg) continue;
    const x = Math.floor(CX + (r() - 0.5) * (rg[1] - rg[0]) * 0.7);
    const pink = r() < 0.4;
    R(g, pink ? "#ffa6d8" : "#a8ecff", x, y - 4, 2, 6);
    R(g, pink ? "#ffe0f3" : "#e4fbff", x, y - 4, 1, 3);
    R(g, pink ? "#e07ab8" : "#7ccfe8", x + 2, y - 2, 1, 4);
  }

  // --- grass top ---
  for (let y = ISLE.TOP; y <= ISLE.BOT; y++) {
    const b = islandBounds(y)!;
    R(g, "#86cf86", b[0], y, b[1] - b[0], 1);
  }
  const inside = (x: number, y: number, m = 4) => {
    const b = islandBounds(y);
    return !!b && x > b[0] + m && x < b[1] - m;
  };
  for (let i = 0; i < 9000; i++) {
    const x = r() * WORLD_W, y = ISLE.TOP + r() * (ISLE.BOT - ISLE.TOP);
    if (inside(x, y)) R(g, r() < 0.5 ? "#97dc92" : "#74bd78", x, y, 1, r() < 0.3 ? 2 : 1);
  }
  // pretty grass edge: light top rim, darker lip at the bottom
  for (let y = ISLE.TOP; y <= ISLE.BOT; y++) {
    const b = islandBounds(y)!;
    R(g, "#5aa86a", b[0], y, 2, 1);
    R(g, "#5aa86a", b[1] - 2, y, 2, 1);
    if (y < ISLE.TOP + 2) R(g, "#b6ecae", b[0], y, b[1] - b[0], 1);
    if (y > ISLE.BOT - 4) R(g, y === ISLE.BOT ? "#3f8a55" : "#5aa86a", b[0], y, b[1] - b[0], 1);
  }
  // hanging vines with blossoms on the front lip
  for (let i = 0; i < 34; i++) {
    const y0 = ISLE.BOT + 1;
    const rg = rockRange(y0 + 2)!;
    const x = Math.floor(rg[0] + 10 + r() * (rg[1] - rg[0] - 20));
    const len = 4 + Math.floor(r() * 12);
    for (let k = 0; k < len; k++) R(g, "#5cae6e", x, y0 + k, 1, 1);
    R(g, r() < 0.5 ? "#ffb3d1" : "#fff", x - 1, y0 + len, 2, 2);
  }

  // --- paths and plaza ---
  const stone = (x: number, y: number, w: number, h: number) => {
    R(g, "#efe0c8", x, y, w, h);
    for (let i = 0; i < (w * h) / 7; i++) {
      R(g, r() < 0.5 ? "#e2cfb2" : "#f8ecda", x + r() * w, y + r() * h, 1, 1);
    }
  };
  roads.forEach((p) => stone(p.x, p.y, p.w, p.h));
  buildings.forEach((b) => {
    const cx = b.x + b.w / 2 - 8;
    if (b.y < 200) stone(cx, b.y + b.h, 16, 170 - (b.y + b.h));
    else stone(cx, b.y + b.h, 16, 398 - (b.y + b.h));
  });
  for (let row = 0; row * 5 < plaza.h; row++) {
    const off = (row % 2) * 6;
    for (let bx = -12; bx < plaza.w; bx += 12) {
      const x = plaza.x + bx + off;
      const x0 = Math.max(x, plaza.x);
      const x1 = Math.min(x + 12, plaza.x + plaza.w);
      if (x1 <= x0) continue;
      R(g, ["#e9d4f0", "#f3dff5", "#dcc4ea"][Math.floor(r() * 3)], x0, plaza.y + row * 5, x1 - x0, 5);
      R(g, "#c3a8d6", x0, plaza.y + row * 5 + 4, x1 - x0, 1);
      if (x >= plaza.x) R(g, "#c3a8d6", x, plaza.y + row * 5, 1, 5);
    }
  }

  // flowers
  for (let i = 0; i < 260; i++) {
    const x = r() * WORLD_W, y = ISLE.TOP + 6 + r() * (ISLE.BOT - ISLE.TOP - 12);
    if (!inside(x, y, 8)) continue;
    const onPath =
      roads.some((p) => x > p.x - 2 && x < p.x + p.w + 2 && y > p.y - 2 && y < p.y + p.h + 2) ||
      (x > plaza.x - 2 && x < plaza.x + plaza.w + 2 && y > plaza.y - 2 && y < plaza.y + plaza.h + 2);
    if (onPath) continue;
    const colr = ["#ffb3d1", "#ffffff", "#ffe27a", "#cdb4ff"][Math.floor(r() * 4)];
    R(g, colr, x, y, 2, 2);
    R(g, "#fff6a8", x, y, 1, 1);
  }

  // building ground shadows and fallen petals under the sakura trees
  buildings.forEach((b) => R(g, "rgba(70,40,110,.2)", b.x - 2, b.y + b.h - 1, b.w + 10, 5));
  trees.forEach((tr) => {
    for (let i = 0; i < 16; i++) {
      const a = r() * 6.28, d = 4 + r() * 16;
      R(g, r() < 0.5 ? "#ffc2dc" : "#ffe0ee", tr.x + Math.cos(a) * d, tr.y + Math.sin(a) * d * 0.5, 2, 1);
    }
  });

  return c;
}

