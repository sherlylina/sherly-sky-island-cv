import { R, dome, cone, type Ctx } from "./draw";
import { fountain, npc, fairy, type Building } from "./world";

export type Face = "up" | "down" | "left" | "right";

export function drawSakura(g: Ctx, tx: number, ty: number, ox: number, oy: number, t: number) {
  const x = tx - ox, y = ty - oy;
  R(g, "rgba(70,40,110,.22)", x - 12, y - 2, 24, 4);
  R(g, "#6b4a3a", x - 2, y - 13, 4, 13);
  R(g, "#4f3428", x + 1, y - 13, 1, 13);
  R(g, "#6b4a3a", x - 6, y - 19, 4, 2);
  R(g, "#6b4a3a", x + 2, y - 21, 5, 2);
  const rows: [number, string][] = [
    [10, "#ffd1e3"], [18, "#ffc0da"], [24, "#ffb3d1"], [28, "#ffa6c8"], [28, "#ff9bc0"], [24, "#f58db6"], [16, "#ee80ab"],
  ];
  rows.forEach(([w, c], i) => {
    const sway = Math.round(Math.sin(t * 1.1 + tx * 0.1) * i * 0.22);
    R(g, c, x - w / 2 + sway, y - 46 + i * 4, w, 4);
  });
  const hl = [[-6, -45], [-10, -37], [-3, -33], [4, -41], [8, -29], [-8, -25], [2, -21]];
  hl.forEach(([dx, dy], i) => {
    R(g, "#fff0f6", x + dx, y + dy, 2, 1);
    R(g, "#e9729f", x + dx + 4, y + dy + 5 + (i % 2), 2, 1);
  });
}

export function drawLamp(g: Ctx, lx: number, ly: number, ox: number, oy: number) {
  const x = lx - ox, y = ly - oy;
  R(g, "#7a6a8a", x - 1, y - 16, 2, 16);
  R(g, "#7a6a8a", x - 3, y - 1, 6, 2);
  R(g, "#ff8fb8", x - 3, y - 22, 6, 6);
  R(g, "#fff1b8", x - 2, y - 21, 4, 4);
  R(g, "#ffffff", x - 1, y - 21, 2, 2);
  R(g, "#ff8fb8", x - 2, y - 23, 4, 1);
}

export function drawFountain(g: Ctx, ox: number, oy: number, t: number) {
  const x = fountain.x - ox, y = fountain.y - oy;
  R(g, "rgba(70,40,110,.25)", x - 22, y - 3, 44, 6);
  R(g, "#f2eefa", x - 20, y - 10, 40, 12);
  R(g, "#ffffff", x - 20, y - 10, 40, 2);
  R(g, "#cfc6e0", x - 20, y, 40, 2);
  R(g, "#8fd3f5", x - 17, y - 8, 34, 7);
  R(g, "#b8e8ff", x - 17, y - 8, 34, 2);
  for (let i = 0; i < 5; i++) {
    const sx = ((t * 6 + i * 7) % 30) - 15;
    R(g, "#ffffff", x + sx, y - 6 + (i % 3), 2, 1);
  }
  R(g, "#e6e0f2", x - 2, y - 26, 4, 18);
  R(g, "#f7f3fd", x - 7, y - 28, 14, 3);
  const drip = Math.floor(t * 8) % 3;
  R(g, "#d4f1ff", x - 6, y - 24 + drip * 2, 1, 3);
  R(g, "#d4f1ff", x + 5, y - 24 + ((drip + 1) % 3) * 2, 1, 3);
  R(g, "#d4f1ff", x, y - 32, 1, 3);
}

/** Mochi, a winged sky cat. */
export function drawCat(g: Ctx, ox: number, oy: number, t: number, showBubble: boolean) {
  const x = npc.x - ox, y = npc.y - oy;
  const h = Math.round(Math.sin(t * 2) * 2) - 3;
  const flap = Math.sin(t * 8) > 0 ? 0 : 1;
  const blink = t % 4 < 0.15;
  R(g, "rgba(70,40,110,.25)", x - 6, y - 1, 12, 3);
  // wings
  R(g, "#bfe6ff", x - 10, y - 14 + h + flap, 5, 6);
  R(g, "#e8f6ff", x - 9, y - 13 + h + flap, 3, 3);
  R(g, "#bfe6ff", x + 5, y - 14 + h + flap, 5, 6);
  R(g, "#e8f6ff", x + 6, y - 13 + h + flap, 3, 3);
  // tail
  R(g, "#ffffff", x + 5, y - 9 + h, 3, 2);
  R(g, "#ffffff", x + 7, y - 13 + h, 2, 5);
  R(g, "#ffb3d1", x + 7, y - 14 + h, 2, 2);
  // body
  R(g, "#ffffff", x - 5, y - 10 + h, 10, 8);
  R(g, "#f1ecfb", x - 3, y - 6 + h, 6, 4);
  R(g, "#ffffff", x - 4, y - 3 + h, 3, 2);
  R(g, "#ffffff", x + 1, y - 3 + h, 3, 2);
  // head
  R(g, "#ffffff", x - 5, y - 19 + h, 10, 9);
  R(g, "#ffffff", x - 5, y - 22 + h, 3, 3);
  R(g, "#ffffff", x + 2, y - 22 + h, 3, 3);
  R(g, "#ffb3d1", x - 4, y - 21 + h, 1, 2);
  R(g, "#ffb3d1", x + 3, y - 21 + h, 1, 2);
  R(g, "#3b2b4d", x - 3, y - 15 + h, 1, blink ? 1 : 2);
  R(g, "#3b2b4d", x + 2, y - 15 + h, 1, blink ? 1 : 2);
  R(g, "#ff8fb8", x - 1, y - 13 + h, 2, 1);
  R(g, "#ffc2d6", x - 4, y - 13 + h, 1, 1);
  R(g, "#ffc2d6", x + 3, y - 13 + h, 1, 1);
  // bow
  R(g, "#ff6f9f", x - 3, y - 10 + h, 2, 2);
  R(g, "#ff6f9f", x + 1, y - 10 + h, 2, 2);
  R(g, "#ffb3d1", x - 1, y - 10 + h, 2, 2);
  if (showBubble) {
    const by = y - 34 + (Math.sin(t * 3) > 0 ? 0 : 1);
    R(g, "#fff", x - 8, by, 16, 9);
    R(g, "#fff", x - 2, by + 9, 3, 2);
    R(g, "#c2487f", x - 5, by + 4, 2, 2);
    R(g, "#c2487f", x - 1, by + 4, 2, 2);
    R(g, "#c2487f", x + 3, by + 4, 2, 2);
  }
}

/** The player: a girl in a white dress with long curly black hair. */
export function drawGirl(g: Ctx, px: number, py: number, face: Face, moving: boolean, t: number, swimming = false) {
  const bob = swimming ? Math.round(Math.sin(t * 4) * 1) : 0;
  const x = px, y = swimming ? py + 6 + bob : py;
  const f = moving ? Math.floor(t * (swimming ? 6 : 9)) % 2 : 0;
  const sway = moving ? (f ? 1 : -1) : 0;
  const skin = "#ffe6da";
  const hair = "#17111f";
  const hairHi = "#34284a";
  const side = face === "left" || face === "right";
  const s = face === "right" ? 1 : -1; // facing sign for side views

  if (!swimming) {
    R(g, "rgba(70,40,110,.2)", x - 5, y, 10, 2);

    // legs and shoes
    R(g, skin, x - 3, y - 3 - (f ? 0 : 1), 2, 3);
    R(g, skin, x + 1, y - 3 - (f ? 1 : 0), 2, 3);
    R(g, "#f2b8cf", x - 3, y - 1 - (f ? 0 : 1), 2, 1);
    R(g, "#f2b8cf", x + 1, y - 1 - (f ? 1 : 0), 2, 1);
  }

  // long curly hair behind the body
  if (face === "up") {
    R(g, hair, x - 5, y - 21, 10, 17);
  } else if (side) {
    R(g, hair, s === 1 ? x - 6 : x - 2, y - 20, 8, 15);
  } else {
    R(g, hair, x - 5, y - 20, 10, 15);
  }
  for (let i = 0; i < 4; i++) {
    const yy = y - 12 + i * 3;
    const o = (i + f) % 2;
    if (side) {
      const bx = s === 1 ? x - 7 + o : x + 5 - o;
      R(g, hair, bx, yy, 2, 2);
    } else {
      R(g, hair, x - 6 + o, yy, 1, 2);
      R(g, hair, x + 5 - o, yy, 1, 2);
      R(g, hair, x - 6 + o, yy + 1, 2, 1);
      R(g, hair, x + 4 - o, yy + 1, 2, 1);
    }
  }
  R(g, hairHi, x - 2, y - 19, 2, 1);

  // white dress (upper body when swimming)
  R(g, "#ffffff", x - 3, y - 13, 6, 5);
  R(g, "#e3e6f6", x - 3, y - 13, 1, 5);
  R(g, "#ffb3d1", x - 3, y - 9, 6, 1);
  if (!swimming) {
    R(g, "#ffffff", x - 4 + sway, y - 8, 8, 2);
    R(g, "#ffffff", x - 5 + sway, y - 6, 10, 2);
    R(g, "#ffffff", x - 6 + sway, y - 4, 12, 2);
    R(g, "#e3e6f6", x - 6 + sway, y - 3, 12, 1);
    R(g, "#d6dbf2", x - 6 + sway, y - 2, 12, 1);
  }

  // arms
  if (swimming) {
    const stroke = moving ? (f ? -1 : 1) : 0;
    if (side) {
      R(g, skin, x + s * (moving ? (f ? 3 : 1) : 2), y - 11 + stroke, 3, 2);
    } else {
      R(g, skin, x - 5 - (moving && f ? 1 : 0), y - 11 + stroke, 2, 2);
      R(g, skin, x + 3 + (moving && !f ? 1 : 0), y - 11 - stroke, 2, 2);
    }
  } else if (side) {
    R(g, "#ffffff", x - 1, y - 13, 2, 2);
    R(g, skin, x - 1, y - 11, 2, 3);
  } else {
    R(g, "#ffffff", x - 4, y - 13, 1, 2);
    R(g, "#ffffff", x + 3, y - 13, 1, 2);
    R(g, skin, x - 4, y - 11, 1, 3);
    R(g, skin, x + 3, y - 11, 1, 3);
  }

  // head
  R(g, skin, x - 3, y - 20, 6, 6);
  R(g, skin, x - 1, y - 14, 2, 1);
  R(g, hair, x - 4, y - 21, 8, 3); // bangs
  if (face === "up") {
    R(g, hair, x - 4, y - 21, 8, 8);
  } else if (face === "down") {
    R(g, hair, x - 4, y - 19, 1, 9); // front locks over the shoulders
    R(g, hair, x + 3, y - 19, 1, 9);
    R(g, hair, x - 5, y - 12, 1, 2);
    R(g, hair, x + 4, y - 12, 1, 2);
    R(g, "#2a1d33", x - 2, y - 17, 1, 2);
    R(g, "#2a1d33", x + 1, y - 17, 1, 2);
    R(g, "#ffb3c1", x - 3, y - 15, 1, 1);
    R(g, "#ffb3c1", x + 2, y - 15, 1, 1);
    R(g, "#f0899f", x - 1, y - 15, 2, 1);
  } else {
    R(g, hair, s === 1 ? x - 4 : x + 1, y - 19, 3, 6);
    R(g, "#2a1d33", s === 1 ? x + 1 : x - 2, y - 17, 1, 2);
    R(g, "#ffb3c1", s === 1 ? x + 2 : x - 3, y - 15, 1, 1);
  }
  // hair flower
  if (face !== "up") {
    R(g, "#ffb3d1", x + 2, y - 22, 3, 3);
    R(g, "#ffffff", x + 3, y - 21, 1, 1);
  }

  // water ripple ring when swimming
  if (swimming) {
    const rp = moving ? (f ? 1 : 0) : Math.sin(t * 2.5) > 0 ? 1 : 0;
    R(g, "rgba(165, 244, 255, .6)", x - 7 - rp, py - 2, 14 + rp * 2, 3);
    R(g, "#e8fbff", x - 6 - rp, py - 1, 12 + rp * 2, 1);
  }
}


/* ------------------------------------------------------------------ */
/* Houses — each one has its own silhouette                             */
/* ------------------------------------------------------------------ */
const WOOD = "#9a6a46", WOOD_D = "#7c5236", WOOD_X = "#6e4630";

function wallBricks(g: Ctx, b: Building, x: number, y: number, x0 = 0, w = b.w, h = b.h) {
  R(g, b.wall, x + x0, y, w, h);
  for (let ry = 4; ry < h; ry += 4) {
    R(g, b.wallDark, x + x0, y + ry, w, 1);
    for (let rx = ((ry / 4) % 2) * 5; rx < w; rx += 10) R(g, b.wallDark, x + x0 + rx, y + ry - 4, 1, 4);
  }
  R(g, "#bba9b8", x + x0, y + h - 3, w, 3);
}

function door(g: Ctx, cx: number, bottom: number, arch = false, tint = WOOD) {
  const dx = cx - 7, dy = bottom - 22;
  R(g, WOOD_X, dx - 1, dy - 1, 16, 23);
  R(g, tint, dx, dy, 14, 22);
  for (let i = 3; i < 14; i += 4) R(g, WOOD_D, dx + i, dy, 1, 22);
  if (arch) {
    R(g, "#bba9b8", dx - 1, dy - 2, 16, 2);
  }
  R(g, "#ffe27a", dx + 10, dy + 12, 2, 2);
}

function window2(g: Ctx, wx: number, wy: number, flowers = true) {
  R(g, "#9a7a62", wx - 1, wy - 1, 14, 14);
  R(g, "#fff2c2", wx, wy, 12, 12);
  R(g, "#ffffff", wx, wy, 12, 3);
  R(g, "#9a7a62", wx + 5, wy, 2, 12);
  R(g, "#9a7a62", wx, wy + 5, 12, 1);
  if (flowers) {
    R(g, "#8a5a3a", wx - 2, wy + 13, 16, 3);
    R(g, "#ff9bc0", wx, wy + 12, 2, 2);
    R(g, "#ffffff", wx + 4, wy + 11, 2, 2);
    R(g, "#ff9bc0", wx + 8, wy + 12, 2, 2);
  }
}

function archWindow(g: Ctx, wx: number, wy: number, h = 14) {
  R(g, "#8a7aa8", wx - 1, wy - 1, 8, h + 2);
  R(g, "#ffeeb0", wx, wy, 6, h);
  R(g, "#ffffff", wx, wy, 2, h);
  R(g, "#8a7aa8", wx, wy + Math.floor(h / 2), 6, 1);
  R(g, "#8a7aa8", wx + 2, wy, 1, h);
  R(g, "#ffeeb0", wx + 1, wy - 2, 4, 1);
}

function flag(g: Ctx, fx: number, fy: number, c: string, t: number, ph = 0) {
  R(g, "#6b5a7a", fx, fy - 12, 1, 12);
  const w = Math.round(Math.sin(t * 5 + ph));
  R(g, c, fx + 1, fy - 12, 6, 2);
  R(g, c, fx + 1, fy - 10 + (w > 0 ? 1 : 0), 5, 2);
  R(g, c, fx + 1, fy - 8 + w, 3, 1);
}

function drawLibrary(g: Ctx, b: Building, x: number, y: number, t: number) {
  wallBricks(g, b, x, y);
  // columns
  for (const cx of [x + 6, x + 24, x + b.w - 30, x + b.w - 12]) {
    R(g, "#ffffff", cx, y + 2, 6, b.h - 6);
    R(g, "#d9cfe6", cx + 4, y + 2, 2, b.h - 6);
    R(g, "#ffffff", cx - 1, y + 1, 8, 2);
    R(g, "#d9cfe6", cx - 1, y + b.h - 5, 8, 2);
  }
  // round window each side
  for (const wx of [x + 14, x + b.w - 20]) {
    R(g, "#8a7aa8", wx - 1, y + 8, 8, 8);
    R(g, "#cfe8ff", wx, y + 9, 6, 6);
    R(g, "#ffffff", wx, y + 9, 2, 2);
  }
  // book sign
  R(g, "#4a6fb0", x + b.w / 2 - 11, y + 5, 22, 9);
  R(g, "#fff", x + b.w / 2 - 9, y + 7, 8, 5);
  R(g, "#fff", x + b.w / 2 + 1, y + 7, 8, 5);
  R(g, "#9ab8e8", x + b.w / 2 - 1, y + 7, 2, 5);
  door(g, x + b.w / 2, y + b.h, true, "#7f6a9a");
  // steps
  R(g, "#e6dccd", x + b.w / 2 - 14, y + b.h - 2, 28, 2);
  // pediment + dome
  R(g, "#ffffff", x - 3, y - 3, b.w + 6, 4);
  R(g, "#d9cfe6", x - 3, y, b.w + 6, 1);
  for (let i = 0; i < 8; i++) R(g, "#f2ebf9", x + b.w / 2 - 28 + i * 3, y - 11 + i, 56 - i * 6, 1);
  R(g, "#ffffff", x + b.w / 2 - 28, y - 4, 56, 1);
  dome(g, x + b.w / 2, y - 3, 30, 30, b.roof, b.roofDark, "#b8d5ff", 8);
  R(g, "#ffffff", x + b.w / 2 - 6, y - 36, 12, 3);
  R(g, "#ffd86a", x + b.w / 2 - 1, y - 40, 2, 5);
  R(g, "#ffd86a", x + b.w / 2 - 2, y - 41, 4, 1);
  // little windows on the dome
  R(g, "#fff2c2", x + b.w / 2 - 2, y - 20, 4, 6);
}

function drawTower(g: Ctx, b: Building, x: number, y: number, t: number) {
  wallBricks(g, b, x, y);
  // base ledge + stripes
  R(g, "#cdbbe6", x, y + b.h - 8, b.w, 2);
  archWindow(g, x + 8, y + 10, 16);
  archWindow(g, x + b.w - 14, y + 10, 16);
  // moon medallion
  const mx = x + b.w / 2;
  R(g, "#6a4da0", mx - 7, y + 3, 14, 14);
  R(g, "#2f2060", mx - 6, y + 4, 12, 12);
  R(g, "#ffe9a8", mx - 3, y + 6, 6, 8);
  R(g, "#2f2060", mx - 1, y + 6, 4, 8);
  R(g, "#fff", mx - 5, y + 6 + (Math.floor(t * 2) % 2), 1, 1);
  door(g, mx, y + b.h, true, "#6f5a98");
  // tall cone roof
  R(g, "#7a62a8", x - 5, y - 3, b.w + 10, 4);
  cone(g, mx, y - 3, b.w / 2 + 4, 46, b.roof, b.roofDark, "#d9c2ff", 4);
  // roof windows
  R(g, "#ffeeb0", mx - 2, y - 24, 4, 6);
  R(g, "#8a7aa8", mx - 3, y - 25, 6, 1);
}

function drawCastle(g: Ctx, b: Building, x: number, y: number, t: number) {
  const tw = 28; // side tower width
  const midX = x + tw, midW = b.w - tw * 2;
  // central keep
  wallBricks(g, b, x, y, tw, midW, b.h);
  // battlements
  for (let i = 0; i < midW; i += 8) {
    R(g, b.wall, x + tw + i, y - 6, 5, 6);
    R(g, b.wallDark, x + tw + i, y - 6, 1, 6);
  }
  // side towers (taller)
  for (const sx of [x, x + b.w - tw]) {
    R(g, b.wall, sx, y - 28, tw, b.h + 28);
    for (let ry = 4; ry < b.h + 28; ry += 4) R(g, b.wallDark, sx, y - 28 + ry, tw, 1);
    R(g, b.wallDark, sx + tw - 3, y - 28, 3, b.h + 28);
    archWindow(g, sx + tw / 2 - 3, y - 12, 12);
    archWindow(g, sx + tw / 2 - 3, y + 14, 12);
    R(g, "#bba9b8", sx - 2, y - 29, tw + 4, 3);
    cone(g, sx + tw / 2, y - 29, tw / 2 + 4, 25, b.roof, b.roofDark, "#ffc4d9", 3);
  }
  // central tower rising behind the gate
  const cx = x + b.w / 2;
  R(g, b.wall, cx - 14, y - 30, 28, 30);
  for (let ry = 4; ry < 30; ry += 4) R(g, b.wallDark, cx - 14, y - 30 + ry, 28, 1);
  R(g, b.wallDark, cx + 11, y - 30, 3, 30);
  R(g, "#ff6f9f", cx - 3, y - 22, 6, 8);
  R(g, "#ffd1e3", cx - 2, y - 21, 4, 6);
  R(g, "#bba9b8", cx - 16, y - 31, 32, 3);
  cone(g, cx, y - 31, 18, 23, b.roof, b.roofDark, "#ffc4d9", 3);
  flag(g, cx, y - 54, "#ffffff", t);
  flag(g, x + tw / 2, y - 54, "#ffe27a", t, 1);
  flag(g, x + b.w - tw / 2, y - 54, "#ffe27a", t, 2);
  // grand gate
  R(g, "#bba9b8", cx - 13, y + 8, 26, b.h - 8);
  R(g, WOOD_X, cx - 11, y + 10, 22, b.h - 10);
  R(g, WOOD, cx - 10, y + 11, 20, b.h - 11);
  for (let i = 2; i < 20; i += 5) R(g, WOOD_D, cx - 10 + i, y + 11, 1, b.h - 11);
  R(g, "#ffd86a", cx - 1, y + 24, 3, 3);
  R(g, "#bba9b8", cx - 13, y + 6, 26, 3);
  R(g, "#ff9fbf", cx - 8, y + 2, 16, 4);
  R(g, "#fff", cx - 6, y + 3, 2, 1);
  // keep windows
  window2(g, x + tw + 6, y + 12, false);
  window2(g, x + b.w - tw - 18, y + 12, false);
}

function drawWorkshop(g: Ctx, b: Building, x: number, y: number, t: number) {
  // timber wall
  R(g, b.wall, x, y, b.w, b.h);
  for (let rx = 0; rx < b.w; rx += 12) R(g, "#b98a5c", x + rx, y, 2, b.h);
  R(g, "#b98a5c", x, y + 10, b.w, 2);
  R(g, "#9a7a62", x, y + b.h - 3, b.w, 3);
  // chimney + smoke
  R(g, "#a07a6a", x + b.w - 22, y - b.roofH - 8, 10, 22);
  R(g, "#7a5a4a", x + b.w - 23, y - b.roofH - 9, 12, 3);
  for (let i = 0; i < 4; i++) {
    const p = (t * 0.8 + i * 0.25) % 1;
    const sx = x + b.w - 17 + Math.sin(p * 6 + i) * 3 + p * 6;
    const sy = y - b.roofH - 12 - p * 24;
    g.globalAlpha = 0.8 * (1 - p);
    R(g, "#ffffff", sx, sy, 3 + p * 4, 3 + p * 3);
    g.globalAlpha = 1;
  }
  // slanted roof
  const rx = x - 4, rw = b.w + 8, ry = y - b.roofH;
  for (let i = 0; i < b.roofH; i++) {
    const inset = Math.round((1 - i / b.roofH) * 22);
    R(g, b.roof, rx + inset, ry + i, rw - inset, 1);
    if (i % 4 === 3) R(g, b.roofDark, rx + inset, ry + i, rw - inset, 1);
  }
  R(g, b.trim, rx + 22, ry, rw - 22, 2);
  R(g, "#5f7f70", rx, y - 1, rw, 2);
  // gear on wall (rotating)
  const gx = x + 20, gy = y + 20;
  const a = Math.floor(t * 2) % 2;
  R(g, "#8d8aa0", gx - 5, gy - 5, 10, 10);
  R(g, "#a9a6bd", gx - 4, gy - 4, 8, 8);
  if (a) { R(g, "#8d8aa0", gx - 7, gy - 1, 14, 2); R(g, "#8d8aa0", gx - 1, gy - 7, 2, 14); }
  else { R(g, "#8d8aa0", gx - 6, gy - 6, 2, 2); R(g, "#8d8aa0", gx + 4, gy - 6, 2, 2); R(g, "#8d8aa0", gx - 6, gy + 4, 2, 2); R(g, "#8d8aa0", gx + 4, gy + 4, 2, 2); R(g, "#8d8aa0", gx - 7, gy - 1, 14, 2); R(g, "#8d8aa0", gx - 1, gy - 7, 2, 14); }
  R(g, "#e8e6f2", gx - 1, gy - 1, 2, 2);
  // second window
  window2(g, x + b.w - 34, y + 14, false);
  // big double door + hanging sign
  const cx = x + b.w / 2 + 6;
  R(g, WOOD_X, cx - 12, y + b.h - 26, 24, 26);
  R(g, "#c0824a", cx - 11, y + b.h - 25, 11, 25);
  R(g, "#c0824a", cx + 1, y + b.h - 25, 10, 25);
  R(g, b.accent, cx - 11, y + b.h - 25, 22, 3);
  R(g, "#ffe27a", cx - 3, y + b.h - 12, 2, 2);
  R(g, "#ffe27a", cx + 1, y + b.h - 12, 2, 2);
  R(g, "#6b5a7a", x + 3, y + 2, 1, 6);
  R(g, "#6b5a7a", x + 3, y + 2, 10, 1);
  R(g, b.accent, x + 5, y + 4, 10, 6);
  R(g, "#fff", x + 8, y + 6, 4, 2);
}

function drawGreenhouse(g: Ctx, b: Building, x: number, y: number, t: number) {
  R(g, "#cfe9f6", x, y, b.w, b.h);
  R(g, "#e6f6fd", x + 1, y + 1, b.w - 2, b.h - 2);
  // plants inside
  for (let i = 0; i < 6; i++) {
    const px = x + 8 + i * 13;
    R(g, "#5aa86a", px, y + 20 + (i % 2) * 4, 3, 24 - (i % 2) * 4);
    R(g, "#7fd08a", px - 3, y + 18 + (i % 2) * 4, 4, 3);
    R(g, "#7fd08a", px + 2, y + 22 + (i % 2) * 4, 4, 3);
    R(g, ["#ff9bc0", "#ffe27a", "#ffffff", "#cdb4ff"][i % 4], px - 1, y + 14 + (i % 2) * 4, 5, 4);
  }
  // metal frame
  for (let rx = 0; rx <= b.w - 2; rx += 16) R(g, "#ffffff", x + rx, y, 2, b.h);
  R(g, "#ffffff", x, y + 12, b.w, 1);
  R(g, "#ffffff", x, y, b.w, 2);
  // glint
  R(g, "rgba(255,255,255,.7)", x + 4 + ((t * 10) % b.w) * 0, y + 3, 3, 8);
  R(g, "rgba(255,255,255,.5)", x + 10, y + 3, 1, 8);
  // door
  const cx = x + b.w / 2;
  R(g, "#ffffff", cx - 9, y + b.h - 24, 18, 24);
  R(g, "#bfe9f5", cx - 7, y + b.h - 22, 14, 22);
  R(g, "#ffffff", cx - 1, y + b.h - 22, 2, 22);
  R(g, "#6fcf8a", cx + 4, y + b.h - 12, 2, 2);
  R(g, "#9ac2cf", x, y + b.h - 3, b.w, 3);
  // pitched glass roof
  const ry = y - b.roofH;
  for (let i = 0; i < b.roofH; i++) {
    const hw = Math.round((b.w / 2 + 4) * (0.35 + 0.65 * (i / b.roofH)));
    R(g, "#d3effa", x + b.w / 2 - hw, ry + i, hw * 2, 1);
    if (i % 6 === 5) R(g, "#ffffff", x + b.w / 2 - hw, ry + i, hw * 2, 1);
  }
  for (let k = -3; k <= 3; k++) R(g, "#ffffff", x + b.w / 2 + k * 11, ry + 2, 1, b.roofH - 2);
  R(g, "#ffffff", x + b.w / 2 - 16, ry - 1, 32, 3);
  R(g, "#ffffff", x - 4, y - 2, b.w + 8, 3);
  // plant pots outside
  R(g, "#c97a5a", x - 7, y + b.h - 6, 6, 6);
  R(g, "#6fcf8a", x - 8, y + b.h - 12, 8, 6);
  R(g, "#ff9bc0", x - 5, y + b.h - 14, 3, 3);
}

function drawMushroom(g: Ctx, b: Building, x: number, y: number, t: number) {
  // cosy round-ish wall
  R(g, b.wall, x + 4, y, b.w - 8, b.h);
  R(g, b.wallDark, x + b.w - 14, y, 10, b.h);
  for (let ry = 6; ry < b.h; ry += 6) R(g, b.wallDark, x + 4, y + ry, b.w - 8, 1);
  R(g, "#bba9b8", x + 4, y + b.h - 3, b.w - 8, 3);
  // round windows
  for (const wx of [x + 12, x + b.w - 25]) {
    R(g, "#8a5a3a", wx - 1, y + 9, 14, 14);
    R(g, "#8a5a3a", wx, y + 8, 12, 16);
    R(g, "#ffeeb0", wx + 1, y + 10, 10, 12);
    R(g, "#ffffff", wx + 1, y + 10, 3, 3);
    R(g, "#8a5a3a", wx + 5, y + 10, 1, 12);
    R(g, "#6fbf7a", wx - 1, y + 24, 14, 3);
    R(g, "#ff9bc0", wx + 1, y + 22, 2, 2);
    R(g, "#ffffff", wx + 6, y + 22, 2, 2);
  }
  // round door
  const cx = x + b.w / 2;
  R(g, WOOD_X, cx - 8, y + b.h - 24, 16, 24);
  R(g, WOOD_X, cx - 7, y + b.h - 26, 14, 2);
  R(g, "#c0824a", cx - 7, y + b.h - 24, 14, 24);
  R(g, "#c0824a", cx - 6, y + b.h - 25, 12, 1);
  R(g, WOOD_D, cx, y + b.h - 24, 1, 24);
  R(g, "#ffe27a", cx + 3, y + b.h - 12, 2, 2);
  // chimney
  R(g, "#a07a6a", x + 14, y - b.roofH + 2, 7, 12);
  const p = (t * 0.6) % 1;
  g.globalAlpha = 0.7 * (1 - p);
  R(g, "#ffffff", x + 15 + p * 5, y - b.roofH - 4 - p * 14, 3 + p * 3, 3);
  g.globalAlpha = 1;
  // mushroom cap
  const mx = x + b.w / 2;
  dome(g, mx, y + 3, b.w / 2 + 8, b.roofH, b.roof, b.roofDark, "#ffb8cf", 9999);
  R(g, "#ffffff", mx - b.w / 2 - 8, y, b.w + 16, 3);
  R(g, "#f5c9d8", mx - b.w / 2 - 8, y + 2, b.w + 16, 1);
  const spots: [number, number, number][] = [[-22, 14, 5], [-4, 22, 6], [18, 12, 5], [8, 8, 3], [-30, 6, 3], [30, 5, 3]];
  spots.forEach(([dx, dy, r]) => {
    R(g, "#ffffff", mx + dx - r / 2, y - b.roofH + dy + 4, r, r - 1);
    R(g, "#ffffff", mx + dx - r / 2 + 1, y - b.roofH + dy + 3, r - 2, r + 1);
  });
}

function drawPost(g: Ctx, b: Building, x: number, y: number, t: number) {
  wallBricks(g, b, x, y);
  // balloon floating above
  const bx = x + b.w - 20, by = y - b.roofH - 34 + Math.round(Math.sin(t * 1.3) * 2);
  R(g, "#6b5a7a", bx, by + 22, 1, 12 - Math.round(Math.sin(t * 1.3) * 2) + 4);
  for (let dy = 0; dy < 20; dy++) {
    const hw = Math.round(9 * Math.sqrt(1 - Math.pow((dy - 9) / 10, 2)));
    R(g, dy % 6 < 3 ? "#ff7fa6" : "#ffe27a", bx - hw, by + dy, hw * 2 + 1, 1);
    R(g, "rgba(255,255,255,.4)", bx - hw + 1, by + dy, 2, 1);
  }
  R(g, "#8a5a3a", bx - 3, by + 20, 7, 4);
  // sign with envelope
  R(g, "#ffffff", x + 8, y + 5, 26, 14);
  R(g, "#c04a6a", x + 8, y + 5, 26, 1);
  R(g, "#ffffff", x + 11, y + 8, 20, 8);
  R(g, "#f0a0b8", x + 11, y + 8, 20, 1);
  R(g, "#f0a0b8", x + 13, y + 9, 3, 1); R(g, "#f0a0b8", x + 16, y + 10, 3, 1); R(g, "#f0a0b8", x + 19, y + 11, 2, 1);
  R(g, "#f0a0b8", x + 28, y + 9, 2, 1); R(g, "#f0a0b8", x + 25, y + 10, 3, 1);
  window2(g, x + b.w - 26, y + 18, true);
  // mailbox
  const mx = x - 10;
  R(g, "#6b5a7a", mx + 4, y + b.h - 14, 2, 14);
  R(g, "#ff5a78", mx, y + b.h - 24, 10, 10);
  R(g, "#ff8fa6", mx, y + b.h - 24, 10, 2);
  R(g, "#3b2b4d", mx + 2, y + b.h - 19, 6, 1);
  R(g, "#ffe27a", mx + 9, y + b.h - 28, 1, 5);
  R(g, "#ffe27a", mx + 9, y + b.h - 28, 4, 2);
  door(g, x + b.w / 2, y + b.h, false, "#b4707a");
  // pitched roof with ridge
  const rx = x - 4, rw = b.w + 8, ry = y - b.roofH;
  for (let i = 0; i < b.roofH; i++) {
    const inset = Math.round((1 - i / b.roofH) * 26);
    R(g, b.roof, rx + inset, ry + i, rw - inset * 2, 1);
    if (i % 4 === 3) R(g, b.roofDark, rx + inset, ry + i, rw - inset * 2, 1);
  }
  R(g, b.trim, rx + 26, ry, rw - 52, 2);
  R(g, "#7a4250", rx, y - 1, rw, 2);
}

export function drawBuilding(g: Ctx, b: Building, ox: number, oy: number, t: number) {
  const x = b.x - ox, y = b.y - oy;
  switch (b.style) {
    case "library": drawLibrary(g, b, x, y, t); break;
    case "tower": drawTower(g, b, x, y, t); break;
    case "castle": drawCastle(g, b, x, y, t); break;
    case "workshop": drawWorkshop(g, b, x, y, t); break;
    case "greenhouse": drawGreenhouse(g, b, x, y, t); break;
    case "mushroom": drawMushroom(g, b, x, y, t); break;
    case "post": drawPost(g, b, x, y, t); break;
  }
  // soft shadow under the eaves
  R(g, "rgba(70,40,110,.22)", x + 2, y + 1, b.w - 4, 2);
}

/** Luma, the fairy guide. */
export function drawFairy(g: Ctx, ox: number, oy: number, t: number, showBubble: boolean) {
  const x = fairy.x - ox, y = fairy.y - oy;
  const h = Math.round(Math.sin(t * 2.4) * 3) - 14;
  const flap = Math.sin(t * 18) > 0 ? 1 : 0;
  R(g, "rgba(70,40,110,.2)", x - 4, y - 1, 8, 2);
  // wings
  const wc = "rgba(210,240,255,.85)";
  R(g, wc, x - 9, y - 16 + h - flap, 5, 7 + flap);
  R(g, wc, x + 5, y - 16 + h - flap, 5, 7 + flap);
  R(g, "rgba(255,200,240,.85)", x - 8, y - 11 + h, 4, 4);
  R(g, "rgba(255,200,240,.85)", x + 5, y - 11 + h, 4, 4);
  R(g, "#ffffff", x - 8, y - 15 + h - flap, 2, 2);
  R(g, "#ffffff", x + 7, y - 15 + h - flap, 2, 2);
  // dress
  R(g, "#b8f0d0", x - 3, y - 10 + h, 6, 6);
  R(g, "#8fdcb4", x - 4, y - 6 + h, 8, 2);
  R(g, "#ffffff", x - 3, y - 10 + h, 6, 1);
  // legs
  R(g, "#ffe6da", x - 2, y - 4 + h, 1, 2);
  R(g, "#ffe6da", x + 1, y - 4 + h, 1, 2);
  // head + pink hair + bun
  R(g, "#ffe6da", x - 3, y - 17 + h, 6, 6);
  R(g, "#ff9bc8", x - 4, y - 18 + h, 8, 3);
  R(g, "#ff9bc8", x - 4, y - 16 + h, 1, 5);
  R(g, "#ff9bc8", x + 3, y - 16 + h, 1, 5);
  R(g, "#ff9bc8", x - 2, y - 21 + h, 4, 3);
  R(g, "#ffe27a", x + 1, y - 21 + h, 2, 2);
  R(g, "#3b2b4d", x - 2, y - 14 + h, 1, 1);
  R(g, "#3b2b4d", x + 1, y - 14 + h, 1, 1);
  R(g, "#ffb3c1", x - 3, y - 13 + h, 1, 1);
  R(g, "#ffb3c1", x + 2, y - 13 + h, 1, 1);
  // wand
  R(g, "#9a6a46", x + 4, y - 9 + h, 1, 5);
  R(g, "#ffe27a", x + 3, y - 11 + h, 3, 3);
  // twinkles
  for (let i = 0; i < 4; i++) {
    const p = (t * 0.9 + i * 0.25) % 1;
    g.globalAlpha = 1 - p;
    R(g, i % 2 ? "#fff6a8" : "#ffd1f0", x - 8 + i * 5 + Math.sin(i * 3 + t) * 2, y - 4 + h + p * 14, 1 + (i % 2), 1 + (i % 2));
    g.globalAlpha = 1;
  }
  if (showBubble) {
    const by = y - 44 + (Math.sin(t * 3) > 0 ? 0 : 1);
    R(g, "#fff", x - 8, by, 16, 9);
    R(g, "#fff", x - 2, by + 9, 3, 2);
    R(g, "#2f9a78", x - 5, by + 4, 2, 2);
    R(g, "#2f9a78", x - 1, by + 4, 2, 2);
    R(g, "#2f9a78", x + 3, by + 4, 2, 2);
  }
}
