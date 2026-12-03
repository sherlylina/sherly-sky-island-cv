"use client";

import { useEffect, useRef } from "react";
import { R } from "@/game/draw";

/** Pixel portrait of Sherly (head and shoulders), drawn in code. */
export default function Portrait({ size = 96 }: { size?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const g = ref.current!.getContext("2d")!;
    g.clearRect(0, 0, 32, 32);
    const skin = "#ffe6da", hair = "#17111f", hi = "#3a2d52";
    // backdrop
    R(g, "#ffd9ea", 0, 0, 32, 32);
    for (let i = 0; i < 14; i++) R(g, i % 2 ? "#fff0f6" : "#ffc2dc", (i * 7) % 30, (i * 11) % 28, 2, 1);
    // long curly hair behind
    R(g, hair, 5, 8, 22, 22);
    for (let y = 18; y < 30; y += 3) {
      R(g, hair, 3 + (y % 2), y, 3, 3);
      R(g, hair, 26 - (y % 2), y, 3, 3);
    }
    R(g, hair, 8, 5, 16, 5);
    R(g, hair, 10, 3, 12, 3);
    // shoulders / dress
    R(g, "#ffffff", 6, 25, 20, 7);
    R(g, "#e3e6f6", 6, 25, 3, 7);
    R(g, "#ffb3d1", 12, 25, 8, 1);
    // neck
    R(g, skin, 14, 22, 4, 4);
    // face
    R(g, skin, 9, 9, 14, 14);
    R(g, skin, 10, 8, 12, 1);
    R(g, skin, 10, 23, 12, 1);
    // bangs + side locks
    R(g, hair, 8, 7, 16, 4);
    R(g, hair, 8, 10, 3, 6);
    R(g, hair, 21, 10, 3, 6);
    R(g, hair, 12, 10, 3, 2);
    R(g, hi, 14, 8, 3, 1);
    R(g, hair, 7, 16, 2, 10);
    R(g, hair, 23, 16, 2, 10);
    // eyes
    R(g, "#2a1d33", 12, 15, 2, 3);
    R(g, "#2a1d33", 18, 15, 2, 3);
    R(g, "#ffffff", 12, 15, 1, 1);
    R(g, "#ffffff", 18, 15, 1, 1);
    // blush + smile
    R(g, "#ffb3c1", 10, 19, 2, 1);
    R(g, "#ffb3c1", 20, 19, 2, 1);
    R(g, "#f0899f", 15, 20, 2, 1);
    // hair flower
    R(g, "#ff9bc0", 20, 5, 4, 4);
    R(g, "#ffffff", 21, 6, 2, 2);
    R(g, "#ffe27a", 21, 6, 1, 1);
  }, []);
  return (
    <canvas ref={ref} width={32} height={32} style={{ width: size, height: size, imageRendering: "pixelated" }} aria-label="Pixel portrait of Sherly" />
  );
}
