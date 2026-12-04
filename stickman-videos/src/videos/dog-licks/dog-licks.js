// dog-licks.js — Video 7, "What Does It Actually Mean When Your Dog Licks You?" (Stickman Explainer over the Sollo voiceover at 1.25x).
// 52 shots, each starting on its own words (k). Same dog; faceless humans (owner blue). On-screen numbers only as spoken:
// SIX SUMMERS · 81%. CTAs after the open and at the end (right third clear), pointing to V6.
import { C, E, W, H, STAND, alpha, at, circle, ellipse, figure, finish, glow, layer, lerp, line, linGrad, path, ramp, rect, rgba, text, voidBg, walk, wob } from "../../stickman/kit.js";
import { GOLD, TEAL, RED, ICE, pill, bubble, flatMap, flat } from "../../stickman/broll.js";
import { dog, hallway, livingRoom, brainHead, scent, crossOut, heart, testRoom, bowl, clockFace, particles, OUTFIT, WARM, FLOOR } from "../dog-leave-house/dog.js";
import { WORDS } from "./words.js";

export const FPS = 24;
export const SECONDS = 200.1;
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
const dogRow = (x, n, cx, cy, lit, k = 1, perRow = 8, gap = 150, ds = 0.34) => {
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / perRow), c = i % perRow;
    const cols = Math.min(n - r * perRow, perRow);
    const px = cx - ((cols - 1) * gap) / 2 + c * gap, py = cy + r * gap * 1.27;
    const on = i < lit ? k : 0;
    if (on > 0) glow(x, px, py - 50, 90, GOLD, 0.6 * on);
    dog(x, { x: px, y: py, s: ds, rim: on > 0.5 ? WARM : null, tail: 30, eyes: on > 0.5 ? "happy" : "dot", ...(on > 0.5 ? {} : { color: "#8a8f99", dark: "#5d636b", light: "#b8bec8" }) });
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
      if (!o.noDog) dog(x, { x: 600, y: 690, s: 0.6, lie: 1, chin: 1, eyes: o.eyes ?? "closed", ear: 0.3, tail: 10, flip: true, rim: WARM });
      if (o.extra) o.extra(x);
    },
  });

// ── video 6 props ───────────────────────────────────────────────────────────────────────────────────────────────
const BORDER = { color: "#2b2b2f", dark: "#111114", light: "#f4f4f6" }; // a black-and-white herding type
const HOUND = { color: "#b9824e", dark: "#7a5230", light: "#e6c79c" }; // a lean solitary-hunting type
/** a ribboned fan on a stand at (cx, floor y) */
const fan = (x, t, cx, y = 860, s = 1) =>
  at(x, cx, y, 0, s, s, () => {
    rect(x, -8, -260, 16, 260, "#7a8494", 6);
    ellipse(x, 0, 0, 70, 14, "#5d6675");
    circle(x, 0, -300, 70, "#c9d0db");
    circle(x, 0, -300, 54, "#e9ecf1");
    circle(x, 0, -300, 10, "#7a8494");
    x.save();
    x.lineCap = "round";
    ["#e34a4a", GOLD, TEAL, ICE].forEach((cl, i) => {
      x.strokeStyle = cl;
      x.lineWidth = 9;
      x.beginPath();
      const a = -0.6 + i * 0.4;
      const bx = Math.cos(a) * 60, by = -300 + Math.sin(a) * 60;
      x.moveTo(bx, by);
      for (let k = 1; k <= 8; k++) x.lineTo(bx + k * 22, by + Math.sin(t * 14 + k + i) * 10 + k * 4 * Math.sin(a));
      x.stroke();
    });
    x.restore();
  });
/** a bathroom door seen from the hallway side, closed; a light gap at the bottom */
const bathDoor = (x, cx) => {
  rect(x, cx - 170, 330, 340, 540, "#f2efe8");
  rect(x, cx - 150, 350, 300, 520, "#d9cdb8");
  rect(x, cx - 150, 862, 300, 8, "#fff4d6");
  circle(x, cx - 120, 620, 12, "#b9a37a");
};
const dotLine = (x, x1, y1, x2, y2, u, col = "#ffd9a6") => {
  x.save();
  x.strokeStyle = col;
  x.lineWidth = 7;
  x.setLineDash([14, 12]);
  x.lineDashOffset = -u * 50;
  x.beginPath();
  x.moveTo(x1, y1);
  x.lineTo(x2, y2);
  x.stroke();
  x.restore();
};
const toddler = (x, o = {}) => figure(x, { tone: "hero", hair: "quiff", outfit: { hoodie: "#f4b748", dark: "#d69a30", shade: "#b98428", strings: "#fff" }, y: FLOOR, s: 0.45, rim: WARM, ...o, face: FACELESS });
const parent = (x, o = {}) => figure(x, { tone: "hero", hair: "bun", outfit: { hoodie: "#c76b8a", dark: "#a85872", shade: "#8e4a61", strings: "#f6efe2" }, rim: WARM, y: FLOOR, s: 0.85, ...o, face: FACELESS });
const vet = (x, o = {}) => figure(x, { tone: "hero", hair: "bun", outfit: { hoodie: "#f4f6f9", dark: "#d9dee6", shade: "#c2c8d2", strings: "#9fb8e8" }, rim: null, y: FLOOR, s: 0.9, ...o, face: FACELESS });
const iconPop = (x, u, cx, cy, fn) => { const k = ramp(u, 0, 0.18, E.out); at(x, cx, cy, 0, k, k, fn); };
const homeRooms = (x, t, u) => {
  rect(x, 260, 300, 1400, 560, "#2a3550", 12);
  [560, 960, 1360].forEach((cx, i) => { rect(x, cx - 190, 320, 380, 520, ["#3a4766", "#34405e", "#3a4766"][i], 8); });
  glow(x, 960, 640, 520, "#ffd9a6", 0.35);
};

// ── video 7 props ───────────────────────────────────────────────────────────────────────────────────────────────
const LICK = (x, cx, cy, u) => { for (let i = 0; i < 3; i++) { const a = -0.6 + i * 0.6; line(x, cx + Math.cos(a) * 40, cy + Math.sin(a) * 40, cx + Math.cos(a) * (60 + 10 * Math.sin(u * 12)), cy + Math.sin(a) * (60 + 10 * Math.sin(u * 12)), 6, "#e5707a"); } };
const snow = (x) => {
  x.fillStyle = linGrad(x, 0, -100, 0, 860, [[0, "#cfe3f2"], [1, "#eaf3fa"]]);
  x.fillRect(-400, -200, 2720, 1100);
  path(x, "M -400 700 L 200 520 L 600 640 L 1000 480 L 1500 620 L 2300 500 L 2320 860 L -400 860 Z", "#dfe8f0");
  x.fillStyle = linGrad(x, 0, 860, 0, 1200, [[0, "#f7fbff"], [1, "#e3edf6"]]);
  x.fillRect(-400, 860, 2720, 500);
};
const arctic = (x, t, u, d, fn, s0 = 1.0) => layer(x, { cam: { cx: 960, cy: 560, s: push(u, d, s0) } }, (x) => { snow(x); fn(x); });
const wolf = (x, o) => dog(x, { y: 860, rim: null, ...WOLF, ...o });
const desk = (x, cx) => { rect(x, cx - 260, 640, 520, 26, "#8a6440", 6); rect(x, cx - 240, 666, 22, 200, "#6b4b2f"); rect(x, cx + 218, 666, 22, 200, "#6b4b2f"); rect(x, cx - 120, 540, 200, 100, "#2a3550", 8); rect(x, cx - 110, 550, 180, 80, "#9fb8e8", 4); };
const kitchen = (x) => { rect(x, 900, 560, 900, 310, "#e9e4da", 8); rect(x, 900, 540, 900, 30, "#b9a38a", 6); rect(x, 1000, 200, 300, 220, "#e9e4da", 8); rect(x, 1400, 200, 300, 220, "#e9e4da", 8); };
const salt = (x, cx, cy, s = 1) => at(x, cx, cy, 0, s, s, () => { rect(x, -50, -60, 100, 140, "#f4f6f9", 20); rect(x, -54, -90, 108, 40, "#9aa3b0", 12); for (let i = 0; i < 5; i++) circle(x, -30 + i * 15, -70, 4, "#5d6675"); });
const book = (x, cx, cy) => { rect(x, cx - 70, cy - 50, 140, 100, "#e34a4a", 6); rect(x, cx - 4, cy - 50, 8, 100, "#b83a3a"); };
const moodDog = (x, t, cx, o) => dog(x, { x: cx, y: 820, s: 0.55, rim: WARM, ...o });

// ── the shots (k = the words the shot starts on) ──────────────────────────────────────────────────────────────────
const SH = [
  // COLD OPEN
  /* 1 */ { k: "", f: (x, t, u, d) => couch(x, t, u, d, { noDog: true, cam: { cx: 520, cy: 620, s0: 1.4 }, extra: (x) => { dog(x, { x: 620, y: 690, s: 0.6, flip: true, sit: 0, lie: 0, rim: WARM, mouth: u > 1.2 ? "lick" : "closed", eyes: "closed", tail: wag(t), head: -6 }); if (u > 1.2) LICK(x, 470, 640, u); } }), s: [["swish", 1.2, -22]] },
  /* 2 */ { k: "you laugh", f: (x, t, u, d) => couch(x, t, u, d, { noDog: true, cam: { cx: 520, cy: 600, s0: 1.3 }, extra: (x) => (dog(x, { x: 620, y: 690, s: 0.6, flip: true, rim: WARM, eyes: "happy", tail: wag(t) }), bubble(x, 300, 300, 300, 140, ramp(u, 0.6, 1.0), () => text(x, "OKAY, OKAY", 0, 16, { size: 40, weight: 800, fill: "#2b2f3a", align: "center" }))) }) },
  /* 3 */ { k: "and a minute later it", f: (x, t, u, d) => couch(x, t, u, d, { noDog: true, cam: { cx: 520, cy: 620, s0: 1.4 }, extra: (x) => { dog(x, { x: 620, y: 690, s: 0.6, flip: true, rim: WARM, mouth: "lick", eyes: "closed", tail: wag(t), head: -6 }); LICK(x, 470, 640, u); } }), s: [["swish", 0.3, -22]] },
  /* 4 */ { k: "and somewhere in the back", f: (x, t, u, d) => couch(x, t, u, d, { noDog: true, cam: { cx: 520, cy: 560, s0: 1.3 }, extra: (x) => (dog(x, { x: 620, y: 690, s: 0.6, flip: true, rim: WARM, eyes: "dot", tail: wag(t, 0.4) }), bubble(x, 300, 260, 200, 140, ramp(u, 1.4, 2.0), () => text(x, "?", 0, 30, { size: 90, weight: 800, fill: "#2b2f3a", align: "center" }))) }), p: [["WHAT IS THIS ABOUT?", 1300, 240, "what", GOLD]] },
  /* 5 */ { k: "like and subscribe if", f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1.0, 1.06) } }, (x) => { voidBg(x, "#2f3c5e", 960, 600); pup(x, t, { x: 880, y: 960, s: 1.5, sit: 1, look: 1, ear: 1, eyes: "happy", mouth: "lick", tail: wag(t), happy: true }); }), p: [["LIKE", 1380, 360, "like", TEAL], ["SUBSCRIBE", 1380, 470, "subscribe", RED]], s: [["signal", 2.0, -18]] },
  // THE ASSUMPTIONS
  /* 6 */ { k: "let's start with what", f: (x, t, u, d) => vd(x, t, u, d, (x) => { heart(x, 960, 520, 1.8 * ramp(u, 0.8, 1.2, E.out), "#e34a4a"); }), p: [["A KISS?", 960, 220, "kiss", RED]] },
  /* 7 */ { k: "or you just taste", f: (x, t, u, d) => vd(x, t, u, d, (x) => salt(x, 960, 560, 1.6)), p: [["SALTY?", 960, 220, "salty", RED]] },
  /* 8 */ { k: "neither one is proven", f: (x, t, u, d) => vd(x, t, u, d, (x) => { heart(x, 700, 520, 1.3, "#e34a4a"); salt(x, 1220, 560, 1.2); crossOut(x, 700, 520, 150, ramp(u, 0.3, 0.8)); crossOut(x, 1220, 540, 150, ramp(u, 0.5, 1.0)); }), p: [["NOT PROVEN", 960, 220, "proven", TEAL]] },
  /* 9 */ { k: "but there is a real", f: (x, t, u, d) => vd(x, t, u, d, (x) => { brainHead(x, 960, 560, 1.0, ramp(u, 0.3, 1.5) * 0.7); }), p: [["A REAL CLUE", 960, 220, "clue", GOLD]] },
  // WOLVES
  /* 10 */ { k: "researchers spent", f: (x, t, u, d) => mapPin(x, u, d, -80, 79.5, 8), p: [["SIX SUMMERS", 960, 220, "summers", GOLD], ["ELLESMERE ISLAND", 1180, 360, "ellesmere", GOLD]], s: [["ping", 0.3, -16], ["wind", 0.5, -26, 3]] },
  /* 11 */ { k: "when an adult came", f: (x, t, u, d) => arctic(x, t, u, d, (x) => { wolf(x, { x: lerp(1700, 1250, ramp(u, 0, 1.4)), walk: u < 1.4 ? t * 8 : null, flip: true, s: 0.95 }); for (let i = 0; i < 3; i++) wolf(x, { x: lerp(300 + i * 140, 900 + i * 90, ramp(u, 1.2, 2.6)), walk: t * 12 + i, s: 0.45, eyes: "happy", tail: wag(t + i) }); }) },
  /* 12 */ { k: "that licking is how", f: (x, t, u, d) => arctic(x, t, u, d, (x) => { wolf(x, { x: 1250, flip: true, s: 0.95, head: -8 }); for (let i = 0; i < 3; i++) wolf(x, { x: 960 + i * 50, s: 0.45, jump: 0.5 + 0.3 * Math.sin(u * 9 + i), mouth: "lick", eyes: "closed", tail: wag(t + i) }); }, 1.2), p: [["ASKING FOR FOOD", 960, 220, "ask", GOLD]] },
  /* 13 */ { k: "the pups received", f: (x, t, u, d) => arctic(x, t, u, d, (x) => { for (let i = 0; i < 3; i++) { wolf(x, { x: 820 + i * 160, s: 0.45, look: -0.8, head: 20, eyes: "closed", tail: wag(t + i) }); ellipse(x, 940 + i * 160, 860, 40, 10, "#a5642f"); } wolf(x, { x: 1500, flip: true, s: 0.95 }); }, 1.1), p: [["81%", 960, 220, "81", GOLD]] },
  /* 14 */ { k: "watching the same pack", f: (x, t, u, d) => arctic(x, t, u, d, (x) => { wolf(x, { x: 700, s: 0.9 }); wolf(x, { x: 1300, s: 0.9, flip: true }); }) },
  /* 15 */ { k: "grown wolves also", f: (x, t, u, d) => arctic(x, t, u, d, (x) => { wolf(x, { x: 1300, s: 0.95, flip: true, head: -6 }); wolf(x, { x: lerp(700, 860, ramp(u, 0, 1.2)), s: 0.85, head: -14, jump: 0.3, mouth: u > 1.2 ? "lick" : "closed", eyes: "happy", tail: wag(t) }); }, 1.15), p: [["GREETING", 960, 220, "greeting", TEAL]] },
  /* 16 */ { k: "the one doing the licking", f: (x, t, u, d) => arctic(x, t, u, d, (x) => { wolf(x, { x: 1250, s: 1.1, flip: true }); wolf(x, { x: 860, s: 1.0, head: -16, jump: 0.35 + 0.1 * Math.sin(u * 8), mouth: "lick", eyes: "happy", tail: wag(t) }); }, 1.3) },
  /* 17 */ { k: "he found that this greeting", f: (x, t, u, d) => vd(x, t, u, d, (x) => { [[560, 0], [1360, 1]].forEach(([cx, i]) => { rect(x, cx - 330, 300, 660, 520, "#eaf3fa", 14); wolf(x, { x: cx + 160, y: 760, s: 0.55, flip: true }); wolf(x, { x: cx - 60, y: 760, s: i ? 0.5 : 0.32, head: -14, jump: 0.3, mouth: "lick", eyes: "happy", tail: wag(t) }); text(x, i ? "GREETING" : "FOOD BEGGING", cx, 380, { size: 38, weight: 800, fill: "#2b2f3a", align: "center" }); }); text(x, "=", 960, 600, { size: 120, weight: 800, fill: "#f6efe2", align: "center" }); }), p: [["INDISTINGUISHABLE", 960, 920, "indistinguishable", GOLD]] },
  /* 18 */ { k: "sometimes food followed", f: (x, t, u, d) => arctic(x, t, u, d, (x) => { wolf(x, { x: 1250, s: 0.95, flip: true }); wolf(x, { x: 860, s: 0.85, head: -10, eyes: "happy", tail: wag(t) }); if (u < 1.4) ellipse(x, 1000, 860, 40, 10, "#a5642f"); }), p: [["SOMETIMES FOOD", 760, 220, "food", GOLD], ["SOMETIMES JUST HELLO", 1200, 320, "greeting", TEAL]] },
  /* 19 */ { k: "dogs descended from", f: (x, t, u, d) => vd(x, t, u, d, (x) => { const k = ramp(u, 0.4, 1.6); alpha(x, 1 - k, () => wolf(x, { x: 960, y: 820, s: 1.1, sit: 1 })); alpha(x, k, () => dog(x, { x: 960, y: 820, s: 1.1, sit: 1, rim: WARM, eyes: "happy", tail: wag(t) })); }), p: [["FROM WOLVES", 960, 220, "wolves", TEAL]] },
  /* 20 */ { k: "so one leading idea", f: (x, t, u, d) => couch(x, t, u, d, { noDog: true, cam: { cx: 620, cy: 600, s0: 1.3 }, extra: (x) => { dog(x, { x: 620, y: 690, s: 0.6, flip: true, rim: WARM, mouth: "lick", eyes: "closed", tail: wag(t), head: -6 }); } }), p: [["A LEFTOVER", 1300, 240, "leftover", GOLD]] },
  /* 21 */ { k: "an old flexible way", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pup(x, t, { x: 520, y: 880, s: 0.9, sit: 1, look: 0.6, eyes: "happy", mouth: "lick", tail: wag(t), happy: true }); }), p: [["COME CLOSE", 1250, 300, "come", GOLD], ["I'M FRIENDLY", 1250, 440, "friendly", TEAL], ["PAY ATTENTION TO ME", 1250, 580, "pay", GOLD]] },
  /* 22 */ { k: "that's an explanation", f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["AN EXPLANATION", 960, 440, "explanation", TEAL], ["NOT PROVEN IN PET DOGS", 960, 580, "proven", RED]] },
  /* 23 */ { k: "but it fits the ordinary", f: (x, t, u, d) => couch(x, t, u, d, { cam: { cx: 620, cy: 600, s0: 1.2 } }) },
  /* 24 */ { k: "at the desk", f: (x, t, u, d) => room(x, t, u, d, (x) => { desk(x, 1150); seated(x, owner, 1150 + 120); dog(x, { x: 880, y: 860, s: 0.8, sit: 1, look: 0.6, mouth: u > 0.3 ? "lick" : "closed", rim: WARM, tail: wag(t) }); }) },
  /* 25 */ { k: "in the kitchen", f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 560, s: push(u, d, 1.05) } }, (x) => { testRoom(x); kitchen(x); owner(x, { x: 1150, y: 860, s: 0.8 }); dog(x, { x: 900, y: 860, s: 0.8, jump: 0.3, mouth: "lick", eyes: "happy", rim: WARM, tail: wag(t) }); }) },
  /* 26 */ { k: "the lick lands on you", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pup(x, t, { x: 900, y: 880, s: 1.1, sit: 1, look: 0.7, ear: 0.9, eyes: "wide", tail: wag(t, 0.6) }); alpha(x, ramp(u, 1.0, 1.4), () => text(x, "?", 1160, 440, { size: 140, weight: 800, fill: GOLD, align: "center" })); }), p: [["THEY WAIT", 960, 220, "wait", GOLD]] },
  // AFFECTION / REQUEST
  /* 27 */ { k: "so is it just affection", f: (x, t, u, d) => vd(x, t, u, d, (x) => heart(x, 960, 540, 1.6, "#e34a4a")), p: [["JUST AFFECTION?", 960, 220, "affection", RED]] },
  /* 28 */ { k: "the affection can be real", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 620, 360, "#ffd9a6", 0.5); owner(x, { x: 1100, y: 880, s: 0.85, flip: true, pose: KNEEL }); dog(x, { x: 860, y: 880, s: 0.75, rim: WARM, mouth: "lick", eyes: "closed", tail: wag(t) }); }), p: [["CONTACT", 960, 200, "contact", GOLD]] },
  /* 29 */ { k: "it can also be a request", f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["A REQUEST", 960, 520, "request", GOLD]] },
  /* 30 */ { k: "you laugh you say", f: (x, t, u, d) => couch(x, t, u, d, { noDog: true, cam: { cx: 620, cy: 600, s0: 1.3 }, extra: (x) => { bubble(x, 300, 300, 240, 140, ramp(u, 0.6, 0.9), () => heart(x, 0, 10, 0.7, "#e34a4a")); dog(x, { x: 620, y: 690, s: 0.6, flip: true, rim: WARM, eyes: "happy", tail: wag(t) }); } }) },
  /* 31 */ { k: "and a minute later the tongue", f: (x, t, u, d) => couch(x, t, u, d, { noDog: true, cam: { cx: 520, cy: 620, s0: 1.4 }, extra: (x) => { dog(x, { x: 620, y: 690, s: 0.6, flip: true, rim: WARM, mouth: "lick", eyes: "closed", tail: wag(t), head: -6 }); LICK(x, 470, 640, u); } }), s: [["swish", 0.3, -22]] },
  /* 32 */ { k: "if a lick gets a response", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 700, y: 860, s: 0.85, sit: 1, look: 0.7, mouth: "lick", eyes: "happy", rim: WARM, tail: wag(t) }); owner(x, { x: 1240, y: 860, s: 0.85, flip: true }); loopArrows(x, t, 980, 560, 380, 220, ramp(u, 0.2, 0.8)); }), p: [["IT GETS REPEATED", 960, 200, "repeated", GOLD]] },
  /* 33 */ { k: "that doesn't make it fake", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 300, "#ffd9a6", 0.4); pup(x, t, { x: 900, y: 880, s: 1.0, sit: 1, look: 0.6, eyes: "happy", tail: wag(t), happy: true }); }), p: [["NOT FAKE", 960, 200, "fake", GOLD], ["LEARNED", 960, 320, "learned", TEAL]] },
  /* 34 */ { k: "none of that requires", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pill(x, "SECRET CODE", 960, 540, 1, { accent: RED, size: 56 }); crossOut(x, 960, 540, 220, ramp(u, 0.6, 1.2)); }) },
  /* 35 */ { k: "most licking is just", f: (x, t, u, d) => vd(x, t, u, d, (x) => { const k = ramp(u, 0, d, E.linear); circle(x, lerp(300, 1620, k), 260 - Math.sin(k * Math.PI) * 120, 50, "#ffd25a"); dog(x, { x: 700, y: 860, s: 0.85, sit: 1, look: 0.7, eyes: "happy", rim: WARM, tail: wag(t) }); owner(x, { x: 1240, y: 860, s: 0.85, flip: true }); loopArrows(x, t, 980, 600, 380, 200, 0.8); }), p: [["A QUIET LOOP", 960, 200, "loop", GOLD]] },
  // READING THE MOMENT
  /* 36 */ { k: "to work out what", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 600, 420, "#9fb8e8", 0.3 + 0.2 * Math.sin(u * 3)); pup(x, t, { x: 900, y: 880, s: 1.1, sit: 1, look: 0.4, ear: 0.8, tail: wag(t, 0.5) }); }), p: [["LOOK AT THE WHOLE DOG", 960, 200, "whole", GOLD]] },
  /* 37 */ { k: "did you just sit down", f: (x, t, u, d) => couch(x, t, u, d, { cam: { cx: 620, cy: 600, s0: 1.2 } }), p: [["JUST SAT DOWN?", 1300, 240, "sit", TEAL]] },
  /* 38 */ { k: "did you stop paying", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 860, sit: 1, look: 0.6, ear: 0.9, eyes: "dot", tail: wag(t, 0.3) }, extra: (x) => { owner(x, { x: 1150, flip: true, pose: pose({ armR: [80, 60] }) }); rect(x, 1050, 470, 50, 80, "#1a1d24", 8); rect(x, 1056, 478, 38, 64, "#9fb8e8", 4); } }), p: [["STOPPED PAYING ATTENTION?", 960, 220, "stop", TEAL]] },
  /* 39 */ { k: "did they just get a pat", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 860, sit: 1, look: 0.6, ear: 0.9, eyes: "happy", tail: wag(t), happy: true }, extra: (x) => owner(x, { x: 1120, flip: true, pose: KNEEL }) }), p: [["A PAT LAST TIME?", 960, 220, "pat", TEAL]] },
  /* 40 */ { k: "a lick when you sit", f: (x, t, u, d) => couch(x, t, u, d, { noDog: true, cam: { cx: 620, cy: 600, s0: 1.3 }, extra: (x) => dog(x, { x: 620, y: 690, s: 0.6, flip: true, rim: WARM, mouth: "lick", eyes: "happy", tail: wag(t) }) }), p: [["A GREETING", 1300, 240, "greeting", GOLD]] },
  /* 41 */ { k: "a lick while you're", f: (x, t, u, d) => couch(x, t, u, d, { noDog: true, cam: { cx: 620, cy: 600, s0: 1.3 }, extra: (x) => { book(x, 470, 560); dog(x, { x: 620, y: 690, s: 0.6, flip: true, rim: WARM, mouth: "lick", eyes: "dot", ear: 0.9, tail: wag(t, 0.6) }); } }), p: [["A BID FOR YOUR HANDS", 1300, 240, "bid", GOLD]] },
  /* 42 */ { k: "same behavior", f: (x, t, u, d) => vd(x, t, u, d, (x) => { [[560, 0], [1360, 1]].forEach(([cx, i]) => { rect(x, cx - 330, 300, 660, 520, "#d7dbe2", 14); seated(x, owner, cx + 140, 780, { s: 0.55 }); if (i) book(x, cx + 60, 560); dog(x, { x: cx - 120, y: 780, s: 0.5, rim: WARM, mouth: "lick", eyes: i ? "dot" : "happy", tail: wag(t) }); }); }), p: [["SAME BEHAVIOR", 560, 220, "same", TEAL], ["DIFFERENT MOMENT", 1360, 220, "different", GOLD]] },
  /* 43 */ { k: "the useful part", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pup(x, t, { x: 900, y: 880, s: 1.0, sit: 1, look: 0.5, eyes: "happy", mouth: "lick", tail: wag(t) }); }), p: [["NOT WHERE IT LANDS", 960, 200, "decoding", RED], ["WHAT ELSE IS HAPPENING", 960, 320, "noticing", GOLD]] },
  /* 44 */ { k: "are they relaxed", f: (x, t, u, d) => vd(x, t, u, d, (x) => { moodDog(x, t, 560, { lie: 1, chin: 1, eyes: "closed", tail: 10 }); moodDog(x, t, 960, { jump: 0.5 + 0.2 * Math.sin(u * 10), eyes: "happy", tail: wag(t) }); moodDog(x, t, 1360, { sit: 1, look: 0.8, eyes: "wide", mouth: "lick", tail: wag(t, 0.5) }); }), p: [["RELAXED", 560, 600, "relaxed", TEAL], ["EXCITED", 960, 600, "excited", GOLD], ["LOOKING AT YOU", 1360, 600, "looking", GOLD]] },
  /* 45 */ { k: "your dog is rarely", f: (x, t, u, d) => vd(x, t, u, d, (x) => pup(x, t, { x: 900, y: 880, s: 1.1, sit: 1, look: 0.6, eyes: "happy", tail: wag(t), happy: true })), p: [["MORE THAN ONE MESSAGE", 960, 200, "one", GOLD]] },
  /* 46 */ { k: "if licking turns into", f: (x, t, u, d) => room(x, t, u, d, (x) => { dog(x, { x: 900, y: 860, s: 0.85, look: -1, head: 24, mouth: "lick", eyes: "closed", rim: WARM, tail: 0 }); for (let i = 0; i < 4; i++) ellipse(x, 1060 + i * 40, 862, 30, 6, rgba("#9fb8e8", 0.6)); }), p: [["CONSTANT?", 760, 220, "constant", RED], ["SUDDEN CHANGE?", 1200, 320, "suddenly", RED]] },
  /* 47 */ { k: "mention it to your vet", f: (x, t, u, d) => room(x, t, u, d, (x) => { vet(x, { x: 1150, y: 860, flip: true, pose: pose({ armR: [60, 20] }) }); rect(x, 1040, 560, 70, 90, "#8a6440", 6); rect(x, 1048, 570, 54, 72, "#f6efe2", 4); dog(x, { x: 800, y: 860, s: 0.8, sit: 1, rim: WARM, eyes: "dot", tail: 10 }); owner(x, { x: 560, y: 860, s: 0.8 }); }), p: [["ASK YOUR VET", 960, 200, "vet", TEAL]] },
  // CLOSE
  /* 48 */ { k: "so when your dog licks", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pill(x, "ONE ANSWER", 960, 540, 1, { accent: RED, size: 56 }); crossOut(x, 960, 540, 200, ramp(u, 1.0, 1.6)); }), p: [["NOT A CODE", 960, 220, "code", TEAL]] },
  /* 49 */ { k: "it means they want", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 400, "#ffd9a6", 0.4); owner(x, { x: 1120, y: 880, s: 0.85, flip: true, pose: KNEEL }); dog(x, { x: 880, y: 880, s: 0.75, rim: WARM, mouth: "lick", eyes: "happy", tail: wag(t) }); }), p: [["CONTACT", 480, 300, "contact", GOLD], ["A GREETING", 480, 420, "greeting", TEAL], ["CLOSENESS", 1450, 300, "closeness", GOLD], ["YOUR ATTENTION", 1450, 420, "attention", TEAL]] },
  /* 50 */ { k: "you are the person", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 1100, 640, 420, "#ffd9a6", 0.6); owner(x, { x: 1100, y: 880, s: 0.85, flip: true }); pup(x, t, { x: 860, y: 880, s: 0.75, sit: 1, look: 0.6, eyes: "happy", tail: wag(t), happy: true }); }, "#1b2236"), p: [["THEY COME TO YOU", 960, 200, "person", GOLD]] },
  // ── from here the right third (x > 1280) stays empty: YouTube end-screen area ──
  /* 51 */ { k: "and most days", f: (x, t, u, d) => safeStage(x, (x) => { rect(x, 0, FLOOR, 1240, 12, rgba("#f6efe2", 0.2), 6); glow(x, 620, 620, 380, "#ffd9a6", 0.35); owner(x, { x: 860, y: FLOOR, s: 0.9, flip: true }); dog(x, { x: 620, y: FLOOR, s: 0.8, lie: 1, chin: 1, eyes: "closed", ear: 0.3, tail: wag(t, 0.3), rim: WARM }); }), p: [["THAT'S ALL IT HAS TO BE", 620, 220, "all", GOLD]], s: [["chime", 0.6, -20]] },
  /* 52 */ { k: "like and subscribe so", f: (x, t, u, d) => safeStage(x, (x) => { rect(x, 0, FLOOR, 1240, 12, rgba("#f6efe2", 0.25), 6); dog(x, { x: 470, y: 960, s: 1.3, sit: 1, look: 1, ear: 1, eyes: "happy", mouth: "smile", tail: wag(t), rim: WARM }); const k = ramp(u, 2.9, 3.3, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, "M 1180 650 L 1240 680 L 1180 710 Z", "#f6efe2"); }); }), p: [["LIKE", 900, 380, "like", TEAL], ["SUBSCRIBE", 900, 490, "subscribe", RED], ["WATCH NEXT", 1000, 600, "tap", GOLD]], s: [["signal", 3.1, -18]] },
];

// ── timing: each shot starts just before its words ─────────────────────────────────────────────────────────────
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9%']/g, "");
const findPhrase = (ph, from) => {
  const ws = ph.split(/\s+/).map(norm).filter(Boolean);
  for (let i = from; i < WORDS.length; i++) {
    let ok = true;
    for (let k = 0; k < ws.length; k++) if (!WORDS[i + k] || norm(WORDS[i + k][0]) !== ws[k]) { ok = false; break; }
    if (ok) return i;
  }
  throw new Error(`shot words not found after word ${from}: "${ph}"`);
};
let _wi = 0;
export const T = SH.map((s, i) => {
  if (i === 0) return 0;
  _wi = findPhrase(s.k, _wi);
  return +Math.max(0, WORDS[_wi][1] - 0.08).toFixed(2);
});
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
