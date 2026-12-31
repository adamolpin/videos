// dog-older.js — Video 34, "Never Ignore This Change in Your Older Dog": an older dog facing the wall at night; canine
// cognitive dysfunction, why it's so often missed, the seven areas of change, who is most at risk, and what you can start
// today. Studies: Veterinary Journal 2010 (Salvin et al.), JAVMA 2026 (Olby et al.), Scientific Reports 2022 (Yarborough
// et al.), PLOS ONE 2018 (Packer et al.), Vet Clin N Am 2012 (Landsberg et al.). Built by projects/dog-older/build.sh.
// One owner only ("you", blue, with a face: white eyes + smile); others grey. On-screen numbers only as spoken. No vet scenes.
import { C, E, W, H, STAND, alpha, at, clamp, circle, ellipse, figure, finish, glow, layer, lerp, line, linGrad, path, ramp, rect, rgba, text, voidBg, walk, wob } from "../../stickman/kit.js";
import { GOLD, TEAL, RED, ICE, pill, bubble, flatMap, flat } from "../../stickman/broll.js";
import { dog, hallway, livingRoom, brainHead, scent, crossOut, heart, testRoom, bowl, clockFace, particles, OUTFIT, WARM, FLOOR, DOG, dogHead, bedroom, sleeper } from "../dog-leave-house/dog.js";
import { WORDS } from "./words.js";

export const FPS = 24;
export const SECONDS = 297.3;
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

// ── V31 helpers ────────────────────────────────────────────────────────────────────────────────────────────────────
const GREYDOG = { color: "#9aa0a8", dark: "#6b7078", light: "#d3d7dc" };
const POODLE = { color: "#efe0c2", dark: "#c4ad84", light: "#fbf4e6" };
const SABLE = { color: "#c98a46", dark: "#5a3a22", light: "#f4ead8" }; // a Shetland sheepdog type
const BASENJI = { color: "#c6763a", dark: "#7a4524", light: "#f2e2cc" }; // an "old breed" type
const DEG = Math.PI / 180;
/** the park: a pale sky, soft hills, two round trees, grass */
const park = (x, t, u, d, o = {}) => {
  const c = o.cam || {};
  layer(x, { cam: { cx: c.cx ?? 960, cy: c.cy ?? 540, s: push(u, d, c.s0 ?? 1, c.s1) } }, (x) => {
    x.fillStyle = linGrad(x, 0, 0, 0, FLOOR, [[0, "#8fc1e6"], [1, "#d9ecf5"]]);
    x.fillRect(-400, -400, W + 800, FLOOR + 400);
    ellipse(x, 420, FLOOR + 40, 900, 260, "#86bd73");
    ellipse(x, 1600, FLOOR + 60, 900, 230, "#79b268");
    [[180, 0.9], [1780, 1.05]].forEach(([tx, s]) => { rect(x, tx - 18 * s, FLOOR - 300 * s, 36 * s, 300 * s, "#7a5638", 8); circle(x, tx, FLOOR - 360 * s, 150 * s, "#4f9a52"); circle(x, tx - 90 * s, FLOOR - 300 * s, 100 * s, "#5aa65c"); circle(x, tx + 90 * s, FLOOR - 300 * s, 100 * s, "#5aa65c"); });
    rect(x, -400, FLOOR, W + 800, H - FLOOR + 400, "#6aa85c");
    rect(x, -400, FLOOR, W + 800, 10, rgba("#ffffff", 0.18));
    if (o.extra) o.extra(x);
  });
};
/** a fluffy dog: a soft halo of fur drawn behind the same dog */
const fluffyDog = (x, o = {}) => {
  const c = { y: FLOOR, s: 0.8, rim: WARM, ear: 0.4, eyes: "happy", tail: 30, ...POODLE, ...o }, s = c.s;
  for (let j = 0; j < 10; j++) { const a = j * 0.628; dog(x, { ...c, x: c.x + Math.cos(a) * 11 * s, y: c.y + Math.sin(a) * 8 * s - 5 * s, color: c.light, dark: c.light, light: c.light, rim: null, eyes: "closed", mouth: "closed" }); }
  dog(x, c);
};
/** a stretched (lanky) drawing: fn draws at (0, 0), feet on the floor line */
const lanky = (x, cx, y, fn, sx = 0.8, sy = 1.25) => at(x, cx, y, 0, sx, sy, () => fn(x));
/** a puff of curly hair around a figure's head (drawn before the figure) */
const puffHair = (x, cx, y, s = 0.92, col = "#6b4b2f") => { const hx = cx, hy = y - 618 * s, r = 78 * s; for (let j = 0; j < 11; j++) { const a = Math.PI * (0.95 + j * 0.11); circle(x, hx + Math.cos(a) * r, hy + Math.sin(a) * r, 34 * s, col); } };
/** a tall gold mirror frame with dark glass */
const mirror = (x, cx, cy, w, h, k = 1) => alpha(x, k, () => {
  rect(x, cx - w / 2 - 24, cy - h / 2 - 24, w + 48, h + 48, "#d9b24a", 30);
  rect(x, cx - w / 2 - 10, cy - h / 2 - 10, w + 20, h + 20, "#8a6a1e", 20);
  x.save(); x.fillStyle = linGrad(x, cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2, [[0, "#41557f"], [1, "#1f2b47"]]); x.fillRect(cx - w / 2, cy - h / 2, w, h); x.restore();
  alpha(x, 0.14, () => path(x, `M ${cx - w / 2 + 50} ${cy - h / 2} L ${cx - w / 2 + 150} ${cy - h / 2} L ${cx - w / 2} ${cy - h / 2 + 190} L ${cx - w / 2} ${cy - h / 2 + 90} Z`, "#ffffff"));
});
/** the owner beside a tall mirror; in the glass, the tan dog sits facing them with the same head tilt */
const mirrorScene = (x, t, u, d, o = {}) => vd(x, t, u, d, (x) => {
  const mx = o.mx ?? 1180, my = 560, w = 440, h = 620;
  if (o.glow) glow(x, mx, my, 380, GOLD, 0.28 * o.glow);
  mirror(x, mx, my, w, h);
  x.save(); x.beginPath(); x.rect(mx - w / 2, my - h / 2, w, h); x.clip();
  dog(x, { x: mx + 30, y: my + h / 2 - 30, s: 0.78, sit: 1, flip: true, rim: WARM, ear: 0.5, eyes: o.eyes ?? "happy", head: o.tilt ?? -10, look: 0.2, tail: wag(t, 0.5) });
  x.restore();
  owner(x, { x: o.ox ?? 620, y: 900, s: 0.92, pose: o.opose });
  if (o.extra) o.extra(x);
});
/** a printed photo: a grey faceless person, or a dog */
const photoCard = (x, cx, cy, kind, o = {}) => alpha(x, o.k ?? 1, () => at(x, cx, cy, o.rot ?? 0, o.s ?? 1, o.s ?? 1, () => {
  rect(x, -130, -165, 260, 330, "#f6efe2", 14);
  x.save(); x.beginPath(); x.rect(-112, -147, 224, 250); x.clip();
  x.fillStyle = linGrad(x, 0, -147, 0, 103, [[0, "#9fb9d8"], [1, "#c8d6e6"]]); x.fillRect(-112, -147, 224, 250);
  if (kind === "dog") dog(x, { x: 10, y: 95, s: 0.42, rim: null, ear: 0.5, eyes: "dot", tail: 20, ...(o.dog || {}) });
  else if (kind === "fluffy") fluffyDog(x, { x: 10, y: 95, s: 0.42, rim: null });
  else { if (o.puff) puffHair(x, 0, 250, 0.5); grey(x, { x: 0, y: 250, s: 0.5 }); }
  x.restore();
  if (o.label) text(x, o.label, 0, 148, { size: 28, weight: 800, fill: "#2b2f3a", align: "center" });
  if (o.hi) alpha(x, o.hi, () => { x.save(); x.strokeStyle = o.hiCol ?? GOLD; x.lineWidth = 12; x.strokeRect(-136, -171, 272, 342); x.restore(); });
}));
/** the matching test: one owner's photo, their dog's photo, one other dog's photo */
const matchCards = (x, u, o = {}) => {
  photoCard(x, 520, 600, "person", { k: ramp(u, 0, 0.25), rot: -3, label: "OWNER", puff: true, hi: o.hiO });
  photoCard(x, 1080, 600, "fluffy", { k: ramp(u, o.d ?? 0.15, (o.d ?? 0.15) + 0.25), rot: 2, label: "DOG A", hi: o.hiA, hiCol: o.colA });
  photoCard(x, 1420, 600, "dog", { k: ramp(u, (o.d ?? 0.15) + 0.15, (o.d ?? 0.15) + 0.4), rot: -2, label: "DOG B", dog: GREYDOG, hi: o.hiB, hiCol: o.colB });
};
/** a horseshoe magnet, prongs up */
const magnet = (x, cx, cy, s = 1, rot = 0) => at(x, cx, cy, rot, s, s, () => {
  x.save(); x.strokeStyle = "#d23b45"; x.lineWidth = 60; x.beginPath(); x.arc(0, 0, 90, 0, Math.PI); x.stroke(); x.restore();
  rect(x, -120, -120, 60, 122, "#d23b45"); rect(x, 60, -120, 60, 122, "#d23b45");
  rect(x, -120, -175, 60, 55, "#e6e9ef"); rect(x, 60, -175, 60, 55, "#e6e9ef");
});
/** a strand of hair, with month bands along it */
const hairStrand = (x, cx, cy, w, k = 1, bands = 0, col = "#6b4b2f") => alpha(x, k, () => {
  x.save(); x.strokeStyle = col; x.lineWidth = 16; x.lineCap = "round"; x.beginPath();
  for (let j = 0; j <= 60; j++) { const px = cx - w / 2 + (w * j) / 60, py = cy + 16 * Math.sin(j * 0.33); j ? x.lineTo(px, py) : x.moveTo(px, py); }
  x.stroke(); x.restore();
  for (let m = 0; m < bands; m++) { const px = cx - w / 2 + (w * (m + 0.5)) / 6; alpha(x, 0.85, () => rect(x, px - 7, cy - 40 + 16 * Math.sin(((px - cx + w / 2) / w) * 60 * 0.33), 14, 80, GOLD, 6)); }
});
const sun = (x, cx, cy, k = 1) => alpha(x, k, () => { for (let j = 0; j < 10; j++) { const a = (j * Math.PI) / 5; line(x, cx + Math.cos(a) * 82, cy + Math.sin(a) * 82, cx + Math.cos(a) * 118, cy + Math.sin(a) * 118, 12, "#ffd36b"); } circle(x, cx, cy, 64, "#ffd36b"); });
const snow = (x, cx, cy, k = 1) => alpha(x, k, () => { for (let j = 0; j < 6; j++) { const a = (j * Math.PI) / 3, bx = cx + Math.cos(a) * 62, by = cy + Math.sin(a) * 62; line(x, cx, cy, cx + Math.cos(a) * 104, cy + Math.sin(a) * 104, 12, "#cfe6ff"); line(x, bx, by, bx + Math.cos(a + 0.7) * 32, by + Math.sin(a + 0.7) * 32, 8, "#cfe6ff"); line(x, bx, by, bx + Math.cos(a - 0.7) * 32, by + Math.sin(a - 0.7) * 32, 8, "#cfe6ff"); } });
/** two stress meters side by side: the owner's and the dog's */
const meters = (x, kO, kD, o = {}) => {
  const cxO = o.cxO ?? 760, cxD = o.cxD ?? 1160, by = o.by ?? 820, h = o.h ?? 420;
  level(x, cxO, by, h, kO, o.col ?? GOLD); level(x, cxD, by, h, kD, o.col ?? GOLD);
  text(x, "YOU", cxO, by + 70, { size: 44, weight: 800, fill: "#f6efe2", align: "center" });
  text(x, "YOUR DOG", cxD, by + 70, { size: 44, weight: 800, fill: "#f6efe2", align: "center" });
};
/** owner and dog moving together: the owner goes from ox0 to ox1 over [a, b]; the dog follows a beat later */
const pairMove = (x, t, u, o = {}) => {
  const a = o.a ?? 0.3, b = o.b ?? 2.0, lag = o.lag ?? 0.35, y = o.y ?? FLOOR;
  const ko = ramp(u, a, b, E.inOut), kd = ramp(u, a + lag, b + lag, E.inOut);
  const ox = lerp(o.ox0 ?? 760, o.ox1 ?? o.ox0 ?? 760, ko), dx = lerp(o.dx0 ?? 520, o.dx1 ?? o.dx0 ?? 520, kd);
  const fl = (o.ox1 ?? 0) < (o.ox0 ?? 0) && o.ox1 !== undefined;
  const om = ko > 0 && ko < 1, dm = kd > 0 && kd < 1;
  dog(x, { x: dx, y, s: o.ds ?? 0.72, flip: fl, rim: WARM, ear: 0.5, eyes: "dot", look: o.look ?? 0, tail: wag(t, 0.5), walk: dm ? t * 24 : undefined, ...(o.dog || {}) });
  owner(x, { x: ox, y, flip: fl, pose: om ? pose(walk(t * 7.5)) : o.opose, ...(o.os ? { s: o.os } : {}) });
  if (o.extra) o.extra(x, ox, dx);
};
/** the owner walking the dog on the street, both stepping together (or stopped) */
const stride = (x, t, u, d, o = {}) => walkScene(x, t * (o.speed ?? 1), u, d, { owalk: !o.stop, dwalk: !o.stop, ox: o.ox ?? 1100, dx: o.dx ?? 760, happy: true, cam: o.cam, dog: o.dog, extra: o.extra });
/** a wolf (or dog) with a grey handler */
const handler = (x, t, u, o = {}) => {
  const k = ramp(u, o.a ?? 0.3, o.b ?? 2.2, E.inOut), hx = lerp(o.hx0 ?? 980, o.hx1 ?? 1380, k), mv = k > 0 && k < 1;
  grey(x, { x: hx, y: 900, pose: mv ? pose(walk(t * 7.5)) : undefined });
  dog(x, { x: o.wx ?? 640, y: 900, s: 0.8, ...WOLF, eyes: "dot", ear: 1, look: o.wlook ?? -0.2, tail: -14, flip: o.wflip ?? true, rim: null });
};
const pairV = (x, t, o = {}) => { owner(x, { x: o.ox ?? 680, y: 900, ...(o.own || {}) }); dog(x, { x: o.dx ?? 1180, y: 900, s: o.ds ?? 0.8, flip: true, rim: WARM, ear: 0.5, eyes: o.eyes ?? "happy", tail: wag(t, o.w ?? 0.6), ...(o.dog || {}) }); };
const ICONS45 = [DOG, GREYDOG, POODLE, BORDER, HOUND, SABLE];


// ── V32 helpers ─────────────────────────────────────────────────────────────────────────────────────────────────────
const PUG = { color: "#d6b27a", dark: "#4a3a2c", light: "#f0dfbc" };      // a flat-faced type
const YORKIE = { color: "#a07a52", dark: "#3e4553", light: "#d9b27c" };   // a Yorkshire terrier type
/** where the standing dog's parts are (dog at dx, 900, scale s, facing right) */
const HEAD = (dx, s) => [dx + 150 * s, 900 - 300 * s], CHEST = (dx, s) => [dx + 120 * s, 900 - 160 * s], PAWS = (dx, s) => [dx + 110 * s, 900 - 30 * s];
/** the owner (right, facing left) reaching toward the dog's head; the dog ducks away as the hand comes (duck 0..1) */
const patScene = (x, t, u, d, o = {}) => vd(x, t, u, d, (x) => {
  const r = o.reach ?? ramp(u, 0.15, 0.7, E.out), dk = (o.duck ?? 1) * r, dx = o.dx ?? 760, s = o.ds ?? 0.9;
  if (o.under) o.under(x, dx, s);
  dog(x, { x: dx - 30 * dk, y: 900, s, rim: WARM, eyes: dk > 0.5 ? "closed" : "dot", ear: lerp(0.5, 0.05, dk), head: 30 * dk, look: 0.4, tail: lerp(10, -12, dk), ...(o.dog || {}) });
  owner(x, { x: o.ox ?? 1060, y: 900, flip: true, pose: pose({ armR: [lerp(10, 52, r), lerp(0, 18, r)], lean: 16 * r }) });
  if (o.extra) o.extra(x, dx, s);
});
/** the owner kneeling to scratch the dog's chest; the dog leans in, happy */
const chestScene = (x, t, u, d, o = {}) => vd(x, t, u, d, (x) => {
  const r = o.reach ?? ramp(u, 0.15, 0.7, E.out), dx = o.dx ?? 780, s = 0.9;
  if (o.under) o.under(x, dx, s);
  at(x, dx, 900, (o.lean ?? 0) * -4, 1, 1, () => dog(x, { x: 0, y: 0, s, rim: WARM, eyes: o.eyes ?? "happy", ear: 0.5, head: -6, look: 0.4, tail: wag(t, 0.8), ...(o.dog || {}) }));
  if (o.owner !== false) owner(x, { x: o.ox ?? 1180, y: 900, flip: true, pose: pose({ bob: 140, lean: 10, legL: [85, -90], legR: [5, -85], armR: [lerp(30, 72, r), lerp(10, 30, r)], armL: [48, 22] }) });
  if (o.extra) o.extra(x, dx, s);
});
/** tug: the dog (left, play bow) and the owner or a grey handler (right) on a rope */
const tugScene = (x, t, u, d, o = {}) => vd(x, t, u, d, (x) => {
  const dx = o.dx ?? 700, s = 0.85, ox = o.ox ?? 1260, who = o.grey ? grey : owner, w = Math.sin(t * (o.drill ? 2 : 7)) * (o.drill ? 4 : 14);
  if (o.under) o.under(x);
  dog(x, { x: dx + w, y: 900, s, bow: o.drill ? 0 : 0.6, rim: WARM, eyes: o.eyes ?? (o.drill ? "dot" : "happy"), ear: o.drill ? 0.15 : 0.8, look: 0.3, tail: o.drill ? -8 : wag(t, 1.2), ...(o.dog || {}) });
  who(x, { x: ox, y: 900, flip: true, pose: pose({ armR: [72, 8], armL: o.drill ? [100, 60] : [20, 30], lean: o.drill ? -4 : 6 }) });
  tug(x, dx + w + 200 * s, 900 - 235 * s + (o.drill ? 0 : 30), ox - 130, 640, u);
  if (o.extra) o.extra(x);
});
/** an eye, with a red arrow rising beside it (up 0..1) */
const eyeIcon = (x, cx, cy, s = 1, up = 0) => at(x, cx, cy, 0, s, s, () => {
  path(x, "M -160 0 Q 0 -120 160 0 Q 0 120 -160 0 Z", "#f6efe2");
  circle(x, 0, 0, 60, "#7a5232"); circle(x, 0, 0, 28, "#11131a"); circle(x, -16, -16, 11, "#ffffff");
  if (up > 0) alpha(x, Math.min(1, up * 2), () => { const top = -40 - 70 * up; line(x, 240, 70, 240, top + 20, 18, RED); path(x, `M 205 ${top + 30} L 240 ${top - 20} L 275 ${top + 30} Z`, RED); });
});
/** a lifespan bar growing from the left (yrs sets the length; no axis, no ticks) */
const lifeBar = (x, y, yrs, k, col) => { rect(x, 300, y - 34, 1020, 68, rgba("#f6efe2", 0.1), 34); rect(x, 300, y - 34, Math.max(68, 60 * yrs * k), 68, col, 34); };
/** a wide (overweight) or regular dog */
const wideDog = (x, cx, y, s, wide, o = {}) => at(x, cx, y, 0, wide ? 1.28 : 1, 1, () => dog(x, { x: 0, y: 0, s, rim: WARM, eyes: "dot", ear: 0.5, tail: 14, ...o }));
/** a plain door on the void, with chew marks at the bottom (chew 0..1) */
const doorIcon = (x, cx, by, chew = 0) => {
  rect(x, cx - 170, by - 560, 340, 560, "#8a5a36", 10); rect(x, cx - 140, by - 530, 280, 220, "#7a4d2d", 8); rect(x, cx - 140, by - 280, 280, 230, "#7a4d2d", 8); circle(x, cx + 120, by - 290, 16, "#e9c27a");
  if (chew > 0) alpha(x, chew, () => { for (let j = 0; j < 6; j++) line(x, cx - 120 + j * 22, by - 10, cx - 110 + j * 24, by - 90 - (j % 3) * 30, 8, "#e8cba0"); });
};
/** the three-bowl test: a bowl that pays (left), one that doesn't (right), and an unclear one between */
const bowlTest = (x, u, mid = 0, look = 0) => {
  at(x, 420, 880, 0, 1.8, 1.8, () => bowl(x, 0, 0, 1)); at(x, 1500, 880, 0, 1.8, 1.8, () => bowl(x, 0, 0, 0, "#6b7280"));
  alpha(x, mid, () => { at(x, 1180, 880, 0, 1.8, 1.8, () => bowl(x, 0, 0, 0, "#8a8f9a")); qMark(x, 1180, 640, mid, GOLD); });
};
const ownerSmile = { eyes: "dot", mouth: "smile" };

// ── V33 helpers ─────────────────────────────────────────────────────────────────────────────────────────────────────
const LAB = { color: "#e7c98e", dark: "#b8945a", light: "#f6ead0" };
const GOLDEN = { color: "#d99a45", dark: "#9a6328", light: "#f2d3a0" };
/** a small light-blue tear (k scales it in) */
const tearDrop = (x, cx, cy, k = 1) => { if (k <= 0) return; at(x, cx, cy, 0, k, k, () => { x.save(); x.fillStyle = "#8fd0ff"; x.shadowColor = "rgba(143,208,255,0.8)"; x.shadowBlur = 14; x.beginPath(); x.moveTo(0, -22); x.quadraticCurveTo(-14, 4, -8, 16); x.arc(0, 12, 9, Math.PI, 0, true); x.quadraticCurveTo(14, 4, 0, -22); x.fill(); x.restore(); }); };
/** the owner seated on a low step; flip = facing left (the dog on the left), else facing right */
const sitOwner = (x, cx, o = {}) => {
  const f = o.flip ?? true;
  rect(x, cx + (f ? -100 : -160), 735, 260, 165, "#5a4330", 10);
  owner(x, { x: cx, y: 900, s: 0.9, flip: f, pose: pose({ bob: 105, lean: o.lean ?? 14, tilt: o.tilt ?? 10, legL: [82, 86], legR: [78, 82], armR: o.armR ?? [40, 60], armL: [30, 70] }) });
  if (o.tear) tearDrop(x, cx + (f ? -70 : 70), 528, o.tear);
};
/** the dog sitting at the owner's knee, chin up, eyes on the face (cx = owner x; flip as sitOwner) */
const kneeDog = (x, t, cx, o = {}) => { const f = o.flip ?? true; dog(x, { x: cx + (f ? -490 : 490), y: 900, s: 1.25, sit: 1, flip: !f, eyes: o.eyes ?? "wide", ear: 0.3, look: -0.6, head: -16, tail: wag(t, 0.3), rim: WARM, ...(o.dog || {}) }); };
/** the hard-day scene: the owner on the step (right), the dog arriving from the left (come 0..1, or null for no dog) */
const sadSit = (x, t, u, d, o = {}) => vd(x, t, u, d, (x) => {
  glow(x, 1300, 640, 520, "#ffd9a6", 0.18);
  const c = o.come;
  if (c !== null && c !== undefined && c < 1) dog(x, { x: lerp(200, 990, c), y: 900, s: 1.25, rim: WARM, eyes: "dot", ear: 0.4, tail: wag(t, 0.4), walk: c > 0 ? t * 24 : undefined });
  else if (c === 1) kneeDog(x, t, 1480, o);
  sitOwner(x, 1480, { tear: o.tear ?? 1, armR: o.armR });
  if (o.extra) o.extra(x);
}, o.tint);
/** a grey person standing, a tear on their face (k) */
const greyCry = (x, cx, k = 1, flip = false, s = 1) => { grey(x, { x: cx, y: 900, s, flip, pose: pose({ armR: [30, 120], armL: [30, 120], tilt: 8 }) }); tearDrop(x, cx + (flip ? -30 : 30) * s, 900 - 560 * s, k); };
/** the door test: a wall with a door (open 0..1) on the right; a grey person behind it */
const doorTest = (x, t, u, o = {}) => {
  rect(x, 1330, 300, 40, 600, "#3a4466", 6);
  const op = o.open ?? 0;
  rect(x, 1350, 360, 22, 540, "#2b3554");
  at(x, 1370, 360, 0, 1 - 0.85 * op, 1, () => { rect(x, 0, 0, 260, 540, "#8a5a36", 8); circle(x, 230, 280, 14, "#e9c27a"); });
  grey(x, { x: 1680, y: 900, s: 0.85, pose: pose({ armR: [30, 120], armL: [30, 120], tilt: 6 }) });
  if (o.cry) tearDrop(x, 1680 + 26, 900 - 480, o.cry);
  if (o.hum) thought(x, 1580, 230, "HMM-HMM", o.hum);
  const w = o.walk ?? 0;
  dog(x, { x: lerp(560, 1220, w), y: 900, s: 0.85, rim: WARM, eyes: "dot", ear: 0.6, look: 0.2, tail: wag(t, 0.6), walk: w > 0 && w < 1 ? t * 24 : undefined, ...(o.dog || {}) });
};
/** a sample vial (glass, a coloured fill, a cap) */
const vial = (x, cx, cy, col, k = 1, lit = 0) => alpha(x, k, () => {
  if (lit) glow(x, cx, cy, 160, col, 0.4 * lit);
  rect(x, cx - 50, cy - 130, 100, 260, rgba("#f6efe2", 0.25), 40); rect(x, cx - 40, cy - 20, 80, 140, col, 34); rect(x, cx - 58, cy - 160, 116, 44, "#c9ced6", 12);
});
/** a heartbeat line (rate: beats over the width) */
const pulse = (x, cx, cy, w, t, rate, col = RED) => {
  x.save(); x.strokeStyle = col; x.lineWidth = 10; x.lineJoin = "round"; x.lineCap = "round"; x.beginPath();
  for (let i = 0; i <= 240; i++) { const px = cx - w / 2 + (w * i) / 240, ph = ((i / 240) * rate - t * rate * 0.4) % 1, q = ph < 0 ? ph + 1 : ph; const py = cy - (q > 0.45 && q < 0.5 ? 120 : q >= 0.5 && q < 0.55 ? -60 : 0); i ? x.lineTo(px, py) : x.moveTo(px, py); }
  x.stroke(); x.restore();
};
/** the hard-day scene for the last 20 s: owner seated at the left facing right, dog close at his knee (right third clear) */
const endSit = (x, t, u, o = {}) => endStage(x, (x) => { sitOwner(x, 360, { flip: false, tear: o.tear ?? 0 }); if (o.dog !== false) dog(x, { x: o.dx ?? 820, y: FLOOR + 30, s: 1.1, sit: 1, flip: true, eyes: o.eyes ?? "happy", ear: 0.4, look: -0.5, head: -14, tail: wag(t, 0.6), rim: WARM }); if (o.extra) o.extra(x); });
/** a sound wave at a readable size */
const wave = (x, cx, cy, u, col = GOLD, k = 1, s = 2.6) => at(x, cx, cy, 0, s, s, () => soundWave(x, 0, 0, u, col, k));
// ── V34 helpers: the older dog ───────────────────────────────────────────────────────────────────────────────────────
const OLD = { color: "#c9a274", dark: "#8c6f52", light: "#efe4d2" };   // the older tan dog: paler, greyer
const MOON = "#8fb8ff";
/** the night corner: a dark room, two walls meeting at x 1560, a cold moonlight pool; the older dog, nose to the corner.
 *  o.door: the warm lit doorway at the left (k); o.owner: owner options (in the doorway); o.dog: dog overrides */
const nightCorner = (x, t, u, d, o = {}) => {
  const c = o.cam || {};
  layer(x, { cam: { cx: c.cx ?? 960, cy: c.cy ?? 540, s: push(u, d, c.s0 ?? 1, c.s1) } }, (x) => {
    rect(x, -200, -200, 2320, 1480, "#0b0e16");
    path(x, "M 1000 905 L 1560 860 L 1560 120 L 1000 60 Z", "rgba(70,92,140,0.18)");
    path(x, "M 1560 860 L 2120 905 L 2120 60 L 1560 120 Z", "rgba(40,55,90,0.22)");
    line(x, 1560, 120, 1560, 860, 4, "rgba(170,200,255,0.35)");
    glow(x, 1470, 740, 560, MOON, 0.32);
    line(x, 400, 905, 1560, 860, 3, "rgba(200,220,255,0.25)"); line(x, 1560, 860, 2120, 905, 3, "rgba(200,220,255,0.25)");
    const dk = o.door ?? 0;
    if (dk > 0) alpha(x, dk, () => { glow(x, 765, 660, 300, "#ffbe6e", 0.35); rect(x, 640, 430, 250, 475, "#e9b26a"); rect(x, 624, 414, 16, 491, "#3a2a1c"); rect(x, 890, 414, 16, 491, "#3a2a1c"); rect(x, 624, 414, 282, 16, "#3a2a1c"); });
    if (o.owner) owner(x, { x: 765, y: 905, s: 0.62, ...o.owner });
    if (o.dog !== null) dog(x, { x: 1270, y: 880, s: 1.05, eyes: "dot", ear: 0, head: 34, look: 0.9, tail: -34 + 3 * Math.sin(t * 0.8), rim: MOON, ...OLD, ...(o.dog || {}) });
    if (o.extra) o.extra(x);
  });
};
/** a door seen flat: hinges on the left edge, the handle on the right; the light gap glows on the handle side */
const hingeDoor = (x, t, u, d, o = {}) => vd(x, t, u, d, (x) => {
  const cx = o.cx ?? 1060, by = 900, g = o.gap ?? 1;
  glow(x, cx + 180, by - 300, 220, GOLD, 0.35 * g);
  rect(x, cx - 190, by - 600, 380, 600, "#3a2a1c", 8);
  rect(x, cx - 170, by - 580, 340, 580, "#8a5a36", 6);
  rect(x, cx - 140, by - 550, 280, 220, "#7a4d2d", 8); rect(x, cx - 140, by - 300, 280, 240, "#7a4d2d", 8);
  [by - 500, by - 140].forEach((y) => rect(x, cx - 180, y, 22, 64, "#c9b28a", 4));
  circle(x, cx + 125, by - 300, 17, "#e9c27a");
  rect(x, cx + 168, by - 580, 10, 580, rgba(GOLD, 0.85 * g), 3);
  if (o.dog !== null) dog(x, { x: o.dx ?? cx - 420, y: by, s: 0.85, sit: 1, rim: WARM, eyes: "dot", ear: 0.3, look: 0.3, tail: 0, ...OLD, ...(o.dog || {}) });
  if (o.extra) o.extra(x);
}, "#1d2438");
/** the older dog stuck behind a sofa, its head poking out toward the wall */
const stuckSofa = (x, t, u, d, o = {}) => vd(x, t, u, d, (x) => {
  rect(x, 1600, 160, 520, 760, "#2a3350");
  dog(x, { x: 1430, y: 900, s: 0.9, rim: WARM, eyes: "dot", ear: 0.2, look: 0.7, head: 4 + 3 * Math.sin(t * 2), tail: -10, ...OLD });
  rect(x, 620, 640, 820, 260, "#4a5d86", 34); rect(x, 560, 560, 130, 340, "#3f5176", 30); rect(x, 1360, 560, 130, 340, "#3f5176", 30); rect(x, 690, 600, 680, 90, "#566a96", 26);
  if (o.extra) o.extra(x);
}, "#1d2438");
/** the seven areas, as a strip of pills along the bottom: n lit, cur highlighted gold */
const AREAS = ["LOST", "CONNECTION", "SLEEP", "ACCIDENTS", "MEMORY", "ACTIVITY", "ANXIETY"];
const areaRow = (x, n, cur = -1, k = 1) => alpha(x, k, () => AREAS.forEach((s, j) => {
  const cx = 186 + j * 258, on = j < n, hi = j === cur;
  rect(x, cx - 120, 930, 240, 56, hi ? GOLD : on ? rgba("#f6efe2", 0.85) : rgba("#f6efe2", 0.1), 28);
  text(x, s, cx, 968, { size: 26, weight: 800, fill: on || hi ? "#1d2438" : rgba("#f6efe2", 0.4), align: "center" });
}));
/** seven dog icons in a row, the middle one (index 3) glowing: "about one in seven" */
const sevenDogs = (x, u, lit = 1, t0 = 0.1, y = 640) => { for (let j = 0; j < 7; j++) iconPop(x, ramp(u, t0 + 0.07 * j, t0 + 0.07 * j + 1), 300 + j * 220, y, () => { if (j === 3) glow(x, 0, -40, 170, GOLD, 0.55 * lit); dog(x, { x: -60, y: 60, s: 0.42, ...(j === 3 ? OLD : GREYDOG), rim: j === 3 ? WARM : null, eyes: "dot", ear: 0.4, tail: 0 }); }); };
/** a crescent moon */
const moon = (x, cx, cy, s = 1, k = 1) => alpha(x, k, () => at(x, cx, cy, -0.3, s, s, () => { glow(x, 0, 0, 160, MOON, 0.3); path(x, "M 0 -80 A 80 80 0 1 0 0 80 A 58 80 0 1 1 0 -80 Z", "#eef3ff"); }));
/** a small puddle on the floor */
const floorPuddle = (x, cx, cy, k = 1) => alpha(x, k, () => { ellipse(x, cx, cy, 120 * k, 26 * k, rgba(ICE, 0.55)); ellipse(x, cx - 30, cy - 6, 40 * k, 8 * k, rgba("#ffffff", 0.35)); });
/** a capsule, a pill bottle and a food bowl (diets, supplements, medications) */
const capsule = (x, cx, cy, s = 1) => at(x, cx, cy, -0.5, s, s, () => { rect(x, -70, -30, 140, 60, "#f6efe2", 30); rect(x, 0, -30, 70, 60, "#3a7bd5", 30); rect(x, 0, -30, 30, 60, "#3a7bd5"); });
const bottle = (x, cx, cy, s = 1) => at(x, cx, cy, 0, s, s, () => { rect(x, -70, -90, 140, 180, "#e6a03a", 22); rect(x, -80, -130, 160, 50, "#f6efe2", 12); rect(x, -50, -30, 100, 70, "#f6efe2", 8); });
/** a small notebook with dated lines */
const notebook = (x, cx, cy, n = 3, s = 1) => at(x, cx, cy, -0.04, s, s, () => {
  rect(x, -200, -240, 400, 480, "#f6efe2", 14); rect(x, -200, -240, 400, 70, "#3a7bd5", 14);
  for (let j = 0; j < 5; j++) { rect(x, -160, -130 + j * 70, 70, 26, j < n ? GOLD : "#e6dfd2", 6); rect(x, -70, -127 + j * 70, 230, 20, j < n ? "#b9b2a6" : "#e6dfd2", 6); }
});
/** a lightning bolt (pain) */
const bolt = (x, cx, cy, s = 1, col = GOLD) => at(x, cx, cy, 0, s, s, () => path(x, "M 20 -110 L -50 10 L 0 10 L -20 110 L 50 -10 L 0 -10 Z", col));
/** the dog pacing back and forth across the floor at night */
const pacer = (x, t, o = {}) => { const ph = t * (o.rate ?? 0.7), px = (o.cx ?? 960) + (o.w ?? 420) * Math.sin(ph); dog(x, { x: px, y: o.y ?? FLOOR, s: o.s ?? 0.75, flip: Math.cos(ph) < 0, walk: t * 22, rim: o.rim ?? MOON, eyes: "dot", ear: 0.3, tail: -10, ...OLD, ...(o.dog || {}) }); };
/** a winding dotted path with the dog on it (aimless wandering / a new route) */
const loopPath = (x, k, col = rgba("#f6efe2", 0.5)) => { x.save(); x.strokeStyle = col; x.lineWidth = 8; x.setLineDash([14, 16]); x.lineCap = "round"; x.beginPath(); x.moveTo(300, 820); x.bezierCurveTo(600, 500, 900, 940, 1100, 700); x.bezierCurveTo(1300, 460, 1600, 900, 1500, 620); x.stroke(); x.restore(); };
/** the busy-mind treat search: three cups, a treat under one, the dog sniffing along */
const cups = (x, t, u, o = {}) => { [700, 1000, 1300].forEach((cx, j) => { if (j === 2 && (o.lift ?? 0) > 0) alpha(x, o.lift, () => treat(x, cx, 860)); at(x, cx, 880 - 90 * (j === 2 ? o.lift ?? 0 : 0), 0, 1, 1, () => path(x, "M -80 0 L -55 -130 L 55 -130 L 80 0 Z", "#d24a4a")); }); };
/** the owner holding a notebook (writing the changes down) */
const ownerNotes = (x, o = {}) => { owner(x, { x: o.x ?? 760, y: o.y ?? FLOOR, flip: o.flip ?? false, pose: pose({ armR: [40, 70], armL: [30, 80] }) }); notebook(x, (o.x ?? 760) + (o.flip ? -70 : 70), (o.y ?? FLOOR) - 330, o.n ?? 3, 0.28); };
/** the older dog lying on its bed, sleeping */
const sleepyDog = (x, t, cx, k = 1, o = {}) => { dogBed(x, cx, FLOOR - 20, 1.2); dog(x, { x: cx - 120, y: FLOOR - 30, s: 0.75, lie: 1, eyes: "closed", ear: 0.2, tail: -6, rim: WARM, ...OLD, ...o }); zzz(x, t, cx + 40, FLOOR - 230, k); };
const CUE = pose({ armR: [112, 36] });
// ── the shots ───────────────────────────────────────────────────────────────────────────────────────────────────────
const NIGHT = { door: 1, owner: { face: { look: 0.6 } } };
const SH = [
  // 1 · COLD OPEN (2–3 s cuts): the dog facing the wall at night
  /* 1 */ { k: "", f: (x, t, u, d) => nightCorner(x, t, u, d, { cam: { cx: 1300, cy: 560, s0: 1.35, s1: 1.38 }, }), kt: [["IT'S LATE", 1300, 200, "late", { col: ICE, size: 100 }]] },
  /* 2 */ { k: "the house is quiet", f: (x, t, u, d) => nightCorner(x, t, u, d, { ...NIGHT, dog: { tail: -34 } }), p: [["THE HOUSE IS QUIET", 760, 170, "quiet", ICE]] },
  /* 3 */ { k: "and your older dog", f: (x, t, u, d, i) => nightCorner(x, t, u, d, { cam: { cx: 1280, cy: 600, s0: 1.3, s1: 1.34 }, extra: (x) => ring(x, 1330, 680, 260, 180, wk(u, i, "older"), GOLD) }), p: [["YOUR OLDER DOG", 1200, 200, "older", GOLD]] },
  /* 4 */ { k: "in the corner facing", f: (x, t, u, d, i) => nightCorner(x, t, u, d, { cam: { cx: 1400, cy: 640, s0: 1.55, s1: 1.6 } }), kt: [["FACING THE WALL", 1300, 220, "wall", { col: ICE, size: 90 }]] },
  /* 5 */ { k: "not sniffing", f: (x, t, u, d, i) => nightCorner(x, t, u, d, { extra: (x) => crossOut(x, 1270, 400, 90, wk(u, i, "sniffing")) }), p: [["NOT SNIFFING", 1100, 200, "sniffing", ICE]] },
  /* 6 */ { k: "not resting", f: (x, t, u, d, i) => nightCorner(x, t, u, d, { extra: (x) => { dogBed(x, 560, 880, 1.1); crossOut(x, 560, 820, 110, wk(u, i, "resting")); } }), p: [["NOT RESTING", 760, 200, "resting", ICE]] },
  /* 7 */ { k: "just standing there", f: (x, t, u, d) => nightCorner(x, t, u, d, { cam: { cx: 1300, cy: 600, s0: 1.2, s1: 1.26 } }), kt: [["JUST STANDING THERE", 1200, 200, "standing", { col: ICE, size: 80 }]] },
  /* 8 */ { k: "it's easy to think", f: (x, t, u, d) => nightCorner(x, t, u, d, { ...NIGHT }), p: [["IT'S EASY TO THINK", 760, 170, "easy", GOLD]] },
  /* 9 */ { k: "they're just getting old", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 960, y: 900, s: 1, sit: 1, rim: WARM, eyes: "dot", ear: 0.3, tail: 0, ...OLD }); thought(x, 960, 400, "JUST OLD", wk(u, i, "old")); }), kt: [["THEY'RE JUST GETTING OLD", 960, 170, "getting", { col: GOLD, size: 80 }]] },
  /* 10 */ { k: "but this kind of", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 960, y: 900, s: 1, sit: 1, rim: WARM, eyes: "dot", ear: 0.3, tail: 0, ...OLD }); thought(x, 960, 400, "JUST OLD", 1); crossOut(x, 960, 400, 120, wk(u, i, "kind")); }), p: [["THIS KIND OF CHANGE", 960, 170, "kind", RED]] },
  /* 11 */ { k: "can be a sign", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { brainHead(x, 960, 560, 1.1, 0.3 + 0.5 * wk(u, i, "name"), GOLD); }), kt: [["SOMETHING WITH A NAME", 960, 170, "name", { col: GOLD, size: 90 }]] },
  /* 12 */ { k: "something that in one", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), p: [["IN ONE STUDY", 960, 170, "study", TEAL]] },
  /* 13 */ { k: "about one in seven", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => sevenDogs(x, u, wk(u, i, "seven"))), kt: [["ABOUT 1 IN 7 OLDER DOGS", 960, 200, "seven", { col: GOLD, size: 90 }]], s: [["chime", 0.1, -20]] },
  /* 14 */ { k: "and most of them", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { sevenDogs(x, 1, 1, -5); ring(x, 960, 640, 180, 150, wk(u, i, "never"), RED); }), kt: [["NEVER DIAGNOSED", 960, 200, "never", { col: RED, size: 100 }]] },
  // 2 · THE PROMISE
  /* 15 */ { k: "today the quiet changes", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 960, y: 860, s: 0.9, sit: 1, rim: WARM, eyes: "dot", ear: 0.3, tail: 0, ...OLD }); areaRow(x, Math.floor(8 * ramp(u, 0.2, 1.6)), -1); }), kt: [["THE QUIET CHANGES", 960, 200, "quiet", { col: GOLD, size: 100 }]] },
  /* 16 */ { k: "to never ignore in", f: (x, t, u, d, i) => nightCorner(x, t, u, d, { dog: {} }), kt: [["NEVER IGNORE", 760, 200, "ignore", { col: RED, size: 110 }]] },
  /* 17 */ { k: "why they're so easy", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 960, y: 900, s: 0.95, rim: WARM, eyes: "dot", ear: 0.3, tail: -8, ...OLD }); qMark(x, 1180, 420, wk(u, i, "easy"), GOLD); }), p: [["SO EASY TO MISS", 960, 170, "easy", GOLD]] },
  /* 18 */ { k: "and the everyday things", f: (x, t, u, d, i) => walkScene(x, t * 0.7, u, d, { owalk: true, dwalk: true, ox: 1100, dx: 760, dog: { ...OLD } }), p: [["EVERYDAY THINGS", 960, 170, "everyday", TEAL]] },
  /* 18b */ { k: "to a sharper mind", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 300, GOLD, 0.3 * wk(u, i, "sharper")); brainHead(x, 960, 560, 1.1, 0.3 + 0.6 * wk(u, i, "sharper"), GOLD); }), kt: [["A SHARPER MIND", 960, 170, "sharper", { col: GOLD, size: 100 }]] },
  /* 19 */ { k: "stay to the end", f: (x, t, u, d, i) => walkScene(x, t, u, d, { owalk: true, dwalk: true, ox: 1100, dx: 760, dog: { ...OLD } }), kt: [["STAY TO THE END", 960, 170, "stay", { col: GOLD, size: 90 }]] },
  /* 20 */ { k: "because the last part", f: (x, t, u, d, i) => walkScene(x, t, u, d, { owalk: true, dwalk: true, happy: true, ox: 1100, dx: 760, deyes: "happy", dog: { ...OLD } }), p: [["YOU CAN START ON IT TODAY", 960, 170, "start", "#3cc47c"]] },
  // 3 · WHAT IT IS
  /* 21 */ { k: "the condition is called", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => brainHead(x, 960, 600, 1.05, 0.6, ICE)), kt: [["CANINE COGNITIVE DYSFUNCTION", 960, 170, "canine", { col: ICE, size: 76 }]], s: [["chime", 0.1, -20]] },
  /* 22 */ { k: "it's an age", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { calendar(x, 560, 600, 12); arrowTo(x, 780, 600, 1080, 600, ramp(u, 0.2, 0.9), GOLD); brainHead(x, 1360, 600, 0.8, 0.4, ICE); }), p: [["AGE-RELATED", 560, 200, "age", GOLD], ["A CHANGE IN THE BRAIN", 1360, 200, "brain", ICE]] },
  /* 23 */ { k: "and researchers often compare", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { brainHead(x, 960, 600, 1.05, 0.5, ICE); }), p: [["OFTEN COMPARED TO DEMENTIA IN PEOPLE", 960, 170, "dementia", TEAL]] },
  /* 24 */ { k: "here's what makes it", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 260, GOLD, 0.3); qMark(x, 960, 600, ramp(u, 0, 0.3), GOLD); }), kt: [["SO EASY TO MISS", 960, 200, "miss", { col: GOLD, size: 100 }]] },
  // 4 · THE GAP (Veterinary Journal 2010)
  /* 25 */ { k: "most older dogs with", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { sevenDogs(x, 1, 0.4, -5); }), p: [["MOST ARE NEVER DIAGNOSED", 960, 170, "never", RED]] },
  /* 26 */ { k: "one study measured the", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => gapMark(x, 560, 1360, 600, wk(u, i, "measured"))), kt: [["THE GAP", 960, 200, "measured", { col: GOLD, size: 120 }]] },
  /* 27 */ { k: "in 2010 researchers", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), kt: [["VETERINARY JOURNAL|2010", 960, 220, "2010", { study: true }]], p: [["UNIVERSITY OF SYDNEY", 960, 900, "university", TEAL]] },
  /* 28 */ { k: "surveyed the owners of", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { ownerNotes(x, { x: 700 }); dog(x, { x: 1150, y: FLOOR, s: 0.8, sit: 1, rim: WARM, eyes: "dot", ear: 0.3, tail: 0, ...OLD }); }), p: [["OWNERS SURVEYED", 960, 170, "surveyed", GOLD]] },
  /* 29 */ { k: "older dogs aged 8", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { for (let j = 0; j < 9; j++) iconPop(x, ramp(u, 0.05 * j, 0.05 * j + 1), 360 + (j % 9) * 150, 640, () => dog(x, { x: -50, y: 50, s: 0.34, ...OLD, rim: null, eyes: "dot", tail: 0 })); }), p: [["HUNDREDS OF OLDER DOGS", 960, 170, "older", GOLD], ["AGED 8 AND UP", 960, 900, "8", TEAL]] },
  /* 30 */ { k: "based on the dog's", f: (x, t, u, d, i) => nightCorner(x, t, u, d, { cam: { cx: 1200, cy: 600, s0: 1.15, s1: 1.18 } }), p: [["BASED ON BEHAVIOR", 760, 200, "behavior", GOLD]] },
  /* 31 */ { k: "they estimated that 14", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => at(x, 960, 580, 0, 1, 1, () => pctCard(x, 0, 0, "SEEMED TO HAVE IT", "14.2%", ramp(u, 0.05, 0.4)))), s: [["chime", 0.1, -20]] },
  /* 32 */ { k: "but only 1", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { at(x, 560, 580, 0, 0.72, 0.72, () => pctCard(x, 0, 0, "SEEMED TO HAVE IT", "14.2%", 1)); at(x, 1360, 580, 0, 0.72, 0.72, () => pctCard(x, 0, 0, "DIAGNOSED BY A VET", "1.9%", ramp(u, 0.05, 0.4))); }), p: [["BUT ONLY", 1360, 230, "only", RED]], s: [["chime", 0.1, -20]] },
  /* 33 */ { k: "that's roughly one diagnosis", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { for (let j = 0; j < 7; j++) iconPop(x, ramp(u, 0.05 * j, 0.05 * j + 1), 300 + j * 220, 640, () => { if (j === 0) glow(x, 0, -40, 160, "#3cc47c", 0.5 * wk(u, i, "diagnosis")); dog(x, { x: -60, y: 60, s: 0.42, ...OLD, rim: j === 0 ? WARM : null, eyes: "dot", tail: 0 }); }); }), kt: [["1 DIAGNOSIS", 960, 200, "diagnosis", { col: "#3cc47c", size: 90 }]] },
  /* 34 */ { k: "for every seven dogs", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { for (let j = 0; j < 7; j++) at(x, 300 + j * 220, 640, 0, 1, 1, () => { if (j === 0) glow(x, 0, -40, 160, "#3cc47c", 0.5); dog(x, { x: -60, y: 60, s: 0.42, ...OLD, rim: j === 0 ? WARM : null, eyes: "dot", tail: 0 }); }); ring(x, 960, 640, 820, 150, wk(u, i, "seven"), GOLD); }), kt: [["FOR EVERY 7 THAT SEEMED TO HAVE IT", 960, 200, "seven", { col: GOLD, size: 64 }]] },
  /* 35 */ { k: "most of these dogs", f: (x, t, u, d, i) => living(x, t, u, d, { dog: { x: 900, s: 0.8, ...OLD, eyes: "dot", tail: -6 }, extra: (x) => owner(x, { x: 1340, y: FLOOR, flip: true }) }), p: [["LIVING WITH IT", 960, 170, "living", GOLD]] },
  /* 36 */ { k: "and nobody had put", f: (x, t, u, d, i) => living(x, t, u, d, { dog: { x: 900, s: 0.8, ...OLD, eyes: "dot", tail: -6 }, extra: (x) => { owner(x, { x: 1340, y: FLOOR, flip: true }); qMark(x, 900, 420, wk(u, i, "name"), GOLD); } }), p: [["NO NAME FOR IT", 960, 170, "name", RED]] },
  /* 37 */ { k: "because the signs look", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 560, y: 900, s: 0.8, sit: 1, rim: WARM, eyes: "dot", ear: 0.3, tail: 0, ...OLD }); dog(x, { x: 1260, y: 900, s: 0.8, sit: 1, rim: WARM, eyes: "dot", ear: 0.3, tail: 0, ...OLD }); text(x, "=", 960, 720, { size: 160, weight: 800, fill: GOLD, align: "center" }); }), p: [["THE SIGNS", 560, 200, "signs", RED], ["ORDINARY AGING", 1300, 200, "ordinary", TEAL]] },
  // 5 · THE SIGNS (JAVMA 2026)
  /* 38 */ { k: "so what are the", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 260, GOLD, 0.3); qMark(x, 960, 600, ramp(u, 0, 0.3), GOLD); }), kt: [["WHAT ARE THE SIGNS?", 960, 200, "signs", { col: GOLD, size: 100 }]], s: [["chime", 0.1, -20]] },
  /* 39 */ { k: "in 2026 an international", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), kt: [["JAVMA|2026", 960, 220, "2026", { study: true }]], p: [["AN INTERNATIONAL GROUP OF EXPERTS", 960, 900, "international", TEAL]] },
  /* 40 */ { k: "set out guidelines for", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => notebook(x, 960, 600, 5, 1)), p: [["GUIDELINES FOR SPOTTING IT", 960, 170, "guidelines", GOLD]] },
  /* 41 */ { k: "they grouped the changes", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => areaRow(x, Math.floor(8 * ramp(u, 0.6, 2.4)), -1)), kt: [["A HANDFUL OF AREAS", 960, 200, "handful", { col: GOLD, size: 100 }]] },
  /* 42 */ { k: "let's walk through them", f: (x, t, u, d, i) => living(x, t, u, d, { dog: { x: 900, s: 0.8, ...OLD, eyes: "dot", tail: wag(t, 0.3) }, extra: (x) => owner(x, { x: 1340, y: FLOOR, flip: true }) }), p: [["THE WAY YOU'D SEE THEM AT HOME", 960, 170, "home", GOLD]] },
  /* 43 */ { k: "an older dog waiting", f: (x, t, u, d, i) => hingeDoor(x, t, u, d, { extra: (x) => ring(x, 870, 600, 110, 330, wk(u, i, "wrong"), RED) }), kt: [["THE WRONG SIDE OF THE DOOR", 960, 170, "wrong", { col: RED, size: 76 }]] },
  /* 44 */ { k: "can be an early", f: (x, t, u, d, i) => hingeDoor(x, t, u, d, {}), kt: [["AN EARLY WARNING SIGN", 960, 170, "early", { col: GOLD, size: 84 }]] },
  // 1 · LOST
  /* 45 */ { k: "the first area is", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { areaRow(x, 1, 0); dog(x, { x: 960, y: 880, s: 0.9, rim: WARM, eyes: "dot", ear: 0.3, look: -0.3, tail: -6, ...OLD }); qMark(x, 1180, 400, wk(u, i, "lost"), GOLD); }), kt: [["LOST IN FAMILIAR PLACES", 960, 170, "lost", { col: GOLD, size: 84 }]], s: [["chime", 0.1, -20]] },
  /* 46 */ { k: "at home that might", f: (x, t, u, d, i) => hingeDoor(x, t, u, d, { extra: (x) => areaRow(x, 1, 0) }), p: [["AT HOME", 960, 170, "home", GOLD]] },
  /* 47 */ { k: "at the hinge side", f: (x, t, u, d, i) => hingeDoor(x, t, u, d, { extra: (x) => { areaRow(x, 1, 0); ring(x, 880, 600, 90, 330, wk(u, i, "hinge"), RED); ring(x, 1240, 600, 70, 330, wk(u, i, "open"), "#3cc47c"); } }), p: [["THE HINGE SIDE", 760, 170, "hinge", RED], ["IT OPENS HERE", 1300, 170, "open", "#3cc47c"]] },
  /* 48 */ { k: "or getting stuck behind", f: (x, t, u, d, i) => stuckSofa(x, t, u, d, { extra: (x) => areaRow(x, 1, 0) }), p: [["STUCK BEHIND FURNITURE", 960, 170, "stuck", GOLD]] },
  /* 49 */ { k: "unable to work out", f: (x, t, u, d, i) => stuckSofa(x, t, u, d, { extra: (x) => { areaRow(x, 1, 0); arrowTo(x, 1500, 470, 1280, 470, wk(u, i, "back"), RED); } }), p: [["CAN'T WORK OUT HOW TO BACK UP", 960, 170, "back", RED]] },
  /* 50 */ { k: "or staring at a", f: (x, t, u, d, i) => nightCorner(x, t, u, d, { cam: { cx: 1350, cy: 600, s0: 1.25, s1: 1.3 } }), p: [["STARING AT A WALL", 1300, 200, "staring", ICE]] },
  /* 51 */ { k: "as if it forgot", f: (x, t, u, d, i) => nightCorner(x, t, u, d, { extra: (x) => qMark(x, 1380, 420, wk(u, i, "forgot"), GOLD) }), p: [["AS IF IT FORGOT WHY", 1100, 200, "forgot", GOLD]] },
  // 2 · CONNECTION
  /* 52 */ { k: "the second is a", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { areaRow(x, 2, 1); owner(x, { x: 760, y: FLOOR }); dog(x, { x: 1160, y: FLOOR, s: 0.8, sit: 1, flip: true, rim: WARM, eyes: "dot", ear: 0.3, tail: 4, ...OLD }); dotLine(x, 820, 420, 1120, 560, ramp(u, 0.3, 1.2), GOLD); }), kt: [["HOW YOUR DOG CONNECTS WITH YOU", 960, 170, "connects", { col: GOLD, size: 70 }]], s: [["chime", 0.1, -20]] },
  /* 53 */ { k: "maybe a dog that", f: (x, t, u, d, i) => greet(x, t, u, d, { dog: { ...OLD } }), p: [["ALWAYS MET YOU AT THE DOOR", 760, 170, "always", GOLD]] },
  /* 54 */ { k: "stops getting up", f: (x, t, u, d, i) => hall(x, t, u, d, { set: { door: 1 }, dog: null, extra: (x) => { sleepyDog(x, t, 560, 0.6, { eyes: "dot" }); owner(x, { x: 1330, y: FLOOR, flip: true }); } }), kt: [["STOPS GETTING UP", 760, 170, "stops", { col: RED, size: 90 }]] },
  /* 55 */ { k: "or the opposite", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 260, ICE, 0.25); arrowTo(x, 760, 600, 1160, 600, 1, ICE); path(x, "M 820 560 L 760 600 L 820 640 Z", ICE); }), p: [["OR THE OPPOSITE", 960, 170, "opposite", ICE]] },
  /* 56 */ { k: "a dog that always liked", f: (x, t, u, d, i) => living(x, t, u, d, { dog: { x: 520, s: 0.75, lie: 1, eyes: "dot", ...OLD, tail: -6 }, extra: (x) => owner(x, { x: 1340, y: FLOOR, flip: true }) }), p: [["LIKED ITS SPACE", 760, 170, "always", TEAL]] },
  /* 57 */ { k: "suddenly won't leave your", f: (x, t, u, d, i) => living(x, t, u, d, { dog: { x: lerp(700, 1150, ramp(u, 0, 1.0, E.out)), s: 0.75, eyes: "dot", ...OLD, tail: wag(t, 0.6), walk: u < 1 ? t * 22 : undefined }, extra: (x) => owner(x, { x: 1340, y: FLOOR, flip: true }) }), kt: [["WON'T LEAVE YOUR SIDE", 760, 170, "leave", { col: GOLD, size: 84 }]] },
  // 3 · SLEEP
  /* 58 */ { k: "the third is sleep", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { areaRow(x, 3, 2); moon(x, 960, 520, 1.6, ramp(u, 0.1, 0.5)); }), kt: [["SLEEP", 960, 200, "third", { col: ICE, size: 120 }]], s: [["chime", 0.1, -20]] },
  /* 59 */ { k: "your dog may sleep", f: (x, t, u, d, i) => living(x, t, u, d, { dog: null, extra: (x) => sleepyDog(x, t, 900, 1) }), p: [["MORE SLEEP IN THE DAY", 960, 170, "may", GOLD]] },
  /* 60 */ { k: "and pace wander", f: (x, t, u, d, i) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1, 1.02) } }, (x) => { bedroom(x, t); sleeper(x, t); pacer(x, t, { cx: 960, w: 380, y: FLOOR + 30, s: 0.6 }); }), p: [["PACING", 520, 170, "pace", ICE], ["WANDERING", 960, 170, "wander", ICE], ["BARKING AT NIGHT", 1420, 170, "bark", ICE]] },
  /* 61 */ { k: "if your nights have", f: (x, t, u, d, i) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1.05, 1.08) } }, (x) => { bedroom(x, t); sleeper(x, t); pacer(x, t, { cx: 1000, w: 300, y: FLOOR + 30, s: 0.6 }); }), p: [["IF YOUR NIGHTS HAVE CHANGED", 960, 170, "nights", GOLD]] },
  /* 62 */ { k: "your dog's brain may", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => brainHead(x, 960, 600, 1.05, 0.3 + 0.5 * wk(u, i, "reason"), ICE)), kt: [["THE BRAIN MAY BE THE REASON", 960, 170, "brain", { col: ICE, size: 76 }]] },
  // 4 · ACCIDENTS
  /* 63 */ { k: "the fourth is accidents", f: (x, t, u, d, i) => hall(x, t, u, d, { dog: null, extra: (x) => { areaRow(x, 4, 3); floorPuddle(x, 860, FLOOR + 20, ramp(u, 0.3, 0.9, E.out)); dog(x, { x: 1060, y: FLOOR, s: 0.8, sit: 1, rim: WARM, eyes: "sad", ear: 0.1, tail: -10, ...OLD }); } }), kt: [["ACCIDENTS INDOORS", 960, 170, "accidents", { col: GOLD, size: 90 }]], s: [["chime", 0.1, -20]] },
  /* 64 */ { k: "in a dog that", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { areaRow(x, 4, 3); for (let j = 0; j < 4; j++) iconPop(x, ramp(u, 0.2 + 0.15 * j, 1.2 + 0.15 * j), 480 + j * 320, 600, () => at(x, 0, 0, 0, 0.75, 0.75, () => calendar(x, 0, 0, 12))); }), p: [["HOUSE-TRAINED FOR YEARS", 960, 170, "years", TEAL]] },
  // 5 · MEMORY
  /* 65 */ { k: "the fifth is learning", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { areaRow(x, 5, 4); brainHead(x, 960, 560, 1, 0.5, GOLD); }), kt: [["LEARNING AND MEMORY", 960, 170, "memory", { col: GOLD, size: 90 }]], s: [["chime", 0.1, -20]] },
  /* 66 */ { k: "your dog may forget", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { areaRow(x, 5, 4); owner(x, { x: 700, y: FLOOR, pose: CUE }); thought(x, 400, 330, "SIT", 1); dog(x, { x: 1160, y: FLOOR, s: 0.8, flip: true, rim: WARM, eyes: "dot", ear: 0.3, tail: -6, ...OLD }); qMark(x, 1180, 470, wk(u, i, "forget"), GOLD); }), p: [["FORGETS A CUE IT'S KNOWN FOREVER", 1100, 170, "forget", GOLD]] },
  /* 67 */ { k: "or doesn't seem to", f: (x, t, u, d, i) => hall(x, t, u, d, { set: { door: 1 }, dog: null, extra: (x) => { areaRow(x, 5, 4); grey(x, { x: 1330, y: FLOOR, flip: true }); dog(x, { x: 1090, y: FLOOR, s: 0.8, rim: WARM, eyes: "wide", ear: 0.6, tail: -6, ...OLD }); qMark(x, 1170, 540, wk(u, i, "recognize"), GOLD); } }), p: [["DOESN'T RECOGNIZE A FAMILIAR PERSON", 960, 170, "recognize", GOLD]] },
  // 6 · ACTIVITY
  /* 68 */ { k: "the sixth is activity", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { areaRow(x, 6, 5); loopPath(x, 1); }), kt: [["ACTIVITY", 960, 200, "activity", { col: GOLD, size: 120 }]], s: [["chime", 0.1, -20]] },
  /* 69 */ { k: "aimless wandering", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { areaRow(x, 6, 5); loopPath(x, 1); pacer(x, t, { cx: 960, w: 460, y: 820, s: 0.6, rim: WARM, rate: 0.9 }); }), p: [["AIMLESS WANDERING", 960, 170, "aimless", GOLD]] },
  /* 70 */ { k: "or the opposite a", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { areaRow(x, 6, 5); dogBed(x, 900, 800, 1.4); dog(x, { x: 760, y: 790, s: 0.85, lie: 1, eyes: "dot", ear: 0.1, tail: -8, rim: WARM, ...OLD }); alpha(x, 1 - 0.6 * wk(u, i, "interest"), () => toyBone(x, 1300, 780, 1.3)); }), p: [["LOST INTEREST IN EVERYTHING", 960, 170, "interest", ICE]] },
  // 7 · ANXIETY
  /* 71 */ { k: "and the seventh is", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { areaRow(x, 7, 6); dog(x, { x: 960, y: 900, s: 0.95, sit: 1, rim: WARM, eyes: "wide", ear: 0.1, tail: -12, ...OLD }); }), kt: [["ANXIETY", 960, 200, "anxiety", { col: RED, size: 120 }]], s: [["chime", 0.1, -20]] },
  /* 72 */ { k: "new fears", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { areaRow(x, 7, 6); dog(x, { x: 960, y: 900, s: 0.95, sit: 1, rim: WARM, eyes: "wide", ear: 0.1, tail: -12, ...OLD }); at(x, 960, 300, 0, 0.8, 0.8, () => stormIcon(x, t, 0, 0)); }), p: [["NEW FEARS", 960, 170, "fears", RED]] },
  /* 73 */ { k: "restlessness", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { areaRow(x, 7, 6); pacer(x, t, { cx: 960, w: 300, y: 880, s: 0.75, rim: WARM, rate: 1.4 }); }), p: [["RESTLESSNESS", 960, 170, "restlessness", RED]] },
  /* 74 */ { k: "being more upset when", f: (x, t, u, d, i) => doorway(x, t, u, d, { bag: false, dog: { eyes: "wide", hold: undefined, ...OLD, tail: -10 } }), p: [["MORE UPSET WHEN YOU LEAVE", 760, 170, "upset", RED]] },
  // 6 · NOT ALONE, NOT ONLY (no vet imagery)
  /* 75 */ { k: "one of these alone", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { areaRow(x, 7, -1, 0.4); rect(x, 186 + 2 * 258 - 120, 930, 240, 56, GOLD, 28); text(x, "SLEEP", 186 + 2 * 258, 968, { size: 26, weight: 800, fill: "#1d2438", align: "center" }); dog(x, { x: 960, y: 860, s: 0.9, sit: 1, rim: WARM, eyes: "dot", ear: 0.3, tail: 4, ...OLD }); }), kt: [["ONE SIGN ALONE ISN'T THE CONDITION", 960, 170, "alone", { col: GOLD, size: 64 }]] },
  /* 76 */ { k: "and many of these", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { bolt(x, 960, 560, 1.6, GOLD); }), p: [["OR PAIN", 960, 170, "pain", GOLD]] },
  /* 77 */ { k: "hearing or vision loss", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { wave(x, 560, 580, u, GOLD, 1); crossOut(x, 560, 580, 150, wk(u, i, "hearing")); eyeIcon(x, 1360, 580, 0.9); crossOut(x, 1360, 580, 150, wk(u, i, "vision")); }), p: [["HEARING LOSS", 560, 200, "hearing", GOLD], ["VISION LOSS", 1360, 200, "vision", GOLD]] },
  /* 78 */ { k: "or other medical problems", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 960, y: 900, s: 0.95, sit: 1, rim: WARM, eyes: "dot", ear: 0.3, tail: 0, ...OLD }); qMark(x, 1200, 420, 1, GOLD); }), p: [["OTHER MEDICAL PROBLEMS", 960, 170, "medical", GOLD]] },
  /* 79 */ { k: "that's exactly why it", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { ownerNotes(x, { x: 760, n: 4 }); dog(x, { x: 1180, y: FLOOR, s: 0.8, sit: 1, flip: true, rim: WARM, eyes: "dot", ear: 0.4, tail: wag(t, 0.3), ...OLD }); }), kt: [["BRING THEM TO YOUR VET", 960, 170, "exactly", { col: "#3cc47c", size: 90 }]] },
  /* 80 */ { k: "and not just write", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { thought(x, 960, 400, "JUST OLD", 1); crossOut(x, 960, 400, 120, wk(u, i, "write")); dog(x, { x: 960, y: 900, s: 0.85, sit: 1, rim: WARM, eyes: "dot", ear: 0.3, tail: 0, ...OLD }); }), p: [["DON'T WRITE THEM OFF", 960, 170, "write", RED]] },
  /* 81 */ { k: "if this is helping", f: (x, t, u, d) => SUBS(x, t, u, d), p: [["SUBSCRIBE", 1320, 300, "subscribe", RED]] },
  /* 82 */ { k: "and stay because the", f: (x, t, u, d) => SUBS(x, t, u, d), p: [["THE LAST PART IS THE HOPEFUL ONE", 960, 170, "hopeful", GOLD]] },
  // 7 · WHO IS MOST AT RISK (Scientific Reports 2022; PLOS ONE 2018)
  /* 83 */ { k: "so who is most", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { sevenDogs(x, u, 0.3); }), kt: [["WHO IS MOST AT RISK?", 960, 200, "risk", { col: GOLD, size: 100 }]], s: [["chime", 0.1, -20]] },
  /* 84 */ { k: "inactive older dogs had", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dogBed(x, 960, 860, 1.4); dog(x, { x: 820, y: 850, s: 0.85, lie: 1, eyes: "dot", ear: 0.1, tail: -8, rim: WARM, ...OLD }); }), kt: [["MORE THAN 6× THE ODDS", 960, 200, "six", { col: RED, size: 100 }]] },
  /* 85 */ { k: "in 2022 the dog", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), kt: [["SCIENTIFIC REPORTS|2022", 960, 220, "2022", { study: true }]], p: [["THE DOG AGING PROJECT", 960, 900, "aging", TEAL]] },
  /* 86 */ { k: "looked at more than", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { for (let j = 0; j < 24; j++) iconPop(x, ramp(u, 0.03 * j, 0.03 * j + 1), 300 + (j % 8) * 190, 460 + Math.floor(j / 8) * 160, () => dog(x, { x: -50, y: 50, s: 0.32, ...(j % 3 ? DOG : GREYDOG), rim: null, eyes: "dot", tail: 0 })); }), kt: [["MORE THAN 15,000 DOGS", 960, 200, "15", { col: GOLD, size: 90 }]] },
  /* 87 */ { k: "across the united states", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { for (let j = 0; j < 24; j++) at(x, 300 + (j % 8) * 190, 460 + Math.floor(j / 8) * 160, 0, 1, 1, () => dog(x, { x: -50, y: 50, s: 0.32, ...(j % 3 ? DOG : GREYDOG), rim: null, eyes: "dot", tail: 0 })); }), p: [["ACROSS THE UNITED STATES", 960, 170, "united", TEAL]] },
  /* 88 */ { k: "age mattered most", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { calendar(x, 960, 600, Math.floor(12 * ramp(u, 0.1, 1.4))); }), kt: [["AGE MATTERED MOST", 960, 170, "age", { col: GOLD, size: 100 }]] },
  /* 89 */ { k: "with every extra year", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { calendar(x, 560, 600, 12); arrowTo(x, 780, 600, 1000, 600, ramp(u, 0.2, 0.8), GOLD); }), p: [["EVERY EXTRA YEAR", 560, 200, "year", GOLD]] },
  /* 90 */ { k: "the odds of cognitive", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { calendar(x, 480, 600, 12); arrowTo(x, 700, 600, 900, 600, 1, GOLD); at(x, 1300, 580, 0, 0.8, 0.8, () => pctCard(x, 0, 0, "ODDS, EACH EXTRA YEAR", "52%", ramp(u, wordTime(i, "52") - 0.3, wordTime(i, "52")))); }), p: [["ODDS ROSE BY 52%", 960, 170, "rose", RED]], s: [["chime", 0.1, -20]] },
  /* 91 */ { k: "but age wasn't the", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { calendar(x, 960, 600, 12); }), kt: [["NOT THE WHOLE STORY", 960, 170, "whole", { col: GOLD, size: 90 }]] },
  /* 92 */ { k: "among dogs of the", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { divider(x); dog(x, { x: 460, y: 900, s: 0.8, rim: WARM, eyes: "dot", ear: 0.3, tail: 0, ...OLD }); dog(x, { x: 1260, y: 900, s: 0.8, rim: WARM, eyes: "dot", ear: 0.3, tail: 0, ...OLD }); }), p: [["SAME AGE", 960, 170, "same", TEAL], ["SAME HEALTH", 960, 280, "health", TEAL]] },
  /* 93 */ { k: "dogs that were not", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { divider(x); dogBed(x, 560, 860, 1.2); dog(x, { x: 440, y: 850, s: 0.75, lie: 1, eyes: "dot", ear: 0.1, tail: -8, rim: WARM, ...OLD }); dog(x, { x: 1260, y: 900, s: 0.8, rim: WARM, eyes: "dot", ear: 0.3, tail: 0, ...OLD }); }), p: [["NOT ACTIVE", 560, 280, "not", RED]] },
  /* 94 */ { k: "had 6", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => pctCard(x, 960, 580, "HIGHER ODDS: NOT ACTIVE", "6.47×", ramp(u, 0.05, 0.4))), s: [["chime", 0.1, -20]] },
  /* 95 */ { k: "than dogs that were", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { divider(x); dogBed(x, 560, 860, 1.2); dog(x, { x: 440, y: 850, s: 0.75, lie: 1, eyes: "dot", ear: 0.1, tail: -8, rim: WARM, ...OLD }); dog(x, { x: 1200 + 120 * Math.sin(t * 2), y: 900, s: 0.8, flip: Math.cos(t * 2) < 0, walk: t * 26, rim: WARM, eyes: "happy", mouth: "pant", ear: 0.4, tail: wag(t, 1), ...OLD }); }), p: [["NOT ACTIVE", 560, 280, "than", RED], ["VERY ACTIVE", 1360, 280, "very", "#3cc47c"]] },
  /* 96 */ { k: "that's a link", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dotLine(x, 560, 600, 1360, 600, ramp(u, 0.1, 0.8), GOLD); circle(x, 560, 600, 30, GOLD); circle(x, 1360, 600, 30, GOLD); }), kt: [["A LINK", 960, 200, "link", { col: GOLD, size: 110 }]] },
  /* 97 */ { k: "not proof that exercise", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dotLine(x, 560, 600, 1360, 600, 1, GOLD); circle(x, 560, 600, 30, GOLD); circle(x, 1360, 600, 30, GOLD); }), p: [["NOT PROOF THAT EXERCISE PREVENTS IT", 960, 170, "proof", ICE]] },
  /* 98 */ { k: "but it's a striking", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 300, GOLD, 0.35); text(x, "6.47×", 960, 640, { size: 200, weight: 800, fill: "#f6efe2", align: "center" }); }), kt: [["A STRIKING ONE", 960, 200, "striking", { col: GOLD, size: 90 }]] },
  /* 99 */ { k: "and there's more", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 260, GOLD, 0.3); journal(x, 960, 600, ramp(u, 0.2, 0.6)); }), p: [["AND THERE'S MORE", 960, 170, "more", GOLD]] },
  /* 100 */ { k: "a 2018 study", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), kt: [["PLOS ONE|2018", 960, 220, "2018", { study: true }]], p: [["MORE THAN 4,000 DOGS", 960, 900, "4", TEAL]] },
  /* 101 */ { k: "found that dogs with", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 700, y: FLOOR, pose: CUE }); dog(x, { x: 1160, y: FLOOR, s: 0.8, sit: 1, flip: true, rim: WARM, eyes: "happy", ear: 0.5, tail: wag(t, 0.8), ...OLD }); alpha(x, wk(u, i, "training"), () => treat(x, 900, 520)); }), p: [["MORE TRAINING ACTIVITIES", 960, 170, "training", GOLD]] },
  /* 102 */ { k: "were at lower risk", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 700, y: FLOOR, pose: CUE }); dog(x, { x: 1160, y: FLOOR, s: 0.8, sit: 1, flip: true, rim: WARM, eyes: "happy", ear: 0.5, tail: wag(t, 0.8), ...OLD }); }), kt: [["LOWER RISK", 1300, 200, "lower", { col: "#3cc47c", size: 110 }]] },
  /* 103 */ { k: "a busy body", f: (x, t, u, d, i) => walkScene(x, t, u, d, { owalk: true, dwalk: true, happy: true, ox: 1100, dx: 760, deyes: "happy", dog: { ...OLD } }), kt: [["A BUSY BODY.", 560, 200, "body", { col: "#3cc47c", size: 110 }]] },
  /* 104 */ { k: "a busy mind", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => brainHead(x, 960, 580, 1.05, 0.9, GOLD)), kt: [["A BUSY MIND.", 960, 200, "busy", { col: GOLD, size: 110 }]], s: [["chime", 0.1, -20]] },
  // 8 · WHAT YOU CAN DO (Vet Clin N Am 2012)
  /* 105 */ { k: "now the part you", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 300, "#3cc47c", 0.3); dog(x, { x: 960, y: 900, s: 1, sit: 1, rim: WARM, eyes: "happy", ear: 0.4, tail: wag(t, 0.6), ...OLD }); }), kt: [["START TODAY", 960, 200, "today", { col: "#3cc47c", size: 110 }]] },
  /* 106 */ { k: "caught early", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { calendar(x, 960, 600, 1); ring(x, 908, 540, 60, 60, wk(u, i, "early"), "#3cc47c"); }), kt: [["CAUGHT EARLY", 960, 200, "caught", { col: "#3cc47c", size: 110 }]] },
  /* 107 */ { k: "there's more you can", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => brainHead(x, 960, 600, 1.05, 0.4 + 0.4 * wk(u, i, "brain"), "#3cc47c")), p: [["MORE YOU CAN DO", 960, 170, "more", "#3cc47c"]] },
  /* 108 */ { k: "cognitive decline in dogs", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { arrowTo(x, 460, 600, 1460, 600, ramp(u, 0.3, 1.8), ICE); }), kt: [["GENERALLY PROGRESSIVE", 960, 200, "progressive", { col: ICE, size: 90 }]] },
  /* 109 */ { k: "once it starts", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { arrowTo(x, 460, 600, 1460, 600, 1, ICE); circle(x, lerp(460, 1400, ramp(u, 0, d)), 600, 30, GOLD); }), p: [["IT TENDS TO MOVE FORWARD", 960, 170, "tends", ICE]] },
  /* 110 */ { k: "but according to veterinary", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), kt: [["VET CLIN N AM|2012", 960, 220, "veterinary", { study: true }]], p: [["VETERINARY RESEARCHERS", 960, 900, "researchers", TEAL]] },
  /* 111 */ { k: "there are diets", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const ws = wordTime(i, "supplements"), wm = wordTime(i, "medications"); iconPop(x, ramp(u, 0.0, 1), 480, 640, () => at(x, 0, 0, 0, 2.2, 2.2, () => bowl(x, 0, 0, true, "#3a7bd5"))); iconPop(x, ramp(u, ws - 0.1, ws + 0.9), 960, 620, () => capsule(x, 0, 0, 1.3)); iconPop(x, ramp(u, wm - 0.1, wm + 0.9), 1440, 620, () => bottle(x, 0, 0, 1.1)); }), p: [["DIETS", 480, 200, "diets", GOLD], ["SUPPLEMENTS", 960, 200, "supplements", GOLD], ["MEDICATIONS", 1440, 200, "medications", GOLD]] },
  /* 112 */ { k: "that might slow it", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { arrowTo(x, 460, 600, lerp(1460, 1000, ramp(u, 0.1, 1.0, E.out)), 600, 1, ICE); }), kt: [["MIGHT SLOW IT DOWN", 960, 200, "slow", { col: "#3cc47c", size: 100 }]] },
  /* 113 */ { k: "and the earlier it's", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { calendar(x, 960, 600, 1); }), p: [["THE EARLIER IT'S CAUGHT", 960, 170, "earlier", "#3cc47c"], ["THE MORE THERE IS TO WORK WITH", 960, 900, "work", GOLD]] },
  /* 114 */ { k: "so here's what to", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 300, GOLD, 0.3); notebook(x, 960, 600, 0, 0.9); }), kt: [["HERE'S WHAT TO DO", 960, 200, "here's", { col: GOLD, size: 100 }]], s: [["chime", 0.1, -20]] },
  /* 115 */ { k: "watch for the small", f: (x, t, u, d, i) => nightCorner(x, t, u, d, { ...NIGHT, owner: { face: { look: 0.8 } } }), p: [["WATCH FOR THE SMALL CHANGES", 760, 170, "small", GOLD]] },
  /* 116 */ { k: "write them down with", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => notebook(x, 960, 600, Math.floor(1 + 4 * ramp(u, 0.2, 1.6)), 0.95)), p: [["WRITE THEM DOWN, WITH DATES", 960, 170, "dates", GOLD]] },
  /* 117 */ { k: "so you can see", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { notebook(x, 960, 600, 5, 0.95); ring(x, 920, 600, 120, 220, wk(u, i, "pattern"), GOLD); }), kt: [["SEE A PATTERN", 960, 170, "pattern", { col: GOLD, size: 100 }]] },
  /* 118 */ { k: "keep your older dog", f: (x, t, u, d, i) => walkScene(x, t * 0.7, u, d, { owalk: true, dwalk: true, ox: 1100, dx: 760, dog: { ...OLD } }), p: [["KEEP THEM MOVING", 960, 170, "moving", "#3cc47c"], ["AT THEIR PACE", 960, 280, "pace", TEAL]] },
  /* 119 */ { k: "short walks", f: (x, t, u, d, i) => walkScene(x, t * 0.7, u, d, { owalk: true, dwalk: true, happy: true, ox: 1100, dx: 760, deyes: "happy", dog: { ...OLD } }), kt: [["SHORT WALKS", 960, 200, "short", { col: "#3cc47c", size: 110 }]] },
  /* 120 */ { k: "new smells", f: (x, t, u, d, i) => walkScene(x, t, u, d, { ox: 1150, dx: 640, sniff: 1, scent: 1, dog: { ...OLD } }), kt: [["NEW SMELLS", 560, 200, "smells", { col: GOLD, size: 110 }]] },
  /* 121 */ { k: "a new route", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { loopPath(x, 1, rgba("#3cc47c", 0.7)); dog(x, { x: lerp(320, 1460, ramp(u, 0, d)), y: 820 - 120 * Math.sin(ramp(u, 0, d) * Math.PI * 2), s: 0.55, walk: t * 26, rim: WARM, eyes: "happy", ear: 0.4, tail: wag(t, 0.8), ...OLD }); }), kt: [["A NEW ROUTE", 960, 200, "route", { col: "#3cc47c", size: 110 }]] },
  /* 122 */ { k: "keep their mind busy", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => brainHead(x, 960, 580, 1.05, 0.9, GOLD)), kt: [["KEEP THEIR MIND BUSY", 960, 200, "mind", { col: GOLD, size: 90 }]] },
  /* 123 */ { k: "teach a simple new", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 700, y: FLOOR, pose: CUE }); dog(x, { x: 1160, y: FLOOR, s: 0.8, sit: 1, flip: true, rim: WARM, eyes: "happy", ear: 0.5, tail: wag(t, 0.8), ...OLD }); alpha(x, wk(u, i, "trick"), () => treat(x, 900, 520)); }), p: [["TEACH A SIMPLE NEW TRICK", 960, 170, "trick", GOLD]] },
  /* 124 */ { k: "hide a treat and", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { cups(x, t, u, { lift: wk(u, i, "search") }); dog(x, { x: lerp(380, 520, ramp(u, 0, d)), y: 900, s: 0.75, rim: WARM, eyes: "dot", look: -0.9, head: 18, ear: 0.4, tail: wag(t, 0.8), ...OLD }); scent(x, t, 760, 760, 300, 120, 1); }), p: [["HIDE A TREAT", 760, 170, "hide", GOLD], ["LET THEM SEARCH", 1260, 170, "search", "#3cc47c"]] },
  /* 125 */ { k: "five minutes counts", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => clockFace(x, 960, 600, 200, 0, ramp(u, 0, d))), kt: [["5 MINUTES COUNTS", 960, 200, "five", { col: "#3cc47c", size: 110 }]] },
  /* 126 */ { k: "and if you notice", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { ownerNotes(x, { x: 760, n: 5 }); dog(x, { x: 1180, y: FLOOR, s: 0.8, sit: 1, flip: true, rim: WARM, eyes: "dot", ear: 0.4, tail: wag(t, 0.3), ...OLD }); }), p: [["IF YOU NOTICE THE CHANGES", 960, 170, "notice", GOLD]] },
  // 9 · THE CLOSE (right third clear from here: last 20 s)
  /* 127 */ { k: "tell your vet", f: (x, t, u, d, i) => endStage(x, (x) => { ownerNotes(x, { x: 280, n: 5 }); dog(x, { x: 740, y: FLOOR, s: 0.8, sit: 1, flip: true, rim: WARM, eyes: "dot", ear: 0.4, tail: wag(t, 0.3), ...OLD }); }), kt: [["TELL YOUR VET", 720, 170, "tell", { col: "#3cc47c", size: 100 }]] },
  /* 128 */ { k: "not because something is", f: (x, t, u, d, i) => endStage(x, (x) => { ownerNotes(x, { x: 280, n: 5 }); dog(x, { x: 740, y: FLOOR, s: 0.8, sit: 1, flip: true, rim: WARM, eyes: "dot", ear: 0.4, tail: wag(t, 0.3), ...OLD }); }), p: [["NOT BECAUSE SOMETHING IS WRONG", 620, 170, "wrong", ICE]] },
  /* 129 */ { k: "because your dog can't", f: (x, t, u, d, i) => endStage(x, (x) => { owner(x, { x: 360, y: FLOOR, pose: KNEEL }); dog(x, { x: 700, y: FLOOR, s: 0.85, sit: 1, flip: true, rim: WARM, eyes: "dot", look: 0.4, ear: 0.4, tail: wag(t, 0.3), ...OLD }); }), kt: [["YOUR DOG CAN'T TELL YOU", 620, 170, "tell", { col: GOLD, size: 80 }]] },
  /* 130 */ { k: "that dog standing in", f: (x, t, u, d, i) => endStage(x, (x) => { rect(x, 1000, 240, 40, 640, "#2a3350"); glow(x, 900, 700, 320, MOON, 0.3); dog(x, { x: 800, y: FLOOR, s: 0.9, eyes: "dot", ear: 0, head: 34, look: 0.9, tail: -30, rim: MOON, ...OLD }); }), p: [["NOT BEING STUBBORN", 620, 170, "stubborn", ICE]] },
  /* 131 */ { k: "and it isn't just", f: (x, t, u, d, i) => endStage(x, (x) => { glow(x, 560, 600, 300, GOLD, 0.25); dog(x, { x: 560, y: FLOOR, s: 0.95, sit: 1, rim: WARM, eyes: "dot", ear: 0.3, tail: 0, ...OLD }); }), kt: [["NOT JUST OLD AGE", 620, 170, "old", { col: GOLD, size: 100 }]] },
  /* 132 */ { k: "it might be asking", f: (x, t, u, d, i) => endStage(x, (x) => { owner(x, { x: 360, y: FLOOR, pose: KNEEL }); dog(x, { x: 700, y: FLOOR, s: 0.85, sit: 1, flip: true, rim: WARM, eyes: "dot", look: 0.5, ear: 0.4, tail: wag(t, 0.5), ...OLD }); heart(x, 540, 440, ramp(u, 1.0, 1.6, E.out), "#e34a4a"); }), kt: [["ASKING FOR HELP", 620, 170, "help", { col: GOLD, size: 100 }]], s: [["chime", 0.1, -20]] },
  /* 133 */ { k: "has your older dog", f: (x, t, u, d, i) => endStage(x, (x) => { owner(x, { x: 360, y: FLOOR, pose: KNEEL }); dog(x, { x: 700, y: FLOOR, s: 0.85, sit: 1, flip: true, rim: WARM, eyes: "happy", look: 0.5, ear: 0.4, tail: wag(t, 0.6), ...OLD }); }), p: [["HAS YOUR OLDER DOG CHANGED?", 620, 170, "changed", GOLD], ["TELL ME IN THE COMMENTS", 620, 280, "comments", TEAL]] },
  /* 134 */ { k: "and if you want", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 300, y: FLOOR, pose: KNEEL }); sd(x, t, { x: 640, y: FLOOR, s: 0.8, look: 0.5, eyes: "happy", tail: wag(t, 1), ...OLD }); const k = ramp(u, 1.4, 1.8, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, "M 1180 650 L 1240 680 L 1180 710 Z", "#f6efe2"); }); }), p: [["LIKE", 900, 300, "like", TEAL], ["SUBSCRIBE", 900, 410, "another", RED], ["WATCH NEXT", 900, 520, "here", GOLD]] },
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
