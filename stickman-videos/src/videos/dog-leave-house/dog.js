// dog.js — the dog (main character of "What Your Dog Actually Thinks When You Leave the House") and the sets and
// props of this video, drawn in the kit's flat style: no outlines, flat fills, round caps, one light idea per set.
import { C, E, W, H, alpha, at, circle, clamp, ellipse, glow, line, linGrad, path, radGrad, ramp, rect, rgba, rnd, text, wob } from "../../stickman/kit.js";

const RAD = Math.PI / 180;
export const DOG = { body: "#c8843c", dark: "#8f5523", light: "#e9b878", nose: "#1a1210", collar: "#d23b45", tag: "#f4b748" };
export const WARM = { color: "#ffd9a6", width: 5, dx: 5, dy: -5 };
export const COOL = { color: "#e8eef8", width: 4, dx: -4, dy: -4 };

const lerp = (a, b, k) => a + (b - a) * k;
const pt = (p, a, L) => [p[0] + Math.sin(a * RAD) * L, p[1] + Math.cos(a * RAD) * L];

/**
 * The dog, side view, facing right (flip: true faces left), paws on y. Body ~330 wide, ~300 tall at s = 1.
 * o: { x, y, s, flip, sit 0..1, lie 0..1, jump 0..1, walk (phase, or null), head (tilt deg), look (-1..1 up/down),
 *      ear 0..1 (1 = perked), tail (deg, 0 = level, + = up), eyes: dot|wide|closed|happy|sad|wet, mouth: closed|open|pant|smile|o,
 *      tear 0..1, chin (head down on paws when lying), rim, color overrides, opacity, spin (deg about the body centre) }
 */
export const dog = (x, o) => {
  const s = o.s ?? 1;
  alpha(x, o.opacity ?? 1, () =>
    at(x, o.x, o.y, 0, o.flip ? -s : s, s, () => {
      if (o.spin) {
        x.translate(0, -150);
        x.rotate(o.spin * RAD);
        x.translate(0, 150);
      }
      if (o.rim) {
        x.save();
        x.translate(o.rim.dx ?? 4, o.rim.dy ?? -4);
        dogBody(x, o, { mono: o.rim.color, grow: o.rim.width ?? 4 });
        x.restore();
      }
      dogBody(x, o, {});
    }),
  );
};

const dogBody = (x, o, m) => {
  const col = (c) => m.mono ?? c;
  const g = m.grow ?? 0;
  const B = col(o.color ?? DOG.body), D = col(o.dark ?? DOG.dark), L = col(o.light ?? DOG.light);
  const sit = clamp(o.sit ?? 0), lie = clamp(o.lie ?? 0), jump = clamp(o.jump ?? 0), bow = clamp(o.bow ?? 0);
  const ph = o.walk;
  const leg = 34 + g * 2;
  // torso: hip and shoulder points
  let hip = [-100, -165], sh = [85, -175];
  hip = [lerp(hip[0], -70, sit), lerp(hip[1], -70, sit)];
  sh = [lerp(sh[0], 45, sit), lerp(sh[1], -205, sit)];
  hip = [lerp(hip[0], -110, lie), lerp(hip[1], -62, lie)];
  sh = [lerp(sh[0], 80, lie), lerp(sh[1], -70, lie)];
  // jump: the body rears up, front paws off the ground
  hip = [lerp(hip[0], -60, jump), lerp(hip[1], -170, jump)];
  sh = [lerp(sh[0], 55, jump), lerp(sh[1], -330, jump)];
  // play bow: chest drops to the floor, front legs flat out in front, rear end stays up
  hip = [lerp(hip[0], -90, bow), lerp(hip[1], -180, bow)];
  sh = [lerp(sh[0], 105, bow), lerp(sh[1], -72, bow)];
  const bob = ph != null ? -6 * Math.abs(Math.cos(ph)) : 0;
  hip = [hip[0], hip[1] + bob];
  sh = [sh[0], sh[1] + bob];
  // tail (behind)
  const tailA = (o.tail ?? 20) + 180;
  const t1 = pt(hip, 90 + 180 + 0, 0);
  const tc = pt(hip, -90 - (o.tail ?? 20) * 0.6, 70);
  const tt = pt(tc, -90 - (o.tail ?? 20), 70);
  x.save();
  x.strokeStyle = D;
  x.lineCap = "round";
  x.lineWidth = 22 + g * 2;
  x.beginPath();
  x.moveTo(hip[0] - 10, hip[1] - 10);
  x.quadraticCurveTo(tc[0], tc[1], tt[0], tt[1]);
  x.stroke();
  x.restore();
  // far legs (darker)
  const legs = (near) => {
    const c = near ? B : D;
    const off = near ? 0 : 1;
    // back leg
    if (lie > 0.5) {
      line(x, hip[0] + 10, hip[1] + 10, hip[0] + 90 - off * 20, -leg / 2 + 2, leg, c);
    } else if (sit > 0.5) {
      ellipse(x, hip[0] + 30 - off * 10, hip[1] + 15, 62 + g, 48 + g, c);
      line(x, hip[0] + 60 - off * 12, -18, hip[0] + 100 - off * 12, -16, leg, c);
    } else {
      const sw = ph != null ? Math.sin(ph + (near ? 0 : Math.PI)) * 22 : near ? 3 : -3;
      const knee = pt(hip, sw - 12, 85);
      const paw = pt(knee, sw + 8 - jump * 20, Math.max(10, -knee[1] - leg / 2));
      line(x, hip[0], hip[1], knee[0], knee[1], leg + 8, c);
      line(x, knee[0], knee[1], paw[0], paw[1], leg, c);
    }
    // front leg
    if (lie > 0.5 || bow > 0.5) {
      line(x, sh[0], sh[1] + 15, sh[0] + 150 - off * 26, -leg / 2 + 2, leg, c);
    } else {
      const sw = ph != null ? Math.sin(ph + (near ? Math.PI : 0)) * 22 : near ? -2 : 4;
      const fa = jump > 0.3 ? 40 + off * 15 : sw;
      const len = jump > 0.3 ? 120 : -sh[1] - leg / 2;
      const p2 = pt(sh, fa, len);
      line(x, sh[0], sh[1] + 10, p2[0], p2[1], leg, c);
    }
  };
  legs(false);
  // body
  line(x, hip[0], hip[1], sh[0], sh[1], 118 + g * 2, B);
  if (!m.mono) {
    // belly highlight
    alpha(x, 0.55, () => line(x, hip[0] + 20, hip[1] + 28, sh[0] - 10, sh[1] + 30, 40, L));
  }
  legs(true);
  // neck + head
  const lift = (o.look ?? 0) * 30;
  const chin = clamp(o.chin ?? 0);
  let hc = [sh[0] + 62, sh[1] - 92 - lift];
  if (lie > 0.5) hc = [lerp(sh[0] + 85, sh[0] + 120, chin), lerp(sh[1] - 78, -64, chin)];
  if (jump > 0.3) hc = [sh[0] + 70, sh[1] - 80];
  if (bow > 0.5) hc = [sh[0] + 70, sh[1] - 78 - lift];
  line(x, sh[0], sh[1], hc[0] - 8, hc[1] + 20, 80 + g * 2, B);
  // collar
  if (!m.mono) {
    const cm = [lerp(sh[0], hc[0], 0.55), lerp(sh[1], hc[1], 0.55) + 10];
    at(x, cm[0], cm[1], -28, 1, 1, () => {
      rect(x, -44, -10, 88, 20, DOG.collar, 10);
      circle(x, 10, 18, 10, DOG.tag);
    });
  }
  at(x, hc[0], hc[1], (o.head ?? 0) + (lie > 0.5 ? chin * 8 : 0), 1, 1, () => head(x, o, m, B, D, L, g));
};

export const dogHead = (x, o, m, B, D, L, g) => head(x, o, m, B, D, L, g);
const head = (x, o, m, B, D, L, g) => {
  const ear = clamp(o.ear ?? 0.5);
  // far ear
  at(x, -26, -40, lerp(30, -10, ear), 1, 1, () => path(x, "M -14 0 Q -40 30 -30 92 Q -10 104 6 84 Q 14 40 14 0 Z", D));
  circle(x, 0, 0, 66 + g, B);
  // snout
  ellipse(x, 66, 22, 54 + g, 36 + g, B);
  if (!m.mono) {
    alpha(x, 0.6, () => ellipse(x, 62, 34, 44, 22, L));
    circle(x, 114, 10, 15, DOG.nose);
    alpha(x, 0.5, () => circle(x, 110, 5, 4, "#ffffff"));
    // mouth
    const mo = o.mouth ?? "closed";
    if (mo === "open" || mo === "pant") {
      path(x, "M 58 42 Q 92 82 118 40 Z", "#3a1414");
      if (mo === "pant") path(x, "M 74 52 Q 84 104 102 92 Q 108 68 102 48 Z", "#e5707a");
    } else if (mo === "smile") {
      x.save();
      x.strokeStyle = "#3a1d12";
      x.lineWidth = 5;
      x.lineCap = "round";
      x.beginPath();
      x.moveTo(70, 46);
      x.quadraticCurveTo(92, 62, 114, 40);
      x.stroke();
      x.restore();
    } else if (mo === "yawn") {
      // a wide yawn: the lower jaw swings open from a hinge at the back of the mouth by yawnK (0-1), tongue along it
      const h = 8 + 86 * clamp(o.yawnK ?? 1);
      path(x, `M 34 40 L 130 30 Q 134 ${34 + h * 0.6} 116 ${40 + h} Z`, "#3a1414");
      line(x, 40, 52, 112, 46 + h, 24, B);
      line(x, 52, 44 + h * 0.12, 102, 32 + h * 0.86, 13, "#e5707a");
      circle(x, 104, 30 + h * 0.86, 9, "#e5707a");
    } else if (mo === "o") ellipse(x, 92, 50, 10, 12, "#3a1414");
    else if (mo === "lick") {
      path(x, "M 70 42 Q 96 64 120 38 Z", "#3a1414");
      path(x, "M 104 40 Q 150 30 156 50 Q 150 70 110 56 Z", "#e5707a");
    }
    else line(x, 76, 48, 108, 44, 5, "#3a1d12");
    // something carried in the mouth (drawn in head space, mouth at about (92, 46))
    if (o.hold) o.hold(x);
    // eye
    const ey = o.eyes ?? "dot";
    const ex = 30, eyY = -12;
    if (ey === "closed" || ey === "happy") {
      x.save();
      x.strokeStyle = "#1a1210";
      x.lineWidth = 6;
      x.lineCap = "round";
      x.beginPath();
      if (ey === "happy") x.arc(ex, eyY + 6, 11, Math.PI * 1.1, Math.PI * 1.9);
      else x.arc(ex, eyY - 4, 11, Math.PI * 0.15, Math.PI * 0.85);
      x.stroke();
      x.restore();
    } else if (ey === "whale") {
      // whale eye: the whites show at the corner, the pupil pushed to the front edge
      ellipse(x, ex, eyY, 19, 14, "#f4ecd8");
      circle(x, ex + 9, eyY - 1, 10, "#1a1210");
    } else {
      const r = ey === "wide" ? 15 : ey === "wet" ? 14 : 12;
      circle(x, ex, eyY, r, "#1a1210");
      circle(x, ex + 4, eyY - 5, r * 0.32, "#f4ecd8");
      if (ey === "wet") {
        alpha(x, 0.85, () => circle(x, ex - 4, eyY + 5, r * 0.25, "#cfe6ff"));
        alpha(x, 0.45, () => ellipse(x, ex, eyY + r - 2, r + 2, 5, "#bfe0ff"));
      }
      if (ey === "sad") {
        line(x, ex - 16, eyY - 16, ex + 12, eyY - 28, 6, "#3a2412");
      }
    }
    if (o.tear > 0) {
      const k = clamp(o.tear);
      alpha(x, clamp(k * 3), () => {
        const ty = eyY + 16 + k * 70;
        path(x, `M ${ex} ${ty - 16} Q ${ex + 10} ${ty} ${ex} ${ty + 6} Q ${ex - 10} ${ty} ${ex} ${ty - 16} Z`, "#bfe0ff");
      });
    }
  }
  // near ear
  at(x, -8, -46, lerp(18, -36, ear), 1, 1, () => path(x, "M -16 0 Q -46 34 -34 100 Q -12 114 8 92 Q 18 44 16 0 Z", D));
};

// ── the owner (the kit's hoodie hero) ───────────────────────────────────────────────────────────────────────────
export const OUTFIT = { hoodie: "#2f6fe0", dark: "#2459bd", shade: "#1f4ea6", strings: "#e8eef8" };

// ── sets ────────────────────────────────────────────────────────────────────────────────────────────────────────
export const FLOOR = 870;

/** the front hallway (home base). light: 0 night · 1 morning; door: 0 shut · 1 open; outside: daylight colour */
export const hallway = (x, t, o = {}) => {
  const dim = o.dim ?? 0;
  const dx = o.doorX ?? 1420;
  x.fillStyle = linGrad(x, 0, -100, 0, FLOOR, [[0, "#d8c3a2"], [1, "#c9b08b"]]);
  x.fillRect(-400, -200, 2720, FLOOR + 200);
  // wainscot
  rect(x, -400, 600, 2720, FLOOR - 600, "#b89a73");
  rect(x, -400, 592, 2720, 12, "#e4d3b6");
  // floor
  x.fillStyle = linGrad(x, 0, FLOOR, 0, 1200, [[0, "#8a6440"], [1, "#6b4b2f"]]);
  x.fillRect(-400, FLOOR, 2720, 500);
  for (let i = 0; i < 18; i++) line(x, -400 + i * 160, FLOOR + 4, -400 + i * 160 - 120, 1200, 3, rgba("#5a3e25", 0.4), "butt");
  // coat hooks + jacket + keys (left)
  if (o.hooks !== false) {
    rect(x, 180, 330, 360, 22, "#7a5a3a", 6);
    for (let i = 0; i < 3; i++) circle(x, 230 + i * 130, 365, 10, "#3a2a1c");
    if (o.jacket !== false) path(x, "M 340 360 Q 300 380 290 520 L 300 600 L 400 600 L 410 520 Q 400 380 360 360 Z", "#3f5f4a");
    if (o.keys !== false) {
      line(x, 490, 368, 490, 400, 4, "#3a2a1c");
      circle(x, 490, 410, 16, "#d9b54a");
      rect(x, 484, 414, 12, 44, "#d9b54a", 4);
    }
  }
  // shoe bench
  if (o.bench !== false) {
    rect(x, 560, 760, 380, 26, "#7a5a3a", 6);
    rect(x, 580, 786, 22, 84, "#5e4329");
    rect(x, 898, 786, 22, 84, "#5e4329");
    if (o.shoes !== false) {
      path(x, "M 600 760 Q 600 716 650 716 L 700 730 Q 740 736 746 760 Z", "#2b2f3a");
      path(x, "M 760 760 Q 760 716 810 716 L 860 730 Q 900 736 906 760 Z", "#2b2f3a");
    }
  }
  // the front door (right)
  const dw = 280, dh = 560, dy0 = FLOOR - dh;
  rect(x, dx - dw / 2 - 26, dy0 - 26, dw + 52, dh + 26, "#efe4cf");
  const out = o.outside ?? "#fff3d6";
  rect(x, dx - dw / 2, dy0, dw, dh, out);
  if ((o.door ?? 0) > 0.01) glow(x, dx, FLOOR - 200, 520, out, 0.5 * (o.door ?? 0));
  const k = 1 - clamp(o.door ?? 0) * 0.86;
  at(x, dx - dw / 2, dy0, 0, k, 1, () => {
    rect(x, 0, 0, dw, dh, "#6e3f2a");
    rect(x, 30, 40, dw - 60, 200, "#7d4a33", 8);
    rect(x, 30, 290, dw - 60, 230, "#7d4a33", 8);
    circle(x, dw - 34, dh / 2 + 20, 13, "#d9b54a");
  });
  // light under the door when it is shut
  if ((o.door ?? 0) < 0.05) alpha(x, 0.7, () => rect(x, dx - dw / 2, FLOOR - 6, dw, 6, out));
  // light switch
  if (o.switch !== false) {
    rect(x, dx - dw / 2 - 90, 470, 40, 64, "#f3ead8", 6);
    rect(x, dx - dw / 2 - 76, (o.switchOff ? 506 : 480), 12, 20, "#bfb3a0", 3);
  }
  // window light pool (dawn) on the floor
  alpha(x, 0.25 * (1 - dim), () => path(x, "M 900 870 L 1240 870 L 1340 1080 L 820 1080 Z", "#fff1d0"));
  if (dim > 0) alpha(x, dim, () => rect(x, -400, -200, 2720, 1600, "#0c1222"));
};

/** living room: sofa, rug, window; tint shifts with the time of day (0 morning → 1 evening) */
export const livingRoom = (x, t, o = {}) => {
  const eve = o.eve ?? 0;
  x.fillStyle = linGrad(x, 0, -100, 0, FLOOR, [[0, "#cdd3c4"], [1, "#b9c0ad"]]);
  x.fillRect(-400, -200, 2720, FLOOR + 200);
  // window
  const sky = eve > 0.5 ? "#f0a66a" : "#cfe6f5";
  rect(x, 1180, 220, 420, 340, "#eef0e8");
  rect(x, 1200, 240, 380, 300, sky);
  line(x, 1390, 240, 1390, 540, 10, "#eef0e8", "butt");
  line(x, 1200, 390, 1580, 390, 10, "#eef0e8", "butt");
  // floor + rug
  x.fillStyle = linGrad(x, 0, FLOOR, 0, 1200, [[0, "#8a6440"], [1, "#6b4b2f"]]);
  x.fillRect(-400, FLOOR, 2720, 500);
  ellipse(x, 900, FLOOR + 60, 520, 60, "#a6574a");
  ellipse(x, 900, FLOOR + 60, 440, 44, "#b8695a");
  // sofa
  rect(x, 120, 560, 640, 150, "#55708a", 30);
  rect(x, 140, 680, 600, 120, "#4a6279", 24);
  rect(x, 90, 600, 90, 220, "#4a6279", 30);
  rect(x, 700, 600, 90, 220, "#4a6279", 30);
  // sun patch moving across the floor through the day
  const sx = lerp(1500, 600, o.sun ?? 0.3);
  alpha(x, 0.22 * (1 - eve * 0.5), () => path(x, `M ${sx} 880 L ${sx + 360} 880 L ${sx + 460} 1080 L ${sx - 60} 1080 Z`, "#fff4d6"));
};

// ── the dog-brain cutaway: a big dog head silhouette with a glowing brain ─────────────────────────────────────────
export const brainHead = (x, cx, cy, s, glowK = 0.6, tint = "#f4b748") =>
  at(x, cx, cy, 0, s, s, () => {
    glow(x, 60, 0, 520, "#6a86c4", 0.25);
    circle(x, 0, 0, 300, "#34456a");
    ellipse(x, 290, 110, 230, 150, "#34456a");
    circle(x, 500, 80, 26, "#1b2333");
    path(x, "M -150 -220 Q -330 -40 -260 300 Q -160 330 -110 220 Q -60 0 -80 -230 Z", "#2a3858");
    // brain
    glow(x, 10, -40, 260, tint, 0.35 * glowK);
    ellipse(x, 10, -40, 170, 120, rgba("#f0c9a0", 0.9));
    x.save();
    x.strokeStyle = rgba("#c98f66", 0.9);
    x.lineWidth = 7;
    x.lineCap = "round";
    for (let i = 0; i < 6; i++) {
      x.beginPath();
      x.moveTo(-140 + i * 50, -120 + (i % 2) * 20);
      x.quadraticCurveTo(-110 + i * 50, -40, -140 + i * 52, 40 - (i % 2) * 20);
      x.stroke();
    }
    x.restore();
  });

// ── props ────────────────────────────────────────────────────────────────────────────────────────────────────────
/** golden scent wisps drifting from (cx, cy) over w × h; k = strength 0..1 */
export const scent = (x, t, cx, cy, w, h, k, seed = 3, color = "#f4c25a") => {
  if (k <= 0.01) return;
  x.save();
  x.lineCap = "round";
  for (let i = 0; i < 14; i++) {
    const px = cx - w / 2 + rnd(i, seed) * w + Math.sin(t * 0.7 + i) * 30;
    const py = cy - h / 2 + rnd(i, seed + 1) * h + Math.cos(t * 0.5 + i * 2) * 20;
    x.strokeStyle = rgba(color, k * (0.25 + 0.35 * rnd(i, seed + 2)));
    x.lineWidth = 6 + rnd(i, seed + 3) * 8;
    x.beginPath();
    x.moveTo(px, py);
    for (let j = 1; j <= 4; j++) x.quadraticCurveTo(px + j * 40 - 20, py - 30 * Math.sin(t + i + j), px + j * 40, py + 10 * Math.cos(t * 1.3 + j));
    x.stroke();
  }
  x.restore();
};

/** a round wall clock; hands: hours/minutes in 0..12 / 0..60, or null for no hands */
export const clockFace = (x, cx, cy, r, hh, mm, o = {}) =>
  at(x, cx, cy, 0, 1, 1, () => {
    circle(x, 0, 0, r + 14, o.rim ?? "#2b2f3a");
    circle(x, 0, 0, r, o.face ?? "#f6efe2");
    for (let i = 0; i < 12; i++) {
      const a = i * 30 * RAD;
      line(x, Math.sin(a) * r * 0.8, -Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.9, -Math.cos(a) * r * 0.9, i % 3 ? 4 : 8, "#2b2f3a", "butt");
    }
    if (hh != null) {
      const ah = ((hh % 12) / 12) * 360 * RAD, am = (mm / 60) * 360 * RAD;
      line(x, 0, 0, Math.sin(ah) * r * 0.5, -Math.cos(ah) * r * 0.5, 12, "#1a1d24");
      line(x, 0, 0, Math.sin(am) * r * 0.75, -Math.cos(am) * r * 0.75, 7, "#1a1d24");
    }
    circle(x, 0, 0, 10, o.pin ?? "#d23b45");
  });

/** a semicircle gauge; v 0..1, label under it */
export const gauge = (x, cx, cy, r, v, color = "#f4b748", label = "") =>
  at(x, cx, cy, 0, 1, 1, () => {
    x.save();
    x.lineCap = "round";
    x.strokeStyle = rgba("#f6efe2", 0.18);
    x.lineWidth = 26;
    x.beginPath();
    x.arc(0, 0, r, Math.PI, 0);
    x.stroke();
    x.strokeStyle = color;
    x.beginPath();
    x.arc(0, 0, r, Math.PI, Math.PI + Math.PI * clamp(v));
    x.stroke();
    x.restore();
    const a = Math.PI + Math.PI * clamp(v);
    line(x, 0, 0, Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82, 10, "#f6efe2");
    circle(x, 0, 0, 16, "#f6efe2");
    if (label) text(x, label, 0, 64, { size: 30, weight: 800, fill: "#f6efe2", align: "center", track: 0.08 });
  });

/** a horizontal bar 0..1 (loose, no numbers) */
export const bar = (x, bx, by, w, v, color = "#f4b748", label = "") => {
  rect(x, bx, by, w, 34, rgba("#f6efe2", 0.15), 17);
  rect(x, bx, by, Math.max(34, w * clamp(v)), 34, color, 17);
  if (label) text(x, label, bx, by - 16, { size: 26, weight: 800, fill: "#f6efe2", track: 0.08 });
};

/** a soft red X drawn over a picture (k 0..1 draws the strokes) */
export const crossOut = (x, cx, cy, r, k) => {
  if (k <= 0) return;
  const a = clamp(k * 2), b = clamp(k * 2 - 1);
  line(x, cx - r, cy - r, cx - r + 2 * r * a, cy - r + 2 * r * a, 26, "#d23b45");
  if (b > 0) line(x, cx + r, cy - r, cx + r - 2 * r * b, cy - r + 2 * r * b, 26, "#d23b45");
};

/** a ring timer filling 0..1 */
export const ring = (x, cx, cy, r, v, color = "#f4b748", label = "") => {
  x.save();
  x.lineCap = "round";
  x.strokeStyle = rgba("#f6efe2", 0.16);
  x.lineWidth = 22;
  x.beginPath();
  x.arc(cx, cy, r, 0, Math.PI * 2);
  x.stroke();
  x.strokeStyle = color;
  x.beginPath();
  x.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(v));
  x.stroke();
  x.restore();
  if (label) text(x, label, cx, cy + 18, { size: 52, weight: 800, fill: "#f6efe2", align: "center" });
};

/** a heart shape */
export const heart = (x, cx, cy, s, color) =>
  at(x, cx, cy, 0, s, s, () => path(x, "M 0 30 C -60 -10 -50 -60 -18 -60 C -6 -60 0 -50 0 -42 C 0 -50 6 -60 18 -60 C 50 -60 60 -10 0 30 Z", color));

/** rising hormone particles over an area (k 0..1) */
export const particles = (x, t, cx, cy, w, h, k, color = "#ffd88a", seed = 9) => {
  for (let i = 0; i < 40; i++) {
    const px = cx - w / 2 + rnd(i, seed) * w;
    const py = cy + h / 2 - (((rnd(i, seed + 1) * h + t * 60 * (0.5 + rnd(i, seed + 2))) % h));
    alpha(x, k * (0.3 + 0.6 * rnd(i, seed + 3)), () => circle(x, px, py, 4 + rnd(i, seed + 4) * 6, color));
  }
};

/** a small car (side view) */
export const smallCar = (x, cx, cy, s, color = "#d23b45") =>
  at(x, cx, cy, 0, s, s, () => {
    rect(x, -150, -70, 300, 60, color, 22);
    path(x, "M -90 -70 L -60 -120 L 60 -120 L 100 -70 Z", color);
    path(x, "M -76 -74 L -54 -110 L 0 -110 L 0 -74 Z", "#cfe3f2");
    path(x, "M 10 -74 L 10 -110 L 54 -110 L 84 -74 Z", "#cfe3f2");
    circle(x, -90, -10, 30, "#1a1d24");
    circle(x, 90, -10, 30, "#1a1d24");
    circle(x, -90, -10, 12, "#8b9096");
    circle(x, 90, -10, 12, "#8b9096");
  });

/** a suitcase with a zipper (zip 0..1 closes it) */
export const suitcase = (x, cx, cy, zip = 0) =>
  at(x, cx, cy, 0, 1, 1, () => {
    rect(x, -170, -120, 340, 230, "#2f4b6e", 22);
    rect(x, -50, -150, 100, 34, "#1d2f46", 12);
    line(x, -160, -10, 160, -10, 8, "#1d2f46", "butt");
    const zx = -150 + 300 * clamp(zip);
    rect(x, zx - 10, -24, 20, 30, "#d9b54a", 4);
  });

/** a phone glowing */
export const glowPhone = (x, cx, cy, s = 1) =>
  at(x, cx, cy, 0, s, s, () => {
    rect(x, -34, -62, 68, 124, "#16181d", 12);
    rect(x, -28, -52, 56, 100, "#9fd3ff", 6);
    glow(x, 0, 0, 120, "#bfe3ff", 0.35);
  });

/** a sun-and-moon dial: k = turn 0..1 */
export const sunDial = (x, cx, cy, r, k) =>
  at(x, cx, cy, k * 360, 1, 1, () => {
    circle(x, 0, 0, r, "#22304d");
    path(x, `M ${-r} 0 A ${r} ${r} 0 0 1 ${r} 0 Z`, "#6fb6e8");
    circle(x, 0, -r * 0.55, r * 0.22, "#ffd25a");
    circle(x, 0, r * 0.55, r * 0.2, "#e8eef8");
    circle(x, r * 0.08, r * 0.5, r * 0.17, "#22304d");
  });

/** a big headline word card on the navy void */
export const headline = (x, str, cx, cy, k, o = {}) =>
  alpha(x, clamp(k * 1.5), () =>
    at(x, cx, cy, 0, 0.9 + 0.1 * E.out(clamp(k)), 0.9 + 0.1 * E.out(clamp(k)), () =>
      text(x, str, 0, 0, { size: o.size ?? 96, weight: 800, fill: o.fill ?? "#f4b748", align: "center", track: 0.04, glow: o.glow ?? ["#ff9a3c", 2, 14, 0.6] }),
    ),
  );

// ── video 2 sets: the street walk and the bowl test room ──────────────────────────────────────────────────────────
export const STREET_Y = 880;
/** a quiet street: sky, house fronts, sidewalk, a lamppost at o.lamp, a grass patch at o.grass, a gate at o.gate; o.eve warms the sky */
export const street = (x, t, o = {}) => {
  const eve = o.eve ?? 0;
  x.fillStyle = linGrad(x, 0, -200, 0, 700, [[0, eve ? "#f0a66a" : "#a9d3ef"], [1, eve ? "#f6d3a0" : "#e3f1f8"]]);
  x.fillRect(-600, -300, 3120, 1100);
  for (let i = 0; i < 3; i++) alpha(x, 0.85, () => ellipse(x, ((i * 760 + t * 12) % 3000) - 500, 160 + i * 50, 120, 34, "#ffffff"));
  // house fronts
  const cols = ["#d9b99b", "#c7d3c0", "#e2c9a8", "#b9c7d6", "#d8b3a6", "#cbbfa6"];
  for (let i = -2; i < 9; i++) {
    const hx = i * 420 + (o.shift ?? 0);
    rect(x, hx, 300, 380, 420, cols[((i % 6) + 6) % 6]);
    path(x, `M ${hx - 20} 300 L ${hx + 190} 170 L ${hx + 400} 300 Z`, "#8a5a48");
    rect(x, hx + 50, 380, 90, 90, "#f4efe2");
    rect(x, hx + 240, 380, 90, 90, "#f4efe2");
    rect(x, hx + 160, 560, 70, 160, "#6e3f2a");
  }
  // hedge + sidewalk + road
  rect(x, -600, 700, 3120, 60, "#5f8a4e", 20);
  rect(x, -600, 760, 3120, 140, "#cfc9bd");
  for (let i = -6; i < 30; i++) line(x, i * 160, 760, i * 160 - 30, 900, 3, "#b9b2a5", "butt");
  rect(x, -600, 900, 3120, 300, "#5a5f68");
  for (let i = -6; i < 30; i++) rect(x, i * 220, 1010, 110, 12, "#e9e3d4");
  if (o.grass != null) { ellipse(x, o.grass, 868, 140, 22, "#6fa35a"); for (let i = 0; i < 12; i++) line(x, o.grass - 110 + i * 20, 872, o.grass - 116 + i * 20 + Math.sin(t * 2 + i) * 3, 846 - (i % 3) * 8, 5, "#5d9149"); }
  if (o.gate != null) { const g = o.gate; for (let i = 0; i < 6; i++) rect(x, g + i * 34, 640, 12, 240, "#efe8da", 4); rect(x, g - 6, 680, 196, 12, "#efe8da"); rect(x, g - 6, 790, 196, 12, "#efe8da"); }
  if (o.lamp != null) { const l = o.lamp; rect(x, l - 10, 380, 20, 500, "#2b2f3a"); rect(x, l - 28, 860, 56, 20, "#2b2f3a", 6); rect(x, l - 34, 350, 68, 40, "#2b2f3a", 8); glow(x, l, 380, 90, "#ffe7b5", eve ? 0.6 : 0.15); }
};

/** a simple room for the bowl test, with three bowl spots */
export const testRoom = (x) => {
  x.fillStyle = linGrad(x, 0, -100, 0, 860, [[0, "#d7dbe2"], [1, "#c4c9d2"]]);
  x.fillRect(-400, -200, 2720, 1100);
  x.fillStyle = linGrad(x, 0, 860, 0, 1200, [[0, "#b9a38a"], [1, "#9c876f"]]);
  x.fillRect(-400, 860, 2720, 500);
  rect(x, -400, 852, 2720, 10, "#efeae2");
};
/** a bowl at (cx, cy); full 0..1 shows food */
export const bowl = (x, cx, cy, full = 0, color = "#3a7bd5") => {
  ellipse(x, cx, cy, 90, 22, rgba("#000000", 0.15));
  path(x, `M ${cx - 80} ${cy - 40} L ${cx + 80} ${cy - 40} L ${cx + 60} ${cy} L ${cx - 60} ${cy} Z`, color);
  ellipse(x, cx, cy - 40, 80, 16, "#1d3f73");
  if (full > 0) alpha(x, full, () => { for (let i = 0; i < 7; i++) circle(x, cx - 48 + i * 16, cy - 44 - (i % 2) * 8, 12, "#a5642f"); });
};

// ── video 4: the bedroom at night and the sleeping owner ─────────────────────────────────────────────────────────
/** a bedroom at night: wall, window with moon, floor, a bed whose mattress top is at y = 640 (x from bx to bx + 900) */
export const bedroom = (x, t, o = {}) => {
  const bx = o.bx ?? 300;
  x.fillStyle = linGrad(x, 0, -100, 0, FLOOR, [[0, "#26304a"], [1, "#1d2538"]]);
  x.fillRect(-400, -200, 2720, FLOOR + 200);
  // window + moon
  rect(x, 1260, 150, 380, 300, "#3a4766");
  rect(x, 1280, 170, 340, 260, "#0f1a33");
  circle(x, 1520, 250, 46, "#f4ecd8");
  circle(x, 1540, 240, 40, "#0f1a33");
  line(x, 1450, 170, 1450, 430, 8, "#3a4766", "butt");
  glow(x, 1450, 300, 360, "#9fb8e8", 0.12);
  // floor
  x.fillStyle = linGrad(x, 0, FLOOR, 0, 1200, [[0, "#3a2c22"], [1, "#2a1f18"]]);
  x.fillRect(-400, FLOOR, 2720, 500);
  // moonlight patch
  alpha(x, 0.12, () => path(x, "M 1180 870 L 1520 870 L 1700 1080 L 1000 1080 Z", "#cfe0ff"));
  // bed
  rect(x, bx - 40, 420, 60, 460, "#5a3f2c", 12); // headboard
  rect(x, bx, 640, 900, 150, "#e9e4da", 16);    // mattress
  rect(x, bx, 780, 900, 30, "#5a3f2c", 8);
  rect(x, bx, 810, 30, 70, "#4a3324");
  rect(x, bx + 870, 810, 30, 70, "#4a3324");
  ellipse(x, bx + 110, 625, 110, 40, "#f6f2ea"); // pillow
};
/** the owner asleep on their side under a blanket (faceless sleep: eyes closed), head on the pillow at (bx + 110) */
export const sleeper = (x, t, o = {}) => {
  const bx = o.bx ?? 300;
  const breathe = Math.sin(t * 1.6) * 4;
  // body lump under the blanket: shoulders → hips → bent knees toward the foot of the bed
  path(x, `M ${bx + 160} ${640} Q ${bx + 200} ${540 - breathe} ${bx + 360} ${560 - breathe} Q ${bx + 520} ${560} ${bx + 600} ${590} Q ${bx + 700} ${540} ${bx + 780} ${600} Q ${bx + 830} ${640} ${bx + 840} ${650} L ${bx + 160} ${650} Z`, o.blanket ?? "#4a6fb0");
  alpha(x, 0.25, () => path(x, `M ${bx + 220} ${600} Q ${bx + 400} ${575 - breathe} ${bx + 580} ${600}`, null, "#e8eef8", 6));
  // head (o.head: a softer silhouette colour for close-ups)
  const hc = o.head ?? C.ink;
  circle(x, bx + 120, 580, 56, hc);
  path(x, `M ${bx + 72} ${560} Q ${bx + 80} ${500} ${bx + 140} ${508} Q ${bx + 190} ${520} ${bx + 176} ${560} Q ${bx + 150} ${530} ${bx + 110} ${536} Z`, o.hair ?? hc);
  if (o.eyes !== false) {
x.save();
    x.strokeStyle = "#f4ecd8";
    x.lineWidth = 5;
    x.lineCap = "round";
    x.beginPath();
    x.arc(bx + 140, 582, 9, 0.2, Math.PI - 0.2);
    x.stroke();
    x.restore();
  }
  // blanket edge over the shoulder
  path(x, `M ${bx + 150} ${650} Q ${bx + 160} ${600} ${bx + 210} ${590} L ${bx + 230} ${650} Z`, o.blanket ?? "#4a6fb0");
};
