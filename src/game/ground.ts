import { WORLD_W, ISLE, islandBounds, buildings, trees, roads, plaza } from "./world";
import { R, rng } from "./draw";

const SHORE_PAD = 28;
const GROUND_H = ISLE.BOT + SHORE_PAD + 8;

const paddedBounds = (y: number, padX: number, padTop: number, padBot: number): [number, number] | null => {
  const top = ISLE.TOP - padTop;
  const bot = ISLE.BOT + padBot;
  if (y < top || y > bot) return null;
  const rad = ISLE.RAD + padX;
  let inset = 0;
  if (y < top + rad) {
    const dy = top + rad - y;
    inset = rad - Math.sqrt(Math.max(0, rad * rad - dy * dy));
  } else if (y > bot - rad) {
    const dy = y - (bot - rad);
    inset = rad - Math.sqrt(Math.max(0, rad * rad - dy * dy));
  }
  return [Math.max(0, ISLE.L - padX + inset), Math.min(WORLD_W, ISLE.R + padX - inset)];
};

export function buildStatic(): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = WORLD_W;
  c.height = GROUND_H;
  const g = c.getContext("2d")!;
  const r = rng(11);

  // --- shallow turquoise water around the island ---
  for (let y = 0; y < GROUND_H; y++) {
    const b = paddedBounds(y, 16, 10, 22);
    if (!b) continue;
    R(g, "rgba(135, 232, 245, 0.45)", b[0], y, b[1] - b[0], 1);
    R(g, "rgba(220, 250, 255, 0.55)", b[0], y, 2, 1);
    R(g, "rgba(220, 250, 255, 0.55)", b[1] - 2, y, 2, 1);
  }

  // --- sandy beach shoreline ---
  for (let y = 0; y < GROUND_H; y++) {
    const b = paddedBounds(y, 10, 5, 14);
    if (!b) continue;
    const isWet = y > ISLE.BOT + 10;
    R(g, isWet ? "#dfb97c" : "#f5deb3", b[0], y, b[1] - b[0], 1);
    if (y > ISLE.BOT + 12) R(g, "#f2fbff", b[0] + 2, y, b[1] - b[0] - 4, 1);
  }
  // subtle sand speckles
  for (let i = 0; i < 1200; i++) {
    const x = r() * WORLD_W, y = r() * GROUND_H;
    const b = paddedBounds(y, 9, 4, 11);
    if (b && x > b[0] + 2 && x < b[1] - 2 && !islandBounds(y)) {
      R(g, r() < 0.5 ? "#e5c58e" : "#faecc8", x, y, 1, 1);
    }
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

