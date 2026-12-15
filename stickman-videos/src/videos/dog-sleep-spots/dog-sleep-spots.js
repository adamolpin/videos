// dog-sleep-spots.js — Video 27, "7 Sleeping Spots That Reveal How Your Dog Really Feels (Never Ignore #1)" — countdown on the
// V25/V26 template (fast hook, second beats, kinetic words and study tags, tools/precheck.mjs). Cold open: the dog curled up
// in the next room; #7 a separate room; #6 a tight ball; #5 back turned; #4 at your feet; #3 pressed against you (Emory 2015);
// subscribe; #2 close but not touching; #1 belly up (AKC chief veterinarian); the recap; the CTA.
// One owner only ("you", blue, with his face: white eyes + smile); others grey. On-screen numbers only as spoken.
import { C, E, W, H, STAND, alpha, at, clamp, circle, ellipse, figure, finish, glow, layer, lerp, line, linGrad, path, ramp, rect, rgba, text, voidBg, walk, wob } from "../../stickman/kit.js";
import { GOLD, TEAL, RED, ICE, pill, bubble, flatMap, flat } from "../../stickman/broll.js";
import { dog, hallway, livingRoom, brainHead, scent, crossOut, heart, testRoom, bowl, clockFace, particles, OUTFIT, WARM, FLOOR, DOG, dogHead, bedroom, sleeper } from "../dog-leave-house/dog.js";
import { WORDS } from "./words.js";

export const FPS = 24;
export const SECONDS = 410.6;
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

// ── V26 helpers ───────────────────────────────────────────────────────────────────────────────────────────────────
/** the evening living room: the owner on the couch (seated at 380), the dog across the room at dx */
const eve = (x, t, u, d, o = {}) =>
  living(x, t, u, d, {
    set: { eve: o.eve ?? 0.55 },
    cam: o.cam || { cx: 960, cy: 600, s0: 1.08 },
    dog: null,
    extra: (x) => {
      if (o.owner !== false) owner(x, { x: 380, y: 850, s: 0.85, pose: o.opose || SEAT, face: o.face });
      if (o.dog !== null) dog(x, { x: o.dx ?? 1420, y: FLOOR, s: 0.78, flip: true, rim: WARM, ear: 0.5, eyes: "dot", tail: 6, ...(o.dog || {}) });
      if (o.extra) o.extra(x);
    },
  });
const HANDOUT = pose({ ...SEAT, armR: [86, 4] });
const STILL = { ear: 0.45, eyes: "wide", tail: 0, look: -0.1 };
/** a small puddle on the floor */
const puddle = (x, cx, cy, k = 1) => alpha(x, 0.7 * k, () => ellipse(x, cx, cy, 70 * k, 14 * k, "#e8d27a"));
/** a pan on the floor */
const pan = (x, cx, cy) => { ellipse(x, cx, cy, 90, 26, "#7d8699"); rect(x, cx + 80, cy - 8, 130, 16, "#2b2f3a", 8); };
/** a front-loop harness, laid flat */
const harness = (x, cx, cy, s = 1) => at(x, cx, cy, 0, s, s, () => { x.save(); x.strokeStyle = "#d23b45"; x.lineWidth = 16; x.beginPath(); x.ellipse(-50, 0, 60, 80, 0, 0, Math.PI * 2); x.stroke(); x.beginPath(); x.ellipse(60, 0, 50, 64, 0, 0, Math.PI * 2); x.stroke(); x.restore(); circle(x, 6, -40, 16, "#e9c27a"); });
/** a towel */
const towel = (x, cx, cy) => { rect(x, cx - 90, cy - 60, 180, 120, "#6fb3c9", 14); for (let j = 0; j < 4; j++) line(x, cx - 70, cy - 30 + j * 20, cx + 70, cy - 30 + j * 20, 4, rgba("#ffffff", 0.35)); };
/** a warning triangle */
const warnSign = (x, cx, cy, s = 1) => at(x, cx, cy, 0, s, s, () => { path(x, "M 0 -110 L 110 80 L -110 80 Z", GOLD); rect(x, -10, -50, 20, 80, "#2b2f3a", 8); circle(x, 0, 54, 12, "#2b2f3a"); });
const BACKOFF = pose({ lean: -12, armR: [60, -30], armL: [40, -20] });

// ── the dog on its back (from V-belly) ──
const bellyBody = (x, t, o, m) => {
  const col = (c) => m.mono ?? c;
  const g = m.grow ?? 0;
  const B = col(o.color ?? DOG.body), D = col(o.dark ?? DOG.dark), L = col(o.light ?? DOG.light);
  const tense = o.tense ? 1 : 0, sleep = o.sleep ? 1 : 0;
  const wig = tense || sleep ? 0 : o.wiggle ?? 0.6;
  const leg = 34 + g * 2;
  at(x, 0, -70, wig * 3.5 * Math.sin(t * 7), 1, 1, () => {
    x.translate(0, 70);
    const hip = [-100, -66], sh = [80, -66];
    const fl = (i) => (tense ? 0 : 7 * Math.sin(t * (sleep ? 1.2 : 3.4) + i * 1.7));
    // tail: loose = out along the floor, wagging; tense = tucked up between the hind legs (drawn later)
    if (!tense) {
      const w = sleep ? 0 : Math.sin(t * 12) * (o.wag ?? 1);
      x.save(); x.strokeStyle = D; x.lineCap = "round"; x.lineWidth = 22 + g * 2; x.beginPath();
      x.moveTo(hip[0] - 20, hip[1] + 10); x.quadraticCurveTo(hip[0] - 90, hip[1] + 20 - 25 * w, hip[0] - 160, hip[1] + 30 - 55 * w); x.stroke(); x.restore();
    }
    const L1 = (a, b, c, cl) => { line(x, a[0], a[1], b[0], b[1], leg + 6, cl); line(x, b[0], b[1], c[0], c[1], leg, cl); };
    const legsAt = (near) => {
      const c = near ? B : D, n = near ? 0 : 1;
      if (tense) {
        L1([hip[0] + 10, hip[1] - 30], [-70 + n * 22, -180], [-28 + n * 18, -150], c);
        L1([sh[0] - 10, sh[1] - 30], [44 - n * 20, -182], [6 - n * 14, -152], c);
      } else {
        const pk = near ? clamp(o.paw ?? 0) : 0;
        L1([hip[0] + 10, hip[1] - 30], [-150 + n * 50 + fl(n), -205], [-110 + n * 40 + fl(n + 2), -255], c);
        L1([sh[0] - 10, sh[1] - 30], [lerp(70 - n * 30, 130, pk) + fl(n + 4), lerp(-205, -175, pk)], [lerp(115 - n * 25, 215, pk) + fl(n + 6), lerp(-222, -205, pk)], c);
      }
    };
    legsAt(false);
    line(x, hip[0], hip[1], sh[0], sh[1], 118 + g * 2, B);
    if (!m.mono) alpha(x, 0.9, () => line(x, hip[0] + 16, hip[1] - 32, sh[0] - 12, sh[1] - 32, 44, L));
    if (tense) { x.save(); x.strokeStyle = D; x.lineCap = "round"; x.lineWidth = 22 + g * 2; x.beginPath(); x.moveTo(hip[0] - 20, hip[1] - 10); x.quadraticCurveTo(hip[0] - 10, hip[1] - 70, hip[0] + 60, hip[1] - 64); x.stroke(); x.restore(); }
    legsAt(true);
    // neck + head resting on the floor
    const hc = [sh[0] + 102, -66];
    line(x, sh[0], sh[1], hc[0] - 10, hc[1], 80 + g * 2, B);
    if (!m.mono) at(x, lerp(sh[0], hc[0], 0.55), -66, 90, 1, 1, () => { rect(x, -44, -10, 88, 20, DOG.collar, 10); circle(x, -10, -18, 10, DOG.tag); });
    const ho = { ear: o.ear ?? (tense ? -0.2 : 0.1), eyes: o.eyes ?? (sleep ? "closed" : tense ? "whale" : "happy"), mouth: o.mouth ?? (sleep || tense ? "closed" : "pant") };
    at(x, hc[0], hc[1], o.head ?? (tense ? -6 : -28), 1, 1, () => dogHead(x, ho, m, B, D, L, g));
  });
};
const bellyDog = (x, t, o = {}) => {
  const s = o.s ?? 0.9;
  alpha(x, o.k ?? 1, () =>
    at(x, o.x ?? 1180, o.y ?? FLOOR, 0, o.flip ? -s : s, s, () => {
      if (o.rim !== null) { x.save(); x.translate(5, -5); bellyBody(x, t, o, { mono: WARM.color, grow: 5 }); x.restore(); }
      bellyBody(x, t, o, {});
    }),
  );
};
/** a dog that flops: lying (k < 0.5) then belly-up (k >= 0.5), with a quick crossfade */
const flop = (x, t, k, o = {}) => {
  const a = clamp((k - 0.35) / 0.3);
  if (a < 1) dog(x, { x: o.x ?? 1180, y: o.y ?? FLOOR, s: o.s ?? 0.9, lie: 1, flip: o.flip, ear: 0.4, eyes: "happy", rim: WARM, tail: wag(t, 0.6), opacity: 1 - a });
  if (a > 0) bellyDog(x, t, { ...o, k: a });
};

// ── V27 helpers ────────────────────────────────────────────────────────────────────────────────────────────────────
const BX = 260; // the bed: mattress x 260..1160, top y 640; the owner's head on the pillow at (380, 580)
/** the owner asleep in bed: closed eyes + his white smile; the blanket in his hoodie blue */
const ownerAsleep = (x, t, o = {}) => {
  sleeper(x, t, { bx: BX, blanket: OUTFIT.hoodie, ...o });
  x.save(); x.strokeStyle = "#f4ecd8"; x.lineWidth = 5; x.lineCap = "round"; x.beginPath(); x.arc(BX + 132, 600, 12, 0.35, Math.PI - 0.35); x.stroke(); x.restore();
};
/** the bedroom at night with the owner asleep; o.dog(x) draws the dog; o.door adds the bedroom door at the right */
const nightBed = (x, t, u, d, o = {}) => {
  const c = o.cam || {};
  layer(x, { cam: { cx: c.cx ?? 960, cy: c.cy ?? 560, s: push(u, d, c.s0 ?? 1, c.s1) } }, (x) => {
    bedroom(x, t, { bx: BX });
    if (o.door) { rect(x, 1700, 400, 200, 470, "#3a2c22", 8); rect(x, 1715, 415, 170, 455, "#5a4330", 6); circle(x, 1730, 650, 9, GOLD); }
    if (o.under) o.under(x);
    if (o.owner !== false) ownerAsleep(x, t, o.sleepO || {});
    if (o.dog) o.dog(x);
    if (o.extra) o.extra(x);
  });
};
/** dogs on the bed (all lying, eyes closed unless o.eyes) */
const bedDog = (x, t, o = {}) => dog(x, { x: 1000, y: 652, s: 0.5, lie: 1, chin: 1, eyes: "closed", ear: 0.25, tail: 6, flip: true, rim: WARM, ...o });
const FEET = { x: 1060 }, KNEES = { x: 880 }, HIP = { x: 720 };
const snug = (x, t, o = {}) => dog(x, { x: 860, y: 700, s: 0.62, lie: 1, chin: 1, eyes: "closed", ear: 0.2, tail: 10, flip: true, rim: WARM, ...o });
const backTurned = (x, t, o = {}) => dog(x, { x: 860, y: 652, s: 0.55, lie: 1, chin: 1, eyes: "closed", ear: 0.25, tail: 6, flip: false, rim: WARM, ...o });
const floorDog = (x, t, o = {}) => dog(x, { x: 1460, y: FLOOR, s: 0.7, lie: 1, chin: 1, eyes: "closed", ear: 0.25, tail: 8, flip: true, rim: WARM, ...o });
/** the curled-up ball: nose tucked toward the tail, legs folded in, body wrapped into a small circle (flip: head left) */
const ballBody = (x, t, m, o) => {
  const col = (c) => m.mono ?? c;
  const g = m.grow ?? 0;
  const B = col(DOG.body), D = col(DOG.dark), L = col(DOG.light);
  const br = Math.sin(t * 1.6) * 3;
  ellipse(x, -50, -64 - br / 2, 112 + g, 64 + g + br / 2, B);
  ellipse(x, 50, -52 - br / 2, 104 + g, 52 + g + br / 2, B);
  if (!m.mono) alpha(x, 0.85, () => ellipse(x, -40, -100 - br / 2, 80, 16, L));
  line(x, 0, -12, 110, -10, 26 + g, D);
  x.save(); x.strokeStyle = D; x.lineCap = "round"; x.lineWidth = 24 + g; x.beginPath(); x.moveTo(-150, -56); x.quadraticCurveTo(-176, -4, -80, -2); x.quadraticCurveTo(20, 2, 96, -16); x.stroke(); x.restore();
  at(x, 118, -58, 52, 0.62, 0.62, () => dogHead(x, { ear: 0.1, eyes: o.eyes ?? "closed", mouth: "closed" }, m, B, D, L, g));
};
const ballDog = (x, t, o = {}) => {
  const s = o.s ?? 0.9;
  alpha(x, o.k ?? 1, () => at(x, o.x ?? 960, o.y ?? FLOOR, 0, o.flip ? -s : s, s, () => {
    if (o.rim !== null) { x.save(); x.translate(5, -5); ballBody(x, t, { mono: WARM.color, grow: 5 }, o); x.restore(); }
    ballBody(x, t, {}, o);
  }));
};
/** two rooms at night: the owner asleep in the bedroom (left), the dog on its own bed in the next room (right) */
const apart = (x, t, u, d, o = {}) => layer(x, { cam: { cx: 960, cy: 560, s: push(u, d, 1, 1.03) } }, (x) => {
  at(x, 0, 260, 0, 0.56, 0.56, () => { bedroom(x, t, { bx: BX }); ownerAsleep(x, t); });
  x.fillStyle = linGrad(x, 0, 0, 0, FLOOR, [[0, "#2c3550"], [1, "#222a40"]]); x.fillRect(980, 0, 940, FLOOR);
  x.fillStyle = "#2f2419"; x.fillRect(980, FLOOR, 940, 300);
  rect(x, 950, 0, 40, 1080, "#151b2b");
  if (o.light) alpha(x, 0.12, () => path(x, "M 1060 300 L 1180 300 L 1260 870 L 980 870 Z", "#f6e7c4"));
  dogBed(x, 1450, FLOOR - 10, 1.0);
  if (o.dog !== false) (o.dog || ((x) => ballDog(x, t, { x: 1450, y: FLOOR - 26, s: 0.62, flip: true })))(x);
  if (o.extra) o.extra(x);
});
/** a thermometer icon: level 0..1, colour */
const thermo = (x, cx, cy, lvl, col = ICE, s = 1) => at(x, cx, cy, 0, s, s, () => {
  rect(x, -26, -150, 52, 190, "#f6efe2", 26); circle(x, 0, 60, 46, "#f6efe2");
  rect(x, -12, 40 - 170 * lvl, 24, 170 * lvl, col, 12); circle(x, 0, 60, 32, col);
});
/** a soft mattress: sag 0..1 */
const softBed = (x, cx, cy, sag = 1) => { path(x, `M ${cx - 160} ${cy - 40} Q ${cx} ${cy - 40 + 60 * sag} ${cx + 160} ${cy - 40} L ${cx + 160} ${cy + 30} L ${cx - 160} ${cy + 30} Z`, "#e9e4da"); rect(x, cx - 160, cy + 30, 320, 24, "#5a3f2c", 8); };
/** motion lines (a busy bed) */
const busy = (x, t, cx, cy, col = "#f6efe2") => { x.save(); x.strokeStyle = rgba(col, 0.8); x.lineWidth = 8; x.lineCap = "round"; for (let j = 0; j < 3; j++) { const o = Math.sin(t * 9 + j) * 8; x.beginPath(); x.moveTo(cx - 70 + o, cy - 50 + j * 50); x.quadraticCurveTo(cx, cy - 70 + j * 50 - o, cx + 70 + o, cy - 50 + j * 50); x.stroke(); } x.restore(); };
/** a sight cone from (cx, cy) toward dir (1 right, -1 left) */
const cone = (x, cx, cy, dir, k = 1, col = GOLD) => alpha(x, 0.28 * k, () => path(x, `M ${cx} ${cy} L ${cx + dir * 620} ${cy - 260} L ${cx + dir * 620} ${cy + 220} Z`, col));
/** a gap bracket between x0 and x1 at height y */
const gapMark = (x, x0, x1, y, k = 1, col = GOLD) => { if (k <= 0) return; const xm = lerp(x0, x1, 0.5), w = (x1 - x0) * k / 2; line(x, xm - w, y, xm + w, y, 6, col); line(x, xm - w, y - 22, xm - w, y + 22, 6, col); line(x, xm + w, y - 22, xm + w, y + 22, 6, col); };
/** heat rising (wavy lines) */
const heatUp = (x, t, cx, cy, k = 1, col = "#ff8a5c") => alpha(x, k, () => { x.save(); x.strokeStyle = col; x.lineWidth = 7; x.lineCap = "round"; for (let j = 0; j < 3; j++) { const p = (t * 0.7 + j / 3) % 1; alpha(x, Math.sin(Math.PI * p), () => { x.beginPath(); const y0 = cy - 140 * p; x.moveTo(cx - 50 + j * 50, y0); x.bezierCurveTo(cx - 30 + j * 50, y0 - 30, cx - 70 + j * 50, y0 - 60, cx - 50 + j * 50, y0 - 90); x.stroke(); }); } x.restore(); });
/** a highlight ring */
const ring = (x, cx, cy, rx, ry, k = 1, col = GOLD) => { if (k <= 0) return; x.save(); x.strokeStyle = col; x.lineWidth = 8; x.setLineDash([18, 14]); x.beginPath(); x.ellipse(cx, cy, rx * k, ry * k, 0, 0, Math.PI * 2); x.stroke(); x.restore(); };
/** the spot recap card for the countdown: #n */
const ballVoid = (x, t, u, d, o = {}) => vd(x, t, u, d, (x) => { if (o.glow) glow(x, 960, 720, 360, o.glowC ?? GOLD, o.glow); if (o.bed !== false) dogBed(x, 960, 880, 1.6); ballDog(x, t, { x: 960, y: 860, s: 1.25, flip: true, ...(o.dog || {}) }); if (o.extra) o.extra(x); });
const bellyVoid = (x, t, u, d, o = {}) => vd(x, t, u, d, (x) => { if (o.glow) glow(x, 960, 700, 360, o.glowC ?? GOLD, o.glow); bellyDog(x, t, { x: 1010, y: 860, s: 1.05, flip: true, sleep: true, ...(o.dog || {}) }); if (o.extra) o.extra(x); });
const PHOTO = pose({ armR: [70, -80], armL: [60, -70] });
const AWAKE = pose({ armR: [20, 30], armL: [10, 10] });

// ── the shots (k = the words the shot starts on; f gets i = this shot's index; kt = kinetic words; b2 = second beat) ──
const SH = [
  // 1 · COLD OPEN: the dog isn't at the door (cuts every 2–3 s)
  /* 1 */ { k: "", f: (x, t, u, d) => hall(x, t, u, d, { dog: null, cam: { s0: 1.05, s1: 1.08 } }), kt: [["PICTURE THIS", 960, 220, 0.1]] },
  /* 2 */ { k: "you come home after", f: (x, t, u, d) => hall(x, t, u, d, { dog: null, set: { door: 1 }, extra: (x) => owner(x, { x: 1240, y: FLOOR }) }), p: [["AFTER A LONG DAY", 960, 160, "long", TEAL]] },
  /* 3 */ { k: "and your dog doesn't", f: (x, t, u, d, i) => hall(x, t, u, d, { dog: null, extra: (x) => { owner(x, { x: 560, y: FLOOR, face: { mouth: "flat" } }); qMark(x, 820, 560, wk(u, i, "meet")); } }), kt: [["NOT AT THE DOOR", 1000, 130, "door", { col: ICE }]] },
  /* 4 */ { k: "you find them in", f: (x, t, u, d) => apart(x, t, u, d, { light: true }), p: [["IN THE NEXT ROOM", 1450, 160, "next", TEAL]] },
  /* 5 */ { k: "curled up tight", f: (x, t, u, d) => ballVoid(x, t, u, d), kt: [["CURLED UP TIGHT", 960, 220, "curled", { size: 84 }]] },
  /* 6 */ { k: "turned away from you", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 420, y: 900, face: { mouth: "flat" } }); dogBed(x, 1200, 880, 1.4); ballDog(x, t, { x: 1200, y: 862, s: 1.05, flip: false }); }), kt: [["TURNED AWAY FROM YOU", 960, 130, "turned", { col: ICE, size: 80 }]] },
  /* 7 */ { k: "barely moving and the", f: (x, t, u, d) => ballVoid(x, t, u, d, { dog: { s: 1.4, y: 880 } }), p: [["BARELY MOVING", 960, 160, "barely", ICE]] },
  /* 8 */ { k: "thought hits you", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 760, y: 900, pose: pose({ armR: [150, -150], armL: [10, 10] }), face: { mouth: "flat" } }); dogBed(x, 1300, 880, 1.1); ballDog(x, t, { x: 1300, y: 866, s: 0.8, flip: false }); }), p: [["AND THE THOUGHT HITS YOU", 960, 160, "thought", TEAL]] },
  /* 9 */ { k: "did i do something", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 760, y: 900, face: { mouth: "flat" } }); dogBed(x, 1300, 880, 1.1); ballDog(x, t, { x: 1300, y: 866, s: 0.8, flip: false }); }), kt: [["DID I DO SOMETHING WRONG?", 960, 130, "wrong", { col: ICE, size: 76 }]] },
  /* 10 */ { k: "do they even want", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 760, y: 900, face: { mouth: "flat" } }); dogBed(x, 1300, 880, 1.1); ballDog(x, t, { x: 1300, y: 866, s: 0.8, flip: false }); }), kt: [["DO THEY EVEN WANT ME AROUND?", 960, 130, "want", { col: ICE, size: 72 }]] },
  /* 11 */ { k: "most owners never stop", f: (x, t, u, d) => nightBed(x, t, u, d, { cam: { cx: 820, cy: 600, s0: 1.2, s1: 1.25 } }), p: [["MOST OWNERS NEVER ASK", 860, 160, "never", TEAL]] },
  /* 11b */ { k: "where their dog sleeps", f: (x, t, u, d, i) => nightBed(x, t, u, d, { dog: (x) => { alpha(x, wk(u, i, "sleeps"), () => bedDog(x, t, FEET)); alpha(x, wk(u, i, "why"), () => floorDog(x, t)); } }), p: [["WHERE THEY SLEEP", 760, 160, "where", TEAL], ["AND WHY", 1300, 270, "why", GOLD]] },
  /* 12 */ { k: "but that spot is", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { glow(x, 1060, 640, 220, GOLD, 0.45); bedDog(x, t, FEET); } }), kt: [["THAT SPOT", 960, 130, "spot", { col: GOLD }]] },
  /* 12b */ { k: "one of the most", f: (x, t, u, d) => nightBed(x, t, u, d, { cam: { cx: 1000, cy: 620, s0: 1.5, s1: 1.56 }, dog: (x) => { glow(x, 1060, 640, 220, GOLD, 0.45); bedDog(x, t, FEET); } }), kt: [["ONE OF THE MOST HONEST CLUES", 1000, 300, "honest", { col: GOLD, size: 64 }]] },
  /* 13 */ { k: "and it's easy to", f: (x, t, u, d) => ballVoid(x, t, u, d, { extra: (x) => qMark(x, 1250, 560, ramp(u, 0.3, 0.6)) }), p: [["EASY TO MISREAD", 960, 160, "misread", RED]] },
  // 2 · ROADMAP
  /* 14 */ { k: "today we're counting down", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, u)), kt: [["SEVEN SLEEPING SPOTS", 960, 230, "seven", { size: 80 }]] },
  /* 15 */ { k: "from the ones that", f: (x, t, u, d) => apart(x, t, u, d), p: [["CAN FEEL LIKE DISTANCE", 1450, 160, "distance", ICE]] },
  /* 16 */ { k: "looks like rejection but", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dogBed(x, 960, 880, 1.6); ballDog(x, t, { x: 960, y: 860, s: 1.25, flip: false }); }), p: [["LOOKS LIKE REJECTION", 960, 160, "rejection", RED], ["MEANS SOMETHING VERY DIFFERENT", 960, 270, "different", GOLD]] },
  /* 17 */ { k: "number three will surprise", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 3)), p: [["WILL SURPRISE A LOT OF PEOPLE", 960, 880, "surprise", TEAL]] },
  /* 18 */ { k: "and number one the", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 1)), p: [["THE MOST IMPORTANT", 960, 880, "important", GOLD], ["DON'T SKIP IT", 960, 200, "skip", RED]] },
  // 3 · #7 A SEPARATE ROOM
  /* 19 */ { k: "number seven a separate", f: (x, t, u, d) => numCard(x, t, u, d, 7, "A SEPARATE ROOM"), s: [["chime", 0.1, -20]] },
  /* 20 */ { k: "your dog could be", f: (x, t, u, d, i) => nightBed(x, t, u, d, { door: true, dog: (x) => { alpha(x, 0.5 * wk(u, i, "foot"), () => bedDog(x, t, FEET)); alpha(x, 0.5 * wk(u, i, "outside"), () => dog(x, { x: 1580, y: FLOOR, s: 0.6, lie: 1, chin: 1, eyes: "closed", ear: 0.25, tail: 6, flip: true, rim: WARM })); } }), p: [["AT THE FOOT OF YOUR BED", 1000, 160, "foot", TEAL], ["ON THE COUCH", 1000, 270, "couch", TEAL], ["RIGHT OUTSIDE YOUR DOOR", 1440, 380, "outside", TEAL]] },
  /* 21 */ { k: "instead they pick a", f: (x, t, u, d) => apart(x, t, u, d), kt: [["A ROOM WITHOUT YOU IN IT", 1440, 300, "without", { col: ICE, size: 64 }]] },
  /* 22 */ { k: "that can sting but", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 760, y: 900, face: { mouth: "flat" } }); rect(x, 1060, 400, 220, 470, "#3a2c22", 8); rect(x, 1075, 415, 190, 455, "#5a4330", 6); circle(x, 1090, 650, 9, GOLD); }), p: [["THAT CAN STING", 960, 160, "sting", ICE]] },
  /* 23 */ { k: "before you read it", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { alpha(x, ramp(u, 0.1, 0.4), () => { rect(x, 660, 470, 600, 150, "#f6efe2", 20); text(x, "REJECTION?", 960, 570, { size: 72, weight: 800, fill: "#2b2f3a", align: "center" }); }); crossOut(x, 960, 545, 300, ramp(u, wordTime(i, "rejection") + 0.2, wordTime(i, "rejection") + 0.6)); }), p: [["BEFORE YOU READ IT THAT WAY", 960, 200, "read", TEAL]] },
  /* 24 */ { k: "look at the practical", f: (x, t, u, d) => vd(x, t, u, d, (x) => { iconPop(x, ramp(u, 0.2, d), 560, 600, () => thermo(x, 0, 0, 0.3, ICE, 0.8)); iconPop(x, ramp(u, 0.45, d), 960, 600, () => softBed(x, 0, 20, 1)); iconPop(x, ramp(u, 0.7, d), 1360, 600, () => dogBed(x, 0, 60, 0.8)); }), kt: [["THE PRACTICAL SIDE", 960, 220, "practical", { col: GOLD }]] },
  /* 25 */ { k: "maybe that room is", f: (x, t, u, d) => apart(x, t, u, d, { extra: (x) => thermo(x, 1150, 470, 0.25, ICE, 0.8) }), p: [["COOLER", 1450, 160, "room", ICE]] },
  /* 26 */ { k: "maybe the bed is", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { iconPop(x, ramp(u, wordTime(i, "soft"), d), 520, 620, () => softBed(x, 0, 0, 1)); iconPop(x, ramp(u, wordTime(i, "warm"), d), 960, 600, () => thermo(x, 0, 0, 0.85, "#ff6a4a", 0.8)); iconPop(x, ramp(u, wordTime(i, "busy"), d), 1400, 600, () => busy(x, t, 0, 0)); }), p: [["TOO SOFT", 520, 200, "soft", TEAL], ["TOO WARM", 960, 200, "warm", RED], ["TOO BUSY WITH MOVEMENT", 1400, 200, "busy", GOLD]] },
  /* 27 */ { k: "plenty of dogs simply", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 720, 380, GOLD, 0.3); dogBed(x, 960, 880, 1.6); dog(x, { x: 960, y: 850, s: 0.85, lie: 1, chin: 1, flip: true, eyes: "closed", ear: 0.3, tail: 8, rim: WARM }); zzz(x, t, 1120, 640); }), kt: [["THEIR OWN SPACE", 960, 220, "space", { col: GOLD }]] },
  /* 28 */ { k: "and that doesn't mean", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 640, y: 900 }); dog(x, { x: 1240, y: 900, s: 0.85, sit: 1, flip: true, eyes: "happy", ear: 0.6, tail: wag(t, 0.6), rim: WARM }); heart(x, 940, 520, 0.9 * ramp(u, 0.6, 1, E.out), "#e34a4a"); }), p: [["IT DOESN'T MEAN THEY LOVE YOU LESS", 960, 160, "love", GOLD]] },
  /* 29 */ { k: "it matters more when", f: (x, t, u, d) => vd(x, t, u, d, (x) => { daysGrid(x, 960, 600, 13); alpha(x, ramp(u, 0.5, 0.9), () => { rect(x, 1110, 640, 80, 80, RED, 12); text(x, "NEW", 1150, 695, { size: 30, weight: 800, fill: "#fff", align: "center" }); }); }), kt: [["WHEN THE HABIT IS NEW", 960, 260, "new", { col: RED }]] },
  /* 30 */ { k: "if your dog used", f: (x, t, u, d, i) => nightBed(x, t, u, d, { dog: (x) => { const m = wk(u, i, "moved"); alpha(x, 1 - m, () => snug(x, t)); alpha(x, m, () => floorDog(x, t, { x: 1560, eyes: "dot" })); } }), p: [["USED TO SLEEP NEAR YOU", 860, 160, "used", TEAL], ["SUDDENLY MOVED AWAY", 860, 270, "suddenly", RED]] },
  /* 31 */ { k: "or seems restless or", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const r = Math.sin(t * 5) * 6 * (1 - wk(u, i, "stiff")); dog(x, { x: 960, y: 900, s: 1.0, rim: WARM, eyes: "wide", ear: 0.2, tail: -4, head: r, look: r * 0.04, ...(wk(u, i, "stiff") > 0.5 ? STIFF : {}) }); if (wk(u, i, "stiff") < 0.5) busy(x, t, 1250, 560); }), p: [["RESTLESS", 760, 200, "restless", ICE], ["STIFF", 1160, 200, "stiff", ICE]] },
  /* 32 */ { k: "book a vet check", f: (x, t, u, d) => vd(x, t, u, d, (x) => iconPop(x, ramp(u, 0.1, d), 960, 560, () => iconVet(x, 0, 0))), kt: [["BOOK A VET CHECK", 960, 260, "vet", { col: GOLD }]] },
  /* 33 */ { k: "because pain and illness", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { iconPop(x, ramp(u, wordTime(i, "pain"), d), 640, 560, () => { circle(x, 0, 0, 56, rgba(RED, 0.5)); circle(x, 0, 0, 24, "#f6efe2"); }); iconPop(x, ramp(u, wordTime(i, "illness"), d), 1280, 560, () => stormIcon(x, t, 0, 0)); }), p: [["PAIN", 640, 200, "pain", RED], ["ILLNESS", 1280, 200, "illness", RED], ["CAN CHANGE WHERE A DOG RESTS", 960, 880, "rests", GOLD]] },
  /* 34 */ { k: "and if nothing has", f: (x, t, u, d) => apart(x, t, u, d, { extra: (x) => tick(x, 1700, 300, 1.4, "#3cc47c", ramp(u, 0.5, 1)) }), p: [["NOTHING HAS CHANGED", 1450, 160, "nothing", TEAL]] },
  /* 35 */ { k: "give them more calm", f: (x, t, u, d) => couch(x, t, u, d, { pet: true, dogO: { eyes: "closed" } }), kt: [["MORE CALM TIME TOGETHER", 960, 130, "calm", { col: GOLD, size: 76 }]] },
  /* 36 */ { k: "and let them choose", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { const c = ramp(u, 0.3, d * 0.9); dog(x, { x: lerp(1700, 1380, c), y: FLOOR, s: 0.6, flip: true, walk: c > 0 && c < 0.98 ? t * 14 : undefined, rim: WARM, eyes: "dot", ear: 0.5, tail: wag(t, 0.4) }); } }), p: [["LET THEM CHOOSE TO COME CLOSER", 860, 160, "choose", GOLD]] },
  // 4 · #6 CURLED IN A TIGHT BALL
  /* 37 */ { k: "number six curled up", f: (x, t, u, d) => numCard(x, t, u, d, 6, "CURLED UP IN A TIGHT BALL"), s: [["chime", 0.1, -20]] },
  /* 38 */ { k: "nose tucked toward the", f: (x, t, u, d) => ballVoid(x, t, u, d, { extra: (x) => arrowTo(x, 700, 560, 790, 740, ramp(u, 0.2, 0.6), GOLD) }), p: [["NOSE TUCKED TOWARD THE TAIL", 960, 160, "nose", TEAL]] },
  /* 39 */ { k: "legs folded in", f: (x, t, u, d) => ballVoid(x, t, u, d, { extra: (x) => ring(x, 900, 840, 150, 40, ramp(u, 0.2, 0.6)) }), p: [["LEGS FOLDED IN", 960, 160, "legs", TEAL]] },
  /* 40 */ { k: "body wrapped into a", f: (x, t, u, d) => ballVoid(x, t, u, d, { extra: (x) => ring(x, 960, 790, 270, 120, ramp(u, 0.2, 0.8)) }), kt: [["A SMALL CIRCLE", 960, 260, "circle", { col: GOLD }]] },
  /* 41 */ { k: "vets often explain this", f: (x, t, u, d) => ballVoid(x, t, u, d, { glow: 0.5, glowC: "#ff9a5c" }), p: [["A WAY TO HOLD IN WARMTH", 960, 160, "explain", GOLD]] },
  /* 42 */ { k: "and some note it", f: (x, t, u, d) => ballVoid(x, t, u, d, { extra: (x) => ring(x, 1000, 830, 170, 50, ramp(u, 0.3, 0.8), ICE) }), p: [["IT CAN COVER THE BELLY", 960, 160, "belly", ICE], ["A VULNERABLE SPOT", 960, 270, "vulnerable", TEAL]] },
  /* 43 */ { k: "so a tight curl", f: (x, t, u, d, i) => ballVoid(x, t, u, d, { extra: (x) => { alpha(x, ramp(u, 0.1, 0.4), () => { rect(x, 1220, 470, 380, 110, "#f6efe2", 18); text(x, "ANXIOUS?", 1410, 545, { size: 56, weight: 800, fill: "#2b2f3a", align: "center" }); }); crossOut(x, 1410, 525, 200, wk(u, i, "proof")); } }), p: [["NOT PROOF", 960, 160, "proof", ICE]] },
  /* 44 */ { k: "but it's worth noticing", f: (x, t, u, d) => ballVoid(x, t, u, d, { glow: 0.3 }), kt: [["WORTH NOTICING", 960, 260, "noticing", { col: GOLD }]] },
  /* 45 */ { k: "a cold room a", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { iconPop(x, ramp(u, wordTime(i, "cold"), d), 520, 600, () => thermo(x, 0, 0, 0.15, ICE, 0.8)); iconPop(x, ramp(u, wordTime(i, "thin"), d), 960, 640, () => { rect(x, -160, -14, 320, 28, "#e9e4da", 10); rect(x, -160, 14, 320, 20, "#5a3f2c", 8); }); iconPop(x, ramp(u, wordTime(i, "home"), d), 1400, 640, () => house(x, 0, 0, 0.9)); }), p: [["A COLD ROOM", 520, 200, "cold", ICE], ["A THIN BED", 960, 200, "thin", TEAL], ["A NEW HOME", 1400, 200, "home", GOLD]] },
  /* 46 */ { k: "feel the room add", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 560, y: 900, pose: pose({ armR: [80, -10], armL: [10, 10] }) }); thermo(x, 820, 470, 0.3, ICE, 0.6); const w = wk(u, i, "warmer"); dogBed(x, 1300, 880, 1.4); alpha(x, w, () => blanket(x, 1300, 860, 0.9)); ballDog(x, t, { x: 1300, y: 850, s: 0.85, flip: true }); }), p: [["FEEL THE ROOM", 760, 160, "feel", TEAL], ["ADD A WARMER BED", 1300, 270, "warmer", GOLD]] },
  /* 47 */ { k: "and watch what happens", f: (x, t, u, d) => vd(x, t, u, d, (x) => daysGrid(x, 960, 600, Math.floor(14 * ramp(u, 0.2, d)))), p: [["WATCH WHAT HAPPENS OVER TIME", 960, 200, "time", GOLD]] },
  /* 48 */ { k: "if your dog slowly", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const c = ramp(u, wordTime(i, "uncurls"), d * 0.85); dogBed(x, 960, 880, 1.9); ballDog(x, t, { x: 960, y: 860, s: 1.25, flip: true, k: 1 - c }); dog(x, { x: 960, y: 852, s: 0.95, lie: 1, chin: 1, flip: true, eyes: "closed", ear: 0.35, tail: 10, rim: WARM, opacity: c }); }), p: [["SLOWLY UNCURLS", 960, 160, "uncurls", GOLD], ["AS THE WEEKS GO BY", 960, 270, "weeks", TEAL]], b2: false },
  /* 49 */ { k: "that's a good sign", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 720, 380, GOLD, 0.4); dogBed(x, 960, 880, 1.9); dog(x, { x: 960, y: 852, s: 0.95, lie: 1, chin: 1, flip: true, eyes: "closed", ear: 0.35, tail: 10, rim: WARM }); }), kt: [["MORE AT EASE", 960, 260, "ease", { col: GOLD }]] },
  /* 50 */ { k: "just don't judge one", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dayCard(x, 960, 560, "ONE NIGHT", null, ramp(u, 0.1, 0.4)); crossOut(x, 960, 560, 200, ramp(u, 0.6, 1)); }), p: [["DON'T JUDGE ONE NIGHT", 960, 200, "judge", RED]] },
  /* 51 */ { k: "look for the pattern", f: (x, t, u, d) => vd(x, t, u, d, (x) => daysGrid(x, 960, 600, Math.floor(14 * ramp(u, 0, d * 0.8)))), kt: [["LOOK FOR THE PATTERN", 960, 260, "pattern", { col: GOLD }]] },
  // 5 · #5 BACK TURNED TO YOU
  /* 52 */ { k: "number five back turned", f: (x, t, u, d) => numCard(x, t, u, d, 5, "BACK TURNED TO YOU"), s: [["chime", 0.1, -20]] },
  /* 53 */ { k: "you roll over and", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => backTurned(x, t) }), p: [["YOU ROLL OVER", 860, 160, "roll", TEAL]] },
  /* 54 */ { k: "all you see is", f: (x, t, u, d) => nightBed(x, t, u, d, { cam: { cx: 900, cy: 620, s0: 1.7, s1: 1.76 }, dog: (x) => backTurned(x, t) }), p: [["THE BACK OF THEIR HEAD", 900, 300, "back", ICE]] },
  /* 55 */ { k: "or even their rear", f: (x, t, u, d) => nightBed(x, t, u, d, { cam: { cx: 760, cy: 620, s0: 1.7, s1: 1.76 }, dog: (x) => backTurned(x, t, { x: 800 }) }), kt: [["THEIR REAR, POINTED AT YOU", 760, 360, "rear", { col: ICE, size: 60 }]] },
  /* 56 */ { k: "it feels like being", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 760, y: 900, s: 1.1, face: { mouth: "flat" } }); dog(x, { x: 1280, y: 900, s: 0.85, lie: 1, chin: 1, flip: false, eyes: "closed", ear: 0.25, tail: 6, rim: WARM }); }), kt: [["FEELS LIKE A SNUB", 960, 130, "snubbed", { col: RED }]] },
  /* 57 */ { k: "but think about what", f: (x, t, u, d) => vd(x, t, u, d, (x) => { cone(x, 1140, 640, 1, ramp(u, 0.3, 0.8)); dog(x, { x: 960, y: 900, s: 1.0, rim: WARM, eyes: "dot", ear: 0.5, tail: 6 }); }), p: [["WHAT TURNING YOUR BACK MEANS", 960, 160, "turning", TEAL]] },
  /* 58 */ { k: "it's the side they", f: (x, t, u, d) => vd(x, t, u, d, (x) => { cone(x, 1140, 640, 1); alpha(x, 0.35 * ramp(u, 0.2, 0.6), () => path(x, "M 780 640 L 160 380 L 160 860 Z", "#0b0f1a")); dog(x, { x: 960, y: 900, s: 1.0, rim: WARM, eyes: "dot", ear: 0.5, tail: 6 }); }), p: [["THE SIDE THEY CAN'T WATCH", 560, 200, "can't", ICE]] },
  /* 59 */ { k: "a dog who isn't", f: (x, t, u, d) => vd(x, t, u, d, (x) => { cone(x, 1080, 640, 1); vacuum(x, 1520, FLOOR + 20, 1.1); dog(x, { x: 900, y: 900, s: 1.0, rim: WARM, eyes: "wide", ear: 0.3, tail: 0 }); }), p: [["NOT SURE? KEEP IT IN VIEW", 960, 160, "view", ICE]] },
  /* 60 */ { k: "so a dog who", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { glow(x, 860, 620, 240, GOLD, 0.35); backTurned(x, t); } }), kt: [["SAFE ENOUGH NOT TO WATCH YOU", 960, 130, "safe", { col: GOLD, size: 66 }]] },
  /* 61 */ { k: "their attention faces the", f: (x, t, u, d, i) => nightBed(x, t, u, d, { door: true, dog: (x) => { backTurned(x, t, { eyes: "dot" }); arrowTo(x, 1060, 560, 1620, 560, wk(u, i, "doorway"), GOLD); } }), p: [["THE ROOM", 1200, 200, "room", TEAL], ["THE DOORWAY", 1600, 310, "doorway", TEAL]] },
  /* 62 */ { k: "whatever else is going", f: (x, t, u, d, i) => nightBed(x, t, u, d, { door: true, dog: (x) => { backTurned(x, t, { eyes: "dot" }); alpha(x, wk(u, i, "stopped"), () => glow(x, 420, 600, 220, GOLD, 0.4)); } }), p: [["THE SIDE THEY'VE STOPPED WORRYING ABOUT", 860, 160, "stopped", GOLD]] },
  /* 63 */ { k: "this one hasn't been", f: (x, t, u, d) => vd(x, t, u, d, (x) => { iconPop(x, ramp(u, 0.1, d), 960, 600, () => { path(x, "M -50 -130 L 50 -130 L 50 -40 L 120 90 L -120 90 L -50 -40 Z", "#f6efe2"); rect(x, -64, -150, 128, 24, "#c9ced6", 8); }); crossOut(x, 960, 580, 180, ramp(u, 0.7, 1.1)); }), p: [["NOT TESTED IN A LAB", 960, 200, "lab", ICE]] },
  /* 64 */ { k: "so treat it as", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => backTurned(x, t) }), p: [["A THOUGHTFUL READING", 860, 160, "thoughtful", TEAL], ["NOT A RULE", 860, 270, "rule", GOLD]] },
  /* 65 */ { k: "still that rear end", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { glow(x, 700, 600, 260, GOLD, 0.35); backTurned(x, t, { x: 800 }); heart(x, 560, 470, 0.6 * ramp(u, 0.6, 1, E.out), "#e34a4a"); } }), kt: [["A QUIET COMPLIMENT", 960, 130, "compliment", { col: GOLD }]] },
  // 6 · #4 AT YOUR FEET
  /* 66 */ { k: "number four at your", f: (x, t, u, d) => numCard(x, t, u, d, 4, "AT YOUR FEET"), s: [["chime", 0.1, -20]] },
  /* 67 */ { k: "your dog settles across", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => bedDog(x, t, FEET) }), p: [["ACROSS YOUR ANKLES", 1060, 160, "ankles", TEAL]] },
  /* 68 */ { k: "and you wonder if", f: (x, t, u, d) => nightBed(x, t, u, d, { cam: { cx: 820, cy: 600, s0: 1.3, s1: 1.35 }, dog: (x) => bedDog(x, t, FEET) }), kt: [["DEMOTED?", 820, 300, "demoted", { col: ICE }]] },
  /* 69 */ { k: "you probably haven't", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { glow(x, 1060, 640, 220, GOLD, 0.4); bedDog(x, t, FEET); } }), kt: [["YOU PROBABLY HAVEN'T", 960, 130, "probably", { col: GOLD, size: 80 }]] },
  /* 70 */ { k: "the bottom of the", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { ring(x, 1060, 640, 180, 70, ramp(u, 0.2, 0.7)); bedDog(x, t, FEET); } }), p: [["A PRACTICAL SPOT", 1060, 160, "practical", TEAL]] },
  /* 71 */ { k: "it's often a little", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { bedDog(x, t, FEET); thermo(x, 1350, 420, 0.3, ICE, 0.6); } }), p: [["A LITTLE COOLER", 1060, 160, "cooler", ICE]] },
  /* 72 */ { k: "there's room to stretch", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => bedDog(x, t, { ...FEET, s: 0.55 }) }), p: [["ROOM TO STRETCH", 1060, 160, "room", TEAL]] },
  /* 73 */ { k: "and every time you", f: (x, t, u, d, i) => nightBed(x, t, u, d, { dog: (x) => { bedDog(x, t, FEET); const m = wk(u, i, "shift"); busy(x, t * m, 460, 470); alpha(x, 0.5 * m, () => busy(x, t * 0.3, 1000, 500)); } }), p: [["EVERY TIME YOU SHIFT", 860, 160, "shift", TEAL], ["YOUR LEGS MOVE LESS", 1060, 270, "legs", GOLD]] },
  /* 74 */ { k: "for a dog who", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { bedDog(x, t, FEET); zzz(x, t, 1120, 560); } }), p: [["STEADY, UNBROKEN SLEEP", 860, 160, "steady", TEAL]] },
  /* 75 */ { k: "that's a comfortable place", f: (x, t, u, d) => nightBed(x, t, u, d, { cam: { cx: 1060, cy: 620, s0: 1.6, s1: 1.66 }, dog: (x) => { glow(x, 1060, 640, 220, GOLD, 0.4); bedDog(x, t, FEET); } }), kt: [["A COMFORTABLE PLACE TO BE", 1060, 380, "comfortable", { col: GOLD, size: 60 }]] },
  /* 76 */ { k: "and from there they", f: (x, t, u, d, i) => nightBed(x, t, u, d, { door: true, dog: (x) => { bedDog(x, t, { ...FEET, eyes: "dot", flip: false }); arrowTo(x, 1160, 600, 1660, 600, wk(u, i, "door"), GOLD); } }), p: [["THEY CAN SEE THE DOOR", 1300, 160, "door", GOLD]] },
  /* 77 */ { k: "some dogs like to", f: (x, t, u, d) => nightBed(x, t, u, d, { door: true, dog: (x) => { glow(x, 1800, 640, 200, GOLD, 0.35); bedDog(x, t, { ...FEET, eyes: "dot", flip: false }); } }), p: [["FACING THE ENTRANCE", 1300, 160, "entrance", TEAL]] },
  /* 78 */ { k: "if your dog is", f: (x, t, u, d) => vd(x, t, u, d, (x) => { house(x, 760, 720, 1.4); sd(x, t, { x: 1200, flip: true, eyes: "dot", ear: 0.4, tail: 4 }); }), p: [["IF YOUR DOG IS A RESCUE", 960, 160, "rescue", GOLD]] },
  /* 79 */ { k: "you might notice them", f: (x, t, u, d, i) => nightBed(x, t, u, d, { dog: (x) => { const a = wk(u, i, "knees"), b = wk(u, i, "hip"); bedDog(x, t, { x: lerp(lerp(FEET.x, KNEES.x, a), HIP.x, b) }); } }), p: [["FEET", 1060, 400, "feet", TEAL], ["KNEES", 880, 400, "knees", TEAL], ["HIP", 700, 400, "hip", GOLD], ["MOVING UP OVER THE MONTHS", 860, 160, "months", TEAL]], b2: false },
  /* 80 */ { k: "not every dog does", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => bedDog(x, t, HIP) }), p: [["NOT EVERY DOG", 860, 160, "every", ICE]] },
  /* 81 */ { k: "but when it happens", f: (x, t, u, d) => nightBed(x, t, u, d, { cam: { cx: 640, cy: 600, s0: 1.4, s1: 1.46 }, dog: (x) => { glow(x, 640, 620, 240, GOLD, 0.4); bedDog(x, t, HIP); heart(x, 560, 470, 0.6 * ramp(u, 0.5, 0.9, E.out), "#e34a4a"); } }), kt: [["A LOVELY THING TO WATCH", 640, 330, "lovely", { col: GOLD, size: 62 }]] },
  // 7 · #3 PRESSED RIGHT UP AGAINST YOU
  /* 82 */ { k: "number three pressed right", f: (x, t, u, d) => numCard(x, t, u, d, 3, "PRESSED RIGHT UP AGAINST YOU"), s: [["chime", 0.1, -20]] },
  /* 83 */ { k: "warmth your scent and", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => snug(x, t) }), p: [["WARMTH", 600, 160, "warmth", GOLD], ["YOUR SCENT", 860, 160, "scent", TEAL], ["YOUR BREATHING", 1320, 160, "breathing", TEAL]] },
  /* 84 */ { k: "when a dog chooses", f: (x, t, u, d) => nightBed(x, t, u, d, { cam: { cx: 760, cy: 620, s0: 1.35, s1: 1.4 }, dog: (x) => { glow(x, 760, 640, 260, GOLD, 0.4); snug(x, t); } }), kt: [["COMFORTABLE AND CLOSE", 760, 330, "comfortable", { col: GOLD, size: 64 }]] },
  /* 85 */ { k: "and your scent may", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { snug(x, t, { eyes: "happy" }); scent(x, t, 520, 520, 360, 120, ramp(u, 0.2, 0.7)); } }), kt: [["YOUR SCENT MATTERS", 960, 130, "scent", { col: GOLD }]] },
  /* 86 */ { k: "in a 2015 brain", f: (x, t, u, d) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), kt: [["EMORY UNIVERSITY|2015", 960, 220, "2015", { study: true }]] },
  /* 87 */ { k: "12 dogs were trained", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { if (wk(u, i, "scanner") < 0.5) dogRow(x, 12, 960, 560, 0, ramp(u, 0.1, 0.6), 6, 170); else scanner(x, t, 960, 600, 1); }), p: [["12 DOGS", 960, 200, "12", GOLD], ["LIE STILL IN A SCANNER", 960, 880, "scanner", TEAL]] },
  /* 88 */ { k: "smelled five different scents", f: (x, t, u, d) => vd(x, t, u, d, (x) => { for (let j = 0; j < 5; j++) iconPop(x, ramp(u, 0.15 + j * 0.15, d), 520 + j * 220, 620, () => { rect(x, -60, -50, 120, 90, "#b98a55", 10); scent(x, t, 0, -90, 70, 70, 1, j + 3); }); }), p: [["FIVE DIFFERENT SCENTS", 960, 200, "five", GOLD]] },
  /* 89 */ { k: "the area linked with", f: (x, t, u, d) => vd(x, t, u, d, (x) => brainHead(x, 960, 600, 1.2, 0.3 + 0.5 * ramp(u, 0.4, d))), p: [["THE REWARD AREA", 960, 200, "reward", GOLD]] },
  /* 90 */ { k: "a familiar person", f: (x, t, u, d) => vd(x, t, u, d, (x) => { brainHead(x, 640, 600, 1.0, 0.9); arrowTo(x, 860, 600, 1300, 600, ramp(u, 0.1, 0.5), GOLD); owner(x, { x: 1520, y: 900, s: 0.85 }); }), kt: [["A FAMILIAR PERSON", 960, 220, "familiar", { col: GOLD }]] },
  /* 91 */ { k: "even though that person", f: (x, t, u, d) => vd(x, t, u, d, (x) => { brainHead(x, 640, 600, 1.0, 0.9); alpha(x, 0.25, () => owner(x, { x: 1400, y: 900, s: 0.85 })); crossOut(x, 1400, 640, 200, ramp(u, 0.5, 0.9)); }), p: [["NOT EVEN IN THE ROOM", 960, 200, "wasn't", ICE]] },
  /* 92 */ { k: "it's a small study", f: (x, t, u, d) => vd(x, t, u, d, (x) => dogRow(x, 12, 960, 600, 0, 1, 6, 170)), p: [["A SMALL STUDY", 960, 200, "small", TEAL], ["DON'T OVERREAD IT", 960, 900, "overread", RED]] },
  /* 93 */ { k: "but it suggests your", f: (x, t, u, d) => vd(x, t, u, d, (x) => { scent(x, t, 760, 560, 360, 160, 1); heart(x, 1240, 560, 1.1 * ramp(u, 0.4, 0.9, E.out), "#e34a4a"); }), kt: [["YOUR SMELL MEANS SOMETHING GOOD", 960, 220, "positive", { col: GOLD, size: 64 }]] },
  /* 94 */ { k: "if your dog presses", f: (x, t, u, d, i) => nightBed(x, t, u, d, { dog: (x) => { snug(x, t); zzz(x, t, 520, 470); } }), p: [["LET THEM STAY", 860, 160, "stay", GOLD], ["AS LONG AS YOU BOTH SLEEP WELL", 860, 270, "both", TEAL]] },
  /* 95 */ { k: "if this is changing", f: (x, t, u, d) => SUBS(x, t, u, d), p: [["SUBSCRIBE", 1320, 300, "subscribe", RED]] },
  // 8 · #2 CLOSE BY, BUT NOT TOUCHING
  /* 96 */ { k: "number two close by", f: (x, t, u, d) => numCard(x, t, u, d, 2, "CLOSE BY, BUT NOT TOUCHING"), s: [["chime", 0.1, -20]] },
  /* 97 */ { k: "this one confuses a", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 860, y: 900, pose: pose({ armR: [150, -150], armL: [10, 10] }) }); qMark(x, 1100, 460, ramp(u, 0.3, 0.6)); }), p: [["CONFUSES A LOT OF OWNERS", 960, 160, "confuses", TEAL]] },
  /* 98 */ { k: "your dog walks past", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dogBed(x, 760, 880, 1.2); const c = ramp(u, 0, d); dog(x, { x: lerp(500, 1500, c), y: 900, s: 0.8, walk: t * 16, rim: WARM, eyes: "dot", ear: 0.5, tail: 4 }); }), p: [["PAST THEIR OWN BED", 960, 160, "past", TEAL], ["AND EVERY OTHER OPTION", 960, 270, "every", TEAL]] },
  /* 99 */ { k: "then lies down on", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => floorDog(x, t, { x: 1400 }) }), p: [["ON THE FLOOR BESIDE YOUR BED", 1100, 160, "beside", TEAL]] },
  /* 100 */ { k: "a foot or two", f: (x, t, u, d) => nightBed(x, t, u, d, { cam: { cx: 1200, cy: 640, s0: 1.4, s1: 1.45 }, dog: (x) => { floorDog(x, t, { x: 1400 }); gapMark(x, 1170, 1300, 800, ramp(u, 0.2, 0.6)); } }), p: [["A FOOT OR TWO AWAY", 1200, 340, "foot", GOLD]] },
  /* 101 */ { k: "there's a gap and", f: (x, t, u, d) => nightBed(x, t, u, d, { cam: { cx: 1200, cy: 640, s0: 1.45, s1: 1.5 }, dog: (x) => { floorDog(x, t, { x: 1400 }); gapMark(x, 1170, 1300, 800, 1); } }), kt: [["WHY DIDN'T THEY CLOSE IT?", 1200, 360, "close", { col: ICE, size: 56 }]] },
  /* 102 */ { k: "but near you and", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { alpha(x, wk(u, i, "near"), () => { owner(x, { x: 460, y: 900, s: 0.8, pose: KNEEL }); dog(x, { x: 760, y: 900, s: 0.6, lie: 1, chin: 1, flip: true, eyes: "closed", rim: WARM }); }); alpha(x, wk(u, i, "top"), () => { owner(x, { x: 1240, y: 900, s: 0.8, pose: KNEEL }); dog(x, { x: 1360, y: 720, s: 0.6, lie: 1, chin: 1, flip: true, eyes: "closed", rim: WARM }); }); divider(x); }), p: [["NEAR YOU", 620, 200, "near", TEAL], ["ON TOP OF YOU", 1300, 200, "top", TEAL], ["NOT THE SAME THING", 960, 900, "same", GOLD]] },
  /* 103 */ { k: "some dogs run warm", f: (x, t, u, d) => vd(x, t, u, d, (x) => { thermo(x, 1300, 600, 0.8, "#ff6a4a", 0.9); dog(x, { x: 820, y: 900, s: 0.9, lie: 1, chin: 1, flip: true, eyes: "closed", ear: 0.3, rim: WARM, mouth: "pant" }); }), p: [["SOME RUN WARM", 960, 160, "warm", RED]] },
  /* 104 */ { k: "some like room to", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 960, y: 900, s: 1.05, lie: 1, flip: true, eyes: "closed", ear: 0.3, tail: 14, rim: WARM }); gapMark(x, 560, 1360, 980, ramp(u, 0.2, 0.7), TEAL); }), p: [["ROOM TO STRETCH OUT", 960, 160, "stretch", TEAL]] },
  /* 105 */ { k: "some just sleep better", f: (x, t, u, d) => vd(x, t, u, d, (x) => { ring(x, 960, 830, 340, 140, ramp(u, 0.2, 0.7), TEAL); dog(x, { x: 960, y: 880, s: 0.85, lie: 1, chin: 1, flip: true, eyes: "closed", ear: 0.3, rim: WARM }); zzz(x, t, 1120, 640); }), p: [["A LITTLE SPACE", 960, 160, "space", TEAL]] },
  /* 106 */ { k: "choosing to be close", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { glow(x, 1400, 800, 220, GOLD, 0.4); floorDog(x, t, { x: 1400 }); } }), kt: [["A CHOICE TO BE NEAR YOU", 960, 130, "choice", { col: GOLD, size: 76 }]] },
  /* 107 */ { k: "they could have gone", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { house(x, 960, 760, 3.0, rgba("#f6efe2", 0.6)); owner(x, { x: 840, y: 900, s: 0.55, pose: KNEEL }); dog(x, { x: 1010, y: 900, s: 0.45, lie: 1, chin: 1, flip: true, eyes: "closed", rim: WARM }); alpha(x, wk(u, i, "reach"), () => ring(x, 930, 860, 200, 80, 1, GOLD)); }), p: [["ANYWHERE IN THE HOUSE", 960, 160, "anywhere", TEAL], ["THEY STAYED WITHIN REACH", 960, 270, "reach", GOLD]] },
  /* 108 */ { k: "that's not distance", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => floorDog(x, t, { x: 1400 }) }), kt: [["NOT DISTANCE", 960, 130, "distance", { col: ICE }]] },
  /* 109 */ { k: "that's company on their", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { glow(x, 1200, 700, 360, GOLD, 0.35); floorDog(x, t, { x: 1400, eyes: "happy" }); } }), kt: [["COMPANY, ON THEIR TERMS", 960, 130, "company", { col: GOLD, size: 80 }]] },
  // 9 · #1 ON THEIR BACK, BELLY UP
  /* 110 */ { k: "and now number one", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 1)), p: [["NEVER IGNORE THIS ONE", 960, 880, "ignore", RED]] },
  /* 111 */ { k: "because it's the one", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 300, GOLD, 0.35); text(x, "#1", 960, 620, { size: 220, weight: 800, fill: GOLD, align: "center" }); }), p: [["THE ONE MOST OWNERS GET WRONG", 960, 880, "wrong", RED]] },
  /* 112 */ { k: "number one on their", f: (x, t, u, d) => numCard(x, t, u, d, 1, "ON THEIR BACK, BELLY UP"), s: [["chime", 0.1, -20]] },
  /* 113 */ { k: "paws in the air", f: (x, t, u, d) => bellyVoid(x, t, u, d), p: [["PAWS IN THE AIR", 760, 200, "paws", TEAL], ["BELLY EXPOSED", 1200, 200, "exposed", GOLD]] },
  /* 114 */ { k: "sometimes twisted into a", f: (x, t, u, d) => bellyVoid(x, t, u, d, { dog: { head: -40, x: 1010 } }), kt: [["LOOKS UNCOMFORTABLE", 960, 260, "uncomfortable", { col: ICE, size: 80 }]] },
  /* 115 */ { k: "plenty of owners laugh", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 560, y: 900, pose: PHOTO, face: { mouth: "smile" } }); phone(x, 700, 470); bellyDog(x, t, { x: 1240, y: 880, s: 0.85, flip: true, sleep: true }); alpha(x, ramp(u, 0.8, 0.9) * (1 - ramp(u, 0.9, 1.1)), () => rect(x, 0, 0, 1920, 1080, rgba("#ffffff", 0.35))); }), p: [["LAUGH AND TAKE A PHOTO", 960, 160, "photo", TEAL]] },
  /* 116 */ { k: "few realize what it", f: (x, t, u, d) => bellyVoid(x, t, u, d, { glow: 0.35 }), kt: [["WHAT IT CAN SAY", 960, 260, "realize", { col: GOLD }]] },
  /* 117 */ { k: "the belly is one", f: (x, t, u, d) => bellyVoid(x, t, u, d, { extra: (x) => ring(x, 1000, 690, 200, 70, ramp(u, 0.3, 0.8), ICE) }), p: [["ONE OF THE MOST VULNERABLE PARTS", 960, 200, "vulnerable", ICE]] },
  /* 118 */ { k: "a dog who feels", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { stormIcon(x, t, 1350, 360); dog(x, { x: 900, y: 900, s: 1.0, rim: WARM, ...TENSE(t) }); alpha(x, wk(u, i, "protected"), () => ring(x, 900, 760, 200, 60, 1, ICE)); }), p: [["FEELS UNSAFE", 760, 200, "unsafe", ICE], ["KEEPS IT PROTECTED", 1200, 200, "protected", TEAL]] },
  /* 119 */ { k: "so when your dog", f: (x, t, u, d, i) => nightBed(x, t, u, d, { dog: (x) => flop(x, t, ramp(u, wordTime(i, "flops"), wordTime(i, "flops") + 0.8), { x: 800, y: 668, s: 0.5, flip: true, sleep: true }) }), p: [["FLOPS ONTO THEIR BACK", 860, 160, "flops", GOLD]], b2: false },
  /* 120 */ { k: "especially near you", f: (x, t, u, d) => nightBed(x, t, u, d, { cam: { cx: 640, cy: 600, s0: 1.45, s1: 1.5 }, dog: (x) => { glow(x, 640, 620, 260, GOLD, 0.4); bellyDog(x, t, { x: 760, y: 668, s: 0.5, flip: true, sleep: true }); } }), kt: [["ESPECIALLY NEAR YOU", 640, 330, "especially", { col: GOLD, size: 64 }]] },
  /* 121 */ { k: "it's often a sign", f: (x, t, u, d) => bellyVoid(x, t, u, d, { glow: 0.45 }), kt: [["RELAXED AND SECURE", 960, 260, "relaxed", { col: GOLD }]] },
  /* 122 */ { k: "the american kennel club's", f: (x, t, u, d) => vd(x, t, u, d, (x) => { iconPop(x, ramp(u, 0.1, d), 960, 600, () => iconVet(x, 0, 0)); }), p: [["AMERICAN KENNEL CLUB", 960, 200, "american", GOLD], ["CHIEF VETERINARIAN", 960, 310, "chief", TEAL], ["CAN SIGNAL", 960, 880, "signal", TEAL]] },
  /* 123 */ { k: "that a dog feels", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 760, 380, GOLD, 0.35); bellyDog(x, t, { x: 1000, y: 880, s: 0.85, flip: true, sleep: true }); heart(x, 1260, 560, 0.8 * ramp(u, 0.5, 0.9, E.out), "#e34a4a"); }), kt: [["SAFE AND COMFORTABLE IN THE HOME", 960, 220, "safe", { col: GOLD, size: 60 }]] },
  /* 124 */ { k: "there's a simpler reason", f: (x, t, u, d) => bellyVoid(x, t, u, d), kt: [["A SIMPLER REASON", 960, 260, "simpler"]] },
  /* 125 */ { k: "dogs lose heat through", f: (x, t, u, d, i) => bellyVoid(x, t, u, d, { extra: (x) => { heatUp(x, t, 1000, 640, wk(u, i, "belly")); heatUp(x, t, 1150, 560, wk(u, i, "paw")); heatUp(x, t, 840, 580, wk(u, i, "paw")); } }), p: [["THE BELLY", 760, 200, "belly", GOLD], ["THE PAW PADS", 1200, 200, "paw", GOLD], ["HELPS THEM COOL DOWN", 960, 900, "cool", ICE]], b2: false },
  /* 126 */ { k: "a warm room can", f: (x, t, u, d) => bellyVoid(x, t, u, d, { extra: (x) => thermo(x, 1500, 560, 0.85, "#ff6a4a", 0.8) }), p: [["A WARM ROOM", 960, 200, "warm", RED]] },
  /* 127 */ { k: "but look at the", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => bellyDog(x, t, { x: 800, y: 668, s: 0.5, flip: true, sleep: true }) }), kt: [["LOOK AT THE WHOLE PICTURE", 960, 130, "whole", { col: GOLD, size: 76 }]] },
  /* 128 */ { k: "if your dog is", f: (x, t, u, d, i) => bellyVoid(x, t, u, d, { extra: (x) => alpha(x, wk(u, i, "paddling"), () => zzz(x, t, 1260, 560)) }), p: [["LOOSE", 560, 200, "loose", TEAL], ["BREATHING SLOWLY", 960, 200, "breathing", TEAL], ["PADDLING THROUGH A DREAM", 1340, 310, "paddling", GOLD]], b2: false },
  /* 129 */ { k: "and they chose to", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { glow(x, 700, 620, 260, GOLD, 0.35); bellyDog(x, t, { x: 760, y: 668, s: 0.5, flip: true, sleep: true }); } }), p: [["THEY CHOSE TO DO IT CLOSE TO YOU", 860, 160, "chose", GOLD]] },
  /* 130 */ { k: "that's not a dog", f: (x, t, u, d) => bellyVoid(x, t, u, d), kt: [["NOT A DOG ON GUARD", 960, 260, "guard", { col: ICE }]] },
  /* 131 */ { k: "that's a dog who", f: (x, t, u, d) => bellyVoid(x, t, u, d, { glow: 0.5 }), kt: [["SAFE ENOUGH TO LET GO", 960, 260, "let", { col: GOLD }]] },
  /* 132 */ { k: "so never ignore it", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { glow(x, 700, 620, 260, GOLD, 0.35); bellyDog(x, t, { x: 760, y: 668, s: 0.5, flip: true, sleep: true }); } }), p: [["NEVER IGNORE IT", 860, 160, "ignore", RED], ["BELLY UP BESIDE YOU", 860, 270, "beside", GOLD]] },
  /* 133 */ { k: "it may be the", f: (x, t, u, d) => nightBed(x, t, u, d, { cam: { cx: 640, cy: 600, s0: 1.45, s1: 1.52 }, dog: (x) => { glow(x, 640, 620, 280, GOLD, 0.45); bellyDog(x, t, { x: 760, y: 668, s: 0.5, flip: true, sleep: true }); } }), kt: [["THEY FEEL AT HOME WITH YOU", 640, 330, "home", { col: GOLD, size: 56 }]] },
  // 10 · RECAP (the last 20 s keep the right third clear)
  /* 134 */ { k: "let's look back at", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, u)), kt: [["THE SEVEN, LOOKING BACK", 960, 230, "back", { size: 72 }]] },
  /* 135 */ { k: "a separate room is", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 7)), p: [["COMFORT OR PREFERENCE", 960, 200, "comfort", TEAL], ["UNLESS IT'S NEW", 960, 880, "unless", RED]] },
  /* 136 */ { k: "a tight curl can", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 6)), p: [["WARMTH", 960, 880, "warmth", GOLD]] },
  /* 137 */ { k: "a back turned to", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 5)), p: [["NO NEED TO WATCH YOU", 960, 880, "need", TEAL]] },
  /* 138 */ { k: "the foot of the", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 4)), p: [["STEADY AND PRACTICAL", 960, 880, "steady", TEAL]] },
  /* 139 */ { k: "pressed against you means", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 3)), p: [["THEY WANT TO BE CLOSE", 960, 880, "close", GOLD]] },
  /* 140 */ { k: "nearby but not touching", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 330, y: 900, s: 0.9, pose: KNEEL }); dog(x, { x: 840, y: 900, s: 0.7, lie: 1, chin: 1, flip: true, eyes: "closed", rim: WARM }); }), p: [["YOUR COMPANY, ON THEIR TERMS", 620, 200, "company", TEAL]], b2: false },
  /* 141 */ { k: "and belly up right", f: (x, t, u, d) => endStage(x, (x) => { glow(x, 620, 720, 320, GOLD, 0.35); bellyDog(x, t, { x: 700, y: 880, s: 0.75, flip: true, sleep: true }); }), p: [["BELLY UP, RIGHT BESIDE YOU", 620, 200, "belly", GOLD], ["SAFE ENOUGH TO BE VULNERABLE", 620, 310, "vulnerable", GOLD]], b2c: [620, 600] },
  /* 142 */ { k: "none of these spots", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 330, y: 900, s: 0.9, pose: KNEEL }); dog(x, { x: 760, y: 900, s: 0.7, lie: 1, chin: 1, flip: true, eyes: "closed", rim: WARM }); }), p: [["NONE OF THESE SPOTS IS WRONG", 620, 200, "none", GOLD]] },
  /* 143 */ { k: "each dog has its", f: (x, t, u, d, i) => endStage(x, (x) => daysGrid(x, 620, 600, Math.floor(14 * ramp(u, 0.2, d)))), p: [["EACH DOG RESTS ITS OWN WAY", 620, 200, "own", TEAL], ["NOTICE THE PATTERN", 620, 900, "pattern", GOLD]], b2: false },
  /* 144 */ { k: "if there's a sleeping", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 330, y: 900, s: 0.9, pose: KNEEL }); sd(x, t, { x: 760, y: 900, s: 0.8, look: 0.5, eyes: "happy", tail: wag(t, 1) }); }), p: [["COMMENT A SPOT TO EXPLAIN", 620, 200, "comments", GOLD]] },
  /* 145 */ { k: "and if you want", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 300, y: 900, s: 0.9, pose: KNEEL }); sd(x, t, { x: 640, y: 900, s: 0.8, look: 0.5, eyes: "happy", tail: wag(t, 1) }); const k = ramp(u, 1.4, 1.8, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, "M 1180 650 L 1240 680 L 1180 710 Z", "#f6efe2"); }); }), p: [["LIKE", 900, 380, "another", TEAL], ["SUBSCRIBE", 900, 490, "want", RED], ["WATCH NEXT", 1000, 600, "it's", GOLD]], s: [["signal", 1.6, -18]] },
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
