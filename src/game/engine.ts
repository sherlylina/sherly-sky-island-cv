import type { SectionId } from "@/data/cv";
import {
  WORLD_W, WORLD_H, walkable, isWater, buildings, trees, lamps, fountain, npc, fairy, playerStart, doorZone,
} from "./world";
import { R, rng } from "./draw";
import { buildStatic } from "./ground";
import { renderOcean, drawWaveSparkles, drawIslet } from "./sky";
import { drawBuilding, drawSakura, drawLamp, drawFountain, drawCat, drawFairy, drawGirl, type Face } from "./sprites";

export type NearbyId = SectionId | "mochi" | "luma";
export type Dir = { up: boolean; down: boolean; left: boolean; right: boolean };

export interface Callbacks {
  onNearby: (id: NearbyId | null) => void;
  onInteract: (id: NearbyId) => void;
  onMove: () => void;
  onStep: () => void;
}

export interface GameHandle {
  destroy: () => void;
  setPaused: (p: boolean) => void;
  /** Teleport next to a house or NPC (fast travel). */
  travelTo: (id: NearbyId) => void;
}

type Rect = { x: number; y: number; w: number; h: number };
const hit = (a: Rect, b: Rect) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

const CELL = 4;
const GW = Math.ceil(WORLD_W / CELL);
const GH = Math.ceil(WORLD_H / CELL);

const doorPoint = (id: NearbyId) => {
  if (id === "mochi") return { x: npc.x + 14, y: npc.y + 6 };
  if (id === "luma") return { x: fairy.x - 14, y: fairy.y + 6 };
  const b = buildings.find((bb) => bb.id === id)!;
  return { x: b.x + b.w / 2, y: b.y + b.h + 8 };
};

export function createGame(canvas: HTMLCanvasElement, cb: Callbacks): GameHandle {
  const ctx = canvas.getContext("2d")!;
  const ground = buildStatic();
  let ocean: HTMLCanvasElement | null = null;

  let vw = 320, vh = 180;
  const resize = () => {
    const p = canvas.parentElement!;
    const pw = p.clientWidth || 800, ph = p.clientHeight || 450;
    const scale = Math.max(1.7, Math.min(pw / 520, ph / 300));
    vw = Math.ceil(pw / scale);
    vh = Math.ceil(ph / scale);
    canvas.width = vw;
    canvas.height = vh;
    ctx.imageSmoothingEnabled = false;
    ocean = renderOcean(vw, vh);
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas.parentElement!);

  const obstacles: Rect[] = [
    ...buildings.map((b) => ({ x: b.x, y: b.y - b.roofH, w: b.w, h: b.h + b.roofH })),
    ...trees.map((t) => ({ x: t.x - 3, y: t.y - 3, w: 6, h: 3 })),
    ...lamps.map((l) => ({ x: l.x - 2, y: l.y - 2, w: 4, h: 2 })),
    { x: fountain.x - 20, y: fountain.y - 10, w: 40, h: 10 },
    { x: npc.x - 4, y: npc.y - 3, w: 8, h: 3 },
    { x: fairy.x - 3, y: fairy.y - 3, w: 6, h: 3 },
  ];

  const blocked = (nx: number, ny: number) => {
    if (!walkable(nx - 4, ny) || !walkable(nx + 4, ny)) return true;
    const pr = { x: nx - 4, y: ny - 3, w: 8, h: 3 };
    return obstacles.some((o) => hit(pr, o));
  };

  /* ---------------- click-to-walk pathfinding (grid A*) ---------------- */
  const cache = new Uint8Array(GW * GH); // 0 unknown, 1 free, 2 blocked
  const cellBlocked = (cx: number, cy: number) => {
    if (cx < 0 || cy < 0 || cx >= GW || cy >= GH) return true;
    const i = cy * GW + cx;
    if (!cache[i]) cache[i] = blocked(cx * CELL + CELL / 2, cy * CELL + CELL / 2) ? 2 : 1;
    return cache[i] === 2;
  };
  const nearestFree = (cx: number, cy: number): [number, number] | null => {
    if (!cellBlocked(cx, cy)) return [cx, cy];
    for (let r = 1; r < 30; r++) {
      let best: [number, number] | null = null, bd = 1e9;
      for (let dy = -r; dy <= r; dy++)
        for (let dx = -r; dx <= r; dx++) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
          if (cellBlocked(cx + dx, cy + dy)) continue;
          const d = dx * dx + dy * dy;
          if (d < bd) { bd = d; best = [cx + dx, cy + dy]; }
        }
      if (best) return best;
    }
    return null;
  };
  const lineClear = (x0: number, y0: number, x1: number, y1: number) => {
    const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 2);
    for (let i = 1; i <= n; i++) {
      if (blocked(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n)) return false;
    }
    return true;
  };
  const findPath = (sx: number, sy: number, tx: number, ty: number): { x: number; y: number }[] | null => {
    const s = nearestFree(Math.floor(sx / CELL), Math.floor(sy / CELL));
    const e = nearestFree(Math.floor(tx / CELL), Math.floor(ty / CELL));
    if (!s || !e) return null;
    const idx = (c: [number, number]) => c[1] * GW + c[0];
    const g = new Float32Array(GW * GH).fill(1e9);
    const from = new Int32Array(GW * GH).fill(-1);
    const closed = new Uint8Array(GW * GH);
    const heap: [number, number][] = []; // [f, index]
    const push = (f: number, i: number) => {
      heap.push([f, i]);
      let k = heap.length - 1;
      while (k > 0) {
        const p = (k - 1) >> 1;
        if (heap[p][0] <= heap[k][0]) break;
        [heap[p], heap[k]] = [heap[k], heap[p]];
        k = p;
      }
    };
    const pop = () => {
      const top = heap[0];
      const last = heap.pop()!;
      if (heap.length) {
        heap[0] = last;
        let k = 0;
        for (;;) {
          const l = k * 2 + 1, r = l + 1;
          let m = k;
          if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
          if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
          if (m === k) break;
          [heap[m], heap[k]] = [heap[k], heap[m]];
          k = m;
        }
      }
      return top;
    };
    const si = idx(s), ei = idx(e);
    g[si] = 0;
    push(0, si);
    const h = (i: number) => Math.hypot((i % GW) - e[0], Math.floor(i / GW) - e[1]);
    let found = false;
    while (heap.length) {
      const [, cur] = pop();
      if (closed[cur]) continue;
      closed[cur] = 1;
      if (cur === ei) { found = true; break; }
      const cx = cur % GW, cy = Math.floor(cur / GW);
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue;
          const nx = cx + dx, ny = cy + dy;
          if (cellBlocked(nx, ny)) continue;
          if (dx && dy && (cellBlocked(cx + dx, cy) || cellBlocked(cx, cy + dy))) continue;
          const ni = ny * GW + nx;
          const ng = g[cur] + (dx && dy ? 1.414 : 1);
          if (ng < g[ni]) {
            g[ni] = ng;
            from[ni] = cur;
            push(ng + h(ni), ni);
          }
        }
    }
    if (!found) return null;
    const cells: { x: number; y: number }[] = [];
    for (let i = ei; i !== -1; i = from[i]) cells.push({ x: (i % GW) * CELL + CELL / 2, y: Math.floor(i / GW) * CELL + CELL / 2 });
    cells.reverse();
    // string-pull: skip waypoints we can see straight through
    const out: { x: number; y: number }[] = [];
    let ax = sx, ay = sy, k = 0;
    while (k < cells.length) {
      let far = k;
      for (let j = cells.length - 1; j > k; j--) {
        if (lineClear(ax, ay, cells[j].x, cells[j].y)) { far = j; break; }
      }
      out.push(cells[far]);
      ax = cells[far].x; ay = cells[far].y;
      k = far + 1;
    }
    return out;
  };

  /* ---------------- scenery state ---------------- */
  const fr = rng(99);
  const islets = [
    { x: -160, y: 210, s: 1.2, f: 0.55, ph: 0.3 }, { x: -70, y: 400, s: 0.8, f: 0.5, ph: 1.7 },
    { x: 860, y: 120, s: 1.1, f: 0.55, ph: 2.4 }, { x: 900, y: 340, s: 1.4, f: 0.6, ph: 3.9 },
    { x: 560, y: -60, s: 0.8, f: 0.5, ph: 5.1 }, { x: 160, y: -40, s: 0.7, f: 0.45, ph: 4.4 },
  ];
  const petals = Array.from({ length: 38 }, () => ({
    x: fr() * 600, y: fr() * 400, vy: 10 + fr() * 14, vx: 6 + fr() * 8, ph: fr() * 6.28, big: fr() < 0.35,
  }));
  const sparks: { x: number; y: number; vx: number; vy: number; life: number; c: string }[] = [];
  const burst = (x: number, y: number) => {
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * 6.28, sp = 20 + Math.random() * 50;
      sparks.push({ x, y: y - 10, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 20, life: 0.6 + Math.random() * 0.5, c: ["#fff6a8", "#ffd1f0", "#cfe8ff", "#ffffff"][i % 4] });
    }
  };

  /* ---------------- player ---------------- */
  let px = playerStart.x, py = playerStart.y;
  let face: Face = "down";
  let moving = false;
  let moved = false;
  let paused = false;
  let nearby: NearbyId | null = null;
  let t = 0;
  let stepClock = 0;
  let path: { x: number; y: number }[] = [];
  let pendingEnter: NearbyId | null = null;
  let marker: { x: number; y: number; t: number } | null = null;
  let camX = 0, camY = 0;
  const keys: Dir = { up: false, down: false, left: false, right: false };

  const keyMap: Record<string, keyof Dir> = {
    ArrowUp: "up", w: "up", W: "up",
    ArrowDown: "down", s: "down", S: "down",
    ArrowLeft: "left", a: "left", A: "left",
    ArrowRight: "right", d: "right", D: "right",
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const d = keyMap[e.key];
    if (d) {
      if (!paused) e.preventDefault();
      keys[d] = true;
      return;
    }
    if ((e.key === "e" || e.key === "E" || e.key === "Enter" || e.key === " ") && !paused && nearby) {
      e.preventDefault();
      cb.onInteract(nearby);
    }
  };
  const onKeyUp = (e: KeyboardEvent) => {
    const d = keyMap[e.key];
    if (d) keys[d] = false;
  };
  const clearKeys = () => (Object.keys(keys) as (keyof Dir)[]).forEach((k) => (keys[k] = false));
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  window.addEventListener("blur", clearKeys);

  /* tap / click the ground to walk, tap a house or friend to walk there and enter */
  const onPointer = (e: PointerEvent) => {
    if (paused) return;
    const rect = canvas.getBoundingClientRect();
    const wx = ((e.clientX - rect.left) / rect.width) * vw + camX;
    const wy = ((e.clientY - rect.top) / rect.height) * vh + camY;
    pendingEnter = null;
    let tx = wx, ty = wy;
    const b = buildings.find((bb) => wx >= bb.x - 4 && wx <= bb.x + bb.w + 4 && wy >= bb.y - bb.roofH && wy <= bb.y + bb.h + 4);
    if (b) {
      const d = doorPoint(b.id);
      tx = d.x; ty = d.y; pendingEnter = b.id;
    } else if (Math.hypot(wx - npc.x, wy - (npc.y - 10)) < 14) {
      const d = doorPoint("mochi"); tx = d.x; ty = d.y; pendingEnter = "mochi";
    } else if (Math.hypot(wx - fairy.x, wy - (fairy.y - 22)) < 16) {
      const d = doorPoint("luma"); tx = d.x; ty = d.y; pendingEnter = "luma";
    }
    const p = findPath(px, py, tx, ty);
    if (!p || !p.length) { pendingEnter = null; return; }
    path = p;
    const last = p[p.length - 1];
    marker = { x: last.x, y: last.y, t: 0 };
  };
  canvas.addEventListener("pointerdown", onPointer);

  const detectNearby = () => {
    let found: NearbyId | null = null;
    for (const b of buildings) {
      const z = doorZone(b);
      if (px >= z.x && px <= z.x + z.w && py >= z.y && py <= z.y + z.h) found = b.id;
    }
    if (!found && Math.hypot(px - npc.x, py - npc.y) < 26) found = "mochi";
    if (!found && Math.hypot(px - fairy.x, py - fairy.y) < 26) found = "luma";
    if (found !== nearby) {
      nearby = found;
      cb.onNearby(found);
    }
  };

  const update = (dt: number) => {
    petals.forEach((p) => {
      p.y += p.vy * dt;
      p.x += (p.vx + Math.sin(t * 1.3 + p.ph) * 8) * dt;
      if (p.y > vh + 6) p.y = -6;
      if (p.x > vw + 6) p.x = -6;
    });
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.life -= dt; s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 60 * dt;
      if (s.life <= 0) sparks.splice(i, 1);
    }
    if (marker) { marker.t += dt; if (marker.t > 6) marker = null; }
    if (paused) {
      moving = false;
      return;
    }
    let dx = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    let dy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
    const keyboard = dx !== 0 || dy !== 0;
    if (keyboard) { path = []; pendingEnter = null; marker = null; }
    else if (path.length) {
      const w = path[0];
      const dist = Math.hypot(w.x - px, w.y - py);
      if (dist < 2) {
        path.shift();
        if (!path.length) {
          marker = null;
          if (pendingEnter) {
            const id = pendingEnter;
            pendingEnter = null;
            detectNearby();
            cb.onInteract(id);
          }
        }
      } else {
        dx = (w.x - px) / dist;
        dy = (w.y - py) / dist;
      }
    }
    const swimming = isWater(px, py);
    moving = dx !== 0 || dy !== 0;
    if (moving) {
      if (!moved) { moved = true; cb.onMove(); }
      if (keyboard && dx && dy) { dx *= 0.7071; dy *= 0.7071; }
      const sp = (swimming ? 52 : 66) * dt;
      const nx = px + dx * sp, ny = py + dy * sp;
      const bx = !blocked(nx, py), by = !blocked(px, ny);
      if (bx) px = nx;
      if (by) py = ny;
      if (!bx && !by && !keyboard) { path = []; pendingEnter = null; marker = null; }
      face = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : dy > 0 ? "down" : "up";
      stepClock += dt;
      if (stepClock > (swimming ? 0.3 : 0.24)) {
        stepClock = 0;
        cb.onStep();
        if (swimming) {
          for (let i = 0; i < 3; i++) {
            sparks.push({
              x: px + (Math.random() - 0.5) * 8,
              y: py - 2,
              vx: (Math.random() - 0.5) * 18,
              vy: -14 - Math.random() * 14,
              life: 0.35 + Math.random() * 0.2,
              c: i % 2 ? "#e8fbff" : "#9ceeff",
            });
          }
        }
      }
    } else stepClock = 0.2;
    detectNearby();
  };

  const render = () => {
    const M = 50;
    camX = Math.round(vw >= WORLD_W + 2 * M ? -(vw - WORLD_W) / 2 : Math.min(Math.max(px - vw / 2, -M), WORLD_W - vw + M));
    camY = Math.round(vh >= WORLD_H + 2 * M ? -(vh - WORLD_H) / 2 : Math.min(Math.max(py - 10 - vh / 2, -M), WORLD_H - vh + M));
    const camYe = camY;

    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.drawImage(ocean!, 0, 0);
    drawWaveSparkles(ctx, vw, vh, t);
    islets.forEach((i) => drawIslet(ctx, i.x - camX * i.f, i.y - camY * i.f, i.s, t, i.ph));

    ctx.drawImage(ground, -camX, -camYe);

    // walking target marker
    if (marker) {
      const mx = Math.round(marker.x - camX), my = Math.round(marker.y - camYe);
      const pulse = Math.floor(marker.t * 4) % 2;
      R(ctx, "#ff6f9f", mx - 4 - pulse, my - 1, 3, 1); R(ctx, "#ff6f9f", mx + 2 + pulse, my - 1, 3, 1);
      R(ctx, "#ff6f9f", mx - 1, my - 3 - pulse, 1, 2); R(ctx, "#ff6f9f", mx - 1, my + 1 + pulse, 1, 2);
      R(ctx, "#ffffff", mx - 1, my - 1, 1, 1);
    }

    const list: { y: number; draw: () => void }[] = [];
    buildings.forEach((b) => list.push({ y: b.y + b.h, draw: () => drawBuilding(ctx, b, camX, camYe, t) }));
    trees.forEach((tr) => list.push({ y: tr.y, draw: () => drawSakura(ctx, tr.x, tr.y, camX, camYe, t) }));
    lamps.forEach((l) => list.push({ y: l.y, draw: () => drawLamp(ctx, l.x, l.y, camX, camYe) }));
    list.push({ y: fountain.y, draw: () => drawFountain(ctx, camX, camYe, t) });
    list.push({ y: npc.y, draw: () => drawCat(ctx, camX, camYe, t, nearby !== "mochi") });
    list.push({ y: fairy.y, draw: () => drawFairy(ctx, camX, camYe, t, nearby !== "luma") });
    list.push({ y: py, draw: () => drawGirl(ctx, Math.round(px - camX), Math.round(py - camYe), face, moving, t, isWater(px, py)) });
    list.sort((a, b) => a.y - b.y).forEach((d) => d.draw());

    if (nearby && nearby !== "mochi" && nearby !== "luma") {
      const b = buildings.find((bb) => bb.id === nearby)!;
      const ax = b.x + b.w / 2 - camX;
      const ay = b.y + b.h - 28 - camYe + (Math.sin(t * 6) > 0 ? 0 : 2);
      R(ctx, "#ff6f9f", ax - 3, ay, 7, 1);
      R(ctx, "#ff6f9f", ax - 2, ay + 1, 5, 1);
      R(ctx, "#ff6f9f", ax - 1, ay + 2, 3, 1);
      R(ctx, "#ff6f9f", ax, ay + 3, 1, 1);
    }

    ctx.globalCompositeOperation = "lighter";
    lamps.forEach((l) => {
      const x = l.x - camX, y = l.y - 18 - camYe;
      if (x < -30 || x > vw + 30 || y < -30 || y > vh + 30) return;
      const gr = ctx.createRadialGradient(x, y, 0, x, y, 26);
      gr.addColorStop(0, "rgba(255,170,200,.28)");
      gr.addColorStop(1, "rgba(255,170,200,0)");
      ctx.fillStyle = gr;
      ctx.fillRect(x - 26, y - 26, 52, 52);
    });
    // fairy glow
    {
      const x = fairy.x - camX, y = fairy.y - 20 - camYe;
      const gr = ctx.createRadialGradient(x, y, 0, x, y, 30);
      gr.addColorStop(0, "rgba(190,255,220,.3)");
      gr.addColorStop(1, "rgba(190,255,220,0)");
      ctx.fillStyle = gr;
      ctx.fillRect(x - 30, y - 30, 60, 60);
    }
    ctx.globalCompositeOperation = "source-over";

    sparks.forEach((s) => {
      ctx.globalAlpha = Math.max(0, Math.min(1, s.life * 2));
      R(ctx, s.c, s.x - camX, s.y - camYe, 2, 2);
    });
    ctx.globalAlpha = 1;

    petals.forEach((p) => {
      const flutter = Math.sin(t * 4 + p.ph) > 0;
      R(ctx, flutter ? "#ffc2dc" : "#ffe0ee", p.x, p.y, p.big ? (flutter ? 3 : 2) : 2, p.big ? 2 : 1);
    });
  };

  let raf = 0;
  let last = performance.now();
  const loop = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    t += dt;
    update(dt);
    render();
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);

  return {
    destroy: () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", clearKeys);
    },
    setPaused: (p) => {
      paused = p;
      if (p) clearKeys();
    },
    travelTo: (id) => {
      const d = doorPoint(id);
      burst(px, py);
      let tx = d.x, ty = d.y;
      if (blocked(tx, ty)) {
        const f = nearestFree(Math.floor(tx / CELL), Math.floor(ty / CELL));
        if (f) { tx = f[0] * CELL + CELL / 2; ty = f[1] * CELL + CELL / 2; }
      }
      px = tx; py = ty; face = "up";
      path = []; pendingEnter = null; marker = null;
      if (!moved) { moved = true; cb.onMove(); }
      burst(px, py);
      detectNearby();
    },
  };
}
