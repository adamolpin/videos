// dog-bathroom.js — Video 21, "Why Your Dog Follows You Into The Bathroom (What They're Really Telling You)" — Depth Theory
// structure (cold open at the bathroom door, reversal, the social basics (2013 · 2012), routine (2017), relaxed vs anxious
// following, the 2001 JAVMA study, separation anxiety, "What would you actually do?" as three situations (no single winner),
// how your response can reinforce it, a callback, the CTA). One owner only ("you", blue, faceless); others grey. No toilet,
// nobody on one: the bathroom is only ever its door and pale tiles. On-screen numbers only as spoken. Studies as cards.
import { C, E, W, H, STAND, alpha, at, clamp, circle, ellipse, figure, finish, glow, layer, lerp, line, linGrad, path, ramp, rect, rgba, text, voidBg, walk, wob } from "../../stickman/kit.js";
import { GOLD, TEAL, RED, ICE, pill, bubble, flatMap, flat } from "../../stickman/broll.js";
import { dog, hallway, livingRoom, brainHead, scent, crossOut, heart, testRoom, bowl, clockFace, particles, OUTFIT, WARM, FLOOR, DOG, dogHead } from "../dog-leave-house/dog.js";
import { WORDS } from "./words.js";

export const FPS = 24;
export const SECONDS = 355.2;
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
const PUSHP = pose({ bob: 105, legL: [82, -84], legR: [78, -80], armL: [88, 6], armR: [96, 4] });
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
    if (o.who) alpha(x, o.k ?? 1, () => (o.who === "stranger" ? figure(x, { tone: "hero", hair: "quiff", outfit: { ...GREY, hoodie: "#70757b", dark: "#5c6066" }, rim: null, x: 1310, y: 860, s: 0.8, flip: true, pose: SEAT, face: FACELESS }) : grey(x, { x: 1310, y: 860, s: 0.8, flip: true, pose: o.cheer ? pose({ bob: 105, legL: [82, -84], legR: [78, -80], armL: [30, 40], armR: [120, 30] }) : SEAT })));
    puzzle(x, 760, 860, o.box ?? 0);
    dog(x, { x: 560, y: 860, s: 0.7, look: -0.8, head: -8 + 6 * Math.sin(t * (o.busy ?? 4)), ear: 0.7, rim: WARM, tail: wag(t, 0.6), eyes: "dot" });
    if (o.extra) o.extra(x);
  }, { s0: 1.0 });

// ── V21 helpers ───────────────────────────────────────────────────────────────────────────────────────────────────
const TREATP = pose({ armR: [70, 30] });
const BDX = 1400; // the bathroom door's centre (the hallway's door, re-used as the bathroom door)
/** pale tiles seen through the open bathroom door (no fixtures) */
const bathTiles = (x, open) => {
  if (open <= 0.05) return;
  const kx = BDX - 140 + 280 * (1 - open * 0.86);
  x.save();
  x.beginPath();
  x.rect(kx, FLOOR - 560, BDX + 140 - kx, 560);
  x.clip();
  x.strokeStyle = rgba("#9fb8c0", 0.55);
  x.lineWidth = 3;
  for (let i = 0; i < 12; i++) { x.beginPath(); x.moveTo(BDX - 160, FLOOR - 560 + i * 48); x.lineTo(BDX + 160, FLOOR - 560 + i * 48); x.stroke(); }
  for (let j = 0; j < 8; j++) { x.beginPath(); x.moveTo(BDX - 160 + j * 48, FLOOR - 560); x.lineTo(BDX - 160 + j * 48, FLOOR); x.stroke(); }
  x.restore();
};
/** the hallway outside the bathroom door; the dog sits at 1050 facing the door */
const bathHall = (x, t, u, d, o = {}) => {
  const c = o.cam || {};
  layer(x, { cam: { cx: c.cx ?? 960, cy: c.cy ?? 540, s: push(u, d, c.s0 ?? 1, c.s1) } }, (x) => {
    hallway(x, t, { hooks: false, bench: false, doorX: BDX, outside: "#eaf2f3", door: o.door ?? 0 });
    bathTiles(x, o.door ?? 0);
    if (o.under) o.under(x);
    if (o.dog !== null) dog(x, { x: 1050, y: FLOOR, s: 0.9, sit: 1, look: 0.3, ear: 0.7, eyes: "dot", rim: WARM, tail: wag(t, 0.3), ...(o.dog || {}) });
    if (o.extra) o.extra(x);
  });
};
/** scratch marks low on the door */
const scratches = (x, k) => { if (k <= 0) return; for (let i = 0; i < 3; i++) { const kk = clamp(k * 3 - i); if (kk > 0) line(x, BDX - 70 + i * 26, FLOOR - 150, BDX - 70 + i * 26 + 18 * kk, FLOOR - 150 + 70 * kk, 6, rgba("#f6efe2", 0.85)); } };
/** relaxed and anxious dog option sets */
const CALM = { sit: 0, lie: 1, chin: 1, eyes: "closed", ear: 0.3, tail: 10 };
const EDGE = (t) => ({ sit: 0, ear: 1, tail: -14, eyes: "whale", mouth: "pant", head: 3 * Math.sin(t * 9) });
/** the living room: owner on the sofa (x 380); the dog at dx */
const sofaRoom = (x, t, u, d, o = {}) =>
  living(x, t, u, d, {
    cam: o.cam || { cx: 900, cy: 560, s0: 1.08 },
    dog: null,
    extra: (x) => {
      if (o.owner !== false) owner(x, { x: o.ox ?? 380, y: o.oy ?? 850, s: 0.85, pose: o.opose || SEAT });
      if (o.under) o.under(x);
      if (o.dog !== null) dog(x, { x: o.dx ?? 900, y: FLOOR, s: 0.85, sit: 1, flip: true, look: 0.2, ear: 0.6, eyes: "dot", rim: WARM, tail: wag(t, 0.4), ...(o.dog || {}) });
      if (o.extra) o.extra(x);
    },
  });
/** the owner walking across, the dog trailing close behind; p 0..1 across the frame */
const trail = (x, t, p, o = {}) => {
  const ox = lerp(o.x0 ?? 500, o.x1 ?? 1500, p);
  const moving = o.moving ?? true;
  if (moving) walker(x, t, { x: ox, y: o.y ?? FLOOR, s: 0.9 });
  else owner(x, { x: ox, y: o.y ?? FLOOR, s: 0.9 });
  dog(x, { x: ox - (o.gap ?? 420), y: o.y ?? FLOOR, s: 0.8, walk: moving ? t * 26 : undefined, look: 0.4, ear: 0.7, eyes: "dot", rim: WARM, tail: wag(t, 0.5), ...(o.dog || {}) });
};
/** the 2012 fan room: a grey person on the chair (right), a ribboned fan (left), the dog between */
const fanRoom = (x, t, u, d, o = {}) =>
  room(x, t, u, d, (x) => {
    chair(x, 1350);
    seated(x, grey, 1350);
    fan(x, t, 520, 860, 1);
    dog(x, { x: o.dx ?? 960, y: 860, s: 0.72, sit: o.sit ?? 0, flip: o.flip ?? true, look: 0.2, ear: o.ear ?? 0.7, eyes: o.eyes ?? "dot", rim: WARM, tail: o.tail ?? wag(t, 0.3), walk: o.walk, ...(o.dog || {}) });
    if (o.tone !== undefined) toneBubble(x, 1200, 330, o.tone, u, o.tk ?? 1);
    if (o.extra) o.extra(x);
  }, { s0: 1.0 });
/** the three situations (no winner): ks pop them in; hi highlights one */
const SITS = [["1", "QUICK WAG,\nTHEN BACK TO IT"], ["2", "SETTLES AT HOME,\nSTRUGGLES ALONE"], ["3", "CAN'T SETTLE,\nPANICS AT THE DOOR"]];
const sits = (x, ks, hi = -1, hk = 1, cy = 600) => SITS.forEach(([l, lab], i) => { if (i === hi) glow(x, 420 + i * 540, cy, 380, GOLD, 0.5 * hk); optCard(x, 420 + i * 540, cy, l, lab, ks[i] * (hi >= 0 && i !== hi ? lerp(1, 0.5, hk) : 1), 0); });
/** a plain door for the end-screen stage (left side), open 0..1 */
const miniDoor = (x, cx, open = 0) => {
  rect(x, cx - 160, FLOOR - 560, 320, 560, "#efe4cf");
  rect(x, cx - 140, FLOOR - 540, 280, 540, "#eaf2f3");
  at(x, cx - 140, FLOOR - 540, 0, 1 - open * 0.86, 1, () => { rect(x, 0, 0, 280, 540, "#6e3f2a"); rect(x, 30, 40, 220, 200, "#7d4a33", 8); rect(x, 30, 280, 220, 220, "#7d4a33", 8); circle(x, 246, 290, 13, "#d9b54a"); });
  if (open < 0.05) alpha(x, 0.7, () => rect(x, cx - 140, FLOOR - 6, 280, 6, "#fff3d6"));
};
const endStage = (x, fn) => safeStage(x, (x) => { rect(x, 0, FLOOR, 1240, 12, rgba("#f6efe2", 0.25), 6); fn(x); });
const SUBS = (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1.0, 1.05) } }, (x) => { voidBg(x, "#2f3c5e", 960, 600); owner(x, { x: 460, y: 900, s: 0.9, pose: KNEEL }); dog(x, { x: 800, y: 900, s: 0.8, sit: 1, flip: true, look: 0.5, eyes: "happy", rim: WARM, tail: wag(t, 1) }); });

// ── the shots (k = the words the shot starts on; f gets i = this shot's index) ────────────────────────────────────
const SH = [
  // 1 · COLD OPEN
  /* 1 */ { k: "", f: (x, t, u, d) => bathHall(x, t, u, d, { door: 1 - ramp(u, 1.7, 2.5, E.inOut), dog: { x: lerp(620, 1000, ramp(u, 0, 2.2)), sit: u > 2.2 ? 1 : 0, walk: u < 2.2 ? t * 26 : undefined }, extra: (x) => { if (u < 1.8) alpha(x, 1 - ramp(u, 1.4, 1.8), () => walker(x, t, { x: lerp(1000, 1420, ramp(u, 0, 1.6)) })); } }), p: [["YOU CLOSE THE BATHROOM DOOR", 960, 200, "close", TEAL]] },
  /* 2 */ { k: "you hear a little scratch", f: (x, t, u, d, i) => bathHall(x, t, u, d, { cam: { cx: 1180, cy: 640, s0: 1.3, s1: 1.36 }, dog: { x: 1120, sit: 0, look: 0.2, head: 6 * Math.sin(t * 8), tail: wag(t, 0.8) }, extra: (x) => scratches(x, ramp(u, wordTime(i, "scratch") - 0.1, wordTime(i, "scratch") + 0.5)) }), p: [["A LITTLE SCRATCH", 960, 200, "scratch", GOLD]] },
  /* 3 */ { k: "you open it and there", f: (x, t, u, d, i) => bathHall(x, t, u, d, { door: ramp(u, 0.2, 0.9, E.inOut), dog: { x: 1080, look: 0.7, head: -10, eyes: "wide", tail: wag(t, 1) }, extra: (x) => { if (u > 0.4) alpha(x, ramp(u, 0.4, 0.8), () => owner(x, { x: BDX, y: FLOOR, flip: true })); } }), p: [["THERE THEY ARE", 960, 200, "there", GOLD]] },
  /* 4 */ { k: "sitting right outside like", f: (x, t, u, d) => bathHall(x, t, u, d, { door: 1, cam: { cx: 1180, cy: 560, s0: 1.35, s1: 1.42 }, dog: { x: 1080, look: 0.7, head: -10, ear: 0.9, tail: wag(t, 0.8) }, extra: (x) => owner(x, { x: BDX, y: FLOOR, flip: true }) }), p: [["SITTING RIGHT OUTSIDE", 960, 160, "sitting", TEAL], ["STANDING GUARD THE WHOLE TIME", 960, 270, "guard", GOLD]] },
  /* 5 */ { k: "maybe they even slipped in", f: (x, t, u, d) => bathHall(x, t, u, d, { door: 1 - 0.35 * ramp(u, 1.4, 2.2), dog: { x: lerp(980, 1420, ramp(u, 0.2, 1.6)), sit: 0, walk: u < 1.6 ? t * 26 : undefined, tail: wag(t, 1), eyes: "happy" }, under: (x) => alpha(x, 1 - ramp(u, 0.8, 1.2), () => owner(x, { x: BDX + 40, y: FLOOR, flip: true })) }), p: [["SLIPPED IN BEFORE YOU COULD CLOSE IT", 960, 200, "slipped", GOLD]] },
  // 2 · REVERSAL + PROMISE
  /* 6 */ { k: "most people chalk this up", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { heart(x, 960, 480, 1.2 * wk(u, i, "loyalty"), "#e34a4a"); dog(x, { x: 960, y: 900, s: 0.8, sit: 1, look: 0.3, eyes: "happy", rim: WARM, tail: wag(t, 0.8) }); }), p: [["MOST PEOPLE: LOYALTY", 960, 200, "loyalty", GOLD]] },
  /* 7 */ { k: "some think it's clinginess", f: (x, t, u, d) => vd(x, t, u, d, (x) => trail(x, t, ramp(u, 0, d), { x0: 700, x1: 1300, gap: 360 })), p: [["SOME THINK: CLINGINESS", 960, 200, "clinginess", TEAL]] },
  /* 8 */ { k: "a few think their dog", f: (x, t, u, d, i) => bathHall(x, t, u, d, { dog: { x: 1080, look: -0.1, ear: 1, eyes: "wide", flip: wk(u, i, "threats") > 0.5, tail: wag(t, 0.2) }, extra: (x) => crown(x, 1110, 470, 0.7, wk(u, i, "fun")) }), p: [["PROTECTING YOU FROM BATHROOM THREATS", 960, 160, "protecting", TEAL], ["A FUN THEORY", 960, 270, "fun", GOLD]] },
  /* 9 */ { k: "but what's actually going on", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 600, 420, GOLD, 0.3); dog(x, { x: 960, y: 880, s: 0.85, sit: 1, look: 0.4, eyes: "dot", rim: WARM, tail: wag(t, 0.4) }); }), p: [["WHAT'S ACTUALLY GOING ON", 960, 160, "actually", GOLD], ["MORE LAYERED", 960, 270, "layered", GOLD]] },
  /* 10 */ { k: "your dog follows you everywhere", f: (x, t, u, d) => living(x, t, u, d, { dog: null, extra: (x) => trail(x, t, ramp(u, 0, d), { x0: 600, x1: 1500 }) }), p: [["FOLLOWS YOU EVERYWHERE", 960, 160, "everywhere", TEAL], ["INCLUDING INTO THE BATHROOM", 960, 270, "including", TEAL], ["A FEW DISTINCT REASONS", 960, 940, "distinct", GOLD]] },
  /* 11 */ { k: "and they don't all mean", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { [560, 960, 1360].forEach((cx, j) => dog(x, { x: cx, y: 860, s: 0.6, sit: 1, look: 0.3, rim: WARM, tail: wag(t + j, 0.5), eyes: j === 2 ? "whale" : "happy", ...(j === 2 ? { ear: 1, tail: -12 } : {}) })); tick(x, 560, 460, 1, "#3cc47c", wk(u, i, "healthy")); tick(x, 960, 460, 1, "#3cc47c", wk(u, i, "healthy")); qMark(x, 1360, 500, wk(u, i, "attention"), GOLD); }), p: [["NOT ALL THE SAME THING", 960, 160, "same", TEAL], ["SOME COMPLETELY HEALTHY", 760, 940, "healthy", GOLD], ["ONE WORTH PAYING ATTENTION TO", 1160, 1010, "attention", RED]] },
  /* 12 */ { k: "by the end you'll know", f: (x, t, u, d) => vd(x, t, u, d, (x) => dog(x, { x: lerp(560, 1360, ramp(u, 0, d)), y: 860, s: 0.85, walk: t * 26, look: 0.3, rim: WARM, tail: wag(t, 0.6), eyes: "dot" })), p: [["YOU'LL KNOW THE DIFFERENCE", 960, 160, "difference", GOLD], ["JUST BY WATCHING HOW THEY MOVE", 960, 270, "watching", TEAL]] },
  /* 13 */ { k: "we'll come back to that", f: (x, t, u, d) => bathHall(x, t, u, d, { cam: { cx: 1180, cy: 600, s0: 1.2, s1: 1.25 } }), p: [["BACK TO THAT DOOR", 960, 200, "door", TEAL]] },
  // 3 · THE BASICS
  /* 14 */ { k: "first the basics", f: (x, t, u, d) => vd(x, t, u, d, (x) => dog(x, { x: 960, y: 880, s: 0.85, sit: 1, look: 0.3, rim: WARM, tail: wag(t, 0.5), eyes: "dot" })), p: [["THE BASICS", 960, 200, "basics", GOLD]] },
  /* 15 */ { k: "dogs are deeply social animals", f: (x, t, u, d) => vd(x, t, u, d, (x) => pair(x, t, { eyes: "happy" })), p: [["DEEPLY SOCIAL ANIMALS", 960, 160, "social", GOLD], ["REMARKABLY GOOD AT READING PEOPLE", 960, 270, "reading", TEAL]] },
  /* 16 */ { k: "in a 2013 study in", f: (x, t, u, d) => vd(x, t, u, d, (x) => studyCard(x, 960, 560, "PLOS ONE", "2013", null, ramp(u, 0.1, 0.5))), p: [["A 2013 STUDY", 960, 200, "2013", GOLD]] },
  /* 17 */ { k: "dogs worked longer at a", f: (x, t, u, d) => puzzleRoom(x, t, u, d, { who: "owner", box: ramp(u, 1.0, 2.4) }), p: [["WORKED LONGER AT A PUZZLE", 960, 160, "longer", GOLD], ["OWNER PRESENT", 960, 270, "present", TEAL]] },
  /* 18 */ { k: "than when they were alone", f: (x, t, u, d, i) => puzzleRoom(x, t, u, d, { who: u < wordTime(i, "stranger") ? null : "stranger", busy: 1.5 }), p: [["ALONE", 760, 160, "alone", TEAL], ["A STRANGER: NOT THE SAME", 1160, 160, "stranger", RED]] },
  /* 19 */ { k: "researchers call this a secure", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { anchor(x, 960, 420, 0.9 * wk(u, i, "secure")); pair(x, t, { eyes: "happy" }); }), p: [["A SECURE-BASE EFFECT", 960, 160, "secure", GOLD], ["CONFIDENCE TO ENGAGE WITH THE WORLD", 960, 960, "confidence", TEAL]] },
  /* 20 */ { k: "in a 2012 study in", f: (x, t, u, d) => vd(x, t, u, d, (x) => studyCard(x, 960, 560, "PLOS ONE", "2012", null, ramp(u, 0.1, 0.5))), p: [["A 2012 STUDY", 960, 200, "2012", GOLD]] },
  /* 21 */ { k: "dogs faced a potentially scary", f: (x, t, u, d, i) => fanRoom(x, t, u, d, { tone: u > wordTime(i, "worried") ? false : true, tk: wk(u, i, "happy") }), p: [["A POTENTIALLY SCARY OBJECT", 960, 160, "scary", ICE], ["A HAPPY OR WORRIED VOICE", 960, 940, "happy", TEAL]] },
  /* 22 */ { k: "most dogs looked back at", f: (x, t, u, d, i) => fanRoom(x, t, u, d, { flip: wk(u, i, "looked") < 0.5, dog: { look: wk(u, i, "looked") > 0.5 ? 0.6 : 0.2 } }), p: [["MOST LOOKED BACK AT THE PERSON", 960, 160, "looked", GOLD], ["THE OWNER'S REACTION CHANGED WHAT THEY DID", 960, 940, "reaction", TEAL]] },
  /* 23 */ { k: "when the owner sounded happy", f: (x, t, u, d) => fanRoom(x, t, u, d, { tone: true, dx: lerp(960, 760, ramp(u, 1.2, 2.6)), walk: u > 1.2 && u < 2.6 ? t * 20 : undefined, eyes: "happy", tail: wag(t, 0.8) }), p: [["OWNER HAPPY", 960, 160, "happy", GOLD], ["MORE TIME NEAR THE OBJECT", 960, 270, "spent", GOLD]] },
  /* 24 */ { k: "when the owner sounded worried", f: (x, t, u, d) => fanRoom(x, t, u, d, { tone: false, dx: 1060, ear: 1, tail: -8 }), p: [["OWNER WORRIED", 960, 160, "worried", ICE], ["LONGER TO APPROACH IT", 960, 270, "longer", ICE]] },
  /* 25 */ { k: "so staying close to you", f: (x, t, u, d) => vd(x, t, u, d, (x) => pair(x, t, {})), p: [["NOT JUST COMFORT", 960, 160, "comfort", TEAL], ["IT'S USEFUL", 960, 270, "useful", GOLD]] },
  /* 26 */ { k: "when your dog is two", f: (x, t, u, d) => living(x, t, u, d, { dog: null, extra: (x) => trail(x, t, ramp(u, 0, d) * 0.6, { x0: 800, x1: 1500, gap: 400, dog: { look: 0.7, head: -8 } }) }), p: [["TWO FEET BEHIND YOU", 960, 160, "two", GOLD], ["YOUR POSTURE", 760, 270, "posture", TEAL], ["YOUR PACE", 1160, 270, "pace", TEAL]] },
  /* 27 */ { k: "a strange noise outside a", f: (x, t, u, d, i) => hall(x, t, u, d, { dog: null, extra: (x) => { owner(x, { x: 640, y: FLOOR }); soundWave(x, 1250, 560, u, GOLD, wk(u, i, "strange")); const g = wk(u, i, "glance"); dog(x, { x: 960, y: FLOOR, s: 0.85, sit: 1, flip: g > 0.5, look: g > 0.5 ? 0.6 : 0.2, ear: 0.9, eyes: "wide", rim: WARM, tail: wag(t, 0.2) }); } }), p: [["A STRANGE NOISE", 960, 160, "strange", TEAL], ["A KNOCK AT THE DOOR", 960, 270, "knock", TEAL], ["THEY GLANCE AT YOU", 960, 940, "glance", GOLD], ["HOW TO FEEL ABOUT IT", 960, 1010, "feel", GOLD]] },
  /* 28 */ { k: "if this is changing how", f: SUBS, p: [["SUBSCRIBE", 1420, 420, "subscribe", RED]], s: [["signal", 1.6, -18]] },
  // 4 · ROUTINE
  /* 29 */ { k: "there's also a routine element", f: (x, t, u, d) => living(x, t, u, d, { dog: null, extra: (x) => trail(x, t, ramp(u, 0, d) * 0.5, { x0: 700, x1: 1500 }) }), p: [["A ROUTINE ELEMENT", 960, 200, "routine", GOLD]] },
  /* 30 */ { k: "in a 2017 study in", f: (x, t, u, d) => vd(x, t, u, d, (x) => studyCard(x, 960, 560, "SCIENTIFIC REPORTS", "2017", null, ramp(u, 0.1, 0.5))), p: [["A 2017 STUDY", 960, 200, "2017", GOLD]] },
  /* 31 */ { k: "dogs in an unfamiliar indoor", f: (x, t, u, d) => room(x, t, u, d, (x) => { grey(x, { x: 1150, y: 860, s: 0.85 }); dog(x, { x: lerp(560, 860, ramp(u, 0.3, 2.0)), y: 860, s: 0.72, walk: u > 0.3 && u < 2.0 ? t * 26 : undefined, sit: u > 2.0 ? 1 : 0, look: 0.4, ear: 0.7, rim: WARM, tail: wag(t, 0.4), eyes: "dot" }); }, { s0: 1.0 }), p: [["AN UNFAMILIAR INDOOR SPACE", 960, 160, "unfamiliar", TEAL], ["STAYED CLOSE", 620, 270, "stayed", GOLD], ["MATCHED THEIR ACTIVITY", 1240, 270, "matched", GOLD]] },
  /* 32 */ { k: "moving when their owner moved", f: (x, t, u, d, i) => room(x, t, u, d, (x) => { const s = wordTime(i, "standing"); const p = ramp(u, 0, s); const mv = u < s; if (mv) walker(x, t, { x: lerp(1000, 1450, p) }, grey); else grey(x, { x: 1450, y: 860, s: 0.85 }); dog(x, { x: lerp(700, 1150, p), y: 860, s: 0.72, walk: mv ? t * 26 : undefined, look: 0.4, ear: 0.7, rim: WARM, tail: wag(t, 0.4), eyes: "dot" }); }, { s0: 1.0 }), p: [["MOVING WHEN THEY MOVED", 960, 160, "moving", GOLD], ["STILL WHEN THEY STOOD STILL", 960, 270, "standing", GOLD]] },
  /* 33 */ { k: "so when you head toward", f: (x, t, u, d) => bathHall(x, t, u, d, { door: 1, dog: { x: lerp(560, 800, ramp(u, 0.4, 2.4)), sit: 0, walk: u > 0.4 && u < 2.4 ? t * 26 : undefined, look: 0.5 }, extra: (x) => walker(x, t, { x: lerp(860, 1280, ramp(u, 0, 2.4)) }) }), p: [["HEADING TOWARD THE BATHROOM", 960, 160, "head", TEAL], ["READING YOUR MOVEMENT", 960, 270, "reading", GOLD]] },
  /* 34 */ { k: "is a walk coming", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { leash(x, 1250, 420, 1.1 * wk(u, i, "walk")); dog(x, { x: 860, y: 880, s: 0.85, sit: 0, look: 0.5, ear: 0.9, eyes: "wide", rim: WARM, tail: wag(t, 1.4) }); }), p: [["IS A WALK COMING?", 960, 160, "walk", GOLD], ["IN POSITION FOR IT", 960, 940, "position", TEAL]] },
  /* 35 */ { k: "to them the bathroom is", f: (x, t, u, d) => bathHall(x, t, u, d, { door: 0.5, dog: { x: 1000 } }), p: [["JUST ANOTHER ROOM", 960, 160, "another", TEAL], ["YOU DISAPPEARED INTO", 960, 270, "disappeared", TEAL]] },
  /* 36 */ { k: "the door closing is the", f: (x, t, u, d, i) => bathHall(x, t, u, d, { door: 0.5 * (1 - ramp(u, 0, 0.9, E.inOut)), dog: { x: lerp(1000, 1100, ramp(u, wordTime(i, "sit") - 0.6, wordTime(i, "sit"))), ear: 0.9, look: 0.3 } }), p: [["THE DOOR CLOSING: THE UNUSUAL PART", 960, 160, "unusual", GOLD], ["SIT RIGHT OUTSIDE IT", 960, 270, "sit", TEAL]] },
  /* 37 */ { k: "they're waiting for you to", f: (x, t, u, d) => bathHall(x, t, u, d, { cam: { cx: 1180, cy: 600, s0: 1.3, s1: 1.36 }, dog: { x: 1100, ear: 0.9, look: 0.4, tail: wag(t, 0.5) } }), p: [["WAITING FOR YOU TO REAPPEAR", 960, 200, "waiting", GOLD]] },
  // 5 · RELAXED VS ANXIOUS
  /* 38 */ { k: "now here's where it gets", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 380, GOLD, 0.35); text(x, "HERE'S WHERE", 960, 520, { size: 96, weight: 800, fill: "#f6efe2", align: "center" }); text(x, "IT GETS IMPORTANT", 960, 640, { size: 96, weight: 800, fill: GOLD, align: "center" }); }), s: [["swell", 0.2, -18]] },
  /* 39 */ { k: "there's a version of this", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { rect(x, 958, 300, 4, 600, rgba("#f6efe2", 0.25), 2); const dk = wk(u, i, "different"); dog(x, { x: 520, y: 860, s: 0.8, walk: t * 26, rim: WARM, tail: wag(t, 0.5), eyes: "dot", look: 0.3 }); dog(x, { x: 1400, y: 860, s: 0.8, walk: t * 26, rim: WARM, tail: wag(t, 0.5), eyes: dk > 0.5 ? "whale" : "dot", look: 0.3, ...(dk > 0.5 ? { ear: 1, tail: -12, mouth: "pant" } : {}) }); }), p: [["LOOKS ALMOST IDENTICAL", 960, 160, "identical", TEAL], ["MEANS SOMETHING VERY DIFFERENT", 960, 940, "different", RED]] },
  /* 40 */ { k: "some people call a dog", f: (x, t, u, d) => living(x, t, u, d, { dog: null, extra: (x) => trail(x, t, ramp(u, 0, d), { x0: 600, x1: 1500, gap: 360 }) }), p: [["\"VELCRO DOG\"", 960, 200, "velcro", GOLD]] },
  /* 41 */ { k: "but a velcro dog isn't", f: (x, t, u, d) => vd(x, t, u, d, (x) => pair(x, t, { eyes: "happy" })), p: [["NOT AUTOMATICALLY ANXIOUS", 960, 200, "automatically", GOLD]] },
  /* 42 */ { k: "the difference isn't usually whether", f: (x, t, u, d) => living(x, t, u, d, { dog: null, extra: (x) => trail(x, t, ramp(u, 0, d) * 0.7, { x0: 700, x1: 1500 }) }), p: [["NOT WHETHER THEY FOLLOW", 960, 160, "whether", TEAL], ["HOW THEY FOLLOW", 760, 270, "how", GOLD], ["WHAT HAPPENS WHEN YOU LEAVE", 960, 940, "happens", GOLD]] },
  /* 43 */ { k: "a relaxed dog follows finds", f: (x, t, u, d, i) => { const s = wordTime(i, "settles"); sofaRoom(x, t, u, d, { dx: lerp(1300, 860, ramp(u, 0, s - 0.3)), dog: u < s - 0.3 ? { sit: 0, walk: t * 26 } : { ...CALM, flip: true } }); }, p: [["RELAXED", 960, 160, "relaxed", GOLD], ["FOLLOWS · FINDS YOU", 960, 270, "finds", TEAL], ["SETTLES", 960, 380, "settles", GOLD]] },
  /* 44 */ { k: "an anxious dog follows finds", f: (x, t, u, d) => sofaRoom(x, t, u, d, { dx: lerp(1300, 900, ramp(u, 0, 1.8)), dog: { ...EDGE(t), walk: u < 1.8 ? t * 26 : undefined } }), p: [["ANXIOUS", 960, 160, "anxious", ICE], ["FOLLOWS · FINDS YOU", 960, 270, "finds", TEAL], ["STAYS ON EDGE", 960, 380, "stays", ICE]] },
  /* 45 */ { k: "they can't quite relax even", f: (x, t, u, d) => sofaRoom(x, t, u, d, { cam: { cx: 760, cy: 600, s0: 1.3, s1: 1.36 }, dog: EDGE(t) }), p: [["CAN'T QUITE RELAX", 960, 160, "relax", ICE], ["EVEN WHEN YOU'RE RIGHT THERE", 960, 270, "even", TEAL]] },
  /* 46 */ { k: "the moment you move again", f: (x, t, u, d, i) => { const m = wordTime(i, "move"); sofaRoom(x, t, u, d, { opose: u > m ? STAND : SEAT, oy: u > m ? FLOOR : 850, ox: u > m ? 420 : 380, dog: { ...EDGE(t), sit: 0, ear: 1, look: u > m ? 0.6 : 0.1 } }); }, p: [["THE MOMENT YOU MOVE", 960, 160, "moment", TEAL], ["THEY'RE UP", 960, 270, "up", ICE]] },
  // 6 · THE 2001 STUDY
  /* 47 */ { k: "in a 2001 study in", f: (x, t, u, d) => vd(x, t, u, d, (x) => studyCard(x, 960, 560, "J AM VET MED ASSOC", "2001", null, ramp(u, 0.1, 0.5))), p: [["A 2001 STUDY", 960, 200, "2001", GOLD], ["JOURNAL OF THE AMERICAN VETERINARY MEDICAL ASSOCIATION", 960, 940, "journal", TEAL]] },
  /* 48 */ { k: "researchers compared 200 dogs with", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { rect(x, 958, 300, 4, 560, rgba("#f6efe2", 0.25), 2); alpha(x, wk(u, i, "separation"), () => dogRow(x, 10, 500, 520, 10, 1, 5, 150, 0.26)); alpha(x, wk(u, i, "other"), () => dogRow(x, 10, 1420, 520, 0, 1, 5, 150, 0.26)); }), p: [["200 WITH SEPARATION ANXIETY", 500, 200, "separation", ICE], ["200 WITH OTHER BEHAVIOR PROBLEMS", 1420, 940, "other", TEAL]] },
  /* 49 */ { k: "signs of hyperattachment to the", f: (x, t, u, d) => vd(x, t, u, d, (x) => trail(x, t, ramp(u, 0, d) * 0.6, { x0: 700, x1: 1500, y: 860, gap: 380, dog: { ear: 1, eyes: "whale" } })), p: [["HYPERATTACHMENT", 960, 160, "hyperattachment", GOLD], ["SIGNIFICANTLY LINKED TO SEPARATION ANXIETY", 960, 270, "linked", ICE]] },
  /* 50 */ { k: "and extreme following of the", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 620, 360, ICE, 0.25); dog(x, { x: 960, y: 880, s: 0.85, ...EDGE(t), rim: WARM }); }), p: [["EXTREME FOLLOWING", 960, 160, "extreme", ICE], ["ANXIETY AT DEPARTURE CUES", 960, 270, "departure", ICE], ["EXCESSIVE GREETING", 960, 380, "excessive", ICE], ["COULD HELP TELL IT APART", 960, 940, "apart", GOLD]] },
  /* 51 */ { k: "later studies haven't all agreed", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { journal(x, 760, 560, 1); journal(x, 1160, 560, wk(u, i, "later")); crossOut(x, 1160, 560, 150, ramp(u, wordTime(i, "agreed"), wordTime(i, "agreed") + 0.4)); }), p: [["NOT ALL LATER STUDIES AGREED", 960, 160, "agreed", RED], ["FOLLOWING ALONE DOESN'T DIAGNOSE ANYTHING", 960, 940, "diagnose", GOLD]] },
  /* 52 */ { k: "but it's a clue worth", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 360, GOLD, 0.3); dog(x, { x: 960, y: 880, s: 0.85, sit: 1, look: 0.3, rim: WARM, tail: wag(t, 0.4), eyes: "dot" }); }), p: [["A CLUE WORTH NOTICING", 960, 200, "clue", GOLD]] },
  /* 53 */ { k: "separation anxiety means strong stress", f: (x, t, u, d) => hall(x, t, u, d, { dog: null, extra: (x) => dog(x, { x: lerp(900, 1180, 0.5 + 0.5 * Math.sin(u * 1.6)), y: FLOOR, s: 0.85, walk: t * 26, flip: Math.cos(u * 1.6) < 0, ...EDGE(t), rim: WARM }) }), p: [["SEPARATION ANXIETY", 960, 160, "separation", ICE], ["STRESS OR FEAR WHEN LEFT ALONE", 960, 270, "stress", ICE]] },
  /* 54 */ { k: "with signs like howling destructive", f: (x, t, u, d) => hall(x, t, u, d, { dog: null, cam: { cx: 1100, cy: 600, s0: 1.15 }, extra: (x) => dog(x, { x: 1150, y: FLOOR, s: 0.85, ...EDGE(t), rim: WARM }) }), p: [["HOWLING", 560, 300, "howling", ICE], ["DESTRUCTIVE BEHAVIOR", 560, 410, "destructive", ICE], ["PANTING", 560, 520, "panting", ICE], ["DROOLING", 560, 630, "drooling", ICE]] },
  /* 55 */ { k: "and those signs can start", f: (x, t, u, d, i) => hall(x, t, u, d, { dog: null, set: { hooks: false }, extra: (x) => { const kk = wk(u, i, "keys"); owner(x, { x: 700, y: FLOOR, pose: kk > 0.3 ? TREATP : STAND }); if (kk > 0.3) keys(x, 944, 432); dog(x, { x: 1150, y: FLOOR, s: 0.85, flip: true, ...(kk > 0.5 ? EDGE(t) : { sit: 1, eyes: "dot", ear: 0.7, tail: wag(t, 0.3) }), rim: WARM }); } }), p: [["BEFORE YOU EVEN LEAVE", 960, 160, "before", TEAL], ["WHEN YOU PICK UP YOUR KEYS", 960, 270, "keys", GOLD]] },
  /* 56 */ { k: "so if your dog gets", f: (x, t, u, d) => hall(x, t, u, d, { dog: null, set: { hooks: false }, cam: { cx: 960, cy: 560, s0: 1.1, s1: 1.15 }, extra: (x) => { owner(x, { x: 700, y: FLOOR, pose: TREATP }); keys(x, 944, 432); dog(x, { x: 1150, y: FLOOR, s: 0.85, flip: true, ...EDGE(t), rim: WARM }); } }), p: [["VISIBLY STRESSED", 960, 160, "visibly", ICE], ["THE MOMENT YOU PICK UP YOUR KEYS", 960, 270, "moment", TEAL]] },
  /* 57 */ { k: "or panics when you close", f: (x, t, u, d) => bathHall(x, t, u, d, { dog: null, extra: (x) => dog(x, { x: lerp(900, 1180, 0.5 + 0.5 * Math.sin(u * 1.8)), y: FLOOR, s: 0.85, walk: t * 26, flip: Math.cos(u * 1.8) < 0, ...EDGE(t), rim: WARM }) }), p: [["PANICS AT THE CLOSED DOOR", 960, 160, "panics", ICE], ["INSTEAD OF WAITING PATIENTLY", 960, 270, "patiently", TEAL], ["WORTH NOTING", 960, 940, "noting", GOLD]] },
  // 7 · WHAT WOULD YOU ACTUALLY DO? (three situations, no single winner)
  /* 58 */ { k: "what would you actually do", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 540, 420, GOLD, 0.35); text(x, "WHAT WOULD YOU", 960, 500, { size: 96, weight: 800, fill: "#f6efe2", align: "center" }); text(x, "ACTUALLY DO?", 960, 620, { size: 96, weight: 800, fill: GOLD, align: "center" }); }), s: [["chime", 0.2, -20]] },
  /* 59 */ { k: "there are really three situations", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const w = wordTime(i, "situations"); sits(x, [ramp(u, w, w + 0.3, E.out), ramp(u, w + 0.4, w + 0.7, E.out), ramp(u, w + 0.8, w + 1.1, E.out)]); }), p: [["THREE SITUATIONS", 960, 200, "situations", GOLD]] },
  /* 60 */ { k: "the first your dog follows", f: (x, t, u, d, i) => { const c = wordTime(i, "come"), b = wordTime(i, "back"); bathHall(x, t, u, d, { door: ramp(u, c - 0.6, c, E.inOut), dog: u < b ? { x: 1080, look: 0.6, eyes: u > c ? "happy" : "dot", tail: wag(t, u > c ? 1.4 : 0.3) } : { x: lerp(1080, 500, ramp(u, b, b + 2.2)), flip: true, sit: 0, walk: t * 26, eyes: "happy", tail: wag(t, 0.6) }, extra: (x) => { if (u > c - 0.3) alpha(x, ramp(u, c - 0.3, c + 0.1), () => owner(x, { x: BDX, y: FLOOR, flip: true })); } }); }, p: [["SITUATION 1", 960, 160, "first", GOLD], ["A QUICK WAG", 760, 270, "quick", TEAL], ["BACK TO WHAT THEY WERE DOING", 1160, 270, "back", TEAL]] },
  /* 61 */ { k: "that dog is fine", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 620, 380, GOLD, 0.35); dog(x, { x: 960, y: 880, s: 0.85, sit: 1, look: 0.4, eyes: "happy", rim: WARM, tail: wag(t, 1) }); tick(x, 1260, 420, 1.3, "#3cc47c", wk(u, i, "fine")); }), p: [["THAT DOG IS FINE", 960, 160, "fine", GOLD], ["A CONNECTED DOG", 960, 270, "connected", GOLD], ["ENJOY IT", 960, 940, "enjoy", GOLD]] },
  /* 62 */ { k: "the second your dog follows", f: (x, t, u, d, i) => { const s = wordTime(i, "struggles"); if (u < s) living(x, t, u, d, { dog: null, extra: (x) => trail(x, t, ramp(u, 0, s) * 0.6, { x0: 700, x1: 1500 }) }); else hall(x, t, u, d, { dog: null, extra: (x) => dog(x, { x: lerp(900, 1180, 0.5 + 0.5 * Math.sin(u * 1.6)), y: FLOOR, s: 0.85, walk: t * 26, flip: Math.cos(u * 1.6) < 0, ...EDGE(t), rim: WARM }) }); }, p: [["SITUATION 2", 960, 160, "second", GOLD], ["SETTLES WHEN YOU'RE HOME", 960, 270, "settle", TEAL], ["STRUGGLES WHEN YOU LEAVE", 960, 380, "struggles", ICE], ["BARKING · DESTRUCTION · RESTLESSNESS", 960, 940, "barking", ICE]] },
  /* 63 */ { k: "that's worth working on by", f: (x, t, u, d, i) => living(x, t, u, d, { dog: null, extra: (x) => { glow(x, 1000, 780, 300, GOLD, 0.35 * wk(u, i, "confidence")); dogBed(x, 1000, FLOOR - 10, 1.1); dog(x, { x: 1040, y: FLOOR - 30, s: 0.8, ...CALM, flip: true, eyes: "dot", rim: WARM }); } }), p: [["WORTH WORKING ON", 960, 160, "working", GOLD], ["BUILD THEIR CONFIDENCE ALONE", 960, 270, "building", GOLD], ["NOT REDUCING THE BOND", 960, 380, "reducing", TEAL]] },
  /* 64 */ { k: "the goal isn't a less", f: (x, t, u, d) => living(x, t, u, d, { dog: null, cam: { cx: 1000, cy: 640, s0: 1.2, s1: 1.25 }, extra: (x) => { dogBed(x, 1000, FLOOR - 10, 1.1); dog(x, { x: 1040, y: FLOOR - 30, s: 0.8, ...CALM, flip: true, rim: WARM }); } }), p: [["NOT A LESS ATTACHED DOG", 960, 160, "less", TEAL], ["ONE WHO CAN SETTLE WITHOUT YOU IN THE ROOM", 960, 270, "settle", GOLD]] },
  /* 65 */ { k: "the third your dog follows", f: (x, t, u, d, i) => { const p = wordTime(i, "panics"); if (u < p) sofaRoom(x, t, u, d, { dog: EDGE(t) }); else bathHall(x, t, u, d, { dog: null, extra: (x) => dog(x, { x: lerp(900, 1180, 0.5 + 0.5 * Math.sin(u * 1.8)), y: FLOOR, s: 0.85, walk: t * 26, flip: Math.cos(u * 1.8) < 0, ...EDGE(t), rim: WARM }) }); }, p: [["SITUATION 3", 960, 160, "third", GOLD], ["CAN'T SETTLE EVEN WHEN YOU'RE PRESENT", 960, 270, "can't", ICE], ["PANICS AT THE CLOSED DOOR", 960, 380, "panics", ICE]] },
  /* 66 */ { k: "that version benefits most from", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 320, TEAL, 0.25); iconPop(x, u, 960, 560, () => iconVet(x, 0, 0)); }), p: [["BENEFITS MOST FROM HELP", 960, 160, "help", GOLD], ["START WITH YOUR VET", 960, 270, "vet", TEAL], ["RULE OUT MEDICAL CAUSES", 960, 840, "rule", TEAL], ["A QUALIFIED TRAINER OR VETERINARY BEHAVIORIST", 960, 950, "qualified", GOLD]] },
  /* 67 */ { k: "so which one is your", f: (x, t, u, d) => vd(x, t, u, d, (x) => { sits(x, [1, 1, 1]); for (let j = 0; j < 3; j++) glow(x, 420 + j * 540, 600, 260, GOLD, 0.18 * (0.5 + 0.5 * Math.sin(t * 4 - j * 2))); }), p: [["WHICH ONE IS YOUR DOG?", 960, 200, "which", GOLD]] },
  // 8 · THE PART MOST OWNERS MISS
  /* 68 */ { k: "before you decide here's the", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 380, GOLD, 0.35); text(x, "THE PART MOST", 960, 520, { size: 96, weight: 800, fill: "#f6efe2", align: "center" }); text(x, "OWNERS MISS", 960, 640, { size: 96, weight: 800, fill: GOLD, align: "center" }); }), s: [["swell", 0.2, -18]] },
  /* 69 */ { k: "the way you respond to", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { loopArrows(x, t, 960, 640, 420, 230, wk(u, i, "reinforce"), ICE); owner(x, { x: 700, y: 860, s: 0.85, pose: KNEEL }); dog(x, { x: 1120, y: 860, s: 0.8, flip: true, ...EDGE(t), rim: WARM }); }), p: [["YOUR RESPONSE CAN REINFORCE IT", 960, 160, "reinforce", ICE], ["WITHOUT MEANING TO", 960, 270, "without", TEAL]] },
  /* 70 */ { k: "when your dog finds you", f: (x, t, u, d, i) => sofaRoom(x, t, u, d, { opose: PET, dx: 640, dog: { sit: 1, ear: 0.9, eyes: "dot", look: 0.5, tail: wag(t, 0.3), head: 3 * Math.sin(u * 3) }, extra: (x) => sayWord(x, 560, 330, "IT'S OKAY", wk(u, i, "okay")) }), p: [["YOU IMMEDIATELY PET THEM", 1260, 160, "immediately", TEAL]] },
  /* 71 */ { k: "you may be teaching them", f: (x, t, u, d) => vd(x, t, u, d, (x) => { loopArrows(x, t, 960, 640, 420, 230, 1, ICE); owner(x, { x: 700, y: 860, s: 0.85, pose: KNEEL }); dog(x, { x: 1120, y: 860, s: 0.8, flip: true, sit: 1, ear: 0.9, eyes: "dot", look: 0.5, rim: WARM, tail: wag(t, 0.3) }); }), p: [["FINDING YOU: THE ONLY WAY TO FEEL BETTER", 960, 160, "only", ICE]] },
  /* 72 */ { k: "that's not cruelty it's instinct", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { heart(x, 960, 520, 1.1 * wk(u, i, "instinct"), "#e34a4a"); }), p: [["NOT CRUELTY", 960, 200, "cruelty", TEAL], ["INSTINCT", 960, 860, "instinct", GOLD]] },
  /* 73 */ { k: "the goal is a dog", f: (x, t, u, d, i) => { const s = wordTime(i, "learn"); living(x, t, u, d, { dog: null, extra: (x) => { owner(x, { x: 560, y: FLOOR, pose: u < s ? KNEEL : STAND }); dogBed(x, 1260, FLOOR - 10, 1.0); if (u < s) dog(x, { x: 860, y: FLOOR, s: 0.8, sit: 1, flip: true, look: 0.4, eyes: "happy", rim: WARM, tail: wag(t, 0.8) }); else { const k = ramp(u, s, s + 1.4); dog(x, k < 1 ? { x: lerp(860, 1290, k), y: FLOOR, s: 0.8, walk: t * 26, rim: WARM, tail: wag(t, 0.6), eyes: "dot" } : { x: 1290, y: FLOOR - 30, s: 0.75, ...CALM, flip: true, rim: WARM }); } } }); }, p: [["PLENTY OF CONNECTION FROM YOU", 960, 160, "plenty", GOLD], ["CAN SETTLE ON THEIR OWN", 960, 270, "settle", GOLD]] },
  // 9 · CALLBACK + CLOSE
  /* 74 */ { k: "so the next time your", f: (x, t, u, d) => bathHall(x, t, u, d, { door: 0.8, dog: { x: 1250, look: 0.3, ear: 0.8 }, cam: { cx: 1150, cy: 580, s0: 1.2, s1: 1.26 } }), p: [["SITS THERE STARING AT YOU", 960, 160, "staring", TEAL], ["WATCH THEM FOR A SECOND", 960, 270, "watch", GOLD]] },
  /* 75 */ { k: "notice whether they're relaxed or", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { rect(x, 958, 300, 4, 600, rgba("#f6efe2", 0.25), 2); glow(x, 520, 700, 280, GOLD, 0.3 * wk(u, i, "relaxed")); glow(x, 1400, 700, 280, ICE, 0.3 * wk(u, i, "restless")); dog(x, { x: 520, y: 860, s: 0.75, ...CALM, rim: WARM }); dog(x, { x: 1400, y: 860, s: 0.75, flip: true, ...EDGE(t), rim: WARM }); }), p: [["RELAXED", 520, 200, "relaxed", GOLD], ["RESTLESS", 1400, 200, "restless", ICE]] },
  /* 76 */ { k: "notice whether they settle once", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { rect(x, 958, 300, 4, 600, rgba("#f6efe2", 0.25), 2); dog(x, { x: 520, y: 860, s: 0.75, ...CALM, rim: WARM }); dog(x, { x: 1400, y: 860, s: 0.75, flip: true, ...EDGE(t), rim: WARM }); }), p: [["SETTLE ONCE THEY FIND YOU?", 520, 200, "settle", GOLD], ["OR STAY TENSE?", 1400, 200, "tense", ICE]] },
  // the last 20 s (from 335.2 s): the right third stays quiet for the end screen
  /* 77 */ { k: "notice whether they can stay", f: (x, t, u, d, i) => endStage(x, (x) => { miniDoor(x, 330, 0.6 * (1 - ramp(u, wordTime(i, "close"), wordTime(i, "close") + 0.6, E.inOut))); dog(x, { x: 760, y: 900, s: 0.8, sit: 1, flip: true, look: 0.3, eyes: "dot", ear: 0.6, rim: WARM, tail: wag(t, 0.3) }); }), p: [["CALM WHEN YOU CLOSE A DOOR?", 620, 200, "calm", GOLD]] },
  /* 78 */ { k: "your dog has been watching", f: (x, t, u, d) => endStage(x, (x) => { miniDoor(x, 330, 0); dog(x, { x: 760, y: 900, s: 0.8, sit: 1, flip: true, look: 0.4, eyes: "dot", ear: 0.8, rim: WARM, tail: wag(t, 0.4) }); }), p: [["WATCHING YOU CAREFULLY", 620, 200, "carefully", GOLD], ["THE WHOLE POINT", 620, 310, "point", TEAL]] },
  /* 79 */ { k: "and if they've made themselves", f: (x, t, u, d, i) => endStage(x, (x) => { miniDoor(x, 330, 0); dog(x, { x: 760, y: 900, s: 0.8, sit: 1, flip: true, look: 0.2, eyes: "wide", ear: 1, rim: WARM, tail: wag(t, 0.2) }); crown(x, 790, 560, 0.6, wk(u, i, "security")); }), p: [["YOUR BATHROOM SECURITY", 620, 200, "security", GOLD], ["THOROUGH", 620, 310, "thorough", TEAL]] },
  /* 80 */ { k: "that's what your dog was", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 330, y: 900, s: 0.9, pose: KNEEL }); dog(x, { x: 760, y: 900, s: 0.8, sit: 1, flip: true, look: 0.5, eyes: "happy", rim: WARM, tail: wag(t, 1) }); }), p: [["COMMENT A BEHAVIOR TO DECODE", 620, 200, "comments", GOLD]] },
  /* 81 */ { k: "and if you want another", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 300, y: 900, s: 0.9, pose: KNEEL }); dog(x, { x: 640, y: 900, s: 0.8, sit: 1, flip: true, look: 0.5, eyes: "happy", rim: WARM, tail: wag(t, 1) }); const k = ramp(u, 1.4, 1.8, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, "M 1180 650 L 1240 680 L 1180 710 Z", "#f6efe2"); }); }), p: [["LIKE", 900, 380, "another", TEAL], ["SUBSCRIBE", 900, 490, "like", RED], ["WATCH NEXT", 1000, 600, "here", GOLD]], s: [["signal", 1.6, -18]] },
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
