import type { SectionId } from "@/data/cv";

export const MAX_LEVEL = 7;
export const XP_PER_LEVEL = 40;
export const XP_HOUSE = 35;
export const XP_NPC = 10;
export const XP_QUEST = 10;

export type Save = {
  visited: SectionId[];
  npc: ("mochi" | "luma")[];
  quests: number[]; // project indexes the visitor has opened
  badges: string[];
  xp: number;
  muted: boolean;
  seenIntro: boolean;
};

export const DEFAULT_SAVE: Save = { visited: [], npc: [], quests: [], badges: [], xp: 0, muted: false, seenIntro: false };

const KEY = "sherly-sky-island-v1";

export const loadSave = (): Save => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULT_SAVE };
    return { ...DEFAULT_SAVE, ...(JSON.parse(raw) as Partial<Save>) };
  } catch {
    return { ...DEFAULT_SAVE };
  }
};

export const writeSave = (s: Save) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* private mode — progress just won't persist */
  }
};

export const levelOf = (xp: number) => Math.min(MAX_LEVEL, 1 + Math.floor(xp / XP_PER_LEVEL));
export const xpFraction = (xp: number) => (levelOf(xp) >= MAX_LEVEL ? 1 : (xp % XP_PER_LEVEL) / XP_PER_LEVEL);

export type BadgeDef = { id: string; name: string; desc: string; test: (s: Save) => boolean };
export const BADGES: BadgeDef[] = [
  { id: "first", name: "First Steps", desc: "Visit your first house", test: (s) => s.visited.length >= 1 },
  { id: "scholar", name: "Scholar", desc: "Visit the Library and the Academy", test: (s) => s.visited.includes("education") && s.visited.includes("certificates") },
  { id: "builder", name: "Builder", desc: "Visit the Castle and the Workshop", test: (s) => s.visited.includes("experience") && s.visited.includes("projects") },
  { id: "friend", name: "Fairy Friend", desc: "Chat with Mochi and Luma", test: (s) => s.npc.length >= 2 },
  { id: "path", name: "Pathfinder", desc: "Visit every house", test: (s) => s.visited.length >= 7 },
];
