// dog-toys.js — Video 15, "Why Your Dog Brings You Toys (What They're Really Telling You)" — the first video in the
// Depth Theory structure (cold open, reversal, two mechanisms, a study card, a "What would you actually do?" A/B/C block,
// a twist, a callback, the end CTA). Stickman Explainer over Sollo's Bill voice at 1.25x. One owner only ("you", blue,
// faceless); study people are grey. On-screen numbers only as spoken (2022 · 82 · 45 SECONDS · 131 VS 35 · 2023 · 33 ·
// 30 SECONDS). Study cards carry the study name and the number only; no charts. End card points to the next video.
import { C, E, W, H, STAND, alpha, at, circle, ellipse, figure, finish, glow, layer, lerp, line, linGrad, path, ramp, rect, rgba, text, voidBg, walk, wob } from "../../stickman/kit.js";
import { GOLD, TEAL, RED, ICE, pill, bubble, flatMap, flat } from "../../stickman/broll.js";
import { dog, hallway, livingRoom, brainHead, scent, crossOut, heart, testRoom, bowl, clockFace, particles, OUTFIT, WARM, FLOOR } from "../dog-leave-house/dog.js";
import { WORDS } from "./words.js";

export const FPS = 24;
export const SECONDS = 379.2;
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

// ── video 11 props ──────────────────────────────────────────────────────────────────────────────────────────────
/** the channel dog's head, front view (the head-tilt close-ups); tilt in degrees */
const frontDog = (x, cx, cy, s, tilt = 0, o = {}) => {
  x.save();
  x.translate(cx, cy);
  x.rotate((tilt * Math.PI) / 180);
  x.scale(s, s);
  const B = "#c8843c", D = "#8f5523", L = "#e9b878";
  x.fillStyle = B; x.beginPath(); x.ellipse(0, 260, 170, 160, 0, 0, Math.PI * 2); x.fill();
  x.fillStyle = "#d23b45"; x.beginPath(); x.ellipse(0, 190, 150, 30, 0, 0, Math.PI * 2); x.fill();
  x.fillStyle = "#ffd9a6"; x.beginPath(); x.ellipse(6, -6, 238, 218, 0, 0, Math.PI * 2); x.fill();
  x.fillStyle = D;
  x.beginPath(); x.ellipse(-200, 10 - (o.ear ?? 0) * 40, 70, 150, 0.25, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.ellipse(200, 10 - (o.ear ?? 0) * 40, 70, 150, -0.25, 0, Math.PI * 2); x.fill();
  x.fillStyle = B; x.beginPath(); x.ellipse(0, 0, 230, 210, 0, 0, Math.PI * 2); x.fill();
  x.fillStyle = L; x.beginPath(); x.ellipse(0, 100, 120, 90, 0, 0, Math.PI * 2); x.fill();
  [-80, 80].forEach((ex) => { x.fillStyle = "#1a1210"; x.beginPath(); x.arc(ex, -30, 30, 0, Math.PI * 2); x.fill(); x.fillStyle = "#f4ecd8"; x.beginPath(); x.arc(ex + 9, -41, 10, 0, Math.PI * 2); x.fill(); });
  x.fillStyle = "#1a1210"; x.beginPath(); x.ellipse(0, 62, 40, 28, 0, 0, Math.PI * 2); x.fill();
  x.strokeStyle = "#3a1d12"; x.lineWidth = 7; x.lineCap = "round"; x.beginPath(); x.moveTo(0, 90); x.lineTo(0, 120); x.moveTo(-40, 132); x.quadraticCurveTo(0, 150, 40, 132); x.stroke();
  x.restore();
};
const tiltAt = (u, t0, dir = -1, deg = 22) => dir * deg * E.out(ramp(u, t0, t0 + 0.35));
const toyBall = (x, cx, cy, s = 1) => at(x, cx, cy, 0, s, s, () => { circle(x, 0, 0, 40, "#e34a4a"); x.save(); x.strokeStyle = "#ffffff"; x.lineWidth = 6; x.beginPath(); x.arc(0, 0, 40, -0.6, 0.6); x.stroke(); x.restore(); });
const toyBone = (x, cx, cy, s = 1) => at(x, cx, cy, 0, s, s, () => { rect(x, -50, -12, 100, 24, "#f4ecd8", 12); [-50, 50].forEach((ex) => { circle(x, ex, -14, 18, "#f4ecd8"); circle(x, ex, 14, 18, "#f4ecd8"); }); });
const toyRing = (x, cx, cy, s = 1) => at(x, cx, cy, 0, s, s, () => { x.save(); x.strokeStyle = "#3a7bd5"; x.lineWidth = 16; x.beginPath(); x.arc(0, 0, 34, 0, Math.PI * 2); x.stroke(); x.restore(); });
const sayWord = (x, cx, cy, word, k = 1) => bubble(x, cx, cy, 60 + word.length * 34, 140, k, () => text(x, `"${word}"`, 0, 18, { size: 52, weight: 800, fill: "#2b2f3a", align: "center" }));
const twoRooms = (x) => { rect(x, 0, 0, 1920, 1080, "#c4c9d2"); rect(x, 940, 200, 40, 680, "#9aa3b0"); };

// ── video 13 props ──────────────────────────────────────────────────────────────────────────────────────────────
const PET = pose({ bob: 105, legL: [82, -84], legR: [78, -80], armL: [30, 40], armR: [70, 30] });
const FLOORSIT = pose({ bob: 150, legL: [90, -90], legR: [80, -80], armL: [40, 40], armR: [30, 50] });
/** the owner on the sofa, the dog lying against them; o.pet: a hand on the dog */
const couchPet = (x, t, u, d, o = {}) =>
  living(x, t, u, d, {
    cam: o.cam || { cx: 620, cy: 600, s0: 1.35 },
    dog: null,
    extra: (x) => {
      owner(x, { x: 380, y: 850, s: 0.85, pose: o.pet ? PET : SEAT });
      dog(x, { x: 600, y: 690, s: 0.6, lie: 1, chin: 1, eyes: o.eyes ?? "happy", ear: 0.3, tail: wag(t, 0.4), flip: true, rim: WARM, head: o.pet ? 3 * Math.sin(u * 3) : 0, ...(o.dogO || {}) });
      if (o.extra) o.extra(x);
    },
  });
/** molecules drifting up from (cx, cy) */
const rising = (x, u, cx, cy, k = 1) => { for (let i = 0; i < 4; i++) { const p = (u * 0.35 + i * 0.25) % 1; alpha(x, k * Math.sin(p * Math.PI), () => molecule(x, cx + (i - 1.5) * 60, cy - p * 260, 0.6, u * 20 + i * 40)); } };
/** a round dog bed; shirt: a worn t-shirt folded in it */
const dogBed = (x, cx, cy, s = 1, shirt = false) =>
  at(x, cx, cy, 0, s, s, () => {
    ellipse(x, 0, 30, 230, 60, rgba("#000000", 0.18));
    ellipse(x, 0, 0, 230, 80, "#8a6440");
    ellipse(x, 0, -6, 180, 52, "#c9a77e");
    if (shirt) path(x, "M -120 -20 L -70 -60 L -30 -50 Q 0 -30 30 -50 L 70 -60 L 120 -20 L 90 0 L 70 -14 L 60 20 L -60 20 L -70 -14 L -90 0 Z", "#2f6fe0");
  });
const leash = (x, cx, cy, s = 1) => at(x, cx, cy, 0, s, s, () => { x.save(); x.strokeStyle = "#d23b45"; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.ellipse(0, -80, 40, 55, 0, 0, Math.PI * 2); x.moveTo(0, -25); x.bezierCurveTo(60, 40, -60, 80, 20, 140); x.stroke(); x.restore(); circle(x, 20, 150, 14, "#c9ced6"); });
const priceTag = (x, cx, cy) => { at(x, cx, cy, -12, 1, 1, () => { rect(x, -50, -34, 100, 68, "#f4b748", 10); circle(x, -34, 0, 8, "#6b4b2f"); text(x, "$$", 10, 14, { size: 40, weight: 800, fill: "#6b4b2f", align: "center" }); }); };
/** a speech bubble holding a tone line: warm (wavy, gold) or flat (grey) */
const toneBubble = (x, cx, cy, warm, u, k = 1) =>
  bubble(x, cx, cy, 300, 160, k, () => {
    x.save();
    x.strokeStyle = warm ? GOLD : "#8a8f99";
    x.lineWidth = 9;
    x.lineCap = "round";
    x.beginPath();
    for (let j = 0; j <= 30; j++) x.lineTo(-110 + j * 7.3, warm ? Math.sin(j * 0.6 + u * 4) * 26 : 0);
    x.stroke();
    x.restore();
  });
/** a rope toy stretched between (x1, y1) and (x2, y2) */
const tug = (x, x1, y1, x2, y2, u) => {
  const my = (y1 + y2) / 2 + 20 + 8 * Math.sin(u * 6);
  x.save(); x.strokeStyle = "#e9c27a"; x.lineWidth = 16; x.lineCap = "round"; x.beginPath(); x.moveTo(x1, y1); x.quadraticCurveTo((x1 + x2) / 2, my, x2, y2); x.stroke(); x.restore();
  circle(x, x1, y1, 16, "#d23b45"); circle(x, x2, y2, 16, "#d23b45");
};
/** two soft glows pulsing together (no axes, no values) */
const syncPulse = (x, u, ax, ay, bx, by) => { const k = 0.5 + 0.5 * Math.sin(u * 2.2); glow(x, ax, ay, 160 + 80 * k, ICE, 0.25 + 0.35 * k); glow(x, bx, by, 160 + 80 * k, ICE, 0.25 + 0.35 * k); };
const sevenHearts = (x, u, cx, cy) => { for (let i = 0; i < 7; i++) { const k = ramp(u, 0.3 + i * 0.12, 0.5 + i * 0.12, E.out); if (k > 0) heart(x, cx - 540 + i * 180, cy, 0.9 * k, "#e34a4a"); } };
/** kneeling owner greeting a calm dog in the hallway; open: the door */
const greet = (x, t, u, d, o = {}) =>
  hall(x, t, u, d, {
    cam: o.cam,
    set: { door: o.door ?? 0.2 },
    dog: null,
    extra: (x) => {
      if (o.ignore) owner(x, { x: 1100, y: FLOOR, flip: false });
      else owner(x, { x: 1260, y: FLOOR, s: 0.92, flip: true, pose: o.kneel === false ? pose({ armR: [60, 30] }) : KNEEL });
      dog(x, { x: o.ignore ? 760 : 740, y: FLOOR, s: 0.9, sit: o.sit ?? 1, look: o.ignore ? 0.7 : 0.3, ear: 0.6, eyes: o.eyes ?? "happy", tail: wag(t, o.ignore ? 0.2 : 0.6), rim: WARM });
      if (o.extra) o.extra(x);
    },
  });

// ── video 14 props ──────────────────────────────────────────────────────────────────────────────────────────────
/** a calm compass whose needle swings to point at (tx) side; k fades it in */
const compass = (x, cx, cy, r, ang, k = 1) =>
  alpha(x, k, () => {
    circle(x, cx, cy, r + 14, "#f6efe2");
    circle(x, cx, cy, r, "#2b3554");
    for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2; line(x, cx + Math.cos(a) * r * 0.78, cy + Math.sin(a) * r * 0.78, cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92, 6, "#f6efe2"); }
    at(x, cx, cy, ang, 1, 1, () => { path(x, `M 0 ${-r * 0.75} L ${r * 0.14} 0 L ${-r * 0.14} 0 Z`, RED); path(x, `M 0 ${r * 0.75} L ${r * 0.14} 0 L ${-r * 0.14} 0 Z`, "#c9ced6"); });
    circle(x, cx, cy, r * 0.1, "#f6efe2");
  });
/** an abstract mood card (not a person): a round face icon, happy or angry */
const moodCard = (x, cx, cy, happy, k = 1, lit = 0) =>
  alpha(x, k, () => {
    if (lit) glow(x, cx, cy, 220, GOLD, 0.45 * lit);
    rect(x, cx - 120, cy - 150, 240, 300, "#f6efe2", 18);
    circle(x, cx, cy - 10, 80, happy ? "#f4c64a" : "#f07a3a");
    circle(x, cx - 28, cy - 30, 9, "#2b2f3a");
    circle(x, cx + 28, cy - 30, 9, "#2b2f3a");
    x.save(); x.strokeStyle = "#2b2f3a"; x.lineWidth = 8; x.lineCap = "round"; x.beginPath();
    if (happy) x.arc(cx, cy, 34, Math.PI * 0.15, Math.PI * 0.85); else x.arc(cx, cy + 40, 30, Math.PI * 1.2, Math.PI * 1.8);
    if (!happy) { x.moveTo(cx - 46, cy - 56); x.lineTo(cx - 14, cy - 44); x.moveTo(cx + 46, cy - 56); x.lineTo(cx + 14, cy - 44); }
    x.stroke(); x.restore();
  });
/** a sound wave (k draws it) */
const soundWave = (x, cx, cy, u, col = GOLD, k = 1) =>
  alpha(x, k, () => { x.save(); x.strokeStyle = col; x.lineWidth = 9; x.lineCap = "round"; for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(cx, cy, 40 + i * 36 + 6 * Math.sin(u * 5 - i), -0.6, 0.6); x.stroke(); } x.restore(); });
/** a big question mark over (cx, cy) */
const qMark = (x, cx, cy, k = 1, col = "#f6efe2") => alpha(x, k, () => text(x, "?", cx, cy, { size: 120, weight: 800, fill: col, align: "center" }));
/** a small nasal-spray bottle */
const spray = (x, cx, cy, s = 1) => at(x, cx, cy, 0, s, s, () => { rect(x, -40, -60, 80, 140, "#e8eef7", 16); rect(x, -40, -10, 80, 40, ICE, 4); rect(x, -14, -120, 28, 60, "#c9ced6", 8); rect(x, -24, -70, 48, 14, "#8a8f99", 4); });
/** a journal on a stand, a plain cover with a title bar (no logo) */
const journal = (x, cx, cy, k = 1) => alpha(x, k, () => { rect(x, cx - 150, cy - 200, 300, 400, "#f6efe2", 10); rect(x, cx - 150, cy - 200, 300, 90, "#9e2b2b", 10); for (let i = 0; i < 6; i++) rect(x, cx - 110, cy - 70 + i * 40, 220 - (i % 2) * 60, 14, "#c9ced6", 7); });
/** a jacket on a peg at (cx, cy) */
const jacket = (x, cx, cy, s = 1) => at(x, cx, cy, 0, s, s, () => { circle(x, 0, -10, 10, "#6b4b2f"); path(x, "M -60 0 L 60 0 L 80 160 L 40 170 L 40 60 L -40 60 L -40 170 L -80 160 Z", "#3f7a5a"); line(x, 0, 0, 0, 160, 4, "#2f5c44"); });
/** dog + owner on a void, the dog at left facing right */
const pair = (x, t, o = {}) => { owner(x, { x: 1240, y: 860, s: 0.85, flip: true, ...(o.own || {}) }); dog(x, { x: 700, y: 860, s: 0.85, sit: 1, look: 0.7, ear: 0.6, eyes: o.eyes ?? "dot", rim: WARM, tail: wag(t, 0.5), ...(o.dog || {}) }); };
/** the across-the-room scene: owner on the sofa at left, the dog sitting right, gazing at them */
const across = (x, t, u, d, o = {}) =>
  living(x, t, u, d, {
    cam: o.cam,
    dog: { x: 1350, sit: 1, look: -0.6, flip: true, ear: 0.6, eyes: o.eyes ?? "dot", tail: wag(t, 0.35), ...(o.dog || {}) },
    extra: (x) => { owner(x, { x: 420, y: 850, s: 0.85, pose: SEAT }); if (o.line !== false) dotLine(x, 1205, 585, 520, 520, u); if (o.extra) o.extra(x); },
  });

// ── video 15 props ──────────────────────────────────────────────────────────────────────────────────────────────
const PLUSH = "#d9a066", PLUSH_D = "#a8743f";
/** a small, slightly mangled stuffed animal (a bear) centred at (0, 0), facing up */
const plushShape = (x) => {
  circle(x, -26, -34, 14, PLUSH_D); circle(x, 26, -34, 14, PLUSH_D);
  circle(x, 0, -10, 32, PLUSH);
  ellipse(x, 0, 34, 30, 34, PLUSH);
  ellipse(x, 0, 2, 13, 9, "#f0d2a8");
  circle(x, -11, -16, 4, "#3a1d12"); circle(x, 11, -16, 4, "#3a1d12");
  line(x, -10, 48, 8, 40, 4, "#8a5a2a");
};
const plush = (x, cx, cy, s = 1, rot = 0) => at(x, cx, cy, rot, s, s, () => plushShape(x));
/** dog option: the plush held crosswise in the mouth */
const HOLD_PLUSH = (x) => at(x, 96, 62, 70, 0.9, 0.9, () => plushShape(x));
/** dog option: a rope toy hanging from the mouth */
const HOLD_ROPE = (x) => { x.save(); x.strokeStyle = "#e9c27a"; x.lineWidth = 14; x.lineCap = "round"; x.beginPath(); x.moveTo(70, 50); x.quadraticCurveTo(95, 70, 120, 48); x.moveTo(78, 54); x.quadraticCurveTo(70, 110, 84, 150); x.stroke(); x.restore(); circle(x, 84, 156, 14, "#d23b45"); };
/** a shoulder bag hanging at (cx, cy) */
const bag = (x, cx, cy) => { line(x, cx - 10, cy - 70, cx + 30, cy, 6, "#3a2a1a"); rect(x, cx - 10, cy, 90, 74, "#6b4b2f", 12); rect(x, cx - 10, cy, 90, 22, "#5a3e26", 10); };
/** a phone in a hand at (cx, cy) */
const phone = (x, cx, cy, glowK = 1) => { glow(x, cx, cy, 80, ICE, 0.25 * glowK); rect(x, cx - 22, cy - 38, 44, 76, "#1d2230", 8); rect(x, cx - 17, cy - 31, 34, 60, "#7fb3ff", 4); };
/** a laptop on a low table at (cx, floor y) */
const laptop = (x, cx, y = 870) => { rect(x, cx - 120, y - 150, 240, 16, "#8a6440", 6); rect(x, cx - 30, y - 134, 18, 134, "#6b4b2f", 4); rect(x, cx - 90, y - 270, 180, 116, "#2b3554", 10); rect(x, cx - 80, y - 260, 160, 96, "#7fb3ff", 6); circle(x, cx - 30, y - 222, 12, "#c9ced6"); circle(x, cx + 30, y - 222, 12, "#c9ced6"); rect(x, cx - 110, y - 160, 220, 14, "#c9ced6", 6); };
/** a flying-bird / duck silhouette (what retrievers were bred to fetch) */
const duck = (x, cx, cy, s = 1, col = "#c9ced6") => at(x, cx, cy, 0, s, s, () => { ellipse(x, 0, 0, 70, 34, col); circle(x, 62, -26, 24, col); path(x, "M 82 -26 L 112 -18 L 82 -14 Z", "#f4b748"); path(x, "M -10 -10 Q -40 -80 30 -60 Q 10 -30 -10 -10 Z", col); path(x, "M -64 -4 L -100 -24 L -92 10 Z", col); });
/** an anchor icon */
const anchor = (x, cx, cy, s = 1, col = GOLD) => at(x, cx, cy, 0, s, s, () => { x.save(); x.strokeStyle = col; x.lineWidth = 18; x.lineCap = "round"; x.beginPath(); x.arc(0, -110, 26, 0, Math.PI * 2); x.moveTo(0, -84); x.lineTo(0, 110); x.moveTo(-60, -40); x.lineTo(60, -40); x.moveTo(-100, 40); x.quadraticCurveTo(-90, 120, 0, 110); x.quadraticCurveTo(90, 120, 100, 40); x.stroke(); x.restore(); path(x, "M -118 56 L -100 22 L -78 52 Z", col); path(x, "M 118 56 L 100 22 L 78 52 Z", col); });
/** a check mark */
const tick = (x, cx, cy, s = 1, col = "#3cc47c", k = 1) => { if (k <= 0) return; x.save(); x.strokeStyle = col; x.lineWidth = 22 * s; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); const p = [[-40, 0], [-10, 32], [46, -36]]; x.moveTo(cx + p[0][0] * s, cy + p[0][1] * s); const a = Math.min(1, k * 2); x.lineTo(cx + lerp(p[0][0], p[1][0], a) * s, cy + lerp(p[0][1], p[1][1], a) * s); if (k > 0.5) { const b = (k - 0.5) * 2; x.lineTo(cx + lerp(p[1][0], p[2][0], b) * s, cy + lerp(p[1][1], p[2][1], b) * s); } x.stroke(); x.restore(); };
/** a study card: a header bar with the study name, a big number line, a small label */
const studyCard = (x, cx, cy, head, big, label, k = 1, w = 760, h = 420) =>
  alpha(x, k, () => {
    rect(x, cx - w / 2 + 8, cy - h / 2 + 12, w, h, "rgba(0,0,0,0.25)", 26);
    rect(x, cx - w / 2, cy - h / 2, w, h, "#f6efe2", 26);
    rect(x, cx - w / 2, cy - h / 2, w, 90, "#2b3554", 26);
    rect(x, cx - w / 2, cy - h / 2 + 60, w, 30, "#2b3554");
    text(x, head, cx, cy - h / 2 + 60, { size: 38, weight: 800, fill: "#f6efe2", align: "center" });
    if (big) text(x, big, cx, cy + 50, { size: 120, weight: 800, fill: "#2b2f3a", align: "center" });
    if (label) text(x, label, cx, cy + 150, { size: 40, weight: 700, fill: "#5b6070", align: "center" });
  });
/** a "What would you actually do?" option card: letter A/B/C, a short label; state 0 open, 1 knocked out, 2 the right one */
const optCard = (x, cx, cy, letter, label, k = 1, state = 0, sk = 1) =>
  alpha(x, k * (state === 1 ? lerp(1, 0.45, sk) : 1), () =>
    at(x, cx, cy, 0, lerp(0.85, 1, k) * (state === 2 ? lerp(1, 1.08, sk) : 1), lerp(0.85, 1, k) * (state === 2 ? lerp(1, 1.08, sk) : 1), () => {
      if (state === 2) glow(x, 0, 0, 360, GOLD, 0.5 * sk);
      rect(x, -230, -150, 460, 300, "#f6efe2", 26);
      if (state === 2) { x.save(); x.strokeStyle = GOLD; x.lineWidth = 12 * sk; x.beginPath(); x.roundRect(-230, -150, 460, 300, 26); x.stroke(); x.restore(); }
      circle(x, 0, -70, 56, state === 2 ? GOLD : "#2b3554");
      text(x, letter, 0, -46, { size: 70, weight: 800, fill: "#f6efe2", align: "center" });
      label.split("\n").forEach((ln, i, a) => text(x, ln, 0, 46 + i * 46 - (a.length - 1) * 10, { size: 38, weight: 800, fill: "#2b2f3a", align: "center" }));
      if (state === 1) crossOut(x, 0, 0, 170, sk);
      if (state === 2) tick(x, 180, -110, 1.2, "#3cc47c", sk);
    }),
  );
/** the three options in a row; st = [stateA, stateB, stateC], ks = their pop-in, sks = state ramps */
const OPTS = [["A", "GRAB IT\nSTART A TUG GAME"], ["B", "IGNORE IT\nKEEP SCROLLING"], ["C", "STOP · GET DOWN\nACKNOWLEDGE THEM"]];
const options = (x, ks, st = [0, 0, 0], sks = [1, 1, 1], cy = 600) => OPTS.forEach(([l, lab], i) => optCard(x, 420 + i * 540, cy, l, lab, ks[i], st[i], sks[i]));
/** a little house outline */
const house = (x, cx, cy, s = 1, col = "#f6efe2") => at(x, cx, cy, 0, s, s, () => { x.save(); x.strokeStyle = col; x.lineWidth = 14; x.lineJoin = "round"; x.beginPath(); x.moveTo(-120, -10); x.lineTo(0, -120); x.lineTo(120, -10); x.moveTo(-90, -30); x.lineTo(-90, 110); x.lineTo(90, 110); x.lineTo(90, -30); x.stroke(); x.restore(); rect(x, -24, 40, 48, 70, col, 6); });
/** speech-ish bursts of praise over (cx, cy): small hearts and sparkles */
const praise = (x, u, cx, cy, k = 1) => { for (let i = 0; i < 5; i++) { const p = (u * 0.5 + i * 0.2) % 1; alpha(x, k * Math.sin(p * Math.PI), () => heart(x, cx + (i - 2) * 50 + 14 * Math.sin(i * 2 + u), cy - p * 180, 0.32, i % 2 ? GOLD : "#e34a4a")); } };
/** an arrow between two points (k draws it) */
const arrowTo = (x, x1, y1, x2, y2, k = 1, col = GOLD) => { if (k <= 0) return; const ex = lerp(x1, x2, k), ey = lerp(y1, y2, k); line(x, x1, y1, ex, ey, 12, col); const a = Math.atan2(ey - y1, ex - x1); at(x, ex, ey, (a * 180) / Math.PI, 1, 1, () => path(x, "M 0 0 L -36 -22 L -36 22 Z", col)); };
/** the front-door greeting: the owner just inside the door with a bag; the dog meets them with the plush */
const doorway = (x, t, u, d, o = {}) =>
  hall(x, t, u, d, {
    cam: o.cam,
    set: { door: o.door ?? 0.9 },
    dog: null,
    extra: (x) => {
      owner(x, { x: o.ox ?? 1330, y: FLOOR, flip: true, pose: o.opose });
      if (o.bag !== false) bag(x, (o.ox ?? 1330) - 20, FLOOR - 330);
      if (o.dog !== null) dog(x, { x: 900, y: FLOOR, s: 0.9, sit: 1, look: 0.9, head: -10, ear: 0.8, eyes: "wide", rim: WARM, tail: wag(t, 1.4), hold: HOLD_PLUSH, ...(o.dog || {}) });
      if (o.extra) o.extra(x);
    },
  });
/** the living room with the owner on the sofa (phone) and the dog arriving with the rope */
const sofaPhone = (x, t, u, d, o = {}) =>
  living(x, t, u, d, {
    cam: o.cam,
    dog: null,
    extra: (x) => {
      owner(x, { x: 400, y: 850, s: 0.85, pose: SEAT });
      if (o.phone !== false) phone(x, 470, 560);
      dog(x, { x: o.dx ?? 900, y: FLOOR, s: 0.9, sit: o.sit ?? 1, walk: o.walk, look: -0.4, flip: true, ear: 0.8, eyes: "dot", rim: WARM, tail: wag(t, 1.0), hold: HOLD_ROPE, ...(o.dog || {}) });
      if (o.extra) o.extra(x);
    },
  });
/** two grey study people seated; the dog between them; who: 0 player, 1 bystander */
const studyRoom = (x, t, u, d, o = {}) =>
  room(x, t, u, d, (x) => {
    chair(x, 640); chair(x, 1280);
    grey(x, { x: 650, y: 860, s: 0.8, pose: o.playing ? pose({ armR: [70, 20], armL: [60, 30] }) : SEAT });
    grey(x, { x: 1290, y: 860, s: 0.8, flip: true, pose: SEAT });
    if (o.dog !== null) dog(x, { x: o.dx ?? 900, y: 860, s: 0.75, sit: o.sit ?? 1, look: o.look ?? -0.6, flip: o.flip ?? true, ear: 0.8, rim: WARM, tail: wag(t, 0.8), walk: o.walk, hold: o.hold, ...(o.dogO || {}) });
    if (o.extra) o.extra(x);
  }, { s0: 1.0 });

// ── the shots (k = the words the shot starts on) ──────────────────────────────────────────────────────────────────
const SH = [
  // 1 · COLD OPEN (no title, no greeting, no ask)
  /* 1 */ { k: "", f: (x, t, u, d) => doorway(x, t, u, d, { door: ramp(u, 0.2, 1.4), dog: null }), s: [["door", 0.3, -20]] },
  /* 2 */ { k: "before your bag even hits", f: (x, t, u, d) => doorway(x, t, u, d, { dog: { sit: 0, walk: t * 14, x: lerp(300, 880, ramp(u, 0, 2.4, E.out)), look: 0.2, eyes: "happy", hold: HOLD_PLUSH } }) },
  /* 3 */ { k: "then you feel it", f: (x, t, u, d) => doorway(x, t, u, d, { cam: { cx: 1000, cy: 620, s0: 1.45, s1: 1.55 } }), p: [["A WET, MANGLED TOY", 700, 260, "mangled", GOLD]] },
  /* 4 */ { k: "so you do what anyone", f: (x, t, u, d) => doorway(x, t, u, d, { opose: pose({ armR: [ramp(u, 1.6, 2.0) > 0 ? 150 : 60, 30] }), dog: { hold: ramp(u, 1.6, 1.7) > 0 ? null : HOLD_PLUSH, look: 0.9 }, extra: (x) => { const k = ramp(u, 1.7, 3.0); if (k > 0 && k < 1) plush(x, lerp(1250, 200, k), 520 - Math.sin(k * Math.PI) * 300, 0.9, k * 400); } }), p: [["TOSS · GET ON WITH YOUR EVENING", 700, 260, "toss", TEAL]] },
  /* 5 */ { k: "except you just missed", f: (x, t, u, d) => doorway(x, t, u, d, { cam: { cx: 900, cy: 600, s0: 1.3 }, dog: { hold: HOLD_PLUSH, eyes: "dot", tail: 15 } }), p: [["YOU MISSED SOMETHING", 960, 220, "missed", RED]] },
  // 2 · REVERSAL + PROMISE
  /* 6 */ { k: "most owners read this", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 820, y: 860, s: 1.0, sit: 1, look: 0.6, ear: 0.8, eyes: "wide", rim: WARM, tail: wag(t), hold: HOLD_PLUSH }); toyBall(x, 1250, 780, 1.2); }), p: [["\"LET'S PLAY\"?", 960, 220, "play", TEAL]] },
  /* 7 */ { k: "and researchers who study", f: (x, t, u, d) => vd(x, t, u, d, (x) => brainHead(x, 960, 560, 1.0, ramp(u, 0.3, 1.6) * 0.7)), p: [["SOMETHING MORE LAYERED", 960, 200, "layered", GOLD]] },
  /* 8 */ { k: "there's also one specific", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 300, RED, 0.25); qMark(x, 960, 620, ramp(u, 0.3, 0.7), "#f6efe2"); }), p: [["ONE MISTAKE ALMOST EVERY OWNER MAKES", 960, 200, "mistake", RED], ["WE'LL GET TO THAT", 960, 900, "get", TEAL]] },
  // 3 · THE BASICS
  /* 9 */ { k: "first the basics", f: (x, t, u, d) => vd(x, t, u, d, (x) => { [["#c8843c"], ["#2b2b2b"], ["#e9d3a8"], ["#8a5a2a"]].forEach(([c], i) => alpha(x, ramp(u, 0.2 + i * 0.3, 0.5 + i * 0.3), () => dog(x, { x: 380 + i * 380, y: 820, s: 0.6, sit: 1, look: 0.7, color: c, rim: WARM, tail: wag(t + i, 0.8), eyes: "happy", hold: i % 2 ? HOLD_ROPE : HOLD_PLUSH }))); }), p: [["THE BASICS", 960, 200, "basics", GOLD], ["VERY COMMON", 960, 920, "common", TEAL]] },
  /* 10 */ { k: "it's not a quirk", f: (x, t, u, d) => vd(x, t, u, d, (x) => { [["#c8843c"], ["#2b2b2b"], ["#e9d3a8"], ["#8a5a2a"]].forEach(([c], i) => dog(x, { x: 380 + i * 380, y: 820, s: 0.6, sit: 1, look: 0.7, color: c, rim: WARM, tail: wag(t + i, 0.8), eyes: "happy", hold: i % 2 ? HOLD_ROPE : HOLD_PLUSH })); }), p: [["NOT A QUIRK", 960, 200, "quirk", RED], ["A CONSISTENT SOCIAL BEHAVIOR", 960, 920, "consistent", GOLD]] },
  // 4 · MECHANISM 1: THE FLOOD
  /* 11 */ { k: "the first layer is", f: (x, t, u, d) => doorway(x, t, u, d, { dog: { hold: null, eyes: "wide" }, bag: true }), p: [["LAYER 1: THE MOMENT YOU WALK IN", 700, 220, "first", GOLD]] },
  /* 12 */ { k: "your dog's excitement spikes", f: (x, t, u, d) => vd(x, t, u, d, (x) => { level(x, 1250, 900, 560, ramp(u, 0.2, 1.6, E.out)); dog(x, { x: 700, y: 860, s: 1.0, sit: 0, look: 0.4, ear: 1, eyes: "wide", rim: WARM, tail: wag(t, 2), head: 6 * Math.sin(t * 9) }); }), p: [["EXCITEMENT SPIKES", 960, 200, "spikes", GOLD], ["FLOODED WITH IT", 960, 920, "flooded", TEAL]] },
  /* 13 */ { k: "grabbing something in their mouth", f: (x, t, u, d) => vd(x, t, u, d, (x) => { level(x, 1250, 900, 560, 0.85); dog(x, { x: 700, y: 860, s: 1.0, sit: 1, look: 0.4, ear: 0.7, eyes: "happy", rim: WARM, tail: wag(t, 1.4), hold: HOLD_PLUSH }); }), p: [["A JOB", 960, 200, "job", GOLD], ["A FOCUS", 960, 310, "focus", GOLD]] },
  /* 14 */ { k: "veterinary behaviorists point out", f: (x, t, u, d) => vd(x, t, u, d, (x) => { level(x, 1250, 900, 560, lerp(0.85, 0.55, ramp(u, 1.5, 3.5))); dog(x, { x: 700, y: 860, s: 1.0, sit: 1, look: 0.4, ear: 0.5, eyes: "happy", rim: WARM, tail: wag(t, 0.6), hold: HOLD_PLUSH }); }), p: [["VETERINARY BEHAVIORISTS", 960, 200, "veterinary", TEAL], ["A TOY CAN HELP THEM STAY CALMER", 960, 920, "calmer", GOLD]] },
  /* 15 */ { k: "so the toy isn't really", f: (x, t, u, d) => vd(x, t, u, d, (x) => { plush(x, 960, 560, 2.4, 0); crossOut(x, 960, 560, 200, ramp(u, 0.6, 1.0)); }), p: [["NOT ABOUT THE TOY", 960, 200, "toy", RED], ["HOLDING THEMSELVES TOGETHER", 960, 900, "together", GOLD]] },
  /* 16 */ { k: "think about how people fidget", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 960, y: 880, s: 0.9, pose: pose({ armR: [40, 70], armL: [30, 80] }) }); const k = 1 + 0.12 * Math.sin(t * 8); at(x, 960, 560, 0, k, 1 / k, () => circle(x, 0, 0, 34, "#e34a4a")); }), p: [["LIKE FIDGETING", 960, 200, "fidget", TEAL], ["SQUEEZING SOMETHING", 960, 310, "squeeze", TEAL]] },
  /* 17 */ { k: "the toy is an emotional anchor", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 340, GOLD, 0.35); anchor(x, 960, 560, 1.3 * ramp(u, 0.2, 0.6, E.out)); }), p: [["AN EMOTIONAL ANCHOR", 960, 200, "anchor", GOLD], ["NOT JUST AN INVITATION", 960, 920, "invitation", TEAL]] },
  /* 18 */ { k: "if this is changing how", f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1.0, 1.05) } }, (x) => { voidBg(x, "#2f3c5e", 960, 600); dog(x, { x: 760, y: 960, s: 1.5, sit: 1, look: 1, ear: 1, eyes: "happy", tail: wag(t), rim: WARM, hold: HOLD_PLUSH }); }), p: [["SUBSCRIBE", 1380, 420, "subscribe", RED]], s: [["signal", 1.6, -18]] },
  // 5 · MECHANISM 2: LEARNING + BREED
  /* 19 */ { k: "the second layer is about", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 760, sit: 1, look: 0.6, ear: 0.8, eyes: "happy", tail: wag(t), hold: HOLD_PLUSH }, extra: (x) => owner(x, { x: 1150, flip: true }) }), p: [["LAYER 2: LEARNING", 600, 220, "learning", GOLD]] },
  /* 20 */ { k: "if a dog picks up", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 760, sit: 1, look: 0.6, ear: 0.8, eyes: "happy", tail: wag(t, 1.4), hold: HOLD_PLUSH }, extra: (x) => { owner(x, { x: 1150, flip: true, pose: KNEEL }); praise(x, u, 1080, 420, ramp(u, 0.8, 1.2)); } }), p: [["SMILES · PRAISE · LAUGHTER", 600, 220, "smiles", GOLD], ["REINFORCED", 600, 330, "reinforced", TEAL]] },
  /* 21 */ { k: "that doesn't mean your dog started", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 760, sit: 1, look: 0.6, ear: 0.8, eyes: "happy", tail: wag(t), hold: HOLD_PLUSH }, extra: (x) => owner(x, { x: 1150, flip: true, pose: KNEEL }) }), p: [["NOT JUST FOR ATTENTION", 600, 220, "attention", RED]] },
  /* 22 */ { k: "but over time your dog learns", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pair(x, t, { eyes: "happy", dog: { hold: HOLD_PLUSH } }); loopArrows(x, t, 980, 560, 380, 220, ramp(u, 0.3, 0.9)); }), p: [["A RELIABLE WAY TO MAKE CONTACT", 960, 200, "reliable", GOLD]] },
  /* 23 */ { k: "that's not manipulation", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 600, 320, GOLD, 0.3); dog(x, { x: 960, y: 880, s: 1.0, sit: 1, look: 0.6, ear: 0.7, eyes: "happy", rim: WARM, tail: wag(t), hold: HOLD_PLUSH }); }), p: [["NOT MANIPULATION", 960, 200, "manipulation", RED], ["A SMART ANIMAL", 960, 310, "smart", GOLD], ["THE PERSON THEY LOVE MOST", 960, 920, "love", GOLD]] },
  /* 24 */ { k: "honestly kind of sweet", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 1300, sit: 1, look: -0.6, flip: true, ear: 0.8, eyes: "wide", tail: wag(t, 1.2), hold: HOLD_PLUSH }, extra: (x) => { laptop(x, 640); owner(x, { x: 380, y: 850, s: 0.85, pose: SEAT }); } }), p: [["KIND OF SWEET", 960, 220, "sweet", GOLD], ["ON A WORK CALL", 960, 330, "call", TEAL]] },
  /* 25 */ { k: "breed plays a role", f: (x, t, u, d) => vd(x, t, u, d, (x) => { [["#e9b878"], ["#2b2b2b"], ["#c8843c"]].forEach(([c], i) => dog(x, { x: 500 + i * 460, y: 820, s: 0.7, sit: 1, look: 0.5, color: c, rim: WARM, tail: wag(t + i, 0.6) })); }), p: [["BREED", 960, 200, "breed", GOLD]] },
  /* 26 */ { k: "retrievers and many spaniels", f: (x, t, u, d) => vd(x, t, u, d, (x) => { duck(x, 1350, 420, 1.2, rgba("#c9ced6", 0.8)); dog(x, { x: 760, y: 860, s: 1.0, walk: t * 9, look: 0.3, ear: 0.6, color: "#e9b878", rim: WARM, tail: wag(t, 0.8) }); }), p: [["RETRIEVERS · SPANIELS", 960, 200, "retrievers", GOLD], ["BRED TO PICK UP AND CARRY", 960, 920, "carry", TEAL]] },
  /* 27 */ { k: "so if you have a golden", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 760, sit: 1, look: 0.6, ear: 0.8, eyes: "happy", color: "#e9b878", tail: wag(t, 1.2), hold: HOLD_PLUSH }, extra: (x) => owner(x, { x: 1150, flip: true }) }), p: [["NOT JUST PERSONALITY", 600, 220, "personality", TEAL], ["CLOSE TO WHAT THEY WERE BRED TO DO", 600, 330, "bred", GOLD]] },
  // 6 · THE STUDY
  /* 28 */ { k: "now here's where the research", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 340, GOLD, 0.4); dog(x, { x: 900, y: 860, s: 1.0, sit: 1, look: 0.9, ear: 0.8, eyes: "happy", rim: WARM, tail: wag(t), hold: HOLD_PLUSH }); }), p: [["THE RESEARCH", 960, 200, "research", GOLD]] },
  /* 29 */ { k: "study in the journal animal", f: (x, t, u, d) => vd(x, t, u, d, (x) => studyCard(x, 960, 560, "ANIMAL BEHAVIOUR · 2022", "82 DOGS", "ASSISTANCE DOGS IN TRAINING", ramp(u, 0.1, 0.5))), p: [] },
  /* 30 */ { k: "a person played with each", f: (x, t, u, d) => studyRoom(x, t, u, d, { playing: true, dx: 800, flip: true, look: -0.3, sit: 0, extra: (x) => { toyBall(x, 720 + 30 * Math.sin(t * 5), 760, 0.7); clockFace(x, 1600, 300, 60, null, null); } }), p: [["45 SECONDS OF PLAY", 960, 180, "forty", GOLD]] },
  /* 31 */ { k: "then suddenly stopped", f: (x, t, u, d) => studyRoom(x, t, u, d, { dx: 960, flip: false, look: 0.2, extra: (x) => {} }), p: [["THE PLAYER STOPS", 640, 180, "stopped", TEAL], ["A QUIET BYSTANDER", 1280, 180, "quietly", TEAL]] },
  /* 32 */ { k: "who would the dog try", f: (x, t, u, d) => studyRoom(x, t, u, d, { dx: 960, flip: (Math.floor(u * 1.2) % 2) === 0, look: 0.4, hold: HOLD_PLUSH, extra: (x) => qMark(x, 960, 420, ramp(u, 0.2, 0.6), GOLD) }), p: [["WHO DO THEY RE-ENGAGE?", 960, 180, "engage", GOLD]] },
  /* 33 */ { k: "the answer was clear", f: (x, t, u, d) => studyRoom(x, t, u, d, { dx: lerp(960, 820, ramp(u, 0.2, 1.4, E.inOut)), flip: true, look: 0.4, hold: HOLD_PLUSH, extra: (x) => glow(x, 650, 600, 300, GOLD, 0.35 * ramp(u, 0.6, 1.4)) }), p: [["THE ANSWER WAS CLEAR", 960, 180, "clear", GOLD]] },
  /* 34 */ { k: "the dogs spent more time", f: (x, t, u, d) => studyRoom(x, t, u, d, { dx: 820, flip: true, look: 0.6, hold: HOLD_PLUSH, extra: (x) => { glow(x, 650, 600, 300, GOLD, 0.35); dotLine(x, 760, 560, 680, 520, u); } }), p: [["MORE TIME NEAR THE PLAYER", 960, 180, "near", GOLD], ["MORE LOOKING", 960, 290, "looked", GOLD], ["MORE TOYS OFFERED", 960, 400, "offered", GOLD]] },
  /* 35 */ { k: "times to the player", f: (x, t, u, d) => vd(x, t, u, d, (x) => { studyCard(x, 560, 560, "TO THE PLAYER", "131", "TOY OFFERS", ramp(u, 0.0, 0.3), 620, 420); studyCard(x, 1360, 560, "TO THE BYSTANDER", "35", "TOY OFFERS", ramp(u, 1.0, 1.3), 620, 420); }), p: [] },
  /* 36 */ { k: "the researchers called this", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pair(x, t, { eyes: "happy", dog: { hold: HOLD_PLUSH } }); }), p: [["FIRST EXPERIMENTAL EVIDENCE", 960, 200, "experimental", GOLD], ["RE-ENGAGEMENT", 960, 310, "engagement", GOLD]] },
  /* 37 */ { k: "and read it as a possible", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pair(x, t, { eyes: "happy", dog: { hold: HOLD_PLUSH } }); glow(x, 980, 400, 200, GOLD, 0.4); heart(x, 980, 400, 0.6 * ramp(u, 1.6, 2.0, E.out), GOLD); }), p: [["SHARED INTENTIONALITY?", 960, 200, "intentionality", GOLD], ["A SHARED GOAL IN PLAY", 960, 940, "goal", TEAL]] },
  /* 38 */ { k: "they were careful to say", f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["A POSSIBLE SIGN", 960, 440, "careful", TEAL], ["NOT PROOF", 960, 580, "prove", RED]] },
  /* 39 */ { k: "follow up tested", f: (x, t, u, d) => vd(x, t, u, d, (x) => { house(x, 560, 560, 1.4, "#f6efe2"); studyCard(x, 1250, 560, "FOLLOW-UP · 2023", "33 DOGS", "PET DOGS, AT HOME", ramp(u, 0.2, 0.6), 640, 420); }), p: [["THE SAME PATTERN", 960, 920, "pattern", GOLD]] },
  /* 40 */ { k: "so when your dog brings you a toy", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 820, sit: 1, look: 0.7, ear: 0.8, eyes: "happy", tail: wag(t, 1.2), hold: HOLD_PLUSH }, extra: (x) => { owner(x, { x: 1150, flip: true }); arrowTo(x, 900, 480, 1080, 420, ramp(u, 1.2, 1.8)); } }), p: [["NOT RANDOM", 600, 220, "randomly", RED], ["DIRECTED AT YOU", 600, 330, "specifically", GOLD]] },
  // 7 · WHAT WOULD YOU ACTUALLY DO?
  /* 41 */ { k: "alright what would you", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 540, 420, GOLD, 0.35); text(x, "WHAT WOULD YOU", 960, 500, { size: 96, weight: 800, fill: "#f6efe2", align: "center" }); text(x, "ACTUALLY DO?", 960, 620, { size: 96, weight: 800, fill: GOLD, align: "center" }); }), s: [["chime", 0.2, -20]] },
  /* 42 */ { k: "your dog trots over", f: (x, t, u, d) => sofaPhone(x, t, u, d, { dx: lerp(1500, 900, ramp(u, 0, 1.8, E.out)), sit: ramp(u, 1.8, 2.2), walk: u < 1.8 ? t * 10 : null }), p: [["A ROPE TOY · EYES ON YOURS", 1250, 220, "rope", GOLD]] },
  /* 43 */ { k: "you have three options", f: (x, t, u, d) => vd(x, t, u, d, (x) => options(x, [wk(u, 42, "grab"), wk(u, 42, "ignore"), wk(u, 42, "stop")])), p: [["THREE OPTIONS", 960, 200, "three", GOLD]] },
  /* 44 */ { k: "pick one before", f: (x, t, u, d) => vd(x, t, u, d, (x) => { options(x, [1, 1, 1]); for (let i = 0; i < 3; i++) glow(x, 420 + i * 540, 600, 260, GOLD, 0.18 * (0.5 + 0.5 * Math.sin(t * 4 - i * 2))); }), p: [["PICK ONE", 960, 200, "pick", GOLD]] },
  /* 45 */ { k: "option one feels natural", f: (x, t, u, d) => vd(x, t, u, d, (x) => options(x, [1, 1, 1], [1, 0, 0], [ramp(u, 4.0, 4.6), 1, 1])), p: [["A BID FOR CONNECTION", 960, 200, "bid", GOLD], ["A GREETING TURNED TRANSACTION", 960, 940, "transaction", RED]] },
  /* 46 */ { k: "option two is worse", f: (x, t, u, d) => vd(x, t, u, d, (x) => options(x, [1, 1, 1], [1, 1, 0], [1, ramp(u, 0.3, 0.9), 1])), p: [["A REAL SOCIAL SIGNAL, IGNORED", 960, 200, "ignored", RED]] },
  /* 47 */ { k: "option three is the move", f: (x, t, u, d) => vd(x, t, u, d, (x) => options(x, [1, 1, 1], [1, 1, 2], [1, 1, ramp(u, 0.2, 0.8)])), p: [["C IS THE MOVE", 960, 200, "move", GOLD]], s: [["chime", 0.4, -20]] },
  /* 48 */ { k: "stop get down to their level", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 760, sit: 1, look: 0.7, ear: 0.6, eyes: "happy", tail: wag(t, 0.8), hold: HOLD_ROPE }, extra: (x) => { owner(x, { x: 1060, flip: true, pose: KNEEL }); dotLine(x, 860, 520, 1000, 470, u); } }), p: [["STOP", 1400, 260, "stop", GOLD], ["GET DOWN TO THEIR LEVEL", 1400, 370, "level", GOLD], ["SPEAK SOFTLY · EYE CONTACT", 1400, 480, "softly", GOLD], ["ABOUT 30 SECONDS", 1400, 590, "thirty", TEAL]] },
  /* 49 */ { k: "remember that flood", f: (x, t, u, d) => vd(x, t, u, d, (x) => { level(x, 1250, 900, 560, lerp(0.9, 0.45, ramp(u, 2.0, 5.0, E.inOut))); dog(x, { x: 700, y: 860, s: 1.0, sit: 1, look: 0.4, ear: 0.5, eyes: "happy", rim: WARM, tail: wag(t, 0.5), hold: HOLD_ROPE }); }), p: [["REMEMBER THE FLOOD?", 960, 200, "flood", TEAL], ["CALM, WARM ATTENTION", 960, 920, "calm", GOLD]] },
  // 8 · THE TWIST
  /* 50 */ { k: "now here's the part that flips", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 380, GOLD, 0.35); text(x, "THE FLIP", 960, 600, { size: 120, weight: 800, fill: "#f6efe2", align: "center" }); }), s: [["swell", 0.2, -18]] },
  /* 51 */ { k: "you've been thinking about this", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pair(x, t, { eyes: "happy", dog: { hold: HOLD_PLUSH } }); const k = ramp(u, 4.0, 4.6, E.inOut); alpha(x, 1 - k, () => arrowTo(x, 1150, 420, 800, 420, 1, "#8a8f99")); alpha(x, k, () => arrowTo(x, 800, 420, 1150, 420, 1, GOLD)); }), p: [["ASKING SOMETHING FROM YOU?", 960, 200, "asking", TEAL], ["OFFERING SOMETHING TO YOU", 960, 940, "offering", GOLD]] },
  /* 52 */ { k: "remember the mistake", f: (x, t, u, d) => doorway(x, t, u, d, { opose: pose({ armR: [150, 30] }), dog: { hold: null, eyes: "dot", tail: 20 } }), p: [["REMEMBER THE MISTAKE?", 700, 220, "mistake", TEAL], ["THE GAME BEFORE HELLO", 700, 330, "hello", RED]] },
  /* 53 */ { k: "you respond to the toy", f: (x, t, u, d) => doorway(x, t, u, d, { cam: { cx: 960, cy: 600, s0: 1.2 }, dog: { hold: null, eyes: "dot", tail: 20 } }), p: [["YOU MISS THE MESSAGE", 700, 220, "message", RED]] },
  /* 54 */ { k: "the question at the start", f: (x, t, u, d) => vd(x, t, u, d, (x) => qMark(x, 960, 620, 1, GOLD)), p: [["WHAT IS YOUR DOG TELLING YOU?", 960, 200, "telling", GOLD]] },
  /* 55 */ { k: "and the answer isn't", f: (x, t, u, d) => vd(x, t, u, d, (x) => { sayWord(x, 600, 520, "THROW THIS", 1); crossOut(x, 600, 520, 180, ramp(u, 1.2, 1.6)); sayWord(x, 1320, 520, "PAY ATTENTION", ramp(u, 1.6, 2.0)); crossOut(x, 1320, 520, 200, ramp(u, 3.0, 3.4)); }), p: [] },
  /* 56 */ { k: "it's closer to", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 380, GOLD, 0.4); pair(x, t, { eyes: "happy", dog: { hold: HOLD_PLUSH } }); heart(x, 980, 400, 0.9 * ramp(u, 0.6, 1.0, E.out), "#e34a4a"); }), p: [["\"YOU'RE MY PERSON\"", 960, 200, "person", GOLD], ["\"I WANT TO BE CLOSE TO YOU\"", 960, 940, "close", GOLD]] },
  // 9 · CLOSE CALLBACK
  /* 57 */ { k: "go back to that moment", f: (x, t, u, d) => doorway(x, t, u, d, { cam: { cx: 1000, cy: 620, s0: 1.3, s1: 1.4 } }), p: [["BACK AT THE DOOR", 700, 260, "door", TEAL]] },
  /* 58 */ { k: "you thought it was about", f: (x, t, u, d) => doorway(x, t, u, d, { opose: KNEEL, ox: 1200, dog: { eyes: "happy" }, extra: (x) => glow(x, 1000, 600, 360, GOLD, 0.3 * ramp(u, 1.0, 2.0)) }), p: [["IT WAS NEVER ABOUT THE TOY", 700, 220, "never", GOLD]] },
  /* 59 */ { k: "it was about you walking", f: (x, t, u, d) => doorway(x, t, u, d, { opose: KNEEL, ox: 1200, dog: { eyes: "happy" }, extra: (x) => praise(x, u, 1000, 420, 1) }), p: [["IT WAS ABOUT YOU", 700, 220, "you", GOLD]] },
  /* 60 */ { k: "the toy was just the vessel", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 360, GOLD, 0.45); plush(x, 960, 560, 2.2, 0); heart(x, 960, 340, 0.9 * ramp(u, 0.6, 1.0, E.out), "#e34a4a"); }), p: [["THE VESSEL FOR ALL THAT FEELING", 960, 900, "vessel", GOLD]] },
  /* 61 */ { k: "which when you think", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 820, lie: 1, chin: 1, eyes: "happy", ear: 0.3, tail: wag(t, 0.3), hold: HOLD_PLUSH }, extra: (x) => owner(x, { x: 1150, flip: true, pose: KNEEL }) }), p: [["GENUINELY TOUCHING", 600, 220, "touching", GOLD]] },
  /* 62 */ { k: "also your couch cushion", f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 420, cy: 640, s0: 1.4 }, dog: null, extra: (x) => { for (let i = 0; i < 5; i++) circle(x, 300 + i * 70, 690 + (i % 2) * 20, 10, rgba("#bfe0ff", 0.8)); plush(x, 520, 660, 0.8, -20); } }), p: [["NOBODY'S PERFECT", 1300, 300, "perfect", TEAL]] },
  // 10 · END CTA (the right third stays clear from the end-card line on)
  /* 63 */ { k: "that's what your dog was telling", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pair(x, t, { eyes: "happy", dog: { hold: HOLD_PLUSH } }); }), p: [["COMMENT A BEHAVIOR TO DECODE", 960, 200, "comments", GOLD]] },
  /* 64 */ { k: "and if you want another one", f: (x, t, u, d) => safeStage(x, (x) => { rect(x, 0, FLOOR, 1240, 12, rgba("#f6efe2", 0.25), 6); dog(x, { x: 470, y: 960, s: 1.3, sit: 1, look: 1, ear: 1, eyes: "happy", tail: wag(t), rim: WARM, hold: HOLD_PLUSH }); const k = ramp(u, 1.4, 1.8, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, "M 1180 650 L 1240 680 L 1180 710 Z", "#f6efe2"); }); }), p: [["LIKE", 900, 380, "another", TEAL], ["SUBSCRIBE", 900, 490, "like", RED], ["WATCH NEXT", 1000, 600, "here", GOLD]], s: [["signal", 1.6, -18]] },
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
const END = SECONDS;
const wordTime = (i, key) => {
  const a = T[i], b = i + 1 < T.length ? T[i + 1] : END;
  const w = WORDS.find(([s, wt]) => wt >= a - 0.05 && wt < b && s.startsWith(key));
  return w ? Math.max(0, w[1] - a) : 0.3;
};
/** 0→1 as the key word of shot i is spoken (u = time into the shot) */
const wk = (u, i, key) => ramp(u, wordTime(i, key), wordTime(i, key) + 0.3, E.out);
const PILLS = SH.map((s, i) => (s.p || []).map(([str, px, py, at, acc]) => ({ str, px, py, at: typeof at === "number" ? at : wordTime(i, at), acc })));
const TAGS = ["tag-d", "tag-fs", "tag-a"];
export const CUES = [];
SH.forEach((s, i) => {
  PILLS[i].forEach((p, j) => CUES.push({ n: TAGS[(i + j) % 3], t: +(T[i] + p.at).toFixed(3), g: -10 }));
  (s.s || []).forEach(([n, at, g, dur]) => CUES.push(dur ? { n, t: +(T[i] + at).toFixed(3), g, d: dur } : { n, t: +(T[i] + at).toFixed(3), g }));
});
export const S = Object.fromEntries(T.map((v, i) => [`s${i + 1}`, v]));
/** pills whose key word was not found (fall back to 0.3 s) — checked by the stills script */
export const MISSING = SH.flatMap((s, i) => (s.p || []).filter(([, , , k]) => typeof k === "string" && !WORDS.find(([w, wt]) => wt >= T[i] - 0.05 && wt < (T[i + 1] ?? END) && w.startsWith(k))).map(([str]) => `${i + 1}:${str}`));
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
