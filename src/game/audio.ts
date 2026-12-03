/**
 * All sound is synthesised live with the Web Audio API — no audio files,
 * nothing to download, no licences to worry about.
 */
export interface Sfx {
  resume: () => void;
  startMusic: () => void;
  setMuted: (m: boolean) => void;
  isMuted: () => boolean;
  step: () => void;
  door: () => void;
  click: () => void;
  close: () => void;
  levelUp: () => void;
  badge: () => void;
  sparkle: () => void;
  warp: () => void;
  talk: () => void;
  dispose: () => void;
}

const N = (semi: number) => 440 * Math.pow(2, (semi - 9) / 12); // semitones above C4

export function createAudio(initialMuted: boolean): Sfx {
  let ctx: AudioContext | null = null;
  let master: GainNode;
  let musicBus: GainNode;
  let sfxBus: GainNode;
  let muted = initialMuted;
  let timer: ReturnType<typeof setInterval> | null = null;
  let nextTime = 0;
  let beat = 0;

  const ensure = () => {
    if (ctx) return ctx;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 1;
    master.connect(ctx.destination);
    // little echo for a dreamy sound
    const delay = ctx.createDelay(1);
    delay.delayTime.value = 0.34;
    const fb = ctx.createGain();
    fb.gain.value = 0.32;
    const wet = ctx.createGain();
    wet.gain.value = 0.35;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 2600;
    delay.connect(lp);
    lp.connect(fb);
    fb.connect(delay);
    lp.connect(wet);
    wet.connect(master);
    musicBus = ctx.createGain();
    musicBus.gain.value = 0.16;
    musicBus.connect(master);
    musicBus.connect(delay);
    sfxBus = ctx.createGain();
    sfxBus.gain.value = 0.5;
    sfxBus.connect(master);
    return ctx;
  };

  const tone = (
    freq: number, start: number, dur: number, vol: number, type: OscillatorType, bus: GainNode,
    glideTo?: number,
  ) => {
    const c = ctx!;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, start);
    if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, start + dur);
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(vol, start + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    o.connect(g);
    g.connect(bus);
    o.start(start);
    o.stop(start + dur + 0.05);
  };

  const noise = (start: number, dur: number, vol: number, freq: number, q = 1) => {
    const c = ctx!;
    const len = Math.max(1, Math.floor(c.sampleRate * dur));
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = c.createBufferSource();
    src.buffer = buf;
    const f = c.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = freq;
    f.Q.value = q;
    const g = c.createGain();
    g.gain.value = vol;
    src.connect(f);
    f.connect(g);
    g.connect(sfxBus);
    src.start(start);
  };

  /* ---------- music: slow pentatonic arpeggios over soft pads ---------- */
  const chords = [
    [0, 4, 7, 11], // Cmaj7
    [9, 12, 16, 7], // Am7
    [5, 9, 12, 16], // Fmaj7
    [7, 11, 14, 9], // G6
  ];
  const BPM = 66;
  const step8 = 60 / BPM / 2;
  const schedule = () => {
    if (!ctx) return;
    while (nextTime < ctx.currentTime + 0.4) {
      const bar = Math.floor(beat / 8) % chords.length;
      const i = beat % 8;
      const ch = chords[bar];
      const pattern = [0, 1, 2, 3, 2, 1, 3, 2];
      const note = ch[pattern[i]] + 12;
      tone(N(note), nextTime, 0.9, 0.5, "triangle", musicBus);
      if (i === 0) {
        tone(N(ch[0] - 12), nextTime, step8 * 8, 0.55, "sine", musicBus);
        tone(N(ch[2]), nextTime, step8 * 8, 0.12, "sine", musicBus);
      }
      if (i === 4 || (i === 7 && bar % 2 === 1)) tone(N(ch[(i + bar) % 4] + 24), nextTime + 0.02, 0.5, 0.18, "sine", musicBus);
      nextTime += step8;
      beat++;
    }
  };

  const at = () => ctx!.currentTime;

  return {
    resume: () => {
      const c = ensure();
      if (c && c.state === "suspended") void c.resume();
    },
    startMusic: () => {
      const c = ensure();
      if (!c || timer) return;
      if (c.state === "suspended") void c.resume();
      nextTime = c.currentTime + 0.1;
      timer = setInterval(schedule, 120);
    },
    setMuted: (m) => {
      muted = m;
      if (ctx) master.gain.setTargetAtTime(m ? 0 : 1, ctx.currentTime, 0.05);
    },
    isMuted: () => muted,
    step: () => {
      if (!ctx || muted) return;
      const t = at();
      noise(t, 0.05, 0.28, 1500 + Math.random() * 900, 1.2);
      tone(150 + Math.random() * 30, t, 0.05, 0.12, "sine", sfxBus);
    },
    door: () => {
      if (!ctx || muted) return;
      const t = at();
      tone(150, t, 0.12, 0.7, "sine", sfxBus, 90);
      tone(150, t + 0.14, 0.12, 0.7, "sine", sfxBus, 90);
      noise(t, 0.08, 0.35, 700, 2);
      noise(t + 0.14, 0.08, 0.35, 700, 2);
      [12, 16, 19, 24].forEach((s, i) => tone(N(s + 12), t + 0.3 + i * 0.07, 0.5, 0.35, "sine", sfxBus));
    },
    click: () => {
      if (!ctx || muted) return;
      const t = at();
      tone(900, t, 0.08, 0.35, "triangle", sfxBus, 1400);
    },
    close: () => {
      if (!ctx || muted) return;
      const t = at();
      tone(1100, t, 0.1, 0.3, "triangle", sfxBus, 600);
    },
    levelUp: () => {
      if (!ctx || muted) return;
      const t = at();
      [0, 4, 7, 12, 16, 19, 24].forEach((s, i) => {
        tone(N(s + 12), t + i * 0.08, 0.6, 0.35, "triangle", sfxBus);
        tone(N(s + 24), t + i * 0.08 + 0.02, 0.4, 0.12, "sine", sfxBus);
      });
    },
    badge: () => {
      if (!ctx || muted) return;
      const t = at();
      [7, 12, 16, 19].forEach((s, i) => tone(N(s + 12), t + i * 0.1, 0.7, 0.3, "sine", sfxBus));
      tone(N(31), t + 0.45, 0.9, 0.2, "triangle", sfxBus);
    },
    sparkle: () => {
      if (!ctx || muted) return;
      const t = at();
      for (let i = 0; i < 5; i++) tone(N(24 + [0, 4, 7, 9, 12][Math.floor(Math.random() * 5)]), t + i * 0.05, 0.3, 0.2, "sine", sfxBus);
    },
    warp: () => {
      if (!ctx || muted) return;
      const t = at();
      tone(300, t, 0.4, 0.3, "sine", sfxBus, 1800);
      for (let i = 0; i < 6; i++) tone(N(24 + i * 2), t + 0.15 + i * 0.05, 0.3, 0.18, "sine", sfxBus);
    },
    dispose: () => {
      if (timer) clearInterval(timer);
      timer = null;
      if (ctx) void ctx.close();
      ctx = null;
    },
    talk: () => {
      if (!ctx || muted) return;
      const t = at();
      tone(700 + Math.random() * 500, t, 0.07, 0.25, "square", sfxBus);
    },
  };
}
