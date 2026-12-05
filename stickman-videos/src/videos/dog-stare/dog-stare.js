// dog-stare.js — Video 10, "What Does It Actually Mean When Your Dog Stares at You?" (Stickman Explainer over the Sollo voiceover at
// 1.25x). 52 shots, each starting on its own words (k). Same dog; faceless owner. On-screen numbers only as spoken: 24 DOGS ·
// 27 DOGS · 9 WOLVES · 30 MINUTES. Anatomy shown as a simple head diagram, no charts. CTAs open/end (end points to V5).
import { C, E, W, H, STAND, alpha, at, circle, ellipse, figure, finish, glow, layer, lerp, line, linGrad, path, ramp, rect, rgba, text, voidBg, walk, wob } from "../../stickman/kit.js";
import { GOLD, TEAL, RED, ICE, pill, bubble, flatMap, flat } from "../../stickman/broll.js";
import { dog, hallway, livingRoom, brainHead, scent, crossOut, heart, testRoom, bowl, clockFace, particles, OUTFIT, WARM, FLOOR } from "../dog-leave-house/dog.js";
import { WORDS } from "./words.js";

export const FPS = 24;
export const SECONDS = 227.5;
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

// ── video 10 props ──────────────────────────────────────────────────────────────────────────────────────────────
const treat = (x, cx, cy, s = 1) => at(x, cx, cy, 0, s, s, () => { ellipse(x, 0, 0, 30, 16, "#a5642f"); circle(x, -26, -8, 12, "#a5642f"); circle(x, -26, 8, 12, "#a5642f"); circle(x, 26, -8, 12, "#a5642f"); circle(x, 26, 8, 12, "#a5642f"); });
const eyeIcon = (x, cx, cy, s = 1) => at(x, cx, cy, 0, s, s, () => { ellipse(x, 0, 0, 70, 40, "#f6efe2"); circle(x, 0, 0, 24, "#2a3550"); circle(x, 6, -6, 7, "#ffffff"); });
/** a food bin with a lid; open 0..1; locked shows a small padlock */
const bin = (x, cx, y = 860, open = 0, locked = false) => {
  rect(x, cx - 90, y - 140, 180, 140, "#7a8494", 12);
  at(x, cx - 90, y - 140, -70 * open, 1, 1, () => rect(x, 0, -16, 180, 20, "#5d6675", 8));
  if (open > 0.5) treat(x, cx, y - 160, 0.7);
  if (locked) { rect(x, cx - 22, y - 120, 44, 36, GOLD, 6); x.save(); x.strokeStyle = GOLD; x.lineWidth = 7; x.beginPath(); x.arc(cx, y - 120, 15, Math.PI, 0); x.stroke(); x.restore(); }
};
/** a simple head diagram (side view) with the inner-brow muscle drawn as a gold band; k = how much muscle */
const browDiagram = (x, cx, cy, s, k, label, wolfish = false) => at(x, cx, cy, 0, s, s, () => {
  ellipse(x, 0, 0, 150, 120, wolfish ? "#8a909a" : "#c8843c");
  ellipse(x, 130, 40, 110, 60, wolfish ? "#7a808a" : "#b87636");
  circle(x, 60, -20, 16, "#1a1210");
  x.save();
  x.globalAlpha = 0.45 + 0.55 * k;
  x.strokeStyle = GOLD;
  x.shadowColor = GOLD;
  x.shadowBlur = 30 * k;
  x.lineWidth = 8 + 26 * k;
  x.lineCap = "round";
  x.setLineDash(k < 0.5 ? [6, 10] : []);
  x.beginPath();
  x.moveTo(30, -50);
  x.quadraticCurveTo(60, -80, 100, -54);
  x.stroke();
  x.restore();
  text(x, label, 40, 190, { size: 40, weight: 800, fill: "#f6efe2", align: "center", track: 0.06 });
});
const papers = (x, cx, cy, k) => { for (let i = 0; i < 3; i++) at(x, cx + i * 30, cy - i * 20, (i - 1) * 4, 1, 1, () => { rect(x, -130, -160, 260, 320, "#f6efe2", 8); for (let j = 0; j < 5; j++) rect(x, -100, -110 + j * 46, 200 - (j % 2) * 60, 14, "#b8c4d6", 7); }); if (k > 0) { x.save(); x.strokeStyle = RED; x.lineWidth = 10; x.globalAlpha = k; x.beginPath(); x.arc(cx + 60, cy - 20, 90, 0, Math.PI * 2); x.stroke(); x.restore(); } };
const stareDog = (x, t, o = {}) => dog(x, { x: 820, y: 880, s: 1.1, sit: 1, look: 0.7, ear: 0.9, eyes: "wide", rim: WARM, tail: wag(t, 0.3), ...o });

// ── the shots (k = the words the shot starts on) ──────────────────────────────────────────────────────────────────
const SH = [
  // COLD OPEN
  /* 1 */ { k: "", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 1050, sit: 1, look: 0.7, ear: 0.9, eyes: "wide", flip: true, tail: wag(t, 0.2) }, extra: (x) => { owner(x, { x: 420, y: 850, s: 0.85, pose: SEAT }); if (u > 2.0) dotLine(x, 960, 600, 520, 520, u); } }) },
  /* 2 */ { k: "and you feel it", f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 520, cy: 560, s0: 1.6 }, dog: null, extra: (x) => owner(x, { x: 420, y: 850, s: 0.85, pose: SEAT, flip: u > 0.8 }) }) },
  /* 3 */ { k: "your dog is staring", f: (x, t, u, d) => vd(x, t, u, d, (x) => { stareDog(x, t, { x: 900, s: 1.4 }); }), p: [["AT YOU", 960, 220, "you", GOLD]] },
  /* 4 */ { k: "not at the door", f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 480, 380, 200, 340, "#a8653a", 8); bowl(x, 960, 700, 1); crossOut(x, 580, 550, 130, ramp(u, 0.2, 0.6)); crossOut(x, 960, 660, 130, ramp(u, 1.0, 1.4)); alpha(x, ramp(u, 1.8, 2.2), () => owner(x, { x: 1400, y: 880, s: 0.8, rim: WARM })); }), p: [["AT YOU", 1400, 300, "you", GOLD]] },
  /* 5 */ { k: "and somewhere in the back", f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 700, cy: 560, s0: 1.2 }, dog: { x: 1050, sit: 1, look: 0.7, ear: 0.9, eyes: "wide", flip: true }, extra: (x) => { owner(x, { x: 420, y: 850, s: 0.85, pose: SEAT, flip: true }); bubble(x, 420, 300, 200, 140, ramp(u, 1.4, 2.0), () => text(x, "?", 0, 30, { size: 90, weight: 800, fill: "#2b2f3a", align: "center" })); } }), p: [["WHAT DO THEY WANT?", 1200, 240, "what", GOLD]] },
  /* 6 */ { k: "like and subscribe if", f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1.0, 1.06) } }, (x) => { voidBg(x, "#2f3c5e", 960, 600); pup(x, t, { x: 880, y: 960, s: 1.5, sit: 1, look: 1, ear: 1, eyes: "wide", tail: wag(t), happy: true }); }), p: [["LIKE", 1380, 360, "like", TEAL], ["SUBSCRIBE", 1380, 470, "subscribe", RED]], s: [["signal", 2.0, -18]] },
  // MYTHS
  /* 7 */ { k: "let's start with what", f: (x, t, u, d) => vd(x, t, u, d, (x) => eyeIcon(x, 960, 560, 2.4 * ramp(u, 0.2, 0.6, E.out))), p: [["WHAT YOU'VE HEARD", 960, 220, "heard", TEAL]] },
  /* 8 */ { k: "that a stare is", f: (x, t, u, d) => vd(x, t, u, d, (x) => stareDog(x, t, { x: 900 })), p: [["A DEMAND?", 560, 300, "demand", RED], ["LOVE?", 960, 300, "love", RED], ["THE BOSS?", 1360, 300, "boss", RED]] },
  /* 9 */ { k: "the research is more", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 320, GOLD, 0.45); eyeIcon(x, 960, 560, 2.0); }), p: [["A SKILL", 960, 220, "skill", GOLD], ["DOGS ARE UNUSUALLY GOOD AT IT", 960, 860, "unusually", TEAL]] },
  // WOLVES (Hungary, Austria)
  /* 10 */ { k: "start with wolves", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 640, y: 840, s: 0.9, sit: 1, ...WOLF, rim: null }); dog(x, { x: 1280, y: 840, s: 0.9, sit: 1, rim: WARM, flip: true, eyes: "happy", tail: wag(t) }); }), p: [["WOLVES", 640, 260, "wolves", TEAL], ["DOGS", 1280, 260, "wolves", GOLD]] },
  /* 11 */ { k: "researchers in hungary", f: (x, t, u, d) => (u < 1.4 ? mapPin(x, u, d, 19.0, 47.5, 22) : room(x, t, u, d, (x) => { bin(x, 1100, 860, ramp(u, 2.2, 2.8)); owner(x, { x: 1500, y: 860, s: 0.8, flip: true }); dog(x, { x: 860, y: 860, s: 0.8, look: -0.2, head: 8, rim: WARM, eyes: "wide", tail: wag(t, 0.5) }); })), p: [["HUNGARY", 1180, 360, "hungary", GOLD], ["OPEN THE BIN", 960, 200, "bin", TEAL]], s: [["ping", 0.3, -16]] },
  /* 12 */ { k: "then they fixed", f: (x, t, u, d) => room(x, t, u, d, (x) => { bin(x, 1100, 860, 0.05 * Math.abs(Math.sin(u * 9)), true); owner(x, { x: 1500, y: 860, s: 0.8, flip: true }); dog(x, { x: 860, y: 860, s: 0.8, look: -0.2, head: 8, rim: WARM, eyes: "wide", tail: 0 }); }), p: [["LID FIXED SHUT", 960, 200, "lid", RED]], s: [["thud", 0.6, -20]] },
  /* 13 */ { k: "the dogs turned and looked", f: (x, t, u, d) => room(x, t, u, d, (x) => { bin(x, 1000, 860, 0, true); owner(x, { x: 1500, y: 860, s: 0.8, flip: true }); dog(x, { x: 820, y: 860, s: 0.8, sit: 1, look: 0.6, rim: WARM, eyes: "wide", tail: wag(t, 0.5) }); dotLine(x, 920, 600, 1450, 480, u); }), p: [["DOGS LOOKED BACK", 960, 200, "looked", GOLD]] },
  /* 14 */ { k: "the socialized wolves", f: (x, t, u, d) => room(x, t, u, d, (x) => { bin(x, 1000, 860, 0.05 * Math.abs(Math.sin(u * 9)), true); owner(x, { x: 1500, y: 860, s: 0.8, flip: true }); dog(x, { x: 780, y: 860, s: 0.85, look: -0.4, head: 14, ...WOLF, rim: null }); }), p: [["WOLVES DIDN'T", 960, 200, "wolves", TEAL]] },
  /* 15 */ { k: "the researchers suggested", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 700, y: 860, s: 0.85, sit: 1, look: 0.7, eyes: "happy", rim: WARM, tail: wag(t) }); owner(x, { x: 1240, y: 860, s: 0.85, flip: true }); x.save(); x.strokeStyle = rgba("#ffd9a6", 0.9 * ramp(u, 0.2, 1)); x.lineWidth = 10; x.lineCap = "round"; x.shadowColor = "#ffd9a6"; x.shadowBlur = 20; x.beginPath(); x.moveTo(840, 560); x.quadraticCurveTo(1000, 420, 1200, 420); x.stroke(); x.restore(); }), p: [["WHY DOGS & PEOPLE CONNECT", 960, 200, "communicate", GOLD]] },
  /* 16 */ { k: "a later study in austria", f: (x, t, u, d) => mapPin(x, u, d, 16.37, 48.21, 22), p: [["AUSTRIA", 1180, 360, "austria", GOLD]], s: [["ping", 0.3, -16]] },
  /* 17 */ { k: "wolves were more persistent", f: (x, t, u, d) => room(x, t, u, d, (x) => { bin(x, 1000, 860, 0.05 * Math.abs(Math.sin(u * 9)), true); dog(x, { x: 780, y: 860, s: 0.85, look: -0.4, head: 14 + 6 * Math.sin(u * 8), ...WOLF, rim: null }); clockFace(x, 1500, 360, 90, 0, ramp(u, 0, d, E.linear) * 40); }), p: [["WOLVES: MORE PERSISTENT", 960, 200, "persistent", TEAL]] },
  /* 18 */ { k: "and in every group", f: (x, t, u, d) => vd(x, t, u, d, (x) => { [[560, WOLF, null], [1360, {}, WARM]].forEach(([cx, c, rim]) => { bin(x, cx - 120, 820, 0, true); dog(x, { x: cx + 60, y: 820, s: 0.6, sit: 1, look: 0.6, ...c, rim }); dotLine(x, cx + 120, 620, cx + 300, 500, u); }); }), p: [["GAVE UP SOONER", 960, 220, "sooner", TEAL], ["LOOKED BACK SOONER", 960, 330, "looked", GOLD]] },
  /* 19 */ { k: "so looking at a person", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 1150, 600, 320, "#ffd9a6", 0.5); owner(x, { x: 1150, y: 880, s: 0.85, flip: true }); pup(x, t, { x: 860, y: 880, s: 0.8, sit: 1, look: 0.8, eyes: "wide", tail: wag(t, 0.5) }); }), p: [["SOMEONE WHO CAN HELP", 960, 200, "help", GOLD]] },
  // FACES (Germany)
  /* 20 */ { k: "but dogs don't just look", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 1150, y: 880, s: 0.85, flip: true }); stareDog(x, t, { x: 800, s: 0.85 }); dotLine(x, 900, 600, 1110, 450, u); }), p: [["WHEN SOMEONE CAN SEE THEM", 960, 200, "see", GOLD]] },
  /* 21 */ { k: "in a study in germany", f: (x, t, u, d) => (u < 1.4 ? mapPin(x, u, d, 12.37, 51.34, 22) : vd(x, t, u, d, (x) => dogRow(x, 24, 960, 520, 24, ramp(u, 1.5, 2.6), 12, 130, 0.28))), p: [["GERMANY", 1180, 360, "germany", GOLD], ["24 DOGS", 960, 220, "24", GOLD]], s: [["ping", 0.3, -16]] },
  /* 22 */ { k: "a person stood in front", f: (x, t, u, d) => vd(x, t, u, d, (x) => { [[560, 1], [1360, 0]].forEach(([cx, facing]) => { rect(x, cx - 330, 300, 660, 520, "#d7dbe2", 14); owner(x, { x: cx + 150, y: 780, s: 0.55, flip: !!facing, rim: null }); dog(x, { x: cx - 110, y: 780, s: 0.5, sit: 1, look: 0.5, rim: WARM, eyes: "wide", tail: 20 }); if (u > 2.0) treat(x, cx + 100, 600, 0.6); text(x, facing ? "FACING" : "TURNED AWAY", cx, 380, { size: 34, weight: 800, fill: "#2b2f3a", align: "center" }); }); }), p: [["SOMETIMES WITH FOOD", 960, 900, "food", TEAL]] },
  /* 23 */ { k: "when the person faced them", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 1200, y: 880, s: 0.85, flip: true }); stareDog(x, t, { x: 820, s: 0.9, eyes: Math.floor(u / 0.6) % 2 ? "wide" : "dot", head: 4 * Math.sin(u * 3) }); }), p: [["MORE FACIAL MOVEMENTS", 960, 200, "facial", GOLD]] },
  /* 24 */ { k: "more raised inner", f: (x, t, u, d) => vd(x, t, u, d, (x) => { stareDog(x, t, { x: 760, y: 1040, s: 2.0, eyes: "wide", mouth: u > 1.4 ? "lick" : "closed", head: -6 }); }), p: [["INNER EYEBROWS UP", 1450, 300, "eyebrows", GOLD], ["TONGUE SHOWING", 1450, 420, "tongue", TEAL]] },
  /* 25 */ { k: "the food made no", f: (x, t, u, d) => vd(x, t, u, d, (x) => { treat(x, 960, 540, 2.2); crossOut(x, 960, 540, 140, ramp(u, 0.3, 0.8)); }), p: [["FOOD: NO DIFFERENCE", 960, 220, "food", TEAL]] },
  /* 26 */ { k: "that suggests the face", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 1150, 520, 260, "#9fb8e8", 0.35); owner(x, { x: 1150, y: 880, s: 0.85, flip: true }); stareDog(x, t, { x: 840, s: 0.85 }); dotLine(x, 940, 600, 1110, 450, u); }), p: [["THEY ADJUST TO YOUR ATTENTION", 960, 200, "attention", GOLD]] },
  // PUPPY EYES (anatomy)
  /* 27 */ { k: "which brings us to", f: (x, t, u, d) => vd(x, t, u, d, (x) => stareDog(x, t, { x: 760, y: 1060, s: 2.0, eyes: "sad", ear: 0.4, head: -10 })), p: [["PUPPY EYES", 1450, 300, "puppy", GOLD]] },
  /* 28 */ { k: "researchers dissected", f: (x, t, u, d) => vd(x, t, u, d, (x) => { browDiagram(x, 560, 500, 1.2, ramp(u, 0.6, 1.6), "DOG"); browDiagram(x, 1320, 500, 1.2, 0.1 * ramp(u, 0.6, 1.6), "WOLF", true); }), p: [["A MUSCLE THAT LIFTS THE INNER BROW", 960, 200, "muscle", GOLD]] },
  /* 29 */ { k: "it was present in all", f: (x, t, u, d) => vd(x, t, u, d, (x) => { browDiagram(x, 560, 500, 1.2, 1, "DOG"); browDiagram(x, 1320, 500, 1.2, 0.15, "WOLF", true); }), p: [["DOGS: PRESENT", 560, 860, "present", GOLD], ["WOLVES: SCANT FIBERS", 1360, 860, "scant", TEAL]] },
  /* 30 */ { k: "then they filmed shelter", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dogRow(x, 27, 760, 380, 27, ramp(u, 0.4, 1.6), 9, 90, 0.2); for (let i = 0; i < 9; i++) dog(x, { x: 1300 + (i % 3) * 140, y: 420 + Math.floor(i / 3) * 170, s: 0.24, ...WOLF, rim: null }); }), p: [["27 DOGS", 760, 220, "27", GOLD], ["9 WOLVES", 1440, 220, "wolves", TEAL], ["DOGS RAISED THE BROW MORE", 960, 900, "raised", GOLD]] },
  /* 31 */ { k: "the authors suggested", f: (x, t, u, d) => vd(x, t, u, d, (x) => { stareDog(x, t, { x: 760, y: 1040, s: 1.9, eyes: "sad", ear: 0.4, head: -10 }); heart(x, 1400, 520, 1.1 * ramp(u, 0.6, 1.0, E.out), "#e34a4a"); }), p: [["BIGGER, SADDER-LOOKING EYES", 1300, 260, "bigger", GOLD]] },
  /* 32 */ { k: "but that story", f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["NOT SETTLED", 960, 520, "settled", RED]] },
  /* 33 */ { k: "a later study in switzerland", f: (x, t, u, d) => (u < 1.4 ? mapPin(x, u, d, 7.45, 46.95, 22) : vd(x, t, u, d, (x) => { eyeIcon(x, 960, 560, 2.2); at(x, 960, 560, 0, 1, 1, () => { const a = Math.sin(u * 4) * 40; circle(x, a, 0, 52, "#2a3550"); circle(x, a + 12, -12, 14, "#ffffff"); }); x.save(); x.strokeStyle = GOLD; x.lineWidth = 10; x.lineCap = "round"; x.beginPath(); x.arc(960, 470, 120, Math.PI * 1.15, Math.PI * 1.85); x.stroke(); x.restore(); })), p: [["SWITZERLAND", 1180, 360, "switzerland", GOLD], ["TIED TO EYE MOVEMENTS", 960, 860, "eye", GOLD]], s: [["ping", 0.3, -16]] },
  /* 34 */ { k: "and it happened more often", f: (x, t, u, d) => room(x, t, u, d, (x) => { dog(x, { x: 900, y: 860, s: 0.85, sit: 1, look: 0.3, eyes: Math.floor(u / 0.8) % 2 ? "sad" : "wide", rim: WARM, tail: 10 }); }), p: [["MORE WITH NO PERSON THERE", 960, 200, "person", TEAL]] },
  /* 35 */ { k: "so the puppy eyes", f: (x, t, u, d) => vd(x, t, u, d, (x) => { bubble(x, 760, 520, 280, 160, 1, () => text(x, "MESSAGE", 0, 16, { size: 40, weight: 800, fill: "#2b2f3a", align: "center" })); text(x, "?", 960, 600, { size: 140, weight: 800, fill: GOLD, align: "center" }); eyeIcon(x, 1240, 520, 1.4); }), p: [["STILL ARGUED", 960, 220, "arguing", TEAL]] },
  // GAZE & OXYTOCIN (Japan)
  /* 36 */ { k: "now the part everyone", f: (x, t, u, d) => vd(x, t, u, d, (x) => { heart(x, 960, 540, 1.8, "#e34a4a"); }), p: [["THE PART EVERYONE LIKES", 960, 220, "everyone", GOLD]] },
  /* 37 */ { k: "researchers in japan measured", f: (x, t, u, d) => (u < 1.4 ? mapPin(x, u, d, 139.7, 35.7, 14) : living(x, t, u, d, { dog: { x: 760, sit: 1, look: 0.6, eyes: "happy", tail: wag(t) }, extra: (x) => { owner(x, { x: 1020, flip: true, pose: KNEEL }); clockFace(x, 1500, 300, 110, 0, ramp(u, 1.4, d, E.linear) * 30); } })), p: [["JAPAN", 1180, 360, "japan", GOLD], ["30 MINUTES", 1500, 480, "minutes", GOLD]], s: [["ping", 0.3, -16]] },
  /* 38 */ { k: "owners whose dogs stared", f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 900, cy: 600, s0: 1.3 }, dog: { x: 760, sit: 1, look: 0.9, head: -14, ear: 0.7, eyes: "wide", tail: wag(t) }, extra: (x) => { owner(x, { x: 1020, flip: true, pose: KNEEL }); dotLine(x, 870, 560, 1000, 480, u); level(x, 1300, 760, 300, ramp(u, 0.4, 2.6), ICE); } }), p: [["OWNERS: OXYTOCIN ROSE", 900, 230, "oxytocin", ICE]] },
  /* 39 */ { k: "so did their dogs", f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 900, cy: 600, s0: 1.3 }, dog: { x: 760, sit: 1, look: 0.9, head: -14, ear: 0.7, eyes: "happy", tail: wag(t) }, extra: (x) => { owner(x, { x: 1020, flip: true, pose: KNEEL }); level(x, 560, 760, 300, ramp(u, 0.1, 1.2), GOLD); level(x, 1300, 760, 300, 1, ICE); } }), p: [["SO DID THE DOGS", 900, 230, "dogs", GOLD], ["WOLVES DIDN'T", 900, 330, "wolves", TEAL]] },
  /* 40 */ { k: "it was called a loop", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 700, y: 860, s: 0.85, sit: 1, look: 0.7, eyes: "happy", rim: WARM, tail: wag(t) }); owner(x, { x: 1240, y: 860, s: 0.85, flip: true }); loopArrows(x, t, 980, 560, 380, 220, ramp(u, 0.1, 0.6)); }), p: [["A GAZE LOOP", 960, 200, "loop", GOLD]], s: [["swell", 0.2, -18]] },
  /* 41 */ { k: "but other scientists", f: (x, t, u, d) => vd(x, t, u, d, (x) => papers(x, 960, 560, ramp(u, 0.6, 1.2))), p: [["REANALYZED", 960, 200, "reanalyzed", TEAL]] },
  /* 42 */ { k: "they pointed to", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 700, y: 860, s: 0.85, sit: 1, look: 0.7, eyes: "dot", rim: WARM, tail: 10 }); owner(x, { x: 1240, y: 860, s: 0.85, flip: true }); loopArrows(x, t, 980, 560, 380, 220, 1 - ramp(u, 0.4, 1.6), "#8a8f99"); }), p: [["SMALL SAMPLE", 560, 220, "small", RED], ["MISMATCHED GROUPS", 1360, 220, "mismatched", RED]] },
  /* 43 */ { k: "so it's an intriguing", f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["INTRIGUING", 960, 440, "intriguing", GOLD], ["NOT PROOF OF A LOVE LOOP", 960, 580, "proof", TEAL]] },
  // LIMITS
  /* 44 */ { k: "so what can't the", f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["WHAT SCIENCE CAN'T SAY", 960, 520, "science", TEAL]] },
  /* 45 */ { k: "it can't tell you which", f: (x, t, u, d) => vd(x, t, u, d, (x) => { stareDog(x, t, { x: 760, s: 1.0 }); bubble(x, 1250, 300, 220, 120, ramp(u, 1.6, 1.9), () => text(x, "WALK?", 0, 14, { size: 38, weight: 800, fill: "#2b2f3a", align: "center" })); bubble(x, 1450, 500, 220, 120, ramp(u, 2.0, 2.3), () => text(x, "FOOD?", 0, 14, { size: 38, weight: 800, fill: "#2b2f3a", align: "center" })); bubble(x, 1250, 700, 300, 120, ramp(u, 2.6, 2.9), () => text(x, "JUST CHECKING", 0, 14, { size: 34, weight: 800, fill: "#2b2f3a", align: "center" })); }), p: [["NO STARE DICTIONARY", 760, 220, "which", RED]] },
  /* 46 */ { k: "and everything here", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 860, sit: 1, look: 0.6, ear: 0.6, eyes: "happy", tail: wag(t, 0.6) }, extra: (x) => owner(x, { x: 1150, flip: true }) }), p: [["RELAXED LOOKING", 960, 220, "relaxed", GOLD]] },
  /* 47 */ { k: "a stiff frozen stare", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 900, 640, 320, "#e34a4a", 0.25); dog(x, { x: 900, y: 880, s: 1.0, look: 0.3, ear: 0.1, eyes: "dot", rim: null, tail: -20, head: 0 }); }), p: [["STIFF, FROZEN STARE", 960, 200, "stiff", RED], ["GIVE THAT DOG SPACE", 960, 320, "space", TEAL]] },
  /* 48 */ { k: "if the staring is new", f: (x, t, u, d) => room(x, t, u, d, (x) => { vet(x, { x: 1150, y: 860, flip: true, pose: pose({ armR: [60, 20] }) }); rect(x, 1040, 560, 70, 90, "#8a6440", 6); rect(x, 1048, 570, 54, 72, "#f6efe2", 4); dog(x, { x: 800, y: 860, s: 0.8, sit: 1, rim: WARM, eyes: "dot", tail: 10 }); owner(x, { x: 560, y: 860, s: 0.8 }); }), p: [["NEW OR FIXED? ASK YOUR VET", 960, 200, "vet", TEAL]] },
  // CLOSE
  /* 49 */ { k: "so what does it mean", f: (x, t, u, d) => vd(x, t, u, d, (x) => stareDog(x, t, { x: 900, s: 1.2, eyes: "happy" })), p: [["WHAT IT MEANS", 960, 220, "mean", GOLD]] },
  /* 50 */ { k: "most likely", f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 860, sit: 1, look: 0.8, ear: 0.9, eyes: "wide", tail: wag(t, 0.6) }, extra: (x) => { owner(x, { x: 1150, flip: true }); dotLine(x, 960, 600, 1110, 460, u); } }), p: [["CHECKING IN", 520, 300, "checking", GOLD], ["ASKING", 520, 400, "asking", TEAL], ["WAITING", 520, 500, "waiting", GOLD]] },
  // ── from here the right third (x > 1280) stays empty: YouTube end-screen area ──
  /* 51 */ { k: "and you're the one", f: (x, t, u, d) => safeStage(x, (x) => { rect(x, 0, FLOOR, 1240, 12, rgba("#f6efe2", 0.2), 6); glow(x, 620, 620, 380, "#ffd9a6", 0.4); owner(x, { x: 880, y: FLOOR, s: 0.9, flip: true }); dog(x, { x: 560, y: FLOOR, s: 0.9, sit: 1, look: 0.8, eyes: "happy", tail: wag(t), rim: WARM }); dotLine(x, 660, 580, 840, 470, u); }), p: [["YOU'RE THE ONE THEY CHOSE", 620, 220, "chose", GOLD]], s: [["chime", 0.6, -20]] },
  /* 52 */ { k: "like and subscribe so", f: (x, t, u, d) => safeStage(x, (x) => { rect(x, 0, FLOOR, 1240, 12, rgba("#f6efe2", 0.25), 6); dog(x, { x: 470, y: 960, s: 1.3, sit: 1, look: 1, ear: 1, eyes: "happy", mouth: "smile", tail: wag(t), rim: WARM }); const k = ramp(u, 2.9, 3.3, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, "M 1180 650 L 1240 680 L 1180 710 Z", "#f6efe2"); }); }), p: [["LIKE", 900, 380, "like", TEAL], ["SUBSCRIBE", 900, 490, "subscribe", RED], ["WATCH NEXT", 1000, 600, "tap", GOLD]], s: [["signal", 3.1, -18]] },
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
