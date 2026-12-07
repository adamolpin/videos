// dog-love.js — Video 13, "Psychology of How Dogs Feel Your Love (7 Ways To Show It Daily)" (Stickman Explainer over the
// Sollo voiceover at 1.25x). 64 shots, each starting on its own words (k). One owner only ("you"), faceless; no couple
// framing. On-screen numbers only as spoken: 7 WAYS · FIVE SCENTS · TEN MINUTES. The gaze loop and the Emory scanner stay
// simple diagrams (no charts, no values). Calm door greeting. CTAs open/end; the end card points to V12 (sleep).
import { C, E, W, H, STAND, alpha, at, circle, ellipse, figure, finish, glow, layer, lerp, line, linGrad, path, ramp, rect, rgba, text, voidBg, walk, wob } from "../../stickman/kit.js";
import { GOLD, TEAL, RED, ICE, pill, bubble, flatMap, flat } from "../../stickman/broll.js";
import { dog, hallway, livingRoom, brainHead, scent, crossOut, heart, testRoom, bowl, clockFace, particles, OUTFIT, WARM, FLOOR } from "../dog-leave-house/dog.js";
import { WORDS } from "./words.js";

export const FPS = 24;
export const SECONDS = 307.9;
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

// ── the shots (k = the words the shot starts on) ──────────────────────────────────────────────────────────────────
const SH = [
  // COLD OPEN
  /* 1 */ { k: "", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 760, sit: 1, look: 0.5, ear: 0.7, tail: wag(t, 0.4) }, extra: (x) => { owner(x, { x: 1150, flip: true }); heart(x, 960, 380, 0.9 * ramp(u, 0.8, 1.2, E.out), "#e34a4a"); } }), p: [["YOUR LOVE", 960, 220, "love", GOLD]] },
  /* 2 */ { k: "not through the expensive food", f: (x, t, u, d) => vd(x, t, u, d, (x) => { bowl(x, 520, 640, 1); priceTag(x, 640, 520); dogBed(x, 960, 640, 0.9); leash(x, 1400, 520, 1.1); crossOut(x, 540, 600, 150, ramp(u, 0.7, 1.0)); crossOut(x, 960, 600, 180, ramp(u, 1.7, 2.0)); crossOut(x, 1410, 590, 150, ramp(u, 2.6, 2.9)); }), p: [["EXPENSIVE FOOD", 520, 300, "food", RED], ["A NEW BED", 960, 300, "bed", RED], ["THE LONG WALK", 1400, 300, "walk", RED]] },
  /* 3 */ { k: "the research points somewhere", f: (x, t, u, d) => vd(x, t, u, d, (x) => brainHead(x, 960, 560, 1.0, ramp(u, 0.2, 1.4) * 0.7)), p: [["MORE SPECIFIC", 960, 200, "specific", GOLD], ["SMALL DAILY MOMENTS", 960, 900, "small", TEAL]] },
  /* 4 */ { k: "and a few things you're probably", f: (x, t, u, d) => couchPet(x, t, u, d, { pet: true }), p: [["THINGS YOU ALREADY DO", 1400, 360, "already", GOLD], ["MORE POWERFUL THAN YOU'D GUESS", 1400, 480, "powerful", TEAL]] },
  /* 5 */ { k: "like and subscribe if", f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1.0, 1.06) } }, (x) => { voidBg(x, "#2f3c5e", 960, 600); dog(x, { x: 760, y: 960, s: 1.5, sit: 1, look: 1, ear: 1, eyes: "happy", tail: wag(t), rim: WARM }); }), p: [["LIKE", 1380, 360, "like", TEAL], ["SUBSCRIBE", 1380, 470, "subscribe", RED]], s: [["signal", 2.0, -18]] },
  /* 6 */ { k: "there are seven of them", f: (x, t, u, d) => vd(x, t, u, d, (x) => sevenHearts(x, u, 960, 560)), p: [["7 WAYS", 960, 260, "seven", GOLD], ["SPECIFIC ENOUGH TO CHANGE HOW YOU DO IT", 960, 860, "specific", TEAL]] },
  /* 7 */ { k: "let's start with the one", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 300, GOLD, 0.4); dog(x, { x: 900, y: 860, s: 1.0, sit: 1, look: 0.5, ear: 0.8, eyes: "happy", rim: WARM, tail: wag(t, 0.5) }); }), p: [["THE ONE THAT SURPRISED RESEARCHERS", 960, 200, "surprised", GOLD]] },
  // 1 · EYE CONTACT
  /* 8 */ { k: "when you look softly", f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 900, cy: 600, s0: 1.12 }, dog: { x: 640, sit: 1, look: 0.9, head: -14, ear: 0.7, eyes: "happy", tail: wag(t, 0.5) }, extra: (x) => { owner(x, { x: 1200, flip: true, pose: KNEEL }); dotLine(x, 760, 470, 1100, 400, u); } }), p: [["EYE CONTACT", 900, 230, "eyes", GOLD], ["THEY HOLD YOUR GAZE", 900, 330, "gaze", TEAL]] },
  /* 9 */ { k: "something measurable", f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 900, cy: 600, s0: 1.12 }, dog: { x: 640, sit: 1, look: 0.9, head: -14, ear: 0.7, eyes: "happy", tail: wag(t, 0.5) }, extra: (x) => { glow(x, 880, 560, 300, GOLD, 0.4 * ramp(u, 0.2, 1.0)); owner(x, { x: 1200, flip: true, pose: KNEEL }); dotLine(x, 760, 470, 1100, 400, u); } }), p: [["MEASURABLE, IN BOTH OF YOU", 900, 230, "measurable", GOLD]] },
  /* 10 */ { k: "in one study dogs that spent", f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 900, cy: 600, s0: 1.12 }, dog: { x: 640, sit: 1, look: 0.9, head: -14, ear: 0.7, eyes: "happy", tail: wag(t) }, extra: (x) => { owner(x, { x: 1200, flip: true, pose: KNEEL }); rising(x, u, 640, 520, ramp(u, 1.0, 1.6)); rising(x, u + 1.3, 1180, 420, ramp(u, 2.8, 3.4)); } }), p: [["OXYTOCIN", 1650, 560, "oxytocin", GOLD], ["A BONDING HORMONE", 1650, 670, "bonding", TEAL], ["AND THE OWNERS", 1650, 780, "owners", TEAL]] },
  /* 11 */ { k: "it's a loop", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 700, y: 860, s: 0.85, sit: 1, look: 0.7, eyes: "happy", rim: WARM, tail: wag(t) }); owner(x, { x: 1240, y: 860, s: 0.85, flip: true }); loopArrows(x, t, 980, 560, 380, 220, ramp(u, 0.1, 0.6)); }), p: [["A LOOP", 960, 200, "loop", GOLD], ["YOUR DOG LOOKS", 560, 320, "looks", TEAL], ["YOUR OXYTOCIN RISES", 1380, 320, "oxytocin", GOLD], ["YOU RESPOND", 1380, 940, "respond", TEAL], ["THEIRS RISES TOO", 560, 940, "theirs", GOLD]], s: [["swell", 0.2, -18]] },
  /* 12 */ { k: "wolves raised by humans", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 700, y: 860, s: 0.85, sit: 1, look: -0.2, rim: null, tail: 10, ...WOLF }); owner(x, { x: 1240, y: 860, s: 0.85, flip: true }); loopArrows(x, t, 980, 560, 380, 220, 1 - ramp(u, 0.6, 1.8), "#8a8f99"); }), p: [["WOLVES RAISED BY HUMANS", 960, 200, "wolves", TEAL], ["NOT THE SAME PATTERN", 960, 940, "pattern", RED]] },
  /* 13 */ { k: "that comparison is still debated", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 700, y: 860, s: 0.85, sit: 1, look: 0.7, eyes: "happy", rim: WARM, tail: wag(t) }); owner(x, { x: 1240, y: 860, s: 0.85, flip: true }); loopArrows(x, t, 980, 560, 380, 220, ramp(u, 1.2, 1.8)); }), p: [["WOLVES: STILL DEBATED", 960, 200, "debated", TEAL], ["THE DOG-OWNER LOOP IS REAL", 960, 940, "real", GOLD]] },
  /* 14 */ { k: "so the next time", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 1300, sit: 1, look: -0.5, ear: 0.7, eyes: "happy", flip: true, tail: wag(t, 0.5) }, extra: (x) => { owner(x, { x: 420, y: 850, s: 0.85, pose: SEAT }); dotLine(x, 520, 520, 1220, 600, u); } }), p: [["HOLD IT SOFTLY", 960, 220, "softly", GOLD], ["NOT A STARE", 960, 330, "stare", RED], ["A FEW SECONDS", 960, 440, "few", TEAL]] },
  /* 15 */ { k: "that's not a small thing", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 340, GOLD, 0.45); heart(x, 960, 560, 2.0 * ramp(u, 0.1, 0.5, E.out), "#e34a4a"); }), p: [["NOT A SMALL THING", 960, 220, "small", GOLD]] },
  // 2 · YOUR VOICE
  /* 16 */ { k: "the second way is your voice", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 760, sit: 1, look: 0.6, ear: 0.9, head: -8, eyes: "happy", tail: wag(t) }, extra: (x) => { owner(x, { x: 1150, flip: true }); toneBubble(x, 1180, 330, true, u, ramp(u, 0.6, 1.0)); } }), p: [["YOUR VOICE", 600, 220, "voice", GOLD]] },
  /* 17 */ { k: "you probably already use", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 760, sit: 1, look: 0.6, ear: 0.9, head: -8, eyes: "happy", tail: wag(t) }, extra: (x) => { owner(x, { x: 1150, flip: true }); toneBubble(x, 1180, 330, true, u, 1); } }), p: [["A WARMER, HIGHER TONE", 600, 220, "warmer", GOLD], ["IT DOES MATTER", 600, 330, "matter", TEAL]] },
  /* 18 */ { k: "but the words matter too", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 760, sit: 1, look: 0.6, ear: 0.9, head: -8, eyes: "happy", tail: wag(t) }, extra: (x) => { owner(x, { x: 1150, flip: true }); sayWord(x, 1180, 330, "GOOD BOY", ramp(u, 0.3, 0.6)); } }), p: [["THE WORDS MATTER TOO", 600, 220, "words", GOLD]] },
  /* 19 */ { k: "in a brain imaging study", f: (x, t, u, d) => vd(x, t, u, d, (x) => scanner(x, t, 960, 600, 1.1), "#1e2840"), p: [["A BRAIN-IMAGING STUDY", 960, 200, "brain", TEAL], ["PRAISE WORDS · NEUTRAL WORDS", 960, 920, "praise", GOLD]], s: [["screen-on", 0.4, -18]] },
  /* 20 */ { k: "each spoken in a praising", f: (x, t, u, d) => vd(x, t, u, d, (x) => { toneBubble(x, 560, 520, true, u, ramp(u, 0.2, 0.5)); toneBubble(x, 1360, 520, false, u, ramp(u, 1.4, 1.7)); }), p: [["PRAISING TONE", 560, 260, "praising", GOLD], ["FLAT TONE", 1360, 260, "flat", TEAL]] },
  /* 21 */ { k: "the reward areas responded", f: (x, t, u, d) => vd(x, t, u, d, (x) => { bubble(x, 560, 520, 300, 150, 1, () => text(x, "GOOD BOY", 0, 16, { size: 40, weight: 800, fill: "#2b2f3a", align: "center" })); text(x, "+", 860, 560, { size: 120, weight: 800, fill: "#f6efe2", align: "center" }); for (let i = 0; i < 3; i++) { x.save(); x.strokeStyle = GOLD; x.lineWidth = 9; x.beginPath(); for (let j = 0; j <= 30; j++) x.lineTo(960 + j * 8, 500 + i * 30 + Math.sin(j * 0.5 + u * 3) * 16); x.stroke(); x.restore(); } heart(x, 1500, 540, 1.2 * ramp(u, 1.6, 2.0, E.out), "#e34a4a"); }), p: [["REWARD AREAS", 960, 220, "reward", GOLD], ["WORD AND TONE BOTH PRAISING", 960, 880, "both", TEAL]] },
  /* 22 */ { k: "a warm good boy", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 760, sit: 1, look: 0.6, ear: 0.9, eyes: "happy", tail: wag(t) }, extra: (x) => { owner(x, { x: 1150, flip: true }); sayWord(x, 1180, 330, "GOOD BOY", 1); heart(x, 760, 420, 0.8 * ramp(u, 0.8, 1.2, E.out), "#e34a4a"); } }), p: [["A WARM \"GOOD BOY\"", 600, 220, "warm", GOLD]] },
  /* 23 */ { k: "keep the warm tone", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 760, sit: 1, look: 0.6, ear: 0.9, eyes: "happy", tail: wag(t) }, extra: (x) => { owner(x, { x: 1150, flip: true }); toneBubble(x, 1180, 330, true, u, 1); } }), p: [["KEEP THE WARM TONE", 600, 220, "warm", GOLD], ["USE WORDS LINKED TO GOOD THINGS", 600, 330, "associates", TEAL]] },
  // 3 · YOUR SCENT
  /* 24 */ { k: "third is your scent", f: (x, t, u, d) => living(x, t, u, d, { dog: null, extra: (x) => { dogBed(x, 760, 820, 1.1, true); scent(x, t, 760, 640, 360, 200, ramp(u, 0.3, 1.0), 3, "#9fb8e8"); dog(x, { x: 1050, y: FLOOR, s: 0.85, look: 0.2, head: 14, eyes: "closed", ear: 0.6, flip: true, rim: WARM, tail: wag(t, 0.4) }); } }), p: [["YOUR SCENT", 760, 220, "scent", GOLD], ["EVEN WHEN YOU'RE NOT IN THE ROOM", 760, 330, "room", TEAL]] },
  /* 25 */ { k: "researchers at emory university", f: (x, t, u, d) => mapPin(x, u, d, -84.4, 33.8, 18), p: [["EMORY UNIVERSITY", 960, 200, "emory", TEAL]], s: [["ping", 0.5, -16]] },
  /* 26 */ { k: "trained dogs to lie still", f: (x, t, u, d) => vd(x, t, u, d, (x) => scanner(x, t, 960, 600, 1.1), "#1e2840"), p: [["LYING STILL IN A SCANNER", 960, 200, "still", TEAL], ["AWAKE AND UNRESTRAINED", 960, 920, "awake", GOLD]], s: [["screen-on", 0.4, -18]] },
  /* 27 */ { k: "and presented five scents", f: (x, t, u, d) => vd(x, t, u, d, (x) => { [iPerson("#8b9096"), iPerson("#2f6fe0"), iDog("#a9adb5"), iDog("#d9c39a"), iDog("#c8843c")].forEach((ic, i) => { const k = ramp(u, 0.3 + i * 0.15, 0.5 + i * 0.15, E.out); if (k > 0) at(x, 400 + i * 280, 640, 0, k, k, () => jar(x, 0, 0, (x) => ic(x, 0, 0))); }); }), p: [["FIVE SCENTS", 960, 220, "five", GOLD], ["INCLUDING THEIR OWN", 960, 880, "including", TEAL]] },
  /* 28 */ { k: "the scent of a familiar person", f: (x, t, u, d) => vd(x, t, u, d, (x) => { [iPerson("#8b9096"), iPerson("#2f6fe0"), iDog("#a9adb5"), iDog("#d9c39a"), iDog("#c8843c")].forEach((ic, i) => alpha(x, i === 1 ? 1 : 0.45, () => jar(x, 400 + i * 280, 640, (x, cx, cy) => ic(x, cx, cy), i === 1 ? ramp(u, 0.4, 1.2) : 0))); brainHead(x, 1500, 330, 0.45, ramp(u, 1.8, 2.6) * 0.8); }), p: [["A FAMILIAR PERSON", 960, 200, "familiar", GOLD], ["THE STRONGEST REWARD RESPONSE", 960, 880, "strongest", GOLD]] },
  /* 29 */ { k: "stronger than a stranger", f: (x, t, u, d) => vd(x, t, u, d, (x) => { [iPerson("#8b9096"), iPerson("#2f6fe0"), iDog("#a9adb5"), iDog("#d9c39a"), iDog("#c8843c")].forEach((ic, i) => alpha(x, i === 1 ? 1 : 0.35, () => jar(x, 400 + i * 280, 640, (x, cx, cy) => ic(x, cx, cy), i === 1 ? 1 : 0))); }), p: [["STRONGER THAN A STRANGER", 960, 200, "stranger", TEAL], ["A FAMILIAR DOG", 960, 860, "familiar", TEAL], ["OR THEIR OWN SCENT", 960, 960, "own", TEAL]] },
  /* 30 */ { k: "the person wasn't even", f: (x, t, u, d) => living(x, t, u, d, { dog: null, extra: (x) => { dogBed(x, 900, 820, 1.1, true); scent(x, t, 900, 650, 380, 200, 0.8, 3, "#9fb8e8"); dog(x, { x: 1180, y: FLOOR, s: 0.85, sit: 1, look: -0.3, ear: 0.7, eyes: "happy", flip: true, rim: WARM, tail: wag(t, 0.4) }); } }), p: [["NOT EVEN IN THE ROOM", 900, 220, "wasn't", GOLD]] },
  /* 31 */ { k: "a worn t", f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 860, cy: 700, s0: 1.5 }, dog: null, extra: (x) => { dogBed(x, 860, 820, 1.1, true); dog(x, { x: 900, y: 812, s: 0.55, lie: 1, chin: 1, eyes: "closed", ear: 0.2, tail: 10, rim: WARM }); glow(x, 860, 760, 260, GOLD, 0.3 * ramp(u, 1.2, 2.0)); } }), p: [["A WORN T-SHIRT", 960, 220, "worn", GOLD], ["REWARDING, NOT JUST FAMILIAR", 960, 330, "rewarding", TEAL]] },
  /* 32 */ { k: "your scent is one of", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 600, 360, GOLD, 0.4); dogBed(x, 960, 760, 1.2, true); scent(x, t, 960, 560, 420, 220, 0.9, 5, "#ffd9a6"); }), p: [["ONE OF THE MOST MEANINGFUL SMELLS", 960, 220, "meaningful", GOLD]] },
  // 4 · TOUCH
  /* 33 */ { k: "fourth is physical contact", f: (x, t, u, d) => couchPet(x, t, u, d, { pet: true }), p: [["PHYSICAL CONTACT", 1400, 360, "physical", GOLD]] },
  /* 34 */ { k: "talking stroking", f: (x, t, u, d) => couchPet(x, t, u, d, { pet: true, extra: (x) => { rising(x, u, 600, 600, ramp(u, 0.6, 1.2)); rising(x, u + 1.3, 380, 520, ramp(u, 1.4, 2.0)); } }), p: [["TALKING · STROKING · PETTING", 1400, 360, "talking", TEAL], ["OXYTOCIN IN BOTH OF YOU", 1400, 480, "oxytocin", GOLD]] },
  /* 35 */ { k: "in one study that rise", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 560, 640, 300, GOLD, 0.5); owner(x, { x: 440, y: 880, s: 0.75, pose: pose({ armR: [70, 30] }) }); dog(x, { x: 640, y: 880, s: 0.55, sit: 1, eyes: "happy", rim: WARM, tail: wag(t) }); line(x, 960, 420, 960, 900, 6, rgba("#f6efe2", 0.25)); owner(x, { x: 1240, y: 880, s: 0.75, pose: pose({ armR: [70, 30] }) }); dog(x, { x: 1440, y: 880, s: 0.55, sit: 1, eyes: "dot", rim: null, tail: 20, color: "#a9adb5", dark: "#6e737b", light: "#d4d8de" }); }), p: [["OWN DOG: STRONGER", 560, 220, "own", GOLD], ["UNFAMILIAR DOG", 1360, 220, "unfamiliar", TEAL]] },
  /* 36 */ { k: "slow steady contact", f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 900, cy: 620, s0: 1.12 }, dog: { x: 640, sit: 1, look: 0.3, ear: 0.4, eyes: "happy", tail: wag(t, 0.4) }, extra: (x) => { owner(x, { x: 1200, flip: true, pose: KNEEL }); } }), p: [["SLOW, STEADY CONTACT", 900, 230, "slow", GOLD], ["CHEST · SHOULDER", 900, 330, "chest", TEAL], ["NOT A QUICK PAT ON THE HEAD", 900, 430, "pat", RED]] },
  /* 37 */ { k: "a few minutes of unhurried", f: (x, t, u, d) => couchPet(x, t, u, d, { pet: true, extra: (x) => clockFace(x, 1000, 380, 80, null, null) }), p: [["A FEW UNHURRIED MINUTES", 1400, 360, "unhurried", GOLD], ["A MEASURABLE SHIFT", 1400, 480, "measurable", TEAL]] },
  // 5 · THE GREETING
  /* 38 */ { k: "fifth is how you greet", f: (x, t, u, d) => hall(x, t, u, d, { set: { door: ramp(u, 0.6, 1.6) }, dog: { x: 860, sit: 1, look: 0.4, ear: 0.9, eyes: "happy", tail: wag(t, 0.8) }, extra: (x) => alpha(x, ramp(u, 1.2, 1.8), () => owner(x, { x: 1400, flip: true })) }), p: [["THE GREETING", 700, 220, "greet", GOLD]] },
  /* 39 */ { k: "a long running piece", f: (x, t, u, d) => greet(x, t, u, d, { ignore: true, eyes: "dot" }), p: [["\"STAY NEUTRAL\"", 600, 220, "neutral", TEAL]] },
  /* 40 */ { k: "the research doesn't really", f: (x, t, u, d) => greet(x, t, u, d, { ignore: true, eyes: "dot", extra: (x) => crossOut(x, 1100, 560, 200, ramp(u, 0.6, 1.0)) }), p: [["IGNORING THEM? NOT SUPPORTED", 700, 220, "ignoring", RED]] },
  /* 41 */ { k: "in one study a familiar", f: (x, t, u, d) => greet(x, t, u, d, { extra: (x) => rising(x, u, 860, 640, ramp(u, 3.0, 3.6)) }), p: [["CALM CONTACT + A FRIENDLY HELLO", 700, 220, "calm", GOLD], ["A LONGER-LASTING OXYTOCIN RISE", 700, 330, "longer", GOLD]] },
  /* 42 */ { k: "that isn't a study", f: (x, t, u, d) => greet(x, t, u, d, {}), p: [["NOT A STUDY OF LONG-TERM BONDING", 700, 220, "long", TEAL], ["CALM, NOT CHAOTIC", 700, 330, "calm", GOLD]] },
  /* 43 */ { k: "but the greeting is a reunion", f: (x, t, u, d) => greet(x, t, u, d, { extra: (x) => glow(x, 960, 640, 360, GOLD, 0.35 * ramp(u, 0.3, 1.0)) }), p: [["A REUNION", 700, 220, "reunion", GOLD]] },
  /* 44 */ { k: "you don't need to match", f: (x, t, u, d) => greet(x, t, u, d, { cam: { cx: 960, cy: 640, s0: 1.2 } }), p: [["NO NEED TO MATCH THEIR ENERGY", 700, 220, "match", TEAL], ["ACKNOWLEDGE THEM", 700, 320, "acknowledge", GOLD], ["GET DOWN TO THEIR LEVEL", 700, 420, "level", GOLD], ["THE WAIT IS OVER", 700, 520, "wait", GOLD]] },
  // 6 · PLAY
  /* 45 */ { k: "sixth is play", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 800, look: 0.2, ear: 0.9, eyes: "happy", tail: wag(t), head: 6 * Math.sin(u * 6) }, extra: (x) => { owner(x, { x: 1180, flip: true, pose: pose({ lean: -8, armR: [70, 20] }) }); tug(x, 1050, 560, 930, 640, u); } }), p: [["PLAY", 960, 220, "play", GOLD]] },
  /* 46 */ { k: "the idea that dogs understand", f: (x, t, u, d) => vd(x, t, u, d, (x) => { leash(x, 560, 520, 1.2); toyBall(x, 1360, 560, 1.6); text(x, "≠", 960, 600, { size: 140, weight: 800, fill: "#f6efe2", align: "center" }); }), p: [["A WALK AS EXERCISE", 560, 240, "walk", TEAL], ["PLAY AS A LOVE SIGNAL", 1360, 240, "love", TEAL], ["A READING, NOT A FINDING", 960, 880, "reading", RED]] },
  /* 47 */ { k: "but play is part", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 800, look: 0.2, ear: 0.9, eyes: "happy", tail: wag(t), head: 6 * Math.sin(u * 6) }, extra: (x) => { owner(x, { x: 1180, flip: true, pose: pose({ lean: -8, armR: [70, 20] }) }); tug(x, 1050, 560, 930, 640, u); } }), p: [["PART OF THE RELATIONSHIP", 960, 220, "relationship", GOLD]] },
  /* 48 */ { k: "the way people and dogs play", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 700, ear: 0.9, eyes: "happy", tail: wag(t), jump: 0.3 * Math.max(0, Math.sin(u * 4)) }, extra: (x) => { owner(x, { x: 1260, flip: true, pose: KNEEL }); toyBall(x, 980, 820, 0.8); } }), p: [["WHO STARTS IT", 960, 220, "starts", TEAL], ["CLEAR PLAY SIGNALS", 960, 330, "signals", GOLD]] },
  /* 49 */ { k: "active play you start", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 800, look: 0.2, ear: 0.9, eyes: "happy", tail: wag(t), head: 6 * Math.sin(u * 6) }, extra: (x) => { glow(x, 1000, 600, 360, GOLD, 0.3); owner(x, { x: 1180, flip: true, pose: pose({ lean: -8, armR: [70, 20] }) }); tug(x, 1050, 560, 930, 640, u); } }), p: [["PLAY YOU START AND STAY IN", 960, 220, "active", GOLD], ["UNDIVIDED TIME", 960, 330, "undivided", GOLD]] },
  /* 50 */ { k: "even ten minutes", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: lerp(700, 1300, (Math.sin(u * 1.6) + 1) / 2), walk: t * 9, flip: Math.cos(u * 1.6) < 0, ear: 0.9, eyes: "happy", tail: wag(t) }, extra: (x) => { owner(x, { x: 420, y: 850, s: 0.85, pose: KNEEL }); clockFace(x, 1500, 330, 80, null, null); } }), p: [["TEN MINUTES", 960, 220, "ten", GOLD], ["FULL ATTENTION", 960, 330, "attention", TEAL]] },
  // 7 · BEING PRESENT
  /* 51 */ { k: "seventh is simply being present", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 1000, flip: true, lie: 1, chin: 1, eyes: "happy", ear: 0.3, tail: wag(t, 0.3) }, extra: (x) => owner(x, { x: 560, y: FLOOR + 10, s: 0.85, pose: KNEEL }) }), p: [["BEING PRESENT", 960, 220, "present", GOLD]] },
  /* 52 */ { k: "not just in the same room", f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 700, cy: 640, s0: 1.3 }, dog: { x: 1000, flip: true, lie: 1, chin: 1, eyes: "happy", ear: 0.3, tail: wag(t, 0.3) }, extra: (x) => { owner(x, { x: 560, y: FLOOR + 10, s: 0.85, pose: KNEEL }); toneBubble(x, 560, 400, true, u, ramp(u, 2.6, 3.0)); } }), p: [["ACTUALLY THERE", 1300, 260, "actually", GOLD], ["ON THE FLOOR", 1300, 370, "floor", TEAL], ["A RELAXED VOICE", 1300, 480, "relaxed", TEAL]] },
  /* 53 */ { k: "dogs are sensitive", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 700, y: 880, s: 0.85 }); dog(x, { x: 1200, y: 880, s: 0.8, sit: 1, look: -0.4, ear: 0.8, flip: true, rim: WARM, tail: wag(t, 0.4) }); dotLine(x, 760, 520, 1150, 600, u, "#9fb8e8"); }), p: [["SENSITIVE TO YOUR EMOTIONAL TONE", 960, 200, "sensitive", GOLD]] },
  /* 54 */ { k: "in one study long", f: (x, t, u, d) => vd(x, t, u, d, (x) => { syncPulse(x, u, 700, 600, 1200, 680); owner(x, { x: 700, y: 880, s: 0.85 }); dog(x, { x: 1200, y: 880, s: 0.8, sit: 1, look: -0.4, ear: 0.6, flip: true, rim: WARM, tail: 20 }); }), p: [["LONG-TERM STRESS HORMONES", 960, 200, "stress", TEAL], ["ROSE AND FELL TOGETHER", 960, 940, "rise", TEAL]] },
  /* 55 */ { k: "that doesn't prove your mood", f: (x, t, u, d) => vd(x, t, u, d, (x) => { syncPulse(x, u, 700, 600, 1200, 680); owner(x, { x: 700, y: 880, s: 0.85 }); dog(x, { x: 1200, y: 880, s: 0.8, sit: 1, look: -0.4, ear: 0.6, flip: true, rim: WARM, tail: 20 }); }), p: [["DOESN'T PROVE YOUR MOOD TRANSFERS", 960, 200, "transfers", RED], ["YOUR STATE CAN SHOW UP IN YOUR DOG", 960, 940, "state", GOLD]] },
  /* 56 */ { k: "a calm owner", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 1000, flip: true, lie: 1, chin: 1, eyes: "closed", ear: 0.2, tail: 10 }, extra: (x) => { glow(x, 700, 700, 320, GOLD, 0.3); owner(x, { x: 560, y: FLOOR + 10, s: 0.85, pose: KNEEL }); } }), p: [["A CALM OWNER", 960, 220, "calm", GOLD], ["ONE OF THE MOST REGULATING THINGS", 960, 330, "regulating", TEAL]] },
  // RECAP
  /* 57 */ { k: "so here's what the research", f: (x, t, u, d) => vd(x, t, u, d, (x) => sevenHearts(x, 3, 960, 560)), p: [["WHAT THE RESEARCH SHOWS", 960, 260, "research", GOLD]] },
  /* 58 */ { k: "your dog doesn't primarily", f: (x, t, u, d) => vd(x, t, u, d, (x) => { bowl(x, 700, 640, 1); priceTag(x, 820, 520); dogBed(x, 1250, 640, 0.9); crossOut(x, 720, 600, 150, ramp(u, 1.6, 2.0)); crossOut(x, 1250, 600, 180, ramp(u, 3.2, 3.6)); }), p: [["NOT THE PRICE OF THEIR FOOD", 960, 240, "price", RED], ["NOT THE SIZE OF THEIR BED", 960, 880, "size", RED]] },
  /* 59 */ { k: "they experience it through", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 400, GOLD, 0.25); }), p: [["EYE CONTACT", 560, 300, "eye", GOLD], ["TONE + WORDS", 960, 300, "tone", GOLD], ["SCENT", 1360, 300, "scent", GOLD], ["TOUCH", 560, 560, "touch", GOLD], ["THE GREETING", 960, 560, "greet", GOLD], ["PLAY", 1360, 560, "play", GOLD], ["CALM PRESENCE", 960, 820, "calm", GOLD]] },
  /* 60 */ { k: "these aren't empty gestures", f: (x, t, u, d) => vd(x, t, u, d, (x) => brainHead(x, 960, 560, 1.0, 0.3 + 0.5 * ramp(u, 1.2, 2.4))), p: [["NOT EMPTY GESTURES", 960, 200, "empty", RED], ["SIGNALS THEIR BRAIN IS BUILT TO RECEIVE", 960, 900, "signals", GOLD]] },
  /* 61 */ { k: "this video is educational", f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["EDUCATIONAL", 960, 440, "educational", TEAL], ["NOT VETERINARY ADVICE", 960, 580, "veterinary", GOLD]] },
  // ── from here the right third (x > 1280) stays empty: YouTube end-screen area ──
  /* 62 */ { k: "you've probably been doing", f: (x, t, u, d) => safeStage(x, (x) => { rect(x, 0, FLOOR, 1240, 12, rgba("#f6efe2", 0.2), 6); glow(x, 620, 640, 380, "#ffd9a6", 0.35); owner(x, { x: 920, y: FLOOR, s: 0.9, flip: true, pose: KNEEL }); dog(x, { x: 420, y: FLOOR, s: 0.9, sit: 1, look: 0.8, head: -10, ear: 0.6, eyes: "happy", rim: WARM, tail: wag(t, 0.6) }); }), p: [["NOW YOU KNOW WHY", 620, 200, "now", GOLD], ["MORE INTENTIONAL", 620, 310, "intentional", TEAL]], s: [["chime", 3.4, -20]] },
  /* 63 */ { k: "like and subscribe so", f: (x, t, u, d) => safeStage(x, (x) => { rect(x, 0, FLOOR, 1240, 12, rgba("#f6efe2", 0.25), 6); dog(x, { x: 470, y: 960, s: 1.3, sit: 1, look: 1, ear: 1, eyes: "happy", mouth: "smile", tail: wag(t), rim: WARM }); const k = ramp(u, 2.9, 3.3, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, "M 1180 650 L 1240 680 L 1180 710 Z", "#f6efe2"); }); }), p: [["LIKE", 900, 380, "like", TEAL], ["SUBSCRIBE", 900, 490, "subscribe", RED], ["WATCH NEXT", 1000, 600, "tap", GOLD]], s: [["signal", 3.1, -18]] },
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
