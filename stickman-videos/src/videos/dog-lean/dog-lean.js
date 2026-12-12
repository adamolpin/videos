// dog-lean.js — Video 22, "Why Your Dog Leans On You (What They're Really Telling You)" — Depth Theory structure (cold
// open at the kitchen counter, reversal, not dominance, closeness (AKC / Dr. Burch, the 2003 oxytocin study), attention,
// security (Burch's vet story, the weighted-blanket idea flagged as untested), reading you, "What would you actually do?"
// 1/2/3 with "which response fits" each kind of lean, the twist (1998 attachment study), a callback, the CTA).
// One owner only ("you", blue, faceless); others grey. On-screen numbers only as spoken (2003 · 5 TO 24 · 1998 · 51).
import { C, E, W, H, STAND, alpha, at, clamp, circle, ellipse, figure, finish, glow, layer, lerp, line, linGrad, path, ramp, rect, rgba, text, voidBg, walk, wob } from "../../stickman/kit.js";
import { GOLD, TEAL, RED, ICE, pill, bubble, flatMap, flat } from "../../stickman/broll.js";
import { dog, hallway, livingRoom, brainHead, scent, crossOut, heart, testRoom, bowl, clockFace, particles, OUTFIT, WARM, FLOOR, DOG, dogHead } from "../dog-leave-house/dog.js";
import { WORDS } from "./words.js";

export const FPS = 24;
export const SECONDS = 343.9;
export const PHOTOS = {};
export const IMG = {};

// ── people and the dog ──────────────────────────────────────────────────────────────────────────────────────────
const push = (u, d, s0 = 1, s1 = null) => lerp(s0, s1 ?? s0 * 1.03, ramp(u, 0, d, E.linear));
const wag = (t, k = 1) => 30 + 28 * k * Math.sin(t * 13);
const pose = (o = {}) => ({ ...STAND, ...o });
const FACELESS = { eyes: "none", mouth: "none" };
const GREY = { hoodie: "#8b9096", dark: "#6e7276", shade: "#5a5e62", strings: "#e8eef8" };
// the owner has a face again (Adam, seq 442): white dot eyes and a small smile, as in the first videos
const OWNER_FACE = { eyes: "dot", mouth: "smile" };
const owner = (x, o = {}) => figure(x, { tone: "hero", hair: "quiff", outfit: OUTFIT, rim: WARM, y: FLOOR, s: 0.92, ...o, face: { ...OWNER_FACE, ...(o.face || {}) } });
const grey = (x, o = {}) => figure(x, { tone: "hero", hair: "bun", outfit: GREY, rim: null, y: FLOOR, s: 0.92, ...o, face: FACELESS });
const walker = (x, t, o = {}, who = owner) => who(x, { ...o, pose: pose(walk(t * 7.5)) });
const pup = (x, t, o = {}) => dog(x, { x: 600, y: FLOOR, s: 1, rim: WARM, tail: wag(t, o.happy ? 1 : 0.25), head: 2 * wob(t, 3), ...o });
const KNEEL = pose({ bob: 140, lean: 10, legL: [85, -90], legR: [5, -85], armR: [62, 14], armL: [48, 22] });
const SEAT = pose({ bob: 105, legL: [82, 86], legR: [78, 82], armL: [30, 40], armR: [24, 46] });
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
const PET = pose({ bob: 105, legL: [82, 86], legR: [78, 82], armL: [30, 40], armR: [70, 30] });
const FLOORSIT = pose({ bob: 150, legL: [90, 94], legR: [80, 84], armL: [40, 40], armR: [30, 50] });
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

// ── V17 helpers ───────────────────────────────────────────────────────────────────────────────────────────────────
/** a dog doing zoomies: laps an ellipse (rx wide, ry deep) at full speed, low, back end tucked, with a speed trail */
const zoomDog = (x, t, o = {}) => {
  const a = t * (o.sp ?? 3.0) + (o.ph ?? 0);
  const cx = o.cx ?? 960, rx = o.rx ?? 480, ry = o.ry ?? 50, y0 = o.y ?? FLOOR;
  const px = cx + rx * Math.cos(a), py = y0 + ry * Math.sin(a);
  const sc = (o.s ?? 0.8) * (1 + 0.1 * Math.sin(a));
  const right = -Math.sin(a) > 0;
  if (o.trail !== false) for (let k = 1; k <= 4; k++) { const b = a - k * 0.09; alpha(x, 0.32 - k * 0.07, () => line(x, cx + rx * Math.cos(b) + (right ? -60 : 60) * sc, y0 + ry * Math.sin(b) - 120 * sc, cx + rx * Math.cos(b) + (right ? -160 : 160) * sc, y0 + ry * Math.sin(b) - 120 * sc, 10 * sc, "#f6efe2")); }
  dog(x, { x: px, y: py, s: sc, flip: !right, walk: t * 26, spin: right ? 6 : 6, ear: 0.15, eyes: o.eyes ?? "happy", mouth: o.mouth ?? "pant", rim: WARM, tail: o.tail ?? -8, head: -6, ...(o.dog || {}) });
};
/** a little bunch of keys */
const keys = (x, cx, cy) => { x.save(); x.strokeStyle = GOLD; x.lineWidth = 6; x.beginPath(); x.arc(cx, cy, 16, 0, Math.PI * 2); x.stroke(); x.restore(); rect(x, cx + 6, cy + 8, 10, 46, GOLD, 4); rect(x, cx - 18, cy + 10, 10, 38, "#c9ced6", 4); };
/** the owner just in from the door, coat on, keys in hand (no bag) */
const keyDoor = (x, t, u, d, o = {}) => doorway(x, t, u, d, { bag: false, ...o, dog: o.dog === undefined ? null : o.dog, extra: (x) => { keys(x, (o.ox ?? 1330) - 95, FLOOR - 330); if (o.extra) o.extra(x); } });
/** a vase on a little table */
const vase = (x, cx, y = FLOOR, s = 1) => at(x, cx, y, 0, s, s, () => { rect(x, -70, -150, 140, 14, "#8a6440", 6); rect(x, -10, -136, 20, 136, "#6b4b2f", 4); path(x, "M -30 -150 Q -46 -210 -20 -250 L 20 -250 Q 46 -210 30 -150 Z", "#3a7bd5"); rect(x, -18, -262, 36, 14, "#2f63b0", 6); path(x, "M -6 -262 L -30 -330 M 6 -262 L 26 -320", "#3f7a5a"); line(x, 0, -262, -26, -326, 6, "#3f7a5a"); line(x, 0, -262, 26, -318, 6, "#3f7a5a"); circle(x, -26, -330, 14, "#e34a4a"); circle(x, 26, -322, 14, GOLD); });
/** a bathtub (with bubbles) at (cx, floor) */
const tub = (x, cx, y = FLOOR, s = 1, t = 0) => at(x, cx, y, 0, s, s, () => { rect(x, -260, -230, 520, 170, "#f4f6f9", 40); rect(x, -240, -220, 480, 40, "#bfe0ff", 20); for (let i = 0; i < 7; i++) circle(x, -200 + i * 66, -226 - 8 * Math.sin(t * 3 + i), 18 + (i % 3) * 6, "#ffffff"); rect(x, -220, -60, 30, 60, "#c9ced6", 8); rect(x, 190, -60, 30, 60, "#c9ced6", 8); });
/** a volcano that builds (k 0..1) and erupts (e 0..1) */
const volcano = (x, t, cx, cy, k, e) => {
  path(x, `M ${cx - 300} ${cy + 200} L ${cx - 70} ${cy - 120} L ${cx + 70} ${cy - 120} L ${cx + 300} ${cy + 200} Z`, "#5a4a3e");
  path(x, `M ${cx - 70} ${cy - 120} L ${cx + 70} ${cy - 120} L ${cx + 40} ${cy - 60} L ${cx - 40} ${cy - 60} Z`, "#3e322a");
  glow(x, cx, cy - 120, 120 + 160 * k, "#ff7a2f", 0.2 + 0.4 * k);
  if (e > 0) for (let i = 0; i < 14; i++) { const p = (e * 1.6 + i * 0.07) % 1; const ang = -Math.PI / 2 + (i - 7) * 0.12; alpha(x, (1 - p) * Math.min(1, e * 3), () => circle(x, cx + Math.cos(ang) * p * 420, cy - 120 + Math.sin(ang) * p * 420 + p * p * 200, 16 - p * 8, i % 2 ? "#ff7a2f" : GOLD)); }
};
/** small icons for the stress list */
const iconBath = (x, cx, cy) => tub(x, cx, cy + 90, 0.35, 0);
const iconScissors = (x, cx, cy) => { x.save(); x.strokeStyle = "#c9ced6"; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.moveTo(cx - 50, cy - 60); x.lineTo(cx + 40, cy + 40); x.moveTo(cx + 50, cy - 60); x.lineTo(cx - 40, cy + 40); x.stroke(); x.lineWidth = 9; x.beginPath(); x.arc(cx - 50, cy + 56, 20, 0, Math.PI * 2); x.arc(cx + 50, cy + 56, 20, 0, Math.PI * 2); x.stroke(); x.restore(); };
const iconVet = (x, cx, cy) => { rect(x, cx - 80, cy - 70, 160, 140, "#f4f6f9", 18); rect(x, cx - 14, cy - 44, 28, 88, "#3cc47c", 6); rect(x, cx - 44, cy - 14, 88, 28, "#3cc47c", 6); };
const iconLeash = (x, cx, cy) => leash(x, cx, cy - 40, 0.8);
/** a treat held low and still */
const treat = (x, cx, cy) => at(x, cx, cy, -15, 1, 1, () => { rect(x, -26, -10, 52, 20, "#c58a4a", 10); circle(x, -26, -8, 12, "#c58a4a"); circle(x, -26, 8, 12, "#c58a4a"); circle(x, 26, -8, 12, "#c58a4a"); circle(x, 26, 8, 12, "#c58a4a"); });
const PUPPY = { color: "#e9c27a", dark: "#b88f4f", light: "#fbe9c6" };
const SENIOR = { color: "#b9a487", dark: "#857360", light: "#efe6d8" };// ── V18 helpers ───────────────────────────────────────────────────────────────────────────────────────────────────
// 1/2/3 as the narration says "option one / two / three"
const OPTS16 = [["1", "PUSH THEM OFF\nBACK TO THE SCREEN"], ["2", "LET THEM STAY\nIGNORE THEM"], ["3", "30 SECONDS · EYE\nCONTACT · REDIRECT"]];
const PUSHP = pose({ bob: 105, legL: [82, 86], legR: [78, 82], armL: [88, 6], armR: [96, 4] });
/** a flat TV on a low cabinet, its screen flickering */
const tv = (x, t, cx = 1420, cy = 600) => {
  rect(x, cx - 170, cy + 120, 340, 150, "#6b4b2f", 10);
  rect(x, cx - 200, cy - 130, 400, 240, "#1d2230", 12);
  rect(x, cx - 186, cy - 116, 372, 212, "#5f8fd0", 6);
  glow(x, cx, cy, 260, ICE, 0.18 + 0.06 * Math.sin(t * 7) + 0.04 * Math.sin(t * 17));
};
/** a laptop resting on the seated owner's lap */
const lapLaptop = (x, cx = 520, cy = 650) => { rect(x, cx - 70, cy - 10, 150, 16, "#c9ced6", 6); at(x, cx - 66, cy - 6, -70, 1, 1, () => { rect(x, 0, -6, 120, 12, "#2b3554", 4); }); glow(x, cx - 40, cy - 60, 90, ICE, 0.3); };
/** the dog reared up, front paws planted on the seated owner's chest (faces left) */
const climbDog = (x, t, o = {}) => dog(x, { x: o.x ?? 640, y: o.y ?? FLOOR, s: o.s ?? 0.78, jump: o.k ?? 1, flip: true, look: o.look ?? 0.5, ear: 0.7, eyes: o.eyes ?? "dot", rim: WARM, tail: wag(t, o.wag ?? 0.5), mouth: o.mouth, ...(o.dog || {}) });
/** the couch at night: the owner seated (x 380), the TV on; dogFn draws the dog */
const couchTV = (x, t, u, d, o = {}) =>
  living(x, t, u, d, {
    cam: o.cam || { cx: 820, cy: 600, s0: 1.18 },
    set: { eve: 0.8 },
    dog: null,
    under: (x) => tv(x, t),
    extra: (x) => {
      owner(x, { x: 380, y: 850, s: 0.85, pose: o.opose || SEAT });
      if (o.laptop) lapLaptop(x);
      if (o.dogFn) o.dogFn(x);
      if (o.extra) o.extra(x);
    },
  });
const crown = (x, cx, cy, s = 1, k = 1) => alpha(x, k, () => at(x, cx, cy, 0, s, s, () => { path(x, "M -70 40 L -80 -40 L -40 0 L 0 -60 L 40 0 L 80 -40 L 70 40 Z", GOLD); rect(x, -72, 30, 144, 24, "#d9a52f", 6); [-40, 0, 40].forEach((ex) => circle(x, ex, 42, 8, RED)); }));
/** a percent card: header, "ABOUT 130%" */
const pctCard = (x, cx, cy, head, big, k = 1) =>
  alpha(x, k, () => {
    studyCard(x, cx, cy, head, null, null, 1, 700, 380);
    text(x, big, cx, cy + 60, { size: 96, weight: 800, fill: "#2b2f3a", align: "center" });
  });
/** the puzzle-box test room: the dog at the box (x 760), a chair at x 1300; who: "owner" | "stranger" | null; k fades them */
const puzzleRoom = (x, t, u, d, o = {}) =>
  room(x, t, u, d, (x) => {
    chair(x, 1300);
    if (o.who) alpha(x, o.k ?? 1, () => (o.who === "stranger" ? figure(x, { tone: "hero", hair: "quiff", outfit: { ...GREY, hoodie: "#70757b", dark: "#5c6066" }, rim: null, x: 1310, y: 860, s: 0.8, flip: true, pose: SEAT, face: FACELESS }) : grey(x, { x: 1310, y: 860, s: 0.8, flip: true, pose: o.cheer ? pose({ bob: 105, legL: [82, 86], legR: [78, 82], armL: [30, 40], armR: [120, 30] }) : SEAT })));
    puzzle(x, 760, 860, o.box ?? 0);
    dog(x, { x: 560, y: 860, s: 0.7, look: -0.8, head: -8 + 6 * Math.sin(t * (o.busy ?? 4)), ear: 0.7, rim: WARM, tail: wag(t, 0.6), eyes: "dot" });
    if (o.extra) o.extra(x);
  }, { s0: 1.0 });

// ── V22 helpers ───────────────────────────────────────────────────────────────────────────────────────────────────
const LEANS = pose({ bob: 105, lean: 20, legL: [82, 86], legR: [78, 82], armL: [30, 40], armR: [62, 34] });
const COUNTER = pose({ armR: [42, 48], armL: [30, 20] });
const LEANBACK = pose({ lean: -8, armR: [40, 30], armL: [30, 20] });
const STIFF = { sit: 0, ear: 1, tail: 70, eyes: "wide", look: 0, head: -4 };
const TENSE = (t) => ({ ear: 1, tail: -16, eyes: "whale", head: 2 * Math.sin(t * 7) });
/** the dog pressed into a standing owner's legs: drawn in front, tipped toward them about its feet (k 0..1) */
const leanDog = (x, t, o = {}) => at(x, o.x ?? 1000, o.y ?? FLOOR, -5 * (o.k ?? 1), 1, 1, () => dog(x, { x: 0, y: 0, s: o.s ?? 0.85, flip: true, look: o.look ?? 0.15, head: o.head ?? -4, ear: o.ear ?? 0.4, eyes: o.eyes ?? "closed", rim: WARM, tail: o.tail ?? wag(t, 0.25), walk: o.walk, ...(o.dog || {}) }));
/** the kitchen: counter on the left, the fridge on the right; the owner stands at the counter (x 900, facing it) */
const kitchen = (x, t, u, d, o = {}) => {
  const c = o.cam || {};
  layer(x, { cam: { cx: c.cx ?? 960, cy: c.cy ?? 540, s: push(u, d, c.s0 ?? 1, c.s1) } }, (x) => {
    x.fillStyle = linGrad(x, 0, -100, 0, FLOOR, [[0, "#e6dccb"], [1, "#d6c9b2"]]);
    x.fillRect(-400, -200, 2720, FLOOR + 200);
    rect(x, -400, 380, 1240, 160, "#efe9de");
    for (let i = 0; i < 4; i++) line(x, -400, 380 + i * 40, 840, 380 + i * 40, 2, rgba("#c9bfae", 0.6), "butt");
    for (let j = 0; j < 31; j++) line(x, -400 + j * 40, 380, -400 + j * 40, 540, 2, rgba("#c9bfae", 0.6), "butt");
    rect(x, -120, 110, 860, 230, "#9c7a52", 10);
    for (let j = 0; j < 4; j++) rect(x, -100 + j * 210, 130, 190, 190, "#a88660", 8);
    rect(x, -400, 574, 1220, 296, "#8a6440");
    for (let j = 0; j < 4; j++) { rect(x, -380 + j * 300, 600, 280, 250, "#96704a", 8); rect(x, -260 + j * 300, 620, 40, 10, "#d9c7a8", 4); }
    rect(x, -400, 536, 1250, 40, "#f2efe9", 8);
    rect(x, 1540, 230, 300, 640, "#e3e7ec", 18);
    line(x, 1540, 470, 1840, 470, 5, "#c3c9d1", "butt");
    rect(x, 1566, 300, 16, 120, "#a9b0ba", 6);
    rect(x, 1566, 500, 16, 170, "#a9b0ba", 6);
    x.fillStyle = linGrad(x, 0, FLOOR, 0, 1200, [[0, "#b48a5c"], [1, "#8f6a43"]]);
    x.fillRect(-400, FLOOR, 2720, 500);
    if (o.under) o.under(x);
    if (o.owner !== false) owner(x, { x: o.ox ?? 900, y: FLOOR, flip: true, pose: o.opose || COUNTER });
    if (o.dog !== null) leanDog(x, t, { x: 1000, ...(o.dog || {}) });
    if (o.extra) o.extra(x);
  });
};
/** the sofa: owner seated (x 380); the dog standing at dx, pressed into the knees */
const couchLean = (x, t, u, d, o = {}) =>
  living(x, t, u, d, {
    cam: o.cam || { cx: 760, cy: 600, s0: 1.2 },
    set: o.set,
    dog: null,
    under: o.under,
    extra: (x) => {
      owner(x, { x: 380, y: 850, s: 0.85, pose: o.opose || SEAT });
      if (o.phone) phone(x, 470, 560);
      if (o.dog !== null) leanDog(x, t, { x: 700, s: 0.8, ...(o.dog || {}) });
      if (o.extra) o.extra(x);
    },
  });
/** a small storm cloud with steady rain (no lightning) */
const stormIcon = (x, t, cx, cy) => { for (let i = 0; i < 7; i++) { const p = (t * 1.2 + i / 7) % 1; line(x, cx - 90 + i * 30, cy + 40 + p * 110, cx - 100 + i * 30, cy + 70 + p * 110, 6, rgba(ICE, 0.8 * (1 - p))); } circle(x, cx - 60, cy, 50, "#8a93a3"); circle(x, cx, cy - 30, 66, "#9aa3b2"); circle(x, cx + 66, cy, 48, "#8a93a3"); rect(x, cx - 110, cy, 224, 50, "#8a93a3", 24); };
/** a still firework burst (drawn lines, no flashing) */
const burstIcon = (x, cx, cy, col = GOLD) => { for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; line(x, cx + Math.cos(a) * 30, cy + Math.sin(a) * 30, cx + Math.cos(a) * 90, cy + Math.sin(a) * 90, 8, col); } circle(x, cx, cy, 14, col); };
/** a quilted blanket over a lying dog */
const blanket = (x, cx, cy, k = 1) => alpha(x, k, () => { rect(x, cx - 230, cy - 90, 460, 150, "#5f7fb8", 30); x.save(); x.strokeStyle = rgba("#dfe9f5", 0.55); x.lineWidth = 4; x.setLineDash([10, 10]); for (let i = 1; i < 4; i++) { x.beginPath(); x.moveTo(cx - 230 + i * 115, cy - 88); x.lineTo(cx - 230 + i * 115, cy + 58); x.stroke(); } x.beginPath(); x.moveTo(cx - 228, cy - 15); x.lineTo(cx + 228, cy - 15); x.stroke(); x.restore(); });
/** three options; st[i] = 2 shows that card as the fit (glow + tick), others dim while one is shown */
const OPTS22 = [["1", "LEAN BACK\nINTO THEM"], ["2", "CALM\nREASSURANCE"], ["3", "A VET\nVISIT"]];
const options22 = (x, ks, hi = -1, hk = 1, cy = 600) => OPTS22.forEach(([l, lab], i) => optCard(x, 420 + i * 540, cy, l, lab, ks[i] * (hi >= 0 && i !== hi ? lerp(1, 0.45, hk) : 1), i === hi ? 2 : 0, i === hi ? hk : 1));
const endStage = (x, fn) => safeStage(x, (x) => { rect(x, 0, FLOOR, 1240, 12, rgba("#f6efe2", 0.25), 6); fn(x); });
const SUBS = (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1.0, 1.05) } }, (x) => { voidBg(x, "#2f3c5e", 960, 600); owner(x, { x: 460, y: 900, s: 0.9, pose: KNEEL }); dog(x, { x: 800, y: 900, s: 0.8, sit: 1, flip: true, look: 0.5, eyes: "happy", rim: WARM, tail: wag(t, 1) }); });
/** the void with the owner standing at 760 and the dog leaning into the legs */
const voidLean = (x, t, u, d, o = {}) => vd(x, t, u, d, (x) => { if (o.glow) glow(x, 860, 640, 360, o.glow, 0.3 * (o.gk ?? 1)); owner(x, { x: 760, y: 950, flip: true, pose: o.opose }); leanDog(x, t, { x: 860, y: 950, ...(o.dog || {}) }); if (o.extra) o.extra(x); });

// ── the shots (k = the words the shot starts on; f gets i = this shot's index) ────────────────────────────────────
const SH = [
  // 1 · COLD OPEN
  /* 1 */ { k: "", f: (x, t, u, d) => kitchen(x, t, u, d, { dog: null }), p: [["AT THE KITCHEN COUNTER", 960, 200, "kitchen", TEAL]] },
  /* 2 */ { k: "or settled on the couch", f: (x, t, u, d) => living(x, t, u, d, { dog: null, cam: { cx: 700, cy: 600, s0: 1.2 }, set: { eve: 0.6 }, extra: (x) => owner(x, { x: 380, y: 850, s: 0.85, pose: SEAT }) }), p: [["OR ON THE COUCH", 960, 160, "couch", TEAL], ["AFTER A LONG DAY", 960, 270, "long", TEAL]] },
  /* 3 */ { k: "and your dog just walks", f: (x, t, u, d, i) => { const l = wordTime(i, "leans"); kitchen(x, t, u, d, { dog: { x: lerp(1500, 1000, ramp(u, 0, l)), walk: u < l ? t * 26 : undefined, k: ramp(u, l, l + 0.6, E.out), eyes: u < l ? "dot" : "closed", look: u < l ? 0.3 : 0.15 } }); }, p: [["THEIR ENTIRE BODY WEIGHT", 960, 160, "entire", GOLD], ["INTO YOUR LEGS", 960, 270, "legs", GOLD]] },
  /* 4 */ { k: "full commitment", f: (x, t, u, d) => kitchen(x, t, u, d, { cam: { cx: 980, cy: 620, s0: 1.22, s1: 1.28 } }), p: [["FULL COMMITMENT", 960, 900, "full", GOLD], ["NO WARNING", 760, 1010, "warning", TEAL], ["JUST WEIGHT", 1160, 1010, "wait", GOLD]] },
  // 2 · REVERSAL + PROMISE
  /* 5 */ { k: "most people assume it means", f: (x, t, u, d, i) => voidLean(x, t, u, d, { extra: (x) => heart(x, 900, 360, 0.9 * wk(u, i, "loves"), "#e34a4a") }), p: [["THEY LOVE YOU", 960, 160, "loves", GOLD], ["A LOT OF THE TIME: TRUE", 960, 1010, "true", TEAL]] },
  /* 6 */ { k: "but it's not the whole", f: (x, t, u, d) => voidLean(x, t, u, d, { extra: (x) => qMark(x, 1080, 400, ramp(u, 0.3, 0.7), GOLD) }), p: [["NOT THE WHOLE STORY", 960, 200, "whole", RED]] },
  /* 7 */ { k: "dogs lean for a handful", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { [480, 800, 1120, 1440].forEach((cx, j) => alpha(x, ramp(u, 0.6 + j * 0.25, 0.9 + j * 0.25), () => dog(x, { x: cx, y: 820, s: 0.5, sit: 1, look: 0.3, rim: WARM, tail: wag(t + j, 0.5), eyes: ["happy", "dot", "whale", "closed"][j], ...(j === 2 ? { ear: 1, tail: -12 } : {}) }))); }), p: [["A HANDFUL OF DIFFERENT REASONS", 960, 160, "handful", GOLD], ["HOW TO TELL THEM APART", 960, 270, "apart", TEAL], ["SOMETHING MORE SPECIFIC", 960, 940, "specific", GOLD]] },
  /* 8 */ { k: "we'll go through the real", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { rect(x, 958, 300, 4, 600, rgba("#f6efe2", 0.25), 2); glow(x, 520, 680, 280, GOLD, 0.3 * wk(u, i, "bonding")); glow(x, 1400, 680, 280, ICE, 0.3 * wk(u, i, "low")); heart(x, 520, 420, 0.7 * wk(u, i, "bonding"), "#e34a4a"); dog(x, { x: 520, y: 860, s: 0.7, sit: 1, look: 0.3, eyes: "happy", rim: WARM, tail: wag(t, 0.8) }); dog(x, { x: 1400, y: 860, s: 0.7, sit: 1, flip: true, look: 0.1, rim: WARM, ...TENSE(t) }); }), p: [["FROM BONDING", 520, 200, "bonding", GOLD], ["TO LOW-KEY ANXIETY", 1400, 200, "low", ICE], ["WHAT YOUR DOG IS TELLING YOU", 960, 960, "telling", GOLD]] },
  // 3 · NOT DOMINANCE
  /* 9 */ { k: "one thing worth clearing up", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { crown(x, 960, 520, 1.6, 1); crossOut(x, 960, 520, 160, ramp(u, wordTime(i, "dominance"), wordTime(i, "dominance") + 0.4)); }), p: [["NOT A DOMINANCE MOVE", 960, 200, "dominance", RED]] },
  /* 10 */ { k: "behavior experts have largely put", f: (x, t, u, d) => vd(x, t, u, d, (x) => { journal(x, 960, 560, ramp(u, 0.1, 0.5)); crossOut(x, 960, 560, 150, ramp(u, 1.6, 2.0)); }), p: [["BEHAVIOR EXPERTS", 960, 160, "behavior", TEAL], ["THAT IDEA: PUT TO REST", 960, 940, "rest", GOLD]] },
  /* 11 */ { k: "a dog actually asserting itself", f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 958, 300, 4, 600, rgba("#f6efe2", 0.25), 2); glow(x, 520, 680, 280, RED, 0.25); dog(x, { x: 520, y: 860, s: 0.75, rim: WARM, ...STIFF }); alpha(x, 0.35, () => { owner(x, { x: 1340, y: 860, s: 0.8, flip: true }); leanDog(x, t, { x: 1440, y: 860, s: 0.7 }); }); }), p: [["ASSERTING ITSELF", 520, 160, "asserting", RED], ["STIFFEN", 400, 270, "stiffen", RED], ["STARE", 640, 270, "stare", RED]] },
  /* 12 */ { k: "a dog that leans into", f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 958, 300, 4, 600, rgba("#f6efe2", 0.25), 2); alpha(x, 0.35, () => dog(x, { x: 520, y: 860, s: 0.75, rim: WARM, ...STIFF })); glow(x, 1400, 680, 280, GOLD, 0.3); owner(x, { x: 1340, y: 860, s: 0.8, flip: true }); leanDog(x, t, { x: 1440, y: 860, s: 0.7 }); }), p: [["RELAXED", 1400, 160, "relaxed", GOLD], ["SOFT EYES", 1400, 270, "soft", GOLD], ["SOMETHING ELSE ENTIRELY", 960, 960, "entirely", GOLD]] },
  // 4 · CLOSENESS
  /* 13 */ { k: "the most common reason your", f: (x, t, u, d) => kitchen(x, t, u, d, { cam: { cx: 980, cy: 600, s0: 1.1, s1: 1.15 } }), p: [["THE MOST COMMON REASON", 1420, 300, "common", GOLD], ["TO BE CLOSE TO YOU", 1420, 410, "close", GOLD]] },
  /* 14 */ { k: "dogs use touch to stay", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 820, y: 860, s: 0.75, sit: 1, look: 0.2, eyes: "closed", rim: WARM, tail: wag(t, 0.3) }); at(x, 1120, 860, -5, 1, 1, () => dog(x, { x: 0, y: 0, s: 0.75, sit: 1, flip: true, look: 0.1, eyes: "closed", rim: WARM, tail: wag(t, 0.3), color: "#2b2b2b", dark: "#111114", light: "#6b6b70" })); glow(x, 970, 640, 200, GOLD, 0.3 * wk(u, i, "trust")); }), p: [["TOUCH", 960, 160, "touch", GOLD], ["WITH THE DOGS THEY TRUST", 960, 270, "trust", GOLD], ["THE SAME LANGUAGE ON US", 960, 960, "language", TEAL]] },
  /* 15 */ { k: "the american kennel club's dr", f: (x, t, u, d) => vd(x, t, u, d, (x) => studyCard(x, 960, 540, "AMERICAN KENNEL CLUB", null, null, ramp(u, 0.1, 0.5), 1000, 300)), p: [["DR. MARY BURCH", 960, 560, "mary", GOLD], ["CERTIFIED APPLIED ANIMAL BEHAVIORIST", 960, 900, "certified", TEAL]] },
  /* 16 */ { k: "describes a dog sitting on", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 320, GOLD, 0.3 * wk(u, i, "hug")); owner(x, { x: 900, y: 870 }); dog(x, { x: 980, y: 880, s: 0.8, sit: 1, look: 0.5, head: -8, eyes: "happy", rim: WARM, tail: wag(t, 0.6) }); heart(x, 1120, 380, 0.6 * wk(u, i, "hug"), "#e34a4a"); }), p: [["SITTING ON YOUR FEET", 960, 160, "sitting", TEAL], ["THE CANINE VERSION OF A HUG", 960, 270, "hug", GOLD]] },
  /* 17 */ { k: "since dogs can't wrap their", f: (x, t, u, d, i) => voidLean(x, t, u, d, { glow: GOLD, gk: wk(u, i, "whole") }), p: [["NO ARMS TO WRAP AROUND YOU", 960, 160, "wrap", TEAL], ["THEIR WHOLE BODY", 960, 270, "whole", GOLD]] },
  /* 18 */ { k: "so when your dog presses", f: (x, t, u, d) => couchLean(x, t, u, d, {}), p: [["DOING NOTHING INTERESTING", 960, 160, "nothing", TEAL], ["YOU'RE INTERESTING ENOUGH", 960, 270, "enough", GOLD], ["YOU'RE THE DESTINATION", 960, 380, "destination", GOLD]] },
  /* 19 */ { k: "there's also something chemical happening", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 360, GOLD, 0.25); for (let j = 0; j < 5; j++) molecule(x, 560 + j * 200, 540 + 40 * Math.sin(u * 2 + j), 0.9, u * 30 + j * 40); }), p: [["SOMETHING CHEMICAL", 960, 200, "chemical", GOLD]] },
  /* 20 */ { k: "in a 2003 study people", f: (x, t, u, d) => vd(x, t, u, d, (x) => studyCard(x, 960, 560, "THE VETERINARY JOURNAL", "2003", null, ramp(u, 0.1, 0.5))), p: [["A 2003 STUDY", 960, 200, "2003", GOLD], ["5 TO 24 MINUTES", 960, 880, "5", TEAL], ["SOFTLY TALKING AND STROKING", 960, 990, "softly", TEAL]] },
  /* 21 */ { k: "and oxytocin often called the", f: (x, t, u, d, i) => couchPet(x, t, u, d, { pet: true, extra: (x) => { rising(x, u, 440, 420, wk(u, i, "rose")); rising(x, u, 640, 560, wk(u, i, "rose")); } }), p: [["OXYTOCIN", 960, 160, "oxytocin", GOLD], ["THE BONDING HORMONE", 960, 270, "bonding", GOLD], ["ROSE IN BOTH", 960, 380, "rose", GOLD]] },
  /* 22 */ { k: "if this is changing how", f: SUBS, p: [["SUBSCRIBE", 1420, 420, "subscribe", RED]], s: [["signal", 1.6, -18]] },
  // 5 · ATTENTION
  /* 23 */ { k: "now the second reason dogs", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 600, 380, GOLD, 0.3); dog(x, { x: 960, y: 880, s: 0.85, sit: 1, look: 0.5, eyes: "dot", rim: WARM, tail: wag(t, 0.6) }); }), p: [["THE SECOND REASON: ATTENTION", 960, 160, "attention", GOLD], ["MORE CALCULATED THAN IT LOOKS", 960, 940, "calculated", TEAL]] },
  /* 24 */ { k: "your dog might lean on", f: (x, t, u, d) => voidLean(x, t, u, d, { dog: { eyes: "dot", look: 0.6 } }), p: [["YOU PAY ATTENTION WHEN THEY DO IT", 960, 200, "pay", GOLD]] },
  /* 25 */ { k: "if you're on your phone", f: (x, t, u, d, i) => { const l = wordTime(i, "lean"); couchLean(x, t, u, d, { phone: u < l + 0.6, set: { eve: 0.8 }, under: (x) => tv(x, t), cam: { cx: 820, cy: 600, s0: 1.18 }, dog: { x: lerp(1250, 700, ramp(u, wordTime(i, "walk") - 0.2, l)), walk: u < l ? t * 26 : undefined, k: ramp(u, l, l + 0.5, E.out), eyes: "dot", look: 0.5 } }); }, p: [["ON YOUR PHONE", 760, 160, "phone", TEAL], ["WATCHING TV", 1160, 160, "tv", TEAL], ["LEANS HARD AGAINST YOUR KNEES", 960, 270, "hard", GOLD]] },
  /* 26 */ { k: "it works you look down", f: (x, t, u, d, i) => couchLean(x, t, u, d, { opose: u > wordTime(i, "pet") ? PET : LEANS, dog: { eyes: "happy", look: 0.6, tail: wag(t, 1.2) } }), p: [["IT WORKS", 960, 160, "works", GOLD], ["YOU LOOK DOWN", 760, 270, "look", TEAL], ["YOU PET THEM", 1160, 270, "pet", TEAL]] },
  /* 27 */ { k: "and your dog just filed", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 900, y: 880, s: 0.85, sit: 1, look: 0.5, eyes: "happy", rim: WARM, tail: wag(t, 1) }); tick(x, 1220, 440, 1.3, "#3cc47c", wk(u, i, "successful")); }), p: [["FILED AWAY", 960, 160, "filed", TEAL], ["A SUCCESSFUL STRATEGY", 960, 270, "successful", GOLD]] },
  /* 28 */ { k: "they're not just resting against", f: (x, t, u, d) => couchLean(x, t, u, d, { phone: true, dog: { eyes: "dot", look: 0.7, head: -12 } }), p: [["NOT JUST RESTING", 960, 160, "resting", TEAL], ["WAITING FOR A RESPONSE", 960, 270, "waiting", GOLD]] },
  // 6 · SECURITY
  /* 29 */ { k: "the third reason is where", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 600, 380, ICE, 0.3); anchor(x, 960, 560, 1.1); }), p: [["MORE LAYERED", 960, 160, "layered", TEAL], ["THE THIRD REASON: SECURITY", 960, 940, "security", GOLD]] },
  /* 30 */ { k: "when your dog leans against", f: (x, t, u, d) => voidLean(x, t, u, d, { glow: ICE, dog: { eyes: "dot", ...TENSE(t), k: 1 } }), p: [["LOOKING FOR REASSURANCE", 960, 160, "reassurance", GOLD], ["AN UNFAMILIAR OR SCARY SITUATION", 960, 1010, "unfamiliar", ICE]] },
  /* 31 */ { k: "this is especially common during", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { iconPop(x, u - wordTime(i, "thunderstorms"), 480, 560, () => stormIcon(x, t, 0, 0)); iconPop(x, u - wordTime(i, "fireworks"), 960, 560, () => { burstIcon(x, -40, -20, GOLD); burstIcon(x, 70, 40, TEAL); }); iconPop(x, u - wordTime(i, "visits"), 1440, 560, () => iconVet(x, 0, 0)); }), p: [["THUNDERSTORMS", 480, 840, "thunderstorms", ICE], ["FIREWORKS", 960, 840, "fireworks", ICE], ["VISITS TO THE VET", 1440, 840, "visits", ICE]] },
  /* 32 */ { k: "dr birch tells the story", f: (x, t, u, d, i) => room(x, t, u, d, (x) => { grey(x, { x: 1150, y: 860, s: 0.85, flip: true }); const b = wordTime(i, "back"); dog(x, { x: lerp(820, 700, ramp(u, b, b + 0.8)), y: 860, s: 0.72, sit: 0, flip: true, rim: WARM, mouth: "pant", ...TENSE(t), walk: u > b && u < b + 0.8 ? t * 20 : undefined }); }, { s0: 1.0 }), p: [["DR. BURCH'S OWN DOG", 960, 160, "own", TEAL], ["SHED · PANT · BACK UP", 960, 270, "shed", ICE]] },
  /* 33 */ { k: "then sit between her legs", f: (x, t, u, d, i) => room(x, t, u, d, (x) => { grey(x, { x: 1150, y: 860, s: 0.85, flip: true }); dog(x, { x: 1130, y: 860, s: 0.72, sit: 1, flip: true, look: 0.3, ear: 0.8, eyes: "dot", rim: WARM, mouth: "pant", tail: -6 }); }, { s0: 1.0 }), p: [["SAT BETWEEN HER LEGS", 960, 160, "between", GOLD], ["FRONT PAWS ON HER FEET", 960, 270, "paws", GOLD]] },
  /* 34 */ { k: "within minutes the panting would", f: (x, t, u, d) => room(x, t, u, d, (x) => { glow(x, 1130, 700, 260, GOLD, 0.3); grey(x, { x: 1150, y: 860, s: 0.85, flip: true }); dog(x, { x: 1130, y: 860, s: 0.72, sit: 1, flip: true, look: 0.2, ear: 0.5, eyes: "closed", rim: WARM, tail: wag(t, 0.3) }); }, { s0: 1.0, s1: 1.05 }), p: [["WITHIN MINUTES", 960, 160, "minutes", TEAL], ["THE PANTING SUBSIDED", 960, 270, "panting", GOLD]] },
  /* 35 */ { k: "some people compare the pressure", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 960, y: 860, s: 0.85, lie: 1, chin: 1, eyes: "closed", ear: 0.3, rim: WARM, tail: 10 }); blanket(x, 940, 760, wk(u, i, "weighted")); }), p: [["THE PRESSURE OF LEANING", 960, 160, "pressure", TEAL], ["LIKE A WEIGHTED BLANKET?", 960, 270, "weighted", GOLD]] },
  /* 36 */ { k: "it's a nice comparison but", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { journal(x, 960, 560, 1); crossOut(x, 960, 560, 150, ramp(u, wordTime(i, "study"), wordTime(i, "study") + 0.4)); }), p: [["NO STUDY HAS TESTED LEANING ITSELF", 960, 160, "study", RED], ["AN IDEA, NOT A FINDING", 960, 940, "idea", GOLD]] },
  /* 37 */ { k: "your dog may also be", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 700, y: 870 }); dog(x, { x: 1150, y: 870, s: 0.8, sit: 1, flip: true, look: 0.6, eyes: "dot", ear: 0.8, rim: WARM, tail: wag(t, 0.3) }); dotLine(x, 1010, 560, 760, 420, u); }), p: [["READING YOU", 960, 160, "reading", GOLD], ["BODY LANGUAGE AND MOOD", 960, 270, "body", TEAL]] },
  /* 38 */ { k: "if you're stressed or sad", f: (x, t, u, d, i) => { const m = wordTime(i, "move"); couchLean(x, t, u, d, { opose: pose({ bob: 105, lean: 26, legL: [82, 86], legR: [78, 82], armL: [60, 70], armR: [60, 70] }), extra: (x) => stormIcon(x, t, 420, 300), dog: { x: lerp(1250, 700, ramp(u, m - 0.4, m + 0.8)), walk: u < m + 0.8 ? t * 26 : undefined, k: ramp(u, m + 0.8, m + 1.3), eyes: "dot", look: 0.4 } }); }, p: [["STRESSED OR SAD", 960, 160, "stressed", ICE], ["THEY MOVE IN CLOSE", 960, 270, "move", GOLD]] },
  /* 39 */ { k: "that lean during a tense", f: (x, t, u, d) => couchLean(x, t, u, d, { cam: { cx: 600, cy: 600, s0: 1.4, s1: 1.46 }, dog: { eyes: "closed" } }), p: [["MAY NOT BE A COINCIDENCE", 960, 200, "coincidence", GOLD]] },
  // 7 · WHAT WOULD YOU ACTUALLY DO?
  /* 40 */ { k: "what would you actually do", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 540, 420, GOLD, 0.35); text(x, "WHAT WOULD YOU", 960, 500, { size: 96, weight: 800, fill: "#f6efe2", align: "center" }); text(x, "ACTUALLY DO?", 960, 620, { size: 96, weight: 800, fill: GOLD, align: "center" }); }), s: [["chime", 0.2, -20]] },
  /* 41 */ { k: "the next time your dog", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const w = wordTime(i, "three"); const fo = 1 - ramp(u, w - 0.5, w - 0.1); if (fo > 0) { x.save(); x.globalAlpha *= fo; owner(x, { x: 760, y: 950, flip: true }); leanDog(x, t, { x: 860, y: 950, k: ramp(u, wordTime(i, "leans"), wordTime(i, "leans") + 0.5, E.out) }); x.restore(); } options22(x, [ramp(u, w, w + 0.3, E.out), ramp(u, w + 0.4, w + 0.7, E.out), ramp(u, w + 0.8, w + 1.1, E.out)]); }), p: [["THREE DIRECTIONS", 960, 200, "three", GOLD]] },
  /* 42 */ { k: "option one you lean back", f: (x, t, u, d) => kitchen(x, t, u, d, { opose: pose({ armR: [40, 40], armL: [60, 30] }), dog: { eyes: "closed", tail: wag(t, 0.8) } }), p: [["OPTION 1: LEAN BACK INTO THEM", 960, 160, "one", GOLD], ["LOOSE BODY", 560, 270, "loose", TEAL], ["EASY TAIL", 960, 270, "tail", TEAL], ["SOFT EYES", 1360, 270, "soft", TEAL]] },
  /* 43 */ { k: "lean into it that's the", f: (x, t, u, d) => kitchen(x, t, u, d, { opose: pose({ armR: [40, 40], armL: [60, 30] }), dog: { eyes: "closed", tail: wag(t, 1) }, cam: { cx: 980, cy: 620, s0: 1.22, s1: 1.28 }, extra: (x) => praise(x, u, 900, 520) }), p: [["THE GOOD STUFF", 960, 960, "good", GOLD]] },
  /* 44 */ { k: "option two you notice the", f: (x, t, u, d) => voidLean(x, t, u, d, { glow: ICE, dog: { eyes: "dot", ...TENSE(t) } }), p: [["OPTION 2: A LITTLE DIFFERENT", 960, 160, "two", GOLD], ["PRESSED HARDER", 560, 270, "pressed", ICE], ["POSTURE TIGHTER", 960, 270, "posture", ICE], ["FLINCHED AT A SOUND", 1360, 270, "flinched", ICE]] },
  /* 45 */ { k: "a dog leaning with tense", f: (x, t, u, d) => voidLean(x, t, u, d, { glow: ICE, cam: null, dog: { ...TENSE(t), s: 0.9 } }), p: [["TENSE MUSCLES", 560, 160, "tense", ICE], ["WHALE EYE", 960, 160, "whale", ICE], ["A TUCKED TAIL", 1360, 160, "tucked", ICE], ["ANXIOUS OR AFRAID", 960, 1010, "anxious", ICE]] },
  /* 46 */ { k: "in that case the right", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 320, GOLD, 0.3 * wk(u, i, "calm")); owner(x, { x: 760, y: 870, s: 0.92, pose: KNEEL }); dog(x, { x: 1060, y: 870, s: 0.8, sit: 1, flip: true, look: 0.3, rim: WARM, ear: lerp(1, 0.5, wk(u, i, "steady")), eyes: u > wordTime(i, "message") ? "closed" : "dot", tail: -6 }); }), p: [["CALM REASSURANCE", 960, 160, "calm", GOLD], ["TALK QUIETLY", 760, 270, "quietly", TEAL], ["STEADY CONTACT", 1160, 270, "steady", TEAL], ["YOUR CALM IS THE MESSAGE", 960, 940, "message", GOLD]] },
  /* 47 */ { k: "option three the lean is", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 600, 360, TEAL, 0.25); dog(x, { x: 960, y: 880, s: 0.85, sit: 0, look: 0.2, eyes: "dot", ear: 0.6, rim: WARM, tail: 10 }); }), p: [["OPTION 3", 960, 160, "three", GOLD], ["NEW · CONSTANT · SUDDEN", 960, 270, "new", TEAL], ["NO OBVIOUS TRIGGER", 960, 940, "obvious", TEAL]] },
  /* 48 */ { k: "a dog who suddenly starts", f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 1240, 260, 60, 620, "#9aa3b0", 6); at(x, 1080, 870, 6, 1, 1, () => dog(x, { x: 0, y: 0, s: 0.8, look: 0, eyes: "dot", ear: 0.6, rim: WARM, tail: 0 })); }), p: [["LEANING TO ONE SIDE", 760, 160, "leaning", TEAL], ["AGAINST WALLS AND FURNITURE", 760, 270, "walls", TEAL], ["A BALANCE PROBLEM OR PAIN", 760, 940, "balance", RED]] },
  /* 49 */ { k: "older dogs with sore joints", f: (x, t, u, d) => voidLean(x, t, u, d, { dog: { eyes: "dot", dog: { ...SENIOR } } }), p: [["OLDER DOGS, SORE JOINTS", 960, 160, "older", TEAL], ["LEANING FOR SUPPORT", 960, 270, "support", GOLD]] },
  /* 50 */ { k: "pick one before i tell", f: (x, t, u, d) => vd(x, t, u, d, (x) => { options22(x, [1, 1, 1]); for (let j = 0; j < 3; j++) glow(x, 420 + j * 540, 600, 260, GOLD, 0.18 * (0.5 + 0.5 * Math.sin(t * 4 - j * 2))); }), p: [["PICK ONE", 960, 200, "pick", GOLD]] },
  /* 51 */ { k: "if the lean is your", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => options22(x, [1, 1, 1], 0, ramp(u, wordTime(i, "option"), wordTime(i, "option") + 0.6))), p: [["THE USUAL, RELAXED LEAN", 960, 200, "usual", GOLD]] },
  /* 52 */ { k: "if the lean looks tense", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => options22(x, [1, 1, 1], 1, ramp(u, wordTime(i, "option"), wordTime(i, "option") + 0.6))), p: [["TENSE OR WORRIED", 960, 200, "tense", ICE]] },
  /* 53 */ { k: "and if the leaning itself", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => options22(x, [1, 1, 1], 2, ramp(u, wordTime(i, "option"), wordTime(i, "option") + 0.6))), p: [["THE LEANING ITSELF HAS CHANGED", 960, 200, "changed", TEAL], ["A REASONABLE NEXT STEP", 960, 960, "reasonable", GOLD]] },
  // 8 · THE TWIST
  /* 54 */ { k: "now here's the twist the", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 380, GOLD, 0.35); text(x, "THE TWIST", 960, 600, { size: 120, weight: 800, fill: "#f6efe2", align: "center" }); }), p: [["MOST PEOPLE DON'T EXPECT IT", 960, 900, "expect", GOLD]], s: [["swell", 0.2, -18]] },
  /* 55 */ { k: "the fact that your dog", f: (x, t, u, d) => voidLean(x, t, u, d, {}), p: [["HOW THEY SEE YOU", 960, 200, "see", GOLD]] },
  /* 56 */ { k: "in 1998 researchers in hungary", f: (x, t, u, d) => mapPin(x, u, d, 19.04, 47.5), p: [["1998", 960, 160, "1998", GOLD], ["HUNGARY", 960, 270, "hungary", TEAL]] },
  /* 57 */ { k: "ran 51 dogs and their", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dogRow(x, 51, 960, 380, 51, wk(u, i, "51"), 17, 100, 0.2); alpha(x, wk(u, i, "strange"), () => studyCard(x, 960, 790, "JOURNAL OF COMPARATIVE PSYCHOLOGY", "1998", null, 1, 760, 300)); }), p: [["51 DOGS AND THEIR OWNERS", 960, 160, "51", GOLD], ["THE STRANGE SITUATION TEST", 960, 1010, "strange", TEAL]] },
  /* 58 */ { k: "the same kind of test", f: (x, t, u, d) => room(x, t, u, d, (x) => { chair(x, 1300); seated(x, grey, 1300); grey(x, { x: 560, y: 860, s: 0.85, hair: "quiff" }); dog(x, { x: 1000, y: 860, s: 0.72, sit: 1, flip: true, look: 0.4, ear: 0.7, eyes: "dot", rim: WARM, tail: wag(t, 0.4) }); toyBall(x, 820, 830, 0.8); }, { s0: 1.0 }), p: [["USED TO STUDY ATTACHMENT", 960, 160, "attachment", GOLD], ["IN HUMAN INFANTS", 960, 270, "infants", TEAL]] },
  /* 59 */ { k: "they found that adult dogs", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 340, GOLD, 0.3); owner(x, { x: 760, y: 870, s: 0.92, pose: KNEEL }); dog(x, { x: 1080, y: 870, s: 0.8, sit: 1, flip: true, look: 0.4, eyes: "happy", rim: WARM, tail: wag(t, 1) }); }), p: [["ADULT DOGS", 960, 160, "adult", GOLD], ["PATTERNS OF ATTACHMENT BEHAVIOR", 960, 270, "patterns", GOLD]] },
  /* 60 */ { k: "and they could sort the", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { rect(x, 958, 300, 4, 560, rgba("#f6efe2", 0.25), 2); alpha(x, wk(u, i, "secure"), () => dogRow(x, 8, 500, 520, 8, 1, 4, 150, 0.26)); alpha(x, wk(u, i, "insecure"), () => dogRow(x, 8, 1420, 520, 0, 1, 4, 150, 0.26)); }), p: [["SECURE", 500, 200, "secure", GOLD], ["INSECURE", 1420, 200, "insecure", ICE], ["LIKE THE ORIGINAL TEST WITH INFANTS", 960, 960, "original", TEAL]] },
  /* 61 */ { k: "that lean is a trust", f: (x, t, u, d, i) => kitchen(x, t, u, d, { cam: { cx: 980, cy: 600, s0: 1.15, s1: 1.2 }, under: (x) => glow(x, 940, 640, 360, GOLD, 0.4 * wk(u, i, "trust")) }), p: [["A TRUST SIGNAL", 1420, 300, "trust", GOLD], ["YOU'RE THE SAFE PLACE", 1420, 410, "safe", GOLD], ["NOT WITH JUST ANYONE", 1420, 520, "anyone", TEAL]] },
  // 9 · CALLBACK + CLOSE
  /* 62 */ { k: "so back to that moment", f: (x, t, u, d) => kitchen(x, t, u, d, { dog: null }), p: [["BACK TO THE COUNTER", 960, 200, "counter", TEAL]] },
  /* 63 */ { k: "your dog walks over and", f: (x, t, u, d, i) => { const p = wordTime(i, "presses"); kitchen(x, t, u, d, { dog: { x: lerp(1500, 1000, ramp(u, 0, p)), walk: u < p ? t * 26 : undefined, k: ramp(u, p, p + 0.5, E.out), eyes: u < p ? "dot" : "closed" } }); }, p: [["PRESSES THEIR WEIGHT INTO YOU", 960, 160, "presses", GOLD], ["JUST AFFECTION?", 960, 270, "affection", TEAL]] },
  /* 64 */ { k: "now you know to glance", f: (x, t, u, d) => kitchen(x, t, u, d, { opose: pose({ armR: [85, 12], armL: [30, 20], lean: 8 }), cam: { cx: 980, cy: 620, s0: 1.22, s1: 1.26 }, dog: { eyes: "dot", look: 0.4 } }), p: [["GLANCE DOWN FOR A SECOND", 960, 960, "glance", GOLD]] },
  /* 65 */ { k: "is their body loose or", f: (x, t, u, d) => kitchen(x, t, u, d, { cam: { cx: 980, cy: 620, s0: 1.26, s1: 1.3 }, dog: { eyes: "dot", look: 0.3 } }), p: [["LOOSE OR TIGHT?", 960, 900, "loose", GOLD], ["LOOKING AT YOU OR AWAY?", 960, 1010, "looking", TEAL]] },
  /* 66 */ { k: "is this their usual lean", f: (x, t, u, d) => kitchen(x, t, u, d, { cam: { cx: 980, cy: 620, s0: 1.3, s1: 1.34 }, dog: { eyes: "dot", look: 0.2 } }), p: [["THEIR USUAL LEAN?", 960, 900, "usual", GOLD], ["DOES SOMETHING FEEL OFF?", 960, 1010, "off", ICE]] },
  // the last 20 s (from 321.9 s): the right third stays quiet for the end screen
  /* 67 */ { k: "a few seconds and you", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 480, y: 900, flip: true }); leanDog(x, t, { x: 580, y: 900, s: 0.8 }); }), p: [["A FEW SECONDS", 620, 200, "seconds", GOLD], ["YOU KNOW WHAT THEY'RE TELLING YOU", 620, 310, "telling", TEAL]] },
  /* 68 */ { k: "most of the time it", f: (x, t, u, d, i) => endStage(x, (x) => { glow(x, 560, 640, 320, GOLD, 0.35 * wk(u, i, "love")); owner(x, { x: 480, y: 900, flip: true }); leanDog(x, t, { x: 580, y: 900, s: 0.8 }); heart(x, 560, 380, 0.6 * wk(u, i, "love"), "#e34a4a"); }), p: [["MOST OF THE TIME: LOVE", 620, 200, "love", GOLD], ["NOW YOU KNOW WHEN IT'S SOMETHING ELSE", 620, 310, "else", TEAL]] },
  /* 69 */ { k: "and if your dog leans", f: (x, t, u, d, i) => endStage(x, (x) => { const k = wk(u, i, "knock"); rect(x, 120, 300, 260, 600, "#e3e7ec", 18); line(x, 120, 520, 380, 520, 5, "#c3c9d1", "butt"); rect(x, 146, 360, 14, 110, "#a9b0ba", 6); at(x, 520, 900, -10 * k, 1, 1, () => owner(x, { x: 0, y: 0, flip: true })); leanDog(x, t, { x: 640, y: 900, s: 0.8, k: 1 + k, dog: { eyes: "happy", tail: wag(t, 1.4) } }); }), p: [["KNOCK YOU INTO THE FRIDGE", 760, 200, "knock", TEAL], ["JUST ENTHUSIASM", 760, 310, "enthusiasm", GOLD]] },
  /* 70 */ { k: "that's what your dog was", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 330, y: 900, s: 0.9, pose: KNEEL }); dog(x, { x: 760, y: 900, s: 0.8, sit: 1, flip: true, look: 0.5, eyes: "happy", rim: WARM, tail: wag(t, 1) }); }), p: [["COMMENT A BEHAVIOR TO DECODE", 620, 200, "comments", GOLD]] },
  /* 71 */ { k: "and if you want another", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 300, y: 900, s: 0.9, pose: KNEEL }); dog(x, { x: 640, y: 900, s: 0.8, sit: 1, flip: true, look: 0.5, eyes: "happy", rim: WARM, tail: wag(t, 1) }); const k = ramp(u, 1.4, 1.8, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, "M 1180 650 L 1240 680 L 1180 710 Z", "#f6efe2"); }); }), p: [["LIKE", 900, 380, "another", TEAL], ["SUBSCRIBE", 900, 490, "like", RED], ["WATCH NEXT", 1000, 600, "here", GOLD]], s: [["signal", 1.6, -18]] },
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
  SH[i].f(x, t, u, d, i);
  if (!o.noPills) layer(x, {}, (x) => PILLS[i].forEach((p) => pill(x, p.str, p.px, p.py, ramp(u, p.at, p.at + 0.25, E.out), { accent: p.acc, size: 34, ...(p.str === "SUBSCRIBE" ? { bg: "#7a1d24" } : {}) })));
  finish(x, frame, 0.55, 0.035);
  const fin = ramp(t, END - 1.2, END - 0.2);
  const open = 1 - ramp(t, 0, 0.4);
  if (!o.noFade && (fin > 0 || open > 0)) alpha(x, Math.max(fin, open), () => rect(x, 0, 0, W, H, "#000"));
};
