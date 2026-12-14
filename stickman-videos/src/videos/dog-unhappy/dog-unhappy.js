// dog-unhappy.js — Video 24, "7 Warning Signs Your Dog Is Secretly Unhappy (Don't Ignore #1)" — countdown format
// (cold open: the quiet dog in their spot; roadmap; the 2025 ASU background-swap study; #7 yawning / lip licking / looking away;
// #6 sleeping more; #5 flinching at sounds (2021 UC Davis); subscribe; #4 food; #3 hiding; #2 play (2020 nosework);
// #1 checking in (2013 PLOS ONE secure base); callback to the quiet dog; the CTA).
// One owner only ("you", blue, with his face: white eyes + smile); others grey. On-screen numbers only as spoken.
import { C, E, W, H, STAND, alpha, at, clamp, circle, ellipse, figure, finish, glow, layer, lerp, line, linGrad, path, ramp, rect, rgba, text, voidBg, walk, wob } from "../../stickman/kit.js";
import { GOLD, TEAL, RED, ICE, pill, bubble, flatMap, flat } from "../../stickman/broll.js";
import { dog, hallway, livingRoom, brainHead, scent, crossOut, heart, testRoom, bowl, clockFace, particles, OUTFIT, WARM, FLOOR, DOG, dogHead } from "../dog-leave-house/dog.js";
import { WORDS } from "./words.js";

export const FPS = 24;
export const SECONDS = 428.6;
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

// ── the shots (k = the words the shot starts on; f gets i = this shot's index) ────────────────────────────────────
const SH = [
  // 1 · COLD OPEN: the quiet dog in their spot
  /* 1 */ { k: "", f: (x, t, u, d) => spot(x, t, u, d, { cam: { cx: 1100, cy: 640, s0: 1.35, s1: 1.4 }, dog: { eyes: "closed" } }), p: [["THEIR FAVORITE SPOT", 1100, 200, "favorite", GOLD]] },
  /* 2 */ { k: "not barking not pacing not", f: (x, t, u, d) => spot(x, t, u, d, { cam: { cx: 1100, cy: 640, s0: 1.4, s1: 1.44 }, dog: { eyes: "dot" } }), p: [["NOT BARKING", 700, 200, "barking", TEAL], ["NOT PACING", 700, 310, "pacing", TEAL], ["NOT CHEWING ANYTHING", 700, 420, "chewing", TEAL]] },
  /* 3 */ { k: "just quiet still and you", f: (x, t, u, d, i) => spot(x, t, u, d, { owner: { face: { mouth: "smile" } }, extra: (x) => alpha(x, wk(u, i, "good"), () => thought(x, 520, 300, "GOOD", 1)) }), p: [["THEY'RE RELAXED", 1240, 200, "relaxed", GOLD], ["THEY'RE HAPPY", 1240, 310, "happy", GOLD]] },
  /* 4 */ { k: "but a quiet dog isn't", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 760, 340, ICE, 0.2); dog(x, { x: 1060, y: 880, s: 1.1, lie: 1, chin: 1, flip: true, eyes: "sad", ear: 0.2, tail: -4, rim: WARM }); }), p: [["QUIET ISN'T ALWAYS HAPPY", 960, 200, "quiet", ICE]] },
  /* 5 */ { k: "and because stillness looks so", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => daysGrid(x, 960, 560, Math.floor(15 * ramp(u, wordTime(i, "unnoticed"), d - 0.2)))), p: [["STILLNESS LOOKS LIKE CALM", 960, 200, "stillness", TEAL], ["UNNOTICED FOR MONTHS", 960, 880, "unnoticed", RED]] },
  // 2 · ROADMAP
  /* 6 */ { k: "today we're counting down seven", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, u)), p: [["SEVEN WARNING SIGNS", 960, 200, "seven", GOLD], ["TO THE ONE THAT MATTERS MOST", 960, 880, "matters", TEAL]] },
  /* 7 */ { k: "by the time we get", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 3)), p: [["YOU MIGHT SEE YOUR DOG DIFFERENTLY", 960, 200, "differently", GOLD]] },
  /* 8 */ { k: "and number one the last", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 1)), p: [["THE MOST IMPORTANT", 960, 200, "important", GOLD], ["DON'T IGNORE IT", 960, 880, "ignore", RED]] },
  /* 9 */ { k: "it's the sign that's easiest", f: (x, t, u, d) => vd(x, t, u, d, (x) => dog(x, { x: 1060, y: 880, s: 1, lie: 1, chin: 1, flip: true, eyes: "dot", ear: 0.2, tail: 2, rim: WARM })), p: [["EASIEST TO MISS", 960, 200, "easiest", ICE], ["LOOKS LIKE NOTHING AT ALL", 960, 310, "nothing", TEAL]] },
  // 3 · THE 2025 STUDY: people read the scene
  /* 10 */ { k: "one reason this happens is", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 560, y: 900 }); frameScene(x, t, 1220, 560, true, 1); alpha(x, wk(u, i, "instead"), () => arrowTo(x, 1040, 900, 1180, 820, 1, GOLD)); }), p: [["PEOPLE READ THE SITUATION", 960, 160, "situation", TEAL], ["INSTEAD OF THE DOG", 960, 270, "instead", GOLD]] },
  /* 11 */ { k: "in a 2025 arizona state", f: (x, t, u, d) => vd(x, t, u, d, (x) => studyCard(x, 960, 540, "ARIZONA STATE UNIVERSITY", "2025", "READING DOG EMOTIONS", ramp(u, 0.05, 0.4), 1000, 380)), p: [["A 2025 STUDY", 960, 200, "2025", GOLD]] },
  /* 12 */ { k: "researchers swapped the backgrounds in", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const s = wk(u, i, "swapped"); frameScene(x, t, 620, 560, s < 0.5, 1); frameScene(x, t, 1300, 560, s >= 0.5, 1); alpha(x, s, () => { arrowTo(x, 860, 330, 1060, 330, 1, GOLD); arrowTo(x, 1060, 800, 860, 800, 1, GOLD); }); }), p: [["BACKGROUNDS SWAPPED", 960, 200, "swapped", GOLD], ["VIDEOS OF A DOG", 960, 920, "videos", TEAL]] },
  /* 13 */ { k: "so a dog filmed in", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const s = wk(u, i, "appeared"); frameScene(x, t, 960, 560, true, 1 - s, 760, 500); frameScene(x, t, 960, 560, false, s, 760, 500); }), p: [["FILMED IN A HAPPY SITUATION", 960, 180, "happy", GOLD], ["SHOWN IN AN UNHAPPY ONE", 960, 920, "unhappy", ICE]] },
  /* 14 */ { k: "people judge the dog's mood", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { frameScene(x, t, 960, 560, false, 1, 760, 500); crossOut(x, 960, 560, 330, wk(u, i, "not")); }), p: [["JUDGED BY THE SCENE", 960, 160, "scene", ICE], ["NOT BY THE DOG", 960, 920, "not", RED]] },
  /* 15 */ { k: "so let's look at the", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 360, GOLD, 0.3); dog(x, { x: 960, y: 900, s: 1.2, sit: 1, eyes: "dot", ear: 0.5, look: 0.3, tail: 10, rim: WARM }); }), p: [["SO LOOK AT THE DOG", 960, 200, "look", GOLD]] },
  // 4 · #7 YAWNING, LIP LICKING, LOOKING AWAY
  /* 16 */ { k: "number seven yawning lip licking", f: (x, t, u, d) => numCard(x, t, u, d, 7, "YAWNING, LIP LICKING, LOOKING AWAY"), s: [["chime", 0.1, -20]] },
  /* 17 */ { k: "you lean down to say", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const h = wk(u, i, "turns"), y = wk(u, i, "yawns"), l = wk(u, i, "licks"); owner(x, { x: 760, y: 900, pose: LEANIN }); const m = l > 0.3 ? "lick" : y > 0.3 ? "yawn" : "closed"; dog(x, { x: 1080, y: 900, s: 0.85, sit: 1, flip: h < 0.5 || y > 0.3, eyes: m === "yawn" ? "closed" : "dot", mouth: m, ear: 0.4, tail: 6, look: h > 0.5 && y < 0.3 ? -0.2 : 0.3, rim: WARM }); }), p: [["A HEAD TURN", 1400, 200, "turns", GOLD], ["A YAWN", 1400, 310, "yawns", GOLD], ["A LIP LICK", 1400, 420, "licks", GOLD]] },
  /* 18 */ { k: "most people read that as", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 760, y: 900 }); dog(x, { x: 1060, y: 900, s: 0.85, sit: 1, flip: true, eyes: "dot", mouth: "lick", ear: 0.4, tail: 6, rim: WARM }); }), p: [["BOREDOM?", 760, 200, "boredom", TEAL], ["A QUIRKY HABIT?", 1160, 310, "quirky", TEAL]] },
  /* 19 */ { k: "sometimes it is but these", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 340, GOLD, 0.3 * wk(u, i, "calming")); signalTrio(x, t, [1, 1, 1]); }), p: [["CALMING SIGNALS", 960, 200, "calming", GOLD], ["CAN MEAN DISCOMFORT", 960, 940, "discomfort", TEAL]] },
  /* 20 */ { k: "it can be your dog", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 960, y: 880, s: 1, sit: 1, flip: true, eyes: "dot", mouth: "lick", ear: 0.3, look: -0.2, tail: -4, rim: WARM }); }), p: [["QUIETLY SAYING", 960, 160, "quietly", TEAL], ["\"THIS IS TOO MUCH\"", 960, 270, "too", GOLD]] },
  /* 21 */ { k: "the fix when you see", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const b = ramp(u, wordTime(i, "back"), wordTime(i, "back") + 1, E.out), c = ramp(u, wordTime(i, "come"), wordTime(i, "come") + 1.2, E.inOut); owner(x, { x: lerp(760, 520, b), y: 900, pose: b > 0.5 ? STAND : LEANIN }); dog(x, { x: lerp(1160, 860, c), y: 900, s: 0.85, sit: c < 0.05 || c > 0.95 ? 1 : 0, walk: c > 0.05 && c < 0.95 ? t * 22 : undefined, flip: true, eyes: c > 0.9 ? "happy" : "dot", ear: 0.5, tail: wag(t, c), rim: WARM }); }), p: [["THE FIX: BACK OFF A LITTLE", 960, 160, "back", GOLD], ["A FEW FEET OF SPACE", 960, 270, "few", TEAL], ["LET THEM COME TO YOU", 960, 380, "come", GOLD]] },
  /* 22 */ { k: "listening to a quiet no", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 700, 700, 320, GOLD, 0.35 * wk(u, i, "-builds")); owner(x, { x: 520, y: 900, pose: KNEEL }); dog(x, { x: 840, y: 900, s: 0.85, sit: 1, flip: true, eyes: "happy", ear: 0.6, look: 0.4, tail: wag(t, 1), rim: WARM }); }), p: [["LISTENING TO A QUIET NO", 960, 160, "listening", TEAL], ["BUILDS TRUST", 960, 270, "-builds", GOLD]] },
  // 5 · #6 SLEEPING MUCH MORE THAN USUAL
  /* 23 */ { k: "number six sleeping much more", f: (x, t, u, d) => numCard(x, t, u, d, 6, "SLEEPING MUCH MORE THAN USUAL"), s: [["chime", 0.1, -20]] },
  /* 24 */ { k: "most adult dogs sleep around", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { clockFace(x, 1360, 500, 150, 2 + 6 * ramp(u, 0, d), 0); dog(x, { x: 720, y: 880, s: 0.95, lie: 1, chin: 1, flip: true, eyes: "closed", ear: 0.3, tail: 4, rim: WARM }); zzz(x, t, 560, 700, 1); }), p: [["12 TO 14 HOURS A DAY", 960, 200, "12", GOLD]] },
  /* 25 */ { k: "so sleep itself isn't the", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 1000, y: 880, s: 1, lie: 1, chin: 1, flip: true, eyes: "closed", ear: 0.3, tail: 4, rim: WARM }); zzz(x, t, 840, 700, 1); }), p: [["SLEEP ISN'T THE PROBLEM", 960, 160, "sleep", TEAL], ["A CHANGE IS", 960, 270, "change", GOLD]] },
  /* 26 */ { k: "if your dog used to", f: (x, t, u, d, i) => homeDoor(x, t, u, d, { bag: true, dog: { x: 900, lie: 1, chin: 1 - 0.3 * wk(u, i, "barely"), eyes: wk(u, i, "barely") > 0.5 ? "dot" : "closed", mouth: "closed", ear: 0.3, tail: 4, look: 0.3 } }), p: [["USED TO GREET YOU AT THE DOOR", 620, 160, "greet", GOLD], ["NOW BARELY LIFTS THEIR HEAD", 620, 270, "barely", ICE]] },
  /* 27 */ { k: "sleeping more can come from", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 1000, y: 880, s: 1, lie: 1, chin: 1, flip: true, eyes: "dot", ear: 0.2, tail: 2, rim: WARM }); alpha(x, wk(u, i, "stress"), () => stormIcon(x, t, 620, 420)); alpha(x, wk(u, i, "illness"), () => iconVet(x, 1380, 440)); }), p: [["STRESS", 620, 200, "stress", ICE], ["ILLNESS OR PAIN", 1380, 200, "illness", TEAL]] },
  /* 28 */ { k: "so if it's new and", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { iconPop(x, ramp(u, 0.2, d), 960, 540, () => iconVet(x, 0, 0)); }), p: [["NEW, AND LASTS MORE THAN A FEW DAYS", 960, 200, "lasts", TEAL], ["START WITH YOUR VET", 960, 860, "vet", GOLD]] },
  /* 29 */ { k: "a dog who sleeps all", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 760, 340, ICE, 0.2); dog(x, { x: 1060, y: 880, s: 1.1, lie: 1, chin: 1, flip: true, eyes: "sad", ear: 0.2, tail: -2, rim: WARM }); }), p: [["NOT NECESSARILY LAZY", 960, 160, "lazy", TEAL], ["JUST WORN OUT", 960, 270, "worn", ICE]] },
  /* 30 */ { k: "if your vet says your", f: (x, t, u, d) => walkScene(x, t, u, d, { ox: lerp(500, 820, u / d), dx: lerp(900, 1220, u / d), owalk: true, dwalk: true, happy: true, lamp: false, lx: 2400 }), p: [["ONE SHORT, PREDICTABLE WALK", 960, 160, "short", GOLD], ["SAME TIME EACH DAY", 960, 270, "same", TEAL]] },
  /* 31 */ { k: "a steady routine gives a", f: (x, t, u, d) => vd(x, t, u, d, (x) => daysGrid(x, 960, 560, Math.floor(15 * ramp(u, 0.1, Math.min(d - 0.2, 2.2))))), p: [["A STEADY ROUTINE", 960, 200, "steady", GOLD], ["SOMETHING RELIABLE TO COUNT ON", 960, 880, "reliable", TEAL]] },
  // 6 · #5 FLINCHING AT SOUNDS
  /* 32 */ { k: "number five flinching at sounds", f: (x, t, u, d) => numCard(x, t, u, d, 5, "FLINCHING AT SOUNDS"), s: [["chime", 0.1, -20]] },
  /* 33 */ { k: "a door closes down the", f: (x, t, u, d, i) => hall(x, t, u, d, { cam: { cx: 960, cy: 580, s0: 1.08 }, dog: null, extra: (x) => { alpha(x, wk(u, i, "door") * (1 - wk(u, i, "someone")), () => soundWave(x, 1320, 420, u, ICE)); alpha(x, wk(u, i, "drops"), () => { spoon(x, 520, FLOOR - 20, 20); soundWave(x, 560, 760, u, ICE); }); dog(x, { x: 1080, y: FLOOR, s: 0.78, lie: 1, chin: 1 - wk(u, i, "door"), eyes: "dot", ear: 0.4 + 0.5 * wk(u, i, "door"), tail: 4, rim: WARM, flip: true }); } }), p: [["A DOOR CLOSES", 1320, 200, "door", TEAL], ["A SPOON DROPS", 600, 200, "drops", TEAL]] },
  /* 34 */ { k: "and your dog startles ears", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 960, y: 880, s: 1.1, sit: 0, rim: WARM, ...TENSE(t), look: 0.4 * Math.sin(t * 3) }); }), p: [["EARS BACK", 560, 300, "ears", ICE], ["BODY TENSE", 960, 200, "body", ICE], ["EYES SCANNING", 1360, 300, "eyes", ICE]] },
  /* 35 */ { k: "you might think they're just", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 760, y: 900, pose: LAUGH }); dog(x, { x: 1080, y: 900, s: 0.85, flip: true, rim: WARM, ...TENSE(t) }); }), p: [["JUST SENSITIVE?", 760, 200, "sensitive", TEAL], ["BEING DRAMATIC?", 1160, 310, "dramatic", TEAL]] },
  /* 36 */ { k: "but a dog who has", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 820, y: 880, s: 1, flip: false, rim: WARM, ...TENSE(t) }); level(x, 1360, 860, 460, ramp(u, wordTime(i, "stress"), wordTime(i, "stress") + 1.4, E.out), RED); }), p: [["NEWLY JUMPY", 820, 200, "newly", ICE], ["STRESS LEVEL HAS GONE UP", 1360, 200, "stress", RED]] },
  /* 37 */ { k: "and owners don't always notice", f: (x, t, u, d) => couchUp(x, t, u, d, { phone: 1, opose: pose({ ...SEAT, armR: [70, 90] }), dog: { flip: false, x: 900, y: FLOOR, s: 0.7, lie: 0, sit: 1, ...TENSE(t) } }), p: [["OWNERS DON'T ALWAYS NOTICE", 1300, 200, "owners", RED]] },
  /* 38 */ { k: "in a 2021 study from", f: (x, t, u, d) => vd(x, t, u, d, (x) => studyCard(x, 960, 540, "UC DAVIS", "2021", "DOGS AND HOUSEHOLD NOISES", ramp(u, 0.05, 0.4), 1000, 380)), p: [["A 2021 STUDY", 960, 200, "2021", GOLD]] },
  /* 39 */ { k: "researchers found that some owners", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { grey(x, { x: 760, y: 900, pose: wk(u, i, "amusement") > 0.5 ? LAUGH : STAND }); dog(x, { x: 1080, y: 900, s: 0.85, flip: true, rim: WARM, ...TENSE(t) }); }), p: [["UNDERESTIMATED THEIR DOGS' FEAR", 960, 160, "underestimated", ICE], ["RESPONDED WITH AMUSEMENT", 960, 270, "amusement", RED]] },
  /* 40 */ { k: "don't blast noises at your", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { soundWave(x, 760, 560, u, RED); soundWave(x, 1160, 560, u, RED); crossOut(x, 960, 560, 260, wk(u, i, "blast")); }), p: [["DON'T BLAST NOISES AT YOUR DOG", 960, 200, "blast", RED]] },
  /* 41 */ { k: "instead think about what changed", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { iconPop(x, ramp(u, wordTime(i, "schedule"), d), 480, 560, () => calendar(x, 0, 0, 3)); iconPop(x, ramp(u, wordTime(i, "less"), d), 960, 560, () => iconLeash(x, 0, 0)); iconPop(x, ramp(u, wordTime(i, "alone"), d), 1440, 560, () => clockFace(x, 0, 0, 110, 4, 0)); }), p: [["WHAT CHANGED RECENTLY?", 960, 180, "changed", GOLD], ["A NEW SCHEDULE", 480, 860, "schedule", TEAL], ["LESS EXERCISE", 960, 860, "less", TEAL], ["MORE TIME ALONE", 1440, 860, "alone", TEAL]] },
  /* 42 */ { k: "if the fear keeps growing", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => iconPop(x, ramp(u, 0.2, d), 960, 560, () => iconVet(x, 0, 0))), p: [["THE FEAR KEEPS GROWING", 960, 200, "fear", ICE], ["ASK YOUR VET", 960, 860, "ask", GOLD]] },
  // 7 · SUBSCRIBE
  /* 43 */ { k: "if this is changing how", f: (x, t, u, d) => SUBS(x, t, u, d), p: [["SUBSCRIBE", 960, 200, "subscribe", RED], ["MORE EVERY WEEK", 960, 310, "every", TEAL]] },
  // 8 · #4 LOSING INTEREST IN FOOD
  /* 44 */ { k: "number four losing interest in", f: (x, t, u, d) => numCard(x, t, u, d, 4, "LOSING INTEREST IN FOOD"), s: [["chime", 0.1, -20]] },
  /* 45 */ { k: "you put the bowl down", f: (x, t, u, d, i) => { const w = wordTime(i, "walks"), s = wordTime(i, "sniffs"), a = wordTime(i, "away"); const inn = ramp(u, w, s), out = ramp(u, a, a + 1.4); living(x, t, u, d, { cam: { cx: 1100, cy: 600, s0: 1.12 }, dog: null, extra: (x) => { bowl(x, 1250, FLOOR - 4, 1); const dx = out > 0 ? lerp(1420, 1900, out) : lerp(1900, 1420, inn); const moving = (inn > 0 && inn < 1) || (out > 0 && out < 1); dog(x, { x: dx, y: FLOOR, s: 0.8, flip: out === 0, walk: moving ? t * 24 : undefined, look: u > s && u < a ? -0.9 : 0, head: u > s && u < a ? 18 : 0, ear: 0.4, tail: 6, rim: WARM }); } }); }, p: [["SNIFFS IT", 900, 200, "sniffs", TEAL], ["WALKS AWAY", 900, 310, "away", RED]] },
  /* 46 */ { k: "or they eat but slowly", f: (x, t, u, d, i) => living(x, t, u, d, { cam: { cx: 1300, cy: 660, s0: 1.35, s1: 1.38 }, dog: null, extra: (x) => { bowl(x, 1250, FLOOR - 4, 1); dog(x, { x: 1420, y: FLOOR, s: 0.8, flip: true, look: -0.9, head: 18 + 4 * Math.sin(t * 1.2), ear: 0.3, tail: -4, eyes: "sad", rim: WARM }); } }), p: [["SLOWLY", 1300, 200, "slowly", ICE], ["WITHOUT THE EXCITEMENT", 1300, 310, "without", ICE]] },
  /* 47 */ { k: "appetite changes can be an", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { bowl(x, 760, 880, 1); dog(x, { x: 1060, y: 880, s: 0.9, sit: 1, flip: true, eyes: "dot", ear: 0.3, look: -0.4, tail: 0, rim: WARM }); }), p: [["AN EARLY SIGN", 960, 160, "early", GOLD], ["STRESS ISN'T THE ONLY CAUSE", 960, 270, "only", TEAL]] },
  /* 48 */ { k: "dental pain and illness can", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => iconPop(x, ramp(u, 0.2, d), 960, 560, () => iconVet(x, 0, 0))), p: [["DENTAL PAIN", 760, 200, "dental", TEAL], ["ILLNESS", 1160, 200, "illness", TEAL], ["SEE YOUR VET FIRST", 960, 860, "first", GOLD]] },
  /* 49 */ { k: "if your vet gives the", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { tick(x, 700, 560, 1.6, "#3cc47c", wk(u, i, "clear")); alpha(x, wk(u, i, "mealtime"), () => bowl(x, 1260, 640, 1)); }), p: [["THE ALL CLEAR", 700, 200, "clear", "#3cc47c"], ["LOOK AT MEALTIME", 1260, 200, "mealtime", GOLD]] },
  /* 50 */ { k: "is the bowl in a", f: (x, t, u, d, i) => living(x, t, u, d, { cam: { cx: 1100, cy: 580, s0: 1.08 }, dog: null, extra: (x) => { bowl(x, 1250, FLOOR - 4, 1); grey(x, { x: lerp(1900, 600, (u * 0.35) % 1), y: FLOOR, flip: true, pose: pose(walk(t * 7.5)) }); alpha(x, wk(u, i, "another"), () => dog(x, { x: 1600, y: FLOOR, s: 0.7, ...WOLF, sit: 1, flip: true, eyes: "dot", tail: 10, rim: null })); dog(x, { x: 900, y: FLOOR, s: 0.75, sit: 1, eyes: "dot", ear: 0.3, tail: -4, rim: WARM }); } }), p: [["A BUSY SPOT?", 900, 200, "busy", TEAL], ["NEAR ANOTHER PET?", 1500, 310, "another", TEAL]] },
  /* 51 */ { k: "moving it somewhere quieter can", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 700, 320, GOLD, 0.3 * wk(u, i, "quieter")); bowl(x, 860, 880, 1); dog(x, { x: 1060, y: 880, s: 0.85, flip: true, look: -0.9, head: 18, eyes: "happy", ear: 0.6, tail: wag(t, 0.8), rim: WARM }); }), p: [["SOMEWHERE QUIETER", 960, 200, "quieter", GOLD]] },
  // 9 · #3 HIDING, OR CHOOSING A DIFFERENT ROOM
  /* 52 */ { k: "number three hiding or choosing", f: (x, t, u, d) => numCard(x, t, u, d, 3, "HIDING, OR CHOOSING A DIFFERENT ROOM"), s: [["chime", 0.1, -20]] },
  /* 53 */ { k: "you're in the living room", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { divider(x); owner(x, { x: 480, y: 900 }); alpha(x, 1, () => { dogBed(x, 1420, 880, 1); dog(x, { x: 1440, y: 860, s: 0.7, lie: 1, chin: 1, flip: true, eyes: "dot", ear: 0.3, tail: 2, rim: WARM }); }); }), p: [["LIVING ROOM", 480, 200, "living", TEAL], ["BEDROOM", 1440, 200, "bedroom", ICE]] },
  /* 54 */ { k: "you call them they come", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { divider(x); const c = ramp(u, wordTime(i, "come"), wordTime(i, "come") + 1.4, E.inOut), b = ramp(u, wordTime(i, "drift"), wordTime(i, "drift") + 1.6, E.inOut); owner(x, { x: 480, y: 900 }); alpha(x, wk(u, i, "call"), () => soundWave(x, 600, 560, u, GOLD)); dogBed(x, 1420, 880, 1); const dx = b > 0 ? lerp(760, 1440, b) : lerp(1440, 760, c); const mv = (c > 0 && c < 1) || (b > 0 && b < 1); dog(x, { x: dx, y: 880, s: 0.7, flip: b === 0, walk: mv ? t * 22 : undefined, sit: !mv && c >= 1 && b === 0 ? 1 : 0, lie: !mv && (c === 0 || b >= 1) ? 1 : 0, eyes: "dot", ear: 0.4, tail: 4, rim: WARM }); }), p: [["THEY COME", 960, 200, "come", TEAL], ["THEN DRIFT BACK", 960, 310, "drift", ICE]] },
  /* 55 */ { k: "this often gets read as", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { divider(x); owner(x, { x: 480, y: 900, pose: LAUGH }); dogBed(x, 1420, 880, 1); dog(x, { x: 1440, y: 860, s: 0.7, lie: 1, chin: 1, flip: true, eyes: "dot", ear: 0.3, tail: 2, rim: WARM }); }), p: [["INDEPENDENCE?", 480, 200, "independence", TEAL], ["\"NOT CLINGY\"", 480, 310, "clingy", TEAL]] },
  /* 56 */ { k: "but a dog who keeps", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 380, y: 900, s: 0.8 }); arrowTo(x, 560, 760, 1200, 760, ramp(u, wordTime(i, "distance"), wordTime(i, "distance") + 1), rgba("#f6efe2", 0.4)); dog(x, { x: 1480, y: 880, s: 0.8, lie: 1, chin: 1, flip: false, eyes: "sad", ear: 0.2, tail: -2, rim: WARM }); }), p: [["CHOOSING DISTANCE", 960, 200, "distance", ICE], ["MAY BE WITHDRAWING", 960, 310, "withdrawing", RED]] },
  /* 57 */ { k: "it doesn't always mean unhappiness", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 960, y: 880, s: 1, lie: 1, chin: 1, flip: true, eyes: "wide", ear: 0.2, tail: -6, rim: WARM }); alpha(x, wk(u, i, "pain"), () => iconVet(x, 1460, 520)); }), p: [["NOT ALWAYS UNHAPPINESS", 960, 160, "unhappiness", TEAL], ["PAIN, OR SCARED", 960, 270, "pain", ICE]] },
  /* 58 */ { k: "but if your dog has", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { corner(x, 960, 780); dog(x, { x: 980, y: 880, s: 0.8, lie: 1, chin: 1, flip: true, eyes: "sad", ear: 0.2, tail: -6, rim: null }); }), p: [["CORNERS OR CLOSETS", 960, 200, "corners", ICE], ["ASK WHAT'S DIFFERENT", 960, 960, "ask", GOLD]] },
  /* 59 */ { k: "the fix don't drag them", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 760, y: 900, pose: REACH }); dogBed(x, 1180, 880, 1); dog(x, { x: 1200, y: 860, s: 0.7, lie: 1, chin: 1, flip: true, eyes: "wide", ear: 0.2, tail: -6, rim: WARM }); crossOut(x, 980, 600, 200, wk(u, i, "drag")); }), p: [["THE FIX", 960, 160, "fix", GOLD], ["DON'T DRAG THEM BACK", 960, 270, "drag", RED]] },
  /* 60 */ { k: "go sit quietly near where", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 760, 340, GOLD, 0.3 * wk(u, i, "calm")); owner(x, { x: 640, y: 900, pose: FLOORLEGS }); dogBed(x, 1180, 880, 1); dog(x, { x: 1200, y: 860, s: 0.7, lie: 1, chin: 1, flip: true, eyes: wk(u, i, "calm") > 0.5 ? "happy" : "dot", ear: 0.4, tail: 6, rim: WARM }); }), p: [["SIT QUIETLY NEARBY", 960, 160, "sit", GOLD], ["NO COMMANDS", 960, 270, "commands", TEAL], ["JUST CALM COMPANY", 960, 380, "calm", GOLD]] },
  // 10 · #2 LOSING INTEREST IN PLAY
  /* 61 */ { k: "number two losing interest in", f: (x, t, u, d) => numCard(x, t, u, d, 2, "LOSING INTEREST IN PLAY"), s: [["chime", 0.1, -20]] },
  /* 62 */ { k: "you pick up the toy", f: (x, t, u, d, i) => { const l = wk(u, i, "lies"); living(x, t, u, d, { cam: { cx: 960, cy: 600, s0: 1.12 }, dog: null, extra: (x) => { owner(x, { x: 640, y: FLOOR, pose: pose({ armR: [70, 20] }) }); toyBall(x, 760, FLOOR - 330, 0.6); dog(x, { x: 1060, y: FLOOR, s: 0.8, flip: true, sit: l < 0.5 ? 1 : 0, lie: l, chin: l, eyes: "dot", ear: 0.3, look: 0.4 * (1 - l), tail: 2, rim: WARM }); } }); }, p: [["A LOOK, A SNIFF", 1300, 200, "sniff", TEAL], ["LIES BACK DOWN", 1300, 310, "lies", ICE]] },
  /* 63 */ { k: "or they play for 30", f: (x, t, u, d, i) => { const w = ramp(u, wordTime(i, "walk"), wordTime(i, "walk") + 1.6); living(x, t, u, d, { cam: { cx: 960, cy: 600, s0: 1.12 }, dog: null, extra: (x) => { toyRing(x, 860, FLOOR - 30, 0.8); dog(x, { x: lerp(1000, 1500, w), y: FLOOR, s: 0.8, flip: w === 0, bow: w === 0 ? 1 : 0, walk: w > 0 && w < 1 ? t * 22 : undefined, eyes: w > 0 ? "dot" : "happy", ear: w > 0 ? 0.2 : 0.8, tail: w > 0 ? -4 : wag(t, 1), rim: WARM }); } }); }, p: [["30 SECONDS", 960, 200, "30", TEAL], ["THEN WALKS AWAY, FLAT", 960, 310, "flat", ICE]] },
  /* 64 */ { k: "this isn't a dog who", f: (x, t, u, d) => vd(x, t, u, d, (x) => { toyRing(x, 760, 860, 0.8); dog(x, { x: 1100, y: 880, s: 1, lie: 1, chin: 1, flip: true, eyes: "dot", ear: 0.2, tail: -2, rim: WARM }); }), p: [["NOT JUST PLAYED OUT", 960, 200, "played", TEAL]] },
  /* 65 */ { k: "this is a dog who", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 640, y: 900, pose: pose({ armR: [70, 20] }) }); toyBall(x, 760, 570, 0.6); dog(x, { x: 1160, y: 880, s: 0.9, lie: 1, chin: 1, flip: false, eyes: "dot", ear: 0.2, tail: -2, rim: WARM }); }), p: [["STOPPED STARTING PLAY", 960, 160, "starting", ICE], ["STOPPED RESPONDING", 960, 270, "responding", RED]] },
  /* 66 */ { k: "losing interest in things a", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { [[toyBall, 620], [toyBone, 960], [toyRing, 1300]].forEach(([f, cx], j) => alpha(x, lerp(1, 0.25, ramp(u, 0.6 + j * 0.3, 1.4 + j * 0.3)), () => f(x, cx, 560, 0.9))); }), p: [["THINGS THEY USED TO ENJOY", 960, 200, "things", TEAL], ["ANHEDONIA", 960, 860, "anhedonia", GOLD]] },
  /* 67 */ { k: "it can be linked to", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { alpha(x, wk(u, i, "chronic"), () => stormIcon(x, t, 620, 520)); alpha(x, wk(u, i, "vet"), () => iconVet(x, 1300, 540)); }), p: [["CHRONIC STRESS", 620, 200, "chronic", ICE], ["PAIN OR ILLNESS", 1300, 200, "pain", TEAL], ["A VET CHECK TOO", 960, 880, "vet", GOLD]] },
  /* 68 */ { k: "a dog who stops playing", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 700, 320, GOLD, 0.25 * wk(u, i, "caring")); dog(x, { x: 1000, y: 880, s: 1, sit: 1, flip: true, eyes: "sad", ear: 0.3, look: 0.3, tail: 0, rim: WARM }); }), p: [["HASN'T STOPPED CARING", 960, 160, "caring", GOLD], ["STOPPED EXPECTING GOOD THINGS", 960, 270, "expecting", ICE]] },
  /* 69 */ { k: "don't push harder with the", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const p = wk(u, i, "pressure"); owner(x, { x: lerp(760, 560, p), y: 900, pose: p > 0.5 ? STAND : PUSH }); alpha(x, 1 - p, () => toyBall(x, 900, 640, 0.6)); dog(x, { x: 1160, y: 880, s: 0.9, lie: 1, chin: 1 - 0.5 * p, flip: true, eyes: "dot", ear: 0.3, tail: 2, rim: WARM }); }), p: [["DON'T PUSH HARDER", 960, 160, "push", RED], ["TAKE THE PRESSURE OFF", 960, 270, "pressure", GOLD]] },
  /* 70 */ { k: "try scatter feeding hide a", f: (x, t, u, d, i) => { const s = wordTime(i, "sniff"); const k = ramp(u, wordTime(i, "hide"), wordTime(i, "hide") + 1.2); living(x, t, u, d, { cam: { cx: 1100, cy: 640, s0: 1.2, s1: 1.24 }, dog: null, extra: (x) => { scatter(x, k, u > s ? Math.floor(ramp(u, s, d) * 3) : 0); dog(x, { x: lerp(500, 1200, ramp(u, s, d)), y: FLOOR, s: 0.8, walk: u > s ? t * 16 : undefined, look: -0.9, head: 18, ear: 0.7, tail: wag(t, 1), rim: WARM }); } }); }, p: [["SCATTER FEEDING", 1100, 200, "scatter", GOLD], ["SNIFF AND SEARCH AT THEIR OWN PACE", 1100, 310, "sniff", TEAL]] },
  /* 71 */ { k: "in a 2020 study dogs", f: (x, t, u, d) => vd(x, t, u, d, (x) => studyCard(x, 960, 540, "APPLIED ANIMAL BEHAVIOUR SCIENCE", "2020", "PET DOGS", ramp(u, 0.05, 0.4), 1000, 380)), p: [["A 2020 STUDY", 960, 200, "2020", GOLD], ["MORE OPTIMISTIC", 960, 880, "optimistic", GOLD]] },
  /* 72 */ { k: "and it lets them succeed", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 700, 320, GOLD, 0.35 * wk(u, i, "succeed")); treat(x, 820, 860); dog(x, { x: 1060, y: 880, s: 0.95, flip: true, look: -0.9, head: 18, eyes: "happy", ear: 0.8, tail: wag(t, 1.2), rim: WARM }); }), p: [["SUCCEED ON THEIR OWN TERMS", 960, 200, "succeed", GOLD]] },
  // 11 · #1 WHEN YOUR DOG STOPS CHECKING IN
  /* 73 */ { k: "number one when your dog", f: (x, t, u, d) => numCard(x, t, u, d, 1, "WHEN YOUR DOG STOPS CHECKING IN"), s: [["chime", 0.1, -20]] },
  /* 74 */ { k: "most people never notice this", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 700, y: 900 }); dog(x, { x: 1160, y: 900, s: 0.85, sit: 1, flip: false, eyes: "dot", ear: 0.3, tail: 0, rim: WARM }); }), p: [["MOST PEOPLE NEVER NOTICE", 960, 160, "never", ICE], ["IT LOOKS LIKE NOTHING", 960, 270, "nothing", TEAL]] },
  /* 75 */ { k: "a connected dog checks in", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 360, GOLD, 0.3); owner(x, { x: 760, y: 900 }); dog(x, { x: 1060, y: 900, s: 0.85, sit: 1, flip: true, eyes: "happy", ear: 0.6, look: 0.6, tail: wag(t, 0.8), rim: WARM }); dotLine(x, 1020, 560, 820, 380, u); }), p: [["A CONNECTED DOG CHECKS IN", 960, 160, "checks", GOLD], ["THROUGH THE DAY", 960, 270, "through", TEAL]] },
  /* 76 */ { k: "they glance back on a", f: (x, t, u, d, i) => walkScene(x, t, u, d, { ox: lerp(500, 760, u / d), dx: lerp(960, 1220, u / d), owalk: true, dwalk: true, happy: true, lamp: false, lx: 2400, dog: { flip: wk(u, i, "glance") > 0.5 && wk(u, i, "look") < 0.5, look: 0.3 } }), p: [["A GLANCE BACK ON A WALK", 960, 160, "glance", GOLD], ["LOOKING UP TO FIND YOUR FACE", 960, 270, "look", GOLD]] },
  /* 77 */ { k: "nudge you or settle where", f: (x, t, u, d, i) => couchLean(x, t, u, d, { opose: pose({ ...SEAT, armL: [60 + 10 * Math.sin(t * 6), 20] }), dog: { eyes: "happy", look: 0.6, head: -10 } }), p: [["A NUDGE", 1320, 160, "nudge", GOLD], ["SETTLING WHERE THEY CAN SEE YOU", 1320, 270, "settle", TEAL]] },
  /* 78 */ { k: "dogs really do look to", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 820, y: 900 }); dog(x, { x: 1080, y: 900, s: 0.85, sit: 1, flip: true, eyes: "dot", ear: 0.7, look: 0.6, tail: 10, rim: WARM }); dotLine(x, 1040, 560, 840, 380, u); }), p: [["DOGS REALLY DO LOOK TO US", 960, 160, "look", GOLD]] },
  /* 79 */ { k: "in a 2013 study in", f: (x, t, u, d) => vd(x, t, u, d, (x) => studyCard(x, 960, 540, "PLOS ONE", "2013", "THE SECURE BASE EFFECT", ramp(u, 0.05, 0.4), 1000, 380)), p: [["A 2013 STUDY", 960, 200, "2013", GOLD]] },
  /* 80 */ { k: "dogs worked longer at a", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { divider(x); glow(x, 520, 700, 300, GOLD, 0.35 * wk(u, i, "present")); puzzle(x, 380, 820, 0.6 + 0.4 * Math.sin(t * 4)); dog(x, { x: 560, y: 880, s: 0.6, flip: true, look: -0.8, head: 14, eyes: "happy", ear: 0.7, tail: wag(t, 1), rim: WARM }); owner(x, { x: 760, y: 900, s: 0.7, flip: true }); alpha(x, wk(u, i, "alone"), () => { puzzle(x, 1300, 820, 0); dog(x, { x: 1500, y: 880, s: 0.6, sit: 1, flip: true, eyes: "dot", ear: 0.3, tail: 0, rim: null }); }); }), p: [["OWNER PRESENT: WORKED LONGER", 520, 200, "longer", GOLD], ["ALONE", 1400, 200, "alone", ICE]] },
  /* 81 */ { k: "and a stranger didn't have", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { puzzle(x, 760, 820, 0); grey(x, { x: 1260, y: 900, s: 0.8, flip: true }); dog(x, { x: 960, y: 880, s: 0.7, sit: 1, flip: true, eyes: "dot", ear: 0.3, tail: 0, rim: null }); }), p: [["A STRANGER: NOT THE SAME EFFECT", 960, 200, "stranger", ICE]] },
  /* 82 */ { k: "researchers call this the secure", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 360, GOLD, 0.35 * wk(u, i, "secure")); owner(x, { x: 820, y: 900 }); dog(x, { x: 1080, y: 900, s: 0.85, sit: 1, flip: true, eyes: "happy", ear: 0.6, look: 0.6, tail: wag(t, 0.8), rim: WARM }); iconPop(x, ramp(u, wordTime(i, "secure"), d), 1440, 520, () => anchor(x, 0, 0, 0.9)); }), p: [["THE SECURE BASE EFFECT", 960, 200, "secure", GOLD]] },
  /* 83 */ { k: "so when a dog stops", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 700, y: 900 }); dog(x, { x: lerp(1060, 1260, ramp(u, 0.3, 2.5)), y: 900, s: 0.85, sit: 1, flip: false, eyes: "dot", ear: 0.3, tail: 0, rim: WARM }); alpha(x, 1 - wk(u, i, "faded"), () => dotLine(x, 1020, 560, 820, 380, u, rgba("#ffd9a6", 0.5))); }), p: [["STOPS LOOKING FOR YOU", 960, 160, "looking", ICE], ["THE CONNECTION HAS FADED", 960, 270, "faded", RED]] },
  /* 84 */ { k: "it isn't defiance it can", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 760, 340, ICE, 0.2); dog(x, { x: 1060, y: 880, s: 1.1, lie: 1, chin: 1, flip: true, eyes: "sad", ear: 0.2, tail: -4, rim: WARM }); }), p: [["NOT DEFIANCE", 960, 160, "defiance", TEAL], ["RESIGNATION", 960, 270, "resignation", ICE]] },
  /* 85 */ { k: "but there's good news this", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 360, GOLD, 0.35 * wk(u, i, "good")); owner(x, { x: 820, y: 900 }); dog(x, { x: 1080, y: 900, s: 0.85, sit: 1, flip: true, eyes: "dot", ear: 0.5, look: 0.3, tail: 10, rim: WARM }); }), p: [["GOOD NEWS", 960, 160, "good", GOLD], ["SOMETHING YOU CAN WORK ON", 960, 270, "work", TEAL]] },
  /* 86 */ { k: "once in a while say", f: (x, t, u, d, i) => living(x, t, u, d, { cam: { cx: 960, cy: 600, s0: 1.12 }, dog: null, extra: (x) => { owner(x, { x: 560, y: FLOOR }); alpha(x, wk(u, i, "name"), () => soundWave(x, 690, 520, u, GOLD)); dog(x, { x: lerp(1500, 1000, ramp(u, 0, d)), y: FLOOR, s: 0.8, flip: true, walk: t * 22, eyes: "dot", ear: 0.4 + 0.4 * wk(u, i, "name"), tail: 8, rim: WARM }); } }), p: [["SAY THEIR NAME WARMLY", 1300, 160, "name", GOLD], ["AS THEY WALK PAST", 1300, 270, "walk", TEAL]] },
  /* 87 */ { k: "and when they look give", f: (x, t, u, d, i) => living(x, t, u, d, { cam: { cx: 900, cy: 620, s0: 1.2, s1: 1.24 }, dog: null, extra: (x) => { owner(x, { x: 560, y: FLOOR, pose: KNEEL }); alpha(x, wk(u, i, "treat") * (1 - wk(u, i, "soft")), () => treat(x, 760, FLOOR - 200)); dog(x, { x: 920, y: FLOOR, s: 0.8, sit: 1, flip: true, eyes: "happy", ear: 0.7, look: 0.4, tail: wag(t, 1.2), rim: WARM }); } }), p: [["A TREAT", 1340, 160, "treat", GOLD], ["A SOFT WORD", 1340, 270, "soft", GOLD], ["A GENTLE SCRATCH", 1340, 380, "scratch", GOLD]] },
  /* 88 */ { k: "you're showing them that checking", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 360, GOLD, 0.35 * wk(u, i, "pays")); owner(x, { x: 780, y: 900, pose: KNEEL }); dog(x, { x: 1060, y: 900, s: 0.85, sit: 1, flip: true, eyes: "happy", ear: 0.7, look: 0.5, tail: wag(t, 1), rim: WARM }); }), p: [["CHECKING IN PAYS OFF", 960, 200, "pays", GOLD]] },
  /* 89 */ { k: "do it gently and consistently", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 760, y: 900 }); dog(x, { x: 1100, y: 900, s: 0.85, sit: 1, flip: true, eyes: "happy", ear: 0.6, look: 0.6, tail: wag(t, 0.8), rim: WARM }); alpha(x, wk(u, i, "glances"), () => dotLine(x, 1060, 560, 800, 380, u)); }), p: [["GENTLY AND CONSISTENTLY", 960, 160, "gently", TEAL], ["WATCH FOR THOSE GLANCES", 960, 270, "glances", GOLD]] },
  // 12 · CALLBACK + CLOSE
  /* 90 */ { k: "remember your dog in their", f: (x, t, u, d) => spot(x, t, u, d, { cam: { cx: 1100, cy: 640, s0: 1.35, s1: 1.4 } }), p: [["QUIET AND STILL", 1100, 200, "quiet", TEAL]] },
  /* 91 */ { k: "now you know stillness can", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { divider(x); glow(x, 520, 760, 300, GOLD, 0.3); dog(x, { x: 560, y: 880, s: 0.85, lie: 1, chin: 1, flip: true, eyes: "closed", ear: 0.4, tail: 8, rim: WARM }); alpha(x, wk(u, i, "two"), () => { glow(x, 1400, 760, 300, ICE, 0.2); dog(x, { x: 1440, y: 880, s: 0.85, lie: 1, chin: 1, flip: true, eyes: "sad", ear: 0.2, tail: -4, rim: WARM }); }); }), p: [["TWO DIFFERENT THINGS", 960, 200, "two", GOLD], ["HOW TO TELL THEM APART", 960, 920, "tell", TEAL]] },
  /* 92 */ { k: "all seven signs have one", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, u)), p: [["ALL SEVEN SIGNS", 960, 200, "seven", GOLD], ["THEY'RE QUIET", 960, 880, "quiet", TEAL]] },
  /* 93 */ { k: "they don't demand attention the", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 760, y: 900 }); dog(x, { x: 1080, y: 900, s: 0.85, sit: 1, flip: true, eyes: "dot", ear: 0.6, look: 0.6, tail: 10, rim: WARM }); alpha(x, wk(u, i, "missing"), () => dotLine(x, 1040, 560, 800, 380, u)); }), p: [["NOT LIKE BARKING", 960, 160, "barking", TEAL], ["ESPECIALLY THE MISSING CHECK-INS", 960, 270, "missing", GOLD]] },
  /* 94 */ { k: "and if you spotted one", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 340, GOLD, 0.25); owner(x, { x: 780, y: 900, pose: KNEEL }); dog(x, { x: 1060, y: 900, s: 0.85, sit: 1, flip: true, eyes: "happy", ear: 0.6, look: 0.5, tail: wag(t, 0.8), rim: WARM }); }), p: [["DON'T PANIC", 960, 160, "panic", GOLD], ["ONE SIGN ON ONE DAY ISN'T A PATTERN", 960, 270, "sign", TEAL]] },
  // the last 20 s: the right third stays quiet for the end screen
  /* 95 */ { k: "look for patterns and if", f: (x, t, u, d, i) => endStage(x, (x) => { owner(x, { x: 260, y: 900 }); dog(x, { x: 560, y: 900, s: 0.8, sit: 1, flip: true, look: 0.5, eyes: "dot", rim: WARM, tail: 10 }); alpha(x, wk(u, i, "call"), () => iconVet(x, 960, 640)); }), p: [["LOOK FOR PATTERNS", 760, 200, "patterns", GOLD], ["WORRIED? CALL YOUR VET", 760, 310, "call", TEAL]] },
  /* 96 */ { k: "pick one sign you recognized", f: (x, t, u, d, i) => endStage(x, (x) => { const pk = u > wordTime(i, "pick"); for (let j = 0; j < 7; j++) { const n = 7 - j, cx = 170 + (j % 4) * 220, cy = 470 + Math.floor(j / 4) * 260, on = pk && n === 3; alpha(x, ramp(u, 0.1 + j * 0.08, 0.4 + j * 0.08, E.out) * (pk && !on ? 0.4 : 1), () => { if (on) glow(x, cx, cy, 160, GOLD, 0.5); rect(x, cx - 85, cy - 105, 170, 210, on ? GOLD : "#f6efe2", 20); text(x, `#${n}`, cx, cy + 30, { size: 80, weight: 800, fill: "#2b2f3a", align: "center" }); }); } }), p: [["PICK ONE SIGN", 520, 200, "pick", GOLD], ["ONE SMALL CHANGE TODAY", 520, 1000, "change", TEAL]] },
  /* 97 */ { k: "your dog has been talking", f: (x, t, u, d, i) => endStage(x, (x) => { glow(x, 560, 700, 320, GOLD, 0.3); owner(x, { x: 380, y: FLOOR + 30, pose: FLOORLEGS }); dog(x, { x: 760, y: FLOOR + 30, s: 0.8, sit: 1, flip: true, look: 0.5, eyes: "happy", ear: 0.6, tail: wag(t, 0.8), rim: WARM }); }), p: [["TALKING TO YOU ALL ALONG", 620, 200, "talking", GOLD], ["LEARN THE LANGUAGE", 620, 310, "language", TEAL]] },
  /* 98 */ { k: "if there's a sign you", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 330, y: 900, s: 0.9, pose: KNEEL }); dog(x, { x: 760, y: 900, s: 0.8, sit: 1, flip: true, look: 0.5, eyes: "happy", rim: WARM, tail: wag(t, 1) }); }), p: [["COMMENT A SIGN TO EXPLAIN", 620, 200, "comments", GOLD]] },
  /* 99 */ { k: "and if you want another", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 300, y: 900, s: 0.9, pose: KNEEL }); dog(x, { x: 640, y: 900, s: 0.8, sit: 1, flip: true, look: 0.5, eyes: "happy", rim: WARM, tail: wag(t, 1) }); const k = ramp(u, 1.4, 1.8, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, "M 1180 650 L 1240 680 L 1180 710 Z", "#f6efe2"); }); }), p: [["LIKE", 900, 380, "another", TEAL], ["SUBSCRIBE", 900, 490, "want", RED], ["WATCH NEXT", 1000, 600, "here", GOLD]], s: [["signal", 1.6, -18]] },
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
