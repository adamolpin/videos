// dog-follows.js — Video 6, "What Does It Actually Mean When Your Dog Follows You Everywhere?" (Stickman Explainer,
// B-roll over the Sollo voiceover at 1.25x, 3:38.5). 61 shots from the beat sheet (projects/dog-follows/PLAN.md).
// Same dog; faceless humans (owner blue, stranger grey). On-screen numbers only as spoken: 51 DOGS · 83% · 75 DOGS.
// No chart-like data. CTAs after the open (shot 5) and at the end (61, right third clear), pointing to V5.
import { C, E, W, H, STAND, alpha, at, circle, ellipse, figure, finish, glow, layer, lerp, line, linGrad, path, ramp, rect, rgba, text, voidBg, walk, wob } from "../../stickman/kit.js";
import { GOLD, TEAL, RED, ICE, pill, bubble, flatMap, flat } from "../../stickman/broll.js";
import { dog, hallway, livingRoom, brainHead, scent, crossOut, heart, testRoom, bowl, clockFace, particles, OUTFIT, WARM, FLOOR } from "../dog-leave-house/dog.js";
import { T } from "./times.js";
import { WORDS } from "./words.js";

export const FPS = 24;
export const SECONDS = 218.5;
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
      dog(x, { x: 600, y: 690, s: 0.6, lie: 1, chin: 1, eyes: o.eyes ?? "closed", ear: 0.3, tail: 10, flip: true, rim: WARM });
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

// ── the shots ───────────────────────────────────────────────────────────────────────────────────────────────────
const SH = [
  // COLD OPEN
  /* 1 */ { f: (x, t, u, d) => living(x, t, u, d, { dog: { x: lerp(560, 1060, ramp(u, 1.0, 4.6, E.linear)), walk: u > 1.0 ? t * 9 : null, look: 0.1, ear: 0.8, eyes: "happy", tail: wag(t), happy: true }, extra: (x) => { const k = ramp(u, 0, 1.0); if (k < 1) owner(x, { x: 420, y: lerp(850, FLOOR, k), s: 0.85, pose: k < 0.5 ? SEAT : STAND }); else walker(x, t, { x: lerp(420, 1250, ramp(u, 1.0, 4.6, E.linear)), s: 0.92 }); } }), s: [["steps", 1.2, -16]] },
  /* 2 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 0 }, dog: null, extra: (x) => { bathDoor(x, 1150); dog(x, { x: 860, y: FLOOR, s: 0.9, lie: 1, chin: 1, look: 0.3, ear: 0.9, eyes: "dot", rim: WARM, tail: wag(t, 0.4) }); } }), s: [["door", 0.2, -14]] },
  /* 3 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 820, cy: 500, s0: 1.4 }, dog: { x: 980, sit: 1, look: 0.4, ear: 0.9, eyes: "happy", tail: wag(t) }, extra: (x) => { owner(x, { x: 620, flip: true }); bubble(x, 460, 260, 200, 140, ramp(u, 1.6, 2.2), () => text(x, "?", 0, 30, { size: 90, weight: 800, fill: "#2b2f3a", align: "center" })); } }) },
  /* 4 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { pup(x, t, { x: 900, y: 900, s: 1.2, sit: 1, look: 0.6, ear: 1, head: -10, eyes: "happy", tail: wag(t), happy: true }); }), p: [["WHAT DOES IT MEAN?", 960, 220, "what", GOLD]] },
  /* 5 */ { f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1.0, 1.06) } }, (x) => { voidBg(x, "#2f3c5e", 960, 600); pup(x, t, { x: 880, y: 960, s: 1.5, sit: 1, look: 1, ear: 1, eyes: "happy", mouth: "smile", tail: wag(t), happy: true }); }), p: [["LIKE", 1380, 360, "like", TEAL], ["SUBSCRIBE", 1380, 470, "subscribe", RED]], s: [["signal", 2.2, -18]] },
  // THE ASSUMPTION
  /* 6 */ { f: (x, t, u, d) => hall(x, t, u, d, { dog: { x: lerp(300, 900, ramp(u, 0, d, E.linear)), walk: t * 9, ear: 0.8, eyes: "happy", tail: wag(t) }, extra: (x) => walker(x, t, { x: lerp(620, 1220, ramp(u, 0, d, E.linear)) }) }) },
  /* 7 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { pup(x, t, { x: 760, y: 880, s: 0.9, sit: 1, look: 0.6, eyes: "happy", tail: wag(t), happy: true }); owner(x, { x: 1160, y: 880, s: 0.9, flip: true }); heart(x, 960, 420, 1.2 * ramp(u, 0.3, 0.7, E.out), "#e34a4a"); }), p: [["LOVE?", 960, 220, "love", RED]] },
  /* 8 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 1000, y: 880, s: 0.9, flip: true }); dog(x, { x: 860, y: 880, s: 0.8, jump: 0.5, look: 0.8, ear: 0.3, eyes: "wide", rim: WARM, tail: wag(t, 0.5) }); }), p: [["NEEDY?", 960, 220, "needy", RED]] },
  /* 9 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 300, "#e34a4a", 0.35); heart(x, 960, 560, 2.2, "#e34a4a"); }), p: [["IT CAN BE REAL", 960, 220, "real", GOLD]] },
  /* 10 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => brainHead(x, 960, 560, 1.0, ramp(u, 0.2, 1.6) * 0.8)), p: [["THE REAL REASON", 960, 220, "specific", GOLD]] },
  // ATTACHMENT (Hungary)
  /* 11 */ { f: (x, t, u, d) => (u < 1.8 ? mapPin(x, u, d, 19.0, 47.3, 22) : vd(x, t, u, d, (x) => dogRow(x, 51, 960, 560, 51, ramp(u, 1.9, 3.4), 17, 96, 0.22))), p: [["HUNGARY", 1180, 360, "hungary", GOLD], ["51 DOGS", 960, 220, "51", GOLD]], s: [["ping", 0.3, -16]] },
  /* 12 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { parent(x, { x: 1150, y: 860, flip: true }); toddler(x, { x: 820, y: 860 }); }), p: [["STRANGE SITUATION", 960, 200, "strange", TEAL]] },
  /* 13 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { pup(x, t, { x: 700, y: 860, s: 0.85, sit: 1, ear: 0.9, eyes: "wide" }); owner(x, { x: 1000, y: 860, s: 0.8, flip: true }); grey(x, { x: lerp(1700, 1300, ramp(u, 0, 1.0)), y: 860, s: 0.8, flip: true }); }), p: [["A STRANGER", 960, 200, "stranger", RED]] },
  /* 14 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { pup(x, t, { x: 700, y: 860, s: 0.85, sit: 1, ear: 0.3, eyes: "sad", tail: 0 }); grey(x, { x: 1300, y: 860, s: 0.8, flip: true }); owner(x, { x: lerp(1000, 1750, ramp(u, 0, 1.0)), y: 860, s: 0.8 }); }) },
  /* 15 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { pup(x, t, { x: 700, y: 860, s: 0.85, jump: 0.5 + 0.2 * Math.sin(u * 10), ear: 1, eyes: "happy", tail: wag(t), happy: true }); grey(x, { x: 1300, y: 860, s: 0.8, flip: true }); owner(x, { x: lerp(1750, 1000, ramp(u, 0, 1.0)), y: 860, s: 0.8, flip: true }); }) },
  /* 16 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { owner(x, { x: 1150, y: 860, s: 0.8, flip: true, pose: SEAT }); pup(x, t, { x: 600 + 90 * Math.sin(u * 2.5), y: 860, s: 0.8, walk: t * 9, flip: Math.cos(u * 2.5) < 0, ear: 1, eyes: "happy", tail: wag(t), happy: true }); circle(x, 760 + 60 * Math.sin(u * 2.5), 840, 24, "#e34a4a"); }), p: [["EXPLORED · PLAYED", 960, 200, "explored", GOLD]] },
  /* 17 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { owner(x, { x: 1150, y: 860, s: 0.8, flip: true, pose: KNEEL }); pup(x, t, { x: lerp(600, 1000, ramp(u, 0, 1.0)), y: 860, s: 0.8, walk: u < 1 ? t * 12 : null, ear: 1, eyes: "happy", tail: wag(t), happy: true }); }), p: [["SOUGHT CONTACT", 960, 200, "contact", GOLD]] },
  /* 18 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { [[560, 0], [1360, 1]].forEach(([cx, i]) => { rect(x, cx - 330, 300, 660, 560, "#d7dbe2", 14); const k = ramp(u, 0.3, 1.4); if (i) { owner(x, { x: cx + 160, y: 820, s: 0.55, flip: true, pose: KNEEL }); dog(x, { x: lerp(cx - 220, cx + 30, k), y: 820, s: 0.5, rim: WARM, eyes: "happy", tail: wag(t) }); } else { parent(x, { x: cx + 160, y: 820, s: 0.55, flip: true, pose: KNEEL }); toddler(x, { x: lerp(cx - 220, cx + 40, k), y: 820, s: 0.32 }); } }); }), p: [["CHILD & PARENT", 560, 220, "young", TEAL], ["DOG & OWNER", 1360, 220, "child", GOLD]] },
  /* 19 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 700, y: 860, s: 0.85, sit: 1, look: 0.7, eyes: "happy", rim: WARM, tail: wag(t) }); owner(x, { x: 1240, y: 860, s: 0.85, flip: true }); x.save(); x.strokeStyle = rgba("#ffd9a6", 0.9 * ramp(u, 0.2, 1)); x.lineWidth = 10; x.lineCap = "round"; x.shadowColor = "#ffd9a6"; x.shadowBlur = 20; x.beginPath(); x.moveTo(840, 560); x.quadraticCurveTo(1000, 420 + Math.sin(u * 3) * 10, 1200, 420); x.stroke(); x.restore(); }), p: [["ATTACHMENT", 960, 200, "attachment", GOLD]], s: [["swell", 0.3, -20]] },
  /* 20 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 1100, 640, 420, "#ffd9a6", 0.6); owner(x, { x: 1100, y: 880, s: 0.85, flip: true }); pup(x, t, { x: 860, y: 880, s: 0.75, sit: 1, look: 0.6, eyes: "happy", tail: wag(t), happy: true }); }, "#1b2236"), p: [["FEELS SAFE", 960, 200, "safe", GOLD]] },
  // SECURE BASE (Vienna)
  /* 21 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { pup(x, t, { x: 900, y: 880, s: 1.1, sit: 1, ear: 0.2, eyes: "sad", tail: 0 }); alpha(x, ramp(u, 0.4, 0.8), () => text(x, "?", 1140, 460, { size: 150, weight: 800, fill: GOLD, align: "center" })); }), p: [["ANXIETY?", 960, 200, "anxiety", RED]] },
  /* 22 */ { f: (x, t, u, d) => (u < 1.4 ? mapPin(x, u, d, 16.37, 48.21, 22) : room(x, t, u, d, (x) => { puzzle(x, 900, 860); pup(x, t, { x: 640, y: 860, s: 0.85, ear: 0.8, look: -0.4, eyes: "wide" }); })), p: [["VIENNA", 1180, 360, "vienna", GOLD], ["A PUZZLE", 960, 200, "puzzle", GOLD]], s: [["ping", 0.3, -16]] },
  /* 23 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { chair(x, 1300, 860, 1); seated(x, owner, 1300); puzzle(x, 900, 860, Math.floor(u / 1.2) % 2 ? 0.5 : 0); pup(x, t, { x: 640, y: 860, s: 0.85, look: -0.6, head: 14 + 4 * Math.sin(u * 8), ear: 0.7, tail: wag(t, 0.6) }); }), p: [["KEPT AT IT", 960, 200, "kept", GOLD]], s: [["chip-seat", 0.8, -20]] },
  /* 24 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { chair(x, 1300); puzzle(x, 900, 860); const k = ramp(u, 0.2, 1.0); pup(x, t, { x: lerp(640, 420, k), y: 860, s: 0.85, walk: k < 1 ? t * 10 : null, flip: true, lie: ramp(u, 1.0, 1.5), chin: 1, ear: 0.2, eyes: "sad", tail: 0 }); }), p: [["GAVE UP SOONER", 960, 200, "gave", TEAL]], s: [["thud", 1.2, -20]] },
  /* 25 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { chair(x, 1300); seated(x, grey, 1300); puzzle(x, 900, 860); pup(x, t, { x: 560, y: 860, s: 0.85, sit: 1, look: 0.2, ear: 0.3, eyes: "dot", tail: 0, flip: true }); }), p: [["A FRIENDLY STRANGER", 960, 200, "friendly", RED]] },
  /* 26 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 420, "#ffd9a6", 0.55); owner(x, { x: 960, y: 880, s: 0.8, pose: SEAT }); const a = u * 1.6; pup(x, t, { x: 960 + Math.cos(a) * 420, y: 880, s: 0.6, walk: t * 10, flip: Math.sin(a) > 0, ear: 1, eyes: "happy", tail: wag(t), happy: true }); }, "#1b2236"), p: [["SECURE BASE", 960, 200, "secure", GOLD]], s: [["swell", 0.3, -20]] },
  /* 27 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { chair(x, 1350, 860, 0.7); seated(x, parent, 1350); toddler(x, { x: 760, y: 860, pose: pose({ armR: [70, 20] }) }); const k = ramp(u, 0.3, 3.0); for (let i = 0; i < 4; i++) if (k > i / 4) rect(x, 880 + (i % 2) * 20, 820 - i * 46, 70, 44, ["#e34a4a", "#3a7bd5", "#3aa35a", GOLD][i], 6); }), p: [["ENGAGE WITH THE WORLD", 960, 200, "engage", TEAL]] },
  /* 28 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { puzzle(x, 560, 600); glow(x, 560, 520, 160, GOLD, 0.4); text(x, "≠", 960, 600, { size: 170, weight: 800, fill: "#f6efe2", align: "center" }); x.fillStyle = "#8a8f99"; [[-60, 0, 70], [0, -30, 80], [60, 0, 70], [0, 20, 70]].forEach(([dx, dy, r]) => { x.beginPath(); x.arc(1360 + dx, 520 + dy, r, 0, Math.PI * 2); x.fill(); }); for (let i = 0; i < 3; i++) line(x, 1300 + i * 60, 620, 1290 + i * 60, 700, 6, "#9fb8e8"); }), p: [["EFFORT", 560, 820, "effort", GOLD], ["DISTRESS", 1360, 820, "distressed", TEAL]] },
  /* 29 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 1100, y: 880, s: 0.85, flip: true }); pup(x, t, { x: 860, y: 880, s: 0.75, sit: 1, look: 0.4, eyes: "happy", tail: wag(t, 0.5) }); }), p: [["NOT THE SAME", 960, 200, "same", RED]] },
  // INFORMATION (Milan)
  /* 30 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 960, cy: 600, s0: 1.3 }, dog: null, extra: (x) => { rect(x, 420, 330, 40, 540, "#f2efe8"); dog(x, { x: 300, y: FLOOR, s: 0.9, look: 0.3, ear: 0.9, eyes: "dot", rim: WARM, tail: wag(t, 0.4) }); owner(x, { x: 1200, flip: true }); } }) },
  /* 31 */ { f: (x, t, u, d) => (u < 1.4 ? mapPin(x, u, d, 9.19, 45.46, 22) : room(x, t, u, d, (x) => fan(x, t, 1250))), p: [["MILAN", 1180, 360, "milan", GOLD], ["A FAN WITH RIBBONS", 960, 200, "fan", TEAL]], s: [["ping", 0.3, -16], ["wind", 1.5, -24, 2.0]] },
  /* 32 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { fan(x, t, 1350); owner(x, { x: 380, y: 860, s: 0.8 }); const back = u > 2.6; dog(x, { x: 820, y: 860, s: 0.8, flip: back, ear: 0.6, eyes: "wide", head: back ? -10 : 0, rim: WARM, tail: 0 }); if (!back) dotLine(x, 900, 620, 1300, 560, u); else dotLine(x, 740, 620, 450, 480, u); }), p: [["83%", 960, 200, "83", GOLD]] },
  /* 33 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { fan(x, t, 1350); owner(x, { x: 380, y: 860, s: 0.8 }); dog(x, { x: 820, y: 860, s: 0.8, flip: true, ear: 0.6, eyes: "wide", head: -10, rim: WARM, tail: 0 }); bubble(x, 640, 400, 140, 120, ramp(u, 0, 0.3), () => text(x, "?", 0, 26, { size: 80, weight: 800, fill: "#2b2f3a", align: "center" })); }), p: [["CHECKING", 960, 200, "check", GOLD]] },
  /* 34 */ { f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["A FOLLOW-UP", 960, 520, "follow", TEAL]] },
  /* 35 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { fan(x, t, 1400); owner(x, { x: 420, y: 860, s: 0.8, pose: pose({ armR: [100, 40] }) }); glow(x, 420, 560, 160, "#3aa35a", 0.5); dog(x, { x: lerp(760, 1000, ramp(u, 0.6, 2.4)), y: 860, s: 0.8, walk: u > 0.6 && u < 2.4 ? t * 7 : null, ear: 0.8, eyes: "dot", rim: WARM, tail: wag(t, 0.6) }); }), p: [["IT'S FINE", 960, 200, "fine", GOLD]] },
  /* 36 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { fan(x, t, 1400); owner(x, { x: 420, y: 860, s: 0.8, pose: pose({ lean: -10, armR: [140, 60], armL: [-140, -60] }) }); glow(x, 420, 560, 160, "#e34a4a", 0.4); dog(x, { x: lerp(1000, 760, ramp(u, 0.4, 1.6)), y: 860, s: 0.8, walk: u > 0.4 && u < 1.6 ? t * 7 : null, flip: false, ear: 0.2, eyes: "wide", rim: WARM, tail: -10 }); }), p: [["A PROBLEM?", 960, 200, "problem", RED]] },
  /* 37 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { fan(x, t, 1400); grey(x, { x: 420, y: 860, s: 0.8, pose: pose({ armR: [100, 40] }) }); dog(x, { x: 880, y: 860, s: 0.8, sit: 1, ear: 0.5, eyes: "dot", rim: WARM, tail: 0 }); }), p: [["A STRANGER: LESS EFFECT", 960, 200, "stranger", TEAL]] },
  /* 38 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 1150, y: 880, s: 0.85, flip: true }); pup(x, t, { x: 820, y: 880, s: 0.8, sit: 1, look: 0.8, head: -12, ear: 0.8, eyes: "dot", tail: wag(t, 0.5) }); dotLine(x, 900, 600, 1110, 470, u); }), p: [["INFORMATION", 960, 200, "information", GOLD]] },
  /* 39 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 1150, y: 880, s: 0.85, flip: true }); pup(x, t, { x: 820, y: 880, s: 0.8, sit: 1, look: 0.8, head: -12, ear: 0.8, eyes: "happy", tail: wag(t) }); const k = ramp(u, 0.6, 1.2, E.out); alpha(x, k, () => { x.save(); x.strokeStyle = "#3aa35a"; x.lineWidth = 16; x.lineCap = "round"; x.beginPath(); x.moveTo(1240, 360); x.lineTo(1280, 400); x.lineTo(1360, 300); x.stroke(); x.restore(); }); }), p: [["THEY CHECK WITH YOU", 960, 200, "check", GOLD]] },
  // BREEDS (Sweden)
  /* 40 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { [BORDER, HOUND, {}, WOLF, TERRIER].forEach((c, i) => dog(x, { x: 460 + i * 250, y: 820, s: 0.55, rim: WARM, tail: 30, ...c, ear: c === WOLF ? 1 : 0.5 })); }), p: [["SOME MORE THAN OTHERS", 960, 220, "more", TEAL]] },
  /* 41 */ { f: (x, t, u, d) => (u < 1.3 ? mapPin(x, u, d, 18.07, 59.33, 18) : room(x, t, u, d, (x) => { rect(x, 840, 780, 160, 80, "#9aa3b0", 10); owner(x, { x: 560, y: 860, s: 0.8 }); grey(x, { x: 1360, y: 860, s: 0.8, flip: true }); dog(x, { x: 920, y: 860, s: 0.7, look: -0.4, ear: 0.7, eyes: "dot", rim: WARM, tail: 20 }); })), p: [["SWEDEN", 1180, 360, "sweden", GOLD], ["AN UNSOLVABLE PUZZLE", 960, 200, "unsolvable", TEAL]], s: [["ping", 0.3, -16]] },
  /* 42 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { rect(x, 840, 780, 160, 80, "#9aa3b0", 10); owner(x, { x: 560, y: 860, s: 0.8 }); grey(x, { x: 1360, y: 860, s: 0.8, flip: true }); dog(x, { x: lerp(900, 720, ramp(u, 0.2, 1.4)), y: 860, s: 0.75, flip: true, sit: ramp(u, 1.4, 1.8), look: 0.6, ear: 0.9, eyes: "happy", rim: WARM, tail: wag(t), ...BORDER }); dotLine(x, 640, 640, 600, 500, u); }), p: [["HERDING DOGS", 960, 200, "herding", GOLD]] },
  /* 43 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { rect(x, 840, 780, 160, 80, "#9aa3b0", 10); owner(x, { x: 560, y: 860, s: 0.8 }); grey(x, { x: 1360, y: 860, s: 0.8, flip: true }); dog(x, { x: lerp(920, 1180, ramp(u, 0.3, 2.0)), y: 860, s: 0.75, walk: u > 0.3 && u < 2.0 ? t * 8 : null, ear: 0.3, eyes: "dot", rim: WARM, tail: 20, ...HOUND }); }), p: [["BRED TO WORK ALONE", 960, 200, "selected", TEAL]] },
  /* 44 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: lerp(1000, 900, ramp(u, 0.3, 1.2, E.out)), y: 860, s: 0.8, rim: WARM, eyes: "happy", tail: wag(t), ...BORDER }); owner(x, { x: 640, y: 860, s: 0.85 }); x.save(); x.strokeStyle = GOLD; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.moveTo(1260, 640); x.lineTo(1080, 640); x.stroke(); path(x, "M 1060 610 L 1020 640 L 1060 670 Z", GOLD); x.restore(); }), p: [["A NUDGE", 960, 200, "nudge", GOLD]] },
  /* 45 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { [[560, BORDER], [1360, HOUND]].forEach(([cx, c]) => { glow(x, cx, 640, 300, "#ffd9a6", 0.45); dog(x, { x: cx - 120, y: 860, s: 0.6, sit: 1, rim: WARM, eyes: "happy", tail: wag(t), ...c }); owner(x, { x: cx + 120, y: 860, s: 0.6, flip: true }); }); }), p: [["EVERY DOG CAN BOND", 960, 200, "only", GOLD]] },
  /* 46 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { [[560, BORDER], [1360, HOUND]].forEach(([cx, c]) => { dog(x, { x: cx - 120, y: 860, s: 0.6, sit: 1, rim: WARM, eyes: "happy", tail: wag(t), ...c }); owner(x, { x: cx + 120, y: 860, s: 0.6, flip: true }); loopArrows(x, t, cx, 640, 240, 140, ramp(u, 0.6, 1.4)); }); }), p: [["SIMILAR", 960, 200, "similar", GOLD]] },
  // NOT DISTRESS (Georgia)
  /* 47 */ { f: (x, t, u, d) => { const i = Math.min(1, Math.floor(u / (d / 2))); const uu = u - i * (d / 2); (i ? hall : living)(x, t, uu, d / 2, { dog: { x: lerp(300, 880, ramp(uu, 0, d / 2, E.linear)), walk: t * 9, ear: 0.8, eyes: "happy", tail: wag(t) }, extra: (x) => walker(x, t, { x: lerp(620, 1200, ramp(uu, 0, d / 2, E.linear)) }) }); }, p: [["≠ DISTRESS", 960, 200, "distress", RED]] },
  /* 48 */ { f: (x, t, u, d) => (u < 1.3 ? mapPin(x, u, d, -83.4, 33.95, 9) : vd(x, t, u, d, (x) => dogRow(x, 75, 960, 520, 75, ramp(u, 1.4, 2.8), 19, 86, 0.2))), p: [["UNIVERSITY OF GEORGIA", 1180, 360, "georgia", GOLD], ["75 DOGS", 960, 220, "75", GOLD]], s: [["ping", 0.3, -16]] },
  /* 49 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { [[560, 0], [1360, 1]].forEach(([cx, i]) => { rect(x, cx - 330, 300, 660, 520, "#26304a", 14); glow(x, cx, 600, 220, "#ffd9a6", 0.35); owner(x, { x: cx + 120, y: 780, s: 0.55, flip: true }); dog(x, { x: cx - 60, y: 780, s: 0.5, sit: 1, rim: WARM, eyes: "dot", tail: 20 }); text(x, i ? "NO PROBLEMS" : "SEPARATION PROBLEMS", cx, 380, { size: 32, weight: 800, fill: "#f6efe2", align: "center" }); }); }), p: [["NOT MORE TIME CLOSE", 960, 900, "spend", TEAL]] },
  /* 50 */ { f: (x, t, u, d) => hall(x, t, u, d, { dog: { x: lerp(300, 880, ramp(u, 0, d, E.linear)), walk: t * 9, ear: 0.8, eyes: "happy", tail: wag(t), happy: true }, extra: (x) => walker(x, t, { x: lerp(620, 1200, ramp(u, 0, d, E.linear)) }) }), p: [["NOT A DOG IN TROUBLE", 960, 200, "trouble", GOLD]] },
  /* 51 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { pup(x, t, { x: 900, y: 880, s: 1.0, sit: 1, ear: 0.2, eyes: "sad", tail: 0 }); }), p: [["REAL DISTRESS", 960, 200, "distress", RED]] },
  /* 52 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => iconPop(x, u, 960, 560, () => { for (let i = 0; i < 6; i++) ellipse(x, -250 + i * 100, (i % 2) * 40, 22, 14, "#c8843c"); })), p: [["PACING", 960, 820, 0.05, RED]] },
  /* 53 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => iconPop(x, u, 960, 560, () => bubble(x, 0, 0, 280, 170, 1, () => text(x, "WOOF!", 0, 22, { size: 64, weight: 800, fill: "#2b2f3a", align: "center" })))), p: [["BARKING", 960, 820, 0.05, RED]] },
  /* 54 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => iconPop(x, u, 960, 560, () => { rect(x, -180, -90, 360, 180, "#55708a", 30); for (let i = 0; i < 7; i++) circle(x, -120 + i * 40, -110 - (i % 3) * 30, 14, "#f6efe2"); })), p: [["DESTRUCTION", 960, 820, 0.05, RED]] },
  /* 55 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => iconPop(x, u, 960, 560, () => heart(x, 0, 0, 1.6 + 0.15 * Math.sin(u * 30), "#e34a4a"))), p: [["PANIC", 960, 820, 0.05, RED]] },
  /* 56 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { vet(x, { x: 1150, y: 860, flip: true, pose: pose({ armR: [60, 20] }) }); rect(x, 1040, 560, 70, 90, "#8a6440", 6); rect(x, 1048, 570, 54, 72, "#f6efe2", 4); dog(x, { x: 800, y: 860, s: 0.8, sit: 1, rim: WARM, eyes: "dot", tail: 10 }); owner(x, { x: 560, y: 860, s: 0.8 }); }), p: [["TALK TO A VET", 960, 200, "vet", TEAL]] },
  /* 57 */ { f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["A DIFFERENT PROBLEM", 960, 520, "different", RED]] },
  // CLOSE
  /* 58 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { pill(x, "CLINGY?", 640, 540, 1, { accent: RED, size: 56 }); crossOut(x, 640, 540, 160, ramp(u, 0.6, 1.2)); pill(x, "A MYSTERY?", 1280, 540, ramp(u, 1.2, 1.5), { accent: RED, size: 56 }); crossOut(x, 1280, 540, 180, ramp(u, 2.0, 2.6)); }) },
  /* 59 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { homeRooms(x, t, u); owner(x, { x: 960, y: 840, s: 0.6 }); const a = ramp(u, 0, d, E.linear); pup(x, t, { x: lerp(460, 1460, (Math.sin(a * Math.PI * 2 - 1.5) + 1) / 2), y: 840, s: 0.45, walk: t * 9, flip: Math.cos(a * Math.PI * 2 - 1.5) < 0, ear: 0.9, eyes: "happy", tail: wag(t), happy: true }); }, "#1b2236"), p: [["THEIR SECURE BASE", 960, 220, "secure", GOLD]] },
  // ── from here the right third (x > 1280) stays empty: YouTube end-screen area ──
  /* 60 */ { f: (x, t, u, d) => safeStage(x, (x) => { rect(x, 0, FLOOR, 1240, 12, rgba("#f6efe2", 0.2), 6); glow(x, 620, 620, 380, "#ffd9a6", 0.35); owner(x, { x: 860, y: FLOOR, s: 0.9, flip: true }); dog(x, { x: 620, y: FLOOR, s: 0.8, lie: 1, chin: 1, eyes: "closed", ear: 0.3, tail: wag(t, 0.3), rim: WARM }); }), p: [["A GOOD THING TO BE", 620, 220, "good", GOLD]], s: [["chime", 0.6, -20]] },
  /* 61 */ { f: (x, t, u, d) => safeStage(x, (x) => { rect(x, 0, FLOOR, 1240, 12, rgba("#f6efe2", 0.25), 6); dog(x, { x: 470, y: 960, s: 1.3, sit: 1, look: 1, ear: 1, eyes: "happy", mouth: "smile", tail: wag(t), rim: WARM }); const k = ramp(u, 2.9, 3.3, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, "M 1180 650 L 1240 680 L 1180 710 Z", "#f6efe2"); }); }), p: [["LIKE", 900, 380, "like", TEAL], ["SUBSCRIBE", 900, 490, "subscribe", RED], ["WATCH NEXT", 1000, 600, "tap", GOLD]], s: [["signal", 3.1, -18]] },
];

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
