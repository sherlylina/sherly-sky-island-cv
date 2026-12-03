import Link from "next/link";
import { cv } from "@/data/cv";
import { levelOf, xpFraction, MAX_LEVEL } from "@/game/state";
import Icon from "./Icons";

type Props = {
  xp: number;
  muted: boolean;
  onTravel: () => void;
  onQuest: () => void;
  onMute: () => void;
};

export default function Hud({ xp, muted, onTravel, onQuest, onMute }: Props) {
  const cells = 20;
  const lv = levelOf(xp);
  const filled = Math.round(xpFraction(xp) * cells);
  return (
    <>
      <div className="frame hud-card" aria-label={`${cv.nickname}, level ${lv}`}>
        <div className="px hud-name">{cv.name}</div>
        <div className="hud-row">
          <span className="px hud-lv">LV {lv}{lv >= MAX_LEVEL ? " MAX" : ""}</span>
          <div className="xp" aria-hidden="true">
            {Array.from({ length: cells }, (_, i) => (
              <i key={i} className={i < filled ? "on" : ""} />
            ))}
          </div>
        </div>
      </div>

      <div className="hud-buttons">
        <button className="icon-btn tip" data-tip="Fast Travel (M)" onClick={onTravel} aria-label="Fast travel (M)">
          <Icon name="travel" />
        </button>
        <button className="icon-btn tip" data-tip="Quest Log (Q)" onClick={onQuest} aria-label="Quest log (Q)">
          <Icon name="quest" />
        </button>
        <button className="icon-btn tip" data-tip={muted ? "Turn sound on" : "Turn sound off"} onClick={onMute} aria-label={muted ? "Turn sound on" : "Turn sound off"} aria-pressed={!muted}>
          <Icon name={muted ? "soundOff" : "soundOn"} />
        </button>
        <Link className="icon-btn tip" data-tip="Quick Read (plain CV)" href="/cv" aria-label="Open the plain CV">
          <Icon name="quick" />
        </Link>
      </div>
    </>
  );
}
