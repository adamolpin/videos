// dog-trust.js — Video 25, "7 Habits That Break Your Dog's Trust (Never Do #1)" — countdown format, the V25 template:
// a fast hook (2–3 s shots for the first 30 s), a second beat in any shot over 5 s, kinetic words and study tags,
// and tools/precheck.mjs before every render. Cold open: the hug at the door; #7 teasing (2015 Animal Cognition);
// #6 the food bowl; #5 strangers (2013 PLOS ONE); subscribe; #4 forcing (AVSAB, 2025 Texas Tech); #3 scolding late
// (2009 Barnard); #2 the hug (Coren); #1 yelling (2020 PLOS ONE, Porto); back to the door; the CTA.
// One owner only ("you", blue, with his face: white eyes + smile); others grey. On-screen numbers only as spoken.
import { C, E, W, H, STAND, alpha, at, clamp, circle, ellipse, figure, finish, glow, layer, lerp, line, linGrad, path, ramp, rect, rgba, text, voidBg, walk, wob } from "../../stickman/kit.js";
import { GOLD, TEAL, RED, ICE, pill, bubble, flatMap, flat } from "../../stickman/broll.js";
import { dog, hallway, livingRoom, brainHead, scent, crossOut, heart, testRoom, bowl, clockFace, particles, OUTFIT, WARM, FLOOR, DOG, dogHead } from "../dog-leave-house/dog.js";
import { WORDS } from "./words.js";

export const FPS = 24;
export const SECONDS = 448.9;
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

// ── V23 helpers ───────────────────────────────────────────────────────────────────────────────────────────────────
let IN_SHORT = false; // set by draw(): the Shorts engine draws with noPills
/** the countdown card: a big number in a gold ring and the habit's name under it */
const numCard = (x, t, u, d, n, title, o = {}) =>
  vd(x, t, u, d, (x) => {
    const k = ramp(u, 0.05, 0.45, E.out);
    glow(x, 960, 450, 330, GOLD, 0.32 * k);
    at(x, 960, 450, 0, 0.7 + 0.3 * k, 0.7 + 0.3 * k, () => {
      x.save(); x.globalAlpha = k; x.strokeStyle = GOLD; x.lineWidth = 16; x.beginPath(); x.arc(0, 0, 175, 0, Math.PI * 2); x.stroke(); x.restore();
      alpha(x, k, () => text(x, `#${n}`, 0, 62, { size: 180, weight: 800, fill: "#f6efe2", align: "center" }));
    });
    alpha(x, ramp(u, 0.4, 0.75), () => {
      if (!IN_SHORT || title.length <= 20) return text(x, title, 960, 790, { size: 64, weight: 800, fill: GOLD, align: "center" });
      // in a vertical Short the crop is narrow: wrap the title onto two lines
      const ws = title.split(" "); let best = 1, bd = 1e9;
      for (let k = 1; k < ws.length; k++) { const dd = Math.abs(ws.slice(0, k).join(" ").length - ws.slice(k).join(" ").length); if (dd < bd) { bd = dd; best = k; } }
      text(x, ws.slice(0, best).join(" "), 960, 770, { size: 62, weight: 800, fill: GOLD, align: "center" });
      text(x, ws.slice(best).join(" "), 960, 845, { size: 62, weight: 800, fill: GOLD, align: "center" });
    });
    if (o.extra) o.extra(x);
  });
/** the six countdown cards in a row; hi = the highlighted number (6..1), ks pops them in */
const countRow = (x, u, hi = 0, pick = 0, cy = 560) => {
  for (let i = 0; i < 6; i++) {
    const n = 6 - i, cx = 960 + (i - 2.5) * 250, k = ramp(u, 0.1 + i * 0.12, 0.4 + i * 0.12, E.out);
    const on = hi === n, dim = (hi && !on) || (pick && n !== pick);
    alpha(x, k * (dim ? 0.4 : 1), () => {
      if (on || n === pick) glow(x, cx, cy, 190, GOLD, 0.5);
      rect(x, cx - 95, cy - 120, 190, 240, on || n === pick ? GOLD : "#f6efe2", 22);
      text(x, `#${n}`, cx, cy + 34, { size: 96, weight: 800, fill: "#2b2f3a", align: "center" });
    });
  }
};
/** a soft breath puff drifting from (cx, cy) (k 0..1) */
const breath = (x, cx, cy, k) => {
  if (k <= 0 || k >= 1) return;
  x.save(); x.strokeStyle = rgba("#f6efe2", 0.7 * Math.sin(Math.PI * k)); x.lineWidth = 6; x.lineCap = "round";
  for (let j = 0; j < 3; j++) { x.beginPath(); x.arc(cx - 30 * k - j * 26, cy - 20 * k + j * 8, 18 + j * 8, 2.2, 4.2); x.stroke(); }
  x.restore();
};
/** small floating z's over a sleeping dog */
const zzz = (x, t, cx, cy, k = 1) => alpha(x, k, () => { for (let j = 0; j < 3; j++) { const p = (t * 0.5 + j / 3) % 1; alpha(x, Math.sin(Math.PI * p), () => text(x, "z", cx + 30 * p + j * 10, cy - 90 * p, { size: 36 + j * 10, weight: 800, fill: "#f6efe2", align: "center" })); } });
/** the evening couch: the owner seated (x 380); the dog on the rug by the feet (dx), facing them */
const eveCouch = (x, t, u, d, o = {}) =>
  living(x, t, u, d, {
    set: { eve: o.eve ?? 0.7 },
    cam: o.cam || { cx: 700, cy: 600, s0: 1.15 },
    dog: null,
    extra: (x) => {
      if (o.owner !== false) owner(x, { x: 380, y: 850, s: 0.85, pose: o.opose || SEAT });
      if (o.phone) phone(x, 470, 600, o.phone);
      if (o.dog !== null) dog(x, { x: o.dx ?? 700, y: FLOOR, s: 0.72, lie: 1, chin: 1, flip: true, eyes: "closed", ear: 0.35, tail: 8, rim: WARM, ...(o.dog || {}) });
      if (o.extra) o.extra(x);
    },
  });
/** the street: a pale sky, a row of houses, a verge and the pavement; a lamppost at lx */
const lamppost = (x, lx) => { rect(x, lx - 14, 300, 28, FLOOR - 300, "#4a5160", 6); rect(x, lx - 40, FLOOR - 30, 80, 30, "#3c424e", 6); rect(x, lx - 55, 270, 110, 40, "#4a5160", 10); ellipse(x, lx, 318, 36, 14, "#ffe9b0"); };
const street = (x, t, u, d, o = {}) => {
  const c = o.cam || {};
  layer(x, { cam: { cx: c.cx ?? 960, cy: c.cy ?? 540, s: push(u, d, c.s0 ?? 1, c.s1) } }, (x) => {
    x.fillStyle = linGrad(x, 0, -200, 0, FLOOR, [[0, "#cfe3f0"], [1, "#eef3ea"]]);
    x.fillRect(-400, -200, 2720, FLOOR + 200);
    for (let i = 0; i < 7; i++) {
      const hx = -300 + i * 440;
      rect(x, hx, 500, 300, 290, i % 2 ? "#d9cbb5" : "#cbbba3", 8);
      path(x, `M ${hx - 20} 500 L ${hx + 150} 390 L ${hx + 320} 500 Z`, i % 2 ? "#a5776b" : "#8f6a5e");
      rect(x, hx + 120, 650, 70, 140, "#7d5d43", 6);
      rect(x, hx + 30, 560, 60, 60, "#eaf2f3", 6);
      rect(x, hx + 210, 560, 60, 60, "#eaf2f3", 6);
    }
    rect(x, -400, 790, 2720, 80, "#b7c9a0");
    x.fillStyle = linGrad(x, 0, FLOOR, 0, 1200, [[0, "#c9c3b8"], [1, "#a9a398"]]);
    x.fillRect(-400, FLOOR, 2720, 500);
    for (let j = 0; j < 13; j++) line(x, -400 + j * 240, FLOOR, -400 + j * 240, 1200, 3, rgba("#8f897e", 0.6), "butt");
    if (o.lamp !== false) lamppost(x, o.lx ?? 520);
    if (o.under) o.under(x);
    if (o.extra) o.extra(x);
  });
};
/** a leash from the owner's hand to the dog's collar; sag 0 = taut */
const leashLine = (x, x1, y1, x2, y2, sag = 60) => { x.save(); x.strokeStyle = "#c0392b"; x.lineWidth = 6; x.lineCap = "round"; x.beginPath(); x.moveTo(x1, y1); x.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2); x.stroke(); x.restore(); };
const LEASH_ARM = [35, 30];
/** the walk: the owner at ox (walking right when walking), the dog at dx; sniff: the dog's nose down at the post */
const walkScene = (x, t, u, d, o = {}) =>
  street(x, t, u, d, {
    cam: o.cam, lx: o.lx,
    extra: (x) => {
      const ox = o.ox ?? 1100, dx = o.dx ?? 700, ds = o.ds ?? 0.8, of = o.oflip ?? false, df = o.dflip ?? false;
      const sn = o.sniff ?? 0;
      if (o.scent) scent(x, t, (o.lx ?? 520) + 10, FLOOR - 60, 120, 120, o.scent);
      const P = o.owalk ? pose({ ...walk(t * 7.5), armR: LEASH_ARM }) : pose({ armR: LEASH_ARM, lean: o.olean ?? 0 });
      owner(x, { x: ox, y: FLOOR, flip: of, pose: P });
      dog(x, { x: dx, y: FLOOR, s: ds, flip: df, walk: o.dwalk ? t * 26 : undefined, look: sn ? -0.9 * sn : 0.1, head: 18 * sn, ear: 0.5, tail: wag(t, o.happy ? 1 : 0.4), eyes: o.deyes ?? "dot", rim: WARM, ...(o.dog || {}) });
      const hx = ox + (of ? -1 : 1) * 103, hy = FLOOR - 252;
      const cx2 = dx + (df ? -1 : 1) * 96 * ds, cy2 = FLOOR - 205 * ds + 40 * sn * ds;
      leashLine(x, hx, hy, cx2, cy2, o.taut ? 4 : 70);
      if (o.extra) o.extra(x);
    },
  });
/** a closed book (an open book's pages fanned when open) */
const book = (x, cx, cy, s = 1) => at(x, cx, cy, 0, s, s, () => { rect(x, -130, -90, 260, 180, "#7a4b2f", 10); rect(x, -120, -82, 120, 164, "#f6efe2", 6); rect(x, 0, -82, 120, 164, "#efe6d3", 6); for (let j = 0; j < 5; j++) { line(x, -104, -50 + j * 26, -16, -50 + j * 26, 4, "#b9ae98"); line(x, 16, -50 + j * 26, 104, -50 + j * 26, 4, "#b9ae98"); } });
/** three scent boxes on the floor; the middle one hides the scent */
const scentBoxes = (x, t, cy, k) => { for (let j = 0; j < 3; j++) { const cx = 760 + j * 260; rect(x, cx - 70, cy - 100, 140, 100, "#b98a55", 10); rect(x, cx - 70, cy - 100, 140, 18, "#a0754a", 8); } scent(x, t, 1020, cy - 140, 110, 110, k); };
/** a fourteen-day grid filling in */
const daysGrid = (x, cx, cy, n) => { for (let i = 0; i < 14; i++) { const c = i % 7, r = Math.floor(i / 7); rect(x, cx - 330 + c * 96, cy - 90 + r * 96, 80, 80, i < n ? GOLD : rgba("#f6efe2", 0.25), 12); } };
/** the sleep stages: a slow wave between "lighter" and "deeper" (no axes, no numbers) */
const sleepWave = (x, u, cx, cy, w, k) => {
  x.save(); x.strokeStyle = ICE; x.lineWidth = 10; x.lineCap = "round"; x.lineJoin = "round"; x.shadowColor = ICE; x.shadowBlur = 16;
  x.beginPath();
  const n = Math.floor(120 * k);
  for (let i = 0; i <= n; i++) { const p = i / 120, px = cx - w / 2 + p * w, py = cy + 120 * Math.sin(p * Math.PI * 4 - 1.2); i ? x.lineTo(px, py) : x.moveTo(px, py); }
  x.stroke(); x.restore();
};
/** the hallway: the dog asleep across the floor at dx; the owner (optional) at ox */
const sleepHall = (x, t, u, d, o = {}) =>
  hall(x, t, u, d, {
    cam: o.cam || { cx: 900, cy: 600, s0: 1.1 },
    dog: null,
    extra: (x) => {
      const dd = { x: o.dx ?? 900, y: FLOOR, s: 0.8, lie: 1, chin: 1, eyes: "closed", ear: 0.3, tail: 6, rim: WARM, flip: true, ...(o.dog || {}) };
      dog(x, dd);
      if (o.z) zzz(x, t, (o.dx ?? 900) - 190, FLOOR - 220, o.z);
      if (o.owner) owner(x, { x: o.ox ?? 560, y: FLOOR, ...o.owner });
      if (o.extra) o.extra(x);
    },
  });
/** the front door: the owner just in (bag, phone), the dog meeting them */
const homeDoor = (x, t, u, d, o = {}) =>
  hall(x, t, u, d, {
    set: { door: o.door ?? 1 },
    cam: o.cam || { cx: 1060, cy: 580, s0: 1.08 },
    dog: null,
    extra: (x) => {
      if (o.owner !== false) owner(x, { x: o.ox ?? 1330, y: FLOOR, flip: true, pose: o.opose || pose({ armR: [20, 10], armL: [70, 80] }) });
      if (o.bag) bag(x, (o.ox ?? 1330) - 40, FLOOR - 330);
      if (o.ph) phone(x, (o.ox ?? 1330) - 150, FLOOR - 400, o.ph);
      if (o.floorBag) rect(x, (o.ox ?? 1330) + 40, FLOOR - 90, 110, 90, "#6b4b2f", 14);
      if (o.dog !== null) dog(x, { x: o.dx ?? 960, y: FLOOR, s: 0.78, rim: WARM, ear: 0.8, eyes: "happy", mouth: "pant", tail: wag(t, 1.4), ...(o.dog || {}) });
      if (o.extra) o.extra(x);
    },
  });
const HUG = pose({ bob: 140, lean: 22, legL: [85, -90], legR: [5, -85], armR: [80, 40], armL: [70, 50] });
const LEANIN = pose({ lean: 26, armR: [40, 20], armL: [30, 20] });
const REACH = pose({ lean: 28, armR: [30, -20], armL: [10, 10] });
const POINT = pose({ armR: [105, 0], armL: [10, 10] });
const LAUGH = pose({ lean: -8, armR: [30, 40], armL: [-30, 40] });
const PUSH = pose({ lean: 14, armR: [62, 4], armL: [52, 10] });
const FLOORLEGS = pose({ bob: 255, lean: -6, legL: [88, 0], legR: [94, 4], armL: [30, 30], armR: [62, 30] });
/** a small day card: the day's name with a tick (ok) or a cross */
const dayCard = (x, cx, cy, day, ok, k = 1, mk = 1) => alpha(x, k, () => { rect(x, cx - 150, cy - 120, 300, 240, "#f6efe2", 20); rect(x, cx - 150, cy - 120, 300, 64, ok === null ? "#2b3554" : ok ? "#2d8f5a" : RED, 20); text(x, day, cx, cy - 74, { size: 34, weight: 800, fill: "#ffffff", align: "center" }); if (ok === true) tick(x, cx, cy + 40, 1.1, "#2d8f5a", mk); else if (ok === false) crossOut(x, cx, cy + 40, 50, mk); else if (ok === null) tick(x, cx, cy + 40, 1.1, "#2d8f5a", mk); });
/** the couch with the dog up on the cushion beside the owner (seated x 380, s .85) */
const couchUp = (x, t, u, d, o = {}) =>
  living(x, t, u, d, {
    set: { eve: o.eve ?? 0 },
    cam: o.cam || { cx: 720, cy: 600, s0: 1.18 },
    dog: null,
    extra: (x) => {
      if (o.seated !== false) owner(x, { x: 380, y: 850, s: 0.85, pose: o.opose || SEAT });
      else owner(x, { x: o.ox ?? 980, y: FLOOR, flip: true, pose: o.opose || STAND });
      if (o.phone) phone(x, 470, 600, o.phone);
      if (o.dog !== null) dog(x, { x: o.dx ?? 640, y: o.dy ?? 700, s: 0.6, lie: o.lie ?? 1, chin: o.chin ?? 0, sit: o.sit ?? 0, flip: true, eyes: "dot", ear: 0.5, tail: 10, rim: WARM, ...(o.dog || {}) });
      if (o.extra) o.extra(x);
    },
  });
/** three small portraits of the quiet signals: the yawn, the lip lick, the head turn (k pops each) */
const signalTrio = (x, t, ks, cy = 640) => {
  [["yawn", { mouth: "yawn", eyes: "closed" }], ["lick", { mouth: "lick" }], ["turn", { flip: true, look: -0.2, head: 8 }]].forEach(([, o], j) => {
    const cx = 480 + j * 480;
    alpha(x, ks[j], () => { glow(x, cx, cy - 120, 200, GOLD, 0.25); dog(x, { x: cx - 30, y: cy, s: 0.8, sit: 1, rim: WARM, ear: 0.4, tail: 10, ...o }); });
  });
};

// ── V24 helpers ───────────────────────────────────────────────────────────────────────────────────────────────────
/** the seven countdown cards in a row; hi = the highlighted number (7..1) */
const countRow7 = (x, u, hi = 0, cy = 560) => {
  for (let i = 0; i < 7; i++) {
    const n = 7 - i, cx = 960 + (i - 3) * 225, k = ramp(u, 0.1 + i * 0.1, 0.4 + i * 0.1, E.out);
    const on = hi === n, dim = hi && !on;
    alpha(x, k * (dim ? 0.4 : 1), () => {
      if (on) glow(x, cx, cy, 180, GOLD, 0.5);
      rect(x, cx - 90, cy - 115, 180, 230, on ? GOLD : "#f6efe2", 22);
      text(x, `#${n}`, cx, cy + 32, { size: 88, weight: 800, fill: "#2b2f3a", align: "center" });
    });
  }
};
/** the favourite spot: the living room, a dog bed at bx with the dog lying on it; owner optional (seated on the couch) */
const spot = (x, t, u, d, o = {}) =>
  living(x, t, u, d, {
    set: { eve: o.eve ?? 0.35 },
    cam: o.cam || { cx: 960, cy: 600, s0: 1.1 },
    dog: null,
    extra: (x) => {
      if (o.owner) owner(x, { x: 380, y: 850, s: 0.85, pose: SEAT, ...(o.owner === true ? {} : o.owner) });
      const bx = o.bx ?? 1240;
      dogBed(x, bx, FLOOR - 10, 1.1);
      if (o.dog !== null) dog(x, { x: bx + 20, y: FLOOR - 30, s: 0.72, lie: 1, chin: 1, flip: true, eyes: "dot", ear: 0.3, tail: 4, rim: WARM, ...(o.dog || {}) });
      if (o.extra) o.extra(x);
    },
  });
/** a framed video still: a happy (sunny park) or unhappy (grey, rainy) background with the same small dog */
const frameScene = (x, t, cx, cy, happy, k = 1, w = 560, h = 380) =>
  alpha(x, k, () => {
    rect(x, cx - w / 2 - 14, cy - h / 2 - 14, w + 28, h + 28, "#f6efe2", 22);
    x.save(); x.beginPath(); x.rect(cx - w / 2, cy - h / 2, w, h); x.clip();
    if (happy) {
      x.fillStyle = linGrad(x, 0, cy - h / 2, 0, cy + h / 2, [[0, "#9fd3f2"], [1, "#d9efd0"]]); x.fillRect(cx - w / 2, cy - h / 2, w, h);
      circle(x, cx + w / 2 - 80, cy - h / 2 + 70, 40, "#ffd36b");
      rect(x, cx - w / 2, cy + h / 2 - 90, w, 90, "#8cc06a");
    } else {
      x.fillStyle = linGrad(x, 0, cy - h / 2, 0, cy + h / 2, [[0, "#5b6474"], [1, "#868d99"]]); x.fillRect(cx - w / 2, cy - h / 2, w, h);
      for (let j = 0; j < 14; j++) { const p = (t * 0.9 + j / 14) % 1; line(x, cx - w / 2 + ((j * 97) % w), cy - h / 2 + p * h, cx - w / 2 + ((j * 97) % w) - 12, cy - h / 2 + p * h + 30, 3, rgba("#dfe6f0", 0.6)); }
      rect(x, cx - w / 2, cy + h / 2 - 90, w, 90, "#5d6470");
    }
    dog(x, { x: cx - 20, y: cy + h / 2 - 50, s: 0.5, sit: 1, eyes: "dot", ear: 0.5, tail: 10, rim: null });
    x.restore();
  });
/** a dark corner: two walls meeting, the dog tucked in it */
const corner = (x, cx, cy) => { path(x, `M ${cx - 360} ${cy - 420} L ${cx} ${cy - 300} L ${cx + 360} ${cy - 420} L ${cx + 360} ${cy + 60} L ${cx} ${cy + 120} L ${cx - 360} ${cy + 60} Z`, "#1d2436"); path(x, `M ${cx - 360} ${cy + 60} L ${cx} ${cy + 120} L ${cx + 360} ${cy + 60} L ${cx + 360} ${cy + 140} L ${cx - 360} ${cy + 140} Z`, "#161c2b"); };
/** a spoon */
const spoon = (x, cx, cy, rot = 0) => at(x, cx, cy, rot, 1, 1, () => { line(x, -60, 0, 30, 0, 10, "#c9ced6"); ellipse(x, 50, 0, 28, 18, "#c9ced6"); });
/** a few treats scattered on the floor */
const SCATTER = [[640, 860], [900, 880], [1180, 850], [1420, 875], [1640, 858]];
const scatter = (x, k = 1, eaten = 0) => SCATTER.forEach(([sx, sy], j) => { if (j < eaten) return; alpha(x, ramp(k, j * 0.12, j * 0.12 + 0.3), () => treat(x, sx, sy)); });
/** split the void: a faint divider at 958 */
const divider = (x) => rect(x, 958, 330, 4, 520, rgba("#f6efe2", 0.25), 2);

// ── V25 helpers ───────────────────────────────────────────────────────────────────────────────────────────────────
/** a seated dog facing left (towards an owner on the left) */
const sd = (x, t, o = {}) => dog(x, { x: 1080, y: 900, s: 0.85, sit: 1, flip: true, eyes: "dot", ear: 0.5, tail: 10, rim: WARM, ...o });
/** the hallway hug: the dog sits facing right, the owner kneels in from the right with both arms round them */
const hugHall = (x, t, u, d, o = {}) =>
  hall(x, t, u, d, {
    cam: o.cam || { cx: 960, cy: 600, s0: 1.12 },
    set: { door: o.door ?? 0.15 },
    dog: null,
    extra: (x) => {
      owner(x, { x: o.ox ?? 1110, y: FLOOR, flip: true, pose: o.pose || HUG, face: o.face });
      dog(x, { x: o.dx ?? 860, y: FLOOR, s: 0.8, sit: 1, rim: WARM, ear: 0.35, eyes: "dot", tail: 6, ...(o.dog || {}) });
      if (o.extra) o.extra(x);
    },
  });
/** a food container: open tub, kibble on top when full */
const cup = (x, cx, cy, food = 0) => {
  rect(x, cx - 75, cy - 90, 150, 90, "#c9ced6", 16);
  rect(x, cx - 85, cy - 104, 170, 24, "#aeb4bd", 12);
  if (food > 0) alpha(x, food, () => [[-40, -116], [-6, -124], [30, -114], [10, -106], [-24, -104]].forEach(([a, b]) => circle(x, cx + a, cy + b, 15, "#8a5a2f")));
};
/** an upright vacuum cleaner on the floor at cx */
const vacuum = (x, cx, y = FLOOR, s = 1) => at(x, cx, y, 0, s, s, () => { rect(x, -90, -60, 180, 60, "#5a6275", 22); circle(x, -60, -6, 16, "#2b2f3a"); circle(x, 60, -6, 16, "#2b2f3a"); rect(x, -20, -330, 40, 280, "#7d8699", 14); rect(x, -55, -300, 110, 190, "#c0392b", 30); rect(x, -45, -380, 90, 40, "#2b2f3a", 16); });
/** a floor cushion, chewed (fluff out) when ch > 0 */
const cushion = (x, cx, cy, ch = 0) => {
  rect(x, cx - 130, cy - 70, 260, 70, "#c86a4a", 30);
  rect(x, cx - 112, cy - 60, 224, 14, rgba("#ffffff", 0.18), 7);
  if (ch > 0) alpha(x, ch, () => [[-60, -84, 26], [-20, -96, 30], [30, -88, 24], [80, -70, 20], [140, -14, 18], [-150, -10, 16]].forEach(([a, b, r]) => circle(x, cx + a, cy + b, r, "#f4f1ea")));
};
/** tally marks: n strokes, every fifth crossing the four before it */
const tally = (x, cx, cy, n, col = "#f6efe2") => { for (let i = 0; i < n; i++) { const g = Math.floor(i / 5), j = i % 5, gx = cx + g * 150; if (j < 4) line(x, gx + j * 26, cy - 50, gx + j * 26, cy + 50, 9, col); else line(x, gx - 14, cy + 30, gx + 92, cy - 30, 9, col); } };
/** a heart with a crack that draws in (k) */
const crackHeart = (x, cx, cy, s, k = 0, col = "#e34a4a") => {
  heart(x, cx, cy, s, col);
  if (k > 0) { const p = [[0, -60], [-18, -20], [14, 10], [-10, 46], [0, 80]]; x.save(); x.strokeStyle = "#0e1420"; x.lineWidth = 14 * s; x.lineJoin = "round"; x.lineCap = "round"; x.beginPath(); const n = 1 + Math.floor(k * (p.length - 1)); p.slice(0, n + 1).forEach(([a, b], j) => (j ? x.lineTo(cx + a * s * 1.6, cy + b * s * 1.6) : x.moveTo(cx + a * s * 1.6, cy + b * s * 1.6))); x.stroke(); x.restore(); }
};
/** a wall of small photo frames, each a tiny hug (a round head over a dog), popping in */
const photoWall = (x, u, cx, cy, hi = -1, hk = 0) => {
  for (let i = 0; i < 12; i++) {
    const c = i % 4, r = Math.floor(i / 4), px = cx + (c - 1.5) * 230, py = cy + (r - 1) * 190, k = ramp(u, 0.05 + i * 0.06, 0.35 + i * 0.06, E.out);
    alpha(x, k, () => at(x, px, py, ((i * 37) % 7) - 3, 0.85 + 0.15 * k, 0.85 + 0.15 * k, () => {
      rect(x, -95, -75, 190, 150, "#f6efe2", 10); rect(x, -82, -62, 164, 124, i === hi ? "#46536f" : "#5b6474", 4);
      circle(x, -22, -16, 20, "#111"); rect(x, -36, 4, 30, 44, "#2f6fe0", 8); ellipse(x, 30, 26, 34, 22, "#c8843c"); circle(x, 50, 4, 16, "#c8843c");
      if (i === hi && hk > 0) alpha(x, hk, () => { x.save(); x.strokeStyle = RED; x.lineWidth = 10; x.strokeRect(-95, -75, 190, 150); x.restore(); });
    }));
  }
};
/** a plain door with a small sign over it */
const signDoor = (x, cx, label) => { rect(x, cx - 150, 330, 300, 540, "#6b4b2f", 10); rect(x, cx - 126, 356, 252, 500, "#8a6440", 6); circle(x, cx + 90, 620, 14, "#e9c27a"); rect(x, cx - 90, 250, 180, 64, "#f6efe2", 12); text(x, label, cx, 296, { size: 38, weight: 800, fill: "#2b3554", align: "center" }); };
/** a chew toy rope */
const rope = (x, cx, cy, s = 1) => at(x, cx, cy, -10, s, s, () => { rect(x, -110, -14, 220, 28, "#e9c27a", 14); circle(x, -116, 0, 24, "#d23b45"); circle(x, 116, 0, 24, "#d23b45"); });
/** three small icons in a row, each crossed out as its word lands */
const crossRow = (x, u, i, icons, keys, cy = 600) => icons.forEach((fn, j) => { const cx = 960 + (j - (icons.length - 1) / 2) * 420, k = wk(u, i, keys[j]); alpha(x, Math.max(0.25, k), () => { fn(x, cx, cy); crossOut(x, cx, cy, 110, k); }); });
/** sound waves facing left (a speaker who faces left) */
const wavesL = (x, cx, cy, u, col = GOLD, k = 1) => at(x, cx, cy, 0, -1, 1, () => soundWave(x, 0, 0, u, col, k));
/** the kitchen and the street without their built-in owner, dog and lamppost */
const kit = (x, t, u, d, o = {}) => kitchen(x, t, u, d, { owner: false, dog: null, ...o });
const st = (x, t, u, d, o = {}) => street(x, t, u, d, { lamp: false, ...o });
const HANDUP = pose({ armR: [96, -40], armL: [10, 10] });
const THROW = pose({ lean: -6, armR: [170, 20], armL: [30, 20] });
const SCOLD = pose({ lean: 8, armR: [100, -10], armL: [20, 30] });
const YELL = pose({ lean: 12, armR: [60, 50], armL: [50, 60] });
const CALM = pose({ armR: [80, -60], armL: [10, 10] });

// ── the shots (k = the words the shot starts on; f gets i = this shot's index; kt = kinetic words; b2 = second beat) ──
const SH = [
  // 1 · COLD OPEN: the hug at the door (cuts every 2–3 s)
  /* 1 */ { k: "", f: (x, t, u, d) => homeDoor(x, t, u, d, { door: ramp(u, 0.2, 1.4), ox: lerp(1500, 1330, ramp(u, 0.6, 2)), dog: null }), kt: [["PICTURE THIS", 700, 220, 0.1]] },
  /* 2 */ { k: "after a long day", f: (x, t, u, d) => homeDoor(x, t, u, d, { bag: true, dog: null, opose: pose({ lean: 8, armR: [20, 10], armL: [70, 80] }), cam: { cx: 1260, cy: 560, s0: 1.3 } }), p: [["AFTER A LONG DAY", 760, 200, "long", TEAL]] },
  /* 3 */ { k: "meets you with their", f: (x, t, u, d) => homeDoor(x, t, u, d, { bag: true, dog: { x: 980, jump: 0.3 * Math.abs(Math.sin(t * 7)), tail: wag(t, 1.6), head: 6 * Math.sin(t * 9) } }), kt: [["WHOLE BODY WAGGING", 700, 200, "whole", { size: 84 }]] },
  /* 4 */ { k: "so you drop to", f: (x, t, u, d, i) => hugHall(x, t, u, d, { pose: wk(u, i, "floor") > 0.5 ? KNEEL : STAND, dog: { eyes: "happy", tail: wag(t, 1.2), mouth: "pant" } }), p: [["YOU DROP TO THE FLOOR", 960, 160, "drop", TEAL]] },
  /* 5 */ { k: "and wrap both arms", f: (x, t, u, d, i) => hugHall(x, t, u, d, { pose: wk(u, i, "around") > 0.5 ? HUG : KNEEL, cam: { cx: 960, cy: 620, s0: 1.2, s1: 1.28 }, dog: { eyes: "happy", tail: wag(t, 0.8) } }), p: [["BOTH ARMS AROUND THEM", 960, 160, "arms", TEAL]] },
  /* 6 */ { k: "in the biggest hug", f: (x, t, u, d) => hugHall(x, t, u, d, { cam: { cx: 960, cy: 620, s0: 1.3, s1: 1.42 }, face: { eyes: "closed" }, dog: { eyes: "dot", tail: 6 }, extra: (x) => praise(x, u, 1030, 380, 1) }), kt: [["THE BIGGEST HUG", 960, 960, "biggest", { col: GOLD }]] },
  /* 7 */ { k: "you mean every second", f: (x, t, u, d) => hugHall(x, t, u, d, { cam: { cx: 1040, cy: 520, s0: 1.6, s1: 1.66 }, face: { eyes: "closed" }, dog: { eyes: "dot", tail: 4 } }), p: [["YOU MEAN EVERY SECOND", 960, 160, "every", GOLD]] },
  /* 8 */ { k: "but there's a real", f: (x, t, u, d) => hugHall(x, t, u, d, { cam: { cx: 880, cy: 560, s0: 1.7, s1: 1.76 }, face: { eyes: "closed" }, dog: { eyes: "whale", ear: 0.1, look: -0.3, head: -6, tail: -6 } }), p: [["A REAL CHANCE", 600, 200, "real", ICE]] },
  /* 9 */ { k: "your dog is just", f: (x, t, u, d) => hugHall(x, t, u, d, { cam: { cx: 860, cy: 600, s0: 1.9, s1: 1.98 }, face: { eyes: "closed" }, dog: { eyes: "whale", mouth: "lick", ear: 0.1, look: -0.4, head: -8, tail: -8 } }), kt: [["WAITING FOR IT TO END", 960, 960, "waiting", { col: ICE, size: 84 }]] },
  // 2 · ROADMAP
  /* 10 */ { k: "today we're counting down", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, u)), kt: [["SEVEN EVERYDAY HABITS", 960, 230, "seven", { size: 84 }]] },
  /* 11 */ { k: "that can quietly wear", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 320, RED, 0.2); crackHeart(x, 960, 560, 2.2, ramp(u, wordTime(i, "wear"), wordTime(i, "trust") + 0.3)); }), kt: [["YOUR DOG'S TRUST", 960, 900, "trust", { col: GOLD }]] },
  /* 12 */ { k: "not abuse not neglect", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { [["ABUSE", 620, "abuse"], ["NEGLECT", 1300, "neglect"]].forEach(([s, cx, kk], j) => { const k = wk(u, i, kk); alpha(x, k, () => { text(x, s, cx, 580, { size: 96, weight: 800, fill: rgba("#f6efe2", 0.85), align: "center" }); crossOut(x, cx, 550, 220, ramp(u, wordTime(i, kk) + 0.2, wordTime(i, kk) + 0.6)); }); }); }), p: [["NOT", 960, 200, "not", RED]] },
  /* 13 */ { k: "small well", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { iconPop(x, ramp(u, 0.1, d), 560, 560, () => toyBall(x, 0, 0, 1.3)); iconPop(x, ramp(u, 0.5, d), 960, 600, () => bowl(x, 0, 0, 1)); iconPop(x, ramp(u, 0.9, d), 1360, 560, () => leash(x, 0, -40, 1)); }), kt: [["THINGS YOU MAY HAVE DONE THIS WEEK", 960, 900, "things", { size: 64 }]] },
  /* 14 */ { k: "number five is one", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 5)), p: [["ALMOST EVERY OWNER GETS IT WRONG", 960, 880, "almost", TEAL]] },
  /* 15 */ { k: "number two is the", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 2)), p: [["SURPRISES PEOPLE MOST", 960, 880, "surprises", GOLD]] },
  /* 16 */ { k: "and number one the", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 1)), p: [["THE LAST ONE", 960, 880, "last", TEAL]] },
  /* 17 */ { k: "is the most important", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 520, 320, GOLD, 0.45); at(x, 960, 520, 0, 1.6, 1.6, () => { rect(x, -90, -115, 180, 230, GOLD, 22); text(x, "#1", 0, 32, { size: 88, weight: 800, fill: "#2b2f3a", align: "center" }); }); }), kt: [["THE MOST IMPORTANT", 960, 900, "most", { col: GOLD }]] },
  /* 18 */ { k: "it can make a", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 640, y: 900 }); sd(x, t, { x: 1200, eyes: "whale", ear: 0.15, tail: -6, head: -4 }); }), p: [["WARY OF THE VERY PERSON", 960, 160, "wary", ICE], ["THEY RELY ON", 960, 270, "rely", GOLD]] },
  /* 19 */ { k: "none of these make", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 900, 640, 340, GOLD, 0.25); owner(x, { x: 760, y: 900, pose: KNEEL }); sd(x, t, { x: 1040, eyes: "happy", tail: wag(t, 0.6) }); }), kt: [["NOT A BAD OWNER", 960, 200, "bad", { col: GOLD }]] },
  /* 20 */ { k: "most come from love", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { alpha(x, wk(u, i, "love"), () => heart(x, 620, 520, 1.2, "#e34a4a")); alpha(x, wk(u, i, "tired"), () => { owner(x, { x: 1300, y: 900, pose: pose({ lean: 10, head: 12 }), face: { eyes: "closed", mouth: "flat" } }); zzz(x, t, 1400, 360, 1); }); }), p: [["LOVE", 620, 200, "love", GOLD], ["BEING TIRED", 1300, 200, "tired", TEAL]] },
  // 3 · #7 TEASING
  /* 21 */ { k: "number seven teasing", f: (x, t, u, d) => numCard(x, t, u, d, 7, "TEASING"), s: [["chime", 0.1, -20]] },
  /* 22 */ { k: "you wind up like", f: (x, t, u, d, i) => st(x, t, u, d, { cam: { cx: 960, cy: 560, s0: 1.05 }, extra: (x) => { owner(x, { x: 640, y: FLOOR, pose: THROW }); toyBall(x, 600, 300, 1); dog(x, { x: 1000, y: FLOOR, s: 0.8, sit: 0, ear: 0.9, eyes: "wide", tail: wag(t, 1.2), look: -0.3, rim: WARM }); } }), p: [["ABOUT TO THROW THE BALL", 960, 160, "throw", TEAL]] },
  /* 23 */ { k: "your dog sprints off", f: (x, t, u, d) => st(x, t, u, d, { cam: { cx: 960, cy: 560, s0: 1.05 }, extra: (x) => { owner(x, { x: 640, y: FLOOR, pose: pose({ armR: [100, 20] }) }); dog(x, { x: lerp(1000, 1700, ramp(u, 0, d, E.in)), y: FLOOR, s: 0.8, walk: t * 34, ear: 0.9, eyes: "happy", tail: wag(t, 1.5), rim: WARM }); } }), kt: [["SPRINTS OFF", 1000, 220, "sprints"]] },
  /* 24 */ { k: "there's no ball and", f: (x, t, u, d, i) => st(x, t, u, d, { cam: { cx: 960, cy: 560, s0: 1.05 }, extra: (x) => { const b = ramp(u, wordTime(i, "trot"), d); owner(x, { x: 640, y: FLOOR, face: { mouth: "grin" } }); dog(x, { x: lerp(1500, 1000, b), y: FLOOR, s: 0.8, flip: true, walk: b > 0 && b < 1 ? t * 16 : undefined, ear: 0.4, eyes: "dot", tail: 4, look: 0.2, rim: WARM }); qMark(x, lerp(1500, 1000, b) + 20, 500, wk(u, i, "confused")); } }), p: [["NO BALL", 1300, 160, "no", RED], ["TROT BACK CONFUSED", 960, 270, "confused", TEAL]] },
  /* 25 */ { k: "you laugh", f: (x, t, u, d) => st(x, t, u, d, { cam: { cx: 800, cy: 540, s0: 1.35 }, extra: (x) => { owner(x, { x: 640, y: FLOOR, pose: LAUGH, face: { eyes: "closed", mouth: "grin" } }); dog(x, { x: 1000, y: FLOOR, s: 0.8, sit: 1, flip: true, ear: 0.3, eyes: "dot", tail: 2, rim: WARM }); } }), kt: [["YOU LAUGH", 960, 960, 0.05]] },
  /* 26 */ { k: "or you offer a", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const p = wk(u, i, "pull"); owner(x, { x: 700, y: 900, pose: p > 0.5 ? STAND : REACH }); treat(x, lerp(870, 780, p), lerp(700, 640, p)); sd(x, t, { x: lerp(1080, 1060, p), eyes: p > 0.5 ? "dot" : "happy", ear: p > 0.5 ? 0.3 : 0.8, tail: p > 0.5 ? 2 : wag(t, 1), look: 0.2 }); }), p: [["OFFER A TREAT", 960, 160, "treat", GOLD], ["THEN PULL YOUR HAND AWAY", 960, 270, "pull", RED]] },
  /* 27 */ { k: "but dogs watch what", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 1080, 560, 300, GOLD, 0.25); owner(x, { x: 640, y: 900, pose: THROW }); sd(x, t, { x: 1120, eyes: "wide", ear: 0.7, look: 0.3, tail: 4 }); alpha(x, wk(u, i, "track"), () => tally(x, 1360, 360, Math.min(4, 1 + Math.floor((u - wordTime(i, "track")) * 4)))); }), p: [["WHAT YOUR BODY SAYS", 960, 160, "body", TEAL]], kt: [["THEY KEEP TRACK", 960, 960, "track", { col: GOLD, size: 80 }]] },
  /* 28 */ { k: "in a 2015 study", f: (x, t, u, d) => vd(x, t, u, d, (x) => { journal(x, 960, 560, ramp(u, 0.1, 0.5)); }), kt: [["ANIMAL COGNITION|2015", 960, 220, "2015", { study: true }]] },
  /* 29 */ { k: "dogs watched a person", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { grey(x, { x: 960, y: 900, pose: wk(u, i, "point") > 0.5 ? POINT : STAND, flip: false }); cup(x, 1360, 880, 1); cup(x, 560, 880, 0); sd(x, t, { x: 1000, s: 0.6, y: 1000, look: 0.4, ear: 0.7, eyes: "dot", flip: false }); }), p: [["POINTS AT THE FOOD", 960, 160, "point", GOLD]] },
  /* 30 */ { k: "then the same person", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { grey(x, { x: 960, y: 900, pose: POINT, flip: true }); cup(x, 1360, 880, 1); cup(x, 560, 880, 0); const g = ramp(u, wordTime(i, "empty"), wordTime(i, "empty") + 1.2); dog(x, { x: lerp(1000, 700, g), y: 1000, s: 0.6, flip: true, walk: g > 0 && g < 1 ? t * 22 : undefined, eyes: "dot", ear: 0.5, tail: 6, rim: WARM }); qMark(x, 620, 640, ramp(u, wordTime(i, "empty") + 1.2, wordTime(i, "empty") + 1.5)); }), p: [["AN EMPTY CONTAINER", 960, 160, "empty", RED]] },
  /* 31 */ { k: "the next time that", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { grey(x, { x: 960, y: 900, pose: wk(u, i, "pointed") > 0.5 ? POINT : STAND }); cup(x, 1360, 880, 1); cup(x, 560, 880, 0); sd(x, t, { x: 1000, s: 0.6, y: 1000, flip: false, look: -0.3, ear: 0.3, eyes: "dot", tail: 2 }); }), p: [["POINTS AT THE FOOD AGAIN", 960, 160, "food", GOLD]] },
  /* 32 */ { k: "many fewer dogs followed", f: (x, t, u, d) => vd(x, t, u, d, (x) => dogRow(x, 8, 960, 560, Math.round(lerp(8, 3, ramp(u, 0.3, 1.2))), 1)), kt: [["MANY FEWER FOLLOWED", 960, 880, "fewer", { col: ICE, size: 84 }]] },
  /* 33 */ { k: "your dog doesn't just", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 700, y: 900, pose: POINT }); sd(x, t, { x: 1120, look: 0.3 }); }), p: [["NOT JUST OBEYING SIGNALS", 960, 160, "obey", TEAL]] },
  /* 34 */ { k: "they check whether those", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 700, y: 900, pose: POINT }); sd(x, t, { x: 1120, look: 0.3, head: 10, ear: 0.7 }); qMark(x, 1180, 470, wk(u, i, "check")); }), kt: [["CAN THEY BE BELIEVED?", 960, 220, "believed", { col: GOLD, size: 84 }]] },
  /* 35 */ { k: "one fake", f: (x, t, u, d) => vd(x, t, u, d, (x) => { toyBall(x, 960, 540, 1.6); tick(x, 1160, 440, 1.4, "#3cc47c", ramp(u, 0.6, 1.2)); }), p: [["ONE FAKE-OUT", 960, 200, "one", TEAL], ["WON'T RUIN ANYTHING", 960, 880, "ruin", GOLD]] },
  /* 36 */ { k: "but if your signals", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { [500, 960, 1420].forEach((cx, j) => { const k = ramp(u, 0.2 + j * 0.4, 0.5 + j * 0.4, E.out); alpha(x, k, () => { toyBall(x, cx, 560, 1.2); crossOut(x, cx, 560, 110, k); }); }); }), p: [["SIGNALS THAT MEAN NOTHING", 960, 200, "nothing", RED]] },
  /* 37 */ { k: "your dog learns to", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 700, y: 900, pose: THROW }); sd(x, t, { x: 1120, flip: false, look: -0.2, ear: 0.2, eyes: "dot", tail: 0 }); }), kt: [["STOPS BELIEVING", 960, 960, "believing", { col: ICE }]] },
  /* 38 */ { k: "the fix if you", f: (x, t, u, d, i) => st(x, t, u, d, { cam: { cx: 960, cy: 560, s0: 1.05 }, extra: (x) => { const th = wk(u, i, "throw"); owner(x, { x: 600, y: FLOOR, pose: th > 0.5 ? pose({ armR: [100, 20] }) : THROW }); const b = ramp(u, wordTime(i, "throw"), wordTime(i, "throw") + 1); toyBall(x, lerp(560, 1700, b), lerp(300, 820, b) - 260 * Math.sin(Math.PI * b), 1); dog(x, { x: lerp(980, 1500, ramp(u, wordTime(i, "throw") + 0.2, d + 0.6)), y: FLOOR, s: 0.8, walk: th > 0.5 ? t * 30 : undefined, ear: 0.9, eyes: "happy", tail: wag(t, 1.4), rim: WARM }); } }), p: [["THE FIX", 960, 160, "fix", GOLD]], kt: [["WIND UP? THROW.", 960, 960, "wind", { col: GOLD, size: 80 }]] },
  /* 39 */ { k: "if you hold out", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const h = wk(u, i, "hand"); owner(x, { x: 700, y: 900, pose: REACH }); if (h < 0.5) treat(x, 870, 700); sd(x, t, { x: 1060, eyes: "happy", ear: 0.8, tail: wag(t, 1.2), mouth: h > 0.5 ? "pant" : undefined }); }), p: [["HOLD IT OUT, HAND IT OVER", 960, 160, "hand", GOLD]] },
  /* 40 */ { k: "and if you want", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const w = wk(u, i, "win"); owner(x, { x: 640, y: 900, pose: pose({ lean: -10 * (1 - w), armR: [70, 20], armL: [60, 30] }) }); tug(x, 790, 640, lerp(1040, 1120, w), 700, u); dog(x, { x: lerp(1180, 1260, w), y: 900, s: 0.85, flip: true, bow: 1 - w, ear: 0.9, eyes: "happy", tail: wag(t, 1.4), rim: WARM }); alpha(x, w, () => praise(x, u, 1240, 520, 1)); }), p: [["A GAME YOUR DOG CAN WIN", 960, 160, "game", GOLD]] },
  // 4 · #6 HOVERING OVER THE FOOD BOWL
  /* 41 */ { k: "number six hovering over", f: (x, t, u, d) => numCard(x, t, u, d, 6, "HOVERING OVER THE FOOD BOWL"), s: [["chime", 0.1, -20]] },
  /* 42 */ { k: "your dog is eating", f: (x, t, u, d) => kit(x, t, u, d, { cam: { cx: 1100, cy: 640, s0: 1.3 }, extra: (x) => { bowl(x, 1180, 860, 1); dog(x, { x: 1020, y: FLOOR, s: 0.8, head: 20 + 6 * Math.sin(t * 9), look: -0.8, ear: 0.4, eyes: "closed", tail: 8, rim: WARM }); } }), p: [["YOUR DOG IS EATING", 1100, 200, "eating", TEAL]] },
  /* 43 */ { k: "and you pull the", f: (x, t, u, d, i) => kit(x, t, u, d, { cam: { cx: 1000, cy: 600, s0: 1.12 }, extra: (x) => { const p = wk(u, i, "pull"); owner(x, { x: 620, y: FLOOR, pose: REACH }); bowl(x, lerp(1180, 820, p), 860, 1); dog(x, { x: 1020, y: FLOOR, s: 0.8, head: p > 0.5 ? 0 : 20, look: p > 0.5 ? 0.1 : -0.8, ear: p > 0.5 ? 0.2 : 0.4, eyes: p > 0.5 ? "whale" : "closed", tail: p > 0.5 ? -6 : 8, rim: WARM, flip: true }); } }), p: [["YOU PULL THE BOWL AWAY", 1260, 160, "pull", RED], ["JUST TO SHOW THEM YOU CAN", 1260, 270, "show", TEAL]] },
  /* 44 */ { k: "veterinary behaviorists warn that", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { iconVet(x, 560, 560); bowl(x, 1160, 640, 1); loopArrows(x, t, 1160, 600, 190, 120, wk(u, i, "repeatedly")); }), p: [["VETERINARY BEHAVIORISTS WARN", 960, 160, "behaviorists", TEAL], ["REPEATEDLY TAKING FOOD", 960, 880, "repeatedly", RED]] },
  /* 45 */ { k: "create a feeling of", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 640, y: 900, pose: REACH }); bowl(x, 960, 880, 1); dog(x, { x: 1200, y: 900, s: 0.85, flip: true, head: 10, ear: 0.1, eyes: "whale", tail: -10, rim: WARM }); }), kt: [["COMPETITION", 960, 230, "competition", { col: RED }]] },
  /* 46 */ { k: "and may teach them", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 1000, 760, 300, RED, 0.18); bowl(x, 880, 880, 1); dog(x, { x: 1060, y: 900, s: 0.95, flip: true, head: 16, look: 0.2, ear: 0.05, eyes: "whale", tail: -14, rim: WARM }); }), p: [["MAY TEACH THEM TO GUARD IT", 960, 160, "guard", RED]] },
  /* 47 */ { k: "a dog who freezes", f: (x, t, u, d, i) => kit(x, t, u, d, { cam: { cx: 960, cy: 600, s0: 1.08 }, extra: (x) => { const w = ramp(u, 0, d, E.linear); walker(x, t, { x: lerp(400, 800, w), y: FLOOR }); bowl(x, 1260, 860, 1); dog(x, { x: 1110, y: FLOOR, s: 0.8, head: 18 + (wk(u, i, "faster") > 0.5 ? 6 * Math.sin(t * 16) : 0), look: -0.6, ear: 0.15, eyes: "whale", tail: -8, rim: WARM }); } }), p: [["FREEZES", 1100, 160, "freezes", ICE], ["EATS FASTER", 1100, 270, "faster", ICE]] },
  /* 48 */ { k: "already worried about their", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 700, 320, ICE, 0.2); bowl(x, 820, 880, 1); dog(x, { x: 1020, y: 900, s: 1.05, flip: true, head: 12, look: 0.1, ear: 0.15, eyes: "whale", tail: -8, rim: WARM }); }), kt: [["ALREADY WORRIED", 960, 220, "worried", { col: ICE }]] },
  /* 49 */ { k: "if they growl don't", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 620, y: 900, pose: STAND }); bowl(x, 1000, 880, 1); dog(x, { x: 1200, y: 900, s: 0.85, flip: true, head: 12, ear: 0.05, eyes: "whale", tail: -10, rim: WARM }); wavesL(x, 1060, 660, u, ICE, wk(u, i, "growl")); }), p: [["IF THEY GROWL", 960, 160, "growl", ICE], ["DON'T PUNISH IT", 960, 270, "punish", RED]] },
  /* 50 */ { k: "call your vet or", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { iconPop(x, ramp(u, 0.1, d), 700, 560, () => iconVet(x, 0, 0)); alpha(x, wk(u, i, "certified"), () => grey(x, { x: 1220, y: 760, s: 0.6, pose: KNEEL })); }), p: [["CALL YOUR VET", 700, 200, "vet", GOLD], ["OR A CERTIFIED BEHAVIOR CONSULTANT", 960, 880, "certified", TEAL]] },
  /* 51 */ { k: "the fix leave them", f: (x, t, u, d) => kit(x, t, u, d, { cam: { cx: 960, cy: 600, s0: 1.08 }, extra: (x) => { owner(x, { x: 420, y: FLOOR }); bowl(x, 1260, 860, 1); dog(x, { x: 1110, y: FLOOR, s: 0.8, head: 20 + 4 * Math.sin(t * 7), look: -0.8, ear: 0.5, eyes: "closed", tail: 12, rim: WARM }); } }), p: [["THE FIX", 960, 160, "fix", GOLD], ["LEAVE THEM ALONE WHILE THEY EAT", 960, 270, "leave", TEAL]] },
  /* 52 */ { k: "now and then walk", f: (x, t, u, d, i) => kit(x, t, u, d, { cam: { cx: 1000, cy: 600, s0: 1.08 }, extra: (x) => { const dr = wordTime(i, "drop"), w = ramp(u, 0, dr + 0.4, E.inOut); owner(x, { x: lerp(500, 1340, w), y: FLOOR, pose: u > dr && u < dr + 1.2 ? REACH : pose(walk(t * 7.5)), flip: false }); const f = ramp(u, dr + 0.4, dr + 1); if (u > dr) treat(x, 1260, lerp(640, 840, f)); bowl(x, 1260, 860, 1); dog(x, { x: 1110, y: FLOOR, s: 0.8, head: 10, look: -0.4, ear: 0.7, eyes: "happy", tail: wag(t, 0.8), rim: WARM }); } }), p: [["WALK BY", 700, 160, "walk", TEAL], ["DROP SOMETHING EVEN BETTER", 1000, 270, "better", GOLD]], kt: [["A BIT OF CHICKEN", 960, 960, "bowl", { col: GOLD, size: 76 }]] },
  /* 53 */ { k: "then keep walking", f: (x, t, u, d) => kit(x, t, u, d, { cam: { cx: 1000, cy: 600, s0: 1.08 }, extra: (x) => { walker(x, t, { x: lerp(1340, 1800, ramp(u, 0, d, E.linear)), y: FLOOR }); bowl(x, 1260, 860, 1); dog(x, { x: 1110, y: FLOOR, s: 0.8, head: 18, look: -0.8, ear: 0.6, eyes: "closed", tail: wag(t, 1), rim: WARM }); } }), p: [["THEN KEEP WALKING", 960, 160, "keep", TEAL]] },
  /* 54 */ { k: "you become the person", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 600, 360, GOLD, 0.3); owner(x, { x: 700, y: 900 }); bowl(x, 1000, 880, 1); sd(x, t, { x: 1200, eyes: "happy", ear: 0.8, tail: wag(t, 1.2), look: 0.2 }); praise(x, u, 1160, 520, wk(u, i, "more")); }), p: [["YOUR APPROACH MEANS", 960, 160, "approach", TEAL], ["MORE FOOD, NOT LESS", 960, 270, "more", GOLD]] },
  // 5 · #5 LETTING STRANGERS CROWD YOUR DOG
  /* 55 */ { k: "number five letting strangers", f: (x, t, u, d) => numCard(x, t, u, d, 5, "LETTING STRANGERS CROWD YOUR DOG"), s: [["chime", 0.1, -20]] },
  /* 56 */ { k: "you're on a walk", f: (x, t, u, d) => walkScene(x, t, u, d, { ox: lerp(500, 700, u / d), dx: lerp(900, 1100, u / d), owalk: true, dwalk: true, happy: true, lx: 2400 }), kt: [["ON A WALK", 960, 230, 0.1]] },
  /* 57 */ { k: "a stranger marches up", f: (x, t, u, d, i) => walkScene(x, t, u, d, { ox: 600, dx: 960, lx: 2400, deyes: "wide", dog: { ear: 0.3, tail: -4 }, extra: (x) => grey(x, { x: lerp(1800, 1330, ramp(u, 0, 1.6, E.out)), y: FLOOR, flip: true, pose: wk(u, i, "outstretched") > 0.5 ? REACH : pose(walk(t * 8)) }) }), p: [["A STRANGER MARCHES UP", 960, 160, "stranger", TEAL], ["AN OUTSTRETCHED HAND", 960, 270, "outstretched", RED]] },
  /* 58 */ { k: "or another dog charges", f: (x, t, u, d, i) => walkScene(x, t, u, d, { ox: 600, dx: 960, lx: 2400, deyes: "whale", dog: { ear: 0.1, tail: -10 }, extra: (x) => dog(x, { x: lerp(1900, 1220, ramp(u, 0, 1.4, E.out)), y: FLOOR, s: 0.85, flip: true, walk: u < 1.4 ? t * 32 : undefined, head: 16, ear: 0.9, eyes: "happy", tail: wag(t, 1.6), ...WOLF }) }), p: [["NOSE FIRST", 1300, 160, "nose", RED]] },
  /* 59 */ { k: "don't worry he's friendly", f: (x, t, u, d, i) => walkScene(x, t, u, d, { ox: 600, dx: 960, lx: 2400, deyes: "whale", dog: { ear: 0.1, tail: -10 }, extra: (x) => { dog(x, { x: 1200, y: FLOOR, s: 0.85, flip: true, head: 16, ear: 0.9, eyes: "happy", tail: wag(t, 1.6), ...WOLF }); grey(x, { x: 1680, y: FLOOR, flip: true, pose: WAVE }); sayWord(x, 1560, 330, "HE'S FRIENDLY!", wk(u, i, "friendly")); } }) },
  /* 60 */ { k: "and you smile and", f: (x, t, u, d, i) => walkScene(x, t, u, d, { ox: 600, dx: 960, lx: 2400, cam: { cx: 760, cy: 560, s0: 1.3 }, deyes: "whale", dog: { ear: 0.1, tail: -10, look: 0.2 }, extra: (x) => { owner(x, { x: 600, y: FLOOR, pose: pose({ armR: [35, 30] }), face: { mouth: "grin" } }); } }), p: [["YOU SMILE AND LET IT HAPPEN", 760, 160, "smile", TEAL], ["DON'T WANT TO SEEM RUDE", 760, 270, "rude", GOLD]] },
  /* 61 */ { k: "but your dog is", f: (x, t, u, d, i) => walkScene(x, t, u, d, { ox: 560, dx: 980, lx: 2400, taut: true, oflip: false, deyes: "whale", dog: { ear: 0.05, tail: -14, flip: true, head: -4 }, extra: (x) => { grey(x, { x: 1330, y: FLOOR, flip: true, pose: REACH }); alpha(x, wk(u, i, "can't"), () => { arrowTo(x, 960, 520, 760, 520, 1, RED); crossOut(x, 860, 520, 80, 1); }); } }), p: [["ON A LEASH", 960, 160, "leash", TEAL], ["CAN'T BACK AWAY", 960, 270, "can't", RED]] },
  /* 62 */ { k: "a scared dog who", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 700, 340, RED, 0.15); dog(x, { x: 960, y: 900, s: 1.1, rim: WARM, ...TENSE(t) }); soundWave(x, 1110, 620, u, RED, wk(u, i, "bark")); }), p: [["FEELS TRAPPED", 960, 160, "trapped", ICE], ["MAY BARK OR GROWL", 960, 270, "bark", RED]] },
  /* 63 */ { k: "in a 2013 study", f: (x, t, u, d) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), kt: [["PLOS ONE|2013", 960, 220, "2013", { study: true }]] },
  /* 64 */ { k: "researchers had a stranger", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const a = ramp(u, 0.3, d, E.linear); grey(x, { x: lerp(1500, 1260, a), y: 900, flip: true, pose: pose({ lean: 22 * a, armR: [40, 20], armL: [30, 20] }) }); dog(x, { x: 900, y: 900, s: 0.9, sit: 1, rim: WARM, ear: 0.15, eyes: "whale", tail: -6, look: -0.1 }); }), p: [["A STRANGER APPROACHED", 960, 160, "approach", TEAL], ["IN A THREATENING WAY", 960, 270, "threatening", RED]] },
  /* 65 */ { k: "dogs' heart rates rose", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { divider(x); const b = wk(u, i, "less"); dog(x, { x: 520, y: 900, s: 0.75, sit: 1, rim: WARM, ear: 0.15, eyes: "whale", tail: -6 }); heart(x, 520, 420, 0.7 + 0.12 * Math.abs(Math.sin(t * 9)), "#e34a4a"); alpha(x, b, () => { owner(x, { x: 1200, y: 900, s: 0.85 }); dog(x, { x: 1460, y: 900, s: 0.75, sit: 1, flip: true, rim: WARM, ear: 0.4, eyes: "dot", tail: 6 }); heart(x, 1460, 420, 0.7 + 0.05 * Math.abs(Math.sin(t * 5)), "#e34a4a"); }); }), p: [["HEART RATES ROSE", 520, 200, "heart", RED], ["LESS WITH THEIR OWNER THERE", 1360, 200, "less", GOLD]] },
  /* 66 */ { k: "your presence helps make", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 900, 640, 360, GOLD, 0.35); owner(x, { x: 760, y: 900 }); sd(x, t, { x: 980, eyes: "dot", ear: 0.5, look: 0.5, tail: 10 }); }), kt: [["YOUR PRESENCE HELPS", 960, 220, "presence", { col: GOLD }]], p: [["MAKE IT COUNT", 960, 880, "count", TEAL]] },
  /* 67 */ { k: "the fix is one", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 300, GOLD, 0.25); bubble(x, 960, 560, 520, 170, ramp(u, 0.3, 0.7, E.out), () => text(x, "\" … \"", 0, 22, { size: 70, weight: 800, fill: "#2b2f3a", align: "center" })); }), p: [["THE FIX", 960, 160, "fix", GOLD]], kt: [["ONE SENTENCE", 960, 900, "sentence"]] },
  /* 68 */ { k: "step between them put", f: (x, t, u, d, i) => walkScene(x, t, u, d, { ox: lerp(600, 1080, ramp(u, wordTime(i, "step"), wordTime(i, "step") + 1, E.inOut)), dx: 820, lx: 2400, dflip: false, dog: { ear: 0.4, tail: 4 }, deyes: "dot", extra: (x) => { grey(x, { x: 1500, y: FLOOR, flip: true }); if (wk(u, i, "calm") > 0.5) owner(x, { x: 1080, y: FLOOR, pose: CALM, flip: false }); } }), p: [["STEP BETWEEN THEM", 960, 160, "step", GOLD], ["A CALM HAND", 960, 270, "calm", TEAL]] },
  /* 69 */ { k: "and say we're working", f: (x, t, u, d, i) => st(x, t, u, d, { cam: { cx: 1100, cy: 560, s0: 1.08 }, extra: (x) => { dog(x, { x: 820, y: FLOOR, s: 0.8, sit: 1, ear: 0.5, eyes: "dot", tail: 8, rim: WARM }); owner(x, { x: 1080, y: FLOOR, pose: CALM }); grey(x, { x: 1560, y: FLOOR, flip: true, pose: wk(u, i, "thank") > 0.5 ? WAVE : STAND }); bubble(x, 1130, 300, 760, 150, ramp(u, 0.2, 0.6, E.out), () => text(x, "\"WE'RE WORKING ON SPACE TODAY\"", 0, 16, { size: 40, weight: 800, fill: "#2b2f3a", align: "center" })); } }), p: [["THANK YOU", 1560, 160, "thank", TEAL]] },
  /* 70 */ { k: "you're not being rude", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 900, 640, 360, GOLD, 0.35); owner(x, { x: 700, y: 900, pose: KNEEL }); sd(x, t, { x: 1000, eyes: "happy", look: 0.4, tail: wag(t, 1) }); }), p: [["NOT BEING RUDE", 960, 160, "rude", TEAL]], kt: [["YOU'VE GOT THIS", 960, 960, "got", { col: GOLD }]] },
  /* 71 */ { k: "if this is changing", f: (x, t, u, d) => SUBS(x, t, u, d), p: [["SUBSCRIBE", 1320, 300, "subscribe", RED]] },
  /* 72 */ { k: "there's more like this", f: (x, t, u, d) => SUBS(x, t, u, d), p: [["MORE LIKE THIS EVERY WEEK", 1320, 300, "more", GOLD]] },
  // 6 · #4 FORCING THE SCARY THING
  /* 73 */ { k: "number four forcing the", f: (x, t, u, d) => numCard(x, t, u, d, 4, "FORCING THE SCARY THING"), s: [["chime", 0.1, -20]] },
  /* 74 */ { k: "your dog plants their", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { signDoor(x, 1460, "VET"); owner(x, { x: 1160, y: 900, pose: pose({ lean: -8, armR: [60, 30] }), flip: true }); dog(x, { x: 720, y: 900, s: 0.85, sit: 0, rim: WARM, ear: 0.1, eyes: "whale", tail: -12, head: -10, look: -0.1 }); leashLine(x, 1065, 648, 806, 728, 10); }), p: [["PLANTS THEIR FEET", 720, 160, "plants", ICE]] },
  /* 75 */ { k: "or backs away from", f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 960, cy: 600, s0: 1.1 }, dog: null, extra: (x) => { vacuum(x, 1380); const b = ramp(u, 0.2, d, E.out); dog(x, { x: lerp(900, 640, b), y: FLOOR, s: 0.8, walk: b < 0.95 ? -t * 14 : undefined, ear: 0.05, eyes: "whale", tail: -14, head: -6, rim: WARM }); } }), kt: [["THE VACUUM", 960, 220, "vacuum", { col: ICE }]] },
  /* 76 */ { k: "so you pull them", f: (x, t, u, d, i) => living(x, t, u, d, { cam: { cx: 960, cy: 600, s0: 1.1 }, dog: null, extra: (x) => { vacuum(x, 1440); const p = ramp(u, 0, d); owner(x, { x: 1180, y: FLOOR, pose: pose({ lean: -10, armR: [60, 30] }), flip: true }); dog(x, { x: lerp(700, 820, p), y: FLOOR, s: 0.8, ear: 0.05, eyes: "whale", tail: -14, head: -10, rim: WARM }); leashLine(x, 1085, 618, lerp(786, 906, p), 706, 6); sayWord(x, 1180, 300, "SEE, IT'S FINE", wk(u, i, "see")); } }), p: [["YOU PULL THEM FORWARD", 600, 160, "pull", RED]] },
  /* 77 */ { k: "the american veterinary society", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { vacuum(x, 1300, 900, 0.8); dog(x, { x: 800, y: 900, s: 0.8, rim: WARM, ear: 0.05, eyes: "whale", tail: -14, head: -10 }); }), kt: [["AMERICAN VETERINARY SOCIETY OF ANIMAL BEHAVIOR", 960, 220, 0.1, { study: true }]], p: [["FORCED EXPOSURE", 960, 900, "forced", RED]] },
  /* 78 */ { k: "called flooding among the", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { studyCard(x, 960, 560, "CALLED", "FLOODING", null, 1, 760, 360); crossOut(x, 960, 560, 260, wk(u, i, "avoid")); }), p: [["A METHOD TO AVOID", 960, 900, "avoid", RED]] },
  /* 79 */ { k: "dogs should feel safe", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 360, GOLD, 0.35); sd(x, t, { x: 960, flip: false, eyes: "dot", ear: 0.5, tail: 10 }); alpha(x, wk(u, i, "say"), () => sayWord(x, 1300, 420, "NO", 1)); }), p: [["FEEL SAFE", 960, 160, "safe", GOLD], ["ABLE TO SAY NO", 960, 270, "say", TEAL]] },
  /* 80 */ { k: "because pushing past fear", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { stormIcon(x, t, 960, 360); dog(x, { x: 960, y: 900, s: lerp(1, 0.8, ramp(u, 0, d)), lie: 1, chin: 1, rim: WARM, ear: 0.05, eyes: "whale", tail: -8 }); }), p: [["ANXIETY", 560, 600, "anxiety", ICE], ["AVOIDANCE", 1360, 600, "avoidance", ICE]] },
  /* 81 */ { k: "even at the vet", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => iconPop(x, ramp(u, 0.1, d), 960, 600, () => iconVet(x, 0, 0))), kt: [["TEXAS TECH|2025", 960, 220, "2025", { study: true }]] },
  /* 82 */ { k: "restrictive restraints and tools", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { rect(x, 620, 700, 680, 40, "#c9ced6", 12); rect(x, 660, 740, 24, 160, "#9aa3b0"); rect(x, 1236, 740, 24, 160, "#9aa3b0"); dog(x, { x: 960, y: 700, s: 0.75, sit: 1, rim: WARM, ear: 0.1, eyes: "whale", tail: -8 }); }), p: [["RESTRICTIVE RESTRAINTS AND TOOLS", 960, 160, "restrictive", RED], ["RESPONDED BADLY", 960, 900, "routine", ICE]] },
  /* 83 */ { k: "the fix let your", f: (x, t, u, d) => st(x, t, u, d, { cam: { cx: 960, cy: 560, s0: 1.05 }, extra: (x) => { const w = ramp(u, 0, d, E.linear); dog(x, { x: lerp(900, 1100, w), y: FLOOR, s: 0.8, walk: t * 14, ear: 0.5, eyes: "dot", tail: 10, rim: WARM }); owner(x, { x: lerp(560, 760, w), y: FLOOR, pose: pose({ ...walk(t * 5), armR: LEASH_ARM }) }); leashLine(x, lerp(663, 863, w), 618, lerp(977, 1177, w), 706, 70); } }), p: [["THE FIX", 960, 160, "fix", GOLD]], kt: [["LET YOUR DOG SET THE PACE", 960, 960, "pace", { col: GOLD, size: 76 }]] },
  /* 84 */ { k: "start at a distance", f: (x, t, u, d, i) => living(x, t, u, d, { cam: { cx: 960, cy: 600, s0: 1.05 }, dog: null, extra: (x) => { vacuum(x, 1560, FLOOR, 0.8); owner(x, { x: 340, y: FLOOR, pose: KNEEL }); dog(x, { x: 620, y: FLOOR, s: 0.75, sit: 1, ear: 0.5, eyes: "dot", tail: 8, look: 0.2, rim: WARM }); alpha(x, wk(u, i, "distance"), () => { arrowTo(x, 760, 500, 1440, 500, 1, TEAL); arrowTo(x, 1440, 500, 760, 500, 1, TEAL); }); } }), p: [["START AT A DISTANCE", 960, 160, "distance", TEAL], ["WHERE THEY'RE STILL CALM", 960, 270, "calm", GOLD]] },
  /* 85 */ { k: "reward them there and", f: (x, t, u, d, i) => living(x, t, u, d, { cam: { cx: 960, cy: 600, s0: 1.05 }, dog: null, extra: (x) => { vacuum(x, 1560, FLOOR, 0.8); const c = ramp(u, wordTime(i, "closer"), wordTime(i, "closer") + 1.4, E.inOut); owner(x, { x: lerp(340, 640, c), y: FLOOR, pose: KNEEL }); if (u < wordTime(i, "move")) treat(x, 560, 760); dog(x, { x: lerp(620, 920, c), y: FLOOR, s: 0.75, sit: c < 0.05 || c > 0.95 ? 1 : 0, walk: c > 0.05 && c < 0.95 ? t * 18 : undefined, ear: 0.6, eyes: "happy", tail: wag(t, 0.8), rim: WARM }); } }), p: [["REWARD THEM THERE", 960, 160, "reward", GOLD], ["CLOSER ONLY WHEN THEY CHOOSE", 960, 270, "choose", TEAL]] },
  /* 86 */ { k: "at the vet ask", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 700, 360, GOLD, 0.3); vet(x, { x: 1240, y: 900, flip: true, pose: KNEEL }); alpha(x, wk(u, i, "treats"), () => { treat(x, 1080, 860); treat(x, 1010, 880); }); sd(x, t, { x: 880, flip: false, eyes: "happy", ear: 0.6, tail: wag(t, 0.8), look: 0.2 }); alpha(x, wk(u, i, "table"), () => { rect(x, 300, 560, 300, 26, "#c9ced6", 10); crossOut(x, 450, 640, 120, ramp(u, wordTime(i, "table") + 0.1, wordTime(i, "table") + 0.5)); }); }), p: [["A LOW-STRESS EXAM", 960, 160, "low", GOLD], ["TREATS AND THE FLOOR", 960, 270, "floor", TEAL]], b2: "floor", b2c: [900, 640] },
  // 7 · #3 SCOLDING TOO LATE
  /* 87 */ { k: "number three scolding too", f: (x, t, u, d) => numCard(x, t, u, d, 3, "SCOLDING TOO LATE"), s: [["chime", 0.1, -20]] },
  /* 88 */ { k: "you come home and", f: (x, t, u, d, i) => living(x, t, u, d, { cam: { cx: 960, cy: 600, s0: 1.08 }, dog: null, extra: (x) => { owner(x, { x: 1500, y: FLOOR, flip: true, face: { mouth: "o" } }); cushion(x, 900, FLOOR, 1); } }), kt: [["A CHEWED CUSHION", 760, 220, "chewed", { col: RED }]] },
  /* 89 */ { k: "you point at it", f: (x, t, u, d, i) => living(x, t, u, d, { cam: { cx: 960, cy: 600, s0: 1.08 }, dog: null, extra: (x) => { owner(x, { x: 1300, y: FLOOR, flip: true, pose: SCOLD, face: { mouth: "flat" } }); cushion(x, 900, FLOOR, 1); dog(x, { x: 560, y: FLOOR, s: 0.8, sit: 1, ear: 0.1, eyes: "sad", tail: -6, head: -10, rim: WARM }); wavesL(x, 1210, 360, u, RED, wk(u, i, "have")); } }), p: [["YOU LET YOUR DOG HAVE IT", 960, 160, "have", RED]] },
  /* 90 */ { k: "and they look so", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 700, 320, ICE, 0.2); dog(x, { x: 960, y: 900, s: 1.15, sit: 1, rim: WARM, ear: 0.05, eyes: "sad", tail: -8, head: -14, look: -0.3 }); }), kt: [["SO GUILTY", 960, 220, "guilty", { col: ICE }]] },
  /* 91 */ { k: "head low", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 960, y: 900, s: 1.15, sit: 1, rim: WARM, ear: 0.05, eyes: "sad", tail: -8, head: -14, look: -0.3 }); }), p: [["HEAD LOW", 520, 300, "head", ICE], ["EARS BACK", 960, 160, "ears", ICE], ["EYES DOWN", 1400, 300, "down", ICE]] },
  /* 92 */ { k: "but in a 2009", f: (x, t, u, d) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), kt: [["BARNARD COLLEGE|2009", 960, 220, "2009", { study: true }]] },
  /* 93 */ { k: "owners told their dogs", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const l = ramp(u, wordTime(i, "left"), wordTime(i, "left") + 1.2, E.in); grey(x, { x: lerp(700, 200, l), y: 900, pose: l > 0 ? pose(walk(t * 8)) : POINT, flip: l > 0 }); treat(x, 960, 880); sd(x, t, { x: 1180, ear: 0.5, look: 0.2, tail: 6 }); }), p: [["DON'T EAT THE TREAT", 960, 160, "not", TEAL], ["THEN LEFT THE ROOM", 960, 270, "left", GOLD]] },
  /* 94 */ { k: "sometimes the owners were", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { grey(x, { x: 640, y: 900 }); thought(x, 640, 300, "ATE IT", wk(u, i, "eaten")); treat(x, 960, 880); sd(x, t, { x: 1180, ear: 0.5, look: 0.2, tail: 6 }); tick(x, 960, 760, 1, "#3cc47c", wk(u, i, "hadn't")); }), p: [["WHEN IT HADN'T", 1200, 160, "hadn't", GOLD]] },
  /* 95 */ { k: "the guilty look showed", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { grey(x, { x: 680, y: 900, pose: SCOLD }); soundWave(x, 800, 380, u, RED, wk(u, i, "scolded")); sd(x, t, { x: 1160, ear: 0.05, eyes: "sad", tail: -8, head: -14, look: -0.3 }); }), p: [["WHEN OWNERS SCOLDED", 960, 160, "guilty", RED]] },
  /* 96 */ { k: "and it was even", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { treat(x, 860, 880); tick(x, 860, 760, 1, "#3cc47c", 1); sd(x, t, { x: 1120, ear: 0.05, eyes: "sad", tail: -8, head: -14, look: -0.3 }); }), p: [["EVEN STRONGER", 960, 160, "stronger", GOLD], ["IN DOGS WHO HAD OBEYED", 960, 270, "obeyed", TEAL]] },
  /* 97 */ { k: "that look isn't a", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 960, y: 900, s: 1.1, sit: 1, rim: WARM, ear: 0.05, eyes: "sad", tail: -8, head: -14, look: -0.3 }); }), p: [["NOT A CONFESSION", 960, 160, "confession", RED]], kt: [["A REACTION TO YOU", 960, 960, "reaction", { col: GOLD, size: 84 }]] },
  /* 98 */ { k: "what your dog may", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { clockFace(x, 1340, 500, 150, 2 + 4 * ramp(u, 0, d), 0); sd(x, t, { x: 760, flip: false, ear: 0.3, eyes: "dot", tail: 2 }); }), p: [["A SCOLDING HOURS LATER", 960, 160, "hours", TEAL]] },
  /* 99 */ { k: "you coming home or", f: (x, t, u, d, i) => homeDoor(x, t, u, d, { door: ramp(u, 0, 0.8), ox: 1360, opose: wk(u, i, "voice") > 0.5 ? SCOLD : STAND, dog: { x: 760, sit: 0, lie: 1, chin: 1, eyes: "whale", ear: 0.05, tail: -10, mouth: "closed", flip: false }, extra: (x) => wavesL(x, 1270, 360, u, RED, wk(u, i, "sharp")) }), p: [["YOU COMING HOME", 760, 160, "coming", TEAL], ["MEANS TROUBLE", 760, 270, "trouble", RED]] },
  /* 100 */ { k: "the fix if you", f: (x, t, u, d, i) => living(x, t, u, d, { cam: { cx: 960, cy: 600, s0: 1.08 }, dog: null, extra: (x) => { const c = ramp(u, wordTime(i, "clean"), d); owner(x, { x: 1060, y: FLOOR, flip: true, pose: KNEEL, face: { mouth: "flat" } }); cushion(x, 880, FLOOR, 1 - c); sd(x, t, { x: 520, flip: false, ear: 0.5, eyes: "dot", tail: 6, y: FLOOR }); } }), p: [["THE FIX", 960, 160, "fix", GOLD], ["CLEAN IT UP QUIETLY", 960, 270, "clean", TEAL]] },
  /* 101 */ { k: "and set the room", f: (x, t, u, d, i) => hall(x, t, u, d, { set: { door: 1 - wk(u, i, "can't") }, cam: { cx: 960, cy: 580, s0: 1.08 }, dog: null, extra: (x) => { cushion(x, 1400, FLOOR, 0); owner(x, { x: 1060, y: FLOOR, flip: true, pose: PUSH }); } }), p: [["SET THE ROOM UP", 960, 160, "set", GOLD]] },
  /* 102 */ { k: "close the door offer", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 700, 340, GOLD, 0.3); rope(x, 1080, 860, 0.9); dog(x, { x: 900, y: 900, s: 0.95, lie: 1, chin: 0, rim: WARM, ear: 0.6, eyes: "happy", tail: wag(t, 0.8), head: 10 }); }), p: [["CLOSE THE DOOR", 960, 160, "close", TEAL]], kt: [["SOMETHING BETTER TO CHEW", 960, 960, "better", { col: GOLD, size: 76 }]] },
  // 8 · #2 THE HUG
  /* 103 */ { k: "number two the hug", f: (x, t, u, d) => numCard(x, t, u, d, 2, "THE HUG"), s: [["chime", 0.1, -20]] },
  /* 104 */ { k: "psychologist stanley", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => photoWall(x, u - wordTime(i, "250") + 0.3, 960, 560)), kt: [["STANLEY COREN", 960, 200, 0.2, { study: true }]], p: [["250 PHOTOS OF HUGS", 960, 900, "250", GOLD]], b2: "online" },
  /* 105 */ { k: "in about 82%", f: (x, t, u, d) => vd(x, t, u, d, (x) => pctCard(x, 960, 560, "AT LEAST ONE SIGN OF STRESS", "ABOUT 82%", ramp(u, 0.05, 0.4))) },
  /* 106 */ { k: "like ears pinned back", f: (x, t, u, d, i) => hugHall(x, t, u, d, { cam: { cx: 900, cy: 600, s0: 1.6, s1: 1.66 }, face: { eyes: "closed" }, dog: { ear: 0.05 + 0.3 * (1 - wk(u, i, "ears")), look: wk(u, i, "turned") > 0.5 ? -0.5 : 0, head: wk(u, i, "turned") > 0.5 ? -10 : 0, eyes: wk(u, i, "whites") > 0.5 ? "whale" : "dot", tail: -6 } }), p: [["EARS PINNED BACK", 600, 160, "ears", ICE], ["A TURNED HEAD", 600, 270, "turned", ICE], ["WHITES OF THE EYES", 1320, 160, "whites", ICE]] },
  /* 107 */ { k: "only about 8", f: (x, t, u, d) => vd(x, t, u, d, (x) => pctCard(x, 960, 560, "LOOKED RELAXED", "ABOUT 8%", ramp(u, 0.05, 0.4))) },
  /* 108 */ { k: "that's an informal look", f: (x, t, u, d) => vd(x, t, u, d, (x) => photoWall(x, 9, 960, 560)), p: [["AN INFORMAL LOOK AT PHOTOS", 960, 160, "informal", TEAL], ["NOT A PEER-REVIEWED STUDY", 960, 900, "peer", GOLD]] },
  /* 109 */ { k: "and some dogs do", f: (x, t, u, d) => hugHall(x, t, u, d, { cam: { cx: 960, cy: 620, s0: 1.3 }, face: { eyes: "closed" }, dog: { eyes: "happy", ear: 0.6, tail: wag(t, 1), mouth: "pant" }, extra: (x) => praise(x, u, 960, 360, 1) }), kt: [["SOME DOGS DO ENJOY HUGS", 960, 960, "enjoy", { col: GOLD, size: 80 }]] },
  /* 110 */ { k: "but veterinary behavior teams", f: (x, t, u, d) => vd(x, t, u, d, (x) => { iconPop(x, ramp(u, 0.1, d), 960, 560, () => iconVet(x, 0, 0)); }), p: [["VETERINARY BEHAVIOR TEAMS", 960, 160, "veterinary", TEAL], ["SIMILAR ADVICE", 960, 880, "similar", GOLD]] },
  /* 111 */ { k: "don't grab hug or", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 820, y: 900, pose: LEANIN }); sd(x, t, { x: 1080, ear: 0.1, eyes: "whale", tail: -6, head: -8 }); alpha(x, wk(u, i, "hand"), () => crossOut(x, 980, 520, 200, ramp(u, wordTime(i, "hand") + 0.2, wordTime(i, "hand") + 0.6))); }), p: [["DON'T GRAB", 520, 160, "grab", RED], ["HUG", 960, 160, "hug", RED], ["LEAN OVER", 1400, 160, "lean", RED], ["A HAND ON TOP OF THEIR HEAD", 960, 900, "hand", RED]] },
  /* 112 */ { k: "it takes away their", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 820, y: 900, pose: LEANIN }); sd(x, t, { x: 1080, ear: 0.1, eyes: "whale", tail: -6, head: -8 }); alpha(x, wk(u, i, "step"), () => { arrowTo(x, 1220, 560, 1560, 560, 1, TEAL); crossOut(x, 1390, 560, 90, ramp(u, wordTime(i, "step") + 0.3, wordTime(i, "step") + 0.7)); }); }), kt: [["NO CHANCE TO STEP AWAY", 960, 220, "chance", { col: ICE, size: 80 }]] },
  /* 113 */ { k: "your dog can't say", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { sd(x, t, { x: 900, flip: false, ear: 0.2, eyes: "dot", tail: 0 }); sayWord(x, 1260, 420, "THAT'S ENOUGH", wk(u, i, "enough")); crossOut(x, 1260, 420, 200, ramp(u, wordTime(i, "enough") + 0.4, wordTime(i, "enough") + 0.8)); }), p: [["YOUR DOG CAN'T SAY", 960, 160, "can't", TEAL]] },
  /* 114 */ { k: "they can only show", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => signalTrio(x, t, [ramp(u, 0.2, 0.5), ramp(u, 0.6, 0.9), ramp(u, 1, 1.3)])), p: [["THEY CAN ONLY SHOW YOU", 960, 160, "show", TEAL]], kt: [["THE SIGNALS ARE QUIET", 960, 960, "quiet", { col: ICE, size: 80 }]] },
  /* 115 */ { k: "the fix let your", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 360, GOLD, 0.35); owner(x, { x: 700, y: 900, pose: FLOORLEGS }); sd(x, t, { x: 1080, eyes: "dot", ear: 0.5, look: 0.3, tail: 10 }); }), p: [["THE FIX", 960, 160, "fix", GOLD]], kt: [["LET YOUR DOG CHOOSE", 960, 960, "choose", { col: GOLD }]] },
  /* 116 */ { k: "sit beside them scratch", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const p = wk(u, i, "pause"); owner(x, { x: 760, y: 900, pose: p > 0.5 ? FLOORLEGS : pose({ ...FLOORLEGS, armR: [100 + 8 * Math.sin(t * 14), 20] }) }); sd(x, t, { x: 1000, eyes: p > 0.5 ? "dot" : "happy", ear: 0.6, look: 0.3, tail: wag(t, 0.6) }); }), p: [["SIT BESIDE THEM", 960, 160, "sit", TEAL], ["CHEST OR SHOULDER", 960, 270, "chest", GOLD], ["THEN PAUSE", 960, 900, "pause", TEAL]] },
  /* 117 */ { k: "if they lean in", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 880, 640, 340, GOLD, 0.35); owner(x, { x: 760, y: 900, pose: pose({ ...FLOORLEGS, armR: [100 + 8 * Math.sin(t * 14), 20] }) }); at(x, 960, 900, -8 * wk(u, i, "lean"), 1, 1, () => sd(x, t, { x: 0, y: 0, eyes: "closed", ear: 0.6, look: 0.3, tail: wag(t, 0.6) })); }), p: [["THEY LEAN IN", 960, 160, "lean", GOLD], ["KEEP GOING", 960, 270, "keep", TEAL]] },
  /* 118 */ { k: "if they step away", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const s = ramp(u, wordTime(i, "step"), wordTime(i, "step") + 1.2, E.inOut); owner(x, { x: 760, y: 900, pose: FLOORLEGS }); dog(x, { x: lerp(1000, 1400, s), y: 900, s: 0.85, sit: s > 0.95 ? 1 : 0, walk: s > 0 && s < 0.95 ? t * 18 : undefined, flip: s > 0.95, eyes: "dot", ear: 0.5, tail: 8, rim: WARM }); }), p: [["THEY STEP AWAY", 960, 160, "step", TEAL], ["LET THEM", 960, 270, "let", GOLD]] },
  /* 119 */ { k: "the moment your hands", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 900, 640, 380, GOLD, 0.4); owner(x, { x: 760, y: 900, pose: FLOORLEGS }); sd(x, t, { x: 1040, eyes: "happy", ear: 0.7, look: 0.3, tail: wag(t, 1) }); praise(x, u, 900, 420, wk(u, i, "yes")); }), p: [["YOUR HANDS RESPECT A NO", 960, 160, "respect", TEAL]], kt: [["YOUR YES MEANS SOMETHING", 960, 960, "yes", { col: GOLD, size: 80 }]] },
  // 9 · #1 YELLING AND HARSH CORRECTIONS
  /* 120 */ { k: "number one yelling and", f: (x, t, u, d) => numCard(x, t, u, d, 1, "YELLING AND HARSH CORRECTIONS"), s: [["chime", 0.1, -20]] },
  /* 121 */ { k: "this is the most", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 360, GOLD, 0.3); owner(x, { x: 760, y: 900 }); sd(x, t, { x: 1080, look: 0.5, ear: 0.5, eyes: "dot", tail: 8 }); }), kt: [["THE MOST IMPORTANT ONE", 960, 220, "important", { col: GOLD, size: 84 }]], p: [["HOW YOUR DOG FEELS ABOUT YOU", 960, 900, "feels", TEAL]] },
  /* 122 */ { k: "you're frustrated", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 960, y: 900, pose: pose({ armR: [20, 60], armL: [20, 60], lean: 4 }), face: { mouth: "flat" } }); stormIcon(x, t, 960, 230); }), kt: [["FRUSTRATED", 960, 960, 0.1, { col: RED }]] },
  /* 123 */ { k: "your dog pulls on", f: (x, t, u, d, i) => wk(u, i, "ignores") < 0.5 ? walkScene(x, t, u, d, { ox: 600, dx: 1080, lx: 2400, taut: true, olean: 14, dog: { walk: t * 30, head: 8, ear: 0.8 }, deyes: "happy" }) : homeDoor(x, t, u, d, { ox: 1360, dog: { x: 760, flip: false, eyes: "dot", ear: 0.8, look: -0.6, tail: wag(t, 1) } }), p: [["PULLS ON THE LEASH", 960, 160, "pulls", TEAL], ["IGNORES YOU AT THE DOOR", 960, 270, "ignores", TEAL]] },
  /* 124 */ { k: "so you yell or", f: (x, t, u, d, i) => walkScene(x, t, u, d, { ox: 600, dx: 980, lx: 2400, taut: wk(u, i, "snap") > 0.5, olean: -14 * wk(u, i, "snap"), deyes: "whale", dog: { ear: 0.05, tail: -12, head: -8 }, extra: (x) => soundWave(x, 720, 300, u, RED, wk(u, i, "yell")) }), p: [["YOU YELL", 600, 160, "yell", RED], ["SNAP THE LEASH", 1000, 270, "snap", RED]] },
  /* 125 */ { k: "and it seems to", f: (x, t, u, d) => walkScene(x, t, u, d, { ox: 600, dx: 980, lx: 2400, deyes: "sad", dog: { sit: 1, ear: 0.05, tail: -8, head: -10 } }), p: [["IT SEEMS TO WORK", 960, 160, "seems", TEAL], ["THE BEHAVIOR STOPS", 960, 270, "stops", ICE]] },
  /* 126 */ { k: "in a 2020 study", f: (x, t, u, d) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), kt: [["PLOS ONE|2020", 960, 220, "2020", { study: true }]] },
  /* 127 */ { k: "researchers at the university", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { [560, 960, 1360].forEach((cx, j) => alpha(x, ramp(u, wordTime(i, "training") + j * 0.15, wordTime(i, "training") + 0.3 + j * 0.15), () => house(x, cx, 860, 0.9))); alpha(x, wk(u, i, "92"), () => dogRow(x, 8, 960, 500, 8, 1)); }), kt: [["UNIVERSITY OF PORTO", 960, 200, 0.2, { study: true }]], p: [["92 PET DOGS", 960, 330, "92", GOLD], ["DIFFERENT TRAINING SCHOOLS", 960, 960, "training", TEAL]], b2: "92", b2c: [960, 520] },
  /* 128 */ { k: "at the schools that", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { grey(x, { x: 700, y: 900, pose: wk(u, i, "yelling") > 0.5 ? SCOLD : pose({ lean: -12, armR: [60, 30] }) }); dog(x, { x: 1100, y: 900, s: 0.85, flip: true, sit: wk(u, i, "physical") > 0.5 ? 1 : 0, ear: 0.05, eyes: "whale", tail: -12, head: -8, rim: WARM }); leashLine(x, 803, 648, 1018, 728, 4); soundWave(x, 820, 380, u, RED, wk(u, i, "yelling")); }), p: [["LEASH JERKS", 960, 160, "leash", RED], ["PHYSICAL MANIPULATION", 960, 270, "physical", RED], ["YELLING", 960, 900, "yelling", RED]] },
  /* 129 */ { k: "dogs showed more stress", f: (x, t, u, d) => vd(x, t, u, d, (x) => dog(x, { x: 960, y: 900, s: 1.1, rim: WARM, ...TENSE(t) })), kt: [["MORE STRESS BEHAVIORS", 960, 220, "stress", { col: ICE, size: 84 }]] },
  /* 130 */ { k: "a bigger rise in", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { molecule(x, 700, 540, 3, t * 10); level(x, 1260, 820, 460, lerp(0.3, 0.85, wk(u, i, "rise")), RED); }), p: [["A BIGGER RISE", 960, 160, "rise", RED]], kt: [["CORTISOL", 960, 960, "cortisol", { col: GOLD }]] },
  /* 131 */ { k: "and a more pessimistic", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { bowl(x, 960, 760, 0); qMark(x, 960, 520, wk(u, i, "ambiguous")); dog(x, { x: 620, y: 900, s: 0.9, sit: 1, rim: WARM, ear: 0.1, eyes: "sad", tail: -6 }); }), p: [["MORE PESSIMISTIC", 960, 160, "pessimistic", ICE], ["AMBIGUOUS SITUATIONS", 1300, 900, "ambiguous", TEAL]] },
  /* 132 */ { k: "it was an observational", f: (x, t, u, d) => vd(x, t, u, d, (x) => { journal(x, 960, 600, 1); }), p: [["AN OBSERVATIONAL STUDY", 960, 200, "observational", TEAL]] },
  /* 133 */ { k: "but it points the", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { arrowTo(x, 500, 560, 1420, 560, ramp(u, 0.2, 1.2), GOLD); journal(x, 400, 560, 1); iconVet(x, 1540, 560); }), kt: [["AMERICAN VETERINARY SOCIETY OF ANIMAL BEHAVIOR", 960, 880, "american", { study: true }]], p: [["POINTS THE SAME WAY", 960, 200, "points", GOLD]] },
  /* 134 */ { k: "which says there's no", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { studyCard(x, 960, 560, "NO EVIDENCE", null, "THAT AVERSIVE METHODS ARE NEEDED", wk(u, i, "evidence"), 960, 380); }) },
  /* 135 */ { k: "one loud day won't", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 700, y: 900, pose: KNEEL }); sd(x, t, { x: 1000, eyes: "dot", look: 0.3, tail: 8 }); heart(x, 860, 380, 0.8, "#e34a4a"); }), p: [["ONE LOUD DAY", 960, 160, "loud", TEAL], ["EVERYONE YELLS SOMETIMES", 960, 900, "everyone", GOLD]] },
  /* 136 */ { k: "a pattern can wear", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { crackHeart(x, 960, 540, 2, ramp(u, 0.3, d)); [0, 1, 2].forEach((j) => soundWave(x, 520, 540, u + j, RED, ramp(u, j * 0.4, j * 0.4 + 0.3))); }), kt: [["A PATTERN WEARS IT DOWN", 960, 900, "pattern", { col: RED, size: 80 }]] },
  /* 137 */ { k: "the fix tell your", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 700, y: 900, pose: POINT }); sd(x, t, { x: 1080, eyes: "happy", look: 0.3, tail: wag(t, 0.6) }); }), p: [["THE FIX", 960, 160, "fix", GOLD], ["TELL THEM WHAT TO DO", 960, 270, "tell", TEAL]] },
  /* 138 */ { k: "reward the sit at", f: (x, t, u, d, i) => wk(u, i, "loose") < 0.5 ? homeDoor(x, t, u, d, { ox: 1360, opose: REACH, dog: { x: 1080, sit: 1, flip: false, eyes: "happy", tail: wag(t, 1) }, extra: (x) => treat(x, 1200, 700) }) : walkScene(x, t, u, d, { ox: 600, dx: 1000, lx: 2400, owalk: true, dwalk: true, happy: true, deyes: "happy" }), p: [["REWARD THE SIT", 960, 160, "reward", GOLD], ["THE LOOSE LEASH", 960, 270, "loose", TEAL]] },
  /* 139 */ { k: "when you feel your", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 960, y: 900, face: { eyes: wk(u, i, "breathe") > 0.5 ? "closed" : "dot", mouth: "flat" } }); breath(x, 1010, 330, ramp(u, wordTime(i, "breathe"), wordTime(i, "breathe") + 1.4)); alpha(x, 1 - wk(u, i, "stop"), () => stormIcon(x, t, 960, 230)); }), p: [["STOP", 560, 300, "stop", RED], ["BREATHE", 960, 160, "breathe", TEAL], ["LOWER YOUR VOICE", 1360, 300, "lower", GOLD]], b2: "lower", b2c: [960, 480] },
  /* 140 */ { k: "if your dog already", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const h = wk(u, i, "certified"); if (h < 0.5) { owner(x, { x: 700, y: 900, pose: pose({ armR: [60, 30] }) }); dog(x, { x: 1060, y: 900, s: 0.85, flip: true, sit: 1, rim: WARM, ear: 0.05, eyes: "whale", tail: -10, head: -10 }); } else { glow(x, 960, 640, 360, GOLD, 0.3); owner(x, { x: 560, y: 900 }); grey(x, { x: 1300, y: 900, flip: true, pose: KNEEL }); sd(x, t, { x: 960, flip: false, eyes: "dot", look: 0.3, ear: 0.5, tail: 8 }); } }), p: [["FLINCHES WHEN YOU GET ANGRY", 960, 160, "flinches", ICE], ["A CERTIFIED TRAINER CAN HELP", 960, 270, "certified", GOLD]], b2: "certified", b2c: [960, 600] },
  // 10 · CLOSE: back to the door
  /* 141 */ { k: "so come back to", f: (x, t, u, d) => homeDoor(x, t, u, d, { bag: true, dog: { x: 980, tail: wag(t, 1.4) } }), p: [["BACK TO THAT MOMENT AT THE DOOR", 760, 160, "moment", TEAL]] },
  /* 142 */ { k: "you can still give", f: (x, t, u, d) => homeDoor(x, t, u, d, { opose: KNEEL, dog: { x: 980, tail: wag(t, 1.4) } }), kt: [["A WARM WELCOME", 760, 220, "warm", { col: GOLD }]] },
  /* 143 */ { k: "crouch down let your", f: (x, t, u, d, i) => homeDoor(x, t, u, d, { opose: KNEEL, dog: { x: lerp(700, 1080, ramp(u, wordTime(i, "come"), d)), walk: u > wordTime(i, "come") ? t * 18 : undefined, tail: wag(t, 1.4) } }), p: [["CROUCH DOWN", 760, 160, "crouch", TEAL], ["LET YOUR DOG COME TO YOU", 760, 270, "come", GOLD]] },
  // the last 20 s: the right third stays quiet for the end screen
  /* 144 */ { k: "and scratch their chest", f: (x, t, u, d) => endStage(x, (x) => { glow(x, 560, 700, 320, GOLD, 0.3); owner(x, { x: 380, y: 900, pose: pose({ ...KNEEL, armR: [80 + 8 * Math.sin(t * 14), 14] }) }); sd(x, t, { x: 640, y: 900, eyes: "happy", ear: 0.7, look: 0.3, tail: wag(t, 1) }); }), p: [["SCRATCH THEIR CHEST", 620, 200, "scratch", GOLD]] },
  /* 145 */ { k: "that's a hello your", f: (x, t, u, d) => endStage(x, (x) => { glow(x, 560, 700, 320, GOLD, 0.3); owner(x, { x: 380, y: 900, pose: KNEEL }); sd(x, t, { x: 640, y: 900, eyes: "happy", ear: 0.7, look: 0.3, tail: wag(t, 1) }); praise(x, u, 520, 420, 1); }), p: [["A HELLO YOUR DOG", 620, 200, "hello", TEAL], ["CAN SAY YES TO", 620, 310, "yes", GOLD]] },
  /* 146 */ { k: "you don't need to", f: (x, t, u, d) => endStage(x, (x) => { for (let j = 0; j < 7; j++) { const n = 7 - j, cx = 170 + (j % 4) * 220, cy = 470 + Math.floor(j / 4) * 260; alpha(x, ramp(u, 0.1 + j * 0.08, 0.4 + j * 0.08, E.out), () => { rect(x, cx - 85, cy - 105, 170, 210, "#f6efe2", 20); text(x, `#${n}`, cx, cy + 30, { size: 80, weight: 800, fill: "#2b2f3a", align: "center" }); }); } }), p: [["NOT ALL SEVEN AT ONCE", 520, 200, "seven", TEAL]] },
  /* 147 */ { k: "pick one just one", f: (x, t, u, d) => endStage(x, (x) => { for (let j = 0; j < 7; j++) { const n = 7 - j, cx = 170 + (j % 4) * 220, cy = 470 + Math.floor(j / 4) * 260, on = n === 5; alpha(x, on ? 1 : 0.35, () => { if (on) glow(x, cx, cy, 160, GOLD, 0.5); rect(x, cx - 85, cy - 105, 170, 210, on ? GOLD : "#f6efe2", 20); text(x, `#${n}`, cx, cy + 30, { size: 80, weight: 800, fill: "#2b2f3a", align: "center" }); }); } }), p: [["PICK ONE", 520, 200, "pick", GOLD], ["START THERE", 520, 1000, "start", TEAL]] },
  /* 148 */ { k: "trust is built in", f: (x, t, u, d) => endStage(x, (x) => { glow(x, 560, 700, 320, GOLD, 0.3); owner(x, { x: 380, y: FLOOR + 30, pose: FLOORLEGS }); sd(x, t, { x: 760, y: FLOOR + 30, s: 0.8, eyes: "happy", ear: 0.6, look: 0.5, tail: wag(t, 0.8) }); }), p: [["TRUST IS BUILT IN SMALL MOMENTS", 620, 200, "trust", GOLD], ["A LOT OF THEM EVERY DAY", 620, 310, "every", TEAL]] },
  /* 149 */ { k: "if there's a habit", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 330, y: 900, s: 0.9, pose: KNEEL }); sd(x, t, { x: 760, y: 900, s: 0.8, look: 0.5, eyes: "happy", tail: wag(t, 1) }); }), p: [["COMMENT A HABIT TO EXPLAIN", 620, 200, "comments", GOLD]] },
  /* 150 */ { k: "and if you want", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 300, y: 900, s: 0.9, pose: KNEEL }); sd(x, t, { x: 640, y: 900, s: 0.8, look: 0.5, eyes: "happy", tail: wag(t, 1) }); const k = ramp(u, 1.4, 1.8, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, "M 1180 650 L 1240 680 L 1180 710 Z", "#f6efe2"); }); }), p: [["LIKE", 900, 380, "another", TEAL], ["SUBSCRIBE", 900, 490, "want", RED], ["WATCH NEXT", 1000, 600, "here", GOLD]], s: [["signal", 1.6, -18]] },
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
const DUR = T.map((v, i) => (i + 1 < T.length ? T[i + 1] : END) - v);
const atOf = (i, at) => (typeof at === "number" ? at : wordTime(i, at));
const PILLS = SH.map((s, i) => (s.p || []).map(([str, px, py, at, acc]) => ({ str, px, py, at: atOf(i, at), acc })));
/** kinetic words (V25+): kt: [[TEXT, x, y, key, {col, size, study}]] — a punch-in word, or a study tag that types on */
const KT = SH.map((s, i) => (s.kt || []).map(([str, px, py, at, o]) => ({ str, px, py, at: atOf(i, at), o: o || {} })));
/** the second beat (V25+): any shot longer than 5 s gets a slow reframe partway through.
 *  b2: a key word or seconds to land it on, false to skip it (the shot already moves); b2c: [cx, cy] to push towards. */
const B2 = SH.map((s, i) => {
  if (s.b2 === false || DUR[i] <= 5) return null;
  const at = s.b2 != null ? atOf(i, s.b2) : Math.max(2.2, DUR[i] * 0.45);
  return { at, c: s.b2c || [960, 540], z: s.b2z ?? 1.07 };
});
const TAGS = ["tag-d", "tag-fs", "tag-a"];
export const CUES = [];
SH.forEach((s, i) => {
  PILLS[i].forEach((p, j) => CUES.push({ n: TAGS[(i + j) % 3], t: +(T[i] + p.at).toFixed(3), g: -10 }));
  KT[i].forEach((p) => CUES.push({ n: "tag-d", t: +(T[i] + p.at).toFixed(3), g: -12 }));
  (s.s || []).forEach(([n, at, g, dur]) => CUES.push(dur ? { n, t: +(T[i] + at).toFixed(3), g, d: dur } : { n, t: +(T[i] + at).toFixed(3), g }));
});
export const S = Object.fromEntries(T.map((v, i) => [`s${i + 1}`, v]));
/** pills / kinetic words whose key word was not found (fall back to 0.3 s) — checked by the stills script */
const has = (i, k) => WORDS.find(([w, wt]) => wt >= T[i] - 0.05 && wt < (T[i + 1] ?? END) && w.startsWith(k));
export const MISSING = SH.flatMap((s, i) => [...(s.p || []), ...(s.kt || [])].filter(([, , , k]) => typeof k === "string" && !has(i, k)).map(([str]) => `${i + 1}:${str}`));
/** what tools/precheck.mjs reads: every shot's length, labels, kinetic words and second beat */
export const META = SH.map((s, i) => ({ k: s.k, t: T[i], d: +DUR[i].toFixed(2), pills: PILLS[i], kt: KT[i], b2: B2[i], src: String(s.f) }));
const shotAt = (t) => {
  let lo = 0, hi = T.length - 1;
  while (lo < hi) {
    const m = (lo + hi + 1) >> 1;
    if (T[m] <= t) lo = m;
    else hi = m - 1;
  }
  return lo;
};
/** a kinetic word: pops in a touch large and settles, a gold underline draws under it */
const kWord = (x, str, px, py, u, o = {}) => {
  const k = ramp(u, 0, 0.3, E.out);
  if (k <= 0) return;
  const size = o.size ?? 92, col = o.col ?? "#f6efe2";
  const s = 1 + 0.18 * (1 - k) + 0.05 * Math.sin(Math.PI * ramp(u, 0.12, 0.42)) * (1 - ramp(u, 0.42, 0.6));
  alpha(x, clamp(k * 1.6), () =>
    at(x, px, py, 0, s, s, () => {
      x.font = `800 ${size}px "Open Sans"`;
      const w = x.measureText(str).width;
      if (o.plate !== false) rect(x, -w / 2 - 34, -size * 0.62, w + 68, size * 1.24 + 30, "rgba(13,17,24,0.62)", 22);
      text(x, str, 4, size * 0.36 + 5, { size, weight: 800, fill: "rgba(0,0,0,0.55)", align: "center" });
      text(x, str, 0, size * 0.36, { size, weight: 800, fill: col, align: "center" });
      const lk = ramp(u, 0.25, 0.6, E.out);
      if (lk > 0) rect(x, -w / 2, size * 0.36 + 18, w * lk, 10, o.line ?? GOLD, 5);
    }),
  );
};
/** a study tag: a navy plate slides up, the study's name types on, the year lands in gold */
const kStudy = (x, str, px, py, u, o = {}) => {
  const k = ramp(u, 0, 0.35, E.out);
  if (k <= 0) return;
  const [name, year] = str.split("|");
  x.font = `800 46px "Open Sans"`;
  const nw = x.measureText(name).width, yw = year ? x.measureText(year).width + 40 : 0;
  const w = nw + yw + 90, h = 96;
  const n = Math.round(name.length * ramp(u, 0.15, 0.15 + Math.min(0.9, name.length * 0.035), E.linear));
  alpha(x, k, () =>
    at(x, px, py + 30 * (1 - k), 0, 1, 1, () => {
      rect(x, -w / 2 + 6, -h / 2 + 8, w, h, "rgba(0,0,0,0.35)", 18);
      rect(x, -w / 2, -h / 2, w, h, "#2b3554", 18);
      rect(x, -w / 2, -h / 2, 12, h, GOLD, 6);
      text(x, name.slice(0, n), -w / 2 + 44, 16, { size: 46, weight: 800, fill: "#f6efe2" });
      if (year) alpha(x, ramp(u, 0.5, 0.8, E.out), () => text(x, year, w / 2 - 36 - yw + 40, 16, { size: 46, weight: 800, fill: GOLD }));
    }),
  );
};
export const draw = (x, t, frame, o = {}) => {
  IN_SHORT = !!o.noPills;
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.fillStyle = "#000";
  x.fillRect(0, 0, W, H);
  const i = shotAt(t);
  const u = t - T[i];
  const d = DUR[i];
  SH[i].f(x, t, u, d, i);
  // the second beat: reframe the finished picture (works with every layer, blurred or not)
  const b = B2[i];
  if (b) {
    const z = 1 + (b.z - 1) * ramp(u, b.at, b.at + 1.1, E.inOut);
    if (z > 1.0005) {
      const cv = x.canvas, sx = cv.width / W, sw = W / z, sh = H / z;
      const cx = clamp(b.c[0] - sw / 2, 0, W - sw), cy = clamp(b.c[1] - sh / 2, 0, H - sh);
      x.save(); x.setTransform(1, 0, 0, 1, 0, 0);
      x.drawImage(cv, cx * sx, cy * sx, sw * sx, sh * sx, 0, 0, cv.width, cv.height);
      x.restore();
    }
  }
  if (!o.noPills) {
    layer(x, {}, (x) => PILLS[i].forEach((p) => pill(x, p.str, p.px, p.py, ramp(u, p.at, p.at + 0.25, E.out), { accent: p.acc, size: 34, ...(p.str === "SUBSCRIBE" ? { bg: "#7a1d24" } : {}) })));
    layer(x, {}, (x) => KT[i].forEach((p) => (p.o.study ? kStudy : kWord)(x, p.str, p.px, p.py, u - p.at, p.o)));
  }
  finish(x, frame, 0.55, 0.035);
  const fin = ramp(t, END - 1.2, END - 0.2);
  const open = 1 - ramp(t, 0, 0.4);
  if (!o.noFade && (fin > 0 || open > 0)) alpha(x, Math.max(fin, open), () => rect(x, 0, 0, W, H, "#000"));
};
