"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { cv } from "@/data/cv";
import { buildings } from "@/game/world";
import { rng, R } from "@/game/draw";
import { renderSky, drawWaveSparkles, drawCloud, drawIslet } from "@/game/sky";
import { drawBuilding, drawSakura, drawGirl, drawCat, drawFairy } from "@/game/sprites";
import { npc, fairy } from "@/game/world";

function IntroSky() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let vw = 320, vh = 180, sky: HTMLCanvasElement;
    const resize = () => {
      const p = canvas.parentElement!;
      const pw = p.clientWidth || 800, ph = p.clientHeight || 450;
      const scale = Math.max(2, Math.min(pw / 400, ph / 240));
      vw = Math.ceil(pw / scale);
      vh = Math.ceil(ph / scale);
      canvas.width = vw;
      canvas.height = vh;
      ctx.imageSmoothingEnabled = false;
      sky = renderSky(vw, vh);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement!);
    const fr = rng(7);
    const clouds = Array.from({ length: 9 }, () => ({ x: fr() * 600, yf: fr() * 0.36, s: 1 + Math.floor(fr() * 3), sp: 3 + fr() * 6, a: 0.6 + fr() * 0.35 }));
    const petals = Array.from({ length: 46 }, () => ({ x: fr() * 600, y: fr() * 400, vy: 10 + fr() * 16, vx: 6 + fr() * 10, ph: fr() * 6.28, big: fr() < 0.35 }));
    const castle = buildings.find((b) => b.style === "castle")!;
    let t = 0, raf = 0, last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;
      ctx.globalAlpha = 1;
      ctx.drawImage(sky, 0, 0);
      const period = vw + 220;
      clouds.forEach((c) => {
        ctx.globalAlpha = c.a;
        drawCloud(ctx, ((((c.x + t * c.sp) % period) + period) % period) - 110, c.yf * vh, c.s);
      });
      ctx.globalAlpha = 1;
      drawWaveSparkles(ctx, vw, vh, t, Math.round(vh * 0.56));
      const wide = canvas.clientWidth >= 900 && canvas.clientWidth / canvas.clientHeight > 1.2;
      const cx = Math.round(wide ? vw * 0.7 : vw / 2), baseY = Math.round(vh * (wide ? 0.74 : 0.8));
      drawIslet(ctx, vw * (wide ? 0.45 : 0.14), vh * 0.62, 1.0, t, 1, true);
      drawIslet(ctx, vw * 0.88, vh * 0.60, 0.85, t, 2.5, true);
      drawIslet(ctx, cx, baseY, 3.4, t, 0, false);
      // castle standing on the islet
      drawBuilding(ctx, castle, castle.x - (cx - castle.w / 2), castle.y - (baseY - 4 - castle.h), t);
      // trees, friends and the girl on the front lawn
      drawSakura(ctx, cx - 58, baseY + 6, 0, 0, t);
      drawSakura(ctx, cx + 62, baseY + 7, 0, 0, t);
      void npc; void fairy;
      drawCat(ctx, npc.x - (cx + 38), npc.y - (baseY + 8), t, false);
      drawFairy(ctx, fairy.x - (cx - 40), fairy.y - (baseY + 6), t, false);
      drawGirl(ctx, cx, baseY + 12, "down", false, t);
      petals.forEach((p) => {
        p.y += p.vy * dt;
        p.x += (p.vx + Math.sin(t * 1.3 + p.ph) * 8) * dt;
        if (p.y > vh + 6) p.y = -6;
        if (p.x > vw + 6) p.x = -6;
        R(ctx, Math.sin(t * 4 + p.ph) > 0 ? "#ffc2dc" : "#ffe0ee", p.x, p.y, p.big ? 3 : 2, p.big ? 2 : 1);
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);
  return <canvas ref={ref} className="intro-canvas" aria-hidden="true" />;
}

export default function Intro({ onStart }: { onStart: () => void }) {
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => btn.current?.focus(), []);
  return (
    <div className="intro">
      <IntroSky />
      <main className="intro-card frame">
        <p className="px intro-eyebrow">~ Island Journey ~</p>
        <h1 className="px intro-name">{cv.name}</h1>
        <p className="px intro-role">
          {cv.title} &middot; {cv.location}
        </p>
        <p className="intro-tag">{cv.tagline}</p>
        <div className="intro-actions">
          <button ref={btn} className="px btn" onClick={onStart}>
            &#9654; Press Start
          </button>
          <Link className="px btn btn-alt" href="/cv">
            Open Quick Read
          </Link>
        </div>
      </main>
    </div>
  );
}
