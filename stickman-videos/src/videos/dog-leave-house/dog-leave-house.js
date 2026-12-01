// dog-leave-house.js — "What Your Dog Actually Thinks When You Leave the House" (Stickman Explainer, B-roll over the
// Sollo voiceover, 8:29). 156 shots, one per spoken line (projects/dog-leave-house/PLAN.md). Each shot is
// { f(x, t, u, d), p: pills [text, x, y, word|seconds, accent], s: sounds [name, seconds, gain] }; u = seconds into the
// shot, d = its length. Pills land on their word (words.js) with a marimba tag.
import { C, E, W, H, STAND, alpha, at, circle, clamp, ellipse, figure, finish, glow, layer, lerp, line, linGrad, path, ramp, rect, rgba, rnd, text, voidBg, walk, wob } from "../../stickman/kit.js";
import { GOLD, TEAL, RED, ICE, pill, scholar, bubble, dust, flatMap, flat } from "../../stickman/broll.js";
import { dog, hallway, livingRoom, brainHead, scent, clockFace, gauge, bar, crossOut, ring, heart, particles, smallCar, suitcase, glowPhone, sunDial, headline, OUTFIT, WARM, COOL, FLOOR, DOG } from "./dog.js";
import { T } from "./times.js";
import { WORDS } from "./words.js";

export const FPS = 24;
export const SECONDS = 509.8;
export const PHOTOS = {};
export const IMG = {};

// ── building blocks ─────────────────────────────────────────────────────────────────────────────────────────────
const push = (u, d, s0 = 1, s1 = null) => lerp(s0, s1 ?? s0 * 1.03, ramp(u, 0, d, E.linear));
const wag = (t, k = 1) => 30 + 28 * k * Math.sin(t * 13);
const pose = (o = {}) => ({ ...STAND, ...o });
const owner = (x, o = {}) =>
  figure(x, { tone: "hero", hair: "quiff", outfit: OUTFIT, rim: WARM, y: FLOOR, s: 0.92, ...o, face: { brows: true, eyes: "dot", mouth: "smile", ...(o.face || {}) } });
const walker = (x, t, o = {}) => owner(x, { ...o, pose: pose(walk(t * 7.5)) });
const KNEEL = pose({ bob: 140, lean: 10, legL: [85, -90], legR: [5, -85], armR: [62, 14], armL: [48, 22] });
const D0 = { x: 600, y: FLOOR, s: 1, rim: WARM };
const pup = (x, t, o = {}) => dog(x, { ...D0, tail: wag(t, o.happy ? 1 : 0.25), head: 2 * wob(t, 3), ...o });

/** the hallway shot. o: { set, cam: {cx, cy, s0, s1}, dog, owner(x), scent: [cx, cy, w, h, k], extra(x) } */
const hall = (x, t, u, d, o = {}) => {
  const c = o.cam || {};
  layer(x, { cam: { cx: c.cx ?? 960, cy: c.cy ?? 540, s: push(u, d, c.s0 ?? 1, c.s1) } }, (x) => {
    hallway(x, t, o.set || {});
    if (o.scent) scent(x, t, ...o.scent);
    if (o.under) o.under(x);
    if (o.dog !== null) pup(x, t, o.dog || {});
    if (o.owner) o.owner(x);
    if (o.extra) o.extra(x);
  });
};
const living = (x, t, u, d, o = {}) => {
  const c = o.cam || {};
  layer(x, { cam: { cx: c.cx ?? 960, cy: c.cy ?? 540, s: push(u, d, c.s0 ?? 1, c.s1) } }, (x) => {
    livingRoom(x, t, o.set || {});
    if (o.scent) scent(x, t, ...o.scent);
    if (o.dog !== null) pup(x, t, o.dog || {});
    if (o.owner) o.owner(x);
    if (o.extra) o.extra(x);
  });
};
/** a close-up on the dog's head (dog sitting at x 760 unless o.dog says otherwise) */
const close = (x, t, u, d, o = {}) => hall(x, t, u, d, { ...o, cam: { cx: 880, cy: 560, s0: 2.1, s1: 2.18, ...(o.cam || {}) }, dog: { x: 760, sit: 1, ...(o.dog || {}) } });
/** the navy void with a drawing on it (data scenes, icons) */
const vd = (x, t, u, d, fn, tint = "#26324f") =>
  layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1, 1.02) } }, (x) => {
    voidBg(x, tint, 960, 520);
    fn(x);
  });
/** inside the dog's head */
const mind = (x, t, u, d, fn, k = 0.6) =>
  vd(x, t, u, d, (x) => {
    brainHead(x, 900, 560, 1.1, k);
    fn(x);
  });
/** the dog sits in the hall and thinks (a thought bubble that pops at `at`) */
const thinks = (x, t, u, d, fn, o = {}) =>
  hall(x, t, u, d, {
    ...o,
    cam: { cx: 900, cy: 520, s0: 1.15 },
    dog: { x: 520, sit: 1, ear: 0.4, ...(o.dog || {}) },
    extra: (x) => bubble(x, 1060, 330, 560, 300, ramp(u, o.at ?? 0.15, (o.at ?? 0.15) + 0.35, E.out), () => fn(x)),
  });
/** a small owner icon (inside bubbles, monitors) */
const mini = (x, px, py, s, o = {}) => owner(x, { x: px, y: py, s, rim: null, ...o });
/** the researcher at a monitor watching the dog at home */
const monitor = (x, t, u, d, fn) =>
  layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1, 1.03) } }, (x) => {
    voidBg(x, "#2a3550", 1100, 500);
    rect(x, -200, 860, 2400, 400, "#1a1f2c");
    rect(x, 150, 720, 600, 26, "#3a2f28", 6);
    scholar(x, { x: 380, y: 860, s: 0.72, hat: false, look: 0.8, pose: pose({ armR: [70, -40] }) });
    rect(x, 820, 190, 960, 600, "#0b0e14", 18);
    rect(x, 850, 220, 900, 540, "#141a24", 8);
    x.save();
    x.beginPath();
    x.rect(850, 220, 900, 540);
    x.clip();
    at(x, 850, 220, 0, 900 / 1920, 540 / 1080, () => fn(x));
    x.restore();
    alpha(x, 0.15, () => rect(x, 850, 220, 900, 540, "#9fd3ff"));
    circle(x, 1720, 245, 9, Math.sin(t * 5) > 0 ? "#ff3b30" : "#6a1a16");
    text(x, "REC", 1690, 254, { size: 22, weight: 800, fill: "#f6efe2", align: "right" });
  });
/** a flat map with a marker */
const mapShot = (x, t, u, d, v, lon, lat, label) =>
  layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1, 1.05) } }, (x) => {
    flatMap(x, v);
    const [px, py] = flat(lon, lat, v);
    const k = ramp(u, 0.3, 0.7, E.out);
    for (let r = 0; r < 3; r++) alpha(x, k * (1 - ((u * 0.8 + r / 3) % 1)), () => {
      x.strokeStyle = GOLD;
      x.lineWidth = 4;
      x.beginPath();
      x.arc(px, py, 20 + ((u * 0.8 + r / 3) % 1) * 90, 0, Math.PI * 2);
      x.stroke();
    });
    circle(x, px, py, 16 * k, GOLD);
  });
/** a split screen: left and right drawings, the divider slides away with k */
const split = (x, t, u, d, left, right, merge = 0) => {
  layer(x, {}, (x) => {
    x.save();
    x.beginPath();
    x.rect(0, 0, 960 + merge * 960, H);
    x.clip();
    at(x, -480 * (1 - merge), 0, 0, 1, 1, () => left(x));
    x.restore();
    if (merge < 0.99) {
      x.save();
      x.beginPath();
      x.rect(960 + merge * 960, 0, W, H);
      x.clip();
      at(x, 480, 0, 0, 1, 1, () => right(x));
      x.restore();
      rect(x, 954 + merge * 960, 0, 12, H, "#0b0e14");
    }
  });
};
/** quick inserts: several pictures in turn across the shot */
const inserts = (x, t, u, d, fns) => {
  const i = Math.min(fns.length - 1, Math.floor((u / d) * fns.length));
  fns[i](x, t, u - (i * d) / fns.length, d / fns.length);
};
const keysUp = (x, t, u, d) =>
  hall(x, t, u, d, {
    cam: { cx: 470, cy: 420, s0: 2.6 },
    set: { keys: false },
    dog: null,
    extra: (x) => {
      const ky = lerp(410, 330, ramp(u, 0.1, 0.6));
      line(x, 490, ky - 60, 490, ky - 20, 18, C.ink);
      circle(x, 490, ky, 16, "#d9b54a");
      rect(x, 484, ky + 4, 12, 44, "#d9b54a", 4);
      for (let i = 0; i < 3; i++) alpha(x, 0.5 * ramp(u, 0.2, 0.4) * (1 - ramp(u, 0.6, 0.9)), () => line(x, 530 + i * 14, ky - 10 + i * 12, 556 + i * 14, ky - 18 + i * 12, 4, "#ffe08a"));
    },
  });
const shoesOn = (x, t, u, d) =>
  hall(x, t, u, d, {
    cam: { cx: 760, cy: 740, s0: 2.2 },
    dog: null,
    owner: (x) => owner(x, { x: 760, s: 0.92, pose: pose({ lean: 18, armL: [30, 30], armR: [40, 20], legR: [-30, 50] }) }),
  });

// ── the shots (numbers = PLAN.md beat sheet) ────────────────────────────────────────────────────────────────────
const SH = [
  /* 1 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 1100, s0: 1.08 }, dog: { x: 420, ear: lerp(0.4, 1, ramp(u, 0.8, 1.2)), eyes: u > 1 ? "wide" : "dot" }, owner: (x) => owner(x, { x: 1210, flip: true, pose: pose({ armR: [lerp(10, 70, ramp(u, 0.2, 1.6)), -20] }) }) }), s: [["dawn", 0.0, -10]] },
  /* 2 */ { f: (x, t, u, d) => close(x, t, u, d, { dog: { eyes: "wide", ear: 1, tail: 5 } }), p: [["BODY REACTING", 1180, 300, "reacting", GOLD]] },
  /* 3 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 700, cy: 600, s0: 1.4 }, dog: { x: 600, sit: 1, head: 10 * Math.sin(u * 2) }, extra: (x) => alpha(x, 0.5 * (1 - ramp(u, 1.2, 2.2)), () => { for (let i = 0; i < 7; i++) circle(x, 720 + Math.cos(u * 2 + i) * 120, 560 + Math.sin(u * 2 + i) * 60, 50, "#f6efe2"); }) }), p: [["NOT JUST INSTINCT", 1250, 300, "instinct", TEAL]] },
  /* 4 */ { f: (x, t, u, d) => close(x, t, u, d, { cam: { cx: 1000, cy: 520, s0: 2.6, s1: 2.9 }, dog: { eyes: "wide" }, extra: (x) => { for (let i = 0; i < 10; i++) { const k = clamp(((u * 0.9 + i / 10) % 1)); alpha(x, (1 - k) * 0.9, () => rect(x, lerp(1350, 900, k) + rnd(i, 2) * 80, lerp(320 + rnd(i, 3) * 260, 540, k), 70 * (1 - k * 0.7), 54 * (1 - k * 0.7), i % 2 ? "#f6efe2" : "#ffe7b8", 6)); } } }), p: [["THOUSANDS OF OBSERVATIONS", 1240, 250, "thousands", GOLD]] },
  /* 5 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { const n = Math.floor(ramp(u, 0, d * 0.8, E.linear) * 14); for (let i = 0; i < n; i++) rect(x, 860 + (rnd(i, 4) - 0.5) * 30, 820 - i * 44, 200, 36, i % 2 ? "#f6efe2" : "#ffe7b8", 6); for (let i = 0; i < 6; i++) alpha(x, 0.6, () => rect(x, 300 + i * 30, 300 + ((u * 300 + i * 70) % 400), 160, 120, "#2f4561", 6)); }), p: [["MONTHS · YEARS", 1400, 300, "months", TEAL]] },
  /* 6 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 560, cy: 470, s0: 2.0 }, dog: { x: 760, sit: 1, ear: 0.4 + 0.6 * ramp(u, 0.4, 0.8) }, extra: (x) => { const sw = Math.sin(u * 18) * 6 * (1 - ramp(u, 0.6, 1.8)); at(x, 490, 368, sw, 1, 1, () => { circle(x, 0, 42, 16, "#d9b54a"); }); for (let r = 0; r < 3; r++) alpha(x, 0.6 * (1 - ((u + r * 0.3) % 1)), () => { x.strokeStyle = "#ffe08a"; x.lineWidth = 5; x.beginPath(); x.arc(490, 410, 30 + ((u + r * 0.3) % 1) * 80, -0.6, 0.6); x.stroke(); }); } }), s: [["office", 0.2, -12, 1.2]] },
  /* 7 */ { f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1) } }, (x) => { x.fillStyle = linGrad(x, 0, 0, 0, H, [[0, "#f3d9b0"], [1, "#e2c497"]]); x.fillRect(-200, -200, W + 400, H + 400); rect(x, -200, 700, W + 400, 500, "#c9a982"); rect(x, 1200, 300, 500, 300, "#fff1d0"); glow(x, 1450, 450, 500, "#fff1d0", 0.5); rect(x, -200, 640, 1200, 60, "#e9e2d4"); walker(x, t, { x: lerp(500, 1150, ramp(u, 0, d, E.linear)), y: 860, s: 0.85 }); pup(x, t, { x: 220, y: 860, s: 0.8, sit: 1 }); }), p: [["MEANING", 1500, 200, "meaning", GOLD]] },
  /* 8 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 520, 200, 900, 560, "#1f3a2c", 12); rect(x, 500, 180, 940, 20, "#6b4b2f"); const n = Math.floor(ramp(u, 0, d, E.linear) * 8); for (let i = 0; i < n; i++) text(x, "KEYS → GONE", 560 + (i % 2) * 440, 260 + Math.floor(i / 2) * 120, { size: 40, weight: 800, fill: "#f6efe2" }); pup(x, t, { x: 1600, y: 900, s: 0.9, sit: 1, flip: true, head: 8 }); }) },
  /* 9 */ { f: (x, t, u, d) => mind(x, t, u, d, (x) => { const k = ramp(u, 0.4, 1.6, E.out); rect(x, lerp(560, 760, k), 440, 200, 140, TEAL, 20); rect(x, lerp(1260, 980, k), 440, 200, 140, GOLD, 20); text(x, "CUE", lerp(660, 860, k), 525, { size: 40, weight: 800, fill: "#0b0e14", align: "center" }); text(x, "CONSEQUENCE", lerp(1360, 1080, k), 525, { size: 30, weight: 800, fill: "#0b0e14", align: "center" }); if (k > 0.98) glow(x, 960, 510, 260, "#fff1d6", 0.5 * (1 - ramp(u, 1.6, 2.4))); }), s: [["chip-seat", 1.6, -8]] },
  /* 10 */ { f: (x, t, u, d) => split(x, t, u, d, (x) => hall(x, t, u, d, { cam: { cx: 600, s0: 1 }, dog: { x: 250, sit: 1 }, owner: (x) => owner(x, { x: 640, pose: pose({ armL: [-60, -40], armR: [80, 30] }), outfit: { hoodie: "#3f5f4a", dark: "#344f3d", shade: "#2b4233", strings: "#e8eef8" } }) }), (x) => hall(x, t, u, d, { cam: { cx: 1300, s0: 1 }, set: { door: 0.9 }, dog: null, owner: (x) => walker(x, t, { x: lerp(1250, 1450, ramp(u, 0, d, E.linear)), outfit: { hoodie: "#3f5f4a", dark: "#344f3d", shade: "#2b4233", strings: "#e8eef8" } }) })) },
  /* 11 */ { f: (x, t, u, d) => split(x, t, u, d, (x) => hall(x, t, u, d, { cam: { cx: 960 }, set: { door: 0.9 }, dog: { x: 520, sit: 1, ear: 0.2, eyes: "sad" }, owner: (x) => walker(x, t, { x: 1380, outfit: { hoodie: "#3f5f4a", dark: "#344f3d", shade: "#2b4233", strings: "#e8eef8" } }) }), (x) => hall(x, t, u, d, { set: { door: 0.9 }, dog: null }), ramp(u, 0, 0.6)), p: [["SAME EVENT", 960, 220, "same", GOLD]] },
  /* 12 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 1100, cy: 560, s0: 1.35, s1: 1.15 }, dog: { x: 1080, sit: 1, ear: 0.3 } }) },
  /* 13 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { clockFace(x, 1180, 500, 230, null, null); pup(x, t, { x: 620, y: 900, s: 1, sit: 1, head: -14 * ramp(u, 0.3, 0.9), ear: 0.7 }); }), p: [["NO CLOCK", 1180, 840, "clock", TEAL]] },
  /* 14 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: ramp(u, 0, 1) }, cam: { cx: 1000, s0: 1.05 }, dog: { x: 820, ear: 1, eyes: "happy", happy: true }, extra: (x) => { const k = ramp(u, 0.8, 1.6); glow(x, 900, 680, 160, "#ff8a6a", 0.7 * k); heart(x, 900, 700, 0.9 * k, rgba("#ff6a6a", 0.9 * k)); } }), p: [["BIOLOGICAL", 1250, 230, "biological", RED]] },
  /* 15 */ { f: (x, t, u, d) => hall(x, t, u, d, { dog: { x: 600, sit: 1, ear: 0.5 }, owner: (x) => { owner(x, { x: 1200, flip: true, pose: pose({ armR: [150, -150] }), face: { look: -0.5 } }); glowPhone(x, 1160, 330, 0.6); }, extra: (x) => alpha(x, 0.35 * (1 - ramp(u, 2.2, 3.6)), () => { ellipse(x, 640, 690, 110, 50, "#9fd3ff"); circle(x, 740, 600, 40, "#9fd3ff"); }) }) },
  /* 16 */ { f: (x, t, u, d) => hall(x, t, u, d, { dog: { x: 600, sit: 1 }, extra: (x) => { const k = ramp(u, 1.6, 2.2, E.out); at(x, lerp(2100, 1400, k), 520, 6, 1, 1, () => { rect(x, -150, -200, 300, 400, "#7a5a3a", 14); rect(x, -125, -170, 250, 350, "#f6efe2", 6); for (let i = 0; i < 6; i++) rect(x, -100, -130 + i * 50, 200 - (i % 3) * 40, 14, "#9aa3b0", 6); }); } }), p: [["SPECIFIC", 1400, 210, "specific", GOLD]] },
  /* 17 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 1300, cy: 600, s0: 1.4, s1: 1.48 }, dog: { x: 1200, sit: 1, flip: false, ear: 0.6 } }) },
  /* 18 */ { f: (x, t, u, d) => { const k = ramp(u, 1.2, 2.6, E.inOut); if (k < 0.5) close(x, t, u, d, { cam: { s0: lerp(2.1, 6, k * 2), s1: lerp(2.1, 6, k * 2) } }); else mind(x, t, u, d, () => {}, 0.4 + 0.6 * ramp(u, 2.6, 3.6)); }, s: [["swell", 0.6, -12]] },
  /* 19 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 360, 520, 1200, 12, rgba("#f6efe2", 0.3), 6); rect(x, 360, 520, 1200 * ramp(u, 0, d, E.linear), 12, GOLD, 6); text(x, "LEAVE", 360, 600, { size: 44, weight: 800, fill: "#f6efe2" }); text(x, "RETURN", 1560, 600, { size: 44, weight: 800, fill: "#f6efe2", align: "right" }); pup(x, t, { x: 360 + 1200 * ramp(u, 0, d, E.linear), y: 500, s: 0.4, walk: t * 8 }); }), s: [["shimmer", 0.1, -12]] },
  /* 20 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { at(x, 960, 540, -3, 1, 1, () => { rect(x, -380, -300, 760, 560, "#f6efe2", 10); for (let i = 0; i < 7; i++) line(x, -330, -170 + i * 60, 330, -170 + i * 60, 3, "#b8c4d6", "butt"); text(x, "PRE-DEPARTURE CUES", 0, -220, { size: 44, weight: 800, fill: "#2b2f3a", align: "center" }); }); pup(x, t, { x: 1500, y: 980, s: 0.9, sit: 1, flip: true, head: 6 }); }), p: [["PRE-DEPARTURE CUES", 960, 180, "pre", GOLD]] },
  /* 21 */ { f: (x, t, u, d) => inserts(x, t, u, d, [keysUp, shoesOn]), s: [["office", 0.1, -12, 1.0]] },
  /* 22 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 360, cy: 470, s0: 2.2 }, set: { jacket: false }, dog: null, extra: (x) => at(x, 350, lerp(362, 300, ramp(u, 0, 0.8)), lerp(0, -20, ramp(u, 0, 0.8)), 1, 1, () => path(x, "M -10 0 Q -50 20 -60 160 L -50 240 L 50 240 L 60 160 Q 50 20 10 0 Z", "#3f5f4a")) }), s: [["swish", 0.1, -14]] },
  /* 23 */ { f: (x, t, u, d) => mind(x, t, u, d, (x) => { ["KEYS", "SHOES", "JACKET"].forEach((s, i) => { const k = ramp(u, 0.2 + i * 0.4, 0.5 + i * 0.4, E.out); rect(x, 700, 340 + i * 120, 520, 100, "#6b4b2f", 10); rect(x, 700 + 40 * (1 - k), 352 + i * 120, 440, 76, "#8a6440", 8); text(x, s, 960, 405 + i * 120, { size: 40, weight: 800, fill: "#f6efe2", align: "center" }); }); }), s: [["thud", 0.5, -14], ["thud", 0.9, -14], ["thud", 1.3, -14]] },
  /* 24 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { const lit = r === 1 && c >= 1 && c <= 4 && u > 1; rect(x, 480 + c * 160, 260 + r * 140, 120, 100, lit ? GOLD : rgba("#f6efe2", 0.14), 14); } const sx = 480 + ((u * 500) % 960); alpha(x, 0.4, () => rect(x, sx, 240, 8, 560, "#9fd3ff")); }), p: [["PATTERN RECOGNITION", 960, 900, "pattern", TEAL]] },
  /* 25 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 1000, cy: 560, s0: 1.3 }, dog: { x: 560, sit: 1, ear: 0.6 }, owner: (x) => owner(x, { x: 1250, flip: true, pose: pose({ lean: 22, armR: [60, 10], armL: [40, 10] }) }), extra: (x) => suitcase(x, 1000, 760, 0) }), p: [["+1 DAY", 1450, 300, "day", TEAL]] },
  /* 26 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 900, cy: 700, s0: 1.8 }, dog: { x: 560, sit: 1, ear: lerp(0.6, 0.05, ramp(u, 1.5, 2.5)), eyes: u > 2 ? "sad" : "dot" }, extra: (x) => { suitcase(x, 1000, 760, ramp(u, 0.2, 1.6, E.linear)); for (let r = 0; r < 3; r++) alpha(x, 0.6 * (1 - ((u + r * 0.3) % 1)) * (1 - ramp(u, 1.6, 2)), () => { x.strokeStyle = "#ffe08a"; x.lineWidth = 5; x.beginPath(); x.arc(1000, 740, 40 + ((u + r * 0.3) % 1) * 90, 3.6, 5.8); x.stroke(); }); } }), p: [["ZIPPER = GONE", 1260, 330, "zippers", RED]] },
  /* 27 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 760, cy: 700, s0: 1.7 }, dog: { x: 420, sit: 1, head: 10, ear: 0.8 } }) },
  /* 28 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { switchOff: u > 1.2, dim: 0.55 * ramp(u, 1.2, 1.5) }, cam: { cx: 1100, cy: 560, s0: 1.3 }, dog: { x: 760, sit: 1, ear: 0.3, eyes: u > 1.5 ? "sad" : "dot" } }), p: [["TRIGGERS", 1500, 230, "triggers", RED]], s: [["led", 1.2, -10]] },
  /* 29 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { const n = Math.floor(ramp(u, 0, d, E.linear) * 120); for (let i = 0; i < n; i++) { const g = Math.floor(i / 5), k = i % 5; const gx = 360 + (g % 12) * 100, gy = 300 + Math.floor(g / 12) * 120; if (k < 4) line(x, gx + k * 16, gy, gx + k * 16, gy + 70, 6, "#f6efe2"); else line(x, gx - 8, gy + 60, gx + 64, gy + 10, 6, GOLD); } }), p: [["HUNDREDS OF TIMES", 960, 180, "hundreds", GOLD]] },
  /* 30 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 1150, cy: 580, s0: 1.25 }, dog: { x: 980, sit: 1, ear: 0.05, eyes: "sad", tail: 0 } }) },
  /* 31 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 1000, s0: 1.1 }, dog: { x: 560, ear: 0.9, eyes: "wide", tail: 0 }, owner: (x) => owner(x, { x: 1300, flip: true, face: { look: 0.6 } }) }) },
  /* 32 */ { f: (x, t, u, d) => close(x, t, u, d, { dog: { eyes: "wide", mouth: "pant", ear: 0.8 }, cam: { s1: 2.1 * (1 + 0.012 * Math.sin(u * 14)) } }), p: [["PHYSICAL", 1180, 290, "physical", RED]], s: [["breath", 0.2, -10]] },
  /* 33 */ { f: (x, t, u, d) => hall(x, t, u, d, { dog: { x: 500 + 500 * (0.5 - 0.5 * Math.cos(u * 2.4)), walk: t * 9, flip: Math.sin(u * 2.4) < 0, mouth: "pant" }, under: (x) => alpha(x, 0.25, () => { x.strokeStyle = "#5a3e25"; x.lineWidth = 6; x.setLineDash([16, 18]); x.beginPath(); x.ellipse(780, 900, 380, 26, 0, 0, Math.PI * 2); x.stroke(); x.setLineDash([]); }) }), p: [["PACING", 1500, 220, "pacing", RED]], s: [["steps", 0.1, -14]] },
  /* 34 */ { f: (x, t, u, d) => inserts(x, t, u, d, [0, 1, 2].map((i) => (x, t, u2, d2) => layer(x, { cam: { cx: 960, cy: 540, s: 1 } }, (x) => { (i === 1 ? livingRoom : hallway)(x, t, {}); walker(x, t, { x: 1000 + u2 * 120, s: 0.9 }); pup(x, t, { x: 640 + u2 * 120, walk: t * 9, mouth: "pant" }); }))), s: [["steps", 0.1, -14]] },
  /* 35 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 900, cy: 560, s0: 1.2 }, set: { shoes: true }, dog: { x: 600, ear: 0.9, tail: 0, eyes: "wide", mouth: "pant" }, owner: (x) => owner(x, { x: 1150, flip: true, face: { look: 0.4 } }) }), p: [["BEFORE YOU LEAVE", 560, 230, "before", GOLD]] },
  /* 36 */ { f: (x, t, u, d) => close(x, t, u, d, { dog: { eyes: "dot", ear: 0.5 }, cam: { s0: 2.1, s1: 2.35 } }) },
  /* 37 */ { f: (x, t, u, d) => thinks(x, t, u, d, (x) => { rect(x, -130, 40, 260, 20, "#6b4b2f"); mini(x, -30, 60, 0.3, { pose: pose({ armR: [70, 40] }) }); rect(x, 30, -20, 90, 60, "#2a2e36", 6); crossOut(x, 0, -20, 110, ramp(u, 1.4, 2.2)); }), p: [["NOT \"AT WORK\"", 1500, 620, "work", RED]] },
  /* 38 */ { f: (x, t, u, d) => thinks(x, t, u, d, (x) => { mini(x, 0, 90, 0.3, { opacity: 1 - ramp(u, 0.3, 1.6) }); alpha(x, ramp(u, 1.4, 2), () => text(x, "?", 0, 40, { size: 150, weight: 800, fill: "#2b2f3a", align: "center" })); }, { at: 0, dog: { eyes: "sad", ear: 0.1 } }), p: [["WHEN?", 1480, 620, "when", TEAL], ["WHETHER?", 1480, 720, "whether", RED]] },
  /* 39 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 960, s0: 1 }, set: { door: 0 }, dog: { x: 700, sit: 1, ear: 0.05, eyes: "sad", tail: -10 } }), p: [["SEPARATION ANXIETY", 960, 220, "anxiety", RED]] },
  /* 40 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { pup(x, t, { x: 860, y: 860, s: 1.3, eyes: "wide", ear: 1, mouth: "pant", tail: 0, rim: { color: "#ff6a5a", width: 6, dx: 0, dy: 0 } }); glow(x, 900, 560, 520, "#ff4a3a", 0.3 * ramp(u, 0.6, 1.6)); }, "#3a1d24"), p: [["FULL STRESS STATE", 960, 190, "stress", RED]] },
  /* 41 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { heart(x, 700, 520, 2.2 * (1 + 0.12 * Math.max(0, Math.sin(u * 16))), "#e34a4a"); x.save(); x.strokeStyle = "#ff8a7a"; x.lineWidth = 7; x.beginPath(); for (let i = 0; i < 80; i++) { const px = 950 + i * 9, ph = (i + u * 40) % 20; x.lineTo(px, 520 - (ph < 2 ? 120 : ph < 4 ? -60 : 0)); } x.stroke(); x.restore(); }, "#3a1d24"), p: [["RACING HEART", 700, 820, "racing", RED], ["PANTING", 1300, 820, "panting", RED]] },
  /* 42 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { pup(x, t, { x: 900, y: 860, s: 1.3, eyes: "wide", mouth: "pant", ear: 0.9, tail: 0 }); particles(x, t, 900, 600, 600, 500, ramp(u, 0, 0.8), "#ff7a5a"); }, "#3a1d24"), p: [["STRESS HORMONES", 1450, 240, "hormones", RED]] },
  /* 43 */ { f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 900, cy: 700, s0: 1.4 }, dog: { x: 820, lie: 1, chin: 1, eyes: "closed", ear: 0.2, tail: 10 } }), p: [["SEEMS CALM", 1400, 260, "calm", TEAL]] },
  /* 44 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 1 - ramp(u, 0.8, 1.4) }, dog: { x: 600, lie: 1, ear: 0.6, head: -6 }, owner: (x) => walker(x, t, { x: lerp(1300, 1500, ramp(u, 0, 1)), opacity: 1 - ramp(u, 0.7, 1) }) }), s: [["thud", 1.35, -10]] },
  /* 45 */ { f: (x, t, u, d) => mind(x, t, u, d, (x) => { at(x, 910, 500, u * 90, 1, 1, () => { for (let i = 0; i < 10; i++) at(x, 0, 0, i * 36, 1, 1, () => rect(x, -22, -128, 44, 50, "#9fb4d8", 6)); circle(x, 0, 0, 96, "#9fb4d8"); circle(x, 0, 0, 36, "#34456a"); }); }), p: [["PROCESSING YOUR ABSENCE", 960, 880, "absence", GOLD]] },
  /* 46 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { pup(x, t, { x: 560, y: 880, s: 1, lie: 1, eyes: "closed", ear: 0.2 }); gauge(x, 1300, 600, 200, 0.62 + 0.05 * Math.sin(u * 9), RED, "INSIDE"); text(x, "OUTSIDE: CALM", 560, 400, { size: 34, weight: 800, fill: "#f6efe2", align: "center" }); }), p: [["THE BODY KEEPS SCORE", 960, 180, "score", GOLD]] },
  /* 47 */ { f: (x, t, u, d) => { const room = u < d / 2; (room ? hall : living)(x, t, u, d, { cam: { cx: 800 + u * 60, s0: 1.05 }, dog: null }); }, s: [["office", 0.2, -16, 3]] },
  /* 48 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 1100, cy: 640, s0: 1.3 }, dog: { x: 980, lie: ramp(u, 0, 0.6), chin: ramp(u, 0.6, 1.2), ear: 0.3 } }), p: [["THEY WAIT", 1500, 240, "wait", GOLD]] },
  /* 49 */ { f: (x, t, u, d) => monitor(x, t, u, d, (x) => { hallway(x, t, {}); pup(x, t, { x: 900, lie: 1, chin: 1, eyes: "closed" }); }), p: [["RESEARCH", 470, 240, "research", TEAL]] },
  /* 50 */ { f: (x, t, u, d) => monitor(x, t, u, d, (x) => { livingRoom(x, t, { sun: 0.6 }); pup(x, t, { x: 900, lie: 1, chin: 1, eyes: "closed" }); }), p: [["LYING DOWN · RESTING", 1300, 880, "lying", TEAL]] },
  /* 51 */ { f: (x, t, u, d) => monitor(x, t, u, d, (x) => { hallway(x, t, {}); pup(x, t, { x: 900, lie: 1 - ramp(u, 0.8, 1.6), ear: ramp(u, 0.4, 0.9), eyes: u > 0.5 ? "wide" : "closed", tail: u > 1.5 ? wag(t) : 10 }); smallCar(x, lerp(2400, 1900, ramp(u, 0, 1.2)), 700, 1); }), s: [["led", 0.6, -12]] },
  /* 52 */ { f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 900, lie: 1, chin: 1, eyes: "closed" }, extra: (x) => { ellipse(x, 1350, 860, 120, 40, "#e6e1d6"); for (let i = 0; i < 6; i++) circle(x, 1250 + rnd(i, 3) * 200, 780 + rnd(i, 4) * 80, 14, "#f6efe2"); crossOut(x, 1350, 820, 160, ramp(u, 0.6, 1.4)); } }) },
  /* 53 */ { f: (x, t, u, d) => hall(x, t, u, d, { dog: { x: 600 + 300 * Math.cos(u * 3), walk: t * 9, flip: Math.sin(u * 3) > 0 }, extra: (x) => crossOut(x, 760, 700, 240, ramp(u, 1.0, 1.8)) }) },
  /* 54 */ { f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 900, cy: 720, s0: 1.4 }, dog: { x: 900, flip: Math.sin(u * 4) > 0, head: 20, look: -0.8 } }) },
  /* 55 */ { f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 900, cy: 720, s0: 1.4 }, dog: { x: 900, lie: ramp(u, 0, 0.6), chin: ramp(u, 0.5, 1.2), eyes: u > 1 ? "closed" : "dot", ear: 0.3 } }) },
  /* 56 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 460, 220, 1000, 640, "#efe4cf", 10); rect(x, 480, 240, 960, 600, "#d8c3a2"); [[620, 420], [900, 640], [1150, 360]].forEach(([a, b]) => rect(x, a, b, 160, 120, "#c9b08b")); rect(x, 1400, 460, 40, 180, "#6e3f2a"); for (let i = 0; i < 14; i++) { const k = ramp(u, 0.2 + i * 0.08, 0.4 + i * 0.08, E.out); const near = i < 10; circle(x, near ? 1320 + rnd(i, 2) * 70 : 600 + rnd(i, 3) * 600, near ? 480 + rnd(i, 4) * 140 : 300 + rnd(i, 5) * 400, 16 * k, GOLD); } text(x, "FRONT DOOR", 1420, 690, { size: 26, weight: 800, fill: "#2b2f3a", align: "center" }); }) },
  /* 57 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 1200, cy: 620, s0: 1.3 }, dog: { x: 1100, lie: 1, chin: 1, ear: 0.4 } }), p: [["NOT RANDOM", 960, 230, "random", GOLD]] },
  /* 58 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 1300, s0: 1.15 }, set: { door: 0.6 }, dog: null, owner: (x) => owner(x, { x: 1420, opacity: 0.55 + 0.1 * Math.sin(u * 3), face: { look: -0.6 } }), extra: (x) => alpha(x, 0.3, () => rect(x, -400, -200, 2720, 1600, "#f4e2c0")) }) },
  /* 59 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 1200, cy: 620, s0: 1.3 }, dog: { x: 1000, lie: 1, ear: 0.6, look: 0.4 }, extra: (x) => { x.save(); x.setLineDash([14, 16]); x.strokeStyle = rgba(GOLD, 0.8); x.lineWidth = 6; x.beginPath(); x.moveTo(1420, 760); x.quadraticCurveTo(1280, 700 - 40 * ramp(u, 0, 1), 1150 + 40 * ramp(u, 0, 1, E.linear), 790); x.stroke(); x.restore(); } }) },
  /* 60 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 1100, cy: 600, s0: 1.2 }, set: { dim: 0.15 }, dog: { x: 1000, lie: 1, chin: 1, eyes: "closed" }, extra: (x) => dust(x, t, 1100, 650, 900, 500, 40, 5) }) },
  /* 61 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 1100, cy: 720, s0: 1.7, s1: 1.76 }, dog: { x: 1000, lie: 1, chin: 1, eyes: "closed", y: FLOOR + 3 * Math.sin(u * 2.2) } }) },
  /* 62 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { clockFace(x, 620, 520, 200, 3 + u * 3, (u * 360) % 60); at(x, 1300, 520, 0, 1, 1 - 0.25 * ramp(u, 0.4, 2.4), () => alpha(x, 1 - 0.5 * ramp(u, 0.4, 2.4), () => clockFace(x, 0, 0, 200, null, null, { face: "#f4e2c0" }))); }), p: [["YOU", 620, 820, 0.3, TEAL], ["YOUR DOG", 1300, 820, "time", GOLD]] },
  /* 63 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { sunDial(x, 960, 520, 230, ramp(u, 0, d, E.linear) * 0.5); }), p: [["SENSE OF TIME", 960, 170, "sense", TEAL], ["NOT A CLOCK", 960, 860, "clock", RED]] },
  /* 64 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { const items = ["BREAKFAST", "WALK", "NAP", "DINNER"]; x.save(); x.strokeStyle = rgba("#f6efe2", 0.2); x.lineWidth = 16; x.beginPath(); x.arc(960, 520, 260, 0, Math.PI * 2); x.stroke(); x.restore(); items.forEach((s, i) => { const a = (i / 4) * Math.PI * 2 - Math.PI / 2 + u * 0.3; pill(x, s, 960 + Math.cos(a) * 260, 520 + Math.sin(a) * 260, ramp(u, i * 0.4, i * 0.4 + 0.3), { accent: GOLD, size: 26 }); }); pup(x, t, { x: 900, y: 640, s: 0.6, sit: 1 }); }), p: [["DAILY RHYTHMS", 960, 160, "rhythms", TEAL]] },
  /* 65 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { clockFace(x, 960, 520, 220, 10, 10); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; const fall = ramp(u, 1.4 + i * 0.05, 2.4 + i * 0.05, E.in); alpha(x, 1 - fall, () => text(x, String(i === 0 ? 12 : i), 960 + Math.sin(a) * 160, 534 - Math.cos(a) * 160 + fall * 500, { size: 34, weight: 800, fill: "#2b2f3a", align: "center" })); } }), p: [["ROUTINE", 500, 400, "routine", GOLD], ["SCENT", 500, 520, "scent", GOLD]] },
  /* 66 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 980, 360, 560, 240, "#0b0e14", 20); const scr = u > 1.2; text(x, scr ? ["# H?", "? H#", "#?#", "?? ?"][Math.floor(u * 12) % 4] : "3 HOURS", 1260, 520, { size: 110, weight: 800, fill: "#ff5a4a", align: "center" }); pup(x, t, { x: 560, y: 880, s: 1, sit: 1, head: -16 * ramp(u, 0.6, 1.2) }); }) },
  /* 67 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 1000, cy: 620, s0: 1.3 }, dog: { x: 900, lie: 1, ear: 0.4 + 0.4 * Math.max(0, Math.sin(u * 5)), look: 0.3 }, extra: (x) => alpha(x, 0.18 * ramp(u, 0.5, 2), () => rect(x, -400, -200, 2720, 1600, "#6a7fb8")) }), p: [["SOMETHING FEELS DIFFERENT", 960, 230, "different", TEAL]] },
  /* 68 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 1000, cy: 620, s0: 1.3 }, set: { dim: 0.2 }, dog: { x: 900, lie: 1, chin: 1, ear: 0.4 }, extra: (x) => alpha(x, 0.3, () => path(x, `M ${700 - u * 60} 870 L ${1000 - u * 60} 870 L ${1200 - u * 60} 1080 L ${560 - u * 60} 1080 Z`, "#fff1d0")) }) },
  /* 69 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 960, s0: 1.05 }, dog: { x: 760, sit: 1, look: 0.4, ear: 0.7 }, scent: [960, 500, 1400, 500, ramp(u, 0, 1)] }), p: [["SCENT", 1450, 220, "scent", GOLD]] },
  /* 70 */ { f: (x, t, u, d) => close(x, t, u, d, { dog: { look: 0.5, ear: 0.7, eyes: "closed" }, scent: [1000, 480, 600, 300, 1] }), p: [["SMELL TIME", 1200, 280, "smell", GOLD]] },
  /* 71 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 0 }, dog: { x: 600, sit: 1, look: 0.3 }, scent: [960, 500, 1800, 700, 1] }), p: [["STRONGEST", 1450, 220, "strongest", GOLD]] },
  /* 72 */ { f: (x, t, u, d) => hall(x, t, u, d, { dog: { x: 600, lie: 1 }, set: { dim: 0.25 * ramp(u, 0, d) }, scent: [960, 500, 1800, 700, 1 - 0.7 * ramp(u, 0, d, E.linear)], extra: (x) => alpha(x, 0.3, () => path(x, `M ${1100 - u * 120} 870 L ${1400 - u * 120} 870 L ${1500 - u * 120} 1080 L ${980 - u * 120} 1080 Z`, "#fff1d0")) }), p: [["FADES", 1450, 220, "fades", TEAL]] },
  /* 73 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 880, 200, 160, 620, rgba("#f6efe2", 0.15), 30); const v = lerp(0.9, 0.36, ramp(u, 0, d * 0.9)); rect(x, 900, 220 + 580 * (1 - v), 120, 580 * v, GOLD, 22); line(x, 840, 220 + 580 * 0.65, 1080, 220 + 580 * 0.65, 6, RED, "butt"); text(x, "YOUR SCENT", 960, 880, { size: 34, weight: 800, fill: "#f6efe2", align: "center" }); }) },
  /* 74 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 1100, s0: 1.15 }, set: { dim: 0.25 }, dog: { x: 950, lie: 1 - ramp(u, 0.6, 1.3), ear: 1, look: 0.2, tail: u > 1.3 ? wag(t, 0.6) : 10 }, scent: [1100, 450, 1200, 400, 0.25] }), p: [["HOME TIME", 1450, 220, "home", GOLD]] },
  /* 75 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 1100, s0: 1.18 }, set: { dim: 0.2 }, dog: { x: 980, ear: 1, happy: true, tail: wag(t, 0.8) } }) },
  /* 76 */ { f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d) } }, (x) => { voidBg(x, "#3a2f28", 760, 560); rect(x, 300, 640, 900, 24, "#5a432d"); for (let i = 0; i < 6; i++) rect(x, 380 + i * 50, 500 - (i % 3) * 20, 40, 140 + (i % 3) * 20, ["#2f6b55", "#d23b45", "#2f4b6e"][i % 3], 4); scholar(x, { x: 860, y: 920, s: 0.75, hat: false, look: 0.5, outfit: { hoodie: "#4a3b5e", dark: "#3a2e4b", shade: "#30263d", strings: "#4a3b5e" } }); }), p: [["DR. ALEXANDRA HOROWITZ", 1400, 420, "alexandra", GOLD], ["CANINE COGNITION", 1400, 520, "canine", TEAL]] },
  /* 77 */ { f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d) } }, (x) => { voidBg(x, "#3a2f28", 760, 560); rect(x, 300, 640, 900, 24, "#5a432d"); scholar(x, { x: 860, y: 920, s: 0.75, hat: false, look: 0.5, outfit: { hoodie: "#4a3b5e", dark: "#3a2e4b", shade: "#30263d", strings: "#4a3b5e" } }); scent(x, t, 1350, 450, 400, 300, ramp(u, 0.5, 1.5)); }), p: [["DOGS CAN SMELL TIME", 1400, 760, "smell", GOLD]] },
  /* 78 */ { f: (x, t, u, d) => hall(x, t, u, d, { dog: { x: 600, lie: 1, look: 0.2 }, scent: [960, 500, 1800, 700, 1 - 0.8 * Math.floor(ramp(u, 0, d, E.linear) * 4) / 4] }) },
  /* 79 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { scent(x, t, 960, 520, 520, 520, 0.9); clockFace(x, 960, 520, 220, 9, 0, { face: rgba("#f4e2c0", 0.25), rim: rgba(GOLD, 0.6) }); }), p: [["YOUR SCENT = THEIR CLOCK", 960, 880, "clock", GOLD]] },
  /* 80 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { scent(x, t, 960, 520, 520, 520, 0.9 - 0.7 * ramp(u, 0, d)); clockFace(x, 960, 520, 220, 9 + u * 1.5, (u * 1080) % 60, { face: rgba("#f4e2c0", 0.25), rim: rgba(GOLD, 0.6) }); }), p: [["TIME PASSES", 960, 880, "passes", TEAL]] },
  /* 81 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: ramp(u, 0.6, 1.2) }, dog: { x: 600, ear: 1, eyes: "wide", tail: wag(t) }, scent: [1300, 520, 700, 600, ramp(u, 1, 1.6)], owner: (x) => walker(x, t, { x: lerp(1500, 1280, ramp(u, 1, d)), flip: true, opacity: ramp(u, 0.9, 1.2) }) }), s: [["door", 0.6, -14]] },
  /* 82 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { scent(x, t, 960, 520, 520, 520, 1); clockFace(x, 960, 520, 220, lerp(1, 0, ramp(u, 0, 0.5)) * 3 + 12, lerp(40, 0, ramp(u, 0, 0.5)), { face: rgba("#f4e2c0", 0.25), rim: rgba(GOLD, 0.9) }); glow(x, 960, 520, 360, "#fff1d6", 0.5 * (1 - ramp(u, 0.5, 1.2))); }), p: [["RESET", 960, 880, "resets", GOLD]], s: [["chip-seat", 0.5, -8]] },
  /* 83 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { ring(x, 960, 500, 210, ramp(u, 0, d, E.linear)); text(x, "⏱", 960, 540, { size: 80, weight: 800, fill: "#f6efe2", align: "center" }); }), p: [["DURATION MATTERS", 960, 860, "duration", GOLD]] },
  /* 84 */ { f: (x, t, u, d) => mapShot(x, t, u, d, { lon: 16, lat: 60, k: 22 }, 17.6, 59.8), p: [["SWEDEN", 1180, 360, "sweden", GOLD]] },
  /* 85 */ { f: (x, t, u, d) => layer(x, {}, (x) => { voidBg(x, "#26324f"); [[560, 0.35], [1360, 1]].forEach(([cx, big], i) => { rect(x, cx - 330, 260, 660, 640, "#d8c3a2", 10); rect(x, cx - 330, 820, 660, 80, "#8a6440"); rect(x, cx + 130, 380, 150, 440, "#fff3d6"); owner(x, { x: cx + 150, y: 820, s: 0.62, rim: null, flip: true }); dog(x, { x: cx - 90, y: 820, s: 0.65, jump: i ? 0.8 + 0.2 * Math.sin(u * 10) : 0, tail: wag(t, big), eyes: i ? "happy" : "dot", mouth: i ? "pant" : "closed" }); }); }), p: [["TWO HOURS", 1360, 200, "two", GOLD]] },
  /* 86 */ { f: (x, t, u, d) => layer(x, {}, (x) => { voidBg(x, "#26324f"); [[560, 0.35], [1360, 1]].forEach(([cx, big], i) => { rect(x, cx - 330, 260, 660, 640, "#d8c3a2", 10); rect(x, cx - 330, 820, 660, 80, "#8a6440"); rect(x, cx + 130, 380, 150, 440, "#fff3d6"); owner(x, { x: cx + 150, y: 820, s: 0.62, rim: null, flip: true }); dog(x, { x: cx - 90, y: 820, s: 0.65, jump: i ? 0.8 + 0.2 * Math.sin(u * 10) : 0, tail: wag(t, big), eyes: i ? "happy" : "dot", mouth: i ? "pant" : "closed" }); }); pill(x, "TWO HOURS", 1360, 200, 1, { accent: GOLD, size: 34 }); }), p: [["30 MINUTES", 560, 200, "30", TEAL]] },
  /* 87 */ { f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1, 1.04) } }, (x) => { voidBg(x, "#26324f"); [[560, 0.35], [1360, 1]].forEach(([cx, big], i) => { rect(x, cx - 330, 260, 660, 640, "#d8c3a2", 10); rect(x, cx - 330, 820, 660, 80, "#8a6440"); rect(x, cx + 130, 380, 150, 440, "#fff3d6"); owner(x, { x: cx + 150, y: 820, s: 0.62, rim: null, flip: true }); dog(x, { x: cx - 90, y: 820, s: 0.65, jump: i ? 0.8 + 0.2 * Math.sin(u * 10) : 0, tail: wag(t, big), eyes: i ? "happy" : "dot", mouth: i ? "pant" : "closed" }); }); pill(x, "30 MINUTES", 560, 200, 1, { accent: TEAL, size: 34 }); pill(x, "TWO HOURS", 1360, 200, 1, { accent: GOLD, size: 34 }); }) },
  /* 88 */ { f: (x, t, u, d) => { const k = ramp(u, 1.6, 1.9); hall(x, t, u, d, { set: { door: k }, dog: k > 0 ? { x: 700, jump: k, happy: true, tail: wag(t), eyes: "happy", mouth: "pant", ear: 1 } : { x: 700, sit: 1, ear: 0.3, tail: 0 } }); }, s: [["door", 1.6, -14]] },
  /* 89 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 700, s0: 1.2 }, dog: { x: 400 + u * 60, walk: t * 4, ear: 0.2, eyes: "sad", tail: -5 }, extra: (x) => at(x, 380 + u * 60, 640, -8, 1, 1, () => { rect(x, -80, -60, 170, 130, "#4a4f5c", 24); text(x, "ABSENCE", 5, 18, { size: 28, weight: 800, fill: "#f6efe2", align: "center" }); }) }) },
  /* 90 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 1 }, cam: { cx: 1000, s0: 1.1 }, dog: { x: 800, ear: 1, eyes: "happy", tail: wag(t), happy: true }, owner: (x) => owner(x, { x: 1350, flip: true }), extra: (x) => { const k = ramp(u, 0.6, 1.4, E.in); at(x, 780, 640 + k * 230, -8 + k * 30, 1, 1, () => { rect(x, -80, -60, 170, 130, "#4a4f5c", 24); text(x, "ABSENCE", 5, 18, { size: 28, weight: 800, fill: "#f6efe2", align: "center" }); }); } }), s: [["thud", 1.4, -12]] },
  /* 91 */ { f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d) } }, (x) => { x.fillStyle = linGrad(x, 0, 0, 0, 800, [[0, "#f0a66a"], [1, "#f6d3a0"]]); x.fillRect(-200, -200, W + 400, 1000); rect(x, 300, 300, 900, 560, "#d8c3a2"); path(x, "M 260 300 L 750 80 L 1240 300 Z", "#8a4a3a"); rect(x, 900, 520, 160, 340, "#6e3f2a"); rect(x, -200, 860, W + 400, 400, "#5d6b4f"); smallCar(x, lerp(2100, 1450, ramp(u, 0, 1.6, E.out)), 900, 1.2); }), s: [["honk", 0.1, -18]] },
  /* 92 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: ramp(u, 0, 0.5) }, dog: { x: 900, ear: 1, eyes: "happy", tail: wag(t), happy: true }, owner: (x) => owner(x, { x: 1380, flip: true }) }), s: [["door", 0.0, -14]] },
  /* 93 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 1 }, dog: { x: 900 + 140 * Math.sin(u * 5), flip: Math.cos(u * 5) < 0, walk: t * 14, tail: wag(t), eyes: "happy", mouth: "pant", ear: 1 }, owner: (x) => owner(x, { x: 1380, flip: true, face: { mouth: "grin" } }) }), p: [["THE SPINNING", 500, 230, "spinning", GOLD], ["THE TAIL", 500, 330, "tail", GOLD]] },
  /* 94 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 1 }, cam: { cx: 1150, cy: 520, s0: 1.4 }, dog: { x: 1050, jump: 0.8 + 0.2 * Math.sin(u * 12), tail: wag(t), eyes: "happy", mouth: "pant", ear: 1 }, owner: (x) => owner(x, { x: 1330, flip: true, face: { mouth: "grin", eyes: "happy" } }) }), p: [["THE JUMPING", 600, 230, "jumping", GOLD], ["THE LICKING", 600, 330, "licking", GOLD]] },
  /* 95 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 1 }, dog: { x: 900, jump: 0.9, tail: wag(t), eyes: "happy", mouth: "pant" }, owner: (x) => owner(x, { x: 1330, flip: true, face: { mouth: "grin" } }) }), p: [["EXCITEMENT", 960, 230, "excitement", GOLD]] },
  /* 96 */ { f: (x, t, u, d) => close(x, t, u, d, { dog: { eyes: "happy", mouth: "smile", head: 8 * Math.sin(u * 8) } }), p: [["YES", 1180, 300, "is", TEAL]] },
  /* 97 */ { f: (x, t, u, d) => close(x, t, u, d, { cam: { cx: 760, cy: 640, s0: 2.1, s1: 3.2 }, dog: { eyes: "happy" }, extra: (x) => glow(x, 720, 720, 200, GOLD, 0.6 * ramp(u, 0.5, 2.5)) }), s: [["swell", 0.8, -14]] },
  /* 98 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 1 }, dog: { x: 800, eyes: "happy", tail: wag(t), happy: true }, owner: (x) => owner(x, { x: 1120, flip: true, pose: KNEEL }), extra: (x) => particles(x, t, 820, 650, 300, 400, ramp(u, 0.5, 1.5)) }), p: [["OXYTOCIN", 1450, 230, "oxytocin", GOLD]], s: [["shimmer", 0.6, -14]] },
  /* 99 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { scholar(x, { x: 960, y: 900, s: 0.85, hat: false, hair: "bun", outfit: { hoodie: "#c76b8a", dark: "#a5566f", shade: "#8a465c", strings: "#c76b8a" }, pose: pose({ armL: [30, 70], armR: [-30, -70] }) }); ellipse(x, 945, 590, 64, 40, "#f6efe2"); circle(x, 1000, 570, 28, "#f6efe2"); particles(x, t, 960, 500, 400, 500, ramp(u, 0.6, 1.6)); }, "#3a2f40"), p: [["BONDING HORMONE", 1450, 260, "bonding", GOLD]] },
  /* 100 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { scholar(x, { x: 960, y: 900, s: 0.85, hat: false, hair: "bun", outfit: { hoodie: "#c76b8a", dark: "#a5566f", shade: "#8a465c", strings: "#c76b8a" }, pose: pose({ armL: [30, 70], armR: [-30, -70] }) }); ellipse(x, 945, 590, 64, 40, "#f6efe2"); circle(x, 1000, 570, 28, "#f6efe2"); glow(x, 980, 470, 260, GOLD, 0.35 + 0.15 * Math.sin(u * 4)); particles(x, t, 960, 500, 400, 500, 1); }, "#3a2f40") },
  /* 101 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { circle(x, 820, 520, 150, GOLD); circle(x, 770, 480, 18, "#3a2412"); circle(x, 870, 480, 18, "#3a2412"); x.save(); x.strokeStyle = "#3a2412"; x.lineWidth = 14; x.lineCap = "round"; x.beginPath(); x.arc(820, 540, 70, 0.3, Math.PI - 0.3); x.stroke(); x.restore(); const k = ramp(u, 0.6, 1.0, E.out); alpha(x, k, () => text(x, "+", 1120, 580, { size: 220, weight: 800, fill: GOLD, align: "center" })); }), p: [["NOT JUST HAPPINESS", 960, 860, "happiness", TEAL]] },
  /* 102 */ { f: (x, t, u, d) => mind(x, t, u, d, (x) => { const k = ramp(u, 0.4, 0.7); circle(x, 960, 500 + 12 * k * (1 - ramp(u, 0.7, 1)), 90, "#d23b45"); circle(x, 960, 488 + 12 * k * (1 - ramp(u, 0.7, 1)), 90, "#ff6a5a"); glow(x, 960, 500, 300, "#fff1d6", 0.6 * ramp(u, 0.7, 0.9) * (1 - ramp(u, 1, 1.8))); }), p: [["BIOLOGICAL RESET", 960, 880, "reset", GOLD]], s: [["chip-seat", 0.7, -8]] },
  /* 103 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => gauge(x, 960, 620, 260, lerp(0.9, 0.02, ramp(u, 0.2, 1.8)), lerp(1, 0, ramp(u, 0.2, 1.8)) > 0.5 ? RED : TEAL, "THREAT")), p: [["THE THREAT IS OVER", 960, 200, "over", TEAL]], s: [["thermo", 0.2, -12]] },
  /* 104 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 1, dim: 0.35 * (1 - ramp(u, 0, 1.2)) }, dog: { x: 800, sit: 1, eyes: "happy", tail: wag(t) }, owner: (x) => owner(x, { x: 1150, flip: true }), extra: (x) => glow(x, 960, 600, 800, "#fff1d0", 0.3 * ramp(u, 0.2, 1.2)) }), p: [["SAFE AGAIN", 1500, 220, "safe", TEAL]] },
  /* 105 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 900, cy: 520, s0: 1.4 }, dog: { x: 700, sit: 1, look: 1, eyes: "wet", tail: wag(t, 0.6) }, owner: (x) => owner(x, { x: 1080, flip: true, face: { look: 0.6 } }) }) },
  /* 106 */ { f: (x, t, u, d) => mapShot(x, t, u, d, { lon: 138, lat: 36, k: 16 }, 139.4, 35.6), p: [["JAPAN", 1180, 360, "japan", GOLD]] },
  /* 107 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { mini(x, 560, 860, 0.5); mini(x, 1360, 860, 0.5, { outfit: { hoodie: "#8b9096", dark: "#6e7276", shade: "#5a5e62", strings: "#e8eef8" }, face: { eyes: "dot", mouth: "flat" } }); text(x, "OWNER", 560, 940, { size: 30, weight: 800, fill: "#f6efe2", align: "center" }); text(x, "FAMILIAR PERSON", 1360, 940, { size: 30, weight: 800, fill: "#f6efe2", align: "center" }); [[760, 1], [1560, 0.4]].forEach(([mx, v]) => { rect(x, mx - 30, 240, 60, 380, rgba("#f6efe2", 0.15), 30); const h = 380 * v * ramp(u, 0.6, 2.2); rect(x, mx - 30, 620 - h, 60, h, ICE, 30); }); }), p: [["MORE TEARS", 960, 190, "tears", ICE]] },
  /* 108 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { at(x, 960, 500, 0, 2.2, 2.2, () => path(x, "M 0 -80 Q 60 0 0 40 Q -60 0 0 -80 Z", ICE)); particles(x, t, 960, 520, 500, 500, 0.6); }), p: [["OXYTOCIN", 960, 820, "oxytocin", GOLD]] },
  /* 109 */ { f: (x, t, u, d) => close(x, t, u, d, { dog: { look: 0.8, eyes: "wet" } }) },
  /* 110 */ { f: (x, t, u, d) => close(x, t, u, d, { cam: { s0: 2.4, s1: 2.5 }, dog: { look: 0.8, eyes: "wet", tear: ramp(u, 0.3, 2.2, E.linear) } }) },
  /* 111 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { pill(x, "PAIN", 960, 520, 1, { accent: RED, size: 60 }); crossOut(x, 960, 520, 150, ramp(u, 0.2, 0.8)); }) },
  /* 112 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { const k = ramp(u, 1.4, 2.0); alpha(x, 1 - k, () => pill(x, "RELIEF", 960, 520, ramp(u, 0, 0.3), { accent: TEAL, size: 72 })); alpha(x, k, () => { ring(x, 960, 500, 200, ramp(u, 2, d, E.linear), GOLD); }); }), p: [["THAT FIRST MINUTE", 960, 860, "minute", GOLD]] },
  /* 113 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 1 }, dog: { x: 760, ear: 1, tail: wag(t), eyes: "wide" }, owner: (x) => owner(x, { x: 1320, flip: true, face: { look: 0.6, mouth: "flat" }, pose: pose({ armR: [40, -30] }) }) }) },
  /* 114 */ { f: (x, t, u, d) => monitor(x, t, u, d, (x) => { hallway(x, t, { door: 1 }); pup(x, t, { x: 900, sit: 1 }); }), p: [["ONE STUDY", 470, 240, "study", TEAL]] },
  /* 115 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 1 }, dog: { x: lerp(500, 1000, ramp(u, 0.4, 1.8)), walk: t * 12, ear: 1, tail: wag(t), eyes: "happy" }, owner: (x) => walker(x, t, { x: lerp(1500, 1300, ramp(u, 0, 1)), flip: true }), extra: (x) => alpha(x, ramp(u, 0.6, 1), () => text(x, "↑", 1600, 560, { size: 160, weight: 800, fill: GOLD, align: "center" })) }), p: [["OXYTOCIN", 1600, 230, "oxytocin", GOLD], ["SEEKS CONTACT", 600, 230, "contact", TEAL]] },
  /* 116 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 1 }, cam: { cx: 1050, cy: 600, s0: 1.3 }, dog: { x: 900, sit: 1, eyes: "happy", tail: wag(t) }, owner: (x) => owner(x, { x: 1220, flip: true, pose: KNEEL }) }), p: [["PHYSICAL CONTACT", 1050, 230, "physical", GOLD]] },
  /* 117 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { const k = ramp(u, 0.2, 2.4, E.linear); x.save(); x.lineCap = "round"; x.lineWidth = 12; x.strokeStyle = GOLD; x.beginPath(); x.moveTo(460, 620); x.bezierCurveTo(700, 380, 1000, 360, 460 + 1000 * k, 360); x.stroke(); x.strokeStyle = RED; x.beginPath(); x.moveTo(460, 360); x.bezierCurveTo(700, 400, 1000, 640, 460 + 1000 * k, 680); x.stroke(); x.restore(); text(x, "OXYTOCIN", 1500, 370, { size: 34, weight: 800, fill: GOLD }); text(x, "STRESS", 1500, 690, { size: 34, weight: 800, fill: RED }); }), s: [["shimmer", 0.2, -14]] },
  /* 118 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 1 }, dog: { x: 800, ear: 1, tail: wag(t), eyes: "happy" }, owner: (x) => owner(x, { x: 1350, flip: true }), extra: (x) => { rect(x, 660, 220, 600, 30, rgba("#0b0e14", 0.4), 15); rect(x, 660, 220, 300 * ramp(u, 0, 1.4), 30, GOLD, 15); } }) },
  /* 119 */ { f: (x, t, u, d) => close(x, t, u, d, { dog: { eyes: "closed", mouth: "smile", head: -8 }, extra: (x) => { const k = ramp(u, 0, 0.8, E.out); line(x, 1420, 640, lerp(1300, 880, k), lerp(600, 505, k), 30, C.ink); } }) },
  /* 120 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 960, cy: 620, s0: 1.4 }, dog: { x: 800, sit: 1, eyes: "happy", tail: wag(t) }, owner: (x) => owner(x, { x: 1100, flip: true, pose: KNEEL }) }), p: [["KNEEL DOWN", 1450, 230, "kneeling", TEAL]] },
  /* 121 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 960, cy: 620, s0: 1.4 }, dog: { x: 800, sit: 1, eyes: "happy", tail: wag(t) }, owner: (x) => owner(x, { x: 1100, flip: true, face: { mouth: "chatter" }, pose: KNEEL }), extra: (x) => { rect(x, 660, 220, 600, 30, rgba("#0b0e14", 0.4), 15); rect(x, 660, 220, lerp(300, 600, ramp(u, 0, 1.6)), 30, GOLD, 15); } }), p: [["COMPLETE", 1500, 300, "completes", GOLD]], s: [["signal", 1.7, -16]] },
  /* 122 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 1 }, dog: { x: 800 + 140 * Math.sin(u * 5), flip: Math.cos(u * 5) < 0, walk: t * 14, tail: wag(t), eyes: "happy", mouth: "pant" }, owner: (x) => { owner(x, { x: 1250, flip: true, face: { mouth: "flat" }, pose: pose({ armR: [130, -60], armL: [-120, 40] }) }); rect(x, 1330, 300, 110, 84, "#5a432d", 12); } }) },
  /* 123 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 1050, cy: 520, s0: 1.4 }, dog: { x: 820, sit: 1, look: 0.8, ear: 0.6, tail: 10 }, owner: (x) => { owner(x, { x: 1200, flip: true, face: { look: -0.6 }, pose: pose({ armR: [150, -150] }) }); glowPhone(x, 1160, 330, 0.6); } }) },
  /* 124 */ { f: (x, t, u, d) => close(x, t, u, d, { dog: { look: 0.8, ear: 0.6 } }), p: [["NOT DRAMA", 1180, 300, "dramatic", TEAL]] },
  /* 125 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 900, cy: 600, s0: 1.4 }, dog: { x: 820, sit: 1, look: 1, ear: 0.8, eyes: "wide" } }), p: [["ASKING", 1350, 230, "asking", GOLD]] },
  /* 126 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { pup(x, t, { x: 560, y: 880, s: 1, sit: 1, eyes: "closed", mouth: "smile" }); gauge(x, 1300, 600, 200, lerp(0.85, 0.3, ramp(u, 0.3, 2.2)), TEAL, "BASELINE"); }), s: [["thermo", 0.3, -12]] },
  /* 127 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 960, cy: 560, s0: 1, s1: 0.55 }, dog: { x: 700, sit: 1 } }) },
  /* 128 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { pup(x, t, { x: 900, y: 860, s: 1, sit: 1, head: 6 * Math.sin(u) }); ["MORNING", "THE DOOR", "EVENING"].forEach((s, i) => { const a = u * 0.4 + i * 2.1; pill(x, s, 960 + Math.cos(a) * 520, 460 + Math.sin(a) * 200, ramp(u, i * 0.4, i * 0.4 + 0.3), { accent: [GOLD, TEAL, ICE][i], size: 28 }); }); }) },
  /* 129 */ { f: (x, t, u, d) => { const c = Math.floor(u * 3); hall(x, t, u, d, { set: { door: c % 2 ? 1 : 0 }, dog: { x: 600, sit: 1, head: c % 2 ? 10 : -10, ear: c % 2 ? 1 : 0.3, tail: c % 2 ? wag(t) : 0 }, owner: (x) => owner(x, { x: c % 2 ? 1250 : 1420, flip: c % 2 === 1, opacity: c % 2 ? 1 : 0.5 }) }); } },
  /* 130 */ { f: (x, t, u, d) => layer(x, {}, (x) => { voidBg(x, "#26324f"); [[560, 0.4, "SHORT"], [1360, 1, "LONGER"]].forEach(([cx, big, lb]) => { dog(x, { x: cx - 60, y: 820, s: 0.5 + 0.35 * big * ramp(u, 0.3, 1.2), jump: big > 0.5 ? 0.6 + 0.3 * Math.sin(u * 10) : 0, tail: wag(t, big), eyes: big > 0.5 ? "happy" : "dot", rim: WARM }); text(x, lb, cx, 920, { size: 32, weight: 800, fill: "#f6efe2", align: "center", track: 0.08 }); }); }), p: [["LONGER SEPARATION → BIGGER REACTION", 960, 200, "longer", GOLD]] },
  /* 131 */ { f: (x, t, u, d) => living(x, t, u, d, { set: { eve: 1 }, cam: { cx: 900, cy: 720, s0: 1.3 }, dog: { x: 900, lie: 1, chin: 1, eyes: "closed" }, extra: (x) => { alpha(x, 0.55, () => rect(x, -400, -200, 2720, 1600, "#0c1222")); glow(x, 1040, 790, 140, GOLD, 0.4 + 0.2 * Math.sin(u * 2)); } }) },
  /* 132 */ { f: (x, t, u, d) => mind(x, t, u, d, (x) => { x.save(); x.beginPath(); x.ellipse(910, 520, 170, 120, 0, 0, Math.PI * 2); x.clip(); at(x, 910 - 170, 520 - 120, 0, 340 / 1920, 240 / 1080, () => { hallway(x, t, { door: ramp(u, 0.4, 1.4) }); walker(x, t, { x: lerp(1100, 1500, ramp(u, 0.4, 2.2)) }); }); x.restore(); }) },
  /* 133 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { const kk = ramp(u, 0.4, 1.8, E.in); alpha(x, 1 - kk, () => { rect(x, 460, 640 + kk * 300, 1000, 12, rgba("#f6efe2", 0.5), 6); for (let i = 0; i < 6; i++) rect(x, 460 + i * 196, 624 + kk * 300, 8, 44, rgba("#f6efe2", 0.5)); at(x, 1500, 380 + kk * 400, kk * 25, 1, 1, () => { rect(x, -90, -90, 180, 170, "#f6efe2", 10); rect(x, -90, -90, 180, 44, RED, 10); }); }); pup(x, t, { x: 380, y: 900, s: 0.9, sit: 1, head: -10 * ramp(u, 1, 1.6) }); ["WORDS", "TIMELINES"].forEach((s, i) => { const k = ramp(u, 0.6 + i * 0.3, 1.6 + i * 0.3, E.in); alpha(x, 1 - k, () => pill(x, s, 760 + i * 400, 500 + k * 400, 1, { accent: RED, size: 44 })); }); }) },
  /* 134 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { scent(x, t, 700, 520, 500, 400, 1); x.save(); x.strokeStyle = rgba(TEAL, 0.8); x.lineWidth = 16; x.beginPath(); x.arc(1300, 520, 170, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ramp(u, 0.6, 2)); x.stroke(); x.restore(); }), p: [["SCENT", 700, 820, "scent", GOLD], ["RHYTHM", 1300, 820, "rhythm", TEAL]] },
  /* 135 */ { f: (x, t, u, d) => mind(x, t, u, d, (x) => { heart(x, 910, 520, 1.4 + 0.1 * Math.sin(u * 4), rgba("#ff8a7a", 0.9)); glow(x, 910, 500, 300, "#ff8a7a", 0.35); }, 1), p: [["DEEP EMOTIONAL MEMORY", 960, 880, "memory", GOLD]] },
  /* 136 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 600, cy: 560, s0: 1.3 }, dog: { x: 800, sit: 1, flip: true, look: 0.2, ear: 0.8 } }) },
  /* 137 */ { f: (x, t, u, d) => hall(x, t, u, d, { dog: { x: 700, lie: 1, look: 0.3 }, scent: [1100, 450, 1400, 600, 0.9 - 0.7 * ramp(u, 0, d, E.linear)] }) },
  /* 138 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 1150, cy: 640, s0: 1.35 }, dog: { x: 1050, lie: 1, chin: 1, ear: 0.4 } }) },
  /* 139 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { pup(x, t, { x: 560, y: 880, s: 1, lie: 1, ear: 0.5 }); gauge(x, 1300, 600, 200, 0.45 + 0.03 * Math.sin(u * 7), GOLD, "LOW-LEVEL ALERT"); }) },
  /* 140 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: ramp(u, 0.3, 0.9) }, dog: { x: 760, lie: 1 - ramp(u, 0.6, 1.2), ear: 1, tail: wag(t) }, extra: (x) => alpha(x, 1 - ramp(u, 0.9, 1.6), () => gauge(x, 400, 300, 110, 0.45, GOLD)) }), s: [["door", 0.3, -14]] },
  /* 141 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 1 }, dog: { x: 900, jump: 0.8 + 0.2 * Math.sin(u * 10), tail: wag(t), eyes: "happy", mouth: "pant" }, owner: (x) => owner(x, { x: 1300, flip: true, face: { mouth: "grin", eyes: "happy" } }) }), p: [["NOT A PERFORMANCE", 960, 220, "performance", GOLD]] },
  /* 142 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 1 }, cam: { cx: 1050, cy: 560, s0: 1.3 }, dog: { x: 950, jump: 0.85, tail: wag(t), eyes: "happy", mouth: "pant" }, owner: (x) => owner(x, { x: 1280, flip: true, face: { mouth: "grin" } }) }), p: [["WAG MORE", 520, 260, "wag", GOLD], ["LICK MORE", 520, 360, "lick", GOLD]] },
  /* 143 */ { f: (x, t, u, d) => layer(x, {}, (x) => { voidBg(x, "#26324f"); dog(x, { x: 960, y: 860, s: 0.6 + 0.4 * ramp(u, 0.3, d, E.linear), jump: 0.7, tail: wag(t), eyes: "happy", mouth: "pant", rim: WARM }); ring(x, 1550, 300, 90, ramp(u, 0, d, E.linear), rgba("#f6efe2", 0.8)); }), p: [["MORE CONTACT", 960, 200, "contact", TEAL]] },
  /* 144 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 1 }, dog: { x: 950, jump: 0.85 + 0.1 * Math.sin(u * 10), tail: wag(t), eyes: "happy", mouth: "pant" }, owner: (x) => owner(x, { x: 1250, flip: true, face: { mouth: "grin", eyes: "happy" } }) }), p: [["REAL", 960, 220, "real", GOLD]] },
  /* 145 */ { f: (x, t, u, d) => layer(x, {}, (x) => { voidBg(x, "#26324f"); dog(x, { x: 900, y: 860, s: 0.5 + 0.5 * ramp(u, 0, d, E.linear), jump: 0.8, tail: wag(t), eyes: "happy", mouth: "pant", rim: WARM }); ring(x, 1550, 300, 90, ramp(u, 0, d, E.linear), GOLD); text(x, "GONE", 1550, 314, { size: 30, weight: 800, fill: "#f6efe2", align: "center" }); }) },
  /* 146 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: ramp(u, 1.6, 2.4) }, dog: { x: 600, ear: 1, eyes: "wide", tail: 0, mouth: "pant" }, owner: (x) => owner(x, { x: 1250, flip: false, pose: pose({ armR: [70, -20] }) }) }), s: [["dawn", 0.1, -12]] },
  /* 147 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 1 }, dog: { x: 800, ear: 1, tail: wag(t), eyes: "happy" }, owner: (x) => owner(x, { x: 1300, flip: true, face: { look: 0.5 } }), extra: (x) => glow(x, 1100, 600, 700, "#ffd9a6", 0.3) }) },
  /* 148 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 960, cy: 640, s0: 1.4 }, dog: { x: 780, sit: 1, eyes: "happy", tail: wag(t) }, owner: (x) => owner(x, { x: 1100, flip: true, pose: (() => { const k = ramp(u, 0, 0.9); return pose({ bob: 140 * k, lean: 10 * k, legL: [85 * k, -90 * k], legR: [5 * k, -85 * k], armR: [62 * k, 14 * k], armL: [48 * k, 22 * k] }); })() }) }), p: [["GET DOWN TO THEIR LEVEL", 560, 230, "get", GOLD]] },
  /* 149 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 960, cy: 640, s0: 1.5 }, dog: { x: 780, sit: 1, eyes: "closed", mouth: "smile", tail: wag(t) }, owner: (x) => owner(x, { x: 1100, flip: true, pose: KNEEL }) }), p: [["HANDS ON THEM", 540, 230, "put", GOLD]] },
  /* 150 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 960, cy: 640, s0: 1.5 }, dog: { x: 780, sit: 1, eyes: "happy", look: 0.4, tail: wag(t) }, owner: (x) => owner(x, { x: 1100, flip: true, face: { mouth: "chatter" }, pose: KNEEL }), extra: (x) => bubble(x, 1260, 450, 260, 150, ramp(u, 0.1, 0.4), () => heart(x, 0, 10, 0.8, "#e34a4a")) }), p: [["SAY THEIR NAME", 520, 230, "say", GOLD]] },
  /* 151 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 960, cy: 600, s0: 1.3 }, dog: { x: 780, sit: 1, eyes: "happy", tail: wag(t) }, owner: (x) => owner(x, { x: 1100, flip: true, pose: KNEEL }), extra: (x) => { ring(x, 1500, 330, 110, ramp(u, 0.5, d, E.linear), GOLD); } }), p: [["30 SECONDS", 1500, 520, "seconds", GOLD]] },
  /* 152 */ { f: (x, t, u, d) => living(x, t, u, d, { set: { eve: 1 }, dog: { x: 500, sit: 1, eyes: "happy" }, owner: (x) => owner(x, { x: 820, flip: true, pose: KNEEL }), extra: (x) => { alpha(x, 0.6, () => { rect(x, 1250, 560, 360, 220, "#16181d", 10); rect(x, 1270, 580, 320, 180, "#3a4f78", 4); }); } }) },
  /* 153 */ { f: (x, t, u, d) => close(x, t, u, d, { dog: { eyes: "happy", mouth: "smile" } }), p: [["NOT INDULGING", 1180, 300, "indulging", TEAL]] },
  /* 154 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 960, cy: 600, s0: 1.3 }, dog: { x: 780, sit: 1, eyes: "happy", tail: wag(t), look: 0.4 }, owner: (x) => owner(x, { x: 1100, flip: true, pose: KNEEL }), extra: (x) => { bubble(x, 650, 330, 220, 130, ramp(u, 0.2, 0.5), () => heart(x, 0, 10, 0.6, "#e34a4a")); bubble(x, 1300, 340, 220, 130, ramp(u, 1.2, 1.5), () => heart(x, 0, 10, 0.6, "#e34a4a")); } }), p: [["FINISHING THE CONVERSATION", 960, 180, "conversation", GOLD]] },
  /* 155 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { dim: 0.35, outside: "#f0a66a" }, cam: { cx: 1250, cy: 620, s0: 1.3 }, dog: { x: 1120, lie: 1, chin: 1, ear: 0.5 } }), p: [["THEY'VE BEEN WAITING", 960, 220, "waiting", GOLD]] },
  /* 156 */ { f: (x, t, u, d) => hall(x, t, u, d, { set: { door: 1, outside: "#f0a66a" }, cam: { cx: 960, cy: 600, s0: 1.35, s1: 1.0 }, dog: { x: 820, sit: 1, eyes: "closed", mouth: "smile", tail: wag(t, 0.5), head: -10 }, owner: (x) => owner(x, { x: 1140, flip: true, pose: KNEEL }), extra: (x) => glow(x, 940, 640, 500, "#ffd9a6", 0.25) }), s: [["signal", 2.9, -14]] },
];

// ── timing: shot i runs from T[i] to T[i+1] ──────────────────────────────────────────────────────────────────────
const END = SECONDS;
const wordTime = (i, key) => {
  const a = T[i], b = i + 1 < T.length ? T[i + 1] : END;
  const w = WORDS.find(([s, wt]) => wt >= a - 0.05 && wt < b && s.startsWith(key));
  return w ? w[1] - a : 0.3;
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
  if (!o.noPills) layer(x, {}, (x) => PILLS[i].forEach((p) => pill(x, p.str, p.px, p.py, ramp(u, p.at, p.at + 0.25, E.out), { accent: p.acc, size: 34 })));
  finish(x, frame, 0.55, 0.035);
  const fin = ramp(t, END - 1.2, END - 0.2);
  const open = 1 - ramp(t, 0, 0.4);
  if (!o.noFade && (fin > 0 || open > 0)) alpha(x, Math.max(fin, open), () => rect(x, 0, 0, W, H, "#000"));
};
