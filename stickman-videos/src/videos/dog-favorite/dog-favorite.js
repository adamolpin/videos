// dog-favorite.js — Video 5, "How Your Dog Actually Chooses a Favorite Human" (Stickman Explainer, B-roll over the
// Sollo voiceover at 1.25x, 3:23.4). 67 shots from the beat sheet Pod approved (projects/dog-favorite/PLAN.md).
// The same stick dog as videos 1–4. Every human is faceless: the owner wears the blue hoodie, the other
// person/stranger wears grey. On-screen numbers only as spoken: 15 DOGS · 13 OF 15 · 30 MINUTES · 5 SCENTS.
// No chart-like data: comparisons are glows and icons. CTAs after the open (shot 8) and at the end (67, right third clear).
import { C, E, W, H, STAND, alpha, at, circle, ellipse, figure, finish, glow, layer, lerp, line, linGrad, path, ramp, rect, rgba, text, voidBg, walk, wob } from "../../stickman/kit.js";
import { GOLD, TEAL, RED, ICE, pill, bubble, flatMap, flat } from "../../stickman/broll.js";
import { dog, hallway, livingRoom, brainHead, scent, crossOut, heart, testRoom, bowl, clockFace, particles, OUTFIT, WARM, FLOOR } from "../dog-leave-house/dog.js";
import { T } from "./times.js";
import { WORDS } from "./words.js";

export const FPS = 24;
export const SECONDS = 203.4;
export const PHOTOS = {};
export const IMG = {};

// ── people and the dog ──────────────────────────────────────────────────────────────────────────────────────────
const push = (u, d, s0 = 1, s1 = null) => lerp(s0, s1 ?? s0 * 1.03, ramp(u, 0, d, E.linear));
const wag = (t, k = 1) => 30 + 28 * k * Math.sin(t * 13);
const pose = (o = {}) => ({ ...STAND, ...o });
const FACELESS = { eyes: "none", mouth: "none" };
const GREY = { hoodie: "#8b9096", dark: "#6e7276", shade: "#5a5e62", strings: "#e8eef8" };
const owner = (x, o = {}) => figure(x, { tone: "hero", hair: "quiff", outfit: OUTFIT, rim: WARM, y: FLOOR, s: 0.92, ...o, face: FACELESS });
const grey = (x, o = {}) => figure(x, { tone: "hero", hair: "bun", outfit: GREY, rim: null, y: FLOOR, s: 0.92, ...o, face: FACELESS });
const walker = (x, t, o = {}, who = owner) => who(x, { ...o, pose: pose(walk(t * 7.5)) });
const pup = (x, t, o = {}) => dog(x, { x: 600, y: FLOOR, s: 1, rim: WARM, tail: wag(t, o.happy ? 1 : 0.25), head: 2 * wob(t, 3), ...o });
const KNEEL = pose({ bob: 140, lean: 10, legL: [85, -90], legR: [5, -85], armR: [62, 14], armL: [48, 22] });
const SEAT = pose({ bob: 105, legL: [82, -84], legR: [78, -80], armL: [30, 40], armR: [24, 46] });
const WAVE = pose({ armR: [150, 30] });
const WOLF = { color: "#9aa0a8", dark: "#5d636b", light: "#d9dde2", ear: 1 };
const TERRIER = { color: "#d9c39a", dark: "#8f7a55", light: "#f3e6c8" };

// ── sets ────────────────────────────────────────────────────────────────────────────────────────────────────────
const vd = (x, t, u, d, fn, tint = "#26324f") => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1, 1.02) } }, (x) => { voidBg(x, tint, 960, 520); fn(x); });
const hall = (x, t, u, d, o = {}) => {
  const c = o.cam || {};
  layer(x, { cam: { cx: c.cx ?? 960, cy: c.cy ?? 540, s: push(u, d, c.s0 ?? 1, c.s1) } }, (x) => {
    hallway(x, t, { door: 0, ...(o.set || {}) });
    if (o.under) o.under(x);
    if (o.dog !== null) pup(x, t, o.dog || {});
    if (o.extra) o.extra(x);
  });
};
const living = (x, t, u, d, o = {}) => {
  const c = o.cam || {};
  layer(x, { cam: { cx: c.cx ?? 960, cy: c.cy ?? 540, s: push(u, d, c.s0 ?? 1, c.s1) } }, (x) => {
    livingRoom(x, t, o.set || {});
    if (o.under) o.under(x);
    if (o.dog !== null) pup(x, t, o.dog || {});
    if (o.extra) o.extra(x);
  });
};
/** the bare test room (Vienna), with the chair at x 1250 */
const room = (x, t, u, d, fn, o = {}) => layer(x, { cam: { cx: 960, cy: 560, s: push(u, d, o.s0 ?? 1.05) } }, (x) => { testRoom(x); fn(x); });
const chair = (x, cx, y = 860, glowK = 0) => {
  if (glowK > 0) glow(x, cx, y - 200, 340, "#ffd9a6", 0.55 * glowK);
  rect(x, cx - 70, y - 330, 22, 330, "#6b4b2f", 8);
  rect(x, cx - 80, y - 170, 170, 26, "#8a6440", 10);
  rect(x, cx + 60, y - 150, 20, 150, "#6b4b2f", 6);
  rect(x, cx - 70, y - 150, 20, 150, "#6b4b2f", 6);
};
/** someone sitting on the chair at cx (feet on the floor) */
const seated = (x, who, cx, y = 860, o = {}) => who(x, { x: cx + 10, y, s: 0.8, flip: true, pose: SEAT, ...o });
const puzzle = (x, cx, cy, k = 0) => {
  rect(x, cx - 110, cy - 70, 220, 70, "#b98a55", 12);
  for (let i = 0; i < 3; i++) circle(x, cx - 66 + i * 66, cy - 46, 20, i === 1 && k > 0 ? "#e9c27a" : "#8a6440");
  if (k > 0) circle(x, cx, cy - 46 - 40 * k, 12, "#a5642f");
};
const mapPin = (x, u, d, lon, lat, k = 22) =>
  layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1, 1.05) } }, (x) => {
    const v = { lon, lat, k };
    flatMap(x, v);
    const [px, py] = flat(lon, lat, v);
    const kk = ramp(u, 0.2, 0.6, E.out);
    glow(x, px, py, 80 * kk, GOLD, 0.6);
    circle(x, px, py, 16 * kk, GOLD);
  });
/** a brain-scanner bore with the dog lying in it, head out */
const scanner = (x, t, cx, cy, s = 1) =>
  at(x, cx, cy, 0, s, s, () => {
    ellipse(x, 0, 120, 520, 30, rgba("#000000", 0.18));
    rect(x, -330, -260, 660, 380, "#e9ecf1", 80);
    ellipse(x, 120, -70, 120, 150, "#2a3550");
    ellipse(x, 120, -70, 100, 130, "#1a2238");
    rect(x, -330, 70, 760, 40, "#c9ced6", 16);
    dog(x, { x: 260, y: 72, s: 0.62, lie: 1, chin: 1, eyes: "dot", ear: 0.7, flip: true, rim: WARM, tail: 10 });
    circle(x, -220, -170, 10, TEAL);
    circle(x, -190, -170, 10, ICE);
  });
/** a top-down Y-maze: the stem bottom at (cx, cy), arms up-left and up-right. k draws it on. */
const yMaze = (x, cx, cy, k = 1) => {
  x.save();
  x.strokeStyle = "#e9ecf1";
  x.lineWidth = 120;
  x.lineCap = "round";
  x.lineJoin = "round";
  x.globalAlpha = k;
  x.beginPath();
  x.moveTo(cx, cy);
  x.lineTo(cx, cy - 260 * k);
  x.lineTo(cx - 380 * k, cy - 560 * k);
  x.moveTo(cx, cy - 260 * k);
  x.lineTo(cx + 380 * k, cy - 560 * k);
  x.stroke();
  x.restore();
};
/** top-down dog marker (a small round body + head) */
const dotDog = (x, px, py, ang = -Math.PI / 2, color = "#c8843c") =>
  at(x, px, py, (ang * 180) / Math.PI + 90, 1, 1, () => {
    ellipse(x, 0, 10, 26, 40, color);
    circle(x, 0, -34, 20, color);
    circle(x, 0, -52, 7, "#1a1210");
  });
const topPerson = (x, px, py, col = "#2f6fe0") => { circle(x, px, py, 38, col); circle(x, px, py, 22, C.ink); };
const topBowl = (x, px, py) => { circle(x, px, py, 38, "#3a7bd5"); for (let i = 0; i < 5; i++) circle(x, px - 16 + (i % 3) * 16, py - 8 + Math.floor(i / 3) * 16, 8, "#a5642f"); };
/** icons of n dogs; the first `lit` glow gold */
const dogRow = (x, n, cx, cy, lit, k = 1, perRow = 8) => {
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / perRow), c = i % perRow;
    const cols = Math.min(n - r * perRow, perRow);
    const px = cx - ((cols - 1) * 150) / 2 + c * 150, py = cy + r * 190;
    const on = i < lit ? k : 0;
    if (on > 0) glow(x, px, py - 50, 90, GOLD, 0.6 * on);
    dog(x, { x: px, y: py, s: 0.34, rim: on > 0.5 ? WARM : null, tail: 30, eyes: on > 0.5 ? "happy" : "dot", ...(on > 0.5 ? {} : { color: "#8a8f99", dark: "#5d636b", light: "#b8bec8" }) });
  }
};
const molecule = (x, cx, cy, s, a) =>
  at(x, cx, cy, a, s, s, () => {
    x.save();
    x.strokeStyle = rgba("#ffd9a6", 0.85);
    x.lineWidth = 6;
    x.beginPath();
    for (let i = 0; i <= 6; i++) x.lineTo(Math.cos((i * Math.PI) / 3) * 40, Math.sin((i * Math.PI) / 3) * 40);
    x.stroke();
    line(x, 40, 0, 90, 0, 6, rgba("#ffd9a6", 0.85));
    circle(x, 96, 0, 10, rgba("#ffd9a6", 0.85));
    x.restore();
  });
/** two glowing arrows chasing each other in a loop around (cx, cy) */
const loopArrows = (x, t, cx, cy, rx, ry, k, color = GOLD) => {
  if (k <= 0) return;
  x.save();
  x.globalAlpha = k;
  x.strokeStyle = color;
  x.fillStyle = color;
  x.lineWidth = 12;
  x.lineCap = "round";
  x.shadowColor = color;
  x.shadowBlur = 24;
  for (let j = 0; j < 2; j++) {
    const a0 = t * 1.4 + j * Math.PI, a1 = a0 + Math.PI * 0.75;
    x.beginPath();
    x.ellipse(cx, cy, rx, ry, 0, a0, a1);
    x.stroke();
    const hx = cx + Math.cos(a1) * rx, hy = cy + Math.sin(a1) * ry;
    const ta = Math.atan2(Math.cos(a1) * ry, -Math.sin(a1) * rx);
    at(x, hx, hy, (ta * 180) / Math.PI, 1, 1, () => path(x, "M 0 -22 L 30 0 L 0 22 Z", color));
  }
  x.restore();
};
/** a soft rising glow column (a "level" without numbers) */
const level = (x, cx, by, h, k, color = GOLD) => {
  rect(x, cx - 30, by - h, 60, h, rgba("#0b0e14", 0.35), 30);
  const hh = h * k;
  if (hh > 4) {
    x.save();
    x.shadowColor = color;
    x.shadowBlur = 30;
    rect(x, cx - 30, by - hh, 60, hh, color, 30);
    x.restore();
  }
};
const jar = (x, cx, cy, icon, glowK = 0) => {
  if (glowK > 0) glow(x, cx, cy - 80, 200, GOLD, 0.6 * glowK);
  rect(x, cx - 70, cy - 190, 140, 190, rgba("#dfe9f5", 0.85), 22);
  rect(x, cx - 60, cy - 216, 120, 30, "#8a6440", 8);
  icon(x, cx, cy - 70);
};
const iPerson = (col) => (x, cx, cy) => { circle(x, cx, cy - 34, 18, C.ink); rect(x, cx - 22, cy - 14, 44, 56, col, 14); };
const iDog = (col) => (x, cx, cy) => dog(x, { x: cx - 10, y: cy + 40, s: 0.22, rim: null, color: col });
const padlock = (x, cx, cy, open) => {
  x.save();
  x.strokeStyle = "#c9ced6";
  x.lineWidth = 26;
  x.beginPath();
  x.arc(cx + (open > 0 ? 70 * open : 0), cy - 70 - 50 * open, 70, Math.PI, 0);
  x.lineTo(cx + 70 + 70 * open, cy - 40 * (1 - open));
  x.stroke();
  x.restore();
  rect(x, cx - 120, cy - 60, 240, 190, GOLD, 24);
  circle(x, cx, cy + 20, 20, "#7a5a1a");
};
const gift = (x, cx, cy, s = 1) =>
  at(x, cx, cy, 0, s, s, () => {
    rect(x, -170, -160, 340, 240, "#e34a4a", 16);
    rect(x, -190, -200, 380, 60, "#c93a3a", 12);
    rect(x, -24, -200, 48, 280, GOLD);
    ellipse(x, -50, -220, 60, 30, GOLD);
    ellipse(x, 50, -220, 60, 30, GOLD);
  });
const calendar = (x, cx, cy, page) => {
  rect(x, cx - 160, cy - 180, 320, 300, "#f6efe2", 16);
  rect(x, cx - 160, cy - 180, 320, 70, RED, 16);
  for (let i = 0; i < 12; i++) rect(x, cx - 130 + (i % 4) * 68, cy - 90 + Math.floor(i / 4) * 66, 52, 50, i < page ? "#ffe7b5" : "#e6dfd2", 8);
};
/** safe end-screen stage: plain, nothing right of x = 1240 */
const safeStage = (x, fn) =>
  layer(x, {}, (x) => {
    x.fillStyle = linGrad(x, 0, 0, 0, H, [[0, "#232d47"], [1, "#171e30"]]);
    x.fillRect(0, 0, W, H);
    glow(x, 620, 640, 640, "#ffd9a6", 0.1);
    fn(x);
  });
/** the couch scene: owner sitting on the sofa (x ~ 450), the dog curled against them */
const couch = (x, t, u, d, o = {}) =>
  living(x, t, u, d, {
    set: o.set,
    cam: o.cam || { cx: 620, cy: 600, s0: 1.35 },
    dog: null,
    extra: (x) => {
      owner(x, { x: 380, y: 850, s: 0.85, pose: SEAT });
      dog(x, { x: 600, y: 690, s: 0.6, lie: 1, chin: 1, eyes: o.eyes ?? "closed", ear: 0.3, tail: 10, flip: true, rim: WARM });
      if (o.extra) o.extra(x);
    },
  });

// ── the shots ───────────────────────────────────────────────────────────────────────────────────────────────────
const SH = [
  // COLD OPEN
  /* 1 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 1 }, dog: { x: lerp(300, 1250, ramp(u, 0.2, 2.2, E.inOut)), walk: t * 14, ear: 1, eyes: "happy", tail: wag(t), happy: true }, extra: (x) => owner(x, { x: 620, s: 0.95 }) }), s: [["steps", 0.3, -14]] },
  /* 2 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 1 }, dog: { x: 1170, jump: 0.6 + 0.3 * Math.sin(u * 10), ear: 1, eyes: "happy", tail: wag(t), happy: true }, extra: (x) => { grey(x, { x: 1400, flip: true, pose: pose({ armR: [60, 20], armL: [50, 30] }) }); owner(x, { x: 420, s: 1.15, y: 960, rim: null }); } }), s: [["cheer", 0.4, -22]] },
  /* 3 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 1 }, cam: { cx: 520, cy: 440, s0: 1.7 }, dog: null, extra: (x) => { owner(x, { x: 520 }); bubble(x, 760, 250, 240, 150, ramp(u, 0.6, 1.2), () => {}); } }) },
  /* 4 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 1 }, cam: { cx: 520, cy: 440, s0: 1.7 }, dog: null, extra: (x) => { owner(x, { x: 520, pose: pose({ armR: [150, 60] }) }); bubble(x, 760, 250, lerp(240, 320, ramp(u, 0, 1.4)), lerp(150, 190, ramp(u, 0, 1.4)), 1, () => text(x, "...", 0, 20, { size: 70, weight: 800, fill: "#2b2f3a", align: "center" })); } }) },
  /* 5 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 600, 360, "#9fb8e8", 0.25); owner(x, { x: 960, y: 900, s: 0.9 }); }, "#1b2236"), p: [["WHY NOT ME?", 960, 240, "why", RED]] },
  /* 6 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => brainHead(x, 960, 560, 1.0, ramp(u, 0.2, 1.2) * 0.8)), p: [["A REAL ANSWER", 960, 220, "real", GOLD]] },
  /* 7 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { at(x, 960, 640, 0, 2, 2, () => bowl(x, 0, 0, 1)); crossOut(x, 960, 560, 220, ramp(u, 0.8, 1.6)); }), p: [["WHO FEEDS THEM?", 960, 220, "feeds", TEAL]], s: [["thud", 1.0, -18]] },
  /* 8 */ { f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1.0, 1.06) } }, (x) => { voidBg(x, "#2f3c5e", 960, 600); pup(x, t, { x: 880, y: 960, s: 1.5, sit: 1, look: 1, ear: 1, eyes: "happy", mouth: "smile", tail: wag(t), happy: true }); }), p: [["LIKE", 1380, 360, "like", TEAL], ["SUBSCRIBE", 1380, 470, "subscribe", RED]], s: [["signal", 2.4, -18]] },
  // THE FEEDING MYTH (Emory)
  /* 9 */ { f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 820, sit: 1, ear: 1, eyes: "happy", tail: wag(t), happy: true }, extra: (x) => { owner(x, { x: 1150, flip: true, pose: pose({ armR: [70, 10] }) }); bowl(x, 980, FLOOR, ramp(u, 0.4, 1.4)); } }), s: [["papers", 0.5, -24]] },
  /* 10 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { at(x, 720, 640, 0, 1.8, 1.8, () => bowl(x, 0, 0, 1)); alpha(x, ramp(u, 0.6, 1), () => { text(x, "=", 960, 620, { size: 140, weight: 800, fill: "#f6efe2", align: "center" }); heart(x, 1200, 560, 1.6 * ramp(u, 0.8, 1.2, E.out), "#e34a4a"); }); }), p: [["WHOEVER FEEDS THEM", 960, 220, "whoever", GOLD]] },
  /* 11 */ { f: (x, t, u, d) => (u < 1.6 ? mapPin(x, u, d, -84.3, 33.8, 9) : vd(x, t, u, d, (x) => scanner(x, t, 960, 600, 1.1), "#1e2840")), p: [["EMORY", 1180, 360, "emory", GOLD], ["15 DOGS", 960, 220, "15", GOLD]], s: [["ping", 0.3, -16], ["screen-on", 1.7, -18]] },
  /* 12 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { brainHead(x, 960, 560, 1.0, 0.35); glow(x, 1010, 470, 90, GOLD, 0.6 + 0.3 * Math.sin(u * 4)); circle(x, 1010, 470, 20, GOLD); }), p: [["REWARD CENTER", 960, 220, "reward", GOLD]] },
  /* 13 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { brainHead(x, 960, 600, 0.75, 0.35); alpha(x, ramp(u, 0.2, 0.6), () => bubble(x, 420, 420, 300, 170, 1, () => text(x, "GOOD!", 0, 18, { size: 60, weight: 800, fill: "#2b2f3a", align: "center" }))); alpha(x, ramp(u, 1.6, 2.0), () => at(x, 1500, 520, 0, 1.6, 1.6, () => bowl(x, 0, 0, 1))); }), p: [["PRAISE", 420, 640, "praise", GOLD], ["FOOD", 1500, 640, "food", TEAL]] },
  /* 14 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => dogRow(x, 15, 960, 500, 13, ramp(u, 0.6, 1.4))), p: [["13 OF 15", 960, 220, "13", GOLD]], s: [["shimmer", 0.6, -16]] },
  /* 15 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { const k = ramp(u, 0.2, 1.6); glow(x, 640, 520, 260 * (0.6 + 0.5 * k), GOLD, 0.7); glow(x, 1280, 520, 260 * (0.6 + 0.4 * k), TEAL, 0.7); bubble(x, 640, 520, 260, 150, 1, () => heart(x, 0, 10, 0.9, "#e34a4a")); at(x, 1280, 560, 0, 1.4, 1.4, () => bowl(x, 0, 0, 1)); text(x, "≥", 960, 580, { size: 150, weight: 800, fill: "#f6efe2", align: "center" }); }), p: [["AS MUCH, OR MORE", 960, 860, "much", GOLD]] },
  /* 16 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => yMaze(x, 960, 960, ramp(u, 0.1, 1.2, E.out)), "#1f2a3f"), p: [["Y-SHAPED MAZE", 960, 200, "maze", TEAL]] },
  /* 17 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { yMaze(x, 960, 960); topPerson(x, 600, 440); dotDog(x, 960, 900); alpha(x, ramp(u, 0.4, 0.8), () => heart(x, 600, 330, 0.6, "#e34a4a")); }, "#1f2a3f"), p: [["OWNER", 600, 260, "owner", GOLD]] },
  /* 18 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { yMaze(x, 960, 960); topPerson(x, 600, 440); topBowl(x, 1320, 440); dotDog(x, 960, 900); }, "#1f2a3f"), p: [["FOOD", 1320, 260, "food", TEAL]] },
  /* 19 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { brainHead(x, 520, 560, 0.6, 0.7); x.save(); x.strokeStyle = rgba(GOLD, 0.9); x.lineWidth = 10; x.setLineDash([24, 18]); x.lineDashOffset = -u * 80; x.beginPath(); x.moveTo(720, 500); x.quadraticCurveTo(960, 360, 1180, 520); x.stroke(); x.restore(); at(x, 1400, 700, 0, 0.55, 0.55, () => { yMaze(x, 0, 400); topPerson(x, -380, -170); topBowl(x, 380, -170); }); }, "#1f2a3f"), p: [["PREDICTED", 960, 220, "predicted", GOLD]] },
  /* 20 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { yMaze(x, 960, 960); topPerson(x, 600, 440); topBowl(x, 1320, 440); const k = ramp(u, 0.2, 2.0, E.inOut); const px = k < 0.45 ? 960 : lerp(960, 640, (k - 0.45) / 0.55), py = k < 0.45 ? lerp(900, 700, k / 0.45) : lerp(700, 480, (k - 0.45) / 0.55); dotDog(x, px, py, k < 0.45 ? -Math.PI / 2 : -2.4); if (k > 0.95) heart(x, 600, 330, 0.6, "#e34a4a"); }, "#1f2a3f"), p: [["THEIR PERSON", 600, 220, "person", GOLD]] },
  /* 21 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { [[700, 0], [1220, 1]].forEach(([cx]) => { bowl(x, cx + 140, 860, 1); dog(x, { x: cx, y: 860, s: 0.7, look: -0.8, head: 20, eyes: "closed", rim: WARM, tail: wag(t + cx) }); }); }), p: [["CHOWHOUNDS", 960, 220, "chow", RED]], s: [["bite", 1.2, -18]] },
  /* 22 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { bowl(x, 1380, 860, 1); const k = (u * 0.75) % 1; for (let g = 1; g <= 2; g++) alpha(x, 0.18 * g, () => dog(x, { x: lerp(420, 1220, Math.max(0, k - g * 0.12)), y: 860, s: 0.55, ...TERRIER, rim: null })); dog(x, { x: lerp(420, 1220, k), y: 860, s: 0.55, walk: t * 14, ...TERRIER, ear: 0.9, eyes: "wide", rim: WARM, tail: wag(t) }); }), p: [["A TERRIER MIX", 960, 220, "terrier", TEAL], ["EVERY SINGLE TIME", 960, 330, "every", RED]] },
  /* 23 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { alpha(x, 1 - ramp(u, 0.2, 1), () => bowl(x, 1250, 860, 1)); pup(x, t, { x: 820, y: 860, s: 1.1, sit: 1, ear: 0.8, head: -10 }); alpha(x, ramp(u, 0.6, 1.0), () => text(x, "?", 1080, 460, { size: 160, weight: 800, fill: GOLD, align: "center" })); }), p: [["WHAT IS IT?", 960, 200, "what", GOLD]] },
  // SECURE BASE (Vienna)
  /* 24 */ { f: (x, t, u, d) => mapPin(x, u, d, 16.37, 48.21, 22), p: [["VIENNA", 1180, 360, "vienna", GOLD]], s: [["ping", 0.3, -16]] },
  /* 25 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { puzzle(x, 900, 860); pup(x, t, { x: 640, y: 860, s: 0.85, ear: 0.8, look: -0.4, eyes: "wide" }); }), p: [["A PUZZLE TOY", 960, 200, "puzzle", GOLD]] },
  /* 26 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { puzzle(x, 900, 860); pup(x, t, { x: 640, y: 860, s: 0.85, ear: 0.6 }); chair(x, 1300); }), p: [["ONE THING", 960, 200, "one", TEAL]] },
  /* 27 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { glow(x, 1300, 560, 360, "#fff4d6", 0.5); chair(x, 1300); alpha(x, ramp(u, 0.3, 0.7), () => text(x, "?", 1300, 520, { size: 180, weight: 800, fill: "#2b2f3a", align: "center" })); }, { s0: 1.25 }), p: [["WHO ELSE?", 960, 200, "who", GOLD]] },
  /* 28 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { chair(x, 1300, 860, 1); seated(x, owner, 1300); puzzle(x, 900, 860); pup(x, t, { x: 640, y: 860, s: 0.85, look: -0.6, head: 14 + 4 * Math.sin(u * 8), ear: 0.6, tail: wag(t, 0.6) }); }), p: [["OWNER", 1300, 200, "owner", GOLD]] },
  /* 29 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { chair(x, 1300, 860, 1); seated(x, owner, 1300); const ph = Math.floor(u / 1.1) % 3; puzzle(x, 900, 860, ph === 2 ? 0.6 : 0); pup(x, t, ph === 0 ? { x: 640, y: 860, s: 0.85, look: -0.8, head: 20, eyes: "closed", tail: wag(t, 0.6) } : ph === 1 ? { x: 660, y: 860, s: 0.85, sit: 1, ear: 0.9, tail: wag(t, 0.6) } : { x: 620, y: 860, s: 0.85, look: -0.5, head: 12, ear: 1, eyes: "happy", tail: wag(t) }); }), p: [["WORKED LONGER", 960, 200, "longer", GOLD]], s: [["chip-seat", 0.4, -20], ["chip-seat", 1.5, -20]] },
  /* 30 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { chair(x, 1300); seated(x, grey, 1300); puzzle(x, 900, 860); pup(x, t, { x: 640, y: 860, s: 0.85, look: -0.4, ear: 0.6 }); }), p: [["A FRIENDLY STRANGER", 960, 200, "friendly", RED]] },
  /* 31 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { chair(x, 1300); seated(x, grey, 1300, 860, { pose: u > 0.4 && u < 1.4 ? pose({ ...SEAT, armR: [140, 30] }) : SEAT }); puzzle(x, 900, 860); pup(x, t, { x: 640, y: 860, s: 0.85, look: -0.4, ear: 0.5 }); }), p: [["SAME NOTHING", 960, 200, "same", TEAL]] },
  /* 32 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { chair(x, 1300); seated(x, grey, 1300); puzzle(x, 900, 860); const k = ramp(u, 0.1, 1.0); pup(x, t, { x: lerp(640, 420, k), y: 860, s: 0.85, walk: k < 1 ? t * 10 : null, flip: true, lie: ramp(u, 1.0, 1.5), chin: 1, ear: 0.2, eyes: "sad", tail: 0 }); }), p: [["GAVE UP SOONER", 960, 200, "gave", TEAL]], s: [["thud", 1.2, -20]] },
  /* 33 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => grey(x, { x: 960, y: 880, s: 0.9, pose: u > 0.3 ? WAVE : STAND })), p: [["PERFECTLY PLEASANT", 960, 200, "pleasant", TEAL]] },
  /* 34 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { [[560, owner, 1], [1360, grey, 0]].forEach(([cx, who, g]) => { rect(x, cx - 330, 300, 660, 560, "#d7dbe2", 14); chair(x, cx + 120, 820, g); seated(x, who, cx + 120, 820, { s: 0.6 }); dog(x, { x: cx - 170, y: 820, s: 0.5, sit: g ? 0 : 1, look: g ? -0.6 : 0.3, ear: g ? 0.8 : 0.3, eyes: g ? "happy" : "sad", rim: g ? WARM : null, tail: g ? wag(t) : 0 }); }); }), p: [["NOT THE SAME", 960, 200, "same", RED]] },
  /* 35 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 420, "#ffd9a6", 0.55); owner(x, { x: 960, y: 880, s: 0.8, pose: SEAT }); const a = u * 1.6; pup(x, t, { x: 960 + Math.cos(a) * 420, y: 880, s: 0.6, walk: t * 10, flip: Math.sin(a) > 0, ear: 1, eyes: "happy", tail: wag(t), happy: true }); }, "#1b2236"), p: [["SECURE BASE", 960, 200, "secure", GOLD]], s: [["swell", 0.3, -20]] },
  /* 36 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { chair(x, 1350, 860, 0.7); seated(x, (x, o) => figure(x, { tone: "hero", hair: "bun", outfit: { hoodie: "#c76b8a", dark: "#a85872", shade: "#8e4a61", strings: "#f6efe2" }, rim: WARM, y: FLOOR, ...o, face: FACELESS }), 1350); figure(x, { tone: "hero", hair: "quiff", outfit: { hoodie: "#f4b748", dark: "#d69a30", shade: "#b98428", strings: "#fff" }, x: 760, y: 860, s: 0.42, rim: WARM, pose: pose({ armR: [70, 20] }), face: FACELESS }); const k = ramp(u, 0.3, 3.5); for (let i = 0; i < 4; i++) if (k > i / 4) rect(x, 880 + (i % 2) * 20, 820 - i * 46, 70, 44, ["#e34a4a", "#3a7bd5", "#3aa35a", GOLD][i], 6); }), p: [["A TODDLER", 960, 200, "toddler", TEAL]] },
  /* 37 */ { f: (x, t, u, d) => living(x, t, u, d, { dog: { x: lerp(820, 1080, ramp(u, 0.4, 2.6)), walk: u > 0.4 && u < 2.6 ? t * 6 : null, ear: 1, eyes: "wide", tail: wag(t, 0.5) }, extra: (x) => { owner(x, { x: 450, y: 850, s: 0.85, pose: SEAT }); circle(x, lerp(1500, 1300, ramp(u, 0, 1.2)), 840, 30, "#e34a4a"); glow(x, 500, 620, 300, "#ffd9a6", 0.4); } }), p: [["SAFE ENOUGH TO BE BRAVE", 960, 200, "brave", GOLD]] },
  /* 38 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 960, y: 880, s: 0.9, pose: pose({ armR: [150 + 20 * Math.sin(u * 8), 30], armL: [-150 - 20 * Math.sin(u * 8), -30] }) }); for (let i = 0; i < 3; i++) circle(x, 960 + Math.cos(u * 5 + i * 2.1) * 140, 330 + Math.sin(u * 5 + i * 2.1) * 50, 22, [RED, GOLD, TEAL][i]); crossOut(x, 960, 520, 260, ramp(u, 0.8, 1.4)); }), p: [["NO PERFORMANCE", 960, 200, "perform", RED]] },
  /* 39 */ { f: (x, t, u, d) => couch(x, t, u, d), p: [["THE COUCH COUNTS", 1300, 260, "couch", GOLD]] },
  // THE GAZE LOOP (Japan)
  /* 40 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { for (let i = 0; i < 6; i++) molecule(x, 300 + i * 270, 760 - ((u * 60 + i * 90) % 500), 0.9 + (i % 2) * 0.3, u * 20 + i * 30); }, "#1b2236"), p: [["CHEMISTRY", 960, 220, "chemistry", GOLD]] },
  /* 41 */ { f: (x, t, u, d) => mapPin(x, u, d, 139.7, 35.7, 14), p: [["JAPAN", 1180, 360, "japan", GOLD]], s: [["ping", 0.2, -16]] },
  /* 42 */ { f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 760, sit: 1, look: 0.5, ear: 0.7, eyes: "happy", tail: wag(t), happy: true }, extra: (x) => { owner(x, { x: 1020, flip: true, pose: KNEEL }); clockFace(x, 1500, 300, 110, 0, ramp(u, 0.2, d, E.linear) * 30); } }), p: [["30 MINUTES", 1500, 480, "30", GOLD]], s: [["timer", 0.4, -20]] },
  /* 43 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { for (let i = 0; i < 4; i++) molecule(x, 560 + i * 260, 520 + Math.sin(u * 2 + i) * 30, 1.2, u * 15 + i * 40); }, "#1b2236"), p: [["OXYTOCIN", 960, 220, "oxytocin", GOLD]], s: [["shimmer", 0.3, -16]] },
  /* 44 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 360, "#ffd9a6", 0.45); figure(x, { tone: "hero", hair: "bun", outfit: { hoodie: "#c76b8a", dark: "#a85872", shade: "#8e4a61", strings: "#f6efe2" }, rim: WARM, x: 960, y: 900, s: 0.9, pose: pose({ armR: [70, 60], armL: [60, 70] }), face: FACELESS }); ellipse(x, 1010, 560, 70, 44, "#f6efe2"); circle(x, 1060, 545, 26, "#f2d3b8"); }, "#1b2236"), p: [["MOTHER & NEWBORN", 960, 200, "mother", TEAL]] },
  /* 45 */ { f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 900, cy: 600, s0: 1.3 }, dog: { x: 760, sit: 1, look: 0.9, head: -14, ear: 0.7, eyes: "happy", tail: wag(t) }, extra: (x) => { owner(x, { x: 1020, flip: true, pose: KNEEL }); x.save(); x.strokeStyle = rgba("#ffd9a6", 0.8); x.lineWidth = 8; x.setLineDash([16, 14]); x.lineDashOffset = -u * 60; x.beginPath(); x.moveTo(870, 560); x.lineTo(1000, 480); x.stroke(); x.restore(); level(x, 560, 760, 300, ramp(u, 0.6, 3.0), GOLD); } }), p: [["GAZING", 900, 230, "gazing", GOLD]], s: [["up", 0.8, -20]] },
  /* 46 */ { f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 900, cy: 600, s0: 1.3 }, dog: { x: 760, sit: 1, look: 0.9, head: -14, ear: 0.7, eyes: "happy", tail: wag(t) }, extra: (x) => { owner(x, { x: 1020, flip: true, pose: KNEEL }); level(x, 560, 760, 300, 1, GOLD); level(x, 1300, 760, 300, ramp(u, 0.1, 1.4), ICE); } }), p: [["THE OWNERS TOO", 900, 230, "owners", ICE]], s: [["up", 0.2, -20]] },
  /* 47 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 640, y: 860, s: 0.85, sit: 1, look: 0.7, eyes: "happy", rim: WARM, tail: wag(t) }); owner(x, { x: 1280, y: 860, s: 0.85, flip: true }); const k = u % 2.6 < 1.3; const p0 = k ? [800, 520] : [1200, 420], p1 = k ? [1200, 420] : [800, 520]; const f = (u % 1.3) / 1.3; circle(x, lerp(p0[0], p1[0], f), lerp(p0[1], p1[1], f) - Math.sin(f * Math.PI) * 80, 16, k ? GOLD : ICE); }), p: [["BOTH WAYS", 960, 200, "chemistry", GOLD]] },
  /* 48 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 700, y: 860, s: 0.85, sit: 1, look: 0.7, eyes: "happy", rim: WARM, tail: wag(t) }); owner(x, { x: 1240, y: 860, s: 0.85, flip: true }); loopArrows(x, t, 980, 560, 380, 220, ramp(u, 0.1, 0.6)); }), p: [["A LOOP", 960, 200, "loop", GOLD]], s: [["swell", 0.2, -18]] },
  /* 49 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 700, y: 860, s: 0.95, ...WOLF, sit: 1, look: -0.2, eyes: "dot", rim: null, tail: -20 }); grey(x, { x: 1240, y: 860, s: 0.85, flip: true }); }, "#1c2433"), p: [["WOLVES", 960, 200, "wolves", TEAL]] },
  /* 50 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 700, y: 860, s: 0.95, ...WOLF, sit: 1, look: -0.2, flip: u > 0.4, eyes: "dot", rim: null, tail: -20 }); grey(x, { x: 1240, y: 860, s: 0.85, flip: true }); loopArrows(x, t, 980, 560, 380, 220, 1 - ramp(u, 0.6, 1.6), "#8a8f99"); }, "#1c2433"), p: [["NO LOOP", 960, 200, "loop", RED]] },
  // STEADINESS
  /* 51 */ { f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 1060, sit: 1, ear: 0.9, eyes: "happy", tail: wag(t), happy: true }, extra: (x) => { grey(x, { x: 1300, flip: true, pose: KNEEL }); owner(x, { x: 420, s: 1.05, y: 920 }); } }), p: [["NUMBER ONE?", 960, 200, "number", RED]] },
  /* 52 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 600, 300, "#ffd9a6", 0.35); owner(x, { x: 960, y: 880, s: 0.9 }); }), p: [["STEADINESS", 960, 220, "steadiness", GOLD]] },
  /* 53 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 560, y: 880, s: 0.8 }); grey(x, { x: 1360, y: 880, s: 0.8, pose: pose({ armR: [120 + 40 * Math.sin(u * 9), 30], armL: [-120 - 40 * Math.cos(u * 9), -30] }) }); x.save(); x.lineCap = "round"; x.lineWidth = 9; x.strokeStyle = GOLD; x.beginPath(); for (let i = 0; i <= 60; i++) x.lineTo(380 + i * 6, 300 + Math.sin(i * 0.2 + u * 2) * 14); x.stroke(); x.strokeStyle = "#8a8f99"; x.beginPath(); for (let i = 0; i <= 60; i++) x.lineTo(1180 + i * 6, 300 + (Math.sin(i * 1.7 + u * 9) * 40) * ((i * 7) % 3 ? 1 : -0.6)); x.stroke(); x.restore(); }), p: [["CALM · PREDICTABLE", 560, 180, "calm", GOLD]] },
  /* 54 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 560, y: 880, s: 0.8 }); grey(x, { x: 1360, y: 880, s: 0.8, pose: pose({ armR: [60, 30], armL: [50, 30] }) }); for (let i = 0; i < 4; i++) rect(x, 1300 + (i % 2) * 20, 520 - i * 50, 120, 46, ["#e6dfd2", "#3a7bd5", "#e34a4a", GOLD][i], 8); pup(x, t, { x: lerp(1000, 760, ramp(u, 0.6, 2.4)), y: 880, s: 0.6, walk: u > 0.6 && u < 2.4 ? t * 10 : null, flip: true, ear: 0.8, eyes: "happy", tail: wag(t) }); }), p: [["NOT WHO DOES THE MOST", 960, 200, "most", TEAL]] },
  /* 55 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => padlock(x, 960, 580, ramp(u, 0.8, 1.4, E.out))), p: [["NOT LOCKED IN", 960, 220, "locked", GOLD]], s: [["snap-out", 1.0, -16]] },
  /* 56 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { const k = ramp(u, 0.3, d - 0.4); calendar(x, 400, 420, Math.floor(k * 12)); owner(x, { x: 1500, y: 880, s: 0.8, flip: true }); pup(x, t, { x: lerp(700, 1300, k), y: 880, s: 0.6, sit: 1, ear: 0.4 + 0.5 * k, eyes: k > 0.6 ? "happy" : "dot", tail: wag(t, k) }); }), p: [["OVER TIME", 1100, 220, "over", TEAL]] },
  /* 57 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { gift(x, 960, 640, 1.2); crossOut(x, 960, 520, 260, ramp(u, 0.4, 1.0)); }), p: [["NO GRAND GESTURES", 960, 200, "grand", RED]] },
  /* 58 */ { f: (x, t, u, d) => { const i = Math.min(2, Math.floor(u / (d / 3))), uu = u - i * (d / 3); hall(x, t, uu, d / 3, { set: { door: 1, dim: [0, 0.25, 0.55][i] }, dog: { x: 900, jump: 0.4 + 0.3 * Math.sin(uu * 10), ear: 1, eyes: "happy", tail: wag(t), happy: true }, extra: (x) => { walker(x, t, { x: lerp(1500, 1250, ramp(uu, 0, 0.6)), flip: true }); alpha(x, 0.8, () => text(x, ["MORNING", "EVENING", "NIGHT"][i], 1500, 1000, { size: 40, weight: 800, fill: "#f6efe2", align: "center", track: 0.1 })); } }); }, p: [["AGAIN AND AGAIN", 700, 220, "again", GOLD]], s: [["door", 0.1, -20]] },
  // THE SCENT (Emory)
  /* 59 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { const ic = [iPerson("#2f6fe0"), iPerson("#8b9096"), iDog("#c8843c"), iDog("#9aa0a8"), iDog("#d9c39a")]; ic.forEach((f, i) => { const k = ramp(u, 0.2 + i * 0.15, 0.5 + i * 0.15, E.out); if (k > 0) { jar(x, 480 + i * 240, 780, f); scent(x, t, 480 + i * 240, 520, 90, 120, k); } }); }), p: [["EMORY", 700, 220, "emory", GOLD], ["5 SCENTS", 1220, 220, "five", GOLD]] },
  /* 60 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { const ic = [iPerson("#2f6fe0"), iPerson("#8b9096"), iDog("#c8843c"), iDog("#9aa0a8"), iDog("#d9c39a")]; ic.forEach((f, i) => jar(x, 480 + i * 240, 780, f, 0)); }), p: [["FAMILIAR PERSON", 480, 300, "familiar", GOLD], ["STRANGER", 720, 400, "stranger", TEAL], ["OTHER DOGS", 1200, 300, "dogs", TEAL]] },
  /* 61 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { brainHead(x, 1380, 520, 0.7, 0.4 + 0.5 * ramp(u, 0.4, 1.4)); jar(x, 640, 800, iPerson("#2f6fe0"), ramp(u, 0.4, 1.4)); scent(x, t, 640, 540, 120, 140, 1); }), p: [["STRONGEST", 1380, 200, "strongly", GOLD]], s: [["shimmer", 0.6, -16]] },
  /* 62 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { scent(x, t, 1000, 600, 420, 220, 1); pup(x, t, { x: 700, y: 860, s: 0.85, sit: 1, look: 0.3, ear: 0.9, eyes: "closed", tail: wag(t, 0.7) }); }), p: [["NOT IN THE ROOM", 960, 200, "wasn", TEAL]] },
  /* 63 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { chair(x, 1150); path(x, "M 1060 690 Q 1100 600 1170 620 L 1210 700 Z", "#2f6fe0"); pup(x, t, { x: 900, y: 860, s: 0.9, look: 0.2, head: 10, ear: 0.6, eyes: "closed", tail: wag(t), happy: true }); scent(x, t, 1080, 560, 160, 120, 0.8); }, { s0: 1.2 }), p: [["THE PERSON THEY CHOSE", 960, 200, "chosen", GOLD]] },
  // CLOSE
  /* 64 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { at(x, 960, 640, 0, 2, 2, () => bowl(x, 0, 0, 1)); crossOut(x, 960, 560, 220, ramp(u, 1.6, 2.4)); }), p: [["NOT WHO FILLS THE BOWL", 960, 220, "fills", TEAL]] },
  /* 65 */ { f: (x, t, u, d) => couch(x, t, u, d, { set: { eve: 1 }, cam: { cx: 700, cy: 560, s0: 1.2 }, extra: (x) => glow(x, 500, 620, 420, "#ffd9a6", 0.35) }), p: [["WHO MAKES THE WORLD FEEL SAFE", 960, 200, "safe", GOLD]] },
  // ── from here the right third (x > 1280) stays empty: YouTube end-screen area ──
  /* 66 */ { f: (x, t, u, d) => safeStage(x, (x) => { rect(x, 0, FLOOR, 1240, 12, rgba("#f6efe2", 0.2), 6); glow(x, 620, 620, 380, "#ffd9a6", 0.35); owner(x, { x: 860, y: FLOOR, s: 0.9, flip: true }); dog(x, { x: 520, y: FLOOR, s: 0.95, sit: 1, look: 0.8, head: -12, ear: 0.8, eyes: "happy", tail: wag(t), rim: WARM }); }), p: [["YOU", 620, 220, "you", GOLD]], s: [["chime", 0.5, -20]] },
  /* 67 */ { f: (x, t, u, d) => safeStage(x, (x) => { rect(x, 0, FLOOR, 1240, 12, rgba("#f6efe2", 0.25), 6); dog(x, { x: 470, y: 960, s: 1.3, sit: 1, look: 1, ear: 1, eyes: "happy", mouth: "smile", tail: wag(t), rim: WARM }); const k = ramp(u, 2.6, 3.0, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, "M 1180 650 L 1240 680 L 1180 710 Z", "#f6efe2"); }); }), p: [["LIKE", 900, 380, "like", TEAL], ["SUBSCRIBE", 900, 490, "subscribe", RED], ["WATCH NEXT", 1000, 600, "tap", GOLD]], s: [["signal", 2.8, -18]] },
];

// ── timing ──────────────────────────────────────────────────────────────────────────────────────────────────────
const END = SECONDS;
const wordTime = (i, key) => {
  const a = T[i], b = i + 1 < T.length ? T[i + 1] : END;
  const w = WORDS.find(([s, wt]) => wt >= a - 0.05 && wt < b && s.startsWith(key));
  return w ? Math.max(0, w[1] - a) : 0.3;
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
