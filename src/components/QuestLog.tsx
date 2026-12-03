"use client";

import { cv, type SectionId } from "@/data/cv";
import { buildings } from "@/game/world";
import { BADGES, type Save } from "@/game/state";
import Icon from "./Icons";
import { SECTION_LABEL } from "./Modal";

const ORDER: SectionId[] = ["about", "education", "certificates", "experience", "projects", "skills", "contact"];

export default function QuestLog({ save, onClose }: { save: Save; onClose: () => void }) {
  const houses = ORDER.map((id) => buildings.find((b) => b.id === id)!);
  const q = save.quests.length;
  const total = cv.projects.length;
  return (
    <div className="overlay" onClick={onClose} role="presentation">
      <div className="frame modal panel" role="dialog" aria-modal="true" aria-label="Quest log" onClick={(e) => e.stopPropagation()}>
        <header>
          <div className="mh-title">
            <span className="mh-ico"><Icon name="quest" size={26} /></span>
            <div>
              <h2 className="px">Quest Log</h2>
              <div className="mh-sub">Get to know the hero</div>
            </div>
          </div>
          <button className="px icon-btn" onClick={onClose} aria-label="Close">X</button>
        </header>
        <div className="modal-body">
          <p className="sub">Visit all {houses.length} locations to complete the main quest.</p>
          <ul className="q-list">
            {houses.map((b) => {
              const done = save.visited.includes(b.id);
              return (
                <li key={b.id} className={done ? "done" : ""}>
                  <span className="q-check">{done ? <Icon name="check" size={18} /> : null}</span>
                  <span className="px q-name">{b.name}</span>
                  <span className="q-sub">{SECTION_LABEL[b.id]}</span>
                </li>
              );
            })}
            <li className={save.npc.includes("mochi") && save.npc.includes("luma") ? "done" : ""}>
              <span className="q-check">{save.npc.length >= 2 ? <Icon name="check" size={18} /> : null}</span>
              <span className="px q-name">Friends</span>
              <span className="q-sub">Chat with Mochi and Luma ({save.npc.length}/2)</span>
            </li>
          </ul>

          <h3 className="px q-head">Quests (projects) read</h3>
          <div className="q-bar" aria-label={`${q} of ${total} projects read`}>
            <i style={{ width: `${(q / total) * 100}%` }} />
            <span className="px">{q}/{total}</span>
          </div>

          <h3 className="px q-head">Badges</h3>
          <div className="badges">
            {BADGES.map((b) => {
              const got = save.badges.includes(b.id);
              return (
                <div key={b.id} className={"badge" + (got ? " got" : "")}>
                  <Icon name={got ? "star" : "lock"} size={24} />
                  <div>
                    <div className="px badge-name">{b.name}</div>
                    <div className="badge-desc">{b.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
