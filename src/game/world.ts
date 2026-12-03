import type { SectionId } from "@/data/cv";

export const WORLD_W = 760;
export const WORLD_H = 480;

/** The walkable top of the island is a rounded rectangle. */
export const ISLE = { L: 16, R: 744, TOP: 30, BOT: 450, RAD: 60 };

export const islandBounds = (y: number): [number, number] | null => {
  const { L, R, TOP, BOT, RAD } = ISLE;
  if (y < TOP || y > BOT) return null;
  let inset = 0;
  if (y < TOP + RAD) {
    const dy = TOP + RAD - y;
    inset = RAD - Math.sqrt(Math.max(0, RAD * RAD - dy * dy));
  } else if (y > BOT - RAD) {
    const dy = y - (BOT - RAD);
    inset = RAD - Math.sqrt(Math.max(0, RAD * RAD - dy * dy));
  }
  return [L + inset, R - inset];
};

export const isWater = (x: number, y: number) => {
  const padX = 10, padTop = 5, padBot = 12;
  const top = ISLE.TOP - padTop, bot = ISLE.BOT + padBot;
  if (y < top || y > bot) return true;
  const rad = ISLE.RAD + padX;
  let inset = 0;
  if (y < top + rad) {
    const dy = top + rad - y;
    inset = rad - Math.sqrt(Math.max(0, rad * rad - dy * dy));
  } else if (y > bot - rad) {
    const dy = y - (bot - rad);
    inset = rad - Math.sqrt(Math.max(0, rad * rad - dy * dy));
  }
  return x < ISLE.L - padX + inset || x > ISLE.R + padX - inset;
};

export const walkable = (x: number, y: number) =>
  x >= 6 && x <= WORLD_W - 6 && y >= 6 && y <= WORLD_H - 6;

export type BuildingStyle = "castle" | "library" | "tower" | "workshop" | "mushroom" | "post" | "greenhouse";

export type Building = {
  id: SectionId;
  name: string;
  style: BuildingStyle;
  x: number; // left edge of the wall
  y: number; // top of the wall (roof sits above it)
  w: number;
  h: number;
  roofH: number;
  wall: string;
  wallDark: string;
  roof: string;
  roofDark: string;
  trim: string;
  accent: string;
};

export const buildings: Building[] = [
  {
    id: "education", name: "Library", style: "library", x: 44, y: 82, w: 84, h: 48, roofH: 40,
    wall: "#f6efe6", wallDark: "#e6dccd", roof: "#8fb8ee", roofDark: "#76a0dc", trim: "#c9e0ff", accent: "#7fb5ff",
  },
  {
    id: "certificates", name: "Academy", style: "tower", x: 176, y: 78, w: 64, h: 52, roofH: 52,
    wall: "#efe6f8", wallDark: "#ddd0ee", roof: "#b995ea", roofDark: "#9f78d6", trim: "#e2cfff", accent: "#c78bff",
  },
  {
    id: "experience", name: "Castle", style: "castle", x: 316, y: 80, w: 128, h: 56, roofH: 54,
    wall: "#f3e8f4", wallDark: "#e0cde2", roof: "#ff9fbf", roofDark: "#e47fa3", trim: "#ffc4d9", accent: "#ff6f9f",
  },
  {
    id: "projects", name: "Workshop", style: "workshop", x: 496, y: 86, w: 96, h: 44, roofH: 34,
    wall: "#efdfbf", wallDark: "#d9c39b", roof: "#8fd9b6", roofDark: "#6fbf9a", trim: "#b9f0d3", accent: "#ffb347",
  },
  {
    id: "skills", name: "Greenhouse", style: "greenhouse", x: 624, y: 86, w: 88, h: 44, roofH: 26,
    wall: "#d6f1fb", wallDark: "#bfe4f4", roof: "#d9f3fc", roofDark: "#ffffff", trim: "#ffffff", accent: "#6fcf8a",
  },
  {
    id: "about", name: "Cottage", style: "mushroom", x: 116, y: 346, w: 84, h: 38, roofH: 34,
    wall: "#fbefe6", wallDark: "#efdccc", roof: "#ff8fb4", roofDark: "#e8709a", trim: "#ffc2d6", accent: "#ff9a62",
  },
  {
    id: "contact", name: "Post Office", style: "post", x: 548, y: 340, w: 88, h: 46, roofH: 26,
    wall: "#f5ecec", wallDark: "#e6d6d6", roof: "#f5707f", roofDark: "#d95866", trim: "#ff9aa5", accent: "#ffe27a",
  },
];

export const doorZone = (b: Building) => ({ x: b.x + b.w / 2 - 16, y: b.y + b.h, w: 32, h: 16 });

/** Sakura trees (base positions). */
export const trees = [
  { x: 36, y: 150 }, { x: 36, y: 250 }, { x: 40, y: 350 }, { x: 80, y: 424 },
  { x: 160, y: 434 }, { x: 250, y: 438 }, { x: 330, y: 436 }, { x: 430, y: 438 },
  { x: 510, y: 434 }, { x: 610, y: 430 }, { x: 690, y: 420 }, { x: 728, y: 330 },
  { x: 728, y: 240 }, { x: 728, y: 160 }, { x: 150, y: 152 }, { x: 604, y: 152 }, { x: 270, y: 356 }, { x: 490, y: 360 },
  { x: 232, y: 436 }, { x: 140, y: 246 }, { x: 640, y: 252 },
];

/** Lantern posts. */
export const lamps = [
  { x: 320, y: 208 }, { x: 440, y: 208 }, { x: 320, y: 296 }, { x: 440, y: 296 },
  { x: 220, y: 182 }, { x: 540, y: 182 }, { x: 260, y: 410 }, { x: 500, y: 410 },
  ...buildings.map((b) => ({ x: b.x + b.w + 8, y: b.y + b.h + 2 })),
];

export const fountain = { x: 380, y: 262 };
/** Mochi the island cat. */
export const npc = { x: 338, y: 292 };
/** Luma the fairy (ground anchor, she flutters above it). */
export const fairy = { x: 484, y: 262 };
export const playerStart = { x: 380, y: 340 };

/** Paths and plaza used by the static ground renderer. */
export const roads = [
  { x: 24, y: 170, w: 712, h: 20 }, // upper path
  { x: 24, y: 398, w: 712, h: 20 }, // lower path
  { x: 368, y: 170, w: 24, h: 248 }, // centre connector
];
export const plaza = { x: 310, y: 200, w: 140, h: 100 };
