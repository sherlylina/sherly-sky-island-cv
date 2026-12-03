"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cv, type ModalId, type SectionId } from "@/data/cv";
import { buildings } from "@/game/world";
import { createGame, type GameHandle, type NearbyId } from "@/game/engine";
import { createAudio, type Sfx } from "@/game/audio";
import {
  BADGES, DEFAULT_SAVE, XP_HOUSE, XP_NPC, XP_QUEST, levelOf, loadSave, writeSave, type Save,
} from "@/game/state";
import Hud from "./Hud";
import Modal from "./Modal";
import Intro from "./Intro";
import Dialogue from "./Dialogue";
import FastTravel from "./FastTravel";
import QuestLog from "./QuestLog";

type Talk = { speaker: string; pages: string[]; npc?: "mochi" | "luma" };
type Toast = { id: number; text: string; kind: "xp" | "level" | "badge" };

export default function Game() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<GameHandle | null>(null);
  const sfxRef = useRef<Sfx | null>(null);
  const saveRef = useRef<Save>({ ...DEFAULT_SAVE });
  const toastId = useRef(0);

  const [save, setSaveState] = useState<Save>({ ...DEFAULT_SAVE });
  const [phase, setPhase] = useState<"intro" | "play">("intro");
  const [nearby, setNearby] = useState<NearbyId | null>(null);
  const [open, setOpen] = useState<ModalId | null>(null);
  const [panel, setPanel] = useState<"travel" | "quest" | null>(null);
  const [talk, setTalk] = useState<Talk | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [returning, setReturning] = useState(false);
  const welcomed = useRef(false);
  const startedRef = useRef(false);

  const toast = useCallback((text: string, kind: Toast["kind"]) => {
    const id = ++toastId.current;
    setToasts((t) => [...t, { id, text, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2600);
  }, []);

  /** Change the save, award XP bookkeeping, fire level/badge feedback. */
  const update = useCallback(
    (fn: (s: Save) => Save, xpGain = 0, label = "") => {
      const before = saveRef.current;
      let next = fn(before);
      if (xpGain) next = { ...next, xp: next.xp + xpGain };
      const newBadges = BADGES.filter((b) => !next.badges.includes(b.id) && b.test(next));
      if (newBadges.length) next = { ...next, badges: [...next.badges, ...newBadges.map((b) => b.id)] };
      saveRef.current = next;
      setSaveState(next);
      writeSave(next);
      if (xpGain && label) toast(`+${xpGain} XP  ${label}`, "xp");
      if (levelOf(next.xp) > levelOf(before.xp)) {
        toast(`LEVEL UP!  LV ${levelOf(next.xp)}`, "level");
        sfxRef.current?.levelUp();
      }
      newBadges.forEach((b) => {
        toast(`Badge: ${b.name}`, "badge");
        setTimeout(() => sfxRef.current?.badge(), 300);
      });
    },
    [toast],
  );

  const visit = useCallback(
    (id: SectionId) => {
      if (saveRef.current.visited.includes(id)) return;
      const name = buildings.find((b) => b.id === id)!.name;
      update((s) => ({ ...s, visited: [...s.visited, id] }), XP_HOUSE, name);
    },
    [update],
  );

  const openModal = useCallback(
    (id: ModalId) => {
      setPanel(null);
      setOpen(id);
      sfxRef.current?.door();
      visit(id);
    },
    [visit],
  );

  const startTalk = useCallback((who: "mochi" | "luma") => {
    setPanel(null);
    sfxRef.current?.sparkle();
    setTalk(
      who === "mochi"
        ? { speaker: "Mochi", pages: cv.guide, npc: who }
        : { speaker: "Luma", pages: cv.fairy, npc: who },
    );
  }, []);

  const interact = useCallback(
    (id: NearbyId) => (id === "mochi" || id === "luma" ? startTalk(id) : openModal(id)),
    [openModal, startTalk],
  );

  const finishTalk = useCallback(() => {
    setTalk((t) => {
      if (t?.npc && !saveRef.current.npc.includes(t.npc)) {
        const who = t.npc;
        setTimeout(() => update((s) => ({ ...s, npc: [...s.npc, who] }), XP_NPC, who === "mochi" ? "Mochi" : "Luma"), 0);
      }
      return null;
    });
  }, [update]);

  // set up the world once
  useEffect(() => {
    const s = loadSave();
    saveRef.current = s;
    setSaveState(s);
    setReturning(s.seenIntro);
    const sfx = createAudio(s.muted);
    sfxRef.current = sfx;
    const game = createGame(canvasRef.current!, {
      onNearby: setNearby,
      onInteract: (id) => interactRef.current(id),
      onMove: () => undefined,
      onStep: () => sfx.step(),
    });
    game.setPaused(true);
    gameRef.current = game;
    return () => {
      game.destroy();
      sfx.dispose();
    };
  }, []);

  const interactRef = useRef(interact);
  useEffect(() => {
    interactRef.current = interact;
  }, [interact]);

  useEffect(() => {
    gameRef.current?.setPaused(phase === "intro" || open !== null || panel !== null || talk !== null);
  }, [phase, open, panel, talk]);

  const start = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    const sfx = sfxRef.current!;
    sfx.resume();
    sfx.startMusic();
    update((s) => ({ ...s, seenIntro: true }));
    setPhase("play");
    openModal("about");
  };

  const closeAll = useCallback(() => {
    if (open || panel) sfxRef.current?.close();
    setOpen(null);
    setPanel(null);
  }, [open, panel]);

  // greet returning visitors once the first About window is closed
  useEffect(() => {
    if (phase === "play" && !open && returning && !welcomed.current) {
      welcomed.current = true;
      setTalk({ speaker: "Welcome back", pages: [cv.welcomeBack] });
    }
  }, [phase, open, returning]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (phase !== "play") return;
      if (e.key === "Escape") {
        if (talk) setTalk(null);
        else closeAll();
        return;
      }
      if (open || talk) return;
      if (e.key === "m" || e.key === "M") {
        sfxRef.current?.click();
        setPanel((p) => (p === "travel" ? null : "travel"));
      } else if (e.key === "q" || e.key === "Q") {
        sfxRef.current?.click();
        setPanel((p) => (p === "quest" ? null : "quest"));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, open, talk, closeAll]);

  const travel = (id: SectionId) => {
    setPanel(null);
    sfxRef.current?.warp();
    gameRef.current?.travelTo(id);
    setTimeout(() => openModal(id), 450);
  };

  const toggleMute = () => {
    const m = !saveRef.current.muted;
    sfxRef.current?.setMuted(m);
    sfxRef.current?.resume();
    if (!m) sfxRef.current?.startMusic();
    update((s) => ({ ...s, muted: m }));
  };

  const label =
    nearby === "mochi" ? "Talk to Mochi"
    : nearby === "luma" ? "Talk to Luma"
    : nearby ? `Enter ${buildings.find((b) => b.id === nearby)?.name}` : null;

  const idle = phase === "play" && !open && !panel && !talk;

  return (
    <div className="stage">
      <canvas ref={canvasRef} aria-label="Interactive pixel-art sky island. Each house opens a section of the CV." />

      {phase === "play" && (
        <Hud
          xp={save.xp}
          muted={save.muted}
          onTravel={() => { sfxRef.current?.click(); setPanel("travel"); }}
          onQuest={() => { sfxRef.current?.click(); setPanel("quest"); }}
          onMute={toggleMute}
        />
      )}

      <div className="toasts" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`px toast ${t.kind}`}>{t.text}</div>
        ))}
      </div>

      {idle && label && (
        <button className="px btn enter-btn" onClick={() => nearby && interact(nearby)}>
          {label}
        </button>
      )}

      {idle && (
        <div className="hintbar" role="note">
          <div className="hint-keys">
            <span className="keys"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></span>
            <span className="px">Move</span>
            <kbd>M</kbd>
            <span className="px">Fast Travel</span>
          </div>
          <div className="hint-tap px">&#9654; Tap the ground to walk</div>
        </div>
      )}

      {talk && (
        <Dialogue
          key={talk.speaker}
          speaker={talk.speaker}
          pages={talk.pages}
          onDone={finishTalk}
          onChar={() => sfxRef.current?.talk()}
        />
      )}

      {open && <Modal id={open} onClose={closeAll} onQuest={(i) => {
        if (!saveRef.current.quests.includes(i)) update((s) => ({ ...s, quests: [...s.quests, i] }), XP_QUEST, "Quest read");
        sfxRef.current?.click();
      }} />}
      {panel === "travel" && <FastTravel visited={save.visited} onTravel={travel} onClose={closeAll} />}
      {panel === "quest" && <QuestLog save={save} onClose={closeAll} />}

      {phase === "intro" && <Intro onStart={start} />}
    </div>
  );
}
