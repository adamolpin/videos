// dog-five-things.js — Video 9, "5 Things Dogs Love That Owners Rarely Do" (Stickman Explainer over the Sollo voiceover at 1.25x).
// 54 shots, each starting on its own words (k). Same dog; faceless humans. On-screen numbers only as spoken:
// 1–5 (the five things) · 8 SESSIONS · 30 MINUTES · THREE DOGS · 50 DOGS · 3 MINUTES · 12 BEAGLES · 92 DOGS. CTAs open/end (V2).
import { C, E, W, H, STAND, alpha, at, circle, ellipse, figure, finish, glow, layer, lerp, line, linGrad, path, ramp, rect, rgba, text, voidBg, walk, wob } from "../../stickman/kit.js";
import { GOLD, TEAL, RED, ICE, pill, bubble, flatMap, flat } from "../../stickman/broll.js";
import { dog, hallway, livingRoom, brainHead, scent, crossOut, heart, testRoom, bowl, clockFace, particles, OUTFIT, WARM, FLOOR } from "../dog-leave-house/dog.js";
import { WORDS } from "./words.js";

export const FPS = 24;
export const SECONDS = 228.5;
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

// ── video 9 props ───────────────────────────────────────────────────────────────────────────────────────────────
const desk = (x, cx) => { rect(x, cx - 260, 640, 520, 26, "#8a6440", 6); rect(x, cx - 240, 666, 22, 200, "#6b4b2f"); rect(x, cx + 218, 666, 22, 200, "#6b4b2f"); rect(x, cx - 120, 540, 200, 100, "#2a3550", 8); rect(x, cx - 110, 550, 180, 80, "#9fb8e8", 4); };
const treat = (x, cx, cy, s = 1) => at(x, cx, cy, 0, s, s, () => { ellipse(x, 0, 0, 30, 16, "#a5642f"); circle(x, -26, -8, 12, "#a5642f"); circle(x, -26, 8, 12, "#a5642f"); circle(x, 26, -8, 12, "#a5642f"); circle(x, 26, 8, 12, "#a5642f"); });
const phone = (x, cx, cy, s = 1) => at(x, cx, cy, 0, s, s, () => { glow(x, 0, 0, 80, "#9fb8e8", 0.5); rect(x, -24, -40, 48, 80, "#1a1d24", 8); rect(x, -19, -34, 38, 66, "#9fb8e8", 4); });
const numPill = (n, str) => `${n} · ${str}`;
const hand = (x, cx, cy, s = 1, glowK = 0) => at(x, cx, cy, 0, s, s, () => { if (glowK) glow(x, 0, 0, 160, GOLD, 0.6 * glowK); ellipse(x, 0, 0, 60, 40, C.ink); for (let i = 0; i < 4; i++) ellipse(x, -40 + i * 26, -40, 10, 26, C.ink); rect(x, 40, -20, 120, 40, "#2f6fe0", 12); });
const kennel = (x) => { rect(x, 380, 300, 1160, 560, "#c9ced6", 10); for (let i = 0; i < 12; i++) rect(x, 400 + i * 96, 300, 10, 560, "#9aa3b0"); };
const button = (x, cx, cy, on) => { rect(x, cx - 50, cy - 20, 100, 40, "#5d6675", 10); circle(x, cx, cy - 26, 26, on ? "#3aa35a" : "#e34a4a"); };
const lever = (x, cx, cy, k) => { rect(x, cx - 70, cy - 60, 140, 120, "#9aa3b0", 12); at(x, cx, cy - 60, -30 + 50 * k, 1, 1, () => rect(x, -6, -90, 12, 90, "#5d6675", 6)); circle(x, cx, cy - 60, 14, "#5d6675"); };
const panel3 = (x, labels, fn) => labels.forEach((lab, i) => { const cx = 420 + i * 540; rect(x, cx - 240, 320, 480, 480, "#d7dbe2", 14); text(x, lab, cx, 380, { size: 34, weight: 800, fill: "#2b2f3a", align: "center" }); fn(x, cx, i); });

// ── the shots (k = the words the shot starts on) ──────────────────────────────────────────────────────────────────
const SH = [
  // COLD OPEN
  /* 1 */ { k: "", f: (x, t, u, d) => couch(x, t, u, d, { noDog: true, cam: { cx: 760, cy: 600, s0: 1.15 }, extra: (x) => { phone(x, 470, 560, 1); bubble(x, 300, 300, 300, 140, ramp(u, 0.3, 0.7), () => text(x, "IN A MINUTE", 0, 16, { size: 40, weight: 800, fill: "#2b2f3a", align: "center" })); dog(x, { x: 1150, y: FLOOR, s: 0.8, lie: 1, chin: 0, look: 0.4, ear: 0.8, eyes: "dot", rim: WARM, tail: 10, flip: true }); } }) },
  /* 2 */ { k: "you're answering", f: (x, t, u, d) => couch(x, t, u, d, { noDog: true, cam: { cx: 520, cy: 560, s0: 1.5 }, extra: (x) => phone(x, 470, 560, 1.2) }) },
  /* 3 */ { k: "your dog lies nearby", f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 1000, cy: 640, s0: 1.4 }, dog: { x: 1150, lie: 1, chin: 0, look: 0.6, ear: 0.9, eyes: "dot", flip: true, tail: 10 } }) },
  /* 4 */ { k: "and the minute turns", f: (x, t, u, d) => vd(x, t, u, d, (x) => clockFace(x, 960, 540, 200, 0, ramp(u, 0, d, E.linear) * 60)), p: [["AN HOUR", 960, 860, "hour", RED]], s: [["timer", 0.2, -20]] },
  /* 5 */ { k: "you feed them", f: (x, t, u, d) => vd(x, t, u, d, (x) => { const k = (i) => ramp(u, 0.3 + i * 0.5, 0.5 + i * 0.5, E.out); at(x, 560, 560, 0, k(0), k(0), () => bowl(x, 0, 40, 1)); at(x, 960, 560, 0, k(1), k(1), () => { x.save(); x.strokeStyle = "#e34a4a"; x.lineWidth = 12; x.beginPath(); x.arc(0, 0, 60, 0, Math.PI * 1.6); x.stroke(); x.restore(); }); at(x, 1360, 560, 0, k(2), k(2), () => { rect(x, -60, -20, 120, 40, "#e34a4a", 8); rect(x, -20, -60, 40, 120, "#e34a4a", 8); }); }), p: [["FEED · WALK · VET", 960, 220, "feed", TEAL]] },
  /* 6 */ { k: "so what could you", f: (x, t, u, d) => vd(x, t, u, d, (x) => pup(x, t, { x: 900, y: 880, s: 1.1, sit: 1, look: 0.6, ear: 0.9, eyes: "dot", tail: wag(t, 0.4) })), p: [["WHAT ARE YOU MISSING?", 960, 220, "missing", GOLD]] },
  /* 7 */ { k: "like and subscribe if", f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1.0, 1.06) } }, (x) => { voidBg(x, "#2f3c5e", 960, 600); pup(x, t, { x: 880, y: 960, s: 1.5, sit: 1, look: 1, ear: 1, eyes: "dot", tail: wag(t), happy: true }); }), p: [["LIKE", 1380, 360, "like", TEAL], ["SUBSCRIBE", 1380, 470, "subscribe", RED]], s: [["signal", 2.0, -18]] },
  /* 8 */ { k: "let's start with a simple", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 300, "#ffd9a6", 0.4); heart(x, 960, 540, 1.6, "#e34a4a"); }), p: [["COSTS ALMOST NOTHING", 960, 220, "cost", GOLD]] },
  /* 9 */ { k: "and there is real research", f: (x, t, u, d) => vd(x, t, u, d, (x) => brainHead(x, 960, 560, 1.0, ramp(u, 0.2, 1.4) * 0.7)), p: [["REAL RESEARCH", 960, 220, "research", GOLD]] },
  // 1 · ATTENTION WITH YOUR HANDS
  /* 10 */ { k: "the first is real", f: (x, t, u, d) => vd(x, t, u, d, (x) => hand(x, 900, 560, 1.4, ramp(u, 0.4, 1.0))), p: [[numPill(1, "REAL ATTENTION, WITH YOUR HANDS"), 960, 220, "first", GOLD]] },
  /* 11 */ { k: "researchers at the university", f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1, 1.05) } }, (x) => { const v = { lon: -97, lat: 33, k: 9 }; flatMap(x, v); [[-82.3, 29.65], [-111.9, 33.42]].forEach(([lo, la], i) => { const [px, py] = flat(lo, la, v); const kk = ramp(u, 0.3 + i * 0.8, 0.7 + i * 0.8, E.out); glow(x, px, py, 80 * kk, GOLD, 0.6); circle(x, px, py, 16 * kk, GOLD); }); }), p: [["FLORIDA", 1250, 360, "florida", GOLD], ["ARIZONA STATE", 640, 300, "arizona", GOLD]], s: [["ping", 0.3, -16]] },
  /* 12 */ { k: "shelter dogs and pet", f: (x, t, u, d) => vd(x, t, u, d, (x) => { [BORDER, {}, HOUND, TERRIER].forEach((c, i) => dog(x, { x: 460 + i * 330, y: 820, s: 0.55, sit: 1, rim: WARM, tail: wag(t + i), ...c })); }), p: [["SHELTER & PET DOGS", 960, 220, "shelter", TEAL]] },
  /* 13 */ { k: "across every group", f: (x, t, u, d) => vd(x, t, u, d, (x) => { const k = ramp(u, 0.4, 1.8, E.inOut); hand(x, 560, 520, 1.1, k); bubble(x, 1360, 520, 260, 150, 1, () => text(x, "GOOD DOG!", 0, 16, { size: 38, weight: 800, fill: "#2b2f3a", align: "center" })); dog(x, { x: lerp(960, 700, k), y: 860, s: 0.75, walk: k > 0 && k < 1 ? t * 9 : null, flip: true, rim: WARM, eyes: "happy", tail: wag(t) }); }), p: [["THEY CHOSE PETTING", 960, 220, "chose", GOLD]] },
  /* 14 */ { k: "they also spent", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 360, "#ffd9a6", 0.45); owner(x, { x: 1100, y: 880, s: 0.85, flip: true, pose: KNEEL }); dog(x, { x: 860, y: 880, s: 0.75, sit: 1, rim: WARM, eyes: "closed", mouth: "smile", tail: wag(t) }); }), p: [["STAYED CLOSER", 960, 200, "near", GOLD]] },
  /* 15 */ { k: "voice praise on its own", f: (x, t, u, d) => vd(x, t, u, d, (x) => { bubble(x, 1200, 440, 260, 150, 1, () => text(x, "GOOD DOG!", 0, 16, { size: 38, weight: 800, fill: "#2b2f3a", align: "center" })); owner(x, { x: 1300, y: 880, s: 0.85, flip: true }); dog(x, { x: 640, y: 880, s: 0.75, lie: 1, chin: 1, rim: null, eyes: "dot", tail: 10 }); }), p: [["PRAISE ALONE: LITTLE PULL", 960, 200, "voice", TEAL]] },
  /* 16 */ { k: "and across eight", f: (x, t, u, d) => vd(x, t, u, d, (x) => { for (let i = 0; i < 8; i++) { const k = ramp(u, 0.3 + i * 0.12, 0.45 + i * 0.12, E.out); if (k > 0) hand(x, 330 + i * 180, 560, 0.5 * k, 1); } }), p: [["8 SESSIONS", 760, 220, "eight", GOLD], ["NEVER TIRED OF IT", 1200, 320, "tired", TEAL]] },
  /* 17 */ { k: "that doesn't mean words", f: (x, t, u, d) => vd(x, t, u, d, (x) => { bubble(x, 660, 520, 220, 130, 1, () => heart(x, 0, 6, 0.6, "#e34a4a")); text(x, "+", 960, 560, { size: 120, weight: 800, fill: "#f6efe2", align: "center" }); hand(x, 1260, 540, 1.1, 0.8); }), p: [["WORDS COUNT TOO", 960, 220, "words", TEAL], ["TOUCH SAYS MORE", 960, 860, "touch", GOLD]] },
  // 2 · SITTING WITH THEM
  /* 18 */ { k: "the second is sitting", f: (x, t, u, d) => couch(x, t, u, d, { cam: { cx: 620, cy: 600, s0: 1.25 } }), p: [[numPill(2, "SITTING WITH THEM"), 1250, 240, "second", GOLD]] },
  /* 19 */ { k: "in a study of shelter", f: (x, t, u, d) => vd(x, t, u, d, (x) => { kennel(x); dog(x, { x: 960, y: 860, s: 0.8, sit: 1, rim: WARM, eyes: "dot", ear: 0.3, tail: 0 }); clockFace(x, 1600, 280, 90, 0, ramp(u, 0, d, E.linear) * 30); }), p: [["30 MINUTES", 1600, 440, "30", GOLD]] },
  /* 20 */ { k: "one group got", f: (x, t, u, d) => vd(x, t, u, d, (x) => panel3(x, ["JUST SAT", "PETTED", "PLAYED"], (x, cx, i) => { if (i === 0) seated(x, owner, cx + 90, 760, { s: 0.45 }); else owner(x, { x: cx + 100, y: 760, s: 0.45, flip: true, pose: i === 1 ? KNEEL : pose({ armR: [120, 30] }) }); dog(x, { x: cx - 100, y: 760, s: 0.4, rim: WARM, sit: i === 0 ? 1 : 0, jump: i === 2 ? 0.4 : 0, eyes: "happy", tail: wag(t) }); if (i === 2) circle(x, cx - 10, 640 - 40 * Math.abs(Math.sin(u * 4)), 16, "#e34a4a"); })) },
  /* 21 */ { k: "in all three groups", f: (x, t, u, d) => vd(x, t, u, d, (x) => panel3(x, ["JUST SAT", "PETTED", "PLAYED"], (x, cx) => { glow(x, cx, 600, 200 * ramp(u, 0.3, 1.2), "#9fd8b0", 0.6); dog(x, { x: cx, y: 760, s: 0.45, lie: 1, chin: 1, rim: WARM, eyes: "closed", tail: 10 }); })), p: [["STRESS HORMONE DROPPED", 960, 900, "stress", GOLD]] },
  /* 22 */ { k: "it didn't in the control", f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 720, 320, 480, 480, "#9aa3b0", 14); text(x, "NO ONE", 960, 380, { size: 34, weight: 800, fill: "#2b2f3a", align: "center" }); dog(x, { x: 960, y: 760, s: 0.45, sit: 1, rim: null, eyes: "sad", ear: 0.2, tail: 0 }); }), p: [["NOT IN THE CONTROLS", 960, 220, "control", TEAL]] },
  /* 23 */ { k: "a person who simply", f: (x, t, u, d) => room(x, t, u, d, (x) => { chair(x, 1250, 860, 0.8); seated(x, owner, 1250); dog(x, { x: 960, y: 860, s: 0.8, lie: 1, chin: 1, rim: WARM, eyes: "closed", tail: wag(t, 0.3) }); }), p: [["SITTING COUNTED", 960, 200, "counted", GOLD]] },
  /* 24 */ { k: "another study points", f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["ANOTHER STUDY", 960, 520, "another", TEAL]] },
  /* 25 */ { k: "dogs learned to press", f: (x, t, u, d) => room(x, t, u, d, (x) => { const on = Math.floor(u / 1.2) % 2; button(x, 1200, 860, on); dog(x, { x: 1000, y: 860, s: 0.8, look: -0.4, head: on ? 18 : 0, rim: WARM, eyes: "dot", tail: wag(t, 0.5) }); }), p: [["A BUTTON TO VISIT THE OWNER", 960, 200, "press", GOLD]], s: [["ui", 1.2, -20]] },
  /* 26 */ { k: "then the owner came", f: (x, t, u, d) => room(x, t, u, d, (x) => { desk(x, 1250); seated(x, owner, 1370); button(x, 520, 860, 0); dog(x, { x: 900, y: 860, s: 0.8, lie: 1, chin: 1, rim: WARM, eyes: "closed", tail: 10 }); }), p: [["OWNER WORKING, IGNORING THEM", 960, 200, "ignoring", TEAL]] },
  /* 27 */ { k: "most of the time all", f: (x, t, u, d) => vd(x, t, u, d, (x) => { for (let i = 0; i < 3; i++) { glow(x, 560 + i * 400, 700, 160, "#ffd9a6", 0.35); dog(x, { x: 560 + i * 400, y: 820, s: 0.55, lie: 1, chin: 1, rim: WARM, eyes: "closed", tail: 10 }); } }), p: [["THEY STAYED PUT", 960, 220, "stayed", GOLD]] },
  /* 28 */ { k: "that was only three", f: (x, t, u, d) => vd(x, t, u, d, (x) => { for (let i = 0; i < 3; i++) dog(x, { x: 760 + i * 200, y: 760, s: 0.4, sit: 1, rim: WARM, tail: 20 }); }), p: [["ONLY THREE DOGS", 960, 220, "three", TEAL], ["YOUR COMPANY COUNTS", 960, 860, "company", GOLD]] },
  // 3 · PLAY
  /* 29 */ { k: "the third is getting", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 820, jump: 0.4 + 0.3 * Math.sin(u * 6), eyes: "happy", mouth: "smile", tail: wag(t), happy: true }, extra: (x) => owner(x, { x: 1100, flip: true, pose: KNEEL }) }), p: [[numPill(3, "PLAY ON THE FLOOR"), 960, 220, "third", GOLD]] },
  /* 30 */ { k: "in that same shelter", f: (x, t, u, d) => vd(x, t, u, d, (x) => { kennel(x); glow(x, 960, 640, 260 * ramp(u, 0.4, 1.4), "#9fd8b0", 0.6); owner(x, { x: 1120, y: 860, s: 0.8, flip: true, pose: KNEEL }); dog(x, { x: 860, y: 860, s: 0.75, jump: 0.4 + 0.3 * Math.sin(u * 6), rim: WARM, eyes: "happy", tail: wag(t) }); }), p: [["PLAY: STRESS DROPPED TOO", 960, 200, "play", GOLD]] },
  /* 31 */ { k: "and researchers in england", f: (x, t, u, d) => (u < 1.4 ? mapPin(x, u, d, -1.5, 52.6, 22) : vd(x, t, u, d, (x) => dogRow(x, 50, 960, 430, 50, ramp(u, 1.5, 2.8), 13, 120, 0.26))), p: [["ENGLAND", 1180, 360, "england", GOLD], ["50 DOGS", 760, 220, "50", GOLD], ["3 MINUTES", 1180, 220, "minutes", TEAL]], s: [["ping", 0.3, -16]] },
  /* 32 */ { k: "dogs that played", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 880, jump: 0.5 + 0.3 * Math.sin(u * 8), eyes: "happy", mouth: "smile", tail: wag(t), happy: true }, extra: (x) => owner(x, { x: 1080, flip: true, pose: pose({ ...KNEEL, armR: [100, 30], armL: [90, 40] }) }) }), p: [["ROUGH-AND-TUMBLE", 960, 220, "rough", GOLD], ["LOWER SEPARATION-RELATED BEHAVIOR", 960, 330, "separation", TEAL]] },
  /* 33 */ { k: "that's a link", f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["A LINK, NOT PROOF", 960, 520, "link", TEAL]] },
  /* 34 */ { k: "and no study has", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 960, y: 880, s: 0.85, pose: SEAT }); }), p: [["THE FLOOR PART: UNTESTED", 960, 220, "study", TEAL]] },
  /* 35 */ { k: "but it's a good reason", f: (x, t, u, d) => vd(x, t, u, d, (x) => { phone(x, 960, 540, 2.2); crossOut(x, 960, 540, 160, ramp(u, 0.6, 1.2)); }), p: [["PUT THE PHONE DOWN", 960, 220, "phone", GOLD]] },
  // 4 · SOMETHING TO FIGURE OUT
  /* 36 */ { k: "the fourth is giving", f: (x, t, u, d) => room(x, t, u, d, (x) => { puzzle(x, 960, 860, Math.floor(u / 1.0) % 2 ? 0.5 : 0); dog(x, { x: 700, y: 860, s: 0.85, look: -0.6, head: 16, ear: 0.9, eyes: "wide", rim: WARM, tail: wag(t, 0.7) }); }), p: [[numPill(4, "SOMETHING TO FIGURE OUT"), 960, 200, "fourth", GOLD]] },
  /* 37 */ { k: "researchers in sweden", f: (x, t, u, d) => (u < 1.4 ? mapPin(x, u, d, 18.07, 59.33, 18) : vd(x, t, u, d, (x) => { for (let i = 0; i < 12; i++) dog(x, { x: 330 + (i % 6) * 250, y: 520 + Math.floor(i / 6) * 260, s: 0.4, rim: WARM, tail: 30, color: "#c98b4a", dark: "#2b2b2f", light: "#f4f4f6" }); })), p: [["SWEDEN", 1180, 360, "sweden", GOLD], ["12 BEAGLES", 960, 220, "12", GOLD]], s: [["ping", 0.3, -16]] },
  /* 38 */ { k: "food contact with", f: (x, t, u, d) => vd(x, t, u, d, (x) => { const k = (i) => ramp(u, 0.2 + i * 0.6, 0.4 + i * 0.6, E.out); at(x, 560, 560, 0, k(0), k(0), () => bowl(x, 0, 40, 1)); at(x, 960, 560, 0, k(1), k(1), () => hand(x, 0, 0, 1)); at(x, 1360, 600, 0, k(2), k(2), () => dog(x, { x: 0, y: 100, s: 0.5, rim: null, tail: 30 })); }), p: [["FOOD · A PERSON · ANOTHER DOG", 960, 220, "food", TEAL]] },
  /* 39 */ { k: "in one setup", f: (x, t, u, d) => room(x, t, u, d, (x) => { const k = ramp(u, 0.8, 1.2); lever(x, 1100, 860, k); dog(x, { x: 880, y: 860, s: 0.85, jump: 0.25 * k, rim: WARM, eyes: "wide", tail: wag(t) }); if (u > 1.3) bowl(x, 1400, 860, 1); }), p: [["THEIR ACTION MADE IT HAPPEN", 960, 200, "action", GOLD]], s: [["ui", 1.0, -20]] },
  /* 40 */ { k: "in the other the same", f: (x, t, u, d) => room(x, t, u, d, (x) => { lever(x, 1100, 860, 0); dog(x, { x: 880, y: 860, s: 0.85, sit: 1, rim: WARM, eyes: "dot", tail: 10 }); clockFace(x, 1500, 400, 80, 0, ramp(u, 0, d, E.linear) * 40); if (u > d - 1.2) bowl(x, 1400, 860, 1); }), p: [["IT JUST ARRIVED, ON A DELAY", 960, 200, "delay", TEAL]] },
  /* 41 */ { k: "when the dogs could make", f: (x, t, u, d) => room(x, t, u, d, (x) => { lever(x, 1100, 860, 1); bowl(x, 1400, 860, 1); dog(x, { x: 880, y: 860, s: 0.85, jump: 0.4 + 0.3 * Math.sin(u * 8), rim: WARM, eyes: "happy", mouth: "smile", tail: wag(t, 1.4) }); particles(x, t, 880, 600, 300, 200, 1); }), p: [["VISIBLY EXCITED", 960, 200, "excited", GOLD]], s: [["cheer", 0.5, -24]] },
  /* 42 */ { k: "when the same reward just", f: (x, t, u, d) => room(x, t, u, d, (x) => { lever(x, 1100, 860, 0); bowl(x, 1400, 860, 1); dog(x, { x: 880, y: 860, s: 0.85, sit: 1, rim: WARM, eyes: "sad", ear: 0.2, tail: 0 }); }), p: [["FRUSTRATION INSTEAD", 960, 200, "frustration", RED]] },
  /* 43 */ { k: "the biggest reaction", f: (x, t, u, d) => vd(x, t, u, d, (x) => { [[560, 1.0, (x) => bowl(x, 560, 620, 1)], [960, 0.65, (x) => hand(x, 960, 580, 0.8)], [1360, 0.35, (x) => dog(x, { x: 1360, y: 660, s: 0.4, rim: null, tail: 30 })]].forEach(([cx, g, fn]) => { glow(x, cx, 580, 260 * g, GOLD, 0.6); fn(x); }); }), p: [["BIGGEST: FOOD", 760, 220, "biggest", GOLD], ["SMALLEST: ANOTHER DOG", 1200, 320, "smallest", TEAL]] },
  /* 44 */ { k: "so it isn't only", f: (x, t, u, d) => room(x, t, u, d, (x) => { puzzle(x, 960, 860, 0.8); dog(x, { x: 700, y: 860, s: 0.85, jump: 0.3, rim: WARM, eyes: "happy", tail: wag(t, 1.2) }); }), p: [["IT'S WORKING IT OUT", 960, 200, "moment", GOLD]] },
  /* 45 */ { k: "you don't need a lab", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 760, look: -0.6, head: 14, ear: 0.9, eyes: "wide", tail: wag(t, 0.7) }, extra: (x) => { puzzle(x, 1000, FLOOR, Math.floor(u / 1.2) % 2 ? 0.6 : 0); owner(x, { x: 1350, flip: true, pose: SEAT, y: FLOOR }); } }), p: [["LET THEM SOLVE IT", 960, 220, "solve", GOLD]] },
  // 5 · TEACHING, KINDLY
  /* 46 */ { k: "the fifth is teaching", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 820, sit: ramp(u, 0.8, 1.2), look: 0.6, eyes: "happy", tail: wag(t) }, extra: (x) => { owner(x, { x: 1100, flip: true, pose: pose({ armR: [80, 20] }) }); if (u > 1.2) treat(x, 980, 600, 0.8); } }), p: [[numPill(5, "TEACHING, KINDLY"), 960, 220, "fifth", GOLD]] },
  /* 47 */ { k: "researchers in portugal", f: (x, t, u, d) => (u < 1.4 ? mapPin(x, u, d, -8.6, 41.15, 22) : vd(x, t, u, d, (x) => dogRow(x, 92, 960, 420, 92, ramp(u, 1.5, 2.8), 23, 76, 0.18))), p: [["PORTUGAL", 1180, 360, "portugal", GOLD], ["92 DOGS", 960, 220, "92", GOLD]], s: [["ping", 0.3, -16]] },
  /* 48 */ { k: "dogs in reward", f: (x, t, u, d) => vd(x, t, u, d, (x) => { [[560, 1], [1360, 0]].forEach(([cx, good]) => { rect(x, cx - 330, 300, 660, 520, "#26304a", 14); glow(x, cx, 620, 200, good ? "#9fd8b0" : "#e34a4a", 0.4); owner(x, { x: cx + 140, y: 780, s: 0.55, flip: true, pose: good ? pose({ armR: [80, 20] }) : pose({ armR: [150, 40] }) }); dog(x, { x: cx - 80, y: 780, s: 0.5, sit: 1, rim: WARM, eyes: good ? "happy" : "sad", ear: good ? 0.7 : 0.1, tail: good ? wag(t) : -10 }); text(x, good ? "REWARD-BASED" : "AVERSIVE", cx, 380, { size: 34, weight: 800, fill: "#f6efe2", align: "center" }); }); }), p: [["FEWER STRESS SIGNS", 560, 870, "fewer", GOLD], ["LESS PESSIMISTIC", 560, 950, "pessimistic", TEAL]] },
  /* 49 */ { k: "the study compared", f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["IT COMPARED STYLES", 960, 440, "compared", TEAL], ["HOW YOU TEACH MATTERS", 960, 580, "matter", GOLD]] },
  /* 50 */ { k: "this is educational", f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["EDUCATIONAL, NOT VETERINARY ADVICE", 960, 520, "educational", TEAL]] },
  // CLOSE
  /* 51 */ { k: "so what do dogs love", f: (x, t, u, d) => vd(x, t, u, d, (x) => pup(x, t, { x: 900, y: 880, s: 1.1, sit: 1, look: 0.6, eyes: "happy", tail: wag(t), happy: true })), p: [["WHAT DOGS LOVE", 960, 220, "love", GOLD]] },
  /* 52 */ { k: "your hands your company", f: (x, t, u, d) => vd(x, t, u, d, (x) => { const items = [(x) => hand(x, 0, 0, 0.7), (x) => { circle(x, 0, -30, 26, C.ink); rect(x, -24, -4, 48, 70, "#2f6fe0", 14); }, (x) => circle(x, 0, 0, 34, "#e34a4a"), (x) => puzzle(x, 0, 40), (x) => treat(x, 0, 0, 1.2)]; items.forEach((fn, i) => { const k = ramp(u, 0.2 + i * 0.6, 0.4 + i * 0.6, E.out); if (k > 0) at(x, 360 + i * 300, 560, 0, k, k, () => fn(x)); }); }), p: [["HANDS · COMPANY · PLAY · PUZZLES · KIND TEACHING", 960, 860, "hands", GOLD]] },
  // ── from here the right third (x > 1280) stays empty: YouTube end-screen area ──
  /* 53 */ { k: "not much of it", f: (x, t, u, d) => safeStage(x, (x) => { rect(x, 0, FLOOR, 1240, 12, rgba("#f6efe2", 0.2), 6); glow(x, 620, 620, 380, "#ffd9a6", 0.4); owner(x, { x: 860, y: FLOOR, s: 0.9, flip: true, pose: KNEEL }); dog(x, { x: 600, y: FLOOR, s: 0.8, sit: 1, eyes: "happy", tail: wag(t), rim: WARM }); }), p: [["IT COSTS ALMOST NOTHING", 620, 220, "costs", GOLD]], s: [["chime", 0.6, -20]] },
  /* 54 */ { k: "like and subscribe so", f: (x, t, u, d) => safeStage(x, (x) => { rect(x, 0, FLOOR, 1240, 12, rgba("#f6efe2", 0.25), 6); dog(x, { x: 470, y: 960, s: 1.3, sit: 1, look: 1, ear: 1, eyes: "happy", mouth: "smile", tail: wag(t), rim: WARM }); const k = ramp(u, 2.9, 3.3, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, "M 1180 650 L 1240 680 L 1180 710 Z", "#f6efe2"); }); }), p: [["LIKE", 900, 380, "like", TEAL], ["SUBSCRIBE", 900, 490, "subscribe", RED], ["WATCH NEXT", 1000, 600, "tap", GOLD]], s: [["signal", 3.1, -18]] },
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
