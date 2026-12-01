// dog-bed.js — "If Your Dog Sleeps in Your Bed, This Is What It Actually Does to Their Brain" (Stickman Explainer,
// B-roll over the Sollo voiceover, 4:03.6). 73 shots (projects/dog-bed/PLAN.md). Same dog and owner as videos 1–3.
// One "you" in the bed, no partner. Numbers on screen only: 1998 · 2025 · NINE · FIVE · 40 · 2026.
// CTAs: early (shot 8) and the end card (73). From shot 71 to the end the right third (x > 1280) stays plain.
import { C, E, W, H, STAND, alpha, at, circle, clamp, ellipse, figure, finish, glow, layer, lerp, line, linGrad, path, ramp, rect, rgba, rnd, text, voidBg, walk, wob } from "../../stickman/kit.js";
import { GOLD, TEAL, RED, ICE, pill, scholar, bubble, flatMap, flat } from "../../stickman/broll.js";
import { dog, hallway, livingRoom, brainHead, scent, crossOut, heart, testRoom, bedroom, sleeper, OUTFIT, WARM, FLOOR } from "../dog-leave-house/dog.js";
import { T } from "./times.js";
import { WORDS } from "./words.js";

export const FPS = 24;
export const SECONDS = 244.1;
export const PHOTOS = {};
export const IMG = {};

// ── building blocks ─────────────────────────────────────────────────────────────────────────────────────────────
const push = (u, d, s0 = 1, s1 = null) => lerp(s0, s1 ?? s0 * 1.03, ramp(u, 0, d, E.linear));
const wag = (t, k = 1) => 30 + 28 * k * Math.sin(t * 13);
const pose = (o = {}) => ({ ...STAND, ...o });
const owner = (x, o = {}) => figure(x, { tone: "hero", hair: "quiff", outfit: OUTFIT, rim: WARM, y: FLOOR, s: 0.92, ...o, face: { brows: true, eyes: "dot", mouth: "smile", ...(o.face || {}) } });
const walker = (x, t, o = {}) => owner(x, { ...o, pose: pose(walk(t * 7.5)) });
const stranger = (x, o = {}) => owner(x, { rim: null, outfit: { hoodie: "#8b9096", dark: "#6e7276", shade: "#5a5e62", strings: "#e8eef8" }, hair: "bun", ...o, face: { mouth: "smile", ...(o.face || {}) } });
const pup = (x, t, o = {}) => dog(x, { x: 600, y: FLOOR, s: 1, rim: WARM, tail: wag(t, o.happy ? 1 : 0.25), head: 2 * wob(t, 3), ...o });
const vd = (x, t, u, d, fn, tint = "#26324f") => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1, 1.02) } }, (x) => { voidBg(x, tint, 960, 520); fn(x); });
/** the bedroom at night. o: { bx, cam, sleeper, dog (on the bed), extra } — the dog lies on the mattress (y 655) */
const bed = (x, t, u, d, o = {}) => {
  const c = o.cam || {};
  const bx = o.bx ?? 300;
  layer(x, { cam: { cx: c.cx ?? 960, cy: c.cy ?? 540, s: push(u, d, c.s0 ?? 1, c.s1) } }, (x) => {
    bedroom(x, t, { bx });
    if (o.sleeper !== false) sleeper(x, t, { bx, ...(o.sleepO || {}) });
    if (o.under) o.under(x);
    if (o.dog) dog(x, { x: bx + 820, y: 655, s: 0.62, lie: 1, chin: 1, eyes: "closed", ear: 0.2, tail: 10, flip: true, rim: WARM, ...o.dog });
    if (o.extra) o.extra(x);
  });
};
const living = (x, t, u, d, o = {}) => {
  const c = o.cam || {};
  layer(x, { cam: { cx: c.cx ?? 960, cy: c.cy ?? 540, s: push(u, d, c.s0 ?? 1, c.s1) } }, (x) => {
    livingRoom(x, t, o.set || {});
    if (o.dog !== null) pup(x, t, o.dog || {});
    if (o.extra) o.extra(x);
  });
};
/** the plain test room (Strange Situation, puzzle, nap lab) */
const room = (x, t, u, d, fn, o = {}) => layer(x, { cam: { cx: 960, cy: 560, s: push(u, d, o.s0 ?? 1.05) } }, (x) => { testRoom(x); if (o.door !== false) { rect(x, 1500, 420, 220, 440, "#cfd4dc"); rect(x, 1510, 430, 200, 430, o.doorOpen ? "#f4efe2" : "#9aa3b0"); } fn(x); });
/** soft wavy sleep lines (no axes): amp, speed */
const sleepWaves = (x, t, cx, cy, w, amp, freq, color = "#9fb8e8", n = 3) => {
  x.save();
  x.lineCap = "round";
  for (let k = 0; k < n; k++) {
    x.strokeStyle = rgba(color, 0.85 - k * 0.2);
    x.lineWidth = 7;
    x.beginPath();
    for (let i = 0; i <= 60; i++) {
      const px = cx - w / 2 + (i / 60) * w;
      x.lineTo(px, cy + k * 34 + Math.sin(i * freq + t * 2 + k) * amp);
    }
    x.stroke();
  }
  x.restore();
};
const labMat = (x, t, o = {}) => {
  ellipse(x, 900, 860, 300, 40, "#7a8aa8");
  const dg = { x: 900, y: 860, s: 0.85, lie: 1, chin: o.chin ?? 1, eyes: o.eyes ?? "closed", ear: 0.3, tail: 10, rim: WARM };
  dog(x, dg);
  if (o.cap !== false) for (let i = 0; i < 6; i++) { const a = Math.PI * (1.1 + i * 0.16); circle(x, 900 + 165 * 0.85 + Math.cos(a) * 52, 860 - 72 * 0.85 + Math.sin(a) * 52, 7, i % 2 ? ICE : TEAL); }
};
const icons = (x, n, cx, cy, kind, k = 1, perRow = 10) => {
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / perRow), c = i % perRow;
    const gap = kind === "dog" ? 170 : 64; const px = cx - ((Math.min(n, perRow) - 1) * gap) / 2 + c * gap, py = cy + r * 110;
    const kk = ramp(k, i / n * 0.6, i / n * 0.6 + 0.4);
    if (kk <= 0) continue;
    if (kind === "dog") dog(x, { x: px, y: py, s: 0.36 * kk, rim: WARM, tail: 30 });
    else { circle(x, px, py - 70 * kk, 16 * kk, C.ink); rect(x, px - 14 * kk, py - 54 * kk, 28 * kk, 54 * kk, "#4a6fb0", 10 * kk); }
  }
};
/** a crossed-out BOSS? sign (the one dominance visual) */
const boss = (x, cx, cy, k) => { pill(x, "BOSS?", cx, cy, 1, { accent: RED, size: 56 }); crossOut(x, cx, cy, 120, k); };
/** end-screen-safe stage: plain background, nothing right of x = 1240 */
const safeStage = (x, fn) =>
  layer(x, {}, (x) => {
    x.fillStyle = linGrad(x, 0, 0, 0, H, [[0, "#232d47"], [1, "#171e30"]]);
    x.fillRect(0, 0, W, H);
    glow(x, 620, 640, 640, "#ffd9a6", 0.1);
    fn(x);
  });
/** the end-screen-safe bedroom: a plain wall, the bed on the left (x 80–980) */
const safeBed = (x, t, fn) =>
  safeStage(x, (x) => {
    rect(x, 0, FLOOR, 1240, 12, rgba("#f6efe2", 0.2), 6);
    rect(x, 40, 420, 60, 460, "#5a3f2c", 12);
    rect(x, 80, 640, 900, 150, "#e9e4da", 16);
    rect(x, 80, 780, 900, 30, "#5a3f2c", 8);
    rect(x, 80, 810, 30, 70, "#4a3324");
    rect(x, 950, 810, 30, 70, "#4a3324");
    ellipse(x, 190, 625, 110, 40, "#f6f2ea");
    fn(x);
  });

// ── the shots ───────────────────────────────────────────────────────────────────────────────────────────────────
const SH = [
  /* 1 */ { f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1, 1.04) } }, (x) => { voidBg(x, "#1d2538", 960, 540); [[280, 200, "#3a4766"], [960, 200, "#34405e"], [280, 600, "#2e3a57"], [960, 600, "#3a4766"]].forEach(([rx, ry, cl]) => rect(x, rx, ry, 660, 380, cl, 8)); dog(x, { x: lerp(300, 1500, ramp(u, 0, d, E.linear)), y: 970, s: 0.55, walk: t * 8, rim: WARM, tail: 20 }); }) },
  /* 2 */ { f: (x, t, u, d) => { const k = u < d / 2; if (k) living(x, t, u, d, { cam: { cx: 500, cy: 680, s0: 1.5 }, dog: null }); else layer(x, { cam: { cx: 960, cy: 600, s: push(u, d, 1.6) } }, (x) => { livingRoom(x, t, {}); ellipse(x, 960, 860, 240, 60, "#8a6a8a"); ellipse(x, 960, 840, 190, 40, "#a487a4"); at(x, 1200, 760, 12, 1, 1, () => { rect(x, -50, -30, 100, 60, "#f6efe2", 8); text(x, "$", 0, 18, { size: 44, weight: 800, fill: "#2b2f3a", align: "center" }); }); }); } },
  /* 3 */ { f: (x, t, u, d) => bed(x, t, u, d, { cam: { cx: 900, cy: 600, s0: 1.25 }, dog: { lie: 1, eyes: "closed" } }), s: [["breath", 0.6, -18]] },
  /* 4 */ { f: (x, t, u, d) => bed(x, t, u, d, { sleeper: false, dog: { x: 760, lie: 1, chin: 0, eyes: "dot", ear: 0.7, flip: false } }), p: [["POWER MOVE?", 1150, 260, "power", RED]] },
  /* 5 */ { f: (x, t, u, d) => bed(x, t, u, d, { sleeper: false, dog: { x: 760, lie: 1, chin: 1, eyes: "closed", ear: 0.3, flip: false } }), p: [["IT ISN'T", 1150, 260, "isn", TEAL]] },
  /* 6 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { brainHead(x, 900, 520, 1.0, 0.5, "#9fb8e8"); sleepWaves(x, t, 960, 860, 700, 18, 0.35); }) },
  /* 7 */ { f: (x, t, u, d) => bed(x, t, u, d, { cam: { cx: 500, cy: 560, s0: 1.8 }, sleepO: {}, dog: { lie: 1 }, extra: (x) => { rect(x, 400, 520, 80, 30, "#0f1a33"); circle(x, 420, 580, 8, "#f4ecd8"); circle(x, 446, 580, 8, "#f4ecd8"); } }), p: [["THE CATCH", 1250, 300, "catch", RED]] },
  /* 8 */ { f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1.0, 1.06) } }, (x) => { voidBg(x, "#2f3c5e", 960, 600); pup(x, t, { x: 880, y: 960, s: 1.5, sit: 1, look: 1, ear: 1, eyes: "happy", mouth: "smile", tail: wag(t), happy: true }); }), p: [["LIKE", 1380, 360, "like", TEAL], ["SUBSCRIBE", 1380, 470, "subscribe", RED]], s: [["signal", 2.6, -18]] },
  /* 9 */ { f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["THE OLD IDEA", 960, 520, "old", TEAL]] },
  /* 10 */ { f: (x, t, u, d) => bed(x, t, u, d, { sleeper: false, dog: { x: lerp(400, 760, ramp(u, 0, 1.2)), lie: ramp(u, 1.0, 1.6), chin: 0, eyes: "happy", ear: 0.8, flip: false, tail: wag(t) } }) },
  /* 11 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => boss(x, 960, 500, ramp(u, 0.8, 1.6))) },
  /* 12 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { scholar(x, { x: 700, y: 900, s: 0.75, hat: false, look: 0.6 }); for (let i = 0; i < 4; i++) rect(x, 1000 + i * 30, 420 - i * 20, 260, 320, "#f6efe2", 8); }), p: [["DOMINANCE?", 1150, 260, "dominance", RED]] },
  /* 13 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { scholar(x, { x: 700, y: 900, s: 0.75, hat: false, look: 0.6 }); for (let i = 0; i < 4; i++) { const k = ramp(u, 0.2 + i * 0.15, 0.9 + i * 0.15, E.in); at(x, 1130 + i * 30, 580 - i * 20 + k * 500, k * 40, 1, 1, () => rect(x, -130, -160, 260, 320, "#f6efe2", 8)); } }), p: [["DIDN'T HOLD UP", 1150, 260, "hold", TEAL]] },
  /* 14 */ { f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 760, sit: 1, eyes: "happy", tail: wag(t) }, extra: (x) => owner(x, { x: 1060, flip: true }) }) },
  /* 15 */ { f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 760, sit: 1, eyes: "happy", tail: wag(t) }, extra: (x) => { owner(x, { x: 1060, flip: true }); x.save(); x.strokeStyle = rgba("#ffd9a6", 0.9 * ramp(u, 0.3, 1)); x.lineWidth = 10; x.lineCap = "round"; x.beginPath(); x.moveTo(880, 600); x.quadraticCurveTo(960, 520 + Math.sin(u * 3) * 10, 1030, 400); x.stroke(); x.restore(); } }), p: [["ATTACHMENT", 1450, 260, "attachment", GOLD]] },
  /* 16 */ { f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1, 1.05) } }, (x) => { const v = { lon: 19, lat: 47.3, k: 22 }; flatMap(x, v); const [px, py] = flat(19.0, 47.3, v); circle(x, px, py, 16 * ramp(u, 0.3, 0.7, E.out), GOLD); }), p: [["1998", 760, 300, "1998", GOLD], ["HUNGARY", 1180, 360, "hungary", GOLD]] },
  /* 17 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { [["A", "#e34a4a"], ["B", "#3a7bd5"], ["C", "#3aa35a"]].forEach(([l, cl], i) => { rect(x, 640 + i * 150, 520 - (i === 1 ? 140 : 0), 130, 130, cl, 12); text(x, l, 705 + i * 150, 610 - (i === 1 ? 140 : 0), { size: 80, weight: 800, fill: "#ffffff", align: "center" }); }); }), p: [["A TEST FOR BABIES", 960, 860, "babies", TEAL]] },
  /* 18 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { pup(x, t, { x: 700, y: 860, s: 0.85, sit: 1, ear: 0.6 }); owner(x, { x: 1000, y: 860, s: 0.8, flip: true }); }), p: [["AN UNFAMILIAR ROOM", 960, 220, "unfamiliar", TEAL]] },
  /* 19 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { pup(x, t, { x: 700, y: 860, s: 0.85, sit: 1, ear: 0.9, eyes: "wide" }); owner(x, { x: 1000, y: 860, s: 0.8, flip: true }); stranger(x, { x: lerp(1620, 1300, ramp(u, 0, 1.2)), y: 860, s: 0.8, flip: true }); }, { doorOpen: true }), p: [["A STRANGER", 960, 220, "stranger", RED]] },
  /* 20 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { const k = ramp(u, 0.2, 1.4), back = ramp(u, 2.0, 3.0); pup(x, t, { x: 700, y: 860, s: 0.85, sit: 1, ear: back > 0.5 ? 1 : 0.3, eyes: back > 0.5 ? "happy" : "sad", tail: back > 0.5 ? wag(t) : 0 }); stranger(x, { x: 1300, y: 860, s: 0.8, flip: true }); owner(x, { x: lerp(lerp(1000, 1620, k), 1000, back), y: 860, s: 0.8, flip: back > 0.3, opacity: 1 - (k > 0.95 && back < 0.05 ? 1 : 0) }); }, { doorOpen: true }) },
  /* 21 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { pup(x, t, { x: lerp(500, 820, ramp(u, 0.2, 1.4)), y: 860, s: 0.85, walk: u < 1.4 ? t * 12 : null, ear: 1, eyes: "happy", tail: wag(t) }); owner(x, { x: 1060, y: 860, s: 0.8, flip: true, pose: pose({ armR: [50, 20], armL: [40, 20] }) }); }) },
  /* 22 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { pup(x, t, { x: 500 + 80 * Math.sin(u * 3), y: 860, s: 0.85, walk: t * 9, flip: Math.cos(u * 3) < 0, ear: 1, eyes: "happy", tail: wag(t) }); circle(x, 720 + 40 * Math.sin(u * 3), 840, 26, "#e34a4a"); owner(x, { x: 1060, y: 860, s: 0.8, flip: true }); }), p: [["EXPLORED · PLAYED", 960, 220, "explored", GOLD]] },
  /* 23 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { const back = ramp(u, 2.6, 3.4); pup(x, t, { x: lerp(1300, 1260, back), y: 860, s: 0.85, sit: back < 0.5 ? 1 : 0, jump: back > 0.5 ? 0.7 + 0.2 * Math.sin(u * 10) : 0, ear: back > 0.5 ? 1 : 0.3, eyes: back > 0.5 ? "happy" : "sad", tail: back > 0.5 ? wag(t) : 0 }); if (back > 0) owner(x, { x: 1560, y: 860, s: 0.8, flip: true, opacity: back }); }, { doorOpen: true }), p: [["LOOKING · GREETING", 960, 220, "looking", GOLD]] },
  /* 24 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { glow(x, 960, 720, 420, "#ffd9a6", 0.45); pup(x, t, { x: 820, y: 860, s: 0.85, sit: 1, eyes: "happy", tail: wag(t) }); owner(x, { x: 1060, y: 860, s: 0.8, flip: true }); }), p: [["SECURE BASE", 960, 220, "secure", GOLD]] },
  /* 25 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 700, 380, "#ffd9a6", 0.6); pup(x, t, { x: 820, y: 860, s: 0.85, sit: 1, eyes: "happy", tail: wag(t) }); owner(x, { x: 1060, y: 860, s: 0.8, flip: true }); }, "#121a2b"), p: [["FEELS SAFE", 960, 220, "safe", GOLD]] },
  /* 26 */ { f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["A LATER STUDY", 960, 520, "later", TEAL]] },
  /* 27 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { rect(x, 760, 780, 200, 80, "#b98a55", 10); pup(x, t, { x: 620, y: 860, s: 0.8, look: -0.6, head: 14 + 4 * Math.sin(u * 8), ear: 0.6, tail: wag(t, 0.5) }); owner(x, { x: 1200, y: 860, s: 0.8, flip: true, face: { mouth: "flat" } }); }), p: [["A TRICKY PUZZLE", 960, 220, "puzzle", GOLD]] },
  /* 28 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { rect(x, 760, 780, 200, 80, "#b98a55", 10); pup(x, t, { x: 620, y: 860, s: 0.8, look: -0.6, head: 14 + 4 * Math.sin(u * 8), ear: 0.6, tail: wag(t, 0.5) }); owner(x, { x: 1200, y: 860, s: 0.8, flip: true, face: { mouth: "flat" } }); }), p: [["SAID NOTHING", 960, 220, "nothing", TEAL]] },
  /* 29 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { rect(x, 760, 780, 200, 80, "#b98a55", 10); pup(x, t, { x: 620, y: 860, s: 0.8, look: -0.4, ear: 0.6 }); const k = ramp(u, 0.3, 1.4); owner(x, { x: 1200, y: 860, s: 0.8, flip: true, opacity: 1 - k }); stranger(x, { x: 1200, y: 860, s: 0.8, flip: true, opacity: k }); }), p: [["A FRIENDLY STRANGER", 960, 220, "friendly", RED]] },
  /* 30 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { rect(x, 760, 780, 200, 80, "#b98a55", 10); pup(x, t, { x: 560, y: 860, s: 0.8, sit: 1, look: 0.2, ear: 0.3, eyes: "sad", tail: 0, flip: true }); stranger(x, { x: 1200, y: 860, s: 0.8, flip: true }); }), p: [["EFFORT DIDN'T COME BACK", 960, 220, "effort", TEAL]] },
  /* 31 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { stranger(x, { x: 960, y: 860, s: 0.8 }); crossOut(x, 960, 560, 200, ramp(u, 0.6, 1.4)); }), p: [["ANY PERSON?", 960, 200, "person", RED]] },
  /* 32 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 600, 360, "#ffd9a6", 0.5); owner(x, { x: 960, y: 860, s: 0.8 }); }), p: [["THEIR PERSON", 960, 200, "their", GOLD]] },
  /* 33 */ { f: (x, t, u, d) => bed(x, t, u, d, { cam: { cx: 960, cy: 560, s0: 1.1 }, dog: { lie: 1 } }), p: [["SLEEP", 1500, 230, "sleep", GOLD]] },
  /* 34 */ { f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1, 1.05) } }, (x) => { const v = { lon: 19, lat: 47.5, k: 22 }; flatMap(x, v); const [px, py] = flat(19.04, 47.5, v); circle(x, px, py, 16 * ramp(u, 0.3, 0.7, E.out), GOLD); }), p: [["BUDAPEST", 1180, 360, "budapest", GOLD]] },
  /* 35 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { labMat(x, t); owner(x, { x: 1350, y: 860, s: 0.8, flip: true }); sleepWaves(x, t, 860, 330, 520, 14, 0.4); }, { door: false }), p: [["NAPPING IN A LAB", 960, 200, "napped", TEAL]] },
  /* 36 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { [[560, 0.4], [1360, 1]].forEach(([cx, k]) => { dog(x, { x: cx - 120, y: 820, s: 0.6, sit: 1, rim: WARM, eyes: "happy" }); owner(x, { x: cx + 140, y: 820, s: 0.6, flip: true, rim: null }); x.save(); x.strokeStyle = rgba("#ffd9a6", 0.3 + 0.6 * k); x.lineWidth = 4 + 10 * k; x.lineCap = "round"; x.beginPath(); x.moveTo(cx - 40, 640); x.quadraticCurveTo(cx, 560, cx + 120, 480); x.stroke(); x.restore(); }); }), p: [["MORE STRONGLY ATTACHED", 960, 200, "strongly", GOLD]] },
  /* 37 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { const k = ramp(u, 0.2, 2.2); sleepWaves(x, t, 960, 500, 900, lerp(10, 46, k), lerp(0.9, 0.22, k)); }), p: [["DEEP SLEEP", 960, 820, "deep", GOLD], ["LESS ON GUARD", 960, 220, "guard", TEAL]] },
  /* 38 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { labMat(x, t); }, { door: false }), p: [["2025", 960, 220, "2025", GOLD]] },
  /* 39 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => icons(x, 9, 960, 600, "dog", ramp(u, 0.2, 1.4), 9)), p: [["NINE DOGS", 960, 220, "nine", GOLD]] },
  /* 40 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { [[560, 0], [1360, 1]].forEach(([cx, i]) => { rect(x, cx - 330, 300, 660, 520, "#d7dbe2", 14); ellipse(x, cx, 760, 220, 30, "#7a8aa8"); dog(x, { x: cx - 20, y: 760, s: 0.55, lie: 1, chin: 1, eyes: "closed", rim: null }); text(x, i ? "NAP 2" : "NAP 1", cx, 380, { size: 40, weight: 800, fill: "#2b2f3a", align: "center" }); }); }), p: [["TWICE", 960, 200, "twice", TEAL]] },
  /* 41 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { [[560, 0], [1360, 1]].forEach(([cx, i]) => { rect(x, cx - 330, 300, 660, 520, "#d7dbe2", 14); ellipse(x, cx - 60, 760, 200, 30, "#7a8aa8"); dog(x, { x: cx - 80, y: 760, s: 0.5, lie: 1, chin: 1, eyes: "closed", rim: null }); if (i === 0 || u < 1.2) (i ? stranger : owner)(x, { x: cx + 200, y: 790, s: 0.5, flip: true, rim: null }); else stranger(x, { x: cx + 200, y: 790, s: 0.5, flip: true }); text(x, i ? "STRANGER" : "OWNER", cx, 380, { size: 36, weight: 800, fill: i ? RED : "#2b2f3a", align: "center" }); }); if (u > 1.2) { rect(x, 1720, 420, 30, 300, "#cfd4dc"); owner(x, { x: 1820, y: 790, s: 0.5, flip: true, rim: null, opacity: 0.8 }); } }) },
  /* 42 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { labMat(x, t, { eyes: u < 0.8 ? "dot" : "closed" }); owner(x, { x: 1350, y: 860, s: 0.8, flip: true }); }, { door: false }), p: [["FELL ASLEEP FASTER", 960, 200, "faster", GOLD]] },
  /* 43 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => sleepWaves(x, t, 960, 500, 900, 44, 0.22)), p: [["SLEPT MORE EFFICIENTLY", 960, 220, "efficiently", TEAL], ["MORE DEEP SLEEP", 960, 820, "deep", GOLD]] },
  /* 44 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { [[560, 0], [1360, 1]].forEach(([cx]) => { rect(x, cx - 330, 300, 660, 520, "#d7dbe2", 14); ellipse(x, cx - 60, 760, 200, 30, "#7a8aa8"); }); }), p: [["SAME ROOM", 560, 220, "same", TEAL], ["SAME SETUP", 1360, 220, "setup", TEAL]] },
  /* 45 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 230, 300, 660, 520, "#d7dbe2", 14); rect(x, 1030, 300, 660, 520, "#d7dbe2", 14); glow(x, 560, 560, 360, "#ffd9a6", 0.6); owner(x, { x: 700, y: 790, s: 0.5, flip: true }); dog(x, { x: 480, y: 760, s: 0.5, lie: 1, chin: 1, eyes: "closed", rim: WARM }); stranger(x, { x: 1500, y: 790, s: 0.5, flip: true }); dog(x, { x: 1280, y: 760, s: 0.5, lie: 1, eyes: "dot", rim: null }); }), p: [["YOU", 560, 220, "you", GOLD]] },
  /* 46 */ { f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["THE HONEST PART", 960, 520, "honest", TEAL]] },
  /* 47 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { circle(x, 1500, 260, 60, "#ffd25a"); for (let i = 0; i < 9; i++) { ellipse(x, 380 + (i % 5) * 300, 560 + Math.floor(i / 5) * 220, 110, 18, "#7a8aa8"); dog(x, { x: 380 + (i % 5) * 300, y: 560 + Math.floor(i / 5) * 220, s: 0.3, lie: 1, chin: 1, eyes: "closed", rim: null }); } }), p: [["AFTERNOON NAPS", 960, 200, "afternoon", TEAL]] },
  /* 48 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 230, 340, 660, 440, "#d7dbe2", 14); text(x, "LAB", 560, 420, { size: 44, weight: 800, fill: "#2b2f3a", align: "center" }); rect(x, 1030, 340, 660, 440, "#26304a", 14); rect(x, 1110, 600, 500, 90, "#e9e4da", 12); text(x, "YOUR BED", 1360, 420, { size: 44, weight: 800, fill: "#f6efe2", align: "center" }); alpha(x, ramp(u, 0.4, 1), () => text(x, "?", 1360, 590, { size: 120, weight: 800, fill: "#f6efe2", align: "center" })); }) },
  /* 49 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 760, y: 820, s: 0.8, sit: 1, rim: WARM, eyes: "happy" }); owner(x, { x: 1100, y: 820, s: 0.8, flip: true, rim: null }); x.save(); x.strokeStyle = rgba("#ffd9a6", 0.9); x.lineWidth = 10; x.lineCap = "round"; x.beginPath(); x.moveTo(880, 560); x.quadraticCurveTo(960, 470, 1060, 380); x.stroke(); x.restore(); }), p: [["FITS THE RESEARCH", 960, 200, "fits", GOLD]] },
  /* 50 */ { f: (x, t, u, d) => bed(x, t, u, d, { cam: { cx: 700, cy: 560, s0: 1.5 }, dog: { lie: 1 } }), p: [["YOUR SLEEP?", 1350, 260, "sleep", GOLD]] },
  /* 51 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { for (let i = 0; i < 5; i++) { const cx = 520 + i * 220; circle(x, cx, 480, 22, C.ink); rect(x, cx - 18, 506, 36, 70, "#c76b8a", 12); dog(x, { x: cx, y: 700, s: 0.2, rim: null }); circle(x, cx + 22, 540, 6, TEAL); } }), p: [["FIVE WOMEN", 960, 220, "five", GOLD], ["ACTIVITY TRACKERS", 960, 860, "activity", TEAL]] },
  /* 52 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 560, 360, 800, 320, "#f6efe2", 12); rect(x, 560, 360, 800, 60, RED, 12); for (let i = 0; i < 7; i++) rect(x, 590 + i * 110, 450, 90, 200, ramp(u, i * 0.12, i * 0.12 + 0.1) > 0 ? "#ffe7b5" : "#e6dfd2", 8); }), p: [["ONE WEEK", 960, 820, "week", TEAL]] },
  /* 53 */ { f: (x, t, u, d) => bed(x, t, u, d, { cam: { cx: 700, cy: 560, s0: 1.4 }, dog: { lie: 1, eyes: u > 0.6 ? "dot" : "closed", x: 300 + 820 + 20 * Math.sin(u * 6) }, extra: (x) => { if (u > 1.0) { rect(x, 400, 560, 90, 40, "#0f1a33"); circle(x, 420, 580, 8, "#f4ecd8"); circle(x, 446, 580, 8, "#f4ecd8"); } } }), s: [["swish", 0.4, -16]] },
  /* 54 */ { f: (x, t, u, d) => bed(x, t, u, d, { cam: { cx: 700, cy: 560, s0: 1.3 }, dog: { lie: 1 } }), p: [["MILD", 1350, 260, "mild", TEAL], ["SLEPT WELL", 1350, 360, "slept", GOLD]] },
  /* 55 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { for (let i = 0; i < 40; i++) { const r = Math.floor(i / 10), c = i % 10, k = ramp(u, i * 0.03, i * 0.03 + 0.2); if (k <= 0) continue; const cx = 560 + c * 90, cy = 460 + r * 100; circle(x, cx, cy, 14 * k, C.ink); rect(x, cx - 12 * k, cy + 16, 24 * k, 44 * k, "#4a6fb0", 8); } }), p: [["MAYO CLINIC", 760, 220, "mayo", TEAL], ["40 ADULTS", 1180, 220, "40", GOLD]] },
  /* 56 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { [[560, 0], [1360, 1]].forEach(([cx, i]) => { rect(x, cx - 330, 300, 660, 520, "#26304a", 14); rect(x, cx - 260, 600, 520, 100, "#e9e4da", 12); path(x, `M ${cx - 180} 610 Q ${cx - 60} ${540 + (i ? 0 : Math.sin(u * 5) * 6)} ${cx + 160} 600 L ${cx + 160} 610 Z`, "#4a6fb0"); circle(x, cx - 200, 585, 30, C.ink); if (!i) dog(x, { x: cx + 120, y: 612, s: 0.32, lie: 1, chin: 1, eyes: "closed", flip: true, rim: null }); else { ellipse(x, cx + 150, 790, 90, 18, "#8a6a8a"); dog(x, { x: cx + 150, y: 790, s: 0.3, lie: 1, chin: 1, eyes: "closed", flip: true, rim: null }); } text(x, i ? "IN THE ROOM" : "ON THE BED", cx, 380, { size: 34, weight: 800, fill: "#f6efe2", align: "center" }); }); }), p: [["A LITTLE LESS EFFICIENT", 960, 900, "efficient", TEAL]] },
  /* 57 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 760, y: 820, s: 0.8, color: "#c9ced6", dark: "#5a5f68", light: "#f6f8fb", rim: WARM, tail: 60 }); dog(x, { x: 1200, y: 820, s: 0.85, color: "#b8bec8", dark: "#4a4f58", light: "#eef1f5", rim: WARM, tail: 60, flip: true }); }), p: [["2026", 760, 220, "2026", GOLD], ["HUSKIES · MALAMUTES", 1180, 220, "huskies", TEAL]] },
  /* 58 */ { f: (x, t, u, d) => bed(x, t, u, d, { cam: { cx: 900, cy: 600, s0: 1.2 }, dog: { lie: 1, color: "#c9ced6", dark: "#5a5f68", light: "#f6f8fb" }, extra: (x) => { circle(x, 540, 640, 9, TEAL); circle(x, 1105, 640, 9, TEAL); } }), p: [["NO CHANGE", 1450, 260, "didn", TEAL]] },
  /* 59 */ { f: (x, t, u, d) => bed(x, t, u, d, { cam: { cx: 700, cy: 560, s0: 1.4 }, dog: { lie: 1, color: "#c9ced6", dark: "#5a5f68", light: "#f6f8fb" }, extra: (x) => sleepWaves(x, t, 600, 380, 360, 16, 0.25, "#9fb8e8", 2) }) },
  /* 60 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { x.save(); x.lineCap = "round"; [[400, "#4a6fb0"], [560, "#c9ced6"]].forEach(([y, cl], k) => { x.strokeStyle = cl; x.lineWidth = 9; x.beginPath(); for (let i = 0; i <= 80; i++) { const px = 300 + i * 16, b = Math.abs(i - (40 + k * 4)) < 4 ? 50 : 0; x.lineTo(px, y + Math.sin(i * 0.4) * 6 - b); } x.stroke(); }); x.restore(); }), p: [["LINKED", 960, 820, "linked", TEAL]] },
  /* 61 */ { f: (x, t, u, d) => bed(x, t, u, d, { cam: { cx: 800, cy: 580, s0: 1.3 }, sleepO: { blanket: u > 0.4 && u < 1.2 ? "#5a7fc0" : "#4a6fb0" }, dog: { lie: 1, color: "#c9ced6", dark: "#5a5f68", light: "#f6f8fb", ear: u > 1.2 ? 0.7 : 0.2, eyes: u > 1.2 && u < 2 ? "dot" : "closed" }, extra: (x) => { if (u > 0.4 && u < 1.2) for (let i = 0; i < 3; i++) line(x, 560 + i * 30, 520, 580 + i * 30, 490, 5, rgba("#f6efe2", 0.6)); } }) },
  /* 62 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { at(x, 960, 560, Math.sin(u * 2) * 6, 1, 1, () => { line(x, -300, 0, 300, 0, 14, "#f6efe2"); rect(x, -360, 10, 120, 20, "#f6efe2", 6); rect(x, 240, 10, 120, 20, "#f6efe2", 6); }); line(x, 960, 560, 960, 760, 14, "#f6efe2"); }), p: [["MIXED", 960, 260, "mixed", TEAL]] },
  /* 63 */ { f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 1000, cy: 520, s0: 1.3 }, dog: { x: 640, sit: 1 }, extra: (x) => { owner(x, { x: 1080, flip: true, pose: pose({ lean: 8 }), face: { eyes: "closed", mouth: "flat" } }); text(x, "z", 1150, 260, { size: 60, weight: 800, fill: "#2b2f3a" }); } }) },
  /* 64 */ { f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 1000, cy: 520, s0: 1.3 }, dog: { x: 640, sit: 1, eyes: "happy", tail: wag(t) }, extra: (x) => owner(x, { x: 1080, flip: true, face: { eyes: "happy", mouth: "grin" } }) }) },
  /* 65 */ { f: (x, t, u, d) => bed(x, t, u, d, { cam: { cx: 900, cy: 600, s0: 1.2 }, dog: { lie: 1, eyes: "closed", mouth: "smile" } }), p: [["ENJOY IT", 1450, 260, "enjoy", GOLD]] },
  /* 66 */ { f: (x, t, u, d) => bed(x, t, u, d, { extra: (x) => { ellipse(x, 1340, 860, 170, 34, "#8a6a8a"); ellipse(x, 1340, 846, 140, 22, "#a487a4"); dog(x, { x: 1340, y: 850, s: 0.55, lie: 1, chin: 1, eyes: "closed", flip: true, rim: WARM }); } }), p: [["A DOG BED RIGHT NEXT TO YOURS", 960, 200, "dog", TEAL]] },
  /* 67 */ { f: (x, t, u, d) => bed(x, t, u, d, { extra: (x) => { ellipse(x, 1340, 860, 170, 34, "#8a6a8a"); dog(x, { x: 1340, y: 850, s: 0.55, lie: 1, chin: 0, eyes: "dot", ear: 0.8, flip: true, rim: WARM }); scent(x, t, 1100, 600, 360, 160, 0.8); for (let r = 0; r < 3; r++) { const k = (u * 0.8 + r / 3) % 1; alpha(x, 1 - k, () => { x.strokeStyle = "#ffe08a"; x.lineWidth = 5; x.beginPath(); x.arc(540, 580, 40 + k * 260, -0.4, 0.4); x.stroke(); }); } } }), p: [["HEAR · SMELL", 960, 200, "hear", GOLD]] },
  /* 68 */ { f: (x, t, u, d) => bed(x, t, u, d, { cam: { cx: 1200, cy: 680, s0: 1.5 }, extra: (x) => { ellipse(x, 1340, 860, 170, 34, "#8a6a8a"); dog(x, { x: 1340, y: 850, s: 0.55, lie: 1, chin: 1, eyes: "closed", flip: true, rim: WARM }); } }), p: [["CLOSE", 1450, 400, "close", GOLD]] },
  /* 69 */ { f: (x, t, u, d) => bed(x, t, u, d, { dog: { x: lerp(1500, 1120, ramp(u, 0, 1.2)), lie: ramp(u, 1.0, 1.8), chin: ramp(u, 1.6, 2.2), eyes: "happy", flip: true, tail: wag(t, 0.6), ear: 0.6 } }) },
  /* 70 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => boss(x, 960, 500, ramp(u, 0.6, 1.4))), p: [["NOT ABOUT WHO'S IN CHARGE", 960, 820, "charge", TEAL]] },
  // ── from here the right third (x > 1280) stays empty: YouTube end-screen area ──
  /* 71 */ { f: (x, t, u, d) => safeBed(x, t, (x) => { sleeper(x, t, { bx: 80 }); dog(x, { x: 900, y: 655, s: 0.62, lie: 1, chin: ramp(u, 0, 1.2), eyes: u > 1.4 ? "closed" : "dot", ear: lerp(0.6, 0.2, ramp(u, 0.4, 1.6)), tail: 10, flip: true, rim: WARM }); }), p: [["SAFE ENOUGH TO LET GO", 620, 200, "safe", GOLD]] },
  /* 72 */ { f: (x, t, u, d) => safeBed(x, t, (x) => { sleeper(x, t, { bx: 80 }); glow(x, 760, 600, 360, "#ffd9a6", 0.3); dog(x, { x: 900, y: 655, s: 0.62, lie: 1, chin: 1, eyes: "closed", ear: 0.2, tail: 10, flip: true, rim: WARM }); }), p: [["THAT PLACE IS YOU", 620, 200, "you", GOLD]], s: [["chime", 2.4, -20]] },
  /* 73 */ { f: (x, t, u, d) => safeStage(x, (x) => { rect(x, 0, FLOOR, 1240, 12, rgba("#f6efe2", 0.25), 6); dog(x, { x: 470, y: 960, s: 1.3, sit: 1, look: 1, ear: 1, eyes: "happy", mouth: "smile", tail: wag(t), rim: WARM }); const k = ramp(u, 3.6, 4.0, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, "M 1180 650 L 1240 680 L 1180 710 Z", "#f6efe2"); }); }), p: [["LIKE", 900, 380, "like", TEAL], ["SUBSCRIBE", 900, 490, "subscribe", RED], ["WATCH NEXT", 1000, 600, "tap", GOLD]], s: [["signal", 10.6, -18]] },
];

// ── timing ──────────────────────────────────────────────────────────────────────────────────────────────────────
const END = SECONDS;
const wordTime = (i, key) => {
  const a = T[i], b = i + 1 < T.length ? T[i + 1] : END;
  const w = WORDS.find(([s, wt]) => wt >= a - 0.05 && wt < b && s.startsWith(key));
  return w ? w[1] - a : 0.3;
};
const PILLS = SH.map((s, i) => (s.p || []).map(([str, px, py, at, acc]) => ({ str, px, py, at: typeof at === "number" ? at : wordTime(i, at), acc })));
const TAGS = ["tag-d", "tag-fs", "tag-a"];
export const CUES = [];
SH.forEach((s, i) => {
  PILLS[i].forEach((p, j) => CUES.push({ n: TAGS[(i + j) % 3], t: +(T[i] + p.at).toFixed(3), g: -10 }));
  (s.s || []).forEach(([n, at, g, dur]) => CUES.push(dur ? { n, t: +(T[i] + at).toFixed(3), g, d: dur } : { n, t: +(T[i] + at).toFixed(3), g }));
});
export const S = Object.fromEntries(T.map((v, i) => [`s${i + 1}`, v]));
const shotAt = (t) => {
  let lo = 0, hi = T.length - 1;
  while (lo < hi) {
    const m = (lo + hi + 1) >> 1;
    if (T[m] <= t) lo = m;
    else hi = m - 1;
  }
  return lo;
};
export const draw = (x, t, frame, o = {}) => {
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.fillStyle = "#000";
  x.fillRect(0, 0, W, H);
  const i = shotAt(t);
  const u = t - T[i];
  const d = (i + 1 < T.length ? T[i + 1] : END) - T[i];
  SH[i].f(x, t, u, d);
  if (!o.noPills) layer(x, {}, (x) => PILLS[i].forEach((p) => pill(x, p.str, p.px, p.py, ramp(u, p.at, p.at + 0.25, E.out), { accent: p.acc, size: 34, ...(p.str === "SUBSCRIBE" ? { bg: "#7a1d24" } : {}) })));
  finish(x, frame, 0.55, 0.035);
  const fin = ramp(t, END - 1.2, END - 0.2);
  const open = 1 - ramp(t, 0, 0.4);
  if (!o.noFade && (fin > 0 || open > 0)) alpha(x, Math.max(fin, open), () => rect(x, 0, 0, W, H, "#000"));
};
