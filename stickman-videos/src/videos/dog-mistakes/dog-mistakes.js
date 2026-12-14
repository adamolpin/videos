// dog-mistakes.js — Video 23, "6 Mistakes That Make Your Dog Think You Don't Love Them (Never Do #1)" — countdown format
// (cold open: the evening sigh on the rug; roadmap; #6 rushing the walk (2020 nosework study); #5 startling them awake;
// subscribe; #4 skipping the hello (2014 reunion study); #3 missing the quiet signals; #2 changing the rules (1983 study);
// #1 being there but not really there (2016 faces study); callback to the sigh; the CTA).
// One owner only ("you", blue, with his face: white eyes + smile); others grey. On-screen numbers only as spoken.
import { C, E, W, H, STAND, alpha, at, clamp, circle, ellipse, figure, finish, glow, layer, lerp, line, linGrad, path, ramp, rect, rgba, text, voidBg, walk, wob } from "../../stickman/kit.js";
import { GOLD, TEAL, RED, ICE, pill, bubble, flatMap, flat } from "../../stickman/broll.js";
import { dog, hallway, livingRoom, brainHead, scent, crossOut, heart, testRoom, bowl, clockFace, particles, OUTFIT, WARM, FLOOR, DOG, dogHead } from "../dog-leave-house/dog.js";
import { WORDS } from "./words.js";

export const FPS = 24;
export const SECONDS = 460.7;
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
/** the countdown card: a big number in a gold ring and the habit's name under it */
let IN_SHORT = false; // set by draw(): the Shorts engine draws with noPills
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

// ── the shots (k = the words the shot starts on; f gets i = this shot's index) ────────────────────────────────────
const SH = [
  // 1 · COLD OPEN: the evening sigh
  /* 1 */ { k: "", f: (x, t, u, d) => eveCouch(x, t, u, d, { dog: null, cam: { cx: 640, cy: 600, s0: 1.2, s1: 1.24 } }), p: [["IT'S EVENING", 960, 200, "evening", GOLD]] },
  /* 2 */ { k: "you sit down on the", f: (x, t, u, d, i) => { const f = wordTime(i, "few"); eveCouch(x, t, u, d, { dx: lerp(1500, 760, ramp(u, f, f + 2.2)), dog: { lie: 0, chin: 0, walk: u < f + 2.2 ? t * 24 : undefined, eyes: "dot", look: 0.2, tail: wag(t, 0.5) } }); }, p: [["A FEW SECONDS LATER", 960, 200, "few", TEAL]] },
  /* 3 */ { k: "turns a slow circle and", f: (x, t, u, d, i) => { const s = wordTime(i, "settles"); const sp = ramp(u, 0, s, E.inOut); eveCouch(x, t, u, d, { dx: 790, dog: { lie: ramp(u, s, s + 0.8, E.out), chin: ramp(u, s + 0.6, s + 1.2), spin: 360 * sp, eyes: u > s + 0.8 ? "closed" : "dot", tail: 12 } }); }, p: [["A SLOW CIRCLE", 1250, 160, "circle", TEAL], ["RIGHT BESIDE YOUR FEET", 1250, 270, "beside", GOLD]] },
  /* 4 */ { k: "then comes a long heavy", f: (x, t, u, d, i) => eveCouch(x, t, u, d, { dx: 790, cam: { cx: 760, cy: 640, s0: 1.3, s1: 1.34 }, extra: (x) => breath(x, 570, 790, ramp(u, wordTime(i, "breath"), wordTime(i, "breath") + 1.6)) }), p: [["A LONG, HEAVY BREATH OUT", 960, 200, "long", GOLD]] },
  /* 5 */ { k: "their eyes go soft their", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 760, 360, GOLD, 0.25); dog(x, { x: 1060, y: 900, s: 1.3, lie: 1, chin: 1, flip: true, eyes: "closed", ear: lerp(0.5, 0.2, wk(u, i, "loose")), tail: 6, rim: WARM }); }), p: [["SOFT EYES", 720, 240, "soft", GOLD], ["LOOSE BODY", 1200, 240, "loose", TEAL]] },
  /* 6 */ { k: "nothing happened they just chose", f: (x, t, u, d) => eveCouch(x, t, u, d, { dx: 790, cam: { cx: 700, cy: 600, s0: 1.15, s1: 1.12 } }), p: [["NOTHING HAPPENED", 1250, 160, "nothing", TEAL], ["THEY JUST CHOSE TO BE NEAR YOU", 1250, 270, "chose", GOLD]] },
  /* 7 */ { k: "that little sigh is one", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 700, 380, GOLD, 0.35 * wk(u, i, "safe")); dog(x, { x: 1060, y: 860, s: 1, lie: 1, chin: 1, flip: true, eyes: "closed", ear: 0.3, tail: 6, rim: WARM }); breath(x, 760, 760, ramp(u, 0.3, 1.9)); }), p: [["ONE OF THE QUIETEST WAYS", 960, 200, "quietest", TEAL], ["\"I FEEL SAFE\"", 960, 310, "safe", GOLD]] },
  /* 8 */ { k: "and here's the part that's", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 1060, y: 860, s: 1, lie: 1, chin: 1, flip: true, eyes: "closed", ear: 0.3, tail: 6, rim: WARM }); qMark(x, 960, 420, wk(u, i, "miss"), GOLD); }), p: [["EASY TO MISS", 960, 200, "miss", RED]] },
  /* 9 */ { k: "it doesn't disappear overnight it", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const f = ramp(u, wordTime(i, "fades"), d, E.inOut); glow(x, 960, 700, 380, GOLD, 0.35 * (1 - f)); alpha(x, 1 - 0.55 * f, () => dog(x, { x: 1060, y: 860, s: 1, lie: 1, chin: 1, flip: true, eyes: "closed", ear: 0.3, tail: 6, rim: WARM })); }), p: [["NOT OVERNIGHT", 960, 160, "overnight", TEAL], ["IT FADES SLOWLY", 960, 270, "fades", GOLD], ["ONE SMALL HABIT AT A TIME", 960, 960, "habit", ICE]] },
  /* 10 */ { k: "until one day you realize", f: (x, t, u, d) => eveCouch(x, t, u, d, { dog: null, eve: 0.9, cam: { cx: 520, cy: 560, s0: 1.4, s1: 1.45 } }), p: [["THE LAST TIME YOU HEARD IT?", 960, 200, "last", ICE]] },
  // 2 · ROADMAP
  /* 11 */ { k: "today we're counting down six", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow(x, u)), p: [["SIX HABITS", 960, 200, "six", GOLD], ["COUNTING DOWN TO THE ONE THAT MATTERS MOST", 960, 900, "matters", TEAL]] },
  /* 12 */ { k: "number four is something almost", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow(x, 9, 4)), p: [["ALMOST EVERY OWNER DOES IT", 960, 200, "almost", GOLD], ["PROBABLY TODAY", 960, 900, "probably", TEAL]] },
  /* 13 */ { k: "number two is the one", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow(x, 9, 2)), p: [["THE HARDEST TO HEAR", 960, 200, "hardest", RED]] },
  /* 14 */ { k: "and number one the last", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow(x, 9, 1)), p: [["THE MOST IMPORTANT", 960, 200, "important", GOLD], ["THE QUIETEST OF ALL", 960, 900, "quietest", TEAL]] },
  /* 15 */ { k: "none of these make you", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 360, GOLD, 0.25); owner(x, { x: 820, y: 900, flip: false }); dog(x, { x: 1110, y: 900, s: 0.8, sit: 1, flip: true, look: 0.5, eyes: "happy", rim: WARM, tail: wag(t, 1) }); }), p: [["NOT A BAD OWNER", 960, 160, "bad", GOLD], ["BUSY OR TIRED", 960, 270, "busy", TEAL]] },
  // 3 · #6 RUSHING THE WALK
  /* 16 */ { k: "number six rushing the walk", f: (x, t, u, d) => numCard(x, t, u, d, 6, "RUSHING THE WALK"), s: [["chime", 0.1, -20]] },
  /* 17 */ { k: "you clip on the leash", f: (x, t, u, d) => walkScene(x, t, u, d, { ox: lerp(500, 820, u / d), dx: lerp(900, 1220, u / d), owalk: true, dwalk: true, lamp: false, lx: 2400 }), p: [["A ROUTE", 760, 200, "route", TEAL], ["A SCHEDULE", 1160, 200, "schedule", TEAL]] },
  /* 18 */ { k: "your dog stops at a", f: (x, t, u, d, i) => { const s = wordTime(i, "stops"); walkScene(x, t, u, d, { ox: lerp(1000, 1180, ramp(u, 0, s + 1)), dx: 650, dflip: true, sniff: ramp(u, s, s + 0.4), scent: ramp(u, s + 0.3, s + 1), lx: 500, owalk: u < s + 1 }); }, p: [["NOSE DOWN", 960, 200, "nose", GOLD], ["COMPLETELY ABSORBED", 960, 310, "absorbed", TEAL]] },
  /* 19 */ { k: "and you give a little", f: (x, t, u, d, i) => { const g = wordTime(i, "tug"); walkScene(x, t, u, d, { ox: 1200, dx: lerp(650, 700, ramp(u, g, g + 0.2)), dflip: true, sniff: 1 - ramp(u, g, g + 0.3), scent: 1, lx: 500, taut: u > g, olean: u > g ? -8 : 0 }); }, p: [["A LITTLE TUG", 960, 200, "tug", RED], ["ALREADY BEHIND", 960, 310, "behind", TEAL]] },
  /* 20 */ { k: "to your dog that lamppost", f: (x, t, u, d) => street(x, t, u, d, { lx: 900, cam: { cx: 900, cy: 700, s0: 1.5, s1: 1.56 }, extra: (x) => { scent(x, t, 900, FLOOR - 90, 260, 220, 1); dog(x, { x: 1150, y: FLOOR, s: 0.8, flip: true, look: -0.9, head: 18, ear: 0.6, tail: wag(t, 0.6), rim: WARM }); } }), p: [["INFORMATION", 900, 250, "information", GOLD], ["WHO WAS HERE, AND WHEN", 900, 360, "who", TEAL]] },
  /* 21 */ { k: "sniffing is how dogs read", f: (x, t, u, d) => vd(x, t, u, d, (x) => { scent(x, t, 760, 760, 300, 260, 1); dog(x, { x: 1060, y: 900, s: 0.9, flip: true, look: -0.9, head: 18, ear: 0.6, tail: wag(t, 0.6), rim: WARM }); }), p: [["HOW DOGS READ THE WORLD", 960, 200, "read", GOLD]] },
  /* 22 */ { k: "and a walk where they", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const b = wk(u, i, "book"); at(x, 960, 520, 0, 0.8 + 0.2 * b, 0.8 + 0.2 * b, () => alpha(x, 0.35 + 0.65 * b, () => book(x, 0, 0, 1.4))); alpha(x, wk(u, i, "told"), () => { arrowTo(x, 1220, 760, 1560, 760, 1, ICE); }); }), p: [["HANDED A BOOK", 960, 200, "book", GOLD], ["TOLD TO KEEP WALKING", 960, 900, "told", RED]] },
  /* 23 */ { k: "in a 2020 study", f: (x, t, u, d) => vd(x, t, u, d, (x) => studyCard(x, 960, 540, "APPLIED ANIMAL BEHAVIOUR SCIENCE", "2020", "PET DOGS", ramp(u, 0.05, 0.4), 1000, 380)), p: [["A 2020 STUDY", 960, 200, "study", GOLD]] },
  /* 24 */ { k: "nosework searching for hidden", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { scentBoxes(x, t, 860, wk(u, i, "searching")); dog(x, { x: lerp(300, 540, ramp(u, 0, 1.5)), y: 860, s: 0.75, look: -0.8, head: 16, ear: 0.7, tail: wag(t, 1), rim: WARM, walk: u < 1.5 ? t * 22 : undefined }); }), p: [["NOSEWORK", 960, 200, "nosework", GOLD], ["SEARCHING FOR HIDDEN SCENTS", 960, 310, "searching", TEAL]] },
  /* 25 */ { k: "every day for two weeks", f: (x, t, u, d) => vd(x, t, u, d, (x) => daysGrid(x, 960, 560, Math.floor(15 * ramp(u, 0.1, Math.min(d - 0.2, 2.2))))), p: [["EVERY DAY FOR TWO WEEKS", 960, 200, "every", GOLD]] },
  /* 26 */ { k: "became more optimistic on a", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { rect(x, 958, 330, 4, 520, rgba("#f6efe2", 0.25), 2); glow(x, 560, 640, 300, GOLD, 0.4 * wk(u, i, "optimistic")); dog(x, { x: 560, y: 860, s: 0.8, sit: 1, eyes: "happy", ear: 0.9, tail: wag(t, 1.2), rim: WARM }); moodCard(x, 560, 420, true, wk(u, i, "optimistic"), 1); alpha(x, wk(u, i, "healing"), () => dog(x, { x: 1360, y: 860, s: 0.8, sit: 1, eyes: "dot", ear: 0.5, tail: 10, rim: null })); }), p: [["MORE OPTIMISTIC", 560, 200, "optimistic", GOLD], ["THAN THE HEELING DOGS", 1360, 200, "healing", TEAL], ["A TEST OF MOOD", 960, 980, "mood", ICE]] },
  /* 27 */ { k: "a dog on a rushed", f: (x, t, u, d) => walkScene(x, t, u, d, { ox: lerp(900, 1300, u / d), dx: lerp(620, 1020, u / d), owalk: true, dwalk: true, taut: true, lamp: false, lx: 2400, dog: { ear: 0.3 } }), p: [["NOT EXERCISING THEIR MIND", 960, 160, "exercising", RED], ["JUST BEING MOVED", 960, 270, "moved", TEAL]] },
  /* 28 */ { k: "the fix is small pick", f: (x, t, u, d) => walkScene(x, t, u, d, { ox: 1230, dx: 650, dflip: true, sniff: 1, scent: 1, lx: 500, happy: true }), p: [["THE FIX", 560, 160, "fix", GOLD], ["TWO OR THREE SNIFF SPOTS", 560, 270, "two", TEAL], ["AS LONG AS THEY LIKE", 560, 380, "long", TEAL]] },
  /* 29 */ { k: "you don't need a longer", f: (x, t, u, d) => walkScene(x, t, u, d, { ox: 1230, dx: 650, dflip: true, sniff: 1, scent: 1, lx: 500, happy: true, cam: { cx: 900, cy: 620, s0: 1.2, s1: 1.25 } }), p: [["NOT A LONGER WALK", 960, 200, "longer", TEAL], ["JUST STOP PULLING", 960, 310, "pulling", GOLD]] },
  // 4 · #5 STARTLING THEM AWAKE
  /* 30 */ { k: "number five startling them awake", f: (x, t, u, d) => numCard(x, t, u, d, 5, "STARTLING THEM AWAKE"), s: [["chime", 0.1, -20]] },
  /* 31 */ { k: "your dog is asleep in", f: (x, t, u, d) => sleepHall(x, t, u, d, { z: 1 }), p: [["ASLEEP IN THE HALLWAY", 960, 200, "asleep", TEAL]] },
  /* 32 */ { k: "you're in a hurry so", f: (x, t, u, d, i) => { const n = wordTime(i, "nudge"); sleepHall(x, t, u, d, { z: 1 - ramp(u, n, n + 0.3), ox: lerp(300, 610, ramp(u, 0, n)), owner: { pose: u < n ? pose(walk(t * 7.5)) : pose({ legR: [lerp(4, 40, ramp(u, n, n + 0.3)), 0] }) } }); }, p: [["IN A HURRY", 960, 160, "hurry", TEAL], ["A NUDGE WITH YOUR FOOT", 960, 270, "nudge", RED]] },
  /* 33 */ { k: "they jolt awake and scramble", f: (x, t, u, d, i) => { const j = ramp(u, wordTime(i, "jolt"), wordTime(i, "jolt") + 0.35, E.out); sleepHall(x, t, u, d, { owner: { x: 1180, pose: pose(walk(t * 7.5)) }, ox: lerp(700, 1300, ramp(u, 0.6, d)), dog: { lie: 1 - j, chin: 1 - j, eyes: j > 0.1 ? "wide" : "closed", ear: lerp(0.3, 1, j), tail: -10, head: 4 * Math.sin(t * 9) * j } }); }, p: [["JOLT AWAKE", 960, 160, "jolt", RED], ["CONFUSED", 960, 270, "confused", TEAL]] },
  /* 34 */ { k: "dogs move through lighter and", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { sleepWave(x, u, 960, 560, 1300, ramp(u, 0.1, d - 0.3)); }), p: [["LIGHTER", 300, 380, "lighter", ICE], ["DEEPER", 300, 740, "deeper", GOLD], ["JUST LIKE WE DO", 960, 960, "just", TEAL]] },
  /* 35 */ { k: "being jerked out of a", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 1000, y: 880, s: 1, sit: 1, eyes: "wide", ear: 1, tail: -10, head: 6 * Math.sin(t * 5), rim: WARM }); qMark(x, 1180, 420, wk(u, i, "disorienting"), ICE); }), p: [["DISORIENTING", 960, 200, "disorienting", ICE]] },
  /* 36 */ { k: "and a startled dog has", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 1000, y: 880, s: 1, sit: 1, eyes: "wide", ear: 0.9, tail: -10, look: 0.3 * Math.sin(t * 3), flip: Math.sin(t * 2.5) > 0, rim: WARM }); }), p: [["WHAT HAPPENED?", 960, 160, "happened", ICE], ["WHERE AM I?", 960, 270, "where", ICE]] },
  /* 37 */ { k: "once in a while it", f: (x, t, u, d) => sleepHall(x, t, u, d, { z: 1 }), p: [["ONCE IN A WHILE: IT DOESN'T MATTER", 960, 200, "once", TEAL]] },
  /* 38 */ { k: "but over time your dog", f: (x, t, u, d, i) => sleepHall(x, t, u, d, { cam: { cx: 900, cy: 700, s0: 1.4, s1: 1.45 }, dog: { eyes: "dot", chin: 0.6, ear: 0.9, look: 0.2 } }), p: [["SLEEPING LIGHTER AROUND YOU", 960, 200, "lighter", ICE], ["HALF READY TO BE DISTURBED", 960, 310, "half", TEAL]] },
  /* 39 */ { k: "a dog who can't fully", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 760, 340, ICE, 0.2); dog(x, { x: 1060, y: 880, s: 1, lie: 1, chin: 0.5, flip: true, eyes: "dot", ear: 0.9, tail: 6, rim: WARM }); }), p: [["CAN'T FULLY LET GO", 960, 200, "let", ICE], ["CAN'T FULLY RELAX", 960, 310, "relax", GOLD]] },
  /* 40 */ { k: "the fix takes about five", f: (x, t, u, d) => sleepHall(x, t, u, d, { z: 1, owner: { pose: pose(walk(t * 7.5)) }, ox: lerp(300, 560, ramp(u, 0, d)) }), p: [["THE FIX", 960, 160, "fix", GOLD], ["ABOUT FIVE SECONDS", 960, 270, "five", TEAL]] },
  /* 41 */ { k: "crouch down say their name", f: (x, t, u, d, i) => { const w = wordTime(i, "wake"); const a = ramp(u, w, w + 1, E.out); sleepHall(x, t, u, d, { cam: { cx: 820, cy: 650, s0: 1.3, s1: 1.36 }, ox: 560, owner: { pose: KNEEL }, extra: (x) => alpha(x, wk(u, i, "name") * (1 - a), () => soundWave(x, 690, FLOOR - 330, u, GOLD)), dog: { eyes: a > 0.5 ? "happy" : "closed", chin: 1 - a, ear: lerp(0.3, 0.6, a), tail: lerp(6, 30, a) } }); }, p: [["CROUCH DOWN", 960, 160, "crouch", GOLD], ["SAY THEIR NAME SOFTLY", 960, 270, "name", GOLD], ["LET THEM WAKE UP ON THEIR OWN", 960, 380, "wake", TEAL]] },
  /* 42 */ { k: "those five seconds tell your", f: (x, t, u, d, i) => sleepHall(x, t, u, d, { cam: { cx: 820, cy: 650, s0: 1.36, s1: 1.4 }, ox: 560, owner: { pose: KNEEL }, extra: (x) => glow(x, 760, 700, 300, GOLD, 0.35 * wk(u, i, "safe")), dog: { lie: 1, chin: 0, eyes: "happy", ear: 0.6, tail: wag(t, 0.6), look: 0.3 } }), p: [["AT THEIR MOST VULNERABLE", 960, 160, "vulnerable", TEAL], ["SAFE WITH YOU", 960, 270, "safe", GOLD]] },
  // 5 · SUBSCRIBE
  /* 43 */ { k: "if this is changing how", f: (x, t, u, d) => SUBS(x, t, u, d), p: [["SUBSCRIBE", 960, 200, "subscribe", RED], ["MORE EVERY WEEK", 960, 310, "every", TEAL]] },
  // 6 · #4 SKIPPING THE HELLO
  /* 44 */ { k: "number four skipping the hello", f: (x, t, u, d) => numCard(x, t, u, d, 4, "SKIPPING THE HELLO"), s: [["chime", 0.1, -20]] },
  /* 45 */ { k: "the door opens your dog", f: (x, t, u, d, i) => homeDoor(x, t, u, d, { bag: true, dog: { flip: wk(u, i, "spinning") > 0.5 && Math.sin(t * 8) > 0, jump: 0.35 * wk(u, i, "spinning") * Math.abs(Math.sin(t * 8)), mouth: "o" } }), p: [["SPINNING AND WHINING", 960, 160, "spinning", GOLD], ["COMPLETELY LIT UP", 960, 270, "lit", GOLD]] },
  /* 46 */ { k: "and you say hang on", f: (x, t, u, d, i) => homeDoor(x, t, u, d, { floorBag: u > wordTime(i, "drop"), bag: u < wordTime(i, "drop"), ph: wk(u, i, "phone"), opose: pose({ armR: [20, 10], armL: [120, 110] }), dog: { tail: wag(t, 1.2), jump: 0.3 * Math.max(0, Math.sin(t * 9)) } }), p: [["\"HANG ON, HANG ON\"", 960, 160, "hang", TEAL], ["DROP THE BAG", 760, 270, "drop", TEAL], ["CHECK THE PHONE", 1180, 270, "phone", ICE]] },
  /* 47 */ { k: "you'll say hello in a", f: (x, t, u, d, i) => homeDoor(x, t, u, d, { floorBag: true, ph: 1, opose: pose({ armR: [20, 10], armL: [120, 110] }), dog: { sit: 1, eyes: "dot", mouth: "closed", ear: 0.6, look: 0.5, tail: lerp(30, 0, wk(u, i, "minute")) } }), p: [["HELLO... IN A MINUTE", 960, 200, "minute", ICE]] },
  /* 48 */ { k: "this usually isn't coldness just", f: (x, t, u, d) => homeDoor(x, t, u, d, { floorBag: true, ph: 1, cam: { cx: 1180, cy: 560, s0: 1.3, s1: 1.34 }, opose: pose({ armR: [20, 10], armL: [120, 110] }), dog: { sit: 1, eyes: "dot", mouth: "closed", ear: 0.6, look: 0.5, tail: 6, x: 1060 } }), p: [["NOT COLDNESS", 620, 160, "coldness", TEAL], ["JUST ROUTINE", 620, 270, "routine", TEAL]] },
  /* 49 */ { k: "but to your dog the", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { clockFace(x, 1360, 500, 150, 5, 30); dog(x, { x: 760, y: 880, s: 0.95, sit: 1, eyes: "dot", ear: 0.8, look: 0.3, tail: wag(t, 0.3), rim: WARM }); glow(x, 760, 700, 300, GOLD, 0.35 * wk(u, i, "waiting")); }), p: [["THE MOMENT YOU WALK IN", 960, 160, "moment", GOLD], ["WHAT THEY'VE BEEN WAITING FOR", 960, 270, "waiting", GOLD]] },
  /* 50 */ { k: "in a 2014 study", f: (x, t, u, d) => vd(x, t, u, d, (x) => studyCard(x, 960, 540, "PHYSIOLOGY AND BEHAVIOR", "2014", "DOGS LEFT ALONE", ramp(u, 0.05, 0.4), 1000, 380)), p: [["A 2014 STUDY", 960, 200, "study", GOLD]] },
  /* 51 */ { k: "just seeing a familiar person", f: (x, t, u, d, i) => homeDoor(x, t, u, d, { opose: STAND, extra: (x) => { const k = wk(u, i, "oxytocin"); for (let j = 0; j < 3; j++) molecule(x, 900 + j * 90, 520 - 160 * ((u * 0.25 + j / 3) % 1), 0.6, t * 20 + j * 40); alpha(x, k, () => {}); }, dog: { eyes: "happy" } }), p: [["A FAMILIAR PERSON RETURNS", 960, 160, "familiar", TEAL], ["OXYTOCIN ROSE", 960, 270, "oxytocin", GOLD], ["THE BONDING HORMONE", 960, 380, "bonding", GOLD]] },
  /* 52 */ { k: "in dogs who had been", f: (x, t, u, d) => homeDoor(x, t, u, d, { owner: false, set: {}, door: 0, dog: { sit: 1, eyes: "dot", mouth: "closed", ear: 0.5, look: 0.3, tail: 6, x: 1100 } }), p: [["DOGS WHO HAD BEEN LEFT ALONE", 960, 200, "alone", ICE]] },
  /* 53 */ { k: "but when the person also", f: (x, t, u, d, i) => homeDoor(x, t, u, d, { ox: 1290, opose: pose({ ...KNEEL, armR: [70, 40], armL: [48, 22] }), floorBag: true, dog: { x: 960, sit: 1, eyes: "happy", mouth: "pant", ear: 0.5, look: 0.4, tail: wag(t, 0.8) }, extra: (x) => glow(x, 1080, 700, 300, GOLD, 0.3 * wk(u, i, "calm")) }), p: [["GREETED THEM", 960, 160, "greeted", GOLD], ["CALM PHYSICAL CONTACT", 960, 270, "calm", GOLD]] },
  /* 54 */ { k: "that rise lasted longer and", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const a = wk(u, i, "lasted"), b = wk(u, i, "cortisol"); alpha(x, a, () => { for (let j = 0; j < 3; j++) molecule(x, 640 + j * 70, 640 - 220 * ((u * 0.25 + j / 3) % 1), 0.7, t * 20 + j * 40); arrowTo(x, 560, 760, 560, 440, a, GOLD); }); alpha(x, b, () => { arrowTo(x, 1360, 440, 1360, 760, b, ICE); circle(x, 1450, 600, 40, rgba(ICE, 0.5)); }); }), p: [["OXYTOCIN: THE RISE LASTED LONGER", 600, 200, "lasted", GOLD], ["CORTISOL DROPPED MORE", 1320, 300, "cortisol", ICE], ["A STRESS HORMONE", 1320, 900, "stress", TEAL]] },
  /* 55 */ { k: "you're not teaching your dog", f: (x, t, u, d) => homeDoor(x, t, u, d, { ox: lerp(1330, 700, ramp(u, 0, d)), opose: pose(walk(t * 7.5)), ph: 1, dog: { x: 1150, sit: 1, flip: true, eyes: "dot", mouth: "closed", ear: 0.6, look: 0.4, tail: 6 } }), p: [["WALKING PAST THEM", 960, 200, "walking", RED]] },
  /* 56 */ { k: "you're teaching them that their", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 960, y: 880, s: 1, sit: 1, eyes: "dot", mouth: "closed", ear: lerp(0.7, 0.2, wk(u, i, "answer")), tail: lerp(20, -12, wk(u, i, "answer")), look: 0.3, rim: WARM }); }), p: [["THEIR EXCITEMENT", 960, 160, "excitement", GOLD], ["DOESN'T GET AN ANSWER", 960, 270, "answer", RED]] },
  /* 57 */ { k: "the fix bag down hand", f: (x, t, u, d, i) => homeDoor(x, t, u, d, { ox: 1290, opose: pose({ ...KNEEL, armR: [70, 40], armL: [48, 22] }), floorBag: true, dog: { x: 960, sit: 1, eyes: "happy", mouth: "pant", ear: 0.5, look: 0.4, tail: wag(t, 0.8) } }), p: [["BAG DOWN", 620, 160, "bag", GOLD], ["HAND ON YOUR DOG", 620, 270, "hand", GOLD], ["THIRTY SECONDS OF REAL ATTENTION", 620, 380, "30", TEAL]] },
  /* 58 */ { k: "you don't have to match", f: (x, t, u, d, i) => homeDoor(x, t, u, d, { ox: 1290, opose: pose({ ...KNEEL, armR: [70, 40], armL: [48, 22] }), floorBag: true, cam: { cx: 1120, cy: 620, s0: 1.3, s1: 1.35 }, extra: (x) => glow(x, 1100, 700, 300, GOLD, 0.35 * wk(u, i, "first")), dog: { x: 960, sit: 1, eyes: "closed", mouth: "closed", ear: 0.4, look: 0.4, tail: wag(t, 0.5) } }), p: [["NO NEED TO MATCH THEIR ENERGY", 960, 160, "match", TEAL], ["JUST BE THERE FIRST", 960, 270, "first", GOLD]] },
  // 7 · #3 MISSING THE QUIET SIGNALS
  /* 59 */ { k: "number three missing the quiet", f: (x, t, u, d) => numCard(x, t, u, d, 3, "MISSING THE QUIET SIGNALS"), s: [["chime", 0.1, -20]] },
  /* 60 */ { k: "you're hugging your dog and", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const y = wk(u, i, "yawn"); owner(x, { x: 760, y: 900, pose: HUG }); dog(x, { x: 1000, y: 900, s: 0.85, sit: 1, flip: true, eyes: y > 0.3 ? "closed" : "dot", mouth: y > 0.3 ? "yawn" : "closed", ear: 0.4, tail: 6, rim: WARM }); }), p: [["A YAWN", 960, 200, "yawn", GOLD]] },
  /* 61 */ { k: "a visitor reaches down to", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const l = wk(u, i, "lick"); grey(x, { x: 1200, y: 900, flip: true, pose: REACH }); dog(x, { x: 880, y: 900, s: 0.85, sit: 1, eyes: "dot", mouth: l > 0.3 ? "lick" : "closed", ear: 0.4, tail: 6, look: 0.2, rim: WARM }); }), p: [["A LIP LICK", 960, 200, "lick", GOLD]] },
  /* 62 */ { k: "you lean in and hold", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const h = wk(u, i, "turn"); owner(x, { x: 760, y: 900, pose: LEANIN }); dog(x, { x: 1060, y: 900, s: 0.85, sit: 1, flip: h < 0.5, eyes: "dot", ear: 0.4, tail: 6, look: h > 0.5 ? -0.1 : 0.3, rim: WARM }); }), p: [["EYE CONTACT", 960, 160, "eye", TEAL], ["A HEAD TURN", 960, 270, "turn", GOLD]] },
  /* 63 */ { k: "and you think tired hungry", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 960, y: 900 }); }), p: [["TIRED?", 560, 300, "tired", TEAL], ["HUNGRY?", 960, 220, "hungry", TEAL], ["DISTRACTED?", 1360, 300, "distracted", TEAL]] },
  /* 64 */ { k: "maybe but these can also", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 340, GOLD, 0.3 * wk(u, i, "calming")); signalTrio(x, t, [1, 1, 1]); }), p: [["CALMING SIGNALS", 960, 200, "calming", GOLD], ["UNCOMFORTABLE, OR WANTS SPACE", 960, 960, "uncomfortable", TEAL]] },
  /* 65 */ { k: "researchers still debate exactly what", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { journal(x, 760, 560, 1); qMark(x, 1180, 600, wk(u, i, "debate"), GOLD); }), p: [["STILL DEBATED", 960, 200, "debate", ICE], ["WORTH TAKING SERIOUSLY", 960, 960, "worth", GOLD]] },
  /* 66 */ { k: "a yawn during a hug", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 760, y: 900, pose: HUG }); dog(x, { x: 1000, y: 900, s: 0.85, sit: 1, flip: true, eyes: "closed", mouth: Math.sin(u * 2) > 0 ? "yawn" : "closed", ear: 0.3, tail: 4, rim: WARM }); }), p: [["NOT ALWAYS HAPPINESS", 960, 160, "happiness", TEAL], ["\"THIS IS A BIT MUCH\"", 960, 270, "much", GOLD]] },
  /* 67 */ { k: "when quiet signals get ignored", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const l = wk(u, i, "louder"); signalTrio(x, t, [1 - 0.6 * wk(u, i, "ignored"), 1 - 0.6 * wk(u, i, "ignored"), 1 - 0.6 * wk(u, i, "ignored")], 600); alpha(x, l, () => { soundWave(x, 960, 880, u, RED, 1); }); }), p: [["IGNORED AGAIN AND AGAIN", 960, 160, "ignored", ICE], ["LOUDER ONES", 960, 270, "louder", RED], ["GROWLING OR SNAPPING", 960, 380, "growling", RED]] },
  /* 68 */ { k: "your dog isn't being rude", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 700, 320, GOLD, 0.3 * wk(u, i, "polite")); dog(x, { x: 960, y: 880, s: 1, sit: 1, flip: true, eyes: "dot", ear: 0.4, look: -0.1, tail: 10, rim: WARM }); }), p: [["NOT RUDE", 960, 160, "rude", TEAL], ["POLITE", 960, 270, "polite", GOLD]] },
  /* 69 */ { k: "the fix watch for three", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => signalTrio(x, t, [wk(u, i, "yawn"), wk(u, i, "lip"), wk(u, i, "head")])), p: [["THE FIX: WATCH FOR THREE", 960, 160, "fix", GOLD], ["THE YAWN", 480, 860, "yawn", TEAL], ["THE LIP LICK", 960, 860, "lip", TEAL], ["THE HEAD TURN", 1440, 860, "head", TEAL]] },
  /* 70 */ { k: "when you see one give", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const s = ramp(u, wordTime(i, "space"), wordTime(i, "space") + 1, E.out); owner(x, { x: lerp(760, 600, s), y: 900 }); dog(x, { x: 1060, y: 900, s: 0.85, sit: 1, flip: true, eyes: s > 0.5 ? "happy" : "dot", ear: 0.5, look: 0.3, tail: wag(t, s), rim: WARM }); glow(x, 1000, 700, 300, GOLD, 0.3 * wk(u, i, "noticed")); }), p: [["GIVE A LITTLE SPACE", 960, 160, "space", GOLD], ["YOUR DOG WILL NOTICE", 960, 270, "notice", GOLD]] },
  // 8 · #2 CHANGING THE RULES
  /* 71 */ { k: "number two changing the rules", f: (x, t, u, d) => numCard(x, t, u, d, 2, "CHANGING THE RULES"), s: [["chime", 0.1, -20]] },
  /* 72 */ { k: "on tuesday your dog hops", f: (x, t, u, d, i) => couchUp(x, t, u, d, { dog: { eyes: "happy", tail: wag(t, 0.8) } }), p: [["TUESDAY: FINE", 960, 200, "tuesday", "#3cc47c"]] },
  /* 73 */ { k: "on thursday guests are coming", f: (x, t, u, d, i) => couchUp(x, t, u, d, { seated: false, opose: POINT, dog: { eyes: "sad", ear: 0.1, tail: -10, chin: 1 } }), p: [["THURSDAY: TOLD OFF", 960, 200, "thursday", RED]] },
  /* 74 */ { k: "on saturday they jump up", f: (x, t, u, d, i) => couchUp(x, t, u, d, { opose: LAUGH, dog: { lie: 0, sit: 1, eyes: "happy", tail: wag(t, 1), x: 660, y: 720 } }), p: [["SATURDAY: A LAUGH", 960, 200, "saturday", "#3cc47c"]] },
  /* 75 */ { k: "on sunday you push them", f: (x, t, u, d, i) => couchUp(x, t, u, d, { opose: pose({ ...SEAT, armR: [80, 10], armL: [70, 20] }), dog: { lie: 0, sit: 1, eyes: "wide", ear: 0.9, tail: -6, x: lerp(660, 780, wk(u, i, "push")), y: lerp(720, 870, wk(u, i, "push")) } }), p: [["SUNDAY: PUSHED DOWN", 960, 200, "sunday", RED]] },
  /* 76 */ { k: "to you every day is", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { [["TUE", true], ["THU", false], ["SAT", true], ["SUN", false]].forEach(([dd, ok], j) => dayCard(x, 390 + j * 380, 560, dd, ok, ramp(u, 0.1 + j * 0.15, 0.4 + j * 0.15), 1)); }), p: [["SAME BEHAVIOR", 960, 200, "same", TEAL], ["A DIFFERENT ANSWER EVERY TIME", 960, 900, "different", RED]] },
  /* 77 */ { k: "dogs don't experience that as", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 960, y: 880, s: 1, sit: 1, eyes: "dot", ear: 0.8, tail: -4, look: 0.3, head: 6 * Math.sin(t * 2), rim: WARM }); qMark(x, 720, 520, wk(u, i, "unpredictability"), ICE); qMark(x, 1200, 480, wk(u, i, "unpredictability"), ICE); }), p: [["NOT FLEXIBILITY", 960, 160, "flexibility", TEAL], ["UNPREDICTABILITY", 960, 270, "unpredictability", RED]] },
  /* 78 */ { k: "in a classic 1983", f: (x, t, u, d) => vd(x, t, u, d, (x) => studyCard(x, 960, 540, "A CLASSIC STUDY", "1983", "DOGS AND STRESS", ramp(u, 0.05, 0.4), 1000, 380)), p: [["A CLASSIC 1983 STUDY", 960, 200, "classic", GOLD]] },
  /* 79 */ { k: "dogs exposed to unpredictable stress", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 960, y: 880, s: 0.95, sit: 1, eyes: "wide", ear: 0.9, tail: -10, rim: WARM }); alpha(x, wk(u, i, "bigger"), () => arrowTo(x, 1360, 760, 1360, 420, 1, ICE)); }), p: [["UNPREDICTABLE STRESS", 960, 160, "unpredictable", ICE], ["A BIGGER CORTISOL RESPONSE", 960, 270, "bigger", RED], ["TO A NEW STRESSFUL SITUATION", 960, 960, "new", TEAL]] },
  /* 80 */ { k: "an unclear world keeps a", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const ph = (u * 0.5) % 1; dog(x, { x: lerp(700, 1220, Math.abs(ph * 2 - 1)), y: 880, s: 0.9, flip: ph > 0.5, walk: t * 22, eyes: "dot", ear: 0.8, tail: 0, rim: WARM }); }), p: [["GUESSING INSTEAD OF RELAXING", 960, 160, "guessing", ICE], ["CAN LOOK LIKE BAD BEHAVIOR", 960, 270, "bad", TEAL]] },
  /* 81 */ { k: "a dog who never knows", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 960, y: 880, s: 1, sit: 1, eyes: "dot", ear: 0.9, tail: 0, look: 0.2, rim: WARM }); }), p: [["NEVER KNOWS THE RULES", 960, 160, "never", ICE], ["NEVER FULLY RELAXES", 960, 270, "relax", GOLD]] },
  /* 82 */ { k: "the fix pick the rules", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { ["TUE", "THU", "SAT", "SUN"].forEach((dd, j) => dayCard(x, 390 + j * 380, 560, dd, null, ramp(u, 0.1 + j * 0.15, 0.4 + j * 0.15), ramp(u, 0.4 + j * 0.15, 0.7 + j * 0.15))); }), p: [["THE FIX: THE RULES THAT MATTER", 960, 200, "fix", GOLD], ["THE SAME EVERY DAY", 960, 900, "same", GOLD]] },
  /* 83 */ { k: "not to be strict but", f: (x, t, u, d, i) => couchUp(x, t, u, d, { cam: { cx: 600, cy: 620, s0: 1.3, s1: 1.36 }, dog: { eyes: "closed", ear: 0.3, chin: 1 }, extra: (x) => breath(x, 520, 640, ramp(u, wordTime(i, "exhale"), wordTime(i, "exhale") + 1.6)) }), p: [["NOT TO BE STRICT", 1320, 160, "strict", TEAL], ["KNOWS WHAT TO EXPECT", 1320, 270, "expect", GOLD], ["CAN FINALLY EXHALE", 1320, 380, "exhale", GOLD]] },
  // 9 · #1 BEING THERE, BUT NOT REALLY THERE
  /* 84 */ { k: "number one being there but", f: (x, t, u, d) => numCard(x, t, u, d, 1, "BEING THERE, BUT NOT REALLY THERE"), s: [["chime", 0.1, -20]] },
  /* 85 */ { k: "this one is hard to", f: (x, t, u, d) => couchUp(x, t, u, d, { phone: 1, opose: pose({ ...SEAT, armR: [70, 90] }), eve: 0.5, dog: { eyes: "dot", look: 0.3, chin: 0 } }), p: [["HARD TO SEE", 960, 160, "hard", TEAL], ["IT LOOKS LIKE TIME TOGETHER", 960, 270, "looks", GOLD]] },
  /* 86 */ { k: "you're on the couch your", f: (x, t, u, d, i) => couchUp(x, t, u, d, { phone: 1, opose: pose({ ...SEAT, armR: [70, 90] }), eve: 0.5, cam: { cx: 520, cy: 560, s0: 1.45, s1: 1.5 }, dog: { eyes: "dot", look: 0.3, chin: 0 } }), p: [["SCROLLING", 960, 200, "scrolling", ICE]] },
  /* 87 */ { k: "they rest their head on", f: (x, t, u, d, i) => couchLean(x, t, u, d, { phone: true, opose: pose({ ...SEAT, armR: [70, 90], armL: [60 + 10 * Math.sin(t * 6), 20] }), dog: { eyes: "dot", look: 0.6, head: -10 } }), p: [["HEAD ON YOUR KNEE", 960, 160, "head", GOLD], ["A PAT WITHOUT LOOKING UP", 960, 270, "pat", TEAL]] },
  /* 88 */ { k: "they nudge your hand for", f: (x, t, u, d, i) => { const s = wk(u, i, "shift"); couchLean(x, t, u, d, { phone: true, opose: pose({ ...SEAT, lean: -14 * s, armR: [70, 90] }), dog: { eyes: "dot", look: 0.6, head: -16 + 10 * Math.sin(t * 5) * (1 - s), k: 1 - s } }); }, p: [["A NUDGE FOR MORE", 960, 160, "nudge", GOLD], ["YOU SHIFT AWAY", 960, 270, "shift", RED]] },
  /* 89 */ { k: "a little later they lie", f: (x, t, u, d, i) => couchUp(x, t, u, d, { phone: 1, opose: pose({ ...SEAT, armR: [70, 90] }), eve: 0.7, dog: { flip: false, x: 720, y: FLOOR, s: 0.7, eyes: "dot", chin: 1, ear: 0.3 } }), p: [["THEIR BACK TO YOU", 960, 160, "back", ICE], ["THEY STOP ASKING", 960, 270, "stop", RED]] },
  /* 90 */ { k: "being in the same room", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { rect(x, 958, 330, 4, 520, rgba("#f6efe2", 0.25), 2); owner(x, { x: 420, y: 900, s: 0.8 }); phone(x, 500, 580, 1); dog(x, { x: 760, y: 900, s: 0.6, sit: 1, flip: true, eyes: "dot", ear: 0.4, tail: 0, rim: null }); alpha(x, wk(u, i, "with"), () => { glow(x, 1440, 680, 300, GOLD, 0.4); owner(x, { x: 1300, y: 900, s: 0.8, pose: KNEEL }); dog(x, { x: 1580, y: 900, s: 0.6, sit: 1, flip: true, eyes: "happy", ear: 0.6, look: 0.4, tail: wag(t, 1), rim: WARM }); }); }), p: [["IN THE SAME ROOM", 500, 200, "same", ICE], ["WITH YOUR DOG", 1440, 200, "with", GOLD]] },
  /* 91 */ { k: "dogs pay close attention to", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 820, y: 900 }); dog(x, { x: 1080, y: 900, s: 0.85, sit: 1, flip: true, eyes: "dot", ear: 0.7, look: 0.6, tail: 10, rim: WARM }); dotLine(x, 1040, 560, 840, 380, u); }), p: [["CLOSE ATTENTION", 960, 160, "close", GOLD]] },
  /* 92 */ { k: "in a 2016 study", f: (x, t, u, d) => vd(x, t, u, d, (x) => studyCard(x, 960, 540, "BIOLOGY LETTERS", "2016", "DOGS AND HUMAN FACES", ramp(u, 0.05, 0.4), 1000, 380)), p: [["A 2016 STUDY", 960, 200, "study", GOLD]] },
  /* 93 */ { k: "dogs could tell the difference", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { moodCard(x, 620, 520, true, wk(u, i, "happy")); moodCard(x, 1300, 520, false, wk(u, i, "angry")); alpha(x, wk(u, i, "voices"), () => { soundWave(x, 780, 520, u, GOLD); soundWave(x, 1460, 520, u, ICE); }); }), p: [["HAPPY", 620, 200, "happy", GOLD], ["ANGRY", 1300, 200, "angry", ICE], ["MATCHED TO HAPPY OR ANGRY VOICES", 960, 900, "voices", TEAL]] },
  /* 94 */ { k: "your dog notices where your", f: (x, t, u, d, i) => couchLean(x, t, u, d, { phone: true, cam: { cx: 520, cy: 520, s0: 1.5, s1: 1.56 }, opose: pose({ ...SEAT, armR: [70, 90] }), dog: { eyes: "dot", look: 0.7, head: -12 }, extra: (x) => dotLine(x, 470, 560, 440, 360, u, ICE) }), p: [["WHERE YOUR EYES ARE", 1400, 200, "eyes", GOLD]] },
  /* 95 */ { k: "when that attention almost never", f: (x, t, u, d, i) => couchUp(x, t, u, d, { phone: 1, opose: pose({ ...SEAT, armR: [70, 90] }), eve: 0.8, dog: { flip: false, x: 900, y: FLOOR, s: 0.7, eyes: "dot", chin: 1, ear: 0.3 }, extra: (x) => alpha(x, 1 - 0.6 * wk(u, i, "toy"), () => toyBall(x, 1140, FLOOR - 40, 0.8)) }), p: [["THEY STOP BRINGING THE TOY", 960, 160, "toy", ICE], ["THEY STOP NUDGING", 960, 270, "nudging", ICE]] },
  /* 96 */ { k: "they settle into a quiet", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 1000, y: 880, s: 1, lie: 1, chin: 1, flip: true, eyes: "sad", ear: 0.2, tail: -6, rim: WARM }); }), p: [["A QUIET KIND OF GIVING UP", 960, 160, "giving", ICE], ["LOOKS LIKE CALMING DOWN WITH AGE", 960, 270, "age", TEAL]] },
  /* 97 */ { k: "the fix isn't throwing your", f: (x, t, u, d, i) => couchUp(x, t, u, d, { phone: 1 - wk(u, i, "windows"), opose: pose({ ...SEAT, armR: [lerp(70, 40, wk(u, i, "windows")), lerp(90, 40, wk(u, i, "windows"))] }), dog: { eyes: "dot", look: 0.4, chin: 0 }, extra: (x) => alpha(x, wk(u, i, "windows"), () => rect(x, 120, 700, 60, 26, "#1d2230", 6)) }), p: [["NOT THROWING YOUR PHONE AWAY", 1320, 160, "throwing", TEAL], ["SMALL WINDOWS OF FULL ATTENTION", 1320, 270, "windows", GOLD]] },
  /* 98 */ { k: "ten minutes on the floor", f: (x, t, u, d, i) => living(x, t, u, d, { dog: null, cam: { cx: 760, cy: 620, s0: 1.25, s1: 1.3 }, extra: (x) => { owner(x, { x: 560, y: FLOOR, pose: FLOORLEGS }); toyRing(x, 900, FLOOR - 40 - 60 * Math.abs(Math.sin(t * 3)), 0.9); dog(x, { x: 1060, y: FLOOR, s: 0.8, bow: 1, flip: true, eyes: "happy", ear: 0.9, tail: wag(t, 1.3), rim: WARM }); } }), p: [["TEN MINUTES ON THE FLOOR", 1500, 160, "ten", GOLD], ["EYES ON YOUR DOG", 1500, 270, "eyes", GOLD], ["RESPOND TO WHAT THEY DO", 1500, 380, "responding", TEAL]] },
  /* 99 */ { k: "that kind of presence is", f: (x, t, u, d, i) => living(x, t, u, d, { dog: null, cam: { cx: 760, cy: 640, s0: 1.35, s1: 1.4 }, extra: (x) => { glow(x, 800, 700, 340, GOLD, 0.35 * wk(u, i, "loved")); owner(x, { x: 600, y: FLOOR, pose: pose({ ...FLOORLEGS, armR: [80, 20] }) }); dog(x, { x: 900, y: FLOOR, s: 0.8, lie: 1, flip: true, eyes: "happy", ear: 0.5, tail: wag(t, 0.6), look: 0.3, rim: WARM }); } }), p: [["LOVED", 960, 160, "loved", GOLD], ["NOT JUST LOOKED AFTER", 960, 270, "looked", TEAL]] },
  // 10 · CALLBACK + CLOSE
  /* 100 */ { k: "so come back to that", f: (x, t, u, d) => eveCouch(x, t, u, d, { dx: 790 }), p: [["BACK TO THAT EVENING", 960, 200, "evening", GOLD]] },
  /* 101 */ { k: "your dog on the rug", f: (x, t, u, d, i) => eveCouch(x, t, u, d, { dx: 790, cam: { cx: 760, cy: 640, s0: 1.3, s1: 1.34 }, extra: (x) => breath(x, 570, 790, ramp(u, wordTime(i, "breath"), wordTime(i, "breath") + 1.6)) }), p: [["THAT LONG, HEAVY BREATH", 960, 200, "breath", GOLD]] },
  /* 102 */ { k: "if they still do that", f: (x, t, u, d, i) => eveCouch(x, t, u, d, { dx: 790, extra: (x) => glow(x, 600, 780, 300, GOLD, 0.35 * wk(u, i, "everything")) }), p: [["IT ISN'T LUCK", 1320, 160, "luck", TEAL], ["EVERYTHING YOU'VE BEEN DOING RIGHT", 1320, 270, "everything", GOLD], ["WORTH PROTECTING", 1320, 380, "protecting", GOLD]] },
  /* 103 */ { k: "and if you recognized yourself", f: (x, t, u, d, i) => endStage(x, (x) => { glow(x, 620, 640, 360, GOLD, 0.25); owner(x, { x: 460, y: 900 }); dog(x, { x: 760, y: 900, s: 0.8, sit: 1, flip: true, look: 0.5, eyes: "happy", rim: WARM, tail: wag(t, 1) }); }), p: [["THAT'S OKAY", 620, 200, "okay", GOLD]] },
  /* 104 */ { k: "you don't need to fix", f: (x, t, u, d, i) => endStage(x, (x) => { const pk = u > wordTime(i, "pick"); for (let j = 0; j < 6; j++) { const n = 6 - j, cx = 170 + (j % 3) * 230, cy = 470 + Math.floor(j / 3) * 270, on = pk && n === 4; alpha(x, ramp(u, 0.1 + j * 0.1, 0.4 + j * 0.1, E.out) * (pk && !on ? 0.4 : 1), () => { if (on) glow(x, cx, cy, 170, GOLD, 0.5); rect(x, cx - 90, cy - 110, 180, 220, on ? GOLD : "#f6efe2", 20); text(x, `#${n}`, cx, cy + 30, { size: 84, weight: 800, fill: "#2b2f3a", align: "center" }); }); } }), p: [["NOT ALL SIX AT ONCE", 620, 200, "six", TEAL], ["PICK ONE. START THERE.", 620, 1000, "pick", GOLD]] },
  // the last 20 s: the right third stays quiet for the end screen
  /* 105 */ { k: "your bond with your dog", f: (x, t, u, d, i) => endStage(x, (x) => { glow(x, 560, 700, 320, GOLD, 0.3); owner(x, { x: 380, y: FLOOR + 30, pose: FLOORLEGS }); dog(x, { x: 760, y: FLOOR + 30, s: 0.8, lie: 1, flip: true, eyes: "closed", ear: 0.4, tail: 10, rim: WARM }); }), p: [["SMALL, QUIET MOMENTS", 620, 200, "small", GOLD], ["A LIFE OF FEELING SAFE", 620, 310, "safe", TEAL]] },
  /* 106 */ { k: "if there's a habit you", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 330, y: 900, s: 0.9, pose: KNEEL }); dog(x, { x: 760, y: 900, s: 0.8, sit: 1, flip: true, look: 0.5, eyes: "happy", rim: WARM, tail: wag(t, 1) }); }), p: [["COMMENT A HABIT TO EXPLAIN", 620, 200, "comments", GOLD]] },
  /* 107 */ { k: "and if you want another", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 300, y: 900, s: 0.9, pose: KNEEL }); dog(x, { x: 640, y: 900, s: 0.8, sit: 1, flip: true, look: 0.5, eyes: "happy", rim: WARM, tail: wag(t, 1) }); const k = ramp(u, 1.4, 1.8, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, "M 1180 650 L 1240 680 L 1180 710 Z", "#f6efe2"); }); }), p: [["LIKE", 900, 380, "another", TEAL], ["SUBSCRIBE", 900, 490, "want", RED], ["WATCH NEXT", 1000, 600, "here", GOLD]], s: [["signal", 1.6, -18]] },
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
  IN_SHORT = !!o.noPills;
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
