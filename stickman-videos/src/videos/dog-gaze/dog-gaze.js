// dog-gaze.js — Video 14, "Psychology of Dogs That Stare at You (What They're Really Thinking)" (Stickman Explainer over
// the Sollo voiceover). Each shot starts on its own words (k). One owner only ("you", blue, faceless); a stranger is grey.
// On-screen numbers only as spoken and approved: THIRTY DOGS · THIRTY MINUTES. The oxytocin loop and the Science study stay
// simple diagrams (no charts, no values). The hard-stare safety note stays calm. CTAs open/end; end card points to V13.
import { C, E, W, H, STAND, alpha, at, circle, ellipse, figure, finish, glow, layer, lerp, line, linGrad, path, ramp, rect, rgba, text, voidBg, walk, wob } from "../../stickman/kit.js";
import { GOLD, TEAL, RED, ICE, pill, bubble, flatMap, flat } from "../../stickman/broll.js";
import { dog, hallway, livingRoom, brainHead, scent, crossOut, heart, testRoom, bowl, clockFace, particles, OUTFIT, WARM, FLOOR } from "../dog-leave-house/dog.js";
import { WORDS } from "./words.js";

export const FPS = 24;
export const SECONDS = 282.4;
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

// ── the shots (k = the words the shot starts on) ──────────────────────────────────────────────────────────────────
const SH = [
  // COLD OPEN
  /* 1 */ { k: "", f: (x, t, u, d) => across(x, t, u, d, {}), p: [["FOOD?", 960, 220, "food", TEAL], ["A WALK?", 960, 330, "walk", TEAL], ["ATTENTION?", 960, 440, "attention", TEAL]] },
  /* 2 */ { k: "and sometimes that's true", f: (x, t, u, d) => across(x, t, u, d, { extra: (x) => bowl(x, 1100, 900, 0.8) }), p: [["SOMETIMES, YES", 960, 220, "true", GOLD]] },
  /* 3 */ { k: "but researchers have found", f: (x, t, u, d) => across(x, t, u, d, { cam: { cx: 1100, cy: 560, s0: 1.25 }, extra: (x) => glow(x, 1330, 520, 260, GOLD, 0.35 * ramp(u, 0.6, 1.4)) }), p: [["SOMETHING UNDERNEATH", 1000, 220, "underneath", GOLD]] },
  /* 4 */ { k: "it involves the same brain", f: (x, t, u, d) => vd(x, t, u, d, (x) => { brainHead(x, 960, 560, 1.0, ramp(u, 0.2, 1.2) * 0.7); rising(x, u, 960, 520, ramp(u, 1.0, 1.6)); }), p: [["BONDING CHEMISTRY", 960, 200, "chemistry", GOLD], ["A LOOP BETWEEN TWO SPECIES", 960, 900, "loop", TEAL]] },
  /* 5 */ { k: "the stare your dog gives", f: (x, t, u, d) => across(x, t, u, d, {}), p: [["NOT JUST A REQUEST", 960, 220, "request", RED], ["A BIOLOGICAL CONVERSATION", 960, 330, "biological", GOLD], ["YOUR BODY ANSWERS", 960, 440, "answering", TEAL]] },
  /* 6 */ { k: "like and subscribe if", f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1.0, 1.06) } }, (x) => { voidBg(x, "#2f3c5e", 960, 600); dog(x, { x: 760, y: 960, s: 1.5, sit: 1, look: 1, ear: 1, eyes: "happy", tail: wag(t), rim: WARM }); }), p: [["LIKE", 1380, 360, "like", TEAL], ["SUBSCRIBE", 1380, 470, "subscribe", RED]], s: [["signal", 2.0, -18]] },
  /* 7 */ { k: "here's what's really going on", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 300, GOLD, 0.4); dog(x, { x: 900, y: 860, s: 1.0, sit: 1, look: 0.9, ear: 0.7, rim: WARM, tail: wag(t, 0.4) }); }), p: [["WHAT'S REALLY GOING ON", 960, 200, "really", GOLD]] },
  // 1 · SOCIAL REFERENCING
  /* 8 */ { k: "the simplest version of the stare", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pair(x, t); dotLine(x, 780, 560, 1170, 500, u); }), p: [["SOCIAL REFERENCING", 960, 200, "social", GOLD]] },
  /* 9 */ { k: "dogs look to their owners", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pair(x, t, { dog: { ear: 0.8 } }); qMark(x, 700, 470, ramp(u, 0.6, 1.0)); dotLine(x, 780, 560, 1170, 500, u); }), p: [["THEY LOOK TO YOU FOR GUIDANCE", 960, 200, "guidance", GOLD], ["LIKE A CHILD CHECKING A PARENT", 960, 940, "infants", TEAL]] },
  /* 10 */ { k: "so when a noise happens", f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 0 }, dog: { x: 980, sit: 1, look: 0.9, flip: true, ear: 0.9 }, extra: (x) => { owner(x, { x: 560, flip: false }); soundWave(x, 1500, 560, u, "#f6efe2", ramp(u, 0.2, 0.6)); } }), p: [["A NOISE OUTSIDE", 1300, 220, "noise", TEAL], ["SOMEONE AT THE DOOR", 1300, 330, "unfamiliar", TEAL], ["THEY CHECK YOU FIRST", 1300, 440, "checks", GOLD]] },
  /* 11 */ { k: "your face helps them decide", f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 760, cy: 560, s0: 1.2 }, set: { door: 0 }, dog: { x: 980, sit: 1, look: 0.9, flip: true, ear: 0.6, tail: wag(t, 0.3) }, extra: (x) => owner(x, { x: 560, flip: false }) }), p: [["YOUR FACE HELPS THEM DECIDE", 1340, 200, "face", GOLD]] },
  /* 12 */ { k: "in studies with a slightly", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 900, sit: 1, look: -0.6, flip: true, ear: 0.8, eyes: "wide" }, extra: (x) => { fan(x, t, 1400, 860, 0.9); owner(x, { x: 460 }); } }), p: [["A SLIGHTLY UNSETTLING OBJECT", 960, 220, "unsettling", TEAL], ["MOST DOGS LOOKED BACK", 960, 330, "looked", GOLD], ["A POSITIVE CUE: THEY MOVED CLOSER", 960, 440, "closer", GOLD]] },
  /* 13 */ { k: "you are their emotional compass", f: (x, t, u, d) => vd(x, t, u, d, (x) => compass(x, 960, 560, 220, lerp(-60, 0, ramp(u, 0.2, 1.4, E.out)), ramp(u, 0, 0.4))), p: [["YOUR DOG'S EMOTIONAL COMPASS", 960, 200, "compass", GOLD]] },
  // 2 · READING WHAT YOU'LL DO
  /* 14 */ { k: "but the stare isn't always", f: (x, t, u, d) => across(x, t, u, d, {}), p: [["NOT ALWAYS UNCERTAINTY", 960, 220, "uncertainty", TEAL]] },
  /* 15 */ { k: "a lot of the time", f: (x, t, u, d) => across(x, t, u, d, { extra: (x) => qMark(x, 1350, 360, ramp(u, 1.0, 1.4), GOLD) }), p: [["WHAT ARE YOU ABOUT TO DO?", 960, 220, "figure", GOLD]] },
  /* 16 */ { k: "your movements predict", f: (x, t, u, d) => vd(x, t, u, d, (x) => { leash(x, 520, 540, 1.1); bowl(x, 960, 640, 1); alpha(x, ramp(u, 1.4, 1.8), () => jacket(x, 1400, 440, 1.2)); }), p: [["WALKS", 520, 260, "walks", GOLD], ["MEALS", 960, 260, "meals", GOLD], ["DEPARTURES", 1400, 260, "departures", GOLD]] },
  /* 17 */ { k: "so when you reach toward", f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 0 }, dog: { x: 760, sit: 1, look: 0.7, ear: 0.9, tail: wag(t, 0.4) }, extra: (x) => { jacket(x, 1260, 420, 1); owner(x, { x: 1180, flip: false, pose: pose({ armR: [-60, 20] }) }); } }), p: [["REACH FOR THE COUNTER", 560, 220, "counter", TEAL], ["SHIFT IN YOUR CHAIR", 560, 330, "shift", TEAL], ["A SPECIFIC JACKET", 560, 440, "jacket", GOLD], ["THE CALCULATION STARTS", 560, 550, "calculation", GOLD]] },
  /* 18 */ { k: "they're not zoning out", f: (x, t, u, d) => across(x, t, u, d, { cam: { cx: 1200, cy: 600, s0: 1.3 }, extra: (x) => glow(x, 1330, 520, 260, GOLD, 0.35) }), p: [["NOT ZONING OUT", 960, 220, "zoning", RED], ["PAYING CLOSE ATTENTION", 960, 330, "attention", GOLD]] },
  // 3 · READING FACES
  /* 19 */ { k: "that attention includes your face", f: (x, t, u, d) => across(x, t, u, d, { cam: { cx: 760, cy: 560, s0: 1.2 } }), p: [["YOUR FACE", 960, 220, "face", GOLD]] },
  /* 20 */ { k: "in one study dogs learned", f: (x, t, u, d) => vd(x, t, u, d, (x) => { moodCard(x, 660, 560, true, ramp(u, 0.3, 0.6)); moodCard(x, 1260, 560, false, ramp(u, 0.8, 1.1)); }), p: [["HAPPY VS ANGRY FACES", 960, 200, "happy", GOLD], ["EVEN FROM PHOTOS", 960, 900, "photographs", TEAL]] },
  /* 21 */ { k: "a later study found", f: (x, t, u, d) => vd(x, t, u, d, (x) => { moodCard(x, 660, 560, true, 1, ramp(u, 2.4, 3.2)); moodCard(x, 1260, 560, false, 0.6); soundWave(x, 300, 560, u, GOLD, ramp(u, 1.6, 2.0)); }), p: [["A HAPPY SOUND", 400, 200, "sound", TEAL], ["THEY LOOKED LONGER AT THE MATCHING FACE", 960, 900, "longer", GOLD]] },
  /* 22 */ { k: "that doesn't mean they read", f: (x, t, u, d) => vd(x, t, u, d, (x) => brainHead(x, 960, 560, 1.0, 0.35)), p: [["NOT EVERY FEELING", 960, 200, "every", RED], ["NOT THE WAY YOU DO", 960, 900, "way", TEAL]] },
  /* 23 */ { k: "but when your dog is looking", f: (x, t, u, d) => across(x, t, u, d, {}), p: [["PICKING UP YOUR EXPRESSION", 960, 220, "expression", GOLD]] },
  // 4 · THE SCIENCE STUDY
  /* 24 */ { k: "now here's where it gets", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 340, GOLD, 0.4); pair(x, t, { eyes: "dot" }); }), p: [["THE PART MOST PEOPLE HAVEN'T HEARD", 960, 200, "heard", GOLD]] },
  /* 25 */ { k: "a team at", f: (x, t, u, d) => mapPin(x, u, d, 139.4, 35.6, 18), p: [["AZABU UNIVERSITY, JAPAN", 960, 200, "japan", TEAL]], s: [["ping", 0.5, -16]] },
  /* 26 */ { k: "published a study in the journal", f: (x, t, u, d) => vd(x, t, u, d, (x) => journal(x, 960, 560, ramp(u, 0.1, 0.5))), p: [["THE JOURNAL SCIENCE", 960, 200, "science", GOLD]] },
  /* 27 */ { k: "dogs and their owners spent", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dogRow(x, 30, 960, 400, 0, ramp(u, 0.1, 1.0), 10, 130, 0.3); clockFace(x, 960, 850, 70, null, null); }), p: [["THIRTY DOGS", 560, 200, "30", GOLD], ["THIRTY MINUTES", 1360, 200, "minutes", GOLD]] },
  /* 28 */ { k: "free to talk", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 760, sit: 1, look: 0.7, ear: 0.7, eyes: "happy", tail: wag(t) }, extra: (x) => owner(x, { x: 1150, flip: true, pose: pose({ armR: [70, 30] }) }) }), p: [["TALK · PLAY · PET", 960, 220, "talk", TEAL]] },
  /* 29 */ { k: "the researchers timed", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pair(x, t); dotLine(x, 780, 560, 1170, 500, u); clockFace(x, 960, 330, 70, null, null); }), p: [["HOW LONG EACH DOG GAZED", 960, 160, "timed", GOLD]] },
  /* 30 */ { k: "and measured oxytocin", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pair(x, t); rising(x, u, 700, 560, 0.6); rising(x, u + 1.3, 1240, 480, 0.6); }), p: [["OXYTOCIN IN BOTH", 960, 200, "oxytocin", GOLD], ["BEFORE AND AFTER", 960, 940, "before", TEAL]] },
  /* 31 */ { k: "oxytocin is a neurochemical", f: (x, t, u, d) => vd(x, t, u, d, (x) => { brainHead(x, 960, 560, 1.0, 0.5); rising(x, u, 960, 500, 1); }), p: [["A NEUROCHEMICAL", 960, 200, "neurochemical", GOLD], ["FEELING CLOSE TO SOMEONE", 960, 900, "close", TEAL]] },
  /* 32 */ { k: "the dogs that spent more", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 600, 360, GOLD, 0.3); pair(x, t, { eyes: "happy" }); dotLine(x, 780, 560, 1170, 500, u); rising(x, u, 700, 560, ramp(u, 1.0, 1.6)); rising(x, u + 1.3, 1240, 480, ramp(u, 3.0, 3.6)); }), p: [["MORE GAZING", 960, 200, "gazing", GOLD], ["A RISE IN BOTH", 960, 940, "rise", GOLD]] },
  /* 33 */ { k: "the pairs that shared shorter", f: (x, t, u, d) => vd(x, t, u, d, (x) => alpha(x, 0.55, () => pair(x, t, { dog: { look: 0.2, rim: null } }))), p: [["SHORTER GAZES", 960, 200, "shorter", TEAL], ["NOT THE SAME RISE", 960, 940, "rise", RED]] },
  /* 34 */ { k: "so the stare can work", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pair(x, t); loopArrows(x, t, 980, 560, 380, 220, ramp(u, 0.1, 0.6)); }), p: [["A FEEDBACK LOOP", 960, 200, "loop", GOLD]], s: [["swell", 0.2, -18]] },
  /* 35 */ { k: "your dog looks at you", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pair(x, t, { eyes: "happy" }); loopArrows(x, t, 980, 560, 380, 220, 1); }), p: [["YOUR DOG LOOKS", 560, 320, "looks", TEAL], ["YOUR OXYTOCIN RISES", 1380, 320, "oxytocin", GOLD], ["YOU RESPOND WARMLY", 1380, 940, "warmth", TEAL], ["THEIRS RISES TOO", 560, 940, "theirs", GOLD]] },
  /* 36 */ { k: "round and round", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 980, 560, 360, GOLD, 0.3); pair(x, t, { eyes: "happy" }); loopArrows(x, t * 1.6, 980, 560, 380, 220, 1); }), p: [["DRIVEN BY CHEMISTRY", 960, 200, "chemistry", GOLD]] },
  /* 37 */ { k: "in the study owners of the", f: (x, t, u, d) => couchPet(x, t, u, d, { pet: true, extra: (x) => toneBubble(x, 300, 330, true, u, ramp(u, 1.6, 2.0)) }), p: [["MORE TOUCH", 1400, 360, "touch", GOLD], ["MORE TALK", 1400, 480, "talk", GOLD]] },
  /* 38 */ { k: "to test whether this was causal", f: (x, t, u, d) => vd(x, t, u, d, (x) => { spray(x, 960, 600, 1.4 * ramp(u, 1.4, 1.8, E.out)); qMark(x, 1180, 480, ramp(u, 0.3, 0.7), GOLD); }), p: [["CAUSE, OR JUST A LINK?", 960, 200, "causal", TEAL], ["A NASAL SPRAY OF OXYTOCIN", 960, 900, "spray", GOLD]] },
  /* 39 */ { k: "female dogs that received it", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pair(x, t, { eyes: "happy" }); dotLine(x, 780, 560, 1170, 500, u); rising(x, u + 1.3, 1240, 480, ramp(u, 2.4, 3.0)); }), p: [["FEMALE DOGS GAZED LONGER", 960, 200, "female", GOLD], ["THE OWNERS' OXYTOCIN WENT UP", 960, 940, "owners", GOLD], ["OWNERS GOT NOTHING", 1500, 600, "given", TEAL]] },
  /* 40 */ { k: "male dogs in that test", f: (x, t, u, d) => vd(x, t, u, d, (x) => pair(x, t, { dog: { look: 0.3 } })), p: [["MALE DOGS: NOT THE SAME INCREASE", 960, 200, "male", TEAL]] },
  /* 41 */ { k: "wolves tested in the same", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 700, y: 860, s: 0.85, sit: 1, look: -0.2, rim: null, tail: 10, ...WOLF }); grey(x, { x: 1240, y: 860, s: 0.85, flip: true }); loopArrows(x, t, 980, 560, 380, 220, 1 - ramp(u, 0.6, 1.8), "#8a8f99"); }), p: [["HAND-RAISED WOLVES", 960, 200, "wolves", TEAL], ["RARELY MADE EYE CONTACT", 960, 940, "rarely", RED]] },
  /* 42 */ { k: "that species comparison", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pair(x, t, { eyes: "happy" }); loopArrows(x, t, 980, 560, 380, 220, ramp(u, 1.2, 1.8)); }), p: [["WOLVES: STILL DEBATED", 960, 200, "debated", TEAL], ["THE DOG-OWNER LOOP IS REAL", 960, 940, "real", GOLD]] },
  /* 43 */ { k: "one idea is that dogs", f: (x, t, u, d) => vd(x, t, u, d, (x) => { for (let i = 0; i < 5; i++) alpha(x, ramp(u, 0.4 + i * 0.6, 0.8 + i * 0.6), () => dog(x, { x: 360 + i * 300, y: 820, s: 0.5, sit: 1, look: 0.6 + i * 0.1, rim: i === 4 ? WARM : null, eyes: i === 4 ? "happy" : "dot", ...(i === 0 ? WOLF : {}) })); }), p: [["DOMESTICATION", 960, 200, "domestication", GOLD], ["OVER GENERATIONS", 960, 940, "generations", TEAL]] },
  /* 44 */ { k: "that is a hypothesis", f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["A HYPOTHESIS", 960, 440, "hypothesis", TEAL], ["NOT A SETTLED FACT", 960, 580, "settled", RED]] },
  // 5 · SOFT VS HARD
  /* 45 */ { k: "it's worth knowing", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 620, y: 860, s: 0.85, sit: 1, look: 0.6, ear: 0.5, eyes: "happy", rim: WARM, tail: wag(t, 0.4) }); line(x, 960, 420, 960, 900, 6, rgba("#f6efe2", 0.25)); dog(x, { x: 1300, y: 860, s: 0.85, sit: 1, look: 0.6, ear: 0.1, rim: null, tail: 0, color: "#a9adb5", dark: "#6e737b", light: "#d4d8de" }); }), p: [["NOT EVERY STARE IS THE SAME", 960, 200, "same", GOLD]] },
  /* 46 */ { k: "a soft relaxed stare", f: (x, t, u, d) => across(x, t, u, d, { eyes: "happy", extra: (x) => glow(x, 1330, 600, 280, GOLD, 0.3) }), p: [["SOFT AND RELAXED", 960, 220, "soft", GOLD], ["BOND AND TRUST", 960, 330, "bond", GOLD]] },
  /* 47 */ { k: "a hard still stare", f: (x, t, u, d) => vd(x, t, u, d, (x) => dog(x, { x: 960, y: 860, s: 1.0, sit: 1, look: 0.5, ear: 0.05, rim: null, tail: 0, color: "#a9adb5", dark: "#6e737b", light: "#d4d8de" }), "#2a2f3d"), p: [["HARD AND STILL", 960, 200, "hard", TEAL], ["TENSE FACE · WHALE EYE · PINNED EARS", 960, 920, "whale", TEAL]] },
  /* 48 */ { k: "is different and should be", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 1300, y: 860, s: 0.85, sit: 1, look: -0.5, flip: true, ear: 0.05, rim: null, tail: 0, color: "#a9adb5", dark: "#6e737b", light: "#d4d8de" }); grey(x, { x: 520, y: 860, s: 0.85 }); }, "#2a2f3d"), p: [["TREAT IT AS A WARNING", 960, 200, "warning", RED], ["ESPECIALLY A DOG YOU DON'T KNOW", 960, 940, "know", TEAL]] },
  /* 49 */ { k: "a loose dog soft mouth", f: (x, t, u, d) => across(x, t, u, d, { eyes: (Math.floor(u * 1.2) % 3 === 0 && (u * 1.2) % 1 < 0.15) ? "closed" : "happy", dog: { ear: 0.3 } }), p: [["LOOSE BODY · SOFT MOUTH", 960, 220, "loose", GOLD], ["RELAXED EARS · SLOW BLINKS", 960, 330, "blinking", GOLD], ["THE BONDING STARE", 960, 440, "bonding", GOLD]] },
  /* 50 */ { k: "a rigid frozen stare", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 1300, y: 860, s: 0.85, sit: 1, look: -0.5, flip: true, ear: 0.05, rim: null, tail: 0, color: "#a9adb5", dark: "#6e737b", light: "#d4d8de" }); grey(x, { x: lerp(820, 500, ramp(u, 2.2, 3.4, E.inOut)), y: 860, s: 0.85 }); }, "#2a2f3d"), p: [["RIGID · FROZEN · NO BLINKING", 960, 200, "rigid", TEAL], ["GIVE IT SPACE", 960, 940, "space", GOLD]] },
  // PRACTICAL CLOSE
  /* 51 */ { k: "for the soft stare", f: (x, t, u, d) => across(x, t, u, d, { eyes: "happy" }), p: [["FOR THE SOFT STARE", 960, 220, "soft", GOLD], ["MEET IT", 960, 330, "meet", GOLD]] },
  /* 52 */ { k: "not in a staring contest", f: (x, t, u, d) => across(x, t, u, d, { cam: { cx: 900, cy: 560, s0: 1.15 }, eyes: "happy", extra: (x) => glow(x, 900, 540, 420, GOLD, 0.25 * ramp(u, 1.6, 2.6)) }), p: [["NOT A STARING CONTEST", 960, 220, "contest", RED], ["HOLD IT A FEW SECONDS", 960, 330, "few", GOLD], ["LET THE LOOP RUN", 960, 440, "loop", GOLD]] },
  /* 53 */ { k: "you're reinforcing", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 980, 560, 380, GOLD, 0.35); pair(x, t, { eyes: "happy" }); loopArrows(x, t, 980, 560, 380, 220, 1); }), p: [["TWO DIFFERENT SPECIES", 960, 200, "species", GOLD]] },
  /* 54 */ { k: "so the next time", f: (x, t, u, d) => across(x, t, u, d, { eyes: "happy" }), p: [["NOT SPACING OUT", 960, 220, "spacing", RED], ["NOT JUST WAITING FOR DINNER", 960, 330, "dinner", RED]] },
  /* 55 */ { k: "they're reading you", f: (x, t, u, d) => across(x, t, u, d, { eyes: "happy", extra: (x) => glow(x, 1330, 560, 260, GOLD, 0.35) }), p: [["READING YOU", 960, 220, "reading", GOLD], ["CHECKING IN", 960, 330, "checking", GOLD], ["THE CENTER OF THEIR WORLD", 960, 440, "center", GOLD]] },
  /* 56 */ { k: "the least you can do", f: (x, t, u, d) => across(x, t, u, d, { cam: { cx: 900, cy: 560, s0: 1.15 }, eyes: "happy", extra: (x) => heart(x, 900, 360, 0.9 * ramp(u, 0.8, 1.2, E.out), "#e34a4a") }), p: [["LOOK BACK", 960, 220, "back", GOLD]] },
  /* 57 */ { k: "this video is educational", f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["EDUCATIONAL", 960, 440, "educational", TEAL], ["NOT VETERINARY ADVICE", 960, 580, "veterinary", GOLD]] },
  // ── from here the right third (x > 1280) stays empty: YouTube end-screen area ──
  /* 58 */ { k: "like and subscribe so", f: (x, t, u, d) => safeStage(x, (x) => { rect(x, 0, FLOOR, 1240, 12, rgba("#f6efe2", 0.25), 6); dog(x, { x: 470, y: 960, s: 1.3, sit: 1, look: 1, ear: 1, eyes: "happy", mouth: "smile", tail: wag(t), rim: WARM }); const k = ramp(u, 3.0, 3.4, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, "M 1180 650 L 1240 680 L 1180 710 Z", "#f6efe2"); }); }), p: [["LIKE", 900, 380, "like", TEAL], ["SUBSCRIBE", 900, 490, "subscribe", RED], ["WATCH NEXT", 1000, 600, "tap", GOLD]], s: [["signal", 3.2, -18]] },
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
