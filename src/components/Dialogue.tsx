"use client";

import { useEffect, useState } from "react";

type Props = {
  speaker: string;
  pages: string[];
  onDone: () => void;
  onChar: () => void;
};

/** Bottom-of-screen dialogue box with a typewriter effect. */
export default function Dialogue({ speaker, pages, onDone, onChar }: Props) {
  const [page, setPage] = useState(0);
  const [shown, setShown] = useState(0);
  const text = pages[page];
  const full = shown >= text.length;

  useEffect(() => {
    if (full) return;
    const id = setInterval(() => {
      setShown((n) => {
        if (n % 3 === 0) onChar();
        return n + 1;
      });
    }, 28);
    return () => clearInterval(id);
  }, [full, onChar, page]);

  const advance = () => {
    if (!full) return setShown(text.length);
    if (page + 1 < pages.length) {
      setPage(page + 1);
      setShown(0);
    } else onDone();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " " || e.key === "e" || e.key === "E") {
        e.preventDefault();
        advance();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="dialogue frame" role="dialog" aria-label={`${speaker} says`} onClick={advance}>
      <div className="px dlg-name">{speaker}</div>
      <p className="dlg-text">
        {text.slice(0, shown)}
        <span className="dlg-ghost">{text.slice(shown)}</span>
      </p>
      <div className="px dlg-next">{full ? (page + 1 < pages.length ? "Next ▼" : "Close ▼") : ""}</div>
    </div>
  );
}
