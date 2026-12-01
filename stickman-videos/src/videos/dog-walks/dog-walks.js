// dog-walks.js — "If You Walk Your Dog Every Day, This Is What It Does to Their Brain" (Stickman Explainer, B-roll over
// the Sollo voiceover, 4:00.6). 77 shots, one per spoken line (projects/dog-walks/PLAN.md). Same dog and owner as
// video 1 (../dog-leave-house/dog.js). Shot = { f(x, t, u, d), p: pills [text, x, y, word|seconds, accent], s: sounds }.
import { C, E, W, H, STAND, alpha, at, circle, clamp, ellipse, figure, finish, glow, layer, lerp, line, linGrad, path, ramp, rect, rgba, rnd, text, voidBg, walk, wob } from "../../stickman/kit.js";
import { GOLD, TEAL, RED, ICE, pill, scholar, bubble, dust, flatMap, flat } from "../../stickman/broll.js";
import { dog, hallway, livingRoom, brainHead, scent, clockFace, gauge, crossOut, ring, heart, particles, headline, street, testRoom, bowl, OUTFIT, WARM, FLOOR, STREET_Y } from "../dog-leave-house/dog.js";
import { T } from "./times.js";
import { WORDS } from "./words.js";

export const FPS = 24;
export const SECONDS = 241.1;
export const PHOTOS = {};
export const IMG = {};

// ── building blocks (as video 1) ────────────────────────────────────────────────────────────────────────────────
const push = (u, d, s0 = 1, s1 = null) => lerp(s0, s1 ?? s0 * 1.03, ramp(u, 0, d, E.linear));
const wag = (t, k = 1) => 30 + 28 * k * Math.sin(t * 13);
const pose = (o = {}) => ({ ...STAND, ...o });
const owner = (x, o = {}) => figure(x, { tone: "hero", hair: "quiff", outfit: OUTFIT, rim: WARM, y: FLOOR, s: 0.92, ...o, face: { brows: true, eyes: "dot", mouth: "smile", ...(o.face || {}) } });
const walker = (x, t, o = {}) => owner(x, { ...o, pose: pose({ ...walk(t * 7.5), ...(o.arm ? { armR: o.arm } : {}) }) });
const D0 = { x: 600, y: FLOOR, s: 1, rim: WARM };
const pup = (x, t, o = {}) => dog(x, { ...D0, tail: wag(t, o.happy ? 1 : 0.25), head: 2 * wob(t, 3), ...o });
const sniffing = (t) => ({ look: -1, head: 18 + 4 * Math.sin(t * 9), ear: 0.3, eyes: "closed" });

const hall = (x, t, u, d, o = {}) => {
  const c = o.cam || {};
  layer(x, { cam: { cx: c.cx ?? 960, cy: c.cy ?? 540, s: push(u, d, c.s0 ?? 1, c.s1) } }, (x) => {
    hallway(x, t, o.set || {});
    if (o.dog !== null) pup(x, t, o.dog || {});
    if (o.owner) o.owner(x);
    if (o.extra) o.extra(x);
  });
};
const living = (x, t, u, d, o = {}) => {
  const c = o.cam || {};
  layer(x, { cam: { cx: c.cx ?? 960, cy: c.cy ?? 540, s: push(u, d, c.s0 ?? 1, c.s1) } }, (x) => {
    livingRoom(x, t, o.set || {});
    if (o.dog !== null) pup(x, t, o.dog || {});
    if (o.extra) o.extra(x);
  });
};
const vd = (x, t, u, d, fn, tint = "#26324f") =>
  layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1, 1.02) } }, (x) => {
    voidBg(x, tint, 960, 520);
    fn(x);
  });
const mind = (x, t, u, d, fn, k = 0.6) => vd(x, t, u, d, (x) => { brainHead(x, 900, 560, 1.1, k); fn(x); });
const inserts = (x, t, u, d, fns) => {
  const i = Math.min(fns.length - 1, Math.floor((u / d) * fns.length));
  fns[i](x, t, u - (i * d) / fns.length, d / fns.length);
};
/** the lead from the owner's hand to the dog's collar; slack 0 = taut */
const lead = (x, hx, hy, cx, cy, slack = 0.5) => {
  x.save();
  x.strokeStyle = "#d23b45";
  x.lineWidth = 6;
  x.lineCap = "round";
  x.beginPath();
  x.moveTo(hx, hy);
  x.quadraticCurveTo((hx + cx) / 2, Math.max(hy, cy) + 120 * slack, cx, cy);
  x.stroke();
  x.restore();
};
/** a street shot. o: { set, cam, dog, owner, walking, lead } */
const road = (x, t, u, d, o = {}) => {
  const c = o.cam || {};
  const sh = o.walking ? -u * 160 : 0;
  layer(x, { cam: { cx: c.cx ?? 960, cy: c.cy ?? 540, s: push(u, d, c.s0 ?? 1, c.s1) } }, (x) => {
    street(x, t, { shift: sh, ...(o.set || {}) });
    if (o.extra0) o.extra0(x);
    const dg = o.dog === null ? null : { x: 760, y: STREET_Y, ...(o.walking ? { walk: t * 9 } : {}), ...(o.dog || {}) };
    const ow = o.owner === null ? null : { x: 1180, y: STREET_Y, flip: true, ...(o.owner || {}) };
    if (dg) pup(x, t, dg);
    if (ow) (o.walking || ow.walk ? walker(x, t, ow) : owner(x, ow));
    if (dg && ow && o.lead !== false) lead(x, ow.x + (ow.flip ? -48 : 48) * (ow.s ?? 0.92), STREET_Y - 300 * (ow.s ?? 0.92), dg.x + (dg.flip ? -110 : 110), STREET_Y - 205, o.slack ?? 0.6);
    if (o.extra) o.extra(x);
  });
};
const room = (x, t, u, d, fn, o = {}) =>
  layer(x, { cam: { cx: 960, cy: 700, s: push(u, d, o.s0 ?? 1.3, o.s1) } }, (x) => {
    testRoom(x);
    bowl(x, 560, 860, 1);
    bowl(x, 1360, 860, 0);
    if (o.middle) bowl(x, 960, 860, 0, "#8a6fc4");
    text(x, "FULL", 560, 770, { size: 34, weight: 800, fill: "#2b2f3a", align: "center", track: 0.08 });
    text(x, "EMPTY", 1360, 770, { size: 34, weight: 800, fill: "#2b2f3a", align: "center", track: 0.08 });
    fn(x);
  });
const dogIcon = (x, px, py, s, o = {}) => dog(x, { x: px, y: py, s, rim: null, ...o });
const boxes = (x, t, u) => {
  [520, 860, 1200].forEach((bx, i) => { rect(x, bx - 90, 760, 180, 110, "#b98a55", 8); rect(x, bx - 90, 760, 180, 20, "#9c7444"); });
};
const card = (x, cx, cy, w, h, fn) => at(x, cx, cy, 0, 1, 1, () => { rect(x, -w / 2, -h / 2, w, h, "#f6efe2", 14); fn(); });

// ── the shots ───────────────────────────────────────────────────────────────────────────────────────────────────
const SH = [
  /* 1 */ { f: (x, t, u, d) => living(x, t, u, d, { cam: { cx: 900, cy: 720, s0: 1.35 }, dog: { x: 900, lie: 1, chin: 1, eyes: "closed", mouth: "pant", tail: 0 } }), p: [["SPENT", 1450, 260, "spent", TEAL]], s: [["dawn", 0, -12]] },
  /* 2 */ { f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 600 + 450 * (0.5 - 0.5 * Math.cos(u * 2.2)), walk: t * 9, flip: Math.sin(u * 2.2) < 0, eyes: "wide", tail: 0 }, extra: (x) => clockFace(x, 1680, 160, 70, 6 + u, (u * 600) % 60) }), p: [["CAN'T SETTLE", 1450, 260, "pacing", RED]], s: [["steps", 0.2, -14]] },
  /* 3 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { [[560, 0], [1360, 1]].forEach(([cx, i]) => { rect(x, cx - 320, 260, 640, 460, "#2f4561", 16); x.save(); x.strokeStyle = GOLD; x.lineWidth = 10; x.lineCap = "round"; x.setLineDash([2, 22]); x.beginPath(); x.ellipse(cx, 490, 220 * ramp(u, 0.2, 1.2), 150 * ramp(u, 0.2, 1.2), 0, 0, Math.PI * 2); x.stroke(); x.restore(); dogIcon(x, cx - 220, 520, 0.22); }); }), p: [["SAME DISTANCE?", 960, 860, "distance", GOLD]] },
  /* 4 */ { f: (x, t, u, d) => mind(x, t, u, d, (x) => { x.save(); x.strokeStyle = GOLD; x.lineWidth = 10; x.lineCap = "round"; x.beginPath(); const k = ramp(u, 0.3, 2.4, E.linear); for (let i = 0; i <= 40 * k; i++) x.lineTo(780 + i * 6, 520 + Math.sin(i * 0.5) * 40); x.stroke(); x.restore(); }, 0.9), p: [["THE BRAIN", 960, 880, "brain", GOLD]] },
  /* 5 */ { f: (x, t, u, d) => living(x, t, u, d, { dog: { x: 640, sit: 1 }, extra: (x) => { owner(x, { x: 1200, y: FLOOR, flip: true, face: { look: 0.2 } }); glow(x, 1200, 120, 140, "#fff1b0", 0.6 * ramp(u, 0.6, 1.4)); circle(x, 1200, 120, 30 * ramp(u, 0.6, 1.0, E.out), "#ffe58a"); } }) },
  /* 6 */ { f: (x, t, u, d) => inserts(x, t, u, d, [(x, t, u, d) => hall(x, t, u, d, { cam: { cx: 760, cy: 600, s0: 1.6 }, dog: { x: 640, sit: 1, head: -16 } }), (x, t, u, d) => living(x, t, u, d, { cam: { cx: 900, cy: 720, s0: 1.4 }, dog: { x: 900, lie: 1, chin: 1, eyes: "closed" } }), (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 760, cy: 700, s0: 1.7 }, dog: { x: 520, ...sniffing(t) } })]) },
  /* 7 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 760, 380, 360, 200, "#f6efe2", 22); rect(x, 1120, 440, 30, 80, "#f6efe2", 8); const v = 1 - ramp(u, 0.2, 1.6); rect(x, 784, 404, 312 * v, 152, v > 0.3 ? "#5fbf6a" : RED, 12); crossOut(x, 940, 480, 200, ramp(u, 1.8, 2.6)); }), p: [["NOT JUST ENERGY", 960, 820, "burning", RED]] },
  /* 8 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 900, cy: 600, s0: 2.1, s1: 2.25 }, dog: { x: 720, look: 0.3, eyes: "closed" }, extra: (x) => scent(x, t, 1050, 540, 500, 260, ramp(u, 0, 1)) }), p: [["THEIR NOSE", 1150, 300, "nose", GOLD]] },
  /* 9 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { dogIcon(x, 560, 680, 0.8, { lie: 1, chin: 1, eyes: "closed", rim: WARM }); const k = ramp(u, 2.6, 3.2, E.out); circle(x, 1360, 520, 120 * k, "#ffd25a"); for (let i = 0; i < 12; i++) at(x, 1360, 520, i * 30 + u * 20, 1, 1, () => alpha(x, k, () => rect(x, -8, -200, 16, 50, "#ffd25a", 8))); }), p: [["SETTLED", 560, 300, "settled", TEAL], ["HOPEFUL", 1360, 300, "hopeful", GOLD]] },
  /* 10 */ { f: (x, t, u, d) => hall(x, t, u, d, { dog: { x: 1150, ear: 1, tail: wag(t), eyes: "wide" }, owner: (x) => walker(x, t, { x: lerp(600, 900, ramp(u, 0, d, E.linear)) }) }), s: [["steps", 0.1, -16]] },
  /* 11 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 600, cy: 500, s0: 1.4 }, set: { keys: false }, dog: { x: 820, ear: lerp(0.3, 1, ramp(u, 0.6, 0.9)), eyes: u > 0.8 ? "wide" : "dot", tail: u > 0.8 ? wag(t) : 10 }, owner: (x) => { owner(x, { x: 430, pose: pose({ armR: [150, -10] }) }); lead(x, 470, lerp(380, 300, ramp(u, 0.2, 0.8)), 520, 560, 0.2); } }), s: [["office", 0.3, -14, 1.0]] },
  /* 12 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 820, cy: 600, s0: 1.7 }, dog: { x: 720, ear: 1, tail: 60 + 30 * Math.sin(t * 28), eyes: "happy", mouth: "pant" } }), p: [["EARS UP", 1200, 260, "ears", GOLD], ["TAIL GOING", 1200, 360, "tail", GOLD]] },
  /* 13 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 820, cy: 600, s0: 1.4 }, dog: { x: 720 + 90 * Math.sin(u * 6), flip: Math.cos(u * 6) < 0, walk: t * 14, ear: 1, tail: wag(t), eyes: "happy", mouth: "pant" } }) },
  /* 14 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 900, cy: 520, s0: 1.15 }, dog: { x: 520, sit: 1, ear: 1, eyes: "happy", tail: wag(t) }, extra: (x) => bubble(x, 1060, 330, 560, 300, ramp(u, 0.15, 0.5, E.out), () => { line(x, -150, -10, 0, -10, 8, "#d23b45"); text(x, "=", 40, 15, { size: 70, weight: 800, fill: "#2b2f3a", align: "center" }); circle(x, 150, -30, 40, "#ffd25a"); rect(x, 80, 20, 140, 30, "#6fa35a", 10); }) }) },
  /* 15 */ { f: (x, t, u, d) => hall(x, t, u, d, { dog: { x: 1150, jump: 0.5 + 0.4 * Math.abs(Math.sin(u * 8)), tail: wag(t), eyes: "happy", mouth: "pant", ear: 1 } }), p: [["BEFORE THE FIRST STEP", 700, 230, "before", GOLD]] },
  /* 16 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { at(x, 960, 520, -2, 1, 1, () => { rect(x, -260, -260, 520, 520, "#f6efe2", 10); ["LAUNDRY", "EMAILS", "WALK DOG", "GROCERIES"].forEach((s, i) => text(x, "☐  " + s, -200, -150 + i * 100, { size: 38, weight: 800, fill: "#2b2f3a" })); }); crossOut(x, 960, 520, 200, ramp(u, 1.2, 2.2)); }), p: [["NOT A CHORE", 960, 880, "chore", RED]] },
  /* 17 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 560, 260, 800, 520, "#f6efe2", 12); rect(x, 560, 260, 800, 80, RED, 12); for (let i = 0; i < 14; i++) rect(x, 590 + (i % 7) * 110, 370 + Math.floor(i / 7) * 190, 90, 160, "#e6dfd2", 8); const k = ramp(u, 0.3, 0.8, E.out); at(x, 1035, 560, u * 20, 1.4 * k, 1.4 * k, () => path(x, "M 0 -90 L 22 -28 L 88 -28 L 34 10 L 54 74 L 0 36 L -54 74 L -34 10 L -88 -28 L -22 -28 Z", GOLD)); text(x, "WALK", 1035, 740, { size: 30, weight: 800, fill: "#2b2f3a", align: "center" }); }), p: [["THE BIG EVENT", 960, 880, "biggest", GOLD]] },
  /* 18 */ { f: (x, t, u, d) => road(x, t, u, d, { walking: true, owner: { x: 1180, flip: false }, dog: { x: 1500 } }), p: [["THE PART PEOPLE GET WRONG", 960, 220, "wrong", RED]], s: [["dawn", 0.1, -14]] },
  /* 19 */ { f: (x, t, u, d) => road(x, t, u, d, { walking: true, owner: { x: 1150, flip: false }, dog: { x: 860, flip: false, walk: t * 7 }, slack: 0 }), p: [["KEEP MOVING", 600, 220, "moving", TEAL]] },
  /* 20 */ { f: (x, t, u, d) => road(x, t, u, d, { set: { lamp: 1080 }, owner: { x: 1500, flip: true }, dog: { x: 900, ...sniffing(t) }, slack: 0.1 }), p: [["EVERY LAMPPOST", 600, 220, "lamppost", GOLD]] },
  /* 21 */ { f: (x, t, u, d) => inserts(x, t, u, d, [(x, t, u, d) => road(x, t, u, d, { set: { grass: 1040 }, owner: null, dog: { x: 860, ...sniffing(t) }, cam: { cx: 960, cy: 700, s0: 1.5 } }), (x, t, u, d) => road(x, t, u, d, { set: { gate: 980 }, owner: null, dog: { x: 860, ...sniffing(t) }, cam: { cx: 960, cy: 700, s0: 1.5 } })]), p: [["EVERY PATCH OF GRASS", 600, 220, "grass", GOLD], ["EVERY GATE", 1400, 220, "gate", GOLD]] },
  /* 22 */ { f: (x, t, u, d) => road(x, t, u, d, { set: { lamp: 1080 }, cam: { cx: 1300, cy: 520, s0: 1.4 }, owner: { x: 1450, flip: true, pose: pose({ armL: [100, -100] }), face: { mouth: "flat" } }, dog: { x: 900, ...sniffing(t) }, slack: 0 }) },
  /* 23 */ { f: (x, t, u, d) => road(x, t, u, d, { set: { lamp: 1060 }, cam: { cx: 960, cy: 680, s0: 1.8 }, owner: null, dog: { x: 860, ...sniffing(t) }, extra: (x) => scent(x, t, 1060, 800, 240, 140, 0.8) }), p: [["THE STOPPING IS THE WALK", 960, 260, "stopping", GOLD]] },
  /* 24 */ { f: (x, t, u, d) => road(x, t, u, d, { set: { lamp: 1060 }, cam: { cx: 960, cy: 680, s0: 1.6 }, owner: null, dog: { x: 820, ...sniffing(t) }, extra0: (x) => alpha(x, 0.3 * ramp(u, 0.4, 1.2), () => dog(x, { x: 1220, y: STREET_Y, s: 0.9, color: "#e8eef8", dark: "#cfd8e6", light: "#ffffff", flip: true, rim: null })), extra: (x) => scent(x, t, 1060, 800, 300, 160, 1) }) },
  /* 25 */ { f: (x, t, u, d) => road(x, t, u, d, { set: { lamp: 1060 }, cam: { cx: 960, cy: 600, s0: 1.4 }, owner: null, dog: { x: 820, ...sniffing(t) }, extra: (x) => { scent(x, t, 1060, 800, 300, 160, 1); alpha(x, ramp(u, 0.3, 0.8), () => card(x, 1300, 420, 380, 260, () => { text(x, "INFO", 0, -70, { size: 34, weight: 800, fill: "#2b2f3a", align: "center", track: 0.1 }); for (let i = 0; i < 3; i++) rect(x, -140, -30 + i * 50, 280 - i * 60, 18, "#b8c4d6", 9); })); } }), p: [["REAL INFORMATION", 600, 220, "information", TEAL]] },
  /* 26 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { card(x, 960, 500, 640, 420, () => { text(x, "♂", -150, 60, { size: 200, weight: 800, fill: ICE, align: "center" }); text(x, "♀", 150, 60, { size: 200, weight: 800, fill: RED, align: "center" }); }); }), p: [["MALE OR FEMALE", 960, 860, "male", GOLD]] },
  /* 27 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { card(x, 960, 500, 640, 420, () => { dogIcon(x, -60, 120, 0.55, { rim: null }); const k = ramp(u, 0.6, 1.2); x.save(); x.strokeStyle = "#3aa35a"; x.lineWidth = 22; x.lineCap = "round"; x.beginPath(); x.moveTo(130, -10); x.lineTo(130 + 40 * k, -10 + 40 * k); if (k >= 1) x.lineTo(250, -120); x.stroke(); x.restore(); }); }), p: [["FAMILIAR?", 960, 860, "familiar", TEAL]] },
  /* 28 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { const k = ramp(u, 0.2, 1.2, E.out); rect(x, 560, 300, 400 , 460, "#f6efe2", 8); at(x, 960, 300, 0, k, 1, () => rect(x, 0, 0, 400, 460, "#efe6d4", 8)); for (let i = 0; i < 6; i++) { rect(x, 600, 360 + i * 60, 320, 14, "#c9bfa9", 7); alpha(x, k, () => rect(x, 1000, 360 + i * 60, 320, 14, "#c9bfa9", 7)); } line(x, 960, 300, 960, 760, 6, "#b8ad97"); }), p: [["A NEW PAGE", 960, 860, "page", GOLD]] },
  /* 29 */ { f: (x, t, u, d) => mind(x, t, u, d, (x) => glow(x, 910, 500, 260, GOLD, 0.3 + 0.2 * Math.sin(u * 6)), 1), p: [["REAL MENTAL EFFORT", 960, 880, "mental", GOLD]] },
  /* 30 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 560, 260, 800, 520, "#2f4561", 16); x.save(); x.strokeStyle = rgba("#f6efe2", 0.6); x.lineWidth = 8; x.beginPath(); x.ellipse(960, 520, 180, 120, 0, 0, Math.PI * 2); x.stroke(); x.restore(); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; circle(x, 960 + Math.cos(a) * 180, 520 + Math.sin(a) * 120, 16 * ramp(u, 0.2 + i * 0.12, 0.4 + i * 0.12, E.out), GOLD); } }), p: [["SHORT · LOTS OF SNIFFING", 960, 860, "sniffing", GOLD]] },
  /* 31 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 260, 260, 800, 520, "#2f4561", 16); x.save(); x.strokeStyle = rgba("#f6efe2", 0.6); x.lineWidth = 8; x.beginPath(); x.ellipse(660, 520, 340, 200, 0, 0, Math.PI * 2); x.stroke(); x.restore(); dogIcon(x, 1450, 760, 0.8, { walk: t * 9, x: 1350 + 120 * Math.sin(u * 3), flip: Math.cos(u * 3) < 0, rim: WARM }); }), p: [["LONG · NO STOPS", 660, 860, "long", TEAL]] },
  /* 32 */ { f: (x, t, u, d) => road(x, t, u, d, { set: { grass: 980 }, owner: { x: 1400, flip: true }, dog: { x: 840, ...sniffing(t) }, slack: 0 }) },
  /* 33 */ { f: (x, t, u, d) => road(x, t, u, d, { set: { grass: 980 }, owner: { x: 1300, flip: true, face: { look: 0.3 } }, dog: { x: 840, ...sniffing(t) }, slack: 1 }), p: [["GIVE THEM A MOMENT", 960, 220, "moment", TEAL]] },
  /* 34 */ { f: (x, t, u, d) => road(x, t, u, d, { set: { grass: 980 }, cam: { cx: 940, cy: 700, s0: 1.7 }, owner: null, dog: { x: 840, ...sniffing(t) } }), p: [["NOT DIFFICULT", 1250, 400, "difficult", TEAL]] },
  /* 35 */ { f: (x, t, u, d) => road(x, t, u, d, { set: { grass: 980 }, cam: { cx: 960, cy: 560, s0: 1.3 }, owner: null, dog: { x: 840, ...sniffing(t) }, extra: (x) => { for (let i = 0; i < 4; i++) { const k = ((u * 0.5 + i / 4) % 1); alpha(x, 1 - k, () => card(x, 1000 + i * 40, 820 - k * 500, 160, 110, () => { for (let j = 0; j < 3; j++) rect(x, -60, -30 + j * 26, 120, 10, "#b8c4d6", 5); })); } } }), p: [["CATCHING UP", 600, 230, "catching", GOLD]] },
  /* 36 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => headline(x, "HERE'S WHERE IT GETS", 960, 470, ramp(u, 0.1, 0.5), { size: 60, fill: "#f6efe2", glow: null })), p: [["INTERESTING", 960, 600, "interesting", GOLD]], s: [["swell", 0.6, -14]] },
  /* 37 */ { f: (x, t, u, d) => road(x, t, u, d, { owner: null, dog: { x: 860, look: 0.4, ear: 0.8 }, extra: (x) => alpha(x, 0.18 * ramp(u, 0.6, 1.8), () => rect(x, -600, -300, 3120, 1600, "#ff9ab0")) }), p: [["HOW THEY SEE THE WORLD", 960, 220, "world", GOLD]] },
  /* 38 */ { f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d) } }, (x) => { voidBg(x, "#3a2f28", 960, 560); rect(x, 300, 700, 1320, 24, "#5a432d"); scholar(x, { x: 700, y: 960, s: 0.72, hat: false, hair: "bun", look: 0.5, outfit: { hoodie: "#2f6b55", dark: "#245446", shade: "#1d453a", strings: "#2f6b55" } }); scholar(x, { x: 1220, y: 960, s: 0.72, hat: false, look: -0.5, outfit: { hoodie: "#4a3b5e", dark: "#3a2e4b", shade: "#30263d", strings: "#4a3b5e" } }); }), p: [["CHARLOTTE DURANTON", 700, 260, "charlotte", GOLD], ["ALEXANDRA HOROWITZ", 1220, 260, "alexandra", GOLD]] },
  /* 39 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { for (let i = 0; i < 20; i++) { const k = ramp(u, i * 0.04, i * 0.04 + 0.25, E.out); if (k > 0) dogIcon(x, 520 + (i % 5) * 220, 420 + Math.floor(i / 5) * 140, 0.3 * k, { tail: wag(t + i, 0.5) }); } }), p: [["20 PET DOGS", 960, 200, "20", GOLD]] },
  /* 40 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { for (let i = 0; i < 20; i++) { const g = i % 2, k = ramp(u, 0.3, 1.2); dogIcon(x, lerp(520 + (Math.floor(i / 2) % 5) * 220, (g ? 1180 : 420) + (Math.floor(i / 2) % 2) * 220, k), 420 + Math.floor(i / 4) * 140 * (1 - k) + k * (360 + Math.floor(i / 4) * 110), 0.3); } alpha(x, ramp(u, 1.0, 1.4), () => text(x, "NOSEWORK", 530, 330, { size: 40, weight: 800, fill: GOLD, align: "center", track: 0.08 })); }), p: [["TWO WEEKS", 960, 200, "two", GOLD]] },
  /* 41 */ { f: (x, t, u, d) => layer(x, { cam: { cx: 860, cy: 640, s: push(u, d, 1.25) } }, (x) => { testRoom(x); boxes(x, t, u); const bx = [520, 860, 1200][Math.min(2, Math.floor(u * 1.2))]; pup(x, t, { x: bx - 180, ...sniffing(t), tail: wag(t, 0.6) }); if (u > 2) { circle(x, 1200, 750, 16, "#a5642f"); glow(x, 1200, 750, 80, GOLD, 0.6); } }), p: [["NOSEWORK", 1400, 300, "searching", GOLD]] },
  /* 42 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { for (let i = 0; i < 20; i++) { const g = i % 2; dogIcon(x, (g ? 1180 : 420) + (Math.floor(i / 2) % 2) * 220, 360 + Math.floor(i / 4) * 110, 0.3); } text(x, "NOSEWORK", 530, 240, { size: 40, weight: 800, fill: GOLD, align: "center", track: 0.08 }); alpha(x, ramp(u, 0.3, 0.7), () => text(x, "HEELWORK", 1290, 240, { size: 40, weight: 800, fill: TEAL, align: "center", track: 0.08 })); }) },
  /* 43 */ { f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 600, s: push(u, d, 1.1) } }, (x) => { testRoom(x); walker(x, t, { x: lerp(700, 1300, ramp(u, 0, d, E.linear)), y: 860 }); pup(x, t, { x: lerp(440, 1040, ramp(u, 0, d, E.linear)), y: 860, walk: t * 8, look: 0.6, ear: 0.6 }); }), p: [["HEELWORK", 1500, 300, "neatly", TEAL]] },
  /* 44 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { [560, 1360].forEach((cx) => { owner(x, { x: cx + 120, y: 820, s: 0.55, rim: null, flip: true }); dogIcon(x, cx - 60, 820, 0.5, { sit: 1, eyes: "happy", tail: wag(t) }); }); }), p: [["TIME WITH OWNERS", 960, 200, "owners", TEAL]] },
  /* 45 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { [560, 1360].forEach((cx) => { owner(x, { x: cx + 120, y: 820, s: 0.55, rim: null, flip: true, pose: pose({ armR: [70, 0] }) }); dogIcon(x, cx - 60, 820, 0.5, { sit: 1, eyes: "happy", tail: wag(t) }); const k = ramp(u, 0.6, 1.0, E.out); circle(x, cx + 50, 560, 14 * k, "#a5642f"); }); }), p: [["FOOD REWARDS", 960, 200, "food", TEAL]] },
  /* 46 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { [560, 1360].forEach((cx, i) => { dogIcon(x, cx - 60, 760, 0.6, i ? { sit: 1 } : { ...sniffing(t), rim: { color: GOLD, width: 8, dx: 0, dy: 0 } }); text(x, i ? "HEELWORK" : "NOSEWORK", cx, 880, { size: 34, weight: 800, fill: i ? TEAL : GOLD, align: "center" }); }); glow(x, 560, 640, 260, GOLD, 0.3 * ramp(u, 0.4, 1.4)); }), p: [["SNIFFING + SEARCHING", 960, 220, "sniffing", GOLD]] },
  /* 47 */ { f: (x, t, u, d) => room(x, t, u, d, () => {}, { middle: false }), p: [["THE TEST", 960, 220, "test", GOLD]] },
  /* 48 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { glow(x, 560, 820, 220, GOLD, 0.5 * ramp(u, 0.6, 1.2)); pup(x, t, { x: 400, y: 860, s: 0.7, ...sniffing(t), tail: wag(t) }); }), p: [["ALWAYS FOOD", 560, 300, "always", TEAL]] },
  /* 49 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { pup(x, t, { x: 1200, y: 860, s: 0.7, ...sniffing(t), tail: 0, eyes: "dot" }); }), p: [["NEVER", 1360, 300, "never", RED]] },
  /* 50 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { alpha(x, ramp(u, 0.3, 0.8), () => text(x, "?", 960, 700, { size: 160, weight: 800, fill: "#8a6fc4", align: "center" })); }, { middle: true }), p: [["THE MIDDLE BOWL", 960, 220, "middle", GOLD]] },
  /* 51 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { pup(x, t, { x: lerp(320, 800, ramp(u, 0.2, 2.6)), y: 860, s: 0.7, walk: t * 12, tail: wag(t), ear: 1, eyes: "happy" }); }, { middle: true }), p: [["HOPEFUL", 960, 220, "hopeful", GOLD]], s: [["steps", 0.3, -16]] },
  /* 52 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { pup(x, t, { x: 800, y: 860, s: 0.7, tail: wag(t), ear: 1, eyes: "happy" }); bubble(x, 900, 520, 240, 150, ramp(u, 0.1, 0.4), () => bowl(x, 0, 30, 1)); }, { middle: true }) },
  /* 53 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { pup(x, t, { x: lerp(320, 420, ramp(u, 0, 0.8)), y: 860, s: 0.7, walk: u < 0.8 ? t * 6 : null, tail: 0, ear: 0.2, eyes: "sad", head: 10 }); }, { middle: true }), p: [["HESITATES", 960, 220, "hesitates", TEAL]] },
  /* 54 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { const m = ramp(u, 0, d, E.linear); pup(x, t, { x: lerp(740, 860, m), y: 872, s: 0.46, walk: t * 7, tail: 15, rim: { color: GOLD, width: 14, dx: 0, dy: 0 } }); pup(x, t, { x: lerp(620, 740, m), y: 1010, s: 0.6, walk: t * 7 + 1.6, tail: 15, rim: { color: TEAL, width: 14, dx: 0, dy: 0 } }); text(x, "BEFORE", 420, 470, { size: 40, weight: 800, fill: "#2b2f3a" }); }, { middle: true }), p: [["THE SAME", 960, 220, "same", TEAL]] },
  /* 55 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { pup(x, t, { x: lerp(740, 900, ramp(u, 0.3, 1.2)), y: 872, s: 0.46, walk: t * 13, tail: wag(t), eyes: "happy", ear: 1, rim: { color: GOLD, width: 14, dx: 0, dy: 0 } }); text(x, "NOSEWORK · AFTER", 420, 470, { size: 40, weight: 800, fill: GOLD }); }, { middle: true }), p: [["TWO WEEKS", 960, 220, "two", GOLD]] },
  /* 56 */ { f: (x, t, u, d) => room(x, t, u, d, (x) => { const m = ramp(u, 0, d, E.linear); pup(x, t, { x: lerp(620, 740, m), y: 1010, s: 0.6, walk: t * 7 + 1.6, tail: 15, rim: { color: TEAL, width: 14, dx: 0, dy: 0 } }); text(x, "HEELWORK · AFTER", 420, 470, { size: 40, weight: 800, fill: TEAL }); }, { middle: true }), p: [["NO CLEAR CHANGE", 960, 220, "change", TEAL]] },
  /* 57 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { at(x, 960, 520, -2, 1, 1, () => { rect(x, -340, -230, 680, 460, "#f6efe2", 12); text(x, "CONCLUSION", 0, -150, { size: 40, weight: 800, fill: "#2b2f3a", align: "center", track: 0.1 }); for (let i = 0; i < 4; i++) rect(x, -260, -70 + i * 60, 520 * ramp(u, 0.3 + i * 0.4, 0.7 + i * 0.4), 18, "#b8c4d6", 9); }); dogIcon(x, 1480, 860, 0.5, { ...sniffing(t), rim: WARM }); }) },
  /* 58 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { circle(x, 960, 400, 110, "#ffd25a"); glow(x, 960, 400, 300, "#ffd25a", 0.4); dogIcon(x, 900, 900, 0.9, { sit: 1, eyes: "happy", tail: wag(t), rim: WARM }); }), p: [["MORE OPTIMISTIC", 960, 200, "optimistic", GOLD]], s: [["signal", 0.2, -16]] },
  /* 59 */ { f: (x, t, u, d) => layer(x, { cam: { cx: 860, cy: 640, s: push(u, d, 1.25) } }, (x) => { testRoom(x); boxes(x, t, u); pup(x, t, { x: 680, ...sniffing(t) }); }), p: [["DAILY NOSEWORK EXERCISE", 860, 300, "nose", GOLD]] },
  /* 60 */ { f: (x, t, u, d) => road(x, t, u, d, { walking: true, owner: { x: 1180, flip: false }, dog: { x: 1500 } }), p: [["NOT AN ORDINARY WALK", 960, 220, "ordinary", RED]] },
  /* 61 */ { f: (x, t, u, d) => road(x, t, u, d, { walking: true, owner: { x: 1180, flip: false }, dog: { x: 1500 }, extra: (x) => alpha(x, ramp(u, 0.6, 1.2), () => text(x, "?", 1350, 420, { size: 140, weight: 800, fill: "#f6efe2", align: "center" })) }), p: [["NOT PROOF", 960, 220, "prove", TEAL]] },
  /* 62 */ { f: (x, t, u, d) => road(x, t, u, d, { set: { grass: 980 }, owner: { x: 1300, flip: true }, dog: { x: 840, ...sniffing(t) }, slack: 1 }), p: [["NOT WASTED TIME", 960, 220, "wasted", GOLD]] },
  /* 63 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { pill(x, "BAD HABIT", 960, 500, 1, { accent: RED, size: 60 }); crossOut(x, 960, 500, 170, ramp(u, 0.3, 1.0)); }) },
  /* 64 */ { f: (x, t, u, d) => hall(x, t, u, d, { cam: { cx: 600, cy: 520, s0: 1.4 }, dog: { x: 820, sit: 1, ear: 0.8, look: 0.3 }, extra: (x) => { line(x, 470, 368, 470, 520, 8, "#d23b45"); } }), p: [["TOMORROW'S WALK", 1200, 240, "tomorrow", GOLD]] },
  /* 65 */ { f: (x, t, u, d) => road(x, t, u, d, { set: { grass: 980 }, owner: { x: 1300, flip: true }, dog: { x: 840, ...sniffing(t), tail: wag(t, 0.6) }, slack: 1 }), p: [["LET THEM SNIFF", 960, 220, "sniff", GOLD]] },
  /* 66 */ { f: (x, t, u, d) => road(x, t, u, d, { walking: true, set: { grass: 1700 - u * 160 }, owner: { x: 1180, flip: false }, dog: { x: 1500 } }) },
  /* 67 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { x.save(); x.strokeStyle = rgba("#f6efe2", 0.6); x.lineWidth = 10; x.beginPath(); x.moveTo(360, 700); x.bezierCurveTo(700, 300, 1200, 800, 1560, 380); x.stroke(); x.restore(); [[560, 520], [960, 560], [1360, 520]].forEach(([px, py], i) => circle(x, px, py, 22 * ramp(u, 0.3 + i * 0.5, 0.6 + i * 0.5, E.out), GOLD)); }), p: [["A FEW GOOD STOPS", 960, 220, "few", GOLD]] },
  /* 68 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 460, 260, 1000, 560, "#2f4561", 16); for (let i = 0; i < 4; i++) { rect(x, 460, 340 + i * 130, 1000, 14, rgba("#f6efe2", 0.2)); rect(x, 560 + i * 260, 260, 14, 560, rgba("#f6efe2", 0.2)); } x.save(); x.strokeStyle = GOLD; x.lineWidth = 10; x.lineCap = "round"; x.beginPath(); x.moveTo(566, 800); x.lineTo(566, 474); const k = ramp(u, 0.3, 1.4); x.lineTo(566 + 520 * k, 474); x.stroke(); x.restore(); }), p: [["CHANGE THE ROUTE", 960, 900, "route", TEAL]] },
  /* 69 */ { f: (x, t, u, d) => road(x, t, u, d, { set: { gate: 1300, eve: 0 }, owner: { x: 1180, flip: false }, walking: true, dog: { x: 1500 }, extra: (x) => scent(x, t, 1100, 700, 1400, 300, 0.8) }), p: [["NEW SMELLS", 960, 220, "smells", GOLD]] },
  /* 70 */ { f: (x, t, u, d) => road(x, t, u, d, { cam: { cx: 1100, cy: 520, s0: 1.3 }, owner: { x: 1250, flip: true, pose: pose({ armL: [-20, -60], armR: [-20, -60] }), face: { mouth: "flat", brows: "worried" } }, dog: { x: 800, ear: 0.4, look: 0.5, tail: 0 }, slack: 0 }), p: [["SLOW DOWN", 1500, 240, "slow", TEAL]] },
  /* 71 */ { f: (x, t, u, d) => road(x, t, u, d, { cam: { cx: 1100, cy: 520, s0: 1.3 }, owner: { x: 1250, flip: true, face: { eyes: u > 1.2 ? "closed" : "dot" } }, dog: { x: 800, ear: 0.7, look: 0.5, tail: wag(t, 0.5) }, slack: ramp(u, 0, 1.2) }), p: [["LOOSEN · BREATHE", 1500, 240, "loosen", TEAL]], s: [["breath", 1.6, -12]] },
  /* 72 */ { f: (x, t, u, d) => road(x, t, u, d, { cam: { cx: 960, cy: 560, s0: 1.5 }, owner: { x: 1180, flip: true }, dog: { x: 800, look: 1, ear: 0.8, eyes: "wide" }, slack: 0.8 }), p: [["PAYING ATTENTION", 600, 240, "paying", GOLD]] },
  /* 73 */ { f: (x, t, u, d) => road(x, t, u, d, { set: { eve: 1 }, walking: true, owner: { x: 1180, flip: false }, dog: { x: 1500 } }), p: [["NOT JUST EXERCISE", 960, 220, "exercise", TEAL]] },
  /* 74 */ { f: (x, t, u, d) => vd(x, t, u, d, (x) => { rect(x, 560, 300, 800, 300, "#2a1d24", 16); for (let i = 0; i < 26; i++) circle(x, 580 + (i % 13) * 63, i < 13 ? 320 : 580, 10, Math.floor(u * 6 + i) % 2 ? "#ffd88a" : "#7a5a2a"); text(x, "THE MAIN EVENT", 960, 475, { size: 70, weight: 800, fill: GOLD, align: "center", glow: ["#ff9a3c", 2, 14, 0.6] }); dogIcon(x, 900, 900, 0.7, { eyes: "happy", tail: wag(t), rim: WARM }); }) },
  /* 75 */ { f: (x, t, u, d) => road(x, t, u, d, { set: { eve: 1 }, cam: { cx: 900, cy: 640, s0: 2.0 }, owner: null, dog: { x: 760, ...sniffing(t) }, extra: (x) => scent(x, t, 1000, 760, 400, 220, 1) }), p: [["THEIR NOSE", 1150, 330, "nose", GOLD]] },
  /* 76 */ { f: (x, t, u, d) => road(x, t, u, d, { set: { eve: 1 }, walking: true, owner: { x: 1050, flip: false, face: { look: 0.4 } }, dog: { x: 1350, look: -0.2 } }), p: [["BESIDE YOU", 960, 220, "beside", GOLD]] },
  /* 77 */ { f: (x, t, u, d) => road(x, t, u, d, { set: { eve: 1 }, walking: true, cam: { cx: 1200, cy: 560, s0: 1.2, s1: 0.85 }, owner: { x: 1050, flip: false }, dog: { x: 1350 } }), s: [["signal", 4.0, -16]] },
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
  if (!o.noPills) layer(x, {}, (x) => PILLS[i].forEach((p) => pill(x, p.str, p.px, p.py, ramp(u, p.at, p.at + 0.25, E.out), { accent: p.acc, size: 34 })));
  finish(x, frame, 0.55, 0.035);
  const fin = ramp(t, END - 1.2, END - 0.2);
  const open = 1 - ramp(t, 0, 0.4);
  if (!o.noFade && (fin > 0 || open > 0)) alpha(x, Math.max(fin, open), () => rect(x, 0, 0, W, H, "#000"));
};
