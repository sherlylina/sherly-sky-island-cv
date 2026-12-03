"use client";

import { useEffect, useRef, useState } from "react";
import type { SectionId } from "@/data/cv";
import { buildings } from "@/game/world";
import Icon, { sectionIcon } from "./Icons";
import { SECTION_LABEL } from "./Modal";

type Props = { visited: SectionId[]; onTravel: (id: SectionId) => void; onClose: () => void };

export default function FastTravel({ visited, onTravel, onClose }: Props) {
  const list = [...buildings].sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
  const [sel, setSel] = useState(0);
  const first = useRef<HTMLButtonElement>(null);
  useEffect(() => first.current?.focus(), []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "s") { e.preventDefault(); setSel((i) => (i + 1) % list.length); }
      else if (e.key === "ArrowUp" || e.key === "w") { e.preventDefault(); setSel((i) => (i - 1 + list.length) % list.length); }
      else if (e.key === "Enter") { e.preventDefault(); onTravel(list[sel].id); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  return (
    <div className="overlay" onClick={onClose} role="presentation">
      <div className="frame modal panel" role="dialog" aria-modal="true" aria-label="Fast travel" onClick={(e) => e.stopPropagation()}>
        <header>
          <div className="mh-title">
            <span className="mh-ico"><Icon name="travel" size={26} /></span>
            <div>
              <h2 className="px">Fast Travel</h2>
              <div className="mh-sub">Press M anytime</div>
            </div>
          </div>
          <button className="px icon-btn" onClick={onClose} aria-label="Close">X</button>
        </header>
        <div className="modal-body">
          <p className="sub">Jump straight to any location.</p>
          <ul className="ft-list">
            {list.map((b, i) => (
              <li key={b.id}>
                <button
                  ref={i === 0 ? first : undefined}
                  className={"ft-item" + (i === sel ? " sel" : "")}
                  onMouseEnter={() => setSel(i)}
                  onClick={() => onTravel(b.id)}
                >
                  <span className="ft-ico"><Icon name={sectionIcon(b.id)} size={26} /></span>
                  <span className="ft-text">
                    <span className="px ft-name">{b.name}</span>
                    <span className="ft-sub">{SECTION_LABEL[b.id]}</span>
                  </span>
                  {visited.includes(b.id) ? <span className="px badge-visited">Visited</span> : <span className="px badge-new">New</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

const ORDER: SectionId[] = ["about", "education", "certificates", "experience", "projects", "skills", "contact"];
