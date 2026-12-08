// dog-zoomies.js — Video 17, "Why Your Dog Gets the Zoomies (What They're Really Telling You)" — Depth Theory structure
// (cold open, reversal, the basics, what drives it, a second angle, safety, the volcano, a "What would you actually do?"
// 1/2/3 block, a twist, a callback, the end CTA). Stickman Explainer over the Sollo voice at 1.25x. One owner only
// ("you", blue, faceless). On-screen numbers only as spoken (40 POUNDS · 30-SECOND). Named experts appear as names on
// cards only; no faces, no charts. The vet appears only as a plain icon.
import { C, E, W, H, STAND, alpha, at, circle, ellipse, figure, finish, glow, layer, lerp, line, linGrad, path, ramp, rect, rgba, text, voidBg, walk, wob } from "../../stickman/kit.js";
import { GOLD, TEAL, RED, ICE, pill, bubble, flatMap, flat } from "../../stickman/broll.js";
import { dog, hallway, livingRoom, brainHead, scent, crossOut, heart, testRoom, bowl, clockFace, particles, OUTFIT, WARM, FLOOR } from "../dog-leave-house/dog.js";
import { WORDS } from "./words.js";

export const FPS = 24;
export const SECONDS = 385.2;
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
const OPTS16 = [["1", "CHASE THEM DOWN\nPHYSICALLY STOP THEM"], ["2", "YELL THEIR NAME\nTELL THEM TO SIT"], ["3", "STEP ASIDE · CLEAR\nTHE PATH · LET IT RUN"]];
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
const SENIOR = { color: "#b9a487", dark: "#857360", light: "#efe6d8" };
// ── the shots (k = the words the shot starts on) ──────────────────────────────────────────────────────────────────
const SH = [
  // 1 · COLD OPEN
  /* 1 */ { k: "", f: (x, t, u, d) => keyDoor(x, t, u, d, { door: ramp(u, 1.6, 2.8) }), s: [["door", 1.8, -20]] },
  /* 2 */ { k: "keys in hand and", f: (x, t, u, d) => keyDoor(x, t, u, d, {}), p: [["THE SCRAMBLE OF PAWS", 640, 240, "scramble", TEAL]] },
  /* 3 */ { k: "suddenly there's 40", f: (x, t, u, d) => living(x, t, u, d, { dog: null, extra: (x) => zoomDog(x, t, { cx: 960, rx: 560, ry: 40 }) }), p: [["40 POUNDS OF FUR", 700, 220, "40", GOLD]] },
  /* 4 */ { k: "corner looping through the", f: (x, t, u, d) => living(x, t, u, d, { dog: null, extra: (x) => zoomDog(x, t, { cx: 960, rx: 560, ry: 40, sp: 3.4 }) }), p: [["FULL SPEED", 700, 220, "speed", GOLD], ["BACK END TUCKED LOW", 700, 330, "tucked", TEAL]] },
  /* 5 */ { k: "you stand there coat", f: (x, t, u, d) => keyDoor(x, t, u, d, { extra: (x) => qMark(x, 1250, 260, ramp(u, 1.0, 1.4), GOLD) }), p: [["DID SOMETHING HAPPEN?", 640, 240, "happen", TEAL], ["IS THIS NORMAL?", 640, 350, "normal", GOLD]] },
  // 2 · REVERSAL + PROMISE
  /* 6 */ { k: "most owners see that", f: (x, t, u, d) => vd(x, t, u, d, (x) => zoomDog(x, t, { cx: 960, y: 860, rx: 420, ry: 40 })), p: [["\"JUST HYPER\"", 960, 200, "hyper", TEAL], ["\"A LITTLE UNHINGED\"", 960, 310, "unhinged", TEAL]] },
  /* 7 */ { k: "but what's actually happening", f: (x, t, u, d) => vd(x, t, u, d, (x) => brainHead(x, 960, 560, 1.0, ramp(u, 0.3, 1.6) * 0.7)), p: [["SOMETHING MUCH MORE SPECIFIC", 960, 200, "specific", GOLD]] },
  /* 8 */ { k: "understand the mechanism behind", f: (x, t, u, d) => vd(x, t, u, d, (x) => { level(x, 1400, 900, 560, 0.5 + 0.4 * Math.sin(t * 1.5)); zoomDog(x, t, { cx: 760, y: 860, rx: 320, ry: 40 }); }), p: [["THE MECHANISM BEHIND IT", 960, 200, "mechanism", GOLD], ["THOSE WILD LAPS", 960, 920, "laps", TEAL]] },
  /* 9 */ { k: "there's also one thing", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 300, RED, 0.25); qMark(x, 960, 620, ramp(u, 0.3, 0.7), "#f6efe2"); }), p: [["ONE THING MOST OWNERS GET WRONG", 960, 200, "wrong", RED], ["IT MAKES IT WORSE", 960, 900, "worse", RED]] },
  // 3 · THE BASICS
  /* 10 */ { k: "first the basics", f: (x, t, u, d) => vd(x, t, u, d, (x) => zoomDog(x, t, { cx: 960, y: 860, rx: 420, ry: 40, dog: { opacity: ramp(u, 0, 0.4) } })), p: [["THE BASICS", 960, 200, "basics", GOLD]] },
  /* 11 */ { k: "the scientific term for", f: (x, t, u, d) => vd(x, t, u, d, (x) => { studyCard(x, 960, 560, "THE SCIENTIFIC TERM", null, "FRENETIC RANDOM ACTIVITY PERIOD", ramp(u, 0.1, 0.5), 1100, 420); alpha(x, wk(u, 10, "frap"), () => text(x, "FRAP", 960, 610, { size: 130, weight: 800, fill: "#2b2f3a", align: "center" })); }) },
  /* 12 */ { k: "most people just call", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 700, 380, GOLD, 0.3); zoomDog(x, t, { cx: 960, y: 860, rx: 460, ry: 40 }); }), p: [["THE ZOOMIES", 960, 200, "zoomies", GOLD]], s: [["chime", 1.2, -22]] },
  /* 13 */ { k: "it's a sudden intense", f: (x, t, u, d) => vd(x, t, u, d, (x) => zoomDog(x, t, { cx: 960, y: 820, rx: 260, ry: 120, sp: 4.2 })), p: [["A SUDDEN, INTENSE BURST", 960, 200, "burst", GOLD], ["TIGHT CIRCLES · FIGURE-EIGHTS", 960, 920, "tight", TEAL], ["LOW TO THE GROUND", 960, 310, "low", TEAL]] },
  /* 14 */ { k: "stopping just as abruptly", f: (x, t, u, d) => vd(x, t, u, d, (x) => { const k = ramp(u, 0.6, 0.9); if (k < 1) zoomDog(x, t, { cx: 960, y: 860, rx: 420, ry: 30 }); else dog(x, { x: 960, y: 860, s: 0.8, rim: WARM, eyes: "happy", mouth: "pant", tail: 20, ear: 0.6 }); }), p: [["STOPS JUST AS ABRUPTLY", 960, 200, "abruptly", GOLD]] },
  /* 15 */ { k: "an episode can last", f: (x, t, u, d) => vd(x, t, u, d, (x) => { clockFace(x, 960, 520, 160, null, null); }), p: [["A FEW SECONDS", 960, 820, "seconds", TEAL], ["TO A FEW MINUTES", 960, 930, "minutes", TEAL]] },
  /* 16 */ { k: "and then the dog just", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 860, lie: ramp(u, 1.0, 1.3), chin: ramp(u, 1.4, 1.8), eyes: "happy", ear: 0.3, tail: 10 } }), p: [["FLOPS DOWN LIKE NOTHING HAPPENED", 700, 220, "flopping", GOLD]] },
  /* 17 */ { k: "zoomies are most common", f: (x, t, u, d) => vd(x, t, u, d, (x) => { [[PUPPY, 0.45, "puppies"], [{}, 0.62, "young"], [{ color: "#8a5a2a" }, 0.7, "adult"], [SENIOR, 0.68, "seniors"]].forEach(([c, s, key], i) => alpha(x, wk(u, 16, key), () => dog(x, { x: 330 + i * 420, y: 820, s, sit: 1, look: 0.4, eyes: "happy", rim: WARM, tail: wag(t + i, 0.7), ...c }))); }), p: [["PUPPIES · YOUNG DOGS", 960, 200, "puppies", GOLD], ["ADULTS · EVEN SENIORS", 960, 920, "adult", TEAL]] },
  // 4 · WHAT DRIVES IT
  /* 18 */ { k: "so what's actually driving", f: (x, t, u, d) => vd(x, t, u, d, (x) => qMark(x, 960, 620, ramp(u, 0.1, 0.5), GOLD)), p: [["WHAT'S DRIVING IT?", 960, 200, "driving", GOLD]] },
  /* 19 */ { k: "cornell university's college of", f: (x, t, u, d) => vd(x, t, u, d, (x) => { studyCard(x, 960, 560, "CORNELL · COLLEGE OF VETERINARY MEDICINE", null, "NO KNOWN SPECIFIC CAUSE", ramp(u, 0.1, 0.5), 1200, 420); }) },
  /* 20 */ { k: "but zoomies appear to", f: (x, t, u, d) => vd(x, t, u, d, (x) => { level(x, 1400, 900, 560, lerp(0.95, 0.25, ramp(u, 1.0, 4.0, E.inOut))); zoomDog(x, t, { cx: 760, y: 860, rx: 320, ry: 40 }); }), p: [["RELEASE PENT-UP ENERGY", 960, 200, "release", GOLD], ["OR RELIEVE STRESS", 960, 310, "relieve", TEAL]] },
  /* 21 */ { k: "a dog who has been", f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 0 }, dog: null, extra: (x) => { dog(x, { x: 980, y: FLOOR, s: 0.9, lie: 1, chin: 1, eyes: "dot", ear: 0.3, rim: WARM, tail: 5 }); clockFace(x, 1500, 330, 70, null, null); level(x, 1700, 860, 420, lerp(0.3, 0.95, ramp(u, 0.5, d - 0.5))); } }), p: [["HOME ALONE ALL DAY", 640, 240, "alone", TEAL], ["HOURS OF UNDER-STIMULATION", 640, 350, "understimulation", TEAL]] },
  /* 22 */ { k: "they can also happen", f: (x, t, u, d) => keyDoor(x, t, u, d, { dog: null, extra: (x) => zoomDog(x, t, { cx: 760, rx: 380, ry: 30, s: 0.75 }) }), p: [["VERY EXCITED", 640, 240, "excited", GOLD], ["AFTER A LONG ABSENCE", 640, 350, "absence", GOLD]] },
  /* 23 */ { k: "veterinarian dr", f: (x, t, u, d) => vd(x, t, u, d, (x) => { studyCard(x, 960, 560, "VETERINARIAN DR. ELSA STUART", null, "TRANSITION POINTS IN THE DAY", ramp(u, 0.1, 0.5), 1100, 420); }) },
  /* 24 */ { k: "day like when an owner", f: (x, t, u, d) => doorway(x, t, u, d, { dog: null, extra: (x) => zoomDog(x, t, { cx: 760, rx: 380, ry: 30, s: 0.75 }) }), p: [["AN OWNER GETS HOME FROM WORK", 640, 240, "owner", GOLD], ["A GUEST IS COMING OVER", 640, 350, "guest", TEAL]] },
  /* 25 */ { k: "this is changing how", f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1.0, 1.05) } }, (x) => { voidBg(x, "#2f3c5e", 960, 600); zoomDog(x, t, { cx: 700, y: 900, rx: 320, ry: 40, s: 1.1 }); }), p: [["SUBSCRIBE", 1420, 420, "subscribe", RED]], s: [["signal", 1.6, -18]] },
  // 5 · THE SECOND ANGLE
  /* 26 */ { k: "now here's the second angle", f: (x, t, u, d) => vd(x, t, u, d, (x) => brainHead(x, 960, 560, 1.0, 0.6)), p: [["THE SECOND ANGLE", 960, 200, "second", GOLD], ["NOT JUST PHYSICAL EXERCISE", 960, 920, "physical", TEAL]] },
  /* 27 */ { k: "with no sniffing no", f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 0, 860, 1920, 8, rgba("#f6efe2", 0.25), 4); walker(x, t, { x: 1100, y: 860, s: 0.8 }); dog(x, { x: 760, y: 860, s: 0.7, walk: t * 8, rim: WARM, eyes: "dot", tail: 10, ear: 0.3 }); line(x, 820, 650, 1050, 540, 4, "#d23b45"); }), p: [["NO SNIFFING", 960, 200, "sniffing", RED], ["NO EXPLORING", 960, 310, "exploring", RED], ["MENTALLY RESTLESS", 960, 940, "restless", TEAL]] },
  /* 28 */ { k: "cornell notes that scenting", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 860, y: 860, s: 0.9, look: -1, ear: 0.8, eyes: "happy", rim: WARM, tail: wag(t, 0.8), head: -12 }); treat(x, 1130, 840); glow(x, 1130, 840, 90, GOLD, 0.4); }), p: [["SCENTING GAMES", 960, 200, "scenting", GOLD], ["FIND A HIDDEN TREAT", 960, 310, "hidden", GOLD], ["A WALK SOMEWHERE NEW", 960, 940, "new", TEAL]] },
  /* 29 */ { k: "and without realizing it", f: (x, t, u, d) => living(x, t, u, d, { dog: null, extra: (x) => { zoomDog(x, t, { cx: 960, rx: 520, ry: 40 }); walker(x, t * 1.6, { x: 960 + 520 * Math.cos(t * 3 - 1.9), y: FLOOR, s: 0.85, flip: -Math.sin(t * 3 - 1.9) < 0 }); } }), p: [["CHASING", 600, 220, "chasing", GOLD], ["LAUGHING", 600, 330, "laughing", GOLD], ["JOINING IN", 600, 440, "joining", GOLD], ["= A REWARD", 1350, 220, "reward", RED]] },
  /* 30 */ { k: "your dog it turns out", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pair(x, t, { eyes: "happy" }); loopArrows(x, t, 980, 560, 380, 220, ramp(u, 0.4, 1.0)); }), p: [["YOUR DOG HAS BEEN TRAINING YOU", 960, 200, "training", GOLD], ["IMPRESSIVE, HONESTLY", 960, 940, "impressive", TEAL]] },
  // 6 · SAFETY
  /* 31 */ { k: "one safety note", f: (x, t, u, d) => vd(x, t, u, d, (x) => zoomDog(x, t, { cx: 960, y: 860, rx: 420, ry: 40 })), p: [["ONE SAFETY NOTE", 960, 200, "safety", GOLD], ["THE SURROUNDINGS CAN HURT", 960, 920, "surroundings", RED]] },
  /* 32 */ { k: "cornell advises keeping a", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 620, 300, ICE, 0.25 * wk(u, 31, "safe")); zoomDog(x, t, { cx: 960, y: 860, rx: 300, ry: 40, s: 0.7 }); }), p: [["STAIRS", 420, 260, "stairs", RED], ["SLIPPERY FLOORS", 820, 260, "slippery", RED], ["OBSTACLES", 1200, 260, "obstacles", RED], ["ROADS", 1520, 260, "roads", RED], ["A SAFE SPACE", 960, 940, "safe", GOLD]] },
  /* 33 */ { k: "certified applied animal", f: (x, t, u, d) => vd(x, t, u, d, (x) => studyCard(x, 960, 560, "CERTIFIED APPLIED ANIMAL BEHAVIORIST", null, "DR. JILL GOLDMAN", ramp(u, 0.1, 0.5), 1100, 420)), p: [["LIKE A VOLCANO", 960, 900, "volcano", GOLD]] },
  /* 34 */ { k: "energy builds up then", f: (x, t, u, d) => vd(x, t, u, d, (x) => volcano(x, t, 960, 640, ramp(u, 0.2, 1.6), ramp(u, wordTime(33, "release"), wordTime(33, "release") + 1.4))), p: [["ENERGY BUILDS UP", 960, 200, "builds", TEAL], ["THEN THE RELEASE", 960, 310, "release", GOLD]], s: [["swell", 1.4, -20]] },
  /* 35 */ { k: "in her words anytime", f: (x, t, u, d) => vd(x, t, u, d, (x) => { level(x, 1400, 900, 560, lerp(0.4, 1.0, ramp(u, 0.4, 3.5))); dog(x, { x: 760, y: 860, s: 0.9, sit: 1, look: 0.5, eyes: "wide", rim: WARM, tail: wag(t, 0.4), ear: 0.9 }); }), p: [["DENIED ITS NATURAL ENERGY", 960, 200, "denied", TEAL], ["YOU CAN PREDICT THE ZOOMIES", 960, 920, "predict", GOLD]] },
  /* 36 */ { k: "goldman also points out", f: (x, t, u, d) => vd(x, t, u, d, (x) => { [[iconBath, "bath"], [iconScissors, "grooming"], [iconVet, "vet"], [iconLeash, "restrained"]].forEach(([fn, key], i) => { const k = wk(u, 35, key); if (k > 0) at(x, 360 + i * 400, 560, 0, k, k, () => fn(x, 0, 0)); }); }), p: [["A BATH", 360, 760, "bath", TEAL], ["GROOMING", 760, 760, "grooming", TEAL], ["THE VET", 1160, 760, "vet", TEAL], ["BEING RESTRAINED", 1560, 760, "restrained", TEAL]] },
  /* 37 */ { k: "the zoomies that follow", f: (x, t, u, d) => vd(x, t, u, d, (x) => { volcano(x, t, 960, 640, 0.8, (u * 0.5) % 1); }), p: [["NOT NECESSARILY HAPPINESS", 960, 200, "happiness", TEAL], ["DISCHARGE, NOT PURE JOY", 960, 920, "discharge", GOLD]] },
  /* 38 */ { k: "remember that because the", f: (x, t, u, d) => vd(x, t, u, d, (x) => { tub(x, 960, 860, 1.1, t); dog(x, { x: 960, y: 700, s: 0.6, sit: 1, look: 0.3, eyes: "dot", ear: 0.2, rim: WARM, tail: 0 }); tub(x, 960, 860, 1.1, t); }), p: [["THE BATH IS COMING UP", 960, 200, "bath", GOLD]] },
  // 7 · WHAT WOULD YOU ACTUALLY DO?
  /* 39 */ { k: "what would you actually", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 540, 420, GOLD, 0.35); text(x, "WHAT WOULD YOU", 960, 500, { size: 96, weight: 800, fill: "#f6efe2", align: "center" }); text(x, "ACTUALLY DO?", 960, 620, { size: 96, weight: 800, fill: GOLD, align: "center" }); }), s: [["chime", 0.2, -20]] },
  /* 40 */ { k: "you've just given your", f: (x, t, u, d) => vd(x, t, u, d, (x) => { tub(x, 600, 860, 0.9, t); const k = wk(u, 39, "immediately"); if (k > 0) zoomDog(x, t, { cx: 1200, y: 860, rx: 380, ry: 40, s: 0.7 }); else dog(x, { x: 600, y: 860, s: 0.6, sit: 1, eyes: "dot", rim: WARM, tail: 0 }); }), p: [["FULL TORNADO", 960, 200, "tornado", GOLD], ["THREE OPTIONS", 960, 940, "three", TEAL]] },
  /* 41 */ { k: "one chase them down", f: (x, t, u, d) => vd(x, t, u, d, (x) => options(x, [wk(u, 40, "one"), wk(u, 40, "two"), wk(u, 40, "three")])) },
  /* 42 */ { k: "pick one before", f: (x, t, u, d) => vd(x, t, u, d, (x) => { options(x, [1, 1, 1]); for (let i = 0; i < 3; i++) glow(x, 420 + i * 540, 600, 260, GOLD, 0.18 * (0.5 + 0.5 * Math.sin(t * 4 - i * 2))); }), p: [["PICK ONE", 960, 200, "pick", GOLD]] },
  /* 43 */ { k: "option one chasing tends", f: (x, t, u, d) => vd(x, t, u, d, (x) => options(x, [1, 1, 1], [1, 0, 0], [ramp(u, 0.4, 1.0), 1, 1])), p: [["IT READS AS PARTICIPATION", 960, 200, "participation", RED], ["NOW THE GAME HAS A PLAYER", 960, 940, "player", RED]] },
  /* 44 */ { k: "option two yelling commands", f: (x, t, u, d) => vd(x, t, u, d, (x) => options(x, [1, 1, 1], [1, 1, 0], [1, ramp(u, 0.4, 1.0), 1])), p: [["LIKELY TO BACKFIRE", 960, 200, "backfire", RED], ["VERBAL CUES DON'T LAND", 960, 940, "verbal", RED]] },
  /* 45 */ { k: "option three is the", f: (x, t, u, d) => vd(x, t, u, d, (x) => options(x, [1, 1, 1], [1, 1, 2], [1, 1, ramp(u, 0.2, 0.8)])), p: [["3 IS THE RIGHT CALL", 960, 200, "right", GOLD]], s: [["chime", 0.4, -20]] },
  /* 46 */ { k: "move fragile objects out", f: (x, t, u, d) => living(x, t, u, d, { dog: null, extra: (x) => { rect(x, 300, FLOOR - 6, 1000, 12, "#b54a4a", 6); vase(x, lerp(820, 1640, ramp(u, 0.4, 1.6, E.inOut))); zoomDog(x, t, { cx: 760, rx: 360, ry: 30, s: 0.7 }); } }), p: [["MOVE FRAGILE THINGS", 700, 220, "fragile", GOLD], ["GOOD FOOTING: CARPET", 700, 330, "carpet", GOLD], ["LET IT BURN OUT", 700, 440, "burn", GOLD]] },
  /* 47 */ { k: "if you need to redirect", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 760, sit: 1, look: 0.4, ear: 0.8, eyes: "happy", tail: wag(t, 1.0), mouth: "pant" }, extra: (x) => { owner(x, { x: 1320, flip: true, pose: KNEEL }); treat(x, 1110, 690); } }), p: [["A CALM VOICE", 600, 220, "calm", GOLD], ["A FAMILIAR CUE", 600, 330, "familiar", GOLD], ["A TREAT HELD LOW AND STILL", 600, 440, "treat", GOLD], ["NOT A CHASE", 1400, 220, "chase", RED]] },
  /* 48 */ { k: "remember the science the", f: (x, t, u, d) => vd(x, t, u, d, (x) => volcano(x, t, 960, 640, 0.9, (u * 0.5) % 1)), p: [["A PRESSURE RELEASE", 960, 200, "pressure", GOLD]] },
  /* 49 */ { k: "and remember that one", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 300, RED, 0.25); qMark(x, 960, 620, 1, "#f6efe2"); }), p: [["THE ONE THING OWNERS GET WRONG", 960, 200, "wrong", RED], ["SHUTTING IT DOWN", 960, 900, "shut", RED]] },
  // 8 · THE TWIST
  /* 50 */ { k: "here's the part that flips", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 380, GOLD, 0.35); text(x, "THE FLIP", 960, 600, { size: 120, weight: 800, fill: "#f6efe2", align: "center" }); }), s: [["swell", 0.2, -18]] },
  /* 51 */ { k: "you've probably been thinking", f: (x, t, u, d) => vd(x, t, u, d, (x) => zoomDog(x, t, { cx: 960, y: 860, rx: 420, ry: 40 })), p: [["\"OUT OF CONTROL\"", 960, 200, "control", TEAL], ["\"A LITTLE WEIRD\"", 960, 310, "weird", TEAL]] },
  /* 52 */ { k: "but the body language", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 680, 320, GOLD, 0.3); dog(x, { x: 960, y: 860, s: 1.0, rim: WARM, eyes: "happy", mouth: "pant", tail: wag(t, 1), ear: 0.6 }); }), p: [["THE BODY LANGUAGE TELLS THE STORY", 960, 200, "body", GOLD]] },
  /* 53 */ { k: "cornell describes a typical", f: (x, t, u, d) => vd(x, t, u, d, (x) => dog(x, { x: 960, y: 860 - 30 * Math.abs(Math.sin(t * 6)), s: 1.0, rim: WARM, eyes: "happy", mouth: "pant", tail: wag(t, 1.6), head: 8 * Math.sin(t * 7), ear: 0.6, spin: 4 * Math.sin(t * 6) })), p: [["HAPPY: LOOSE, EVEN WIGGLY", 960, 200, "loose", GOLD], ["BOUNCING AROUND YOU", 960, 920, "bouncing", GOLD]] },
  /* 54 */ { k: "a frightened dog is", f: (x, t, u, d) => vd(x, t, u, d, (x) => dog(x, { x: 960, y: 860, s: 1.0, rim: WARM, eyes: "wide", tail: -70, ear: 0.0, head: -6 })), p: [["FRIGHTENED: MORE TENSE", 960, 200, "tense", TEAL], ["WIDE EYES", 960, 310, "wide", TEAL], ["TAIL TUCKED TO THE BELLY", 960, 920, "tucked", TEAL]] },
  /* 55 */ { k: "remember the question from", f: (x, t, u, d) => vd(x, t, u, d, (x) => qMark(x, 960, 620, 1, GOLD)), p: [["IS THIS NORMAL?", 960, 200, "normal", GOLD], ["ALMOST ALWAYS, YES", 960, 920, "almost", GOLD]] },
  /* 56 */ { k: "but a happy zoomie", f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 958, 260, 4, 680, rgba("#f6efe2", 0.3), 2); zoomDog(x, t, { cx: 480, y: 860, rx: 260, ry: 30, s: 0.6 }); zoomDog(x, t + 0.4, { cx: 1440, y: 860, rx: 260, ry: 30, s: 0.6, tail: -60, eyes: "wide", mouth: "closed" }); }), p: [["HAPPY", 480, 300, "happy", GOLD], ["STRESSED", 1440, 300, "stressed", TEAL], ["NEARLY IDENTICAL FROM ACROSS THE ROOM", 960, 940, "identical", GOLD]] },
  /* 57 */ { k: "so the zoomies aren't", f: (x, t, u, d) => vd(x, t, u, d, (x) => zoomDog(x, t, { cx: 960, y: 860, rx: 420, ry: 40 })), p: [["NOT ONE THING", 960, 200, "one", GOLD], ["WHAT JUST HAPPENED", 600, 920, "happened", TEAL], ["HOW THEY CARRY THEIR BODY", 1320, 920, "carries", TEAL]] },
  // 9 · CLOSE CALLBACK
  /* 58 */ { k: "so go back to that", f: (x, t, u, d) => keyDoor(x, t, u, d, { door: ramp(u, 0.4, 1.6), cam: { cx: 1100, cy: 600, s0: 1.2, s1: 1.25 } }), p: [["BACK TO TUESDAY EVENING", 700, 240, "tuesday", TEAL]] },
  /* 59 */ { k: "in the door keys in", f: (x, t, u, d) => keyDoor(x, t, u, d, { extra: (x) => zoomDog(x, t, { cx: 760, rx: 380, ry: 30, s: 0.75 }) }), p: [["THE ZOOMIES ERUPT", 640, 240, "erupt", GOLD], ["YOUR DOG ISN'T BROKEN", 640, 350, "broken", GOLD]] },
  /* 60 */ { k: "building pressure all day", f: (x, t, u, d) => vd(x, t, u, d, (x) => { volcano(x, t, 760, 640, ramp(u, 0.2, 2.0), ramp(u, wordTime(59, "tipped"), wordTime(59, "tipped") + 1.4)); owner(x, { x: 1500, y: 860, s: 0.8, flip: true }); }), p: [["PRESSURE BUILDING ALL DAY", 960, 200, "building", TEAL], ["YOU WERE THE TRIGGER", 960, 940, "trigger", GOLD]] },
  /* 61 */ { k: "those wild laps around", f: (x, t, u, d) => living(x, t, u, d, { dog: null, extra: (x) => { owner(x, { x: 1500, flip: true }); zoomDog(x, t, { cx: 860, rx: 460, ry: 40 }); } }), p: [["YOU COMING HOME MATTERED", 700, 220, "mattered", GOLD]] },
  /* 62 */ { k: "that's a lot of feeling", f: (x, t, u, d) => living(x, t, u, d, { dog: null, extra: (x) => { owner(x, { x: 1500, flip: true }); zoomDog(x, t, { cx: 860, rx: 460, ry: 40 }); heart(x, 1500, 300, 0.6 * ramp(u, 1.0, 1.4, E.out), "#e34a4a"); } }), p: [["A 30-SECOND SPRINT", 700, 220, "30", GOLD]] },
  /* 63 */ { k: "step aside let them", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 760, sit: 0, look: 0.2, eyes: "happy", mouth: "pant", tail: wag(t, 1.4), ear: 0.6, head: 6 * Math.sin(t * 7) }, extra: (x) => { owner(x, { x: lerp(1150, 1450, ramp(u, 0.1, 0.9, E.out)), flip: true }); vase(x, lerp(1640, 1780, ramp(u, wordTime(62, "vase"), wordTime(62, "vase") + 0.8, E.inOut))); } }), p: [["STEP ASIDE", 600, 220, "step", GOLD], ["CHECK: LOOSE AND HAPPY", 600, 330, "loose", GOLD], ["MOVE THE VASE FIRST", 600, 440, "vase", TEAL]] },
  // 10 · END CTA (the right third stays clear from the end-card line on)
  /* 64 */ { k: "that's what your dog was", f: (x, t, u, d) => vd(x, t, u, d, (x) => pair(x, t, { eyes: "happy" })), p: [["COMMENT A BEHAVIOR TO DECODE", 960, 200, "comments", GOLD]] },
  /* 65 */ { k: "and if you want another", f: (x, t, u, d) => safeStage(x, (x) => { rect(x, 0, FLOOR, 1240, 12, rgba("#f6efe2", 0.25), 6); zoomDog(x, t, { cx: 520, y: 900, rx: 280, ry: 30, s: 0.9 }); const k = ramp(u, 1.4, 1.8, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, "M 1180 650 L 1240 680 L 1180 710 Z", "#f6efe2"); }); }), p: [["LIKE", 900, 380, "another", TEAL], ["SUBSCRIBE", 900, 490, "like", RED], ["WATCH NEXT", 1000, 600, "here", GOLD]], s: [["signal", 1.6, -18]] },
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
