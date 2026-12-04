// dog-five-things.js — the shots of "5 Things Dogs Love That Owners Rarely Do" (Stickman Explainer). Scaffolded by tools/new-video.mjs: a hero shot, a photo
// shot and the optional gold title card to build from. Each shot is a function (x, t) drawn with src/stickman/kit.js
// and broll.js; draw() picks the shot from the shot table S. Replace S with the beat sheet from projects/dog-five-things/PLAN.md:
// each shot starts on (the frame before) the first word of its line (projects/dog-five-things/words.json).
// Worked examples: src/examples/antarctica.js (B-roll over a voiceover, with real photos) · src/examples/fly.js.
import { E, W, H, alpha, at, circle, figure, finish, glow, layer, linGrad, ramp, rect, rnd, text, voidBg, wob } from "../../stickman/kit.js";
import { GOLD, TEAL, credit, drawPhoto, fullBleed, lampSweep, pill } from "../../stickman/broll.js";

export const FPS = 24;
export const SECONDS = 228.5;
const f = (n) => n / FPS;
// the shot table (seconds): one spoken line = one shot
export const S = { open: 0, photo: +Math.min(3.0, SECONDS * 0.33).toFixed(2), title: +Math.min(6.0, SECONDS * 0.66).toFixed(2) };

// real photos (public/videos/dog-five-things/photos/), decoded by DogFiveThings.tsx into IMG before the first frame.
// Only after the user said yes to each download; credits in PLAN.md and in the letterbox bar (credit()).
export const PHOTOS = {
  // portrait: "videos/dog-five-things/photos/portrait.jpg",
};
export const IMG = {};

// the hero ("you"): give each video its own look (outfit colours, build: "muscular", hair: "quiff" | "bun", shoes)
const OUTFIT = { hoodie: "#2f6fe0", dark: "#2459bd", shade: "#1f4ea6", strings: "#e8eef8" };
const hero = (x, o) => figure(x, { tone: "hero", hair: "quiff", outfit: OUTFIT, ...o, face: { brows: true, ...(o.face || {}) } });
const WARM = { color: "#ffd9a6", width: 3.5, dx: 4, dy: -4 };

// ── S1 · the hero (replace with the first line's picture) ───────────────────────────────────────────────────────
const openShot = (x, t) => {
  const u = t - S.open;
  layer(x, { cam: { cx: 960, cy: 540, s: 1 + 0.02 * ramp(u, 0, 3, E.linear) } }, (x) => {
    voidBg(x, "#26324f", 960, 640);
    glow(x, 960, 820, 560, "#ffd9a6", 0.16);
    hero(x, { x: 960, y: 900, s: 0.9, rim: WARM, face: { eyes: "smug", mouth: "smirk", look: 0.2 * wob(t, 1) } });
  });
  layer(x, {}, (x) => pill(x, "A LABEL", 1320, 420, ramp(u, 0.6, 0.9), { accent: TEAL }));
};

// ── S2 · a real photo, full bleed: a slow drift of a 2:1 window + a moving lamp (replace the key and window) ─────
const photoShot = (x, t) => {
  const u = t - S.photo;
  const k = ramp(u, 0, S.title - S.photo, E.linear);
  layer(x, {}, (x) => fullBleed(x, IMG.portrait, 0 + 40 * k, 0 + 20 * k, 1600 - 80 * k));
  layer(x, {}, (x) => lampSweep(x, ramp(u, 0, 2, E.inOut)));
};

// ── the optional gold title card (a "what if" script; a voiceover usually has no silent gap for it) ─────────────
const LINE1 = "5 THINGS DOGS LOVE THAT OWNERS RARELY";
const PAYOFF = "DO?";
const titleShot = (x, t) => {
  const u = t - S.title;
  const hit = S.title + 0.45;
  const l1 = ramp(u, 0.05, 0.32, E.out);
  const l2 = ramp(t, hit, hit + 0.28, E.inOut);
  const flash = t < hit ? 0 : Math.exp(-(t - hit) / 0.22);
  const push = 1 + 0.06 * ramp(u, 0, 8, E.linear); // a slow push for the whole card: a held shot never freezes
  layer(x, {}, (x) => {
    voidBg(x, "#22304d", 960, 560);
    glow(x, 960, 500, 560, "#e8a868", 0.12);
    glow(x, 960, 480, 900, "#fff1d6", 0.55 * flash);
    if (t > hit)
      for (let i = 0; i < 18; i++) {
        const a = rnd(i, 2) * Math.PI * 2;
        const d = (t - hit) * (120 + rnd(i, 3) * 420);
        alpha(x, 0.8 * Math.exp(-(t - hit) / 0.7), () => circle(x, 960 + Math.cos(a) * (240 + d), 480 + Math.sin(a) * (140 + d * 0.6), 1.6 + rnd(i, 4) * 1.8, "#ffe7b8"));
      }
  });
  layer(x, {}, (x) =>
    at(x, 960, 500, 0, push, push, () => {
      x.translate(-960, -500);
      alpha(x, l1, () => text(x, LINE1, 960, 420, { size: 84, track: 0.085, fill: "#fdf2e3", align: "center", glow: ["#ff9a3c", 3, 12, 0.85] }));
      if (t >= hit) {
        const size = Math.min(230, 1500 / Math.max(1, PAYOFF.length * 0.62));
        const lift = (1 - E.out(ramp(t, hit, hit + 0.3))) * 60;
        const hover = Math.sin(t * 2.4) * 8 * ramp(t, hit + 0.3, hit + 0.8);
        alpha(x, 0.4 + 0.6 * l2, () => {
          const g = linGrad(x, 0, 640 - size * 0.76, 0, 650, [[0, "#ffe3a1"], [1, "#f3b552"]]);
          text(x, PAYOFF, 960, 640 + lift + hover, { size, fill: g, align: "center", stroke: "#3e2410", strokeWidth: 8, glow: ["#ff8a24", 6, 22, 0.95], track: 0.02 });
        });
      }
    }),
  );
};

// ── the edit ────────────────────────────────────────────────────────────────────────────────────────────────────
export const draw = (x, t, frame) => {
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.fillStyle = "#000";
  x.fillRect(0, 0, W, H);
  if (t < S.photo) openShot(x, t);
  else if (t < S.title) photoShot(x, t);
  else titleShot(x, t);
  finish(x, frame, 0.55, 0.035);
  // photo credits, small, in the letterbox bar (after finish)
  if (t >= S.photo && t < S.title) credit(x, "Photo: <author> · <source> (<licence>)");
  const out = ramp(t, SECONDS - 0.5, SECONDS);
  if (out > 0) alpha(x, out, () => rect(x, 0, 0, W, H, "#000"));
};
