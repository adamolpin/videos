// dog-talk.js — "If You Talk to Your Dog Every Day, This Is What It Does to Their Brain" (Stickman Explainer, B-roll
// over the Sollo voiceover, 4:22.7). 83 shots (projects/dog-talk/PLAN.md). Same dog and owner as videos 1–2.
// CTAs: early (shot 9) and the end card (82–83). From shot 79 to the end the right third (x > 1280) stays plain for
// YouTube end-screen tiles: nothing is drawn there.
import { C, E, W, H, STAND, alpha, at, circle, clamp, ellipse, figure, finish, glow, layer, lerp, line, linGrad, path, ramp, rect, rgba, rnd, text, voidBg, walk, wob } from "../../stickman/kit.js";
import { GOLD, TEAL, RED, ICE, pill, scholar, bubble, flatMap, flat } from "../../stickman/broll.js";
import { dog, hallway, livingRoom, brainHead, clockFace, gauge, crossOut, heart, particles, headline, testRoom, OUTFIT, WARM, FLOOR } from "../dog-leave-house/dog.js";
import { T } from "./times.js";
import { WORDS } from "./words.js";

export const FPS = 24;
export const SECONDS = 263.2;
export const PHOTOS = {};
export const IMG = {};

// ── building blocks ─────────────────────────────────────────────────────────────────────────────────────────────
const push = (u, d, s0 = 1, s1 = null) => lerp(s0, s1 ?? s0 * 1.03, ramp(u, 0, d, E.linear));
const wag = (t, k = 1) => 30 + 28 * k * Math.sin(t * 13);
const pose = (o = {}) => ({ ...STAND, ...o });
const KNEEL = pose({ bob: 140, lean: 10, legL: [85, -90], legR: [5, -85], armR: [62, 14], armL: [48, 22] });
const owner = (x, o = {}) => figure(x, { tone: "hero", hair: "quiff", outfit: OUTFIT, rim: WARM, y: FLOOR, s: 0.92, ...o, face: { brows: true, eyes: "dot", mouth: "smile", ...(o.face || {}) } });
const walker = (x, t, o = {}) => owner(x, { ...o, pose: pose(walk(t * 7.5)) });
const pup = (x, t, o = {}) => dog(x, { x: 600, y: FLOOR, s: 1, rim: WARM, tail: wag(t, o.happy ? 1 : 0.25), head: 2 * wob(t, 3), ...o });
const living = (x, t, u, d, o = {}) => {
  const c = o.cam || {};
  layer(x, { cam: { cx: c.cx ?? 960, cy: c.cy ?? 540, s: push(u, d, c.s0 ?? 1, c.s1) } }, (x) => {
    livingRoom(x, t, o.set || {});
    if (o.under) o.under(x);
    if (o.dog !== null) pup(x, t, o.dog || {});
    if (o.owner) o.owner(x);
    if (o.extra) o.extra(x);
  });
};
const hall = (x, t, u, d, o = {}) => {
  const c = o.cam || {};
  layer(x, { cam: { cx: c.cx ?? 960, cy: c.cy ?? 540, s: push(u, d, c.s0 ?? 1, c.s1) } }, (x) => {
    hallway(x, t, o.set || {});
    if (o.dog !== null) pup(x, t, o.dog || {});
    if (o.owner) o.owner(x);
    if (o.extra) o.extra(x);
  });
};
const vd = (x, t, u, d, fn, tint = "#26324f") => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1, 1.02) } }, (x) => { voidBg(x, tint, 960, 520); fn(x); });
const mind = (x, t, u, d, fn, k = 0.6) => vd(x, t, u, d, (x) => { brainHead(x, 900, 560, 1.1, k); fn(x); });
const room = (x, t, u, d, fn) => layer(x, { cam: { cx: 960, cy: 560, s: push(u, d, 1.05) } }, (x) => { testRoom(x); fn(x); });
/** a speech bubble (rounded, with a tail toward (tx, ty)); k pops it */
const say = (x, str, cx, cy, k, o = {}) =>
  alpha(x, clamp(k * 1.5), () =>
    at(x, cx, cy, 0, 0.85 + 0.15 * E.out(clamp(k)), 0.85 + 0.15 * E.out(clamp(k)), () => {
      const sz = o.size ?? 44;
      x.font = `800 ${sz}px "Open Sans"`;
      const w = x.measureText(str).width + 70, h = sz * 2;
      const fill = o.flat ? "#c9ccd2" : o.fill ?? "#fff6e6";
      path(x, `M ${-w * 0.25} ${h / 2 - 4} L ${(o.tx ?? -w * 0.35)} ${h / 2 + 46} L ${-w * 0.05} ${h / 2 - 4} Z`, fill);
      rect(x, -w / 2, -h / 2, w, h, fill, h / 2);
      text(x, str, 0, sz * 0.36, { size: sz, weight: 800, fill: o.flat ? "#5a5f68" : "#2b2f3a", align: "center" });
    }),
  );
/** two dials in the brain: WORDS and TONE (values 0..1; gold when lit) */
const dials = (x, a, b) => {
  gauge(x, 760, 470, 90, a, a > 0.8 ? GOLD : TEAL, "WORDS");
  gauge(x, 1060, 470, 90, b, b > 0.8 ? GOLD : TEAL, "TONE");
};
/** a word card */
const wcard = (x, str, cx, cy, k = 1, o = {}) =>
  alpha(x, clamp(k * 1.5), () => at(x, cx, cy, o.rot ?? 0, 0.9 + 0.1 * E.out(clamp(k)), 0.9 + 0.1 * E.out(clamp(k)), () => {
    rect(x, -110, -46, 220, 92, o.glow ? "#fff1c6" : "#f6efe2", 12);
    if (o.glow) glow(x, 0, 0, 160, GOLD, 0.35);
    text(x, str, 0, 14, { size: 34, weight: 800, fill: "#2b2f3a", align: "center" });
  }));
/** the 2×2 tone study tiles; lit = index lit gold (0 praise+praise), show = how many tiles shown */
const tiles = (x, show, lit = -1, dimOthers = 0) => {
  const L = [["PRAISE WORD", "PRAISING TONE"], ["PRAISE WORD", "FLAT TONE"], ["MEANINGLESS", "PRAISING TONE"], ["MEANINGLESS", "FLAT TONE"]];
  L.forEach(([a, b], i) => {
    if (i >= show) return;
    const cx = 700 + (i % 2) * 520, cy = 360 + Math.floor(i / 2) * 300;
    const on = i === lit;
    alpha(x, on || lit < 0 ? 1 : 1 - 0.55 * dimOthers, () => {
      rect(x, cx - 240, cy - 120, 480, 240, on ? "#5a4316" : "#1d2740", 18);
      if (on) glow(x, cx, cy, 300, GOLD, 0.35);
      x.strokeStyle = on ? GOLD : rgba("#f6efe2", 0.25);
      x.lineWidth = 5;
      x.beginPath();
      x.roundRect(cx - 240, cy - 120, 480, 240, 18);
      x.stroke();
      text(x, a, cx, cy - 14, { size: 34, weight: 800, fill: on ? GOLD : "#f6efe2", align: "center" });
      text(x, "+ " + b, cx, cy + 40, { size: 30, weight: 700, fill: on ? "#ffd88a" : rgba("#f6efe2", 0.75), align: "center" });
    });
  });
};
/** a loose, hand-drawn squiggle (no axes) */
const squiggle = (x, x0, y0, w, spike, color = GOLD) => {
  x.save();
  x.strokeStyle = color;
  x.lineWidth = 8;
  x.lineCap = "round";
  x.lineJoin = "round";
  x.beginPath();
  for (let i = 0; i <= 30; i++) {
    const px = x0 + (i / 30) * w;
    const s = i > 14 && i < 20 ? spike * Math.sin(((i - 14) / 6) * Math.PI) : 0;
    x.lineTo(px, y0 + Math.sin(i * 1.7) * 10 - s);
  }
  x.stroke();
  x.restore();
};
/** a faceless head silhouette for the face screen; owner: quiff like our owner */
const headSil = (x, cx, cy, s, owner = true) =>
  at(x, cx, cy, 0, s, s, () => {
    rect(x, -110, 60, 220, 140, owner ? C.hoodie : "#8b9096", 60);
    circle(x, 0, 0, 90, C.ink);
    if (owner) path(x, "M -80 -40 Q -60 -130 40 -112 Q 110 -100 96 -40 Q 60 -88 -20 -70 Z", C.ink);
    else { circle(x, 0, -88, 46, "#3a2a1c"); path(x, "M -96 -10 Q -100 -110 0 -110 Q 100 -110 96 -10 Q 70 -70 0 -76 Q -70 -70 -96 -10 Z", "#3a2a1c"); }
  });
/** the end-screen-safe stage: a plain warm background, floor on the left two-thirds only */
const safeStage = (x, t, u, d, fn) =>
  layer(x, {}, (x) => {
    x.fillStyle = linGrad(x, 0, 0, 0, H, [[0, "#2a3550"], [1, "#1a2236"]]);
    x.fillRect(0, 0, W, H);
    glow(x, 640, 620, 640, "#ffd9a6", 0.12);
    rect(x, 0, FLOOR, 1240, 12, rgba("#f6efe2", 0.25), 6);
    fn(x);
  });
const ctaPills = (x, i, cx, y) => {
  // LIKE + SUBSCRIBE land on their words (handled by PILLS); drawn here only for held frames
};

// ── the shots ───────────────────────────────────────────────────────────────────────────────────────────────────
const SH = [
  /* 1 */ { f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 700, sit: 1, ear: 0.6 }, owner: (x) => owner(x, { x: 1100, flip: true }), extra: (x) => say(x, "☀", 1100, 200, ramp(u, 0.4, 0.7), { size: 60 }) }), s: [["dawn", 0, -12]] },
  /* 2 */ { f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 700, sit: 1, ear: lerp(0.5, 1, ramp(u, 1.4, 1.8)), tail: u > 1.6 ? wag(t) : 20 }, owner: (x) => owner(x, { x: 1100, flip: true, face: { mouth: "chatter" } }), extra: (x) => { say(x, "GOOD MORNING?", 1080, 200, ramp(u, 0, 0.3)); say(x, "WHO'S A GOOD BOY?", 1080, 340, ramp(u, 1.2, 1.5)); } }) },
  /* 3 */ { f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 700 + 60 * Math.sin(u * 6), flip: Math.cos(u * 6) < 0 && u < 1.6, walk: u < 1.6 ? t * 14 : null, ear: 1, eyes: "happy", tail: wag(t) }, owner: (x) => owner(x, { x: 1100, flip: true, face: { mouth: "chatter" } }), extra: (x) => say(x, "WANT TO GO OUT?", 1080, 220, ramp(u, 0, 0.3)) }), p: [["JUST A HABIT", 520, 220, "habit", TEAL]] },
  /* 4 */ { f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 1000, cy: 520, s0: 1.3 }, dog: { x: 700, sit: 1 }, owner: (x) => owner(x, { x: 1100, flip: true, pose: pose({ armL: [60, 110], armR: [-60, -110] }), face: { mouth: "smirk" } }) }), p: [["FOR YOURSELF", 1450, 260, "yourself", TEAL]] },
  /* 5 */ { f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 860, cy: 560, s0: 2.1, s1: 2.2 }, dog: { x: 760, sit: 1, ear: 0.8 }, extra: (x) => { for (let r = 0; r < 4; r++) { const k = (u * 0.8 + r / 4) % 1; alpha(x, 1 - k, () => { x.strokeStyle = "#ffe08a"; x.lineWidth = 6; x.beginPath(); x.arc(1150, 440, 40 + (1 - k) * 220, 2.6, 3.7); x.stroke(); }); } } }), p: [["NOT JUST A HAPPY NOISE", 1180, 300, "happy", GOLD]] },
  /* 6 */ { f: (x, t, u, d) => mind(x, t, u, d, (x) => dials(x, 0.5 + 0.1 * Math.sin(u * 3), 0.5 + 0.1 * Math.cos(u * 3))), p: [["TWO THINGS AT ONCE", 960, 880, "two", GOLD]] },
  /* 7 */ { f: (x, t, u, d) => mind(x, t, u, d, (x) => { const k = ramp(u, 0.6, 1.6); dials(x, lerp(0.5, 1, k), lerp(0.5, 1, k)); if (k >= 1) glow(x, 910, 470, 300, GOLD, 0.4); }, 0.8), p: [["ONE COMBINATION", 960, 880, "combination", GOLD]], s: [["chip-seat", 1.6, -10]] },
  /* 8 */ { f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 700, sit: 1, head: -14 * ramp(u, 0.8, 1.4), ear: 0.4 }, owner: (x) => owner(x, { x: 1100, flip: true, face: { mouth: "flat", eyes: "dot" } }), extra: (x) => say(x, "good boy.", 1080, 230, ramp(u, 0.1, 0.4), { flat: true }) }), p: [["WHEN YOU DON'T MEAN IT", 520, 220, "mean", RED]] },
  /* 9 */ { f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1.0, 1.06) } }, (x) => { voidBg(x, "#2f3c5e", 960, 600); pup(x, t, { x: 880, y: 960, s: 1.5, sit: 1, look: 1, ear: 1, eyes: "happy", mouth: "smile", tail: wag(t), happy: true }); }), p: [["LIKE", 1380, 360, "like", TEAL], ["SUBSCRIBE", 1380, 470, "subscribe", RED]], cta: true, s: [["signal", 2.6, -18]] },
  /* 10 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => headline(x, "?", 960, 600, ramp(u, 0.1, 0.4), { size: 260 })), p: [["A SIMPLE QUESTION", 960, 820, "simple", TEAL]] },
  /* 11 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 900, cy: 520, s0: 1.15 }, dog: { x: 520, sit: 1, ear: 0.5, head: -10 }, extra: (x) => bubble(x, 1060, 330, 560, 300, ramp(u, 0.1, 0.4, E.out), () => { wcard(x, "SIT", -150, -40); wcard(x, "BALL", 90, -60, 1, { rot: 6 }); wcard(x, "?", -20, 60, 1, { rot: -4 }); }) }), p: [["KNOW ANY WORDS?", 1450, 640, "words", GOLD]] },
  /* 12 */ { f: (x, t, u, d) => hall(x, t, u, d, { dog: { x: 640, ear: 0.8 }, owner: (x) => owner(x, { x: 1050, flip: true, pose: pose({ armR: [40, 20] }) }), extra: (x) => say(x, "SIT", 1050, 200, ramp(u, 1.2, 1.5)) }) },
  /* 13 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { for (let r = 0; r < 3; r++) alpha(x, 0.7, () => { x.strokeStyle = "#ffe08a"; x.lineWidth = 8; x.beginPath(); x.arc(520, 520, 50 + r * 40, -0.7, 0.7); x.stroke(); }); line(x, 700, 520, 1060 * 1 , 520, 10, rgba("#f6efe2", 0.6)); path(x, "M 1060 490 L 1110 520 L 1060 550 Z", rgba("#f6efe2", 0.6)); pup(x, t, { x: 1320, y: 700, s: 0.7, sit: 1, rim: null }); }), p: [["SOUND → ACTION", 960, 860, "sound", TEAL]] },
  /* 14 */ { f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1, 1.05) } }, (x) => { const v = { lon: 19, lat: 47.5, k: 20 }; flatMap(x, v); const [px, py] = flat(19.04, 47.5, v); const k = ramp(u, 0.3, 0.7, E.out); for (let r = 0; r < 3; r++) alpha(x, k * (1 - ((u * 0.8 + r / 3) % 1)), () => { x.strokeStyle = GOLD; x.lineWidth = 4; x.beginPath(); x.arc(px, py, 20 + ((u * 0.8 + r / 3) % 1) * 90, 0, Math.PI * 2); x.stroke(); }); circle(x, px, py, 16 * k, GOLD); }), p: [["2024", 760, 300, "2024", GOLD], ["BUDAPEST", 1180, 360, "budapest", GOLD]] },
  /* 15 */ { f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 1000, cy: 520, s0: 1.3 }, dog: { x: 640, sit: 1 }, owner: (x) => { owner(x, { x: 1100, flip: true, pose: pose({ armR: [150, -150] }), face: { mouth: "chatter" } }); rect(x, 1030, 300, 50, 90, "#16181d", 10); squiggle(x, 1180, 300, 260, 30 * Math.abs(Math.sin(u * 4)), TEAL); } }), p: [["NAMING A TOY", 1450, 220, "naming", TEAL]] },
  /* 16 */ { f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 1000, cy: 520, s0: 1.3 }, dog: { x: 640, sit: 1, ear: 1 }, owner: (x) => owner(x, { x: 1100, flip: true, face: { mouth: "chatter" } }), extra: (x) => say(x, "LOOK, THE BALL!", 1090, 250, ramp(u, 0, 0.3)) }) },
  /* 17 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { pup(x, t, { x: 520, y: 860, s: 0.8, ear: 0.8 }); rect(x, 1100, 640, 260, 220, "#8a7a62", 10); const k = ramp(u, 0.3, 1.0); alpha(x, 1 - k, () => rect(x, 1080, 380, 300, 280, "#5a5f68", 12)); }) },
  /* 18 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { pup(x, t, { x: 520, y: 860, s: 0.8, ear: 1, tail: wag(t) }); rect(x, 1100, 640, 260, 220, "#8a7a62", 10); circle(x, 1230, 580, 60, "#e34a4a"); line(x, 1180, 560, 1280, 600, 8, "#f6efe2"); const k = ramp(u, 0.4, 0.8); x.save(); x.strokeStyle = "#3aa35a"; x.lineWidth = 22; x.lineCap = "round"; x.beginPath(); x.moveTo(1420, 420); x.lineTo(1420 + 40 * k, 460); if (k >= 1) x.lineTo(1540, 340); x.stroke(); x.restore(); }) },
  /* 19 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { pup(x, t, { x: 520, y: 860, s: 0.8, ear: 0.5, head: -10 }); rect(x, 1100, 640, 260, 220, "#8a7a62", 10); path(x, "M 1150 640 L 1150 560 Q 1220 540 1300 600 L 1330 640 Z", "#2b2f3a"); alpha(x, ramp(u, 0.4, 0.8), () => text(x, "!", 1470, 520, { size: 160, weight: 800, fill: "#f0883a", align: "center" })); }) },
  /* 20 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { pup(x, t, { x: 760, y: 860, s: 1.1, sit: 1, ear: 0.6 }); const hx = 760 + 107 * 1.1, hy = 860 - 297 * 1.1; for (let i = 0; i < 7; i++) { const a = Math.PI * (1.05 + i * 0.14); circle(x, hx + Math.cos(a) * 74, hy - 10 + Math.sin(a) * 74, 9, i % 2 ? ICE : TEAL); } for (let i = 0; i < 3; i++) squiggle(x, 1150, 360 + i * 80, 300, 0, rgba("#9fd3ff", 0.8)); }), p: [["SENSORS", 1300, 260, "sensors", ICE]] },
  /* 21 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { wcard(x, "BALL", 620, 520); rect(x, 1180, 420, 260, 200, "#5a5f68", 14); path(x, "M 1230 600 L 1230 520 Q 1300 500 1380 560 L 1400 600 Z", "#f6efe2"); const k = ramp(u, 0.5, 1.2); alpha(x, k, () => { for (let i = 0; i < 6; i++) { const a = i * 1.05 + u * 2; line(x, 930, 520, 930 + Math.cos(a) * 60 * k, 520 + Math.sin(a) * 60 * k, 8, "#f0883a"); } }); }), p: [["DIDN'T MATCH", 960, 820, "match", RED]] },
  /* 22 */ { f: (x, t, u, d) => mind(x, t, u, d, (x) => squiggle(x, 760, 520, 300, 80 * ramp(u, 0.3, 1.0)), 0.8), p: [["REACTED DIFFERENTLY", 960, 880, "reacted", GOLD]] },
  /* 23 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { circle(x, 820, 480, 180, "#3a4561"); rect(x, 700, 620, 240, 300, "#3a4561", 60); squiggle(x, 700, 470, 240, 70 * ramp(u, 0.3, 1.0), GOLD); }), p: [["WAIT,", 1360, 420, "wait", GOLD]] },
  /* 24 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { circle(x, 820, 480, 180, "#3a4561"); rect(x, 700, 620, 240, 300, "#3a4561", 60); squiggle(x, 700, 470, 240, 70, GOLD); }), p: [["THAT'S WRONG", 1360, 520, "wrong", RED]] },
  /* 25 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { [["BALL", 1], ["WALK", 1], ["ROPE", 0], ["BED", 0], ["TREAT", 1]].forEach(([s, g], i) => wcard(x, s, 560 + (i % 3) * 400, 380 + Math.floor(i / 3) * 220, ramp(u, i * 0.2, i * 0.2 + 0.3), { glow: g && u > 2.2, rot: (i % 2 ? 3 : -3) })); }), p: [["KNEW BEST", 960, 860, "knew", GOLD]] },
  /* 26 */ { f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 1000, cy: 520, s0: 1.3 }, dog: { x: 640, sit: 1, ear: 0.8 }, owner: (x) => owner(x, { x: 1100, flip: true, face: { mouth: "chatter" } }), extra: (x) => say(x, "BALL", 1090, 250, ramp(u, 2.0, 2.3)) }) },
  /* 27 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 900, cy: 520, s0: 1.15 }, dog: { x: 520, sit: 1, ear: 1, eyes: "wide", tail: wag(t) }, extra: (x) => bubble(x, 1060, 330, 460, 260, ramp(u, 0.2, 0.5, E.out), () => { circle(x, 0, 0, 70, "#e34a4a"); line(x, -50, -20, 50, 20, 10, "#f6efe2"); }) }), p: [["EXPECTS THE BALL", 1450, 640, "expect", GOLD]] },
  /* 28 */ { f: (x, t, u, d) => mind(x, t, u, d, (x) => { for (let i = 0; i < 5; i++) wcard(x, ["WALK", "BALL", "WALK", "TREAT", "WALK"][i], 900 + (i % 2) * 20, 640 - i * 40, ramp(u, i * 0.5, i * 0.5 + 0.3), { rot: (i % 2 ? 4 : -4) }); }), p: [["THE ONES YOU KEEP SAYING", 960, 880, "keep", GOLD]] },
  /* 29 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { wcard(x, "WALK", 760, 520, ramp(u, 0, 0.3)); wcard(x, "TOYS", 1160, 520, ramp(u, 0.8, 1.1)); }) },
  /* 30 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { wcard(x, "THEIR NAME", 960, 400, ramp(u, 0, 0.3), { glow: true }); const k = ramp(u, 1.2, 2.2); alpha(x, k, () => { path(x, "M 700 860 L 700 620 L 960 480 L 1220 620 L 1220 860 Z", rgba("#f6efe2", 0.1)); x.strokeStyle = rgba("#f6efe2", 0.6); x.lineWidth = 8; x.beginPath(); x.moveTo(700, 860); x.lineTo(700, 620); x.lineTo(960, 480); x.lineTo(1220, 620); x.lineTo(1220, 860); x.stroke(); }); wcard(x, "WALK", 860, 760, k, { rot: -4 }); wcard(x, "TOYS", 1060, 780, k, { rot: 5 }); }), p: [["BUILT IN ONE HOME", 960, 200, "built", GOLD]] },
  /* 31 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { const k = ramp(u, 1.0, 2.0); rect(x, 600 - 60 * k, 400, 340, 260, "#f6efe2", 14); text(x, "WORDS", 770 - 60 * k, 545, { size: 44, weight: 800, fill: "#2b2f3a", align: "center" }); alpha(x, k, () => { rect(x, 1000 + 20 * k, 400, 340, 260, rgba("#f6efe2", 0.2), 14); text(x, "?", 1170 + 20 * k, 570, { size: 120, weight: 800, fill: "#f6efe2", align: "center" }); }); }), p: [["YOURS", 960, 220, "yours", GOLD], ["ONLY HALF", 960, 860, "half", TEAL]] },
  /* 32 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { for (let i = 0; i < 13; i++) { const k = ramp(u, 1.6 + i * 0.08, 1.9 + i * 0.08, E.out); if (k > 0) dog(x, { x: 330 + i * 110, y: 720, s: 0.28 * k, rim: null }); } }), p: [["2016", 700, 300, "2016", GOLD], ["SAME UNIVERSITY", 1200, 300, "university", TEAL], ["13 PET DOGS", 960, 860, "13", GOLD]] },
  /* 33 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 460, 380, 1000, 300, "#d7dbe2", 150); ellipse(x, 960, 530, 330, 120, "#2a3550"); pup(x, t, { x: 980, y: 610, s: 0.6, lie: 1, chin: 1, eyes: "dot", ear: 0.4, tail: 10, rim: null }); rect(x, 380, 660, 1160, 40, "#9aa3b0", 12); }), p: [["COMPLETELY STILL", 960, 860, "still", TEAL]] },
  /* 34 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { scholar(x, { x: 640, y: 900, s: 0.75, hat: false, look: 0.6, pose: pose({ armR: [60, 40] }), outfit: { hoodie: "#2f6b55", dark: "#245446", shade: "#1d453a", strings: "#2f6b55" } }); rect(x, 1100, 400, 180, 300, "#16181d", 20); circle(x, 1190, 490, 50, "#3a4561"); circle(x, 1190, 620, 60, "#3a4561"); for (let r = 0; r < 3; r++) { const k = (u * 0.8 + r / 3) % 1; alpha(x, 1 - k, () => { x.strokeStyle = "#ffe08a"; x.lineWidth = 6; x.beginPath(); x.arc(1300, 560, 40 + k * 160, -0.8, 0.8); x.stroke(); }); } }), p: [["A FAMILIAR TRAINER'S VOICE", 960, 220, "familiar", TEAL]] },
  /* 35 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => tiles(x, 1)) },
  /* 36 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => tiles(x, 2)) },
  /* 37 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => tiles(x, 3)) },
  /* 38 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => tiles(x, 4)) },
  /* 39 */ { f: (x, t, u, d) => mind(x, t, u, d, (x) => { glow(x, 820, 480, 160, TEAL, 0.6 * ramp(u, 0.6, 1.4)); glow(x, 1010, 500, 160, GOLD, 0.6 * ramp(u, 1.6, 2.4)); }) },
  /* 40 */ { f: (x, t, u, d) => mind(x, t, u, d, (x) => { glow(x, 820, 480, 160, TEAL, 0.4 + 0.3 * Math.sin(u * 5)); glow(x, 1010, 500, 160, GOLD, 0.4 + 0.3 * Math.cos(u * 4)); }), p: [["SEPARATELY", 960, 880, "separately", TEAL]] },
  /* 41 */ { f: (x, t, u, d) => mind(x, t, u, d, (x) => { glow(x, 820, 480, 160, TEAL, 0.5); glow(x, 1010, 500, 160, GOLD, 0.5); pill(x, "WORDS", 700, 330, ramp(u, 0.2, 0.5), { accent: TEAL, size: 28 }); pill(x, "TONE", 1130, 330, ramp(u, 0.6, 0.9), { accent: GOLD, size: 28 }); }) },
  /* 42 */ { f: (x, t, u, d) => mind(x, t, u, d, (x) => { glow(x, 910, 560, 240, GOLD, 0.7 * ramp(u, 1.0, 2.0)); circle(x, 910, 560, 26 * ramp(u, 1.0, 1.6, E.out), GOLD); }, 0.9), p: [["REWARD SYSTEM", 960, 880, "reward", GOLD]] },
  /* 43 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => tiles(x, 4, 0, ramp(u, 0.3, 1.2))), s: [["shimmer", 0.4, -14]] },
  /* 44 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { say(x, "blah blah blah!", 760, 420, ramp(u, 0, 0.3), { size: 52 }); circle(x, 1320, 520, 70, rgba(GOLD, 0.25)); }), p: [["NOT THE SAME", 960, 840, "same", TEAL]] },
  /* 45 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { say(x, "good dog.", 760, 420, ramp(u, 0, 0.3), { flat: true, size: 52 }); circle(x, 1320, 520, 70, rgba(GOLD, 0.25)); }), p: [["DIDN'T FULLY LAND", 960, 840, "land", TEAL]] },
  /* 46 */ { f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 960, cy: 540, s0: 1.2 }, dog: { x: 760, sit: 1, eyes: "happy", tail: wag(t) }, owner: (x) => owner(x, { x: 1080, flip: true, pose: KNEEL, face: { mouth: "grin", eyes: "happy" } }), extra: (x) => say(x, "GOOD BOY!", 1060, 300, ramp(u, 0.6, 0.9), { fill: "#ffe7b5" }) }) },
  /* 47 */ { f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 960, cy: 540, s0: 1.2 }, dog: { x: 760, sit: 1, eyes: "closed", mouth: "smile", tail: wag(t), head: -10 }, owner: (x) => owner(x, { x: 1080, flip: true, pose: KNEEL, face: { mouth: "grin", eyes: "happy" } }), extra: (x) => heart(x, 840, 420, 0.8 * ramp(u, 0.3, 0.8, E.out), "#e34a4a") }), p: [["MEAN IT", 520, 230, "mean", GOLD]] },
  /* 48 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { at(x, 860, 520, Math.sin(u * 8) * 10, 1, 1, () => { line(x, 0, 0, 0, 160, 18, "#f4b0c0"); circle(x, 0, -30, 70, "#f6a3b7"); circle(x, 0, -30, 40, "#fbd0da"); }); alpha(x, ramp(u, 0.6, 1), () => text(x, "?", 1120, 580, { size: 180, weight: 800, fill: "#f6efe2", align: "center" })); }), p: [["BABY TALK?", 960, 860, "baby", GOLD]] },
  /* 49 */ { f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["NOT EXACTLY", 960, 520, "not", TEAL]] },
  /* 50 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 660, 380, 180, 300, "#16181d", 20); circle(x, 750, 470, 50, "#3a4561"); circle(x, 750, 600, 60, "#3a4561"); for (let r = 0; r < 4; r++) { const k = (u * 0.8 + r / 4) % 1; alpha(x, 1 - k, () => { x.strokeStyle = "#f6a3b7"; x.lineWidth = 7; x.beginPath(); for (let i = 0; i < 20; i++) x.lineTo(880 + k * 400 + i * 8, 530 + Math.sin(i * 0.8 + u * 6) * 26); x.stroke(); }); } }), p: [["SING-SONG DOG TALK", 960, 860, "sing", GOLD]] },
  /* 51 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 360, 420, 160, 260, "#16181d", 20); dog(x, { x: lerp(1300, 760, ramp(u, 0.6, 2.6)), y: 720, s: 0.5, flip: true, walk: t * 14, ear: 1, eyes: "happy", tail: wag(t), rim: WARM }); }), p: [["PUPPIES PERKED UP", 1150, 260, "puppies", GOLD]] },
  /* 52 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 360, 420, 160, 260, "#16181d", 20); pup(x, t, { x: 1300, y: 760, s: 0.8, flip: true, sit: 1, ear: 0.4 }); }), p: [["ADULTS: NO DIFFERENCE", 1100, 260, "adult", TEAL]] },
  /* 53 */ { f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 960, sit: 1, ear: 0.6 }, owner: (x) => { owner(x, { x: 560, rim: null, face: { mouth: "chatter" }, outfit: { hoodie: "#c76b8a", dark: "#a5566f", shade: "#8a465c", strings: "#e8eef8" }, hair: "bun" }); owner(x, { x: 1400, flip: true, rim: null, outfit: { hoodie: "#8b9096", dark: "#6e7276", shade: "#5a5e62", strings: "#e8eef8" }, face: { mouth: "flat" } }); } }), p: [["REAL PEOPLE IN THE ROOM", 960, 200, "real", TEAL]] },
  /* 54 */ { f: (x, t, u, d) => living(x, t, u, d, { dog: { x: lerp(960, 760, ramp(u, 1.0, 2.8)), flip: true, walk: u > 1 && u < 2.8 ? t * 9 : null, ear: 0.9, tail: wag(t) }, owner: (x) => { owner(x, { x: 560, rim: null, face: { mouth: "chatter" }, outfit: { hoodie: "#c76b8a", dark: "#a5566f", shade: "#8a465c", strings: "#e8eef8" }, hair: "bun" }); owner(x, { x: 1400, flip: true, rim: null, outfit: { hoodie: "#8b9096", dark: "#6e7276", shade: "#5a5e62", strings: "#e8eef8" }, face: { mouth: "flat" } }); say(x, "Who's a good dog?!", 560, 200, ramp(u, 0, 0.3), { size: 36 }); } }), p: [["LOOKED LONGER", 1250, 330, "looked", GOLD]] },
  /* 55 */ { f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 760, flip: true, sit: 1, eyes: "happy", tail: wag(t) }, owner: (x) => { owner(x, { x: 560, rim: null, face: { mouth: "smile" }, outfit: { hoodie: "#c76b8a", dark: "#a5566f", shade: "#8a465c", strings: "#e8eef8" }, hair: "bun" }); owner(x, { x: 1400, flip: true, rim: null, outfit: { hoodie: "#8b9096", dark: "#6e7276", shade: "#5a5e62", strings: "#e8eef8" }, face: { mouth: "flat" } }); } }), p: [["MORE TIME NEAR THEM", 1250, 330, "time", GOLD]] },
  /* 56 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { say(x, "♪ sing-song ♪", 700, 440, ramp(u, 0, 0.3), { fill: "#fbd0da" }); text(x, "+", 960, 470, { size: 90, weight: 800, fill: "#f6efe2", align: "center" }); wcard(x, "DOG WORDS", 1240, 440, ramp(u, 1.2, 1.5)); }), p: [["THE CATCH", 960, 220, "catch", RED]] },
  /* 57 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { say(x, "Good dog!", 700, 420, ramp(u, 0, 0.3), { fill: "#fbd0da" }); say(x, "Shall we go for a walk?", 1140, 600, ramp(u, 1.0, 1.3), { fill: "#fbd0da", size: 38 }); }) },
  /* 58 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { say(x, "♪ that movie last night… ♪", 900, 440, ramp(u, 0, 0.3), { fill: "#fbd0da", size: 40 }); rect(x, 1360, 380, 120, 90, "#16181d", 8); path(x, "M 1400 400 L 1440 425 L 1400 450 Z", "#f6efe2"); }) },
  /* 59 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { const k = ramp(u, 1.2, 1.6); alpha(x, 1 - k, () => pill(x, "NO PREFERENCE", 960, 500, ramp(u, 0, 0.3), { accent: TEAL, size: 52 })); alpha(x, k, () => say(x, "good dog. walk.", 960, 440, 1, { flat: true })); }) },
  /* 60 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => say(x, "good dog. walk.", 960, 400, 1, { flat: true })), p: [["NO PREFERENCE EITHER", 960, 700, "preference", TEAL]] },
  /* 61 */ { f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["THE LESSON", 960, 520, "lesson", GOLD]] },
  /* 62 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 480, 420, 420, 200, TEAL, 20); rect(x, 1020, 420, 420, 200, GOLD, 20); text(x, "WHAT YOU SAY", 690, 535, { size: 36, weight: 800, fill: "#0b0e14", align: "center" }); text(x, "HOW YOU SAY IT", 1230, 535, { size: 36, weight: 800, fill: "#0b0e14", align: "center" }); }) },
  /* 63 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { const k = ramp(u, 0, 0.6, E.out); rect(x, lerp(480, 540, k), 420, 420, 200, TEAL, 20); rect(x, lerp(1020, 960, k), 420, 420, 200, GOLD, 20); text(x, "WHAT YOU SAY", lerp(690, 750, k), 535, { size: 36, weight: 800, fill: "#0b0e14", align: "center" }); text(x, "HOW YOU SAY IT", lerp(1230, 1170, k), 535, { size: 36, weight: 800, fill: "#0b0e14", align: "center" }); if (k >= 1) glow(x, 960, 520, 400, GOLD, 0.3 * (1 - ramp(u, 0.6, 1.4))); }), p: [["TOGETHER", 960, 760, "together", GOLD]], s: [["chip-seat", 0.6, -10]] },
  /* 64 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { pup(x, t, { x: 700, y: 860, s: 0.9, sit: 1, ear: lerp(0.4, 1, ramp(u, 0.8, 1.2)), eyes: u > 1 ? "wide" : "dot" }); say(x, "Max!", 1200, 360, ramp(u, 0.6, 0.9)); }), p: [["THEIR OWNER CALLS THEIR NAME", 960, 220, "name", TEAL]] },
  /* 65 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { pup(x, t, { x: 560, y: 860, s: 0.9, sit: 1, ear: 0.9 }); rect(x, 1000, 300, 460, 360, "#16181d", 16); rect(x, 1020, 320, 420, 320, "#cfd8e6", 8); alpha(x, ramp(u, 1.0, 1.6), () => { x.save(); x.beginPath(); x.rect(1020, 320, 420, 320); x.clip(); headSil(x, 1230, 470, 1, true); x.restore(); }); }), p: [["A FACE ON A SCREEN", 960, 200, "face", TEAL]] },
  /* 66 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { pup(x, t, { x: 560, y: 860, s: 0.9, sit: 1, ear: 0.9 }); rect(x, 1000, 300, 460, 360, "#16181d", 16); rect(x, 1020, 320, 420, 320, "#cfd8e6", 8); x.save(); x.beginPath(); x.rect(1020, 320, 420, 320); x.clip(); const k = ramp(u, 1.4, 1.8); alpha(x, 1 - k, () => headSil(x, 1230, 470, 1, true)); alpha(x, k, () => headSil(x, 1230, 470, 1, false)); x.restore(); }), p: [["A STRANGER'S FACE", 960, 200, "stranger", RED]] },
  /* 67 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { pup(x, t, { x: 560, y: 860, s: 0.9, sit: 1, ear: 1, eyes: "wide", look: 0.4 }); rect(x, 1000, 300, 460, 360, "#16181d", 16); rect(x, 1020, 320, 420, 320, "#cfd8e6", 8); x.save(); x.beginPath(); x.rect(1020, 320, 420, 320); x.clip(); headSil(x, 1230, 470, 1, false); x.restore(); }), p: [["STARED LONGER", 960, 200, "stared", GOLD]] },
  /* 68 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { pup(x, t, { x: 560, y: 860, s: 0.9, sit: 1, ear: 0.8, head: -14, eyes: "wide" }); alpha(x, ramp(u, 0.3, 0.7), () => text(x, "?", 700, 400, { size: 140, weight: 800, fill: "#2b2f3a", align: "center" })); rect(x, 1000, 300, 460, 360, "#16181d", 16); rect(x, 1020, 320, 420, 320, "#cfd8e6", 8); x.save(); x.beginPath(); x.rect(1020, 320, 420, 320); x.clip(); headSil(x, 1230, 470, 1, false); x.restore(); }) },
  /* 69 */ { f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 860, cy: 560, s0: 2.1, s1: 2.2 }, dog: { x: 760, sit: 1, ear: 1, eyes: "closed" }, extra: (x) => { for (let r = 0; r < 4; r++) { const k = (u * 0.8 + r / 4) % 1; alpha(x, 1 - k, () => { x.strokeStyle = "#ffe08a"; x.lineWidth = 6; x.beginPath(); x.arc(1150, 440, 40 + (1 - k) * 220, 2.6, 3.7); x.stroke(); }); } } }) },
  /* 70 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 900, cy: 520, s0: 1.15 }, dog: { x: 520, sit: 1, ear: 0.9, eyes: "happy", tail: wag(t) }, extra: (x) => bubble(x, 1060, 330, 460, 280, ramp(u, 0.2, 0.5, E.out), () => at(x, 0, 60, 0, 0.5, 0.5, () => headSil(x, 0, -40, 1, true))) }), p: [["A PICTURE OF YOU", 1450, 640, "picture", GOLD]] },
  /* 71 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 600, cy: 520, s0: 1.3 }, dog: { x: 820, sit: 1, ear: 0.8 } }), p: [["TOMORROW", 1200, 240, "tomorrow", GOLD]] },
  /* 72 */ { f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 700, ear: 1, eyes: "happy", tail: wag(t), happy: true }, owner: (x) => owner(x, { x: 1100, flip: true, face: { mouth: "grin", eyes: "happy" } }), extra: (x) => say(x, "MAX! ☀", 1080, 220, ramp(u, 0.2, 0.5)) }), p: [["LIKE IT'S GOOD NEWS", 520, 220, "good", GOLD]] },
  /* 73 */ { f: (x, t, u, d) => living(x, t, u, d, { dog: { x: lerp(500, 760, ramp(u, 0, d, E.linear)), walk: t * 9, ear: 0.8, tail: wag(t, 0.6) }, owner: (x) => walker(x, t, { x: lerp(900, 1160, ramp(u, 0, d, E.linear)), face: { mouth: "chatter" } }) }), p: [["THE SMALL STUFF", 960, 220, "small", TEAL]] },
  /* 74 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { wcard(x, "LEASH", 760, 520, ramp(u, 0, 0.3)); wcard(x, "DINNER", 1160, 520, ramp(u, 0.9, 1.2)); }) },
  /* 75 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { wcard(x, "BEDTIME", 960, 360, ramp(u, 0, 0.3)); for (let i = 0; i < 5; i++) wcard(x, ["WALK", "BALL", "LEASH", "DINNER", "NAME"][i], 560 + i * 200, 640 + (i % 2) * 40, ramp(u, 0.8 + i * 0.2, 1.1 + i * 0.2), { rot: i % 2 ? 4 : -4 }); }), p: [["THEIR WORD LIST COMES FROM YOU", 960, 880, "list", GOLD]] },
  /* 76 */ { f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 960, cy: 540, s0: 1.2 }, dog: { x: 760, sit: 1, eyes: "closed", mouth: "smile", tail: wag(t) }, owner: (x) => owner(x, { x: 1080, flip: true, pose: KNEEL, face: { mouth: "grin", eyes: "happy" } }), extra: (x) => say(x, "Good boy!", 1060, 300, ramp(u, 0.3, 0.6), { fill: "#ffe7b5" }) }), p: [["MEAN IT", 520, 230, "mean", GOLD]] },
  /* 77 */ { f: (x, t, u, d) => mind(x, t, u, d, (x) => { dials(x, 1, 1); glow(x, 910, 470, 300, GOLD, 0.35); }, 0.9), p: [["BOTH HALVES", 960, 880, "both", GOLD]] },
  /* 78 */ { f: (x, t, u, d) => living(x, t, u, d, { set: { eve: 1 }, dog: { x: 760, sit: 1, eyes: "happy", tail: wag(t, 0.5) }, owner: (x) => owner(x, { x: 1080, flip: true, pose: KNEEL, face: { mouth: "smile" } }) }), p: [["NEVER JUST A HABIT", 960, 220, "habit", GOLD]] },
  // ── from here the right third (x > 1280) stays empty: YouTube end-screen area ──
  /* 79 */ { f: (x, t, u, d) => safeStage(x, t, u, d, (x) => { pup(x, t, { x: 420, sit: 1, eyes: "happy", tail: wag(t, 0.5) }); owner(x, { x: 980, flip: true, face: { mouth: "chatter" } }); for (let i = 0; i < 3; i++) { const k = (u * 0.3 + i / 3) % 1; alpha(x, Math.sin(k * Math.PI), () => wcard(x, ["WALK", "DINNER", "GOOD BOY"][i], lerp(880, 620, k), 340 - i * 30, 1, { rot: -3 })); } heart(x, 700, 230, 0.6 + 0.05 * Math.sin(u * 4), "#e34a4a"); }), p: [["WHAT YOUR WORDS MEAN", 640, 140, "words", TEAL], ["HOW YOU FEEL", 640, 140, "feel", GOLD]] },
  /* 80 */ { f: (x, t, u, d) => safeStage(x, t, u, d, (x) => { pup(x, t, { x: 420, sit: 1, eyes: "happy", tail: wag(t, 0.5) }); owner(x, { x: 980, flip: true, face: { mouth: "smile" } }); clockFace(x, 700, 260, 70, 8 + u * 2, (u * 600) % 60); }), p: [["AT THE SAME TIME", 640, 140, "same", GOLD]] },
  /* 81 */ { f: (x, t, u, d) => safeStage(x, t, u, d, (x) => { pup(x, t, { x: 420, sit: 1, eyes: "happy", tail: wag(t), look: 0.4 }); owner(x, { x: 980, flip: true, pose: KNEEL, face: { mouth: "grin", eyes: "happy" } }); at(x, 700, 300, 0, 0.6, 0.6, () => { gauge(x, -120, 0, 90, 1, GOLD, "WORDS"); gauge(x, 120, 0, 90, 1, GOLD, "TONE"); }); }), p: [["BOTH ARE TRUE", 640, 140, "both", GOLD]] },
  /* 82 */ { f: (x, t, u, d) => safeStage(x, t, u, d, (x) => { pup(x, t, { x: 470, y: 960, s: 1.3, sit: 1, look: 1, ear: 1, eyes: "happy", mouth: "smile", tail: wag(t), happy: true }); }), p: [["LIKE", 900, 380, "like", TEAL], ["SUBSCRIBE", 900, 490, "subscribe", RED]], cta: true },
  /* 83 */ { f: (x, t, u, d) => safeStage(x, t, u, d, (x) => { pup(x, t, { x: 470, y: 960, s: 1.3, sit: 1, look: 1, ear: 1, eyes: "happy", mouth: "smile", tail: wag(t, 0.6) }); pill(x, "LIKE", 900, 380, 1, { accent: TEAL, size: 34 }); pill(x, "SUBSCRIBE", 900, 490, 1, { accent: RED, size: 34, bg: "#7a1d24" }); const k = ramp(u, 0.6, 1.0, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, `M ${1180 * 1} 650 L 1240 680 L 1180 710 Z`, "#f6efe2"); }); }), p: [["WATCH NEXT", 1000, 600, "tap", GOLD]], s: [["signal", 7.5, -18]] },
];

// ── timing ──────────────────────────────────────────────────────────────────────────────────────────────────────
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
  if (!o.noPills) layer(x, {}, (x) =>
    PILLS[i].forEach((p, j) => {
      // 79: the two pills share a spot; the second replaces the first
      if (i === 78 && j === 0 && u >= PILLS[i][1].at) return;
      pill(x, p.str, p.px, p.py, ramp(u, p.at, p.at + 0.25, E.out), { accent: p.acc, size: 34, ...(p.str === "SUBSCRIBE" ? { bg: "#7a1d24" } : {}) });
    }),
  );
  // the early CTA fades straight back into the story
  finish(x, frame, 0.55, 0.035);
  const fin = ramp(t, END - 1.2, END - 0.2);
  const open = 1 - ramp(t, 0, 0.4);
  if (!o.noFade && (fin > 0 || open > 0)) alpha(x, Math.max(fin, open), () => rect(x, 0, 0, W, H, "#000"));
};
