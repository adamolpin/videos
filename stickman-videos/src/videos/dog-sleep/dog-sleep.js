// dog-sleep.js — Video 12, "Psychology of Dogs That Sleep With You (What They're Actually Telling You)" (Stickman Explainer
// over the Sollo voiceover at 1.25x). 56 shots, each starting on its own words (k). One sleeper only ("you"), faceless; the
// dog pressed against their legs or side. No couple framing. On-screen numbers only as spoken: 42 DOGS. The sleep-lab
// study stays a simple dog-on-a-mat diagram (soft waves, no axes or values). Calm vet beat. CTAs open/end; end card → V5.
import { C, E, W, H, STAND, alpha, at, circle, ellipse, figure, finish, glow, layer, lerp, line, linGrad, path, ramp, rect, rgba, text, voidBg, walk, wob } from "../../stickman/kit.js";
import { GOLD, TEAL, RED, ICE, pill, bubble, flatMap, flat } from "../../stickman/broll.js";
import { dog, hallway, livingRoom, brainHead, crossOut, heart, testRoom, bedroom, sleeper, OUTFIT, WARM, FLOOR } from "../dog-leave-house/dog.js";
import { WORDS } from "./words.js";

export const FPS = 24;
export const SECONDS = 222.8;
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
const SEAT = pose({ bob: 105, legL: [82, -84], legR: [78, -80], armL: [30, 40], armR: [24, 46] });
const PET = pose({ bob: 105, legL: [82, -84], legR: [78, -80], armL: [30, 40], armR: [70, 30] });
const toddler = (x, o = {}) => figure(x, { tone: "hero", hair: "quiff", outfit: { hoodie: "#f4b748", dark: "#d69a30", shade: "#b98428", strings: "#fff" }, y: FLOOR, s: 0.45, rim: WARM, ...o, face: FACELESS });
const parent = (x, o = {}) => figure(x, { tone: "hero", hair: "bun", outfit: { hoodie: "#c76b8a", dark: "#a85872", shade: "#8e4a61", strings: "#f6efe2" }, rim: WARM, y: FLOOR, s: 0.85, ...o, face: FACELESS });
const vet = (x, o = {}) => figure(x, { tone: "hero", hair: "bun", outfit: { hoodie: "#f4f6f9", dark: "#d9dee6", shade: "#c2c8d2", strings: "#9fb8e8" }, rim: null, y: FLOOR, s: 0.9, ...o, face: FACELESS });
const PALE = { color: "#a9adb5", dark: "#6e737b", light: "#d4d8de" }; // an unfamiliar dog

// ── sets ────────────────────────────────────────────────────────────────────────────────────────────────────────
const vd = (x, t, u, d, fn, tint = "#26324f") => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1, 1.02) } }, (x) => { voidBg(x, tint, 960, 520); fn(x); });
/** the dog lying along the sleeper, in front of the blanket (pressed against their legs: spot "legs", or side: "side") */
const SPOT = { legs: 640, side: 470 };
const snugDog = (x, t, bx, o = {}) =>
  dog(x, { x: bx + (SPOT[o.spot ?? "legs"] ?? o.spot), y: 700, s: 0.62, lie: 1, chin: 1, eyes: "closed", ear: 0.2, tail: 10, flip: true, rim: WARM, ...o });
/** the bedroom at night: one sleeper (faceless), the dog against them. o: { bx, cam, dog, sleeper, extra, under } */
const bed = (x, t, u, d, o = {}) => {
  const c = o.cam || {};
  const bx = o.bx ?? 300;
  layer(x, { cam: { cx: c.cx ?? 960, cy: c.cy ?? 540, s: push(u, d, c.s0 ?? 1, c.s1) } }, (x) => {
    bedroom(x, t, { bx });
    if (o.sleeper !== false) sleeper(x, t, { bx, eyes: false, ...(o.sleepO || {}) });
    if (o.under) o.under(x);
    if (o.dog !== null && o.dog !== false) snugDog(x, t, bx, o.dog || {});
    if (o.extra) o.extra(x);
  });
};
const CLOSE = { cx: 900, cy: 640, s0: 1.55 };
const living = (x, t, u, d, o = {}) => {
  const c = o.cam || {};
  layer(x, { cam: { cx: c.cx ?? 960, cy: c.cy ?? 540, s: push(u, d, c.s0 ?? 1, c.s1) } }, (x) => {
    livingRoom(x, t, o.set || {});
    if (o.extra) o.extra(x);
  });
};
/** the owner on the sofa, the dog lying against them; o.pet: a hand on the dog */
const couch = (x, t, u, d, o = {}) =>
  living(x, t, u, d, {
    cam: o.cam || { cx: 620, cy: 600, s0: 1.35 },
    extra: (x) => {
      owner(x, { x: 380, y: 850, s: 0.85, pose: o.pet ? PET : SEAT });
      if (!o.noDog) dog(x, { x: 600, y: 690, s: 0.6, lie: 1, chin: 1, eyes: o.eyes ?? "closed", ear: 0.3, tail: 10, flip: true, rim: WARM, ...(o.dogO || {}) });
      if (o.extra) o.extra(x);
    },
  });
/** the plain test room, a door at the right */
const room = (x, t, u, d, fn, o = {}) =>
  layer(x, { cam: { cx: 960, cy: 560, s: push(u, d, o.s0 ?? 1.05) } }, (x) => {
    testRoom(x);
    if (o.door !== false) { rect(x, 1500, 420, 220, 440, "#cfd4dc"); rect(x, 1510, 430, 200, 430, o.doorOpen ? "#f4efe2" : "#9aa3b0"); }
    fn(x);
  });
const chair = (x, cx, y = 860) => {
  rect(x, cx - 70, y - 330, 22, 330, "#6b4b2f", 8);
  rect(x, cx - 80, y - 170, 170, 26, "#8a6440", 10);
  rect(x, cx + 60, y - 150, 20, 150, "#6b4b2f", 6);
  rect(x, cx - 70, y - 150, 20, 150, "#6b4b2f", 6);
};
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
/** icons of n dogs popping in */
const dogGrid = (x, u, n, cx, cy, perRow = 14, gap = 96, ds = 0.17) => {
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / perRow), c = i % perRow;
    const k = ramp(u, 0.2 + i * 0.03, 0.4 + i * 0.03, E.out);
    if (k <= 0) continue;
    dog(x, { x: cx - ((perRow - 1) * gap) / 2 + c * gap, y: cy + r * 120, s: ds * k, rim: null, tail: 30, ...(i % 5 === 2 ? { color: "#2b2b2f", dark: "#111114", light: "#f4f4f6" } : i % 4 === 1 ? { color: "#d9c39a", dark: "#8f7a55", light: "#f3e6c8" } : {}) });
  }
};
/** soft wavy sleep lines (no axes, no values): amp, freq */
const sleepWaves = (x, t, cx, cy, w, amp, freq, color = "#9fb8e8", n = 3) => {
  x.save();
  x.lineCap = "round";
  for (let k = 0; k < n; k++) {
    x.strokeStyle = rgba(color, 0.85 - k * 0.2);
    x.lineWidth = 7;
    x.beginPath();
    for (let i = 0; i <= 60; i++) x.lineTo(cx - w / 2 + (i / 60) * w, cy + k * 34 + Math.sin(i * freq + t * 2 + k) * amp);
    x.stroke();
  }
  x.restore();
};
/** the dog asleep on a mat with a sensor cap (the sleep-lab diagram) */
const labMat = (x, t, cx = 900, o = {}) => {
  ellipse(x, cx, 860, 300, 40, "#7a8aa8");
  dog(x, { x: cx, y: 860, s: 0.85, lie: 1, chin: o.chin ?? 1, eyes: o.eyes ?? "closed", ear: 0.3, tail: 10, rim: WARM });
  for (let i = 0; i < 6; i++) { const a = Math.PI * (1.1 + i * 0.16); circle(x, cx + 165 * 0.85 + Math.cos(a) * 52, 860 - 72 * 0.85 + Math.sin(a) * 52, 7, i % 2 ? ICE : TEAL); }
};
/** a puppy pile: n small dogs lying close together around (cx, cy) */
const pile = (x, t, cx, cy, s = 0.34, warmK = 0) => {
  if (warmK > 0) glow(x, cx, cy - 40, 320, "#ffb27a", 0.5 * warmK);
  const P = [[-150, 0, false], [0, -14, true], [150, 4, false], [-80, 36, true], [80, 40, false]];
  P.forEach(([dx, dy, fl], i) => dog(x, { x: cx + dx, y: cy + dy, s, lie: 1, chin: 1, eyes: "closed", ear: 0.2, tail: 10, flip: fl, rim: WARM, head: 3 * Math.sin(t * 1.4 + i) }));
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
/** molecules drifting up from (cx, cy) */
const rising = (x, u, cx, cy, k = 1) => { for (let i = 0; i < 4; i++) { const p = (u * 0.35 + i * 0.25) % 1; alpha(x, k * Math.sin(p * Math.PI), () => molecule(x, cx + (i - 1.5) * 60, cy - p * 260, 0.6, u * 20 + i * 40)); } };
const thought = (x, cx, cy, k, fn) => bubble(x, cx, cy, 300, 200, k, fn);
/** a red arrow pointing at (px, py) from the upper left */
const arrow = (x, px, py, k = 1, ang = 60) =>
  alpha(x, k, () => at(x, px, py, ang, 1, 1, () => { line(x, -190, 0, -40, 0, 22, RED); path(x, "M -50 -40 L 10 0 L -50 40 Z", RED); }));
/** end-screen-safe stage: plain background, nothing right of x = 1240 */
const safeStage = (x, fn) =>
  layer(x, {}, (x) => {
    x.fillStyle = linGrad(x, 0, 0, 0, H, [[0, "#232d47"], [1, "#171e30"]]);
    x.fillRect(0, 0, W, H);
    glow(x, 620, 640, 640, "#ffd9a6", 0.1);
    fn(x);
  });
/** the end-screen-safe bedroom: a plain wall, the bed on the left (x 80–980) */
const safeBed = (x, t, fn) =>
  safeStage(x, (x) => {
    rect(x, 0, FLOOR, 1240, 12, rgba("#f6efe2", 0.2), 6);
    rect(x, 40, 420, 60, 460, "#5a3f2c", 12);
    rect(x, 80, 640, 900, 150, "#e9e4da", 16);
    rect(x, 80, 780, 900, 30, "#5a3f2c", 8);
    rect(x, 80, 810, 30, 70, "#4a3324");
    rect(x, 950, 810, 30, 70, "#4a3324");
    ellipse(x, 190, 625, 110, 40, "#f6f2ea");
    fn(x);
  });

// ── the shots (k = the words the shot starts on) ──────────────────────────────────────────────────────────────────
const SH = [
  // COLD OPEN
  /* 1 */ { k: "", f: (x, t, u, d) => bed(x, t, u, d, { dog: { spot: "legs", chin: ramp(u, 1.0, 2.2), eyes: u > 2.0 ? "closed" : "dot", ear: lerp(0.6, 0.2, ramp(u, 0.8, 2.2)) } }) },
  /* 2 */ { k: "or presses their full weight", f: (x, t, u, d) => bed(x, t, u, d, { cam: { cx: 820, cy: 640, s0: 1.5, s1: 1.6 }, dog: { spot: "side", chin: 1 } }) },
  /* 3 */ { k: "most people assume", f: (x, t, u, d) => bed(x, t, u, d, { cam: { cx: 960, cy: 560, s0: 1.05 }, dog: { spot: "legs" } }), p: [["WARMTH?", 560, 260, "warmth", RED], ["HABIT?", 1360, 260, "habit", RED]] },
  /* 4 */ { k: "it's actually more specific", f: (x, t, u, d) => vd(x, t, u, d, (x) => brainHead(x, 960, 560, 1.0, ramp(u, 0.2, 1.4) * 0.7)), p: [["MORE SPECIFIC", 960, 220, "specific", GOLD], ["THE SCIENCE IS CLEARER", 960, 880, "clearer", TEAL]] },
  /* 5 */ { k: "like and subscribe if", f: (x, t, u, d) => bed(x, t, u, d, { cam: { cx: 760, cy: 620, s0: 1.3 }, dog: { spot: "legs" } }), p: [["LIKE", 1380, 360, "like", TEAL], ["SUBSCRIBE", 1380, 470, "subscribe", RED]], s: [["signal", 1.4, -18]] },
  // SOCIAL SLEEPERS
  /* 6 */ { k: "dogs are social sleepers", f: (x, t, u, d) => vd(x, t, u, d, (x) => pile(x, t, 960, 760, 0.4)), p: [["SOCIAL SLEEPERS", 960, 220, "social", GOLD], ["FROM BIRTH", 960, 900, "birth", TEAL]] },
  /* 7 */ { k: "puppies spend their first", f: (x, t, u, d) => vd(x, t, u, d, (x) => pile(x, t, 960, 760, 0.4, ramp(u, 2.0, 3.0))), p: [["A TIGHT PILE", 960, 220, "pile", GOLD], ["HEAT + SAFETY", 960, 900, "sharing", TEAL]] },
  /* 8 */ { k: "that closeness doesn't just vanish", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 300, GOLD, 0.35); dog(x, { x: 980, y: 860, s: 0.9, sit: 1, look: 0.3, ear: 0.8, rim: WARM, tail: wag(t, 0.4) }); }), p: [["IT DOESN'T VANISH", 960, 220, "vanish", GOLD]] },
  /* 9 */ { k: "what often changes", f: (x, t, u, d) => bed(x, t, u, d, { cam: { cx: 960, cy: 560, s0: 1.05 }, dog: false, extra: (x) => dog(x, { x: lerp(1500, 1320, ramp(u, 0, 1.4)), y: FLOOR, s: 0.75, sit: ramp(u, 1.3, 1.8), look: -0.6, ear: 0.8, rim: WARM, tail: wag(t, 0.6), flip: true, walk: u < 1.4 ? t * 8 : null }) }), p: [["WHO THEY CHOOSE", 960, 220, "choose", GOLD], ["REAL MEANING", 960, 340, "meaning", TEAL]] },
  // ATTACHMENT
  /* 10 */ { k: "when your dog picks your bed", f: (x, t, u, d) => { const i = u < 1.2 ? 0 : u < 2.3 ? 1 : 2; bed(x, t, u, d, { cam: { cx: 960, cy: 560, s0: 1.05 }, dog: i === 2 ? false : { spot: i === 0 ? 860 : "side", chin: 0, eyes: "dot", ear: 0.6 }, extra: i === 2 ? (x) => dog(x, { x: 1340, y: FLOOR + 10, s: 0.62, lie: 1, chin: 1, eyes: "closed", ear: 0.2, tail: 10, flip: true, rim: WARM }) : null }); }, p: [["YOUR BED", 420, 220, "bed", GOLD], ["YOUR SIDE", 960, 220, "side", GOLD], ["THE FLOOR NEXT TO YOU", 1480, 220, "floor", GOLD]] },
  /* 11 */ { k: "that closeness fits", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 600, 360, GOLD, 0.4); owner(x, { x: 760, y: 880, s: 0.85 }); dog(x, { x: 1150, y: 880, s: 0.8, sit: 1, look: -0.4, ear: 0.8, flip: true, rim: WARM, tail: wag(t, 0.5) }); heart(x, 960, 380, 1.1 * ramp(u, 1.6, 2.0, E.out), "#e34a4a"); }), p: [["AN ATTACHMENT BOND", 960, 200, "attachment", GOLD]] },
  /* 12 */ { k: "the bond has been studied", f: (x, t, u, d) => room(x, t, u, d, (x) => { parent(x, { x: 640, y: 860 }); toddler(x, { x: 860, y: 860, flip: true }); dog(x, { x: 1250, y: 860, s: 0.7, sit: 1, rim: WARM, tail: 30, eyes: "dot", flip: true }); }), p: [["THE SAME KIND OF TEST", 960, 200, "test", TEAL], ["INFANTS AND PARENTS", 960, 320, "infants", GOLD]] },
  /* 13 */ { k: "adult dogs treated", f: (x, t, u, d) => room(x, t, u, d, (x) => { owner(x, { x: 560, y: 860, s: 0.85 }); grey(x, { x: 1300, y: 860, s: 0.85, flip: true }); dog(x, { x: lerp(930, 760, ramp(u, 0.8, 2.0)), y: 860, s: 0.75, walk: u > 0.8 && u < 2 ? t * 8 : null, flip: true, look: -0.3, rim: WARM, tail: wag(t, 0.8), eyes: "happy" }); }, { door: false }), p: [["OWNER", 560, 300, "owner", TEAL], ["STRANGER", 1300, 300, "stranger", RED]] },
  /* 14 */ { k: "they watched the door", f: (x, t, u, d) => room(x, t, u, d, (x) => { grey(x, { x: 560, y: 860, s: 0.85 }); dog(x, { x: 1150, y: 860, s: 0.8, sit: 1, look: 0.6, ear: 0.9, eyes: "dot", rim: WARM, tail: 20 }); }), p: [["WATCHED THE DOOR", 960, 200, "watched", GOLD]] },
  /* 15 */ { k: "and sought contact", f: (x, t, u, d) => room(x, t, u, d, (x) => { owner(x, { x: 1380, y: 860, s: 0.85, flip: true, pose: pose({ armR: [60, 30] }) }); dog(x, { x: 1180, y: 860, s: 0.8, jump: 0.5 + 0.3 * Math.sin(u * 3), eyes: "happy", rim: WARM, tail: wag(t) }); }, { doorOpen: true }), p: [["SOUGHT CONTACT", 960, 200, "sought", GOLD]] },
  // SECURE BASE
  /* 16 */ { k: "the core idea", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 820, 620, 300, GOLD, 0.5); owner(x, { x: 820, y: 880, s: 0.85 }); dog(x, { x: lerp(1080, 1400, (Math.sin(u * 1.4) + 1) / 2), y: 880, s: 0.6, walk: t * 8, flip: Math.cos(u * 1.4) < 0, rim: WARM, tail: wag(t, 0.6) }); }), p: [["THE SECURE BASE EFFECT", 960, 200, "secure", GOLD]] },
  /* 17 */ { k: "in a later study", f: (x, t, u, d) => room(x, t, u, d, (x) => { chair(x, 1250); seated(x, owner, 1250); puzzle(x, 760, 860, ramp(u, 2.0, 2.6)); dog(x, { x: 560, y: 860, s: 0.7, look: 0.4, ear: 0.8, rim: WARM, tail: wag(t, 0.6), head: 6 * Math.sin(u * 5) }); }), p: [["WORKED LONGER", 760, 200, "longer", GOLD], ["OWNER IN THE ROOM", 760, 320, "room", TEAL]] },
  /* 18 */ { k: "than when the owner was gone", f: (x, t, u, d) => room(x, t, u, d, (x) => { chair(x, 1250); puzzle(x, 760, 860, 0); dog(x, { x: 560, y: 860, s: 0.7, lie: ramp(u, 0.4, 1.2), chin: 1, eyes: "dot", ear: 0.4, rim: WARM, tail: 10 }); }), p: [["OWNER GONE", 760, 200, "gone", RED]] },
  /* 19 */ { k: "an unfamiliar person", f: (x, t, u, d) => room(x, t, u, d, (x) => { chair(x, 1250); seated(x, grey, 1250); puzzle(x, 760, 860, 0); dog(x, { x: 560, y: 860, s: 0.7, sit: 1, look: 0.2, eyes: "dot", ear: 0.5, rim: WARM, tail: 15 }); }), p: [["NOT THE SAME EFFECT", 760, 200, "effect", RED]] },
  /* 20 */ { k: "your dog can treat you", f: (x, t, u, d) => vd(x, t, u, d, (x) => { parent(x, { x: 460, y: 880, s: 0.8 }); toddler(x, { x: 640, y: 880, flip: true }); line(x, 960, 420, 960, 900, 6, rgba("#f6efe2", 0.25)); owner(x, { x: 1460, y: 880, s: 0.8, flip: true }); dog(x, { x: 1240, y: 880, s: 0.62, sit: 1, look: 0.3, rim: WARM, tail: wag(t, 0.6), eyes: "happy" }); }), p: [["A TRUSTED PARENT", 560, 220, "trusted", GOLD], ["YOU", 1360, 220, "you", TEAL]] },
  /* 21 */ { k: "as a safe place to return", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 620, 620, 320, GOLD, 0.5); owner(x, { x: 620, y: 880, s: 0.85 }); const k = ramp(u, 0.3, 2.4, E.inOut); dog(x, { x: lerp(1500, 860, k), y: 880, s: 0.62, walk: k < 1 ? t * 8 : null, flip: true, rim: WARM, tail: wag(t), eyes: "happy" }); }), p: [["A SAFE PLACE TO RETURN TO", 960, 200, "safe", GOLD]] },
  // THE SLEEP STUDY
  /* 22 */ { k: "a research team at", f: (x, t, u, d) => mapPin(x, u, d, 19.0, 47.5, 22), p: [["EÖTVÖS LORÁND UNIVERSITY", 960, 200, "eotvos", TEAL], ["HUNGARY", 960, 880, "hungary", GOLD]], s: [["ping", 0.5, -16]] },
  /* 23 */ { k: "recorded the brain activity", f: (x, t, u, d) => vd(x, t, u, d, (x) => dogGrid(x, u, 42, 960, 420)), p: [["42 DOGS", 960, 200, "42", GOLD], ["FAMILY DOGS", 960, 900, "family", TEAL]] },
  /* 24 */ { k: "as they slept in a new place", f: (x, t, u, d) => room(x, t, u, d, (x) => { chair(x, 1350); seated(x, owner, 1350); labMat(x, t, 760); }, { door: false }), p: [["A NEW PLACE", 760, 200, "new", TEAL], ["DURING THE DAY", 760, 320, "day", GOLD], ["OWNER NEARBY", 1350, 420, "nearby", GOLD]] },
  /* 25 */ { k: "dogs with a stronger attachment", f: (x, t, u, d) => vd(x, t, u, d, (x) => { labMat(x, t, 960); sleepWaves(x, t, 960, 380, 900, 34, 0.18); }, "#1e2840"), p: [["STRONGER ATTACHMENT", 960, 180, "stronger", GOLD], ["MORE NON-REM SLEEP", 560, 300, "non", TEAL], ["QUIETER, DEEPER", 1360, 300, "quieter", TEAL]] },
  /* 26 */ { k: "and showed less brain", f: (x, t, u, d) => vd(x, t, u, d, (x) => brainHead(x, 960, 560, 1.0, lerp(0.7, 0.2, ramp(u, 0.4, 2.0))), "#1e2840"), p: [["LESS \"STAYING ALERT\" ACTIVITY", 960, 200, "alert", TEAL]] },
  /* 27 */ { k: "the researchers suggested", f: (x, t, u, d) => room(x, t, u, d, (x) => { glow(x, 1100, 640, 360, GOLD, 0.45); chair(x, 1350); seated(x, owner, 1350); labMat(x, t, 900); }, { door: false }), p: [["A SAFE HAVEN", 900, 200, "haven", GOLD], ["SETTLE MORE FULLY", 900, 320, "settle", TEAL]] },
  /* 28 */ { k: "this was a lab sleep", f: (x, t, u, d) => room(x, t, u, d, (x) => { chair(x, 1350); seated(x, owner, 1350); labMat(x, t, 760); }, { door: false, s0: 1.0 }), p: [["A LAB SLEEP", 760, 200, "lab", TEAL], ["EVERY OWNER PRESENT", 760, 320, "every", TEAL]] },
  /* 29 */ { k: "so it doesn't prove", f: (x, t, u, d) => bed(x, t, u, d, { cam: { cx: 960, cy: 560, s0: 1.05 }, dog: { spot: "legs" } }), p: [["AT HOME? NOT PROVEN", 960, 220, "home", RED]] },
  /* 30 */ { k: "but it does show", f: (x, t, u, d) => bed(x, t, u, d, { cam: CLOSE, under: (x) => glow(x, 900, 640, 300, GOLD, 0.35 * ramp(u, 0.6, 1.6)), dog: { spot: "side" } }), p: [["THE BOND SHOWS IN SLEEP", 1250, 300, "bond", GOLD]] },
  // TOUCH
  /* 31 */ { k: "if your dog has to be touching", f: (x, t, u, d) => bed(x, t, u, d, { cam: CLOSE, dog: { spot: "side" }, extra: (x) => arrow(x, 790, 640, ramp(u, 0.6, 1.0)) }), p: [["TOUCHING YOU", 1250, 300, "touching", GOLD], ["ANOTHER LAYER", 1250, 410, "layer", TEAL]] },
  /* 32 */ { k: "gentle touch", f: (x, t, u, d) => couch(x, t, u, d, { pet: true, dogO: { eyes: "happy", head: 3 * Math.sin(u * 3) } }), p: [["GENTLE TOUCH", 1450, 360, "gentle", GOLD], ["STROKING · PETTING", 1450, 480, "stroking", TEAL]] },
  /* 33 */ { k: "has been shown to raise", f: (x, t, u, d) => couch(x, t, u, d, { pet: true, extra: (x) => { rising(x, u, 600, 600, ramp(u, 0.6, 1.2)); rising(x, u + 1.3, 380, 520, ramp(u, 1.8, 2.4)); } }), p: [["OXYTOCIN", 1450, 360, "oxytocin", GOLD], ["DOGS AND OWNERS", 1450, 480, "both", TEAL]] },
  /* 34 */ { k: "a hormone linked", f: (x, t, u, d) => vd(x, t, u, d, (x) => { molecule(x, 760, 540, 1.6, u * 10); heart(x, 1200, 560, 1.3 * ramp(u, 0.6, 1.0, E.out), "#e34a4a"); }), p: [["LINKED WITH BONDING", 960, 220, "bonding", GOLD]] },
  /* 35 */ { k: "in one study", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 560, 640, 300, GOLD, 0.5); owner(x, { x: 440, y: 880, s: 0.75, pose: pose({ armR: [70, 30] }) }); dog(x, { x: 640, y: 880, s: 0.55, sit: 1, eyes: "happy", rim: WARM, tail: wag(t) }); line(x, 960, 420, 960, 900, 6, rgba("#f6efe2", 0.25)); owner(x, { x: 1240, y: 880, s: 0.75, pose: pose({ armR: [70, 30] }) }); dog(x, { x: 1440, y: 880, s: 0.55, sit: 1, eyes: "dot", rim: null, tail: 20, ...PALE }); }), p: [["OWN DOG: STRONGER", 560, 220, "own", GOLD], ["UNFAMILIAR DOG", 1360, 220, "unfamiliar", TEAL]] },
  /* 36 */ { k: "sleeping in contact isn't", f: (x, t, u, d) => bed(x, t, u, d, { cam: { cx: 960, cy: 560, s0: 1.05 }, dog: { spot: "side" } }), p: [["CONTACT ISN'T PETTING", 960, 220, "petted", TEAL], ["CAN'T SAY EACH NIGHT", 960, 340, "night", RED]] },
  /* 37 */ { k: "but the closeness you're feeling", f: (x, t, u, d) => bed(x, t, u, d, { cam: CLOSE, under: (x) => glow(x, 820, 640, 320, "#ffd9a6", 0.4), dog: { spot: "side" } }), p: [["NOT ONLY IN YOUR HEAD", 1250, 300, "head", GOLD]] },
  // THE BACK
  /* 38 */ { k: "when a dog presses their back", f: (x, t, u, d) => bed(x, t, u, d, { cam: CLOSE, dog: { spot: "side", flip: false }, extra: (x) => arrow(x, 760, 640, ramp(u, 0.5, 0.9)) }), p: [["A VULNERABLE SIDE?", 1250, 300, "vulnerable", GOLD]] },
  /* 39 */ { k: "sleep is a vulnerable state", f: (x, t, u, d) => bed(x, t, u, d, { cam: { cx: 960, cy: 560, s0: 1.05 }, dog: { spot: "side", flip: false } }), p: [["SLEEP IS VULNERABLE", 960, 220, "vulnerable", TEAL], ["CONSISTENT WITH FEELING SAFE", 960, 340, "safe", GOLD]] },
  /* 40 */ { k: "but that is a reading", f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["A READING", 960, 440, "reading", GOLD], ["NOT A FINDING", 960, 580, "finding", RED]] },
  /* 41 */ { k: "a sleeping position hasn't", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 900, y: 800, s: 0.9, lie: 1, chin: 1, eyes: "closed", ear: 0.2, tail: 10, rim: WARM }); thought(x, 1350, 440, ramp(u, 0.2, 0.5), () => { rect(x, -80, -50, 160, 100, "#f6efe2", 8); x.save(); x.strokeStyle = "#2b2f3a"; x.lineWidth = 6; x.strokeRect(-80, -50, 160, 100); x.beginPath(); x.moveTo(-80, -50); x.lineTo(0, 10); x.lineTo(80, -50); x.stroke(); x.restore(); }); crossOut(x, 1350, 440, 130, ramp(u, 1.4, 1.8)); }), p: [["NOT A MESSAGE", 960, 200, "message", RED], ["CLOSENESS ISN'T PROOF OF CALM", 960, 940, "calm", TEAL]] },
  // EASE VS ANXIETY
  /* 42 */ { k: "most of the time", f: (x, t, u, d) => bed(x, t, u, d, { cam: CLOSE, under: (x) => glow(x, 900, 640, 300, GOLD, 0.35), dog: { spot: "side" } }), p: [["A SECURE, TRUSTING BOND", 1250, 300, "secure", GOLD]] },
  /* 43 */ { k: "but if your dog seems unable", f: (x, t, u, d) => bed(x, t, u, d, { cam: { cx: 960, cy: 560, s0: 1.05 }, dog: { spot: "side", chin: 0, eyes: "dot", ear: 0.8, head: 4 * Math.sin(u * 4) } }), p: [["CAN'T SETTLE WITHOUT CONTACT", 960, 220, "settle", TEAL], ["DISTRESSED WHEN YOU SHIFT", 960, 340, "distressed", TEAL]] },
  /* 44 */ { k: "that can sometimes reflect", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 560, y: 820, s: 0.75, sit: 1, ear: 1, eyes: "wide", rim: null, tail: 0, head: 3 * Math.sin(u * 6) }); line(x, 960, 420, 960, 900, 6, rgba("#f6efe2", 0.25)); glow(x, 1360, 700, 240, GOLD, 0.4); dog(x, { x: 1360, y: 820, s: 0.75, lie: 1, chin: 1, eyes: "closed", ear: 0.2, tail: 10, rim: WARM }); }), p: [["ANXIETY", 560, 260, "anxiety", RED], ["AFFECTION", 1360, 260, "affection", GOLD]] },
  /* 45 */ { k: "a dog that's truly at ease", f: (x, t, u, d) => bed(x, t, u, d, { cam: CLOSE, dog: { spot: "side", chin: ramp(u, 0.8, 2.0), eyes: u > 1.8 ? "closed" : "dot", ear: lerp(0.6, 0.2, ramp(u, 0.8, 2.0)) } }), p: [["AT EASE: THEY RELAX", 1250, 300, "ease", GOLD]] },
  /* 46 */ { k: "a dog driven by anxiety", f: (x, t, u, d) => bed(x, t, u, d, { cam: CLOSE, dog: { spot: "side", chin: 0, eyes: "wide", ear: 1, head: 5 * Math.sin(u * 5) } }), p: [["RESTLESS", 640, 420, "restless", RED], ["VIGILANT", 1250, 300, "vigilant", RED], ["TETHERED TO YOU", 1160, 420, "tethered", RED]] },
  /* 47 */ { k: "if that sounds familiar", f: (x, t, u, d) => layer(x, { cam: { cx: 960, cy: 540, s: push(u, d, 1) } }, (x) => { hallway(x, t, { door: 0 }); dog(x, { x: 1000, y: FLOOR, s: 1, sit: 1, look: 0.6, ear: 0.8, eyes: "dot", rim: WARM, tail: 20 }); }), p: [["NOTICE THE DAYTIME", 760, 220, "notice", TEAL], ["WHEN YOU'RE APART", 760, 340, "apart", GOLD]] },
  /* 48 */ { k: "if the clinginess is new", f: (x, t, u, d) => room(x, t, u, d, (x) => { vet(x, { x: 1150, y: 860, flip: true, pose: pose({ armR: [60, 20] }) }); rect(x, 1040, 560, 70, 90, "#8a6440", 6); rect(x, 1048, 570, 54, 72, "#f6efe2", 4); dog(x, { x: 800, y: 860, s: 0.8, sit: 1, rim: WARM, eyes: "dot", tail: wag(t, 0.3) }); owner(x, { x: 560, y: 860, s: 0.8 }); }, { door: false }), p: [["NEW? CAN'T REST?", 960, 200, "clinginess", TEAL], ["MENTION IT TO YOUR VET", 960, 320, "vet", TEAL]] },
  /* 49 */ { k: "this video is educational", f: (x, t, u, d) => vd(x, t, u, d, () => {}), p: [["EDUCATIONAL", 960, 440, "educational", TEAL], ["NOT VETERINARY ADVICE", 960, 580, "veterinary", GOLD]] },
  // CLOSE
  /* 50 */ { k: "for most dogs", f: (x, t, u, d) => bed(x, t, u, d, { cam: { cx: 960, cy: 560, s0: 1.05 }, under: (x) => glow(x, 900, 620, 420, "#ffd9a6", 0.35), dog: { spot: "legs" } }), p: [["SIMPLER AND WARMER", 960, 220, "simpler", GOLD]] },
  /* 51 */ { k: "they sleep where", f: (x, t, u, d) => bed(x, t, u, d, { cam: CLOSE, dog: { spot: "side" } }), p: [["WHERE THEY FEEL SAFEST", 1250, 300, "safest", GOLD], ["CLOSE TO WHO THEY TRUST", 1250, 410, "trust", TEAL]] },
  /* 52 */ { k: "the science supports", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 600, 360, GOLD, 0.4); dog(x, { x: 960, y: 800, s: 0.9, lie: 1, chin: 1, eyes: "closed", ear: 0.2, tail: 10, rim: WARM }); }), p: [["WHAT YOU ALREADY SENSED", 960, 220, "sensed", GOLD]] },
  /* 53 */ { k: "your dog isn't just", f: (x, t, u, d) => bed(x, t, u, d, { cam: { cx: 960, cy: 560, s0: 1.05 }, dog: { spot: "side" } }), p: [["NOT JUST TOLERATING", 960, 220, "tolerating", RED], ["THEY'RE CHOOSING IT", 960, 340, "choosing", GOLD]] },
  // ── from here the right third (x > 1280) stays empty: YouTube end-screen area ──
  /* 54 */ { k: "every time they settle", f: (x, t, u, d) => safeBed(x, t, (x) => { sleeper(x, t, { bx: 80, eyes: false }); dog(x, { x: 80 + 470, y: 700, s: 0.62, lie: 1, chin: ramp(u, 0, 1.2), eyes: u > 1.4 ? "closed" : "dot", ear: lerp(0.6, 0.2, ramp(u, 0.4, 1.6)), tail: 10, flip: true, rim: WARM }); }), p: [["YOU'RE THEIR SAFE PLACE", 620, 200, "safe", GOLD]], s: [["chime", 2.4, -20]] },
  /* 55 */ { k: "and that's about as clear", f: (x, t, u, d) => safeBed(x, t, (x) => { glow(x, 560, 620, 380, "#ffd9a6", 0.35); sleeper(x, t, { bx: 80, eyes: false }); dog(x, { x: 80 + 470, y: 700, s: 0.62, lie: 1, chin: 1, eyes: "closed", ear: 0.2, tail: 10, flip: true, rim: WARM }); }), p: [["A CLEAR SIGNAL", 620, 200, "signal", GOLD]] },
  /* 56 */ { k: "like and subscribe so", f: (x, t, u, d) => safeStage(x, (x) => { rect(x, 0, FLOOR, 1240, 12, rgba("#f6efe2", 0.25), 6); dog(x, { x: 470, y: 960, s: 1.3, sit: 1, look: 1, ear: 1, eyes: "happy", mouth: "smile", tail: wag(t), rim: WARM }); const k = ramp(u, 2.9, 3.3, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, "M 1180 650 L 1240 680 L 1180 710 Z", "#f6efe2"); }); }), p: [["LIKE", 900, 380, "like", TEAL], ["SUBSCRIBE", 900, 490, "subscribe", RED], ["WATCH NEXT", 1000, 600, "tap", GOLD]], s: [["signal", 3.1, -18]] },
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
