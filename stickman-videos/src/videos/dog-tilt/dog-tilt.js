// dog-tilt.js — Video 11, "What Does It Actually Mean When Your Dog Tilts Their Head?" (Stickman Explainer over the Sollo voiceover
// at 1.25x). 38 shots, each starting on its own words (k); head-tilt close-ups use a front view of the same dog. Faceless people.
// On-screen numbers only as spoken: 40 DOGS · 7 · 43% · 2% · 13 DOGS. Gentle vet beat, no scary imagery. CTAs open/end (V3).
import { C, E, W, H, STAND, alpha, at, circle, ellipse, figure, finish, glow, layer, lerp, line, linGrad, path, ramp, rect, rgba, text, voidBg, walk, wob } from "../../stickman/kit.js";
import { GOLD, TEAL, RED, ICE, pill, bubble, flatMap, flat } from "../../stickman/broll.js";
import { dog, hallway, livingRoom, brainHead, scent, crossOut, heart, testRoom, bowl, clockFace, particles, OUTFIT, WARM, FLOOR } from "../dog-leave-house/dog.js";
import { WORDS } from "./words.js";

export const FPS = 24;
export const SECONDS = 203.4;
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

// ── the shots (k = the words the shot starts on) ──────────────────────────────────────────────────────────────────
const SH = [
  // COLD OPEN
  /* 1 */ { k: "", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 820, sit: 1, look: 0.4, ear: 0.6, tail: wag(t, 0.4) }, extra: (x) => { owner(x, { x: 1150, flip: true }); sayWord(x, 1200, 300, u < 2.2 ? "TOY" : "WALK", ramp(u, 0.6, 0.9)); } }) },
  /* 2 */ { k: "and your dog freezes", f: (x, t, u, d) => vd(x, t, u, d, (x) => frontDog(x, 960, 600, 1.2, tiltAt(u, 1.6), { ear: 0.3 })), s: [["pop", 1.7, -22]] },
  /* 3 */ { k: "you laugh", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 820, sit: 1, look: 0.5, ear: 0.9, head: -10, tail: wag(t, 0.5) }, extra: (x) => { owner(x, { x: 1150, flip: true, pose: pose({ armR: [80, 60] }) }); rect(x, 1050, 470, 50, 80, "#1a1d24", 8); rect(x, 1056, 478, 38, 64, "#9fb8e8", 4); } }) },
  /* 4 */ { k: "and you wonder", f: (x, t, u, d) => vd(x, t, u, d, (x) => frontDog(x, 960, 640, 1.0, -22)), p: [["CONFUSED?", 440, 300, "confused", RED], ["LISTENING?", 440, 420, "listening", TEAL], ["JUST FOR SHOW?", 1480, 360, "show", RED]] },
  /* 5 */ { k: "like and subscribe if", f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1.0, 1.06) } }, (x) => { voidBg(x, "#2f3c5e", 960, 600); frontDog(x, 760, 620, 1.1, -22 + 6 * Math.sin(u * 2)); }), p: [["LIKE", 1380, 360, "like", TEAL], ["SUBSCRIBE", 1380, 470, "subscribe", RED]], s: [["signal", 2.0, -18]] },
  // WHAT'S KNOWN
  /* 6 */ { k: "let's start with how", f: (x, t, u, d) => (u < 1.6 ? vd(x, t, u, d, () => {}) : mapPin(x, u - 1.6, d, 19.0, 47.5, 22)), p: [["HOW LITTLE IS KNOWN", 960, 220, "little", TEAL], ["SURPRISINGLY FEW STUDIES", 960, 860, "few", GOLD]], s: [["ping", 1.9, -16]] },
  /* 7 */ { k: "there are plenty", f: (x, t, u, d) => vd(x, t, u, d, (x) => frontDog(x, 960, 640, 0.9, -18)), p: [["TO HEAR BETTER?", 420, 300, "hear", RED], ["TO SEE PAST THE SNOUT?", 1460, 300, "snout", RED], ["BECAUSE YOU LOVE IT?", 960, 900, "irresistible", RED]] },
  /* 8 */ { k: "that same team", f: (x, t, u, d) => vd(x, t, u, d, (x) => { frontDog(x, 760, 620, 0.9, -20); clockFace(x, 1350, 520, 120, 0, ramp(u, 0, d, E.linear) * 20); }), p: [["THEY MEASURED IT", 960, 220, "measured", GOLD]] },
  // THE STUDY
  /* 9 */ { k: "they studied", f: (x, t, u, d) => vd(x, t, u, d, (x) => { for (let i = 0; i < 40; i++) { const c = i % 10, r = Math.floor(i / 10), gifted = i >= 33; const k = ramp(u, 0.2 + i * 0.02, 0.4 + i * 0.02, E.out); if (k <= 0) continue; if (gifted && u > 3.0) glow(x, 420 + c * 120, 380 + r * 150, 70, GOLD, 0.6); dog(x, { x: 420 + c * 120, y: 420 + r * 150, s: 0.2 * k, rim: null, tail: 30, ...(gifted ? BORDER : {}) }); } }), p: [["40 DOGS", 960, 220, "40", GOLD], ["7 GIFTED WORD LEARNERS", 960, 960, "gifted", GOLD]] },
  /* 10 */ { k: "owners put toys", f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1.0) } }, (x) => { twoRooms(x); rect(x, 0, 860, 1920, 220, "#b9a38a"); toyBall(x, 1300, 830); toyBone(x, 1500, 840); toyRing(x, 1700, 830); owner(x, { x: 500, y: 860, s: 0.8, flip: false }); dog(x, { x: 760, y: 860, s: 0.8, sit: 1, look: 0.2, ear: 0.9, rim: WARM, tail: wag(t, 0.5), ...BORDER }); sayWord(x, 560, 360, "BALL", ramp(u, 2.2, 2.5)); }), p: [["ASKED FOR ONE BY NAME", 1400, 220, "name", TEAL]] },
  /* 11 */ { k: "from the moment", f: (x, t, u, d) => vd(x, t, u, d, (x) => { frontDog(x, 760, 620, 1.0, Math.floor(u / 1.2) % 2 ? -22 : 0); const n = Math.floor(u / 1.2); for (let i = 0; i < Math.min(n, 8); i++) line(x, 1300 + i * 40, 440, 1300 + i * 40, 560, 10, GOLD); }), p: [["EVERY HEAD TILT, COUNTED", 960, 220, "tilt", GOLD]] },
  /* 12 */ { k: "the gifted dogs tilted", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 560, 560, 240, GOLD, 0.5); frontDog(x, 560, 600, 0.75, -22); frontDog(x, 1360, 600, 0.75, 0); }), p: [["GIFTED: 43%", 560, 220, "43", GOLD], ["TYPICAL: 2%", 1360, 220, "2", TEAL]] },
  /* 13 */ { k: "now you might think", f: (x, t, u, d) => vd(x, t, u, d, (x) => sayWord(x, 960, 520, "BALL", 1)), p: [["JUST KNOWING THE WORDS?", 960, 220, "knowing", RED]] },
  /* 14 */ { k: "but every dog", f: (x, t, u, d) => vd(x, t, u, d, (x) => { calendar(x, 700, 560, Math.floor(ramp(u, 0.4, 2.4) * 12)); toyBall(x, 1200, 520); toyBone(x, 1360, 530); toyRing(x, 1520, 520); }), p: [["SAME TOY NAMES FOR EVERY DOG", 960, 220, "same", TEAL], ["FAMILIAR ISN'T ENOUGH", 960, 860, "enough", RED]] },
  /* 15 */ { k: "what stood out", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 600, 360, GOLD, 0.5); dog(x, { x: 900, y: 880, s: 1.0, sit: 1, look: 0.4, ear: 0.9, eyes: "wide", rim: WARM, tail: wag(t), ...BORDER }); }), p: [["DOGS WHO KNEW WHAT THE WORDS MEANT", 960, 200, "meant", GOLD]] },
  /* 16 */ { k: "so the researchers suggested", f: (x, t, u, d) => vd(x, t, u, d, (x) => { frontDog(x, 700, 640, 0.9, -22); bubble(x, 1300, 420, 300, 200, ramp(u, 0.6, 1.0), () => toyBall(x, 0, 0, 1.4)); }), p: [["ATTENTION TO SOMETHING MEANINGFUL", 960, 200, "attention", GOLD], ["A NAME → A PICTURE IN MEMORY", 960, 900, "picture", TEAL]] },
  /* 17 */ { k: "it was also personal", f: (x, t, u, d) => vd(x, t, u, d, (x) => { frontDog(x, 640, 620, 0.75, -22); frontDog(x, 1280, 620, 0.75, 22); }), p: [["A FAVORITE SIDE", 960, 220, "favorite", GOLD], ["KEPT FOR MONTHS", 960, 900, "months", TEAL]] },
  // THE BRAIN
  /* 18 */ { k: "does that tie", f: (x, t, u, d) => vd(x, t, u, d, (x) => brainHead(x, 960, 560, 1.0, ramp(u, 0.2, 1.4) * 0.7)), p: [["THE BRAIN?", 960, 220, "brain", GOLD], ["MAYBE", 960, 880, "maybe", TEAL]] },
  /* 19 */ { k: "in an", f: (x, t, u, d) => vd(x, t, u, d, (x) => scanner(x, t, 960, 600, 1.1), "#1e2840"), p: [["BRAIN SCANS", 760, 220, "fmri", TEAL], ["13 DOGS", 1180, 220, "13", GOLD]], s: [["screen-on", 0.4, -18]] },
  /* 20 */ { k: "dogs showed a left", f: (x, t, u, d) => vd(x, t, u, d, (x) => { brainHead(x, 960, 560, 1.0, 0.35); glow(x, 900, 470, 120, GOLD, 0.7 * ramp(u, 0.3, 1.0)); }), p: [["MEANINGFUL WORDS: LEFT SIDE", 960, 220, "left", GOLD], ["WHATEVER THE TONE", 960, 880, "tone", TEAL]] },
  /* 21 */ { k: "and the reward areas", f: (x, t, u, d) => vd(x, t, u, d, (x) => { bubble(x, 560, 520, 280, 150, 1, () => text(x, "GOOD DOG", 0, 16, { size: 40, weight: 800, fill: "#2b2f3a", align: "center" })); text(x, "+", 860, 560, { size: 120, weight: 800, fill: "#f6efe2", align: "center" }); for (let i = 0; i < 3; i++) { x.save(); x.strokeStyle = GOLD; x.lineWidth = 9; x.beginPath(); for (let j = 0; j <= 30; j++) x.lineTo(960 + j * 8, 500 + i * 30 + Math.sin(j * 0.5 + u * 3) * 16); x.stroke(); x.restore(); } heart(x, 1500, 540, 1.2 * ramp(u, 1.0, 1.4, E.out), "#e34a4a"); }), p: [["WORDS + TONE = REWARD", 960, 220, "reward", GOLD]] },
  /* 22 */ { k: "another study found", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 900, y: 880, s: 1.0, sit: 1, look: Math.sin(u * 2) * 0.6, flip: Math.floor(u / 1.4) % 2 === 1, ear: 0.8, rim: WARM, tail: wag(t, 0.4) }); }), p: [["MEANING", 560, 300, "meaning", GOLD], ["TONE", 1360, 300, "tone", TEAL]] },
  /* 23 */ { k: "those studies weren't", f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["NOT ABOUT HEAD TILTS", 960, 440, "tilts", RED], ["WHAT YOU SAY ≠ HOW YOU SAY IT", 960, 580, "separate", GOLD]] },
  // LIMITS
  /* 24 */ { k: "so what can't the", f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["WHAT SCIENCE CAN'T SAY", 960, 520, "science", TEAL]] },
  /* 25 */ { k: "it can't say that", f: (x, t, u, d) => vd(x, t, u, d, (x) => { frontDog(x, 960, 620, 0.9, -22); }), p: [["NOT EVERY TILT = UNDERSTOOD", 960, 200, "understood", RED]] },
  /* 26 */ { k: "the study had only", f: (x, t, u, d) => vd(x, t, u, d, (x) => { for (let i = 0; i < 7; i++) dog(x, { x: 460 + i * 170, y: 760, s: 0.4, sit: 1, rim: WARM, tail: 30, ...BORDER }); }), p: [["ONLY 7 GIFTED DOGS", 960, 220, "seven", TEAL], ["MOST BORDER COLLIES DON'T LEARN TOY NAMES", 960, 900, "most", GOLD]] },
  /* 27 */ { k: "other situations", f: (x, t, u, d) => vd(x, t, u, d, (x) => frontDog(x, 960, 620, 0.85, 18)), p: [["NOT TESTED", 960, 200, "tested", TEAL], ["HEARING? SNOUT? NOT TESTED", 960, 900, "hearing", RED]] },
  /* 28 */ { k: "an outside researcher", f: (x, t, u, d) => vd(x, t, u, d, (x) => { figure(x, { tone: "hero", hair: "bun", outfit: { hoodie: "#c76b8a", dark: "#a85872", shade: "#8e4a61", strings: "#f6efe2" }, rim: WARM, x: 960, y: 880, s: 0.85, face: FACELESS }); }), p: [["OREGON STATE UNIVERSITY", 960, 200, "oregon", TEAL], ["\"PRELIMINARY\"", 960, 320, "preliminary", GOLD]] },
  /* 29 */ { k: "it also found", f: (x, t, u, d) => vd(x, t, u, d, (x) => { [[560, -22], [1360, 0]].forEach(([cx, tl]) => { frontDog(x, cx, 560, 0.6, tl); toyBall(x, cx, 860, 1); x.save(); x.strokeStyle = "#3aa35a"; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.moveTo(cx + 60, 860); x.lineTo(cx + 80, 880); x.lineTo(cx + 120, 830); x.stroke(); x.restore(); }); }), p: [["TILT ≠ RIGHT ANSWER", 960, 220, "right", RED]] },
  // HEALTH
  /* 30 */ { k: "one more thing", f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["ONE MORE THING", 960, 520, "one", TEAL]] },
  /* 31 */ { k: "a tilt that comes", f: (x, t, u, d) => vd(x, t, u, d, (x) => frontDog(x, 960, 620, 0.95, -22 * Math.max(0, Math.sin(u * 2.5)))), p: [["COMES AND GOES", 960, 200, "goes", GOLD]] },
  /* 32 */ { k: "a head tilt that stays", f: (x, t, u, d) => vd(x, t, u, d, (x) => { frontDog(x, 960, 640, 0.95, -18); }), p: [["A TILT THAT STAYS", 960, 200, "stays", RED], ["BALANCE · CIRCLING · EYE FLICKING · VOMITING", 960, 920, "balance", TEAL]] },
  /* 33 */ { k: "if that's what", f: (x, t, u, d) => room(x, t, u, d, (x) => { vet(x, { x: 1150, y: 860, flip: true, pose: pose({ armR: [60, 20] }) }); rect(x, 1040, 560, 70, 90, "#8a6440", 6); rect(x, 1048, 570, 54, 72, "#f6efe2", 4); dog(x, { x: 800, y: 860, s: 0.8, sit: 1, rim: WARM, eyes: "dot", tail: wag(t, 0.3) }); owner(x, { x: 560, y: 860, s: 0.8 }); }), p: [["CALL YOUR VET", 960, 200, "vet", TEAL]] },
  // CLOSE
  /* 34 */ { k: "so what does it mean", f: (x, t, u, d) => vd(x, t, u, d, (x) => frontDog(x, 960, 620, 1.0, -22)), p: [["WHAT IT MEANS", 960, 200, "mean", GOLD]] },
  /* 35 */ { k: "the best evidence", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 600, 360, GOLD, 0.45); frontDog(x, 960, 620, 1.0, -22); }), p: [["PAYING ATTENTION", 960, 200, "attention", GOLD], ["OFTEN TO SOMETHING YOU SAID", 960, 920, "said", TEAL]] },
  /* 36 */ { k: "next time it happens", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 820, sit: 1, look: 0.5, ear: 0.9, head: -10, tail: wag(t, 0.5) }, extra: (x) => { owner(x, { x: 1150, flip: true }); sayWord(x, 1200, 300, "WALK", 1); } }), p: [["NOTICE WHAT YOU SAID", 600, 220, "notice", GOLD]] },
  // ── from here the right third (x > 1280) stays empty: YouTube end-screen area ──
  /* 37 */ { k: "and you're the one", f: (x, t, u, d) => safeStage(x, (x) => { glow(x, 620, 600, 380, "#ffd9a6", 0.4); frontDog(x, 620, 640, 0.9, -22); }), p: [["THEY'RE LISTENING TO YOU", 620, 200, "listening", GOLD]], s: [["chime", 0.6, -20]] },
  /* 38 */ { k: "like and subscribe so", f: (x, t, u, d) => safeStage(x, (x) => { rect(x, 0, FLOOR, 1240, 12, rgba("#f6efe2", 0.25), 6); dog(x, { x: 470, y: 960, s: 1.3, sit: 1, look: 1, ear: 1, eyes: "happy", mouth: "smile", tail: wag(t), rim: WARM }); const k = ramp(u, 2.9, 3.3, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, "M 1180 650 L 1240 680 L 1180 710 Z", "#f6efe2"); }); }), p: [["LIKE", 900, 380, "like", TEAL], ["SUBSCRIBE", 900, 490, "subscribe", RED], ["WATCH NEXT", 1000, 600, "tap", GOLD]], s: [["signal", 3.1, -18]] },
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
// ── timing ──────────────────────────────────────────────────────────────────────────────────────────────────────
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
