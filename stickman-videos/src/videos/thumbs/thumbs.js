// thumbs.js — YouTube thumbnails for videos 1–4, one per frame (frame 0..3), drawn at 1920×1080 and exported at
// 1280×720. Big 2–3 word text, one focal image, high contrast, bottom-right corner kept clear (YouTube timestamp).
import { C, E, W, H, alpha, at, circle, ellipse, glow, layer, line, linGrad, path, rect, rgba, text } from "../../stickman/kit.js";
import { dog, hallway, livingRoom, brainHead, scent, street, bedroom, sleeper, WARM, FLOOR, STREET_Y } from "../dog-leave-house/dog.js";

export const FPS = 24;
export const FRAMES = 4;

/** the title: two lines max, white with a dark outline, the key word in an accent colour */
const title = (x, l1, l2, accent, X = 90, Y = 250, size = 190) => {
  const o = { size, weight: 800, align: "left", stroke: "#0b0e14", strokeWidth: 22, track: 0.01 };
  text(x, l1, X, Y, { ...o, fill: "#ffffff" });
  if (l2) text(x, l2, X, Y + size * 1.02, { ...o, fill: accent, glow: [accent, 2, 18, 0.5] });
};
const vignette = (x) => {
  const g = x.createRadialGradient(W / 2, H / 2, 300, W / 2, H / 2, 1200);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, "rgba(0,0,0,0.55)");
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
};

const T1 = (x) => {
  // WHERE'D YOU GO? — the dog alone, staring at the closed front door
  layer(x, { cam: { cx: 1180, cy: 470, s: 1.35 } }, (x) => {
    hallway(x, 0, { door: 0, dim: 0.35, hooks: false, bench: false });
    glow(x, 1420, 860, 360, "#fff1d0", 0.35);
    dog(x, { x: 1060, y: FLOOR, s: 1.15, sit: 1, ear: 0.05, eyes: "sad", tail: -10, rim: WARM, look: 0.2 });
  });
  vignette(x);
  title(x, "WHERE'D", "YOU GO?", "#f4b748", 80, 230, 200);
};
const goldBrain = (x, cx, cy, s) =>
  at(x, cx, cy, 0, s, s, () => {
    glow(x, 0, 0, 220, "#ffd25a", 0.55);
    ellipse(x, 0, 0, 150, 110, "#ffd25a");
    line(x, 0, -100, 0, 100, 10, "#c9922a");
    x.save();
    x.strokeStyle = "#c9922a";
    x.lineWidth = 10;
    x.lineCap = "round";
    [[-70, -40], [-90, 20], [-50, 60], [60, -50], [90, 10], [50, 60]].forEach(([px, py]) => { x.beginPath(); x.arc(px, py, 26, 0.3, Math.PI * 1.4); x.stroke(); });
    x.restore();
  });
const T2 = (x) => {
  // LET ME SNIFF — nose down on a glowing trail, a gold brain icon above
  layer(x, { cam: { cx: 1100, cy: 600, s: 1.45 } }, (x) => {
    street(x, 0, { grass: 1240, eve: 1 });
    alpha(x, 0.55, () => rect(x, -600, -300, 3120, 1600, "#0c1222"));
    scent(x, 2, 1250, 800, 520, 120, 1, 3, "#ffd25a");
    glow(x, 1200, 820, 300, "#ffd25a", 0.4);
    dog(x, { x: 1000, y: STREET_Y, s: 1.1, look: -1, head: 18, ear: 0.3, eyes: "closed", tail: 50, rim: WARM });
  });
  goldBrain(x, 1500, 250, 0.9);
  vignette(x);
  title(x, "LET ME", "SNIFF", "#f4b748", 80, 230, 210);
};
const T3 = (x) => {
  // THEY HEAR YOU — head tilted, ears up, toward a speech bubble
  layer(x, { cam: { cx: 860, cy: 470, s: 1.6 } }, (x) => {
    livingRoom(x, 0, {});
    alpha(x, 0.35, () => rect(x, -600, -300, 3120, 1600, "#0c1222"));
    dog(x, { x: 700, y: FLOOR, s: 1.0, sit: 1, ear: 1, eyes: "wide", head: -18, look: 0.5, tail: 40, rim: WARM });
  });
  // speech bubble with sound marks
  at(x, 1460, 330, 0, 1, 1, () => {
    path(x, "M -60 120 L -180 240 L 20 130 Z", "#fff6e6");
    ellipse(x, 0, 0, 280, 170, "#fff6e6");
    for (let i = 0; i < 3; i++) path(x, `M ${-120 + i * 90} ${-50 + (i % 2) * 20} q 30 50 0 100`, null, "#2b2f3a", 14);
  });
  vignette(x);
  title(x, "THEY", "HEAR YOU", "#4fd1c5", 80, 230, 200);
};
const T4 = (x) => {
  // STAY CLOSE — curled against the sleeping owner's legs under a blanket
  layer(x, { cam: { cx: 1000, cy: 600, s: 1.5 } }, (x) => {
    bedroom(x, 0, { bx: 400 });
    sleeper(x, 0, { bx: 400, head: "#5a6788", hair: "#4a5674", eyes: false });
    glow(x, 1120, 610, 380, "#ffd9a6", 0.35);
    dog(x, { x: 1215, y: 668, s: 0.9, lie: 1, chin: 1, eyes: "closed", ear: 0.2, tail: 10, flip: true, rim: WARM });
  });
  vignette(x);
  title(x, "STAY", "CLOSE", "#ffd9a6", 80, 230, 210);
};

export const draw = (x, t, frame) => {
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.fillStyle = "#000";
  x.fillRect(0, 0, W, H);
  [T1, T2, T3, T4][Math.min(3, frame)](x);
};
