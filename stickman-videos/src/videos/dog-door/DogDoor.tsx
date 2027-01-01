// DogDoor — V35 "5 Truths About Dogs Who Always Wait by the Door" (painted-still format) + its 4 Shorts.
// Pod's painted images (public/videos/dog-door/shots/) are loaded one shot at a time (221 full-HD stills would not fit
// in memory at once), drawn with a gentle Ken Burns move and graded on a canvas, with the stickers, title cards,
// rain and end card on top (paint.js). Timing comes from the real VO via Whisper (projects/dog-door/build_timeline.py).
// The voiceover (Sollo, Bill, 1.25x) is used untouched; Shorts use verbatim cuts of it (build_shorts.py).
import React, { useLayoutEffect, useRef, useState } from "react";
import { AbsoluteFill, Audio, cancelRender, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/OpenSans";
import { Cue, SfxTrack, Soundtrack } from "../../kit/sound";
// @ts-expect-error plain JS module
import { SHOTS, SECONDS as SEC, CUES as TL_CUES, WORDS, END_AT } from "./timeline.js";
// @ts-expect-error plain JS module
import { SHORTS35 } from "./shorts35.js";
// @ts-expect-error plain JS module
import { paintShot, shotAt, viewOf, drawView, sticker, endCard } from "./paint.js";

loadFont("normal", { weights: ["700", "800"], subsets: ["latin"] });
loadFont("italic", { weights: ["800"], subsets: ["latin"] });
const FONTS = ['800 20px "Open Sans"', 'italic 800 20px "Open Sans"'];

export const FPS = 24;
export const SECONDS: number = SEC;
export const FRAMES = Math.round(SECONDS * FPS);
export const WIDTH = 1920;
export const HEIGHT = 1080;
const VO_END = 740.75;

type Img = HTMLImageElement;
const CACHE: Record<string, Img> = {};
const ORDER: string[] = [];
const keep = (f: string, img: Img) => {
  CACHE[f] = img;
  ORDER.push(f);
  while (ORDER.length > 5) delete CACHE[ORDER.shift() as string];
};
const src = (f: string) => staticFile(`videos/dog-door/shots/${f}`);

// a canvas stage that makes sure the current shot's image (and the fonts) are decoded before it draws
const PaintStage: React.FC<{ w: number; h: number; t: number; need: string[]; draw: (x: CanvasRenderingContext2D, imgs: Record<string, Img>) => void }> = ({ w, h, t, need, draw }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const [fontsReady, setFontsReady] = useState(false);
  const [fh] = useState(() => delayRender("fonts"));
  const [, bump] = useState(0);
  useLayoutEffect(() => {
    Promise.all(FONTS.map((f) => document.fonts.load(f))).then(() => {
      setFontsReady(true);
      continueRender(fh);
    });
  }, [fh]);
  const missing = need.filter((f) => !CACHE[f]);
  useLayoutEffect(() => {
    if (!missing.length) return;
    const hs = delayRender(`images ${missing.join(",")}`, { timeoutInMilliseconds: 60000 });
    Promise.all(
      missing.map(
        (f) =>
          new Promise<void>((ok, fail) => {
            const im = new Image();
            im.onload = () => im.decode().then(() => { keep(f, im); ok(); }, () => { keep(f, im); ok(); });
            im.onerror = () => fail(new Error(`could not load ${f}`));
            im.src = src(f);
          }),
      ),
    )
      .then(() => {
        if (ref.current && fontsReady) draw(ref.current.getContext("2d")!, CACHE);
        bump((v) => v + 1);
        continueRender(hs);
      })
      .catch((e) => cancelRender(e));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [missing.join(",")]);
  useLayoutEffect(() => {
    if (fontsReady && ref.current && need.every((f) => CACHE[f])) draw(ref.current.getContext("2d")!, CACHE);
  });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <canvas ref={ref} width={w} height={h} style={{ width: w, height: h }} />
    </AbsoluteFill>
  );
};

// ── the long video ─────────────────────────────────────────────────────────────────────────────────────────────
// END_AT (timeline.js): the end card (LIKE / SUBSCRIBE / WATCH NEXT) from the comment question on; right third clear
export const SOUND: Soundtrack = { voice: "videos/dog-door/voice.wav", master: true, seconds: SECONDS, cues: TL_CUES as Cue<string>[], sfxDir: "sfx/stickman" };

export const DogDoor: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const s = SHOTS[shotAt(t)];
  return (
    <>
      <PaintStage
        w={WIDTH}
        h={HEIGHT}
        t={t}
        need={s.fb ? [s.f, s.fb] : [s.f]}
        draw={(x, imgs) => {
          paintShot(x, imgs, t, 0, 0, WIDTH, HEIGHT);
          if (t > END_AT) endCard(x, t - END_AT);
          const fade = Math.max(0, Math.min(1, (t - (SECONDS - 0.8)) / 0.8));
          if (fade > 0) { x.fillStyle = `rgba(0,0,0,${fade})`; x.fillRect(0, 0, WIDTH, HEIGHT); }
        }}
      />
      <Audio src={staticFile(SOUND.voice as string)} />
      <SfxTrack cues={SOUND.cues} dir="sfx/stickman" />
    </>
  );
};

// ── the Shorts (1080×1920): hook card (big for the first 2 s, then a pill), the picture window, word captions ─────
type ShortSpec = { id: string; hook: string; segs: [number, number][]; voice: number; wEnd: number; seconds: number };
const SPECS: ShortSpec[] = SHORTS35;
export const SHORT_FPS = 24;
const toSrc = (sp: ShortSpec, tau: number) => {
  let acc = 0;
  for (const [a, b] of sp.segs) {
    if (tau < acc + (b - a)) return a + (tau - acc);
    acc += b - a;
  }
  const [, lb] = sp.segs[sp.segs.length - 1];
  return lb - 0.001;
};
// caption words in short time
const capWords = (sp: ShortSpec) => {
  const out: { w: string; t: number }[] = [];
  let acc = 0;
  for (const [a, b] of sp.segs) {
    for (const [w, wt] of WORDS as [string, number, number][]) if (wt >= a && wt < b - 0.05) out.push({ w, t: acc + (wt - a) });
    acc += b - a;
  }
  // join Whisper's split numbers ("6", ".40" / "13", ",000") and spell Jaytee
  const j: { w: string; t: number }[] = [];
  for (const o of out) {
    if (/^[.,%]/.test(o.w) && j.length) j[j.length - 1].w += o.w;
    else j.push({ ...o, w: o.w.replace(/^JT/i, "Jaytee") });
  }
  return j;
};

const wrap = (x: CanvasRenderingContext2D, txt: string, maxW: number) => {
  const words = txt.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const tryL = cur ? cur + " " + w : w;
    if (x.measureText(tryL).width > maxW && cur) { lines.push(cur); cur = w; } else cur = tryL;
  }
  if (cur) lines.push(cur);
  return lines;
};

const drawShort = (x: CanvasRenderingContext2D, imgs: Record<string, Img>, sp: ShortSpec, tau: number, caps: { w: string; t: number }[]) => {
  const W = 1080, H = 1920;
  const ts = toSrc(sp, tau);
  const s = SHOTS[shotAt(ts)];
  const img = imgs[s.f];
  const v = viewOf(s, ts - s.t0);
  // blurred, darkened background from the same painting
  x.fillStyle = "#0d1119";
  x.fillRect(0, 0, W, H);
  if (img) {
    x.save();
    x.filter = "blur(28px) brightness(0.45)";
    drawView(x, img, { c: v.c, z: v.z * 1.0 }, -60, -60, W + 120, H + 120);
    x.restore();
  }
  // the picture window (4:3 crop of the shot's view, so the subject stays big on a phone)
  const bx = 0, by = 520, bw = 1080, bh = 810;
  paintShot(x, imgs, ts, bx, by, bw, bh, { noSticker: true, noTitle: true });
  x.strokeStyle = "rgba(255,255,255,0.12)";
  x.lineWidth = 2;
  x.strokeRect(bx, by, bw, bh);
  // the shot's sticker, centred on the window's top edge
  if (s.st) sticker(x, s.st.txt, s.st.col, W / 2, by + 10, s.st.rot, ts - s.t0 - s.st.at, 0.95);
  // hook: big for the first 2 s (standalone), then a compact pill at the top
  const k = Math.min(1, Math.max(0, (tau - 1.9) / 0.35));
  const big = 74 - 30 * k;
  x.save();
  x.font = `italic 800 ${big}px "Open Sans"`;
  const lines = wrap(x, sp.hook, k > 0.5 ? 1010 : 940);
  const lh = big * 1.22;
  const y0 = 250 - k * 90 - ((lines.length - 1) * lh) / 2;
  const mw = Math.max(...lines.map((l) => x.measureText(l).width));
  const pw = mw + 70, ph = lines.length * lh + 44;
  x.translate(W / 2, y0 + ((lines.length - 1) * lh) / 2);
  x.rotate(-0.025 * (1 - k));
  x.fillStyle = "rgba(0,0,0,0.55)";
  x.fillRect(-pw / 2 + 10, -ph / 2 + 12, pw, ph);
  x.fillStyle = "#E63946";
  x.strokeStyle = "#151515";
  x.lineWidth = 8;
  x.beginPath();
  x.roundRect(-pw / 2, -ph / 2, pw, ph, 20);
  x.fill();
  x.stroke();
  x.fillStyle = "#fff";
  x.textAlign = "center";
  x.textBaseline = "middle";
  lines.forEach((l, i) => x.fillText(l, 0, (i - (lines.length - 1) / 2) * lh + 3));
  x.restore();
  // captions: 3-word groups, current word in yellow
  const gi = (() => { let g = -1; caps.forEach((c, i) => { if (c.t <= tau + 0.02) g = i; }); return g; })();
  if (gi >= 0 && tau < sp.wEnd + 0.05) {
    const g0 = gi - (gi % 3);
    const grp = caps.slice(g0, g0 + 3);
    x.save();
    x.font = `800 76px "Open Sans"`;
    x.textBaseline = "middle";
    const txts = grp.map((c) => c.w.toUpperCase());
    const total = txts.reduce((a, s2) => a + x.measureText(s2).width, 0) + 24 * (txts.length - 1);
    const sc = Math.min(1, 1000 / total);
    x.translate(W / 2, 1520);
    x.scale(sc, sc);
    let cx = -total / 2;
    txts.forEach((s2, i) => {
      const wdt = x.measureText(s2).width;
      x.lineJoin = "round";
      x.strokeStyle = "#111";
      x.lineWidth = 14;
      x.strokeText(s2, cx, 0);
      x.fillStyle = g0 + i === gi ? "#FFD23F" : "#fff";
      x.fillText(s2, cx, 0);
      cx += wdt + 24;
    });
    x.restore();
  }
  // end card in the tail
  if (tau > sp.wEnd) {
    const a = Math.min(1, (tau - sp.wEnd) / 0.2);
    x.fillStyle = `rgba(10,14,22,${0.82 * a})`;
    x.fillRect(0, 0, W, H);
    x.globalAlpha = a;
    x.fillStyle = "#fff";
    x.font = `800 84px "Open Sans"`;
    x.textAlign = "center";
    x.fillText("FULL VIDEO", W / 2, 880);
    x.fillStyle = "#FFD23F";
    x.font = `800 60px "Open Sans"`;
    x.fillText("ON THE CHANNEL", W / 2, 970);
    x.fillStyle = "#cfd6e4";
    x.font = `700 36px "Open Sans"`;
    x.fillText("5 Truths About Dogs Who Always Wait by the Door", W / 2, 1050);
    x.globalAlpha = 1;
    x.textAlign = "left";
  }
};

export const makeShort = (i: number) => {
  const sp = SPECS[i];
  const caps = capWords(sp);
  const C: React.FC = () => {
    const frame = useCurrentFrame();
    const tau = frame / SHORT_FPS;
    const s = SHOTS[shotAt(toSrc(sp, tau))];
    return (
      <>
        <PaintStage w={1080} h={1920} t={tau} need={s.fb ? [s.f, s.fb] : [s.f]} draw={(x, imgs) => drawShort(x, imgs, sp, tau, caps)} />
        <Audio src={staticFile(`shorts/${sp.id}.voice.wav`)} />
      </>
    );
  };
  return C;
};
export const SHORT_LIST = SPECS.map((sp, i) => ({ id: sp.id, frames: Math.round(sp.seconds * SHORT_FPS), C: makeShort(i) }));
export const SHORT_SOUNDS: Record<string, Soundtrack> = Object.fromEntries(
  SPECS.map((sp) => [sp.id, { voice: `shorts/${sp.id}.voice.wav`, master: true, seconds: sp.seconds, cues: [], sfxDir: "sfx/stickman" } as Soundtrack]),
);

// ── thumbnail (1920×1080 still): the painted dusk hallway, the dog at the open door, big words left ─────────────
export const ThumbDoor: React.FC = () => (
  <PaintStage
    w={1920}
    h={1080}
    t={0}
    need={["shot_004.jpg"]}
    draw={(x, imgs) => {
      const img = imgs["shot_004.jpg"];
      drawView(x, img, { c: [0.5, 0.6], z: 1.42 }, 0, 0, 1920, 1080);
      const g = x.createLinearGradient(0, 0, 1150, 0);
      g.addColorStop(0, "rgba(8,10,20,0.78)");
      g.addColorStop(0.75, "rgba(8,10,20,0.35)");
      g.addColorStop(1, "rgba(8,10,20,0)");
      x.fillStyle = g;
      x.fillRect(0, 0, 1920, 1080);
      const word = (txt: string, px: number, y: number, fill: string) => {
        x.save();
        x.font = `italic 800 ${px}px "Open Sans"`;
        x.textBaseline = "alphabetic";
        x.lineJoin = "round";
        x.fillStyle = "rgba(0,0,0,0.55)";
        x.fillText(txt, 92 + 12, y + 14);
        x.strokeStyle = "#111";
        x.lineWidth = px * 0.14;
        x.strokeText(txt, 92, y);
        x.fillStyle = fill;
        x.fillText(txt, 92, y);
        x.restore();
      };
      word("DOGS WHO", 196, 360, "#FFFFFF");
      word("WAIT...", 250, 610, "#FFD23F");
      sticker(x, "NOT BORED", "red", 470, 800, -5, 5, 2.0);
    }}
  />
);
