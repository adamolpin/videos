// dog-stretch.js — Video 16, "Why Your Dog Stretches When They See You (What They're Really Telling You)" — Depth Theory
// structure (cold open, reversal, the basics, the old theory vs the later study, a second layer, the number, a "What would
// you actually do?" 1/2/3 block, a twist, a callback, the end CTA). Stickman Explainer over the Sollo voice at 1.25x.
// One owner only ("you", blue, faceless). On-screen numbers only as spoken (1970s · 414 · 16 · 2016 · 409 OF 414 ·
// 10 MINUTES · 30 SECONDS). Study cards carry the study name and the number only; no charts.
import { C, E, W, H, STAND, alpha, at, circle, ellipse, figure, finish, glow, layer, lerp, line, linGrad, path, ramp, rect, rgba, text, voidBg, walk, wob } from "../../stickman/kit.js";
import { GOLD, TEAL, RED, ICE, pill, bubble, flatMap, flat } from "../../stickman/broll.js";
import { dog, hallway, livingRoom, brainHead, scent, crossOut, heart, testRoom, bowl, clockFace, particles, OUTFIT, WARM, FLOOR } from "../dog-leave-house/dog.js";
import { WORDS } from "./words.js";

export const FPS = 24;
export const SECONDS = 381.2;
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
// ── V16 helpers ───────────────────────────────────────────────────────────────────────────────────────────────────
const COYOTE = { color: "#b89a6e", dark: "#7c6446", light: "#e3d1b0" };
const bowWag = (t, k = 1) => 55 + 22 * k * Math.sin(t * 13);
/** a dog in the play bow (b ramps it in) */
const bowDog = (x, t, o = {}) => dog(x, { y: FLOOR, s: 1, rim: WARM, bow: 1, look: 0.25, ear: 0.9, eyes: "happy", tail: bowWag(t), ...o });
/** the front door with the owner and bag; the dog drops into a bow */
const bowDoor = (x, t, u, d, o = {}) => doorway(x, t, u, d, { ...o, dog: o.dog === null ? null : { hold: null, sit: 0, bow: 1, look: 0.25, eyes: "happy", tail: bowWag(t), ...(o.dog || {}) } });
/** a thought bubble with a short quoted line */
const thought = (x, cx, cy, str, k = 1) => bubble(x, cx, cy, 80 + str.length * 30, 140, k, () => text(x, `"${str}"`, 0, 18, { size: 48, weight: 800, fill: "#2b2f3a", align: "center" }));
/** two dogs playing side by side: a stander and a bower facing each other */
const twoDogs = (x, t, o = {}) => {
  dog(x, { x: o.ax ?? 640, y: o.y ?? 860, s: o.s ?? 0.85, rim: WARM, bow: o.aBow ?? 1, look: 0.2, ear: 0.9, eyes: "happy", tail: bowWag(t), color: "#c8843c", ...(o.a || {}) });
  dog(x, { x: o.bx ?? 1300, y: o.y ?? 860, s: o.s ?? 0.85, flip: true, rim: WARM, bow: o.bBow ?? 0, look: 0.2, ear: 0.8, eyes: "happy", tail: wag(t, 0.8), color: "#2b2b2b", dark: "#111114", light: "#6b6b70", ...(o.b || {}) });
};
// 1/2/3 as the narration says "option one / two / three"
const OPTS16 = [["1", "WALK PAST\nQUICK \"HEY BUDDY\""], ["2", "STOP · CROUCH DOWN\nREALLY GREET THEM"], ["3", "SAY THEIR NAME\nCIRCLE BACK LATER"]];
const options = (x, ks, st = [0, 0, 0], sks = [1, 1, 1], cy = 600) => OPTS16.forEach(([l, lab], i) => optCard(x, 420 + i * 540, cy, l, lab, ks[i], st[i], sks[i]));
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
  // 1 · COLD OPEN
  /* 1 */ { k: "", f: (x, t, u, d) => doorway(x, t, u, d, { door: ramp(u, 0.2, 1.4), dog: null }), s: [["door", 0.6, -20]] },
  /* 2 */ { k: "before you've even set", f: (x, t, u, d) => bowDoor(x, t, u, d, { dog: { walk: u < 1.6 ? t * 14 : null, x: lerp(300, 880, ramp(u, 0, 1.6, E.out)), bow: ramp(u, 1.8, 2.3, E.out), look: 0.2 } }) },
  /* 3 */ { k: "front paws stretched way", f: (x, t, u, d) => bowDoor(x, t, u, d, { cam: { cx: 960, cy: 640, s0: 1.4, s1: 1.48 } }), p: [["FRONT PAWS OUT", 640, 240, "front", GOLD], ["CHEST LOW", 640, 350, "chest", GOLD], ["TAIL UP", 640, 460, "tail", GOLD]] },
  /* 4 */ { k: "you smell the familiar", f: (x, t, u, d) => bowDoor(x, t, u, d, {}), p: [["THAT LITTLE HUFF", 640, 240, "huff", TEAL]] },
  /* 5 */ { k: "and you probably think", f: (x, t, u, d) => bowDoor(x, t, u, d, { extra: (x) => thought(x, 1280, 300, "CUTE STRETCH", ramp(u, 2.4, 2.8, E.out)) }), p: [["\"THEY WERE NAPPING\"", 640, 240, "napping", TEAL]] },
  // 2 · REVERSAL + PROMISE
  /* 6 */ { k: "that's the wrong read", f: (x, t, u, d) => vd(x, t, u, d, (x) => { thought(x, 960, 480, "CUTE STRETCH", 1); crossOut(x, 960, 480, 260, ramp(u, 0.2, 0.6)); }), p: [["THE WRONG READ", 960, 820, "wrong", RED]], s: [["swell", 0.1, -18]] },
  /* 7 */ { k: "most owners see that", f: (x, t, u, d) => vd(x, t, u, d, (x) => bowDog(x, t, { x: 860, y: 860, eyes: "closed", tail: 30 })), p: [["\"A STRETCH AFTER A LONG NAP\"", 960, 200, "muscle", TEAL]] },
  /* 8 */ { k: "but researchers who study", f: (x, t, u, d) => vd(x, t, u, d, (x) => brainHead(x, 960, 560, 1.0, ramp(u, 0.3, 1.6) * 0.7)), p: [["CANINE COMMUNICATION", 960, 200, "communication", GOLD], ["STUDIED FOR DECADES", 960, 920, "decades", TEAL]] },
  /* 9 */ { k: "to something much more deliberate", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 320, GOLD, 0.3); bowDog(x, t, { x: 860, y: 860 }); }), p: [["MUCH MORE DELIBERATE", 960, 200, "deliberate", GOLD], ["THAN A YAWN WITH LEGS", 960, 920, "yawn", TEAL]] },
  /* 10 */ { k: "there's also one thing", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 300, RED, 0.25); qMark(x, 960, 620, ramp(u, 0.3, 0.7), "#f6efe2"); }), p: [["ONE THING MOST OWNERS GET WRONG", 960, 200, "wrong", RED], ["WE'LL GET TO THAT", 960, 900, "that", TEAL]] },
  // 3 · THE BASICS
  /* 11 */ { k: "first the basics", f: (x, t, u, d) => vd(x, t, u, d, (x) => bowDog(x, t, { x: 860, y: 860, opacity: ramp(u, 0.1, 0.5) })), p: [["THE BASICS", 960, 200, "basics", GOLD]] },
  /* 12 */ { k: "the posture has a name", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 660, 340, GOLD, 0.35 * ramp(u, 1.0, 1.6)); bowDog(x, t, { x: 860, y: 860, s: 1.1 }); }), p: [["THE PLAY BOW", 960, 200, "play", GOLD]], s: [["chime", 1.2, -22]] },
  /* 13 */ { k: "front legs extended forward", f: (x, t, u, d) => vd(x, t, u, d, (x) => { bowDog(x, t, { x: 860, y: 860, s: 1.1 }); arrowTo(x, 1340, 760, 1170, 840, wk(u, 12, "front")); arrowTo(x, 1340, 640, 1060, 760, wk(u, 12, "elbows")); arrowTo(x, 520, 420, 700, 640, wk(u, 12, "rear")); arrowTo(x, 380, 300, 560, 440, wk(u, 12, "tail")); }), p: [["FRONT LEGS FORWARD", 1500, 760, "front", GOLD], ["ELBOWS LOW", 1500, 640, "elbows", GOLD], ["REAR END UP", 520, 380, "rear", GOLD], ["TAIL RAISED", 380, 260, "tail", GOLD]] },
  /* 14 */ { k: "the foundational work goes", f: (x, t, u, d) => vd(x, t, u, d, (x) => studyCard(x, 960, 560, "ETHOLOGIST MARC BEKOFF", "1970s", "THE FOUNDATIONAL WORK", ramp(u, 0.1, 0.5))), p: [] },
  /* 15 */ { k: "in infant coyotes wolves", f: (x, t, u, d) => vd(x, t, u, d, (x) => { [[COYOTE, "coyotes"], [WOLF, "wolves"], [{ color: "#c8843c" }, "domestic"]].forEach(([c, key], i) => alpha(x, wk(u, 14, key), () => dog(x, { x: 330 + i * 560, y: 820, s: 0.6, bow: 1, look: 0.25, ear: 1, eyes: "dot", rim: WARM, tail: bowWag(t + i, 0.6), ...c }))); }), p: [["COYOTES", 440, 420, "coyotes", TEAL], ["WOLVES", 1000, 420, "wolves", TEAL], ["DOGS", 1560, 420, "domestic", GOLD]] },
  /* 16 */ { k: "and found that the bow", f: (x, t, u, d) => vd(x, t, u, d, (x) => { [COYOTE, WOLF, { color: "#c8843c" }].forEach((c, i) => dog(x, { x: 330 + i * 560, y: 820, s: 0.6, bow: 1, look: 0.25, ear: 1, eyes: "dot", rim: WARM, tail: 60, ...c })); glow(x, 960, 700, 700, GOLD, 0.15 * ramp(u, 0.6, 1.4)); }), p: [["REMARKABLY CONSISTENT", 960, 200, "consistent", GOLD]] },
  /* 17 */ { k: "when your dog drops into", f: (x, t, u, d) => living(x, t, u, d, { dog: null, extra: (x) => bowDog(x, t, { x: 860 }) }), p: [["A VERY OLD, VERY FIXED PLAYBOOK", 700, 220, "playbook", GOLD]] },
  /* 18 */ { k: "so what does it mean", f: (x, t, u, d) => vd(x, t, u, d, (x) => qMark(x, 960, 620, ramp(u, 0.1, 0.5), GOLD)) },
  /* 19 */ { k: "the short answer is", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pair(x, t, { dog: { bow: 1, sit: 0, eyes: "happy", tail: bowWag(t) } }); heart(x, 980, 420, 0.8 * ramp(u, 1.0, 1.4, E.out), "#e34a4a"); }), p: [["\"I WANT TO CONNECT WITH YOU\"", 960, 200, "connect", GOLD]] },
  // 4 · THE OLD THEORY → THE LATER STUDY
  /* 20 */ { k: "for a long time the", f: (x, t, u, d) => vd(x, t, u, d, (x) => twoDogs(x, t)), p: [["THE OLD THEORY", 960, 200, "dominant", TEAL], ["A DISCLAIMER", 960, 310, "disclaimer", GOLD]] },
  /* 21 */ { k: "way for dogs to say", f: (x, t, u, d) => vd(x, t, u, d, (x) => { twoDogs(x, t); thought(x, 700, 400, "I'M NOT", ramp(u, 2.6, 3.0, E.out)); }), p: [["LOOKS AGGRESSIVE?", 960, 200, "aggressive", RED]] },
  /* 22 */ { k: "bekoff's early work supported", f: (x, t, u, d) => vd(x, t, u, d, (x) => twoDogs(x, t, { bBow: 0, b: { head: 8 * Math.sin(t * 9), mouth: "open" } })), p: [["BOWS AROUND ROUGH BITE-SHAKES", 960, 200, "rough", TEAL]] },
  /* 23 */ { k: "but a later study", f: (x, t, u, d) => vd(x, t, u, d, (x) => { twoDogs(x, t); qMark(x, 960, 420, ramp(u, 1.6, 2.0), GOLD); }), p: [["A LATER STUDY · ADULT PET DOGS", 960, 200, "later", GOLD], ["INTO QUESTION", 960, 920, "question", RED]] },
  /* 24 */ { k: "it analyzed 414", f: (x, t, u, d) => vd(x, t, u, d, (x) => { studyCard(x, 960, 560, "ADULT PET DOGS", "414", "PLAY BOWS", ramp(u, 0.1, 0.4)); }), p: [["16 ADULT DOGS", 960, 900, "16", GOLD]] },
  /* 25 */ { k: "and found they most often", f: (x, t, u, d) => vd(x, t, u, d, (x) => { const k = ramp(u, 2.2, 2.6, E.out); twoDogs(x, t, { aBow: k, a: { sit: 0 }, b: { tail: lerp(20, wag(t, 0.8), k) } }); }), p: [["AFTER A BRIEF PAUSE", 960, 200, "pause", TEAL], ["THEN PLAY PICKS BACK UP", 960, 920, "picking", GOLD]] },
  /* 26 */ { k: "the researchers concluded that", f: (x, t, u, d) => vd(x, t, u, d, (x) => { twoDogs(x, t); loopArrows(x, t, 970, 600, 420, 200, ramp(u, 0.6, 1.2)); }), p: [["TO RESTART PLAY AFTER A PAUSE", 960, 200, "reinitiate", GOLD], ["NOT TO SOFTEN ROUGH MOMENTS", 960, 920, "soften", RED]] },
  /* 27 */ { k: "research on dog human", f: (x, t, u, d) => living(x, t, u, d, { dog: null, extra: (x) => { owner(x, { x: 1200, flip: true, pose: pose({ armR: [70, 20] }) }); bowDog(x, t, { x: 780 }); tug(x, 920, 800, 1150, 640, u); } }), p: [["DOGS BOW AT PEOPLE TOO", 700, 220, "people", GOLD], ["MOSTLY TUG · KEEP-AWAY", 700, 330, "tug", TEAL]] },
  /* 28 */ { k: "so when your dog bows", f: (x, t, u, d) => bowDoor(x, t, u, d, { extra: (x) => glow(x, 1000, 700, 320, GOLD, 0.3 * ramp(u, 1.4, 2.0)) }), p: [["THEY'RE REACHING OUT", 640, 240, "reaching", GOLD]] },
  /* 29 */ { k: "they're reopening the connection", f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 0 }, dog: null, extra: (x) => { dog(x, { x: 980, y: FLOOR, s: 0.9, lie: 1, chin: 1, eyes: "dot", ear: 0.3, rim: WARM, tail: 5 }); clockFace(x, 1500, 330, 70, null, null); } }), p: [["THE LONGEST PAUSE IN THEIR DAY", 640, 240, "longest", TEAL], ["THE HOURS YOU WERE GONE", 640, 350, "hours", TEAL]] },
  /* 30 */ { k: "if this is changing how", f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1.0, 1.05) } }, (x) => { voidBg(x, "#2f3c5e", 960, 600); bowDog(x, t, { x: 700, y: 960, s: 1.4 }); }), p: [["SUBSCRIBE", 1420, 420, "subscribe", RED]], s: [["signal", 1.6, -18]] },
  // 5 · LAYER 2: AIMED AT YOU
  /* 31 */ { k: "now a second layer", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pair(x, t, { dog: { bow: 1, sit: 0, eyes: "happy", tail: bowWag(t) } }); arrowTo(x, 830, 560, 1120, 470, ramp(u, 1.6, 2.2)); }), p: [["LAYER 2", 960, 200, "second", GOLD], ["AIMED AT YOU", 960, 940, "aim", GOLD]] },
  /* 32 */ { k: "researchers comparing dog dog", f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 958, 260, 4, 680, rgba("#f6efe2", 0.3), 2); dog(x, { x: 300, y: 860, s: 0.55, bow: 1, rim: WARM, eyes: "happy", tail: bowWag(t, 0.6) }); dog(x, { x: 780, y: 860, s: 0.55, flip: true, rim: WARM, eyes: "happy", color: "#2b2b2b", dark: "#111114", light: "#6b6b70", tail: wag(t, 0.6) }); dog(x, { x: 1160, y: 860, s: 0.55, bow: 1, rim: WARM, eyes: "happy", tail: bowWag(t, 0.6) }); owner(x, { x: 1640, y: 860, s: 0.7, flip: true }); }), p: [["DOG–DOG", 540, 260, "comparing", TEAL], ["DOG–HUMAN", 1380, 260, "-human", GOLD], ["NOT THE SAME", 960, 940, "same", RED]] },
  /* 33 */ { k: "in toy games dogs", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 780, sit: 1, look: 0.6, ear: 0.8, eyes: "happy", tail: wag(t, 1.2), hold: HOLD_PLUSH }, extra: (x) => owner(x, { x: 1150, flip: true }) }), p: [["TOYS OFFERED TO PEOPLE MORE READILY", 700, 220, "readily", GOLD]] },
  /* 34 */ { k: "so a bow aimed at", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pair(x, t, { dog: { bow: 1, sit: 0, eyes: "happy", tail: bowWag(t) } }); loopArrows(x, t, 980, 560, 380, 220, ramp(u, 0.6, 1.2)); }), p: [["A RELATIONSHIP WITH ITS OWN RULES", 960, 200, "relationship", GOLD]] },
  /* 35 */ { k: "dogs who grow up", f: (x, t, u, d) => living(x, t, u, d, { dog: null, extra: (x) => { owner(x, { x: 1150, flip: true }); bowDog(x, t, { x: 780 }); } }), p: [["WHICH SIGNALS GET A RESPONSE", 700, 220, "signals", GOLD]] },
  /* 36 */ { k: "if you've ever knelt", f: (x, t, u, d) => living(x, t, u, d, { dog: null, extra: (x) => { owner(x, { x: 1200, flip: true, pose: KNEEL }); bowDog(x, t, { x: 760, tail: bowWag(t, 1.4) }); praise(x, u, 1040, 420, ramp(u, 2.6, 3.0)); } }), p: [["KNELT · SMILED · PETTED", 700, 220, "knelt", GOLD], ["\"THIS WORKS\"", 700, 330, "works", TEAL]] },
  /* 37 */ { k: "so part of what you're", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 560, y: 860, s: 0.8, bow: 1, ear: 1, eyes: "dot", rim: WARM, tail: 60, ...WOLF }); alpha(x, wk(u, 36, "part"), () => bowDog(x, t, { x: 1300, y: 860, s: 0.8 })); }), p: [["ANCIENT INSTINCT", 560, 300, "ancient", TEAL], ["+ YOUR DOG FIGURED YOU OUT", 1300, 300, "figured", GOLD]] },
  /* 38 */ { k: "they've been running that", f: (x, t, u, d) => vd(x, t, u, d, (x) => { journal(x, 1300, 560, ramp(u, 0.2, 0.6)); bowDog(x, t, { x: 640, y: 860, s: 0.9 }); }), p: [["A LIFELONG EXPERIMENT", 960, 200, "experiment", TEAL], ["YOU'VE BEEN THE DATA", 960, 940, "data", GOLD]] },
  // 6 · THE NUMBER
  /* 39 */ { k: "now for the number", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 340, GOLD, 0.35); text(x, "THE NUMBER", 960, 600, { size: 110, weight: 800, fill: "#f6efe2", align: "center" }); }), s: [["chime", 0.2, -20]] },
  /* 40 */ { k: "in that same study", f: (x, t, u, d) => vd(x, t, u, d, (x) => { studyCard(x, 960, 560, "THE SAME STUDY", "2016", "414 BOWS", wk(u, 39, "2016")); }), p: [] },
  /* 41 */ { k: "409 of the 414", f: (x, t, u, d) => vd(x, t, u, d, (x) => { studyCard(x, 960, 560, "BOWS GIVEN IN VIEW", "409 OF 414", "WITHIN EACH OTHER'S VISUAL FIELD", ramp(u, 0.0, 0.3), 900, 420); }), p: [] },
  /* 42 */ { k: "in most of the few", f: (x, t, u, d) => vd(x, t, u, d, (x) => { twoDogs(x, t, { b: { flip: false, eyes: "dot" }, aBow: 1, a: { mouth: wk(u, 41, "barked") > 0.5 ? "open" : undefined } }); if (wk(u, 41, "barked") > 0) soundWave(x, 820, 560, u, GOLD, wk(u, 41, "barked")); }), p: [["CAN'T SEE EACH OTHER?", 960, 200, "couldn't", TEAL], ["THE BOWING DOG BARKED", 960, 940, "barked", GOLD]] },
  /* 43 */ { k: "dogs aren't bowing into", f: (x, t, u, d) => vd(x, t, u, d, (x) => { twoDogs(x, t); dotLine(x, 820, 620, 1190, 560, u); }), p: [["NOT INTO EMPTY SPACE", 960, 200, "empty", RED], ["MAKING SURE THEY'RE SEEN", 960, 940, "making", GOLD]] },
  /* 44 */ { k: "the bow is directed", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pair(x, t, { dog: { bow: 1, sit: 0, eyes: "happy", tail: bowWag(t) } }); arrowTo(x, 830, 560, 1120, 470, ramp(u, 0.3, 0.9)); }), p: [["DIRECTED", 960, 200, "directed", GOLD], ["A MESSAGE WITH A SPECIFIC RECIPIENT", 960, 940, "recipient", GOLD]] },
  /* 45 */ { k: "and when you're the one", f: (x, t, u, d) => bowDoor(x, t, u, d, { extra: (x) => glow(x, 1330, 520, 300, GOLD, 0.3 * ramp(u, 1.6, 2.2)) }), p: [["THAT RECIPIENT IS YOU", 640, 240, "recipient", GOLD]] },
  // 7 · WHAT WOULD YOU ACTUALLY DO?
  /* 46 */ { k: "what would you actually", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 540, 420, GOLD, 0.35); text(x, "WHAT WOULD YOU", 960, 500, { size: 96, weight: 800, fill: "#f6efe2", align: "center" }); text(x, "ACTUALLY DO?", 960, 620, { size: 96, weight: 800, fill: GOLD, align: "center" }); }), s: [["chime", 0.2, -20]] },
  /* 47 */ { k: "you walk in after", f: (x, t, u, d) => bowDoor(x, t, u, d, { dog: { bow: ramp(u, 1.8, 2.3, E.out) } }), p: [["THREE REALISTIC OPTIONS", 640, 240, "three", GOLD]] },
  /* 48 */ { k: "you could walk past", f: (x, t, u, d) => vd(x, t, u, d, (x) => options(x, [wk(u, 47, "walk"), wk(u, 47, "stop"), wk(u, 47, "glance")])), p: [] },
  /* 49 */ { k: "pick one before", f: (x, t, u, d) => vd(x, t, u, d, (x) => { options(x, [1, 1, 1]); for (let i = 0; i < 3; i++) glow(x, 420 + i * 540, 600, 260, GOLD, 0.18 * (0.5 + 0.5 * Math.sin(t * 4 - i * 2))); }), p: [["PICK ONE", 960, 200, "pick", GOLD]] },
  /* 50 */ { k: "option one misses", f: (x, t, u, d) => vd(x, t, u, d, (x) => options(x, [1, 1, 1], [1, 0, 0], [ramp(u, 0.4, 1.0), 1, 1])), p: [["MISSES THE MOMENT", 960, 200, "misses", RED]] },
  /* 51 */ { k: "it's a little like", f: (x, t, u, d) => vd(x, t, u, d, (x) => options(x, [1, 1, 1], [1, 0, 0])), p: [["LIKE NODDING AT A HANDSHAKE", 960, 200, "nodding", TEAL]] },
  /* 52 */ { k: "option three is better", f: (x, t, u, d) => vd(x, t, u, d, (x) => options(x, [1, 1, 1], [1, 0, 1], [1, 1, ramp(u, 2.0, 2.6)])), p: [["THE WINDOW MATTERS", 960, 200, "window", GOLD], ["A REAL-TIME SIGNAL", 960, 940, "real", TEAL]] },
  /* 53 */ { k: "signal circling back", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 800, lie: 1, chin: 1, eyes: "closed", ear: 0.3, tail: 5 }, extra: (x) => clockFace(x, 1500, 330, 70, null, null) }), p: [["10 MINUTES LATER", 700, 220, "10", TEAL], ["A DIFFERENT INTERACTION", 700, 330, "different", RED]] },
  /* 54 */ { k: "option two is the right", f: (x, t, u, d) => vd(x, t, u, d, (x) => options(x, [1, 1, 1], [1, 2, 1], [1, ramp(u, 0.2, 0.8), 1])), p: [["2 IS THE RIGHT ONE", 960, 200, "right", GOLD]], s: [["chime", 0.4, -20]] },
  /* 55 */ { k: "to be long get low", f: (x, t, u, d) => living(x, t, u, d, { dog: null, extra: (x) => { owner(x, { x: 1180, flip: true, pose: KNEEL }); dog(x, { x: 760, y: FLOOR, sit: 1, look: 0.7, ear: 0.6, eyes: "happy", rim: WARM, tail: wag(t, 1.2) }); dotLine(x, 860, 520, 1100, 470, u); } }), p: [["GET LOW", 1400, 260, "low", GOLD], ["EYE CONTACT", 1400, 370, "eye", GOLD], ["30 SECONDS", 1400, 480, "30", TEAL], ["FOCUSED ATTENTION", 1400, 590, "focused", GOLD]] },
  /* 56 */ { k: "remember what the science", f: (x, t, u, d) => vd(x, t, u, d, (x) => { twoDogs(x, t); loopArrows(x, t, 970, 600, 420, 200, 1); }), p: [["RESTARTING AFTER A PAUSE", 960, 200, "restarting", GOLD], ["RESUME IT · DON'T DEFER IT", 960, 940, "resume", GOLD]] },
  /* 57 */ { k: "that 30 seconds tells", f: (x, t, u, d) => living(x, t, u, d, { dog: null, extra: (x) => { owner(x, { x: 1180, flip: true, pose: KNEEL }); dog(x, { x: 760, y: FLOOR, sit: 1, look: 0.7, ear: 0.6, eyes: "happy", rim: WARM, tail: wag(t, 1.4) }); praise(x, u, 1040, 420, 1); } }), p: [["THE PAUSE IS OVER", 700, 220, "pause", GOLD], ["YOU'RE BACK", 700, 330, "back", GOLD]] },
  // 8 · THE TWIST
  /* 58 */ { k: "now here's the part", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 380, GOLD, 0.35); text(x, "THE FLIP", 960, 600, { size: 120, weight: 800, fill: "#f6efe2", align: "center" }); }), s: [["swell", 0.2, -18]] },
  /* 59 */ { k: "remember how i said", f: (x, t, u, d) => vd(x, t, u, d, (x) => thought(x, 960, 520, "JUST A STRETCH", ramp(u, 0.2, 0.6, E.out))), p: [["MOST OWNERS' READ", 960, 820, "stretch", TEAL]] },
  /* 60 */ { k: "it's not that the stretch", f: (x, t, u, d) => vd(x, t, u, d, (x) => bowDog(x, t, { x: 860, y: 860, eyes: "closed", tail: 25 })), p: [["SOMETIMES IT REALLY IS A STRETCH", 960, 200, "sometimes", TEAL], ["THE KEY IS CONTEXT", 960, 940, "context", GOLD]] },
  /* 61 */ { k: "your dog is waking up", f: (x, t, u, d) => layer(x, {}, (x) => { living(x, t, u, d, { dog: null, extra: (x) => bowDog(x, t, { x: 860, eyes: "closed", tail: 25 }) }); rect(x, 0, 0, 1920, 1080, "rgba(10,14,30,0.45)"); }), p: [["ALONE · WAKING UP", 700, 220, "waking", TEAL], ["JUST LOOSENING UP", 700, 330, "loosening", TEAL]] },
  /* 62 */ { k: "but if they drop into", f: (x, t, u, d) => bowDoor(x, t, u, d, { extra: (x) => glow(x, 1000, 700, 320, GOLD, 0.3 * ramp(u, 1.0, 1.6)) }), p: [["THE MOMENT THEY SEE YOU", 640, 240, "moment", GOLD], ["NOT A COINCIDENCE", 640, 350, "coincidence", GOLD]] },
  /* 63 */ { k: "the shape is identical", f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 0, 0, 960, 1080, "rgba(10,14,30,0.5)"); rect(x, 958, 200, 4, 760, rgba("#f6efe2", 0.3), 2); bowDog(x, t, { x: 400, y: 860, s: 0.75, eyes: "closed", tail: 25 }); bowDog(x, t, { x: 1220, y: 860, s: 0.75 }); owner(x, { x: 1680, y: 860, s: 0.75, flip: true }); }), p: [["SAME SHAPE", 960, 200, "shape", GOLD], ["DIFFERENT TRIGGER", 960, 940, "trigger", RED]] },
  /* 64 */ { k: "which is exactly why", f: (x, t, u, d) => bowDoor(x, t, u, d, { cam: { cx: 1100, cy: 600, s0: 1.2, s1: 1.25 }, extra: (x) => glow(x, 1330, 520, 300, GOLD, 0.35 * ramp(u, 1.6, 2.2)) }), p: [["WHAT SET IT OFF WAS YOU", 700, 240, "set", GOLD]] },
  // 9 · CLOSE CALLBACK
  /* 65 */ { k: "so go back to that", f: (x, t, u, d) => doorway(x, t, u, d, { door: ramp(u, 1.4, 2.6), dog: null, cam: { cx: 1100, cy: 600, s0: 1.2, s1: 1.25 } }), p: [["BACK AT THE DOOR", 700, 240, "door", TEAL]] },
  /* 66 */ { k: "your dog drops into the bow front", f: (x, t, u, d) => bowDoor(x, t, u, d, { cam: { cx: 960, cy: 640, s0: 1.35, s1: 1.42 }, dog: { bow: ramp(u, 0.1, 0.5, E.out) } }), p: [["FRONT PAWS OUT · REAR UP · TAIL GOING", 960, 240, "front", GOLD]] },
  /* 67 */ { k: "now you know what's", f: (x, t, u, d) => bowDoor(x, t, u, d, {}), p: [["THEY'VE BEEN WAITING", 640, 240, "waiting", TEAL], ["THE PAUSE IS OVER", 640, 350, "pause", GOLD]] },
  /* 68 */ { k: "and they're telling you in", f: (x, t, u, d) => doorway(x, t, u, d, { opose: KNEEL, ox: 1360, dog: { hold: null, sit: 1, eyes: "happy", tail: wag(t, 1.4) }, extra: (x) => praise(x, u, 1000, 420, 1) }), p: [["THE BEST THING THAT WALKED THROUGH THAT DOOR", 900, 220, "best", GOLD]] },
  /* 69 */ { k: "probably the best thing", f: (x, t, u, d) => doorway(x, t, u, d, { opose: KNEEL, ox: 1360, dog: { hold: null, sit: 1, eyes: "happy", tail: wag(t, 1.4) }, extra: (x) => heart(x, 1000, 380, 0.7 * ramp(u, 1.4, 1.8, E.out), "#e34a4a") }), p: [["ANY DOOR, EVER", 700, 220, "any", GOLD]] },
  /* 70 */ { k: "which honestly is a lot", f: (x, t, u, d) => doorway(x, t, u, d, { opose: KNEEL, ox: 1360, dog: { hold: null, sit: 1, eyes: "happy", tail: wag(t, 1.0) } }), p: [["A LOT OF PRESSURE", 700, 220, "pressure", TEAL], ["30 SECONDS · A FAIR TRADE", 700, 330, "fair", GOLD]] },
  // 10 · END CTA (the right third stays clear from the end-card line on)
  /* 71 */ { k: "that's what your dog was", f: (x, t, u, d) => vd(x, t, u, d, (x) => pair(x, t, { dog: { bow: 1, sit: 0, eyes: "happy", tail: bowWag(t) } })), p: [["COMMENT A BEHAVIOR TO DECODE", 960, 200, "comments", GOLD]] },
  /* 72 */ { k: "and if you want another", f: (x, t, u, d) => safeStage(x, (x) => { rect(x, 0, FLOOR, 1240, 12, rgba("#f6efe2", 0.25), 6); bowDog(x, t, { x: 520, y: 900, s: 1.1 }); const k = ramp(u, 1.4, 1.8, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, "M 1180 650 L 1240 680 L 1180 710 Z", "#f6efe2"); }); }), p: [["LIKE", 900, 380, "another", TEAL], ["SUBSCRIBE", 900, 490, "like", RED], ["WATCH NEXT", 1000, 600, "here", GOLD]], s: [["signal", 1.6, -18]] },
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
