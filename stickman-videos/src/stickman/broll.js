// broll.js — the B-roll devices of the Stickman Explainer: what a video over a real voiceover needs beyond the figures
// and sets of kit.js. Real photos (framed print, full bleed, a moving lamp, a credit in the letterbox bar), the label
// pill, a faceless figure for real people, light motes, a flat map and a globe with coarse real coastlines, stars, a
// thermometer, a thought bubble, a dinosaur silhouette. Proven on "Antarctica" (src/examples/antarctica.js).
//
// Photos: a video lists its photos in PHOTOS and keeps its own IMG store (filled by its .tsx before the first frame;
// see templates/stickman/). Draw them with drawPhoto / fullBleed / framedPrint, passing IMG.<key>.
import { C, E, W, H, alpha, at, circle, clamp, ellipse, figure, glow, joints, line, linGrad, path, radGrad, rect, rgba, rnd, text } from "./kit.js";

const RAD = Math.PI / 180;
export const GOLD = "#f4b748";
export const TEAL = "#2f9c94";
export const ICE = "#4fa3ff";
export const RED = "#d23b45";

// ── labels ───────────────────────────────────────────────────────────────────────────────────────────────────────
/** a label pill: springs in (k 0→1) on the word it echoes; cue a marimba tag (tag-d / tag-fs / tag-a) on that frame */
export const pill = (x, str, px, py, k, o = {}) =>
  alpha(x, clamp(k * 1.4), () =>
    at(x, px, py, 0, 0.85 + 0.15 * E.out(clamp(k)), 0.85 + 0.15 * E.out(clamp(k)), () => {
      x.font = `800 ${o.size ?? 30}px "Open Sans"`;
      x.letterSpacing = "2px";
      const w = x.measureText(str).width + 44;
      const h = (o.size ?? 30) * 1.7;
      rect(x, -w / 2, -h / 2, w, h, rgba(o.bg ?? "#0d1118", 0.72), h / 2);
      if (o.accent) rect(x, -w / 2, -h / 2, 10, h, o.accent, 5);
      text(x, str, 0, (o.size ?? 30) * 0.36, { size: o.size ?? 30, fill: o.fill ?? "#f6efe2", align: "center", track: 0.06 });
    }),
  );

// ── real photos ──────────────────────────────────────────────────────────────────────────────────────────────────
/** drawImage with a grey placeholder while a photo is missing */
export const drawPhoto = (x, im, sx, sy, sw, sh, dx, dy, dw, dh) => {
  if (im) x.drawImage(im, sx, sy, sw, sh, dx, dy, dw, dh);
  else rect(x, dx, dy, dw, dh, "#2a2a2a");
};
/** a 2:1 source window (sx, sy, sw, sw/2) filling the letterboxed picture. Animate the window for a slow drift. */
export const fullBleed = (x, im, sx, sy, sw) => {
  rect(x, 0, 0, W, H, "#0b0908");
  drawPhoto(x, im, sx, sy, sw, sw / 2, 0, 60, 1920, 960);
};
/** a moving pool of lamp light over a photo (k 0→1 moves it from `from` to `to`): "uncovered", "found" */
export const lampSweep = (x, k, from = [620, 400], to = [1080, 600]) => {
  const lx = from[0] + (to[0] - from[0]) * k, ly = from[1] + (to[1] - from[1]) * k;
  x.fillStyle = radGrad(x, lx, ly, 1150, [[0, "rgba(255,226,170,0)"], [0.32, "rgba(12,9,6,0.12)"], [1, "rgba(6,4,3,0.85)"]]);
  x.fillRect(0, 0, W, H);
  glow(x, lx, ly, 360, "#ffd9a0", 0.1);
};
/** a portrait as a framed print on a dark wall under a picture light. iw × ih = the photo's pixel size. */
export const framedPrint = (x, im, iw, ih, cx, cy, fh = 740) => {
  x.fillStyle = radGrad(x, cx, cy - 130, 1300, [[0, "#3b2c2a"], [1, "#100b0b"]]);
  x.fillRect(-200, -200, W + 400, H + 400);
  for (let i = 0; i < 15; i++) alpha(x, 0.14, () => rect(x, -200 + i * 160, 0, 3, H, "#000"));
  glow(x, cx, cy - 300, 560, "#ffd9a6", 0.22);
  const fw = (fh * iw) / ih;
  const fx = cx - fw / 2, fy = cy - fh / 2;
  alpha(x, 0.55, () => rect(x, fx - 10, fy - 4, fw + 52, fh + 52, "#000", 6));
  rect(x, fx - 26, fy - 26, fw + 52, fh + 52, "#24180f", 6);
  rect(x, fx - 18, fy - 18, fw + 36, fh + 36, "#6b4a2e", 4);
  rect(x, fx - 6, fy - 6, fw + 12, fh + 12, "#150f0b", 2);
  drawPhoto(x, im, 0, 0, iw, ih, fx, fy, fw, fh);
  alpha(x, 0.16, () => {
    x.fillStyle = linGrad(x, 0, fy, 0, fy + fh, [[0, "#ffdca8"], [1, "rgba(0,0,0,0)"]]);
    x.fillRect(fx, fy, fw, fh);
  });
  rect(x, cx - 110, fy - 74, 220, 20, "#c9a45c", 10);
  rect(x, cx - 6, fy - 56, 12, 30, "#8a6c36");
};
/** the photo credit, small, in the bottom letterbox bar: draw it AFTER finish() */
export const credit = (x, str) => text(x, str, W - 36, H - 22, { size: 17, weight: 600, fill: "rgba(246,239,226,0.55)", align: "right", track: 0.02 });

// ── a real person, without their face ───────────────────────────────────────────────────────────────────────────
export const COAT = { hoodie: "#5b4a3a", dark: "#4a3b2e", shade: "#3d3026", strings: "#5b4a3a" };
export const bowler = (x, hx, hy, s, color = C.ink) =>
  at(x, hx, hy, 0, s, s, () => {
    ellipse(x, 0, -40, 92, 16, color);
    path(x, "M -58 -40 Q -60 -112 0 -116 Q 60 -112 58 -40 Z", color);
    alpha(x, 0.5, () => rect(x, -56, -54, 112, 12, "#3a2c22"));
  });
/** a faceless figure in a period coat (+ a bowler unless hat: false): how a real person appears when not in a photo */
export const scholar = (x, o) => {
  const s = o.s ?? 1;
  const P = o.pose ?? {};
  figure(x, { tone: "hero", hood: false, outfit: o.outfit ?? COAT, ...o, face: { eyes: "none", mouth: "none", look: o.look ?? 0 } });
  if (o.hat === false) return;
  const j = joints(P.lean ?? 0, P.bob ?? 0);
  bowler(x, o.x + j.head[0] * s, o.y + j.head[1] * s, s);
};

// ── light ────────────────────────────────────────────────────────────────────────────────────────────────────────
/** dust motes drifting in a light (life for a held shot) */
export const dust = (x, t, cx, cy, w, h, n, seed, color = "#ffe9c4") => {
  for (let i = 0; i < n; i++) {
    const px = cx - w / 2 + ((((rnd(i, seed) * w + t * 14 * (rnd(i, seed + 1) - 0.5)) % w) + w) % w);
    const py = cy - h / 2 + ((((rnd(i, seed + 2) * h - t * 10 * (0.3 + rnd(i, seed + 3))) % h) + h) % h);
    alpha(x, 0.2 + 0.45 * rnd(i, seed + 4), () => circle(x, px, py, 1.4 + rnd(i, seed + 5) * 2.4, color));
  }
};
/** a soft cone of lamp light from (lx, ly) down to y = by */
export const cone = (x, lx, ly, bw, by, op, color = "#ffe2a8") => {
  x.save();
  x.fillStyle = linGrad(x, 0, ly, 0, by, [[0, rgba(color, op)], [1, rgba(color, 0)]]);
  x.beginPath();
  x.moveTo(lx - 54, ly);
  x.lineTo(lx + 54, ly);
  x.lineTo(lx + bw / 2, by);
  x.lineTo(lx - bw / 2, by);
  x.closePath();
  x.fill();
  x.restore();
};
/** a hanging green-glass lamp that sways; returns the shade's mouth [x, y] for a cone() */
export const hangingLamp = (x, lx, t, len = 320) => {
  const sway = Math.sin(t * 1.1) * 2.2;
  at(x, lx, 0, sway, 1, 1, () => {
    line(x, 0, -40, 0, len, 4, "#140e0b");
    path(x, `M -78 ${len + 64} L 78 ${len + 64} L 34 ${len} L -34 ${len} Z`, "#2f5a45");
    alpha(x, 0.6, () => path(x, `M -60 ${len + 58} L -24 ${len + 8} L -14 ${len + 8} L -40 ${len + 58} Z`, "#4f8a6c"));
    ellipse(x, 0, len + 64, 78, 12, "#ffe7b4");
    glow(x, 0, len + 70, 220, "#ffd9a0", 0.55);
  });
  return [lx + Math.sin(sway * RAD) * (len + 64), Math.cos(sway * RAD) * (len + 64)];
};
export const stars = (x, t, n = 90, seed = 7) => {
  for (let i = 0; i < n; i++) alpha(x, 0.25 + 0.5 * rnd(i, seed) * (0.7 + 0.3 * Math.sin(t * 2 + i)), () => circle(x, rnd(i, seed + 1) * W, rnd(i, seed + 2) * H, 0.8 + rnd(i, seed + 3) * 1.6, "#e8eeff"));
};

// ── props ────────────────────────────────────────────────────────────────────────────────────────────────────────
/** a thermometer; level 0..1, mercury colour (red warm → ICE cold) */
export const thermometer = (x, px, py, level, color) =>
  at(x, px, py, 0, 1, 1, () => {
    rect(x, -28, -320, 56, 352, rgba("#0b0f16", 0.6), 28);
    rect(x, -13, -300, 26, 312, "#e9eef5", 13);
    circle(x, 0, 22, 36, "#e9eef5");
    const top = -40 + (-286 + 40) * level;
    rect(x, -7, top, 14, 20 - top, color, 7);
    circle(x, 0, 22, 27, color);
    for (let i = 0; i < 8; i++) line(x, 16, -60 - i * 30, 26, -60 - i * 30, 3, rgba("#0b0f16", 0.5), "butt");
  });
/** a thought bubble (k 0→1 pops it); fn draws its contents around (0, 0) */
export const bubble = (x, bx, by, w, h, k, fn) =>
  alpha(x, clamp(k * 1.5), () =>
    at(x, bx, by, 0, 0.8 + 0.2 * E.out(clamp(k)), 0.8 + 0.2 * E.out(clamp(k)), () => {
      const c = "#f6efe2";
      ellipse(x, 0, 0, w / 2, h / 2, c);
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2;
        circle(x, Math.cos(a) * w * 0.42, Math.sin(a) * h * 0.4, h * 0.22, c);
      }
      fn();
    }),
  );
/** a T. rex silhouette facing right, feet on y = 0 (~300 × 125 units). rot 180 + a lift of 99·s = fallen, legs up. */
export const trex = (x, tx, ty, s, color, rot = 0) =>
  at(x, tx, ty, rot, s, s, () => {
    path(x, "M -40 -64 Q -110 -66 -170 -34 Q -110 -44 -40 -40 Z", color);
    at(x, 0, -60, -14, 1, 1, () => ellipse(x, 0, 0, 64, 36, color));
    path(x, "M 34 -84 Q 52 -116 78 -124 L 124 -124 Q 136 -120 136 -108 L 136 -102 L 110 -100 L 132 -92 Q 130 -82 118 -82 L 80 -82 Q 64 -68 50 -48 Z", color);
    line(x, 10, -36, 24, -10, 20, color);
    line(x, 24, -10, 8, 0, 20, color);
    line(x, -18, -36, -24, -10, 18, color);
    line(x, -24, -10, -36, 0, 18, color);
    line(x, 54, -62, 70, -48, 7, color);
  });

// ── geography: coarse real coastlines (lon, lat pairs) — a flat map or a globe ────────────────────────────────
export const EURASIA = [-5.6,36.0,-6.3,36.8,-7.4,37.2,-8.9,37.0,-8.8,38.5,-9.5,38.8,-8.9,40.2,-8.8,42.0,-9.3,43.0,-7.9,43.8,-5.8,43.6,-3.8,43.5,-1.8,43.4,-1.3,44.5,-1.2,46.0,-2.2,47.1,-4.7,48.0,-4.7,48.6,-3.0,48.8,-1.6,48.7,-1.9,49.7,-1.2,49.6,0.2,49.5,1.6,50.4,1.6,50.9,3.2,51.3,4.0,51.9,4.7,52.9,6.0,53.4,7.2,53.6,8.6,53.9,8.9,54.9,8.2,55.6,8.1,56.5,8.6,57.1,10.5,57.7,10.5,56.5,10.0,55.6,9.8,54.8,10.9,54.4,11.5,54.1,13.0,54.4,14.2,53.9,16.0,54.3,18.6,54.5,19.9,54.9,21.1,55.7,21.0,56.8,22.0,57.6,23.5,57.2,24.1,57.1,24.4,58.3,23.5,59.2,25.0,59.6,28.0,59.5,30.2,59.9,28.8,60.5,26.9,60.4,25.0,60.2,22.9,59.8,21.4,60.7,21.4,61.8,21.0,62.8,22.3,63.8,24.5,64.9,25.4,65.4,24.6,65.8,22.3,65.8,21.3,64.8,19.8,63.6,18.0,62.6,17.3,61.6,17.2,60.7,18.7,60.1,18.9,59.3,17.0,58.5,16.6,57.3,16.0,56.2,14.4,55.6,13.0,55.4,12.6,56.2,11.9,57.4,11.2,58.9,10.5,59.4,9.5,58.9,8.0,58.1,6.6,58.1,5.6,58.8,5.0,60.0,5.0,61.6,5.7,62.6,8.5,63.5,10.0,64.5,12.4,66.0,14.0,67.5,15.5,68.6,17.5,69.4,19.0,70.0,21.5,70.3,24.0,71.0,27.0,71.0,29.5,70.5,31.0,70.0,33.0,69.3,36.0,69.0,41.0,67.0,44.0,68.5,50.0,68.0,54.0,68.6,60.0,69.5,66.0,69.5,70.0,73.0,80.0,73.5,95.0,76.0,110.0,77.0,130.0,71.0,150.0,71.0,170.0,69.5,180.0,68.0,180.0,65.0,175.0,64.5,165.0,60.0,163.0,56.0,156.0,51.0,156.0,57.5,151.0,59.5,143.0,59.3,137.0,54.0,141.0,52.5,140.0,48.5,135.0,43.5,131.0,42.5,129.5,40.5,129.5,36.0,127.0,34.5,126.3,37.5,124.5,39.8,121.5,40.9,121.0,37.5,120.0,36.0,121.5,32.0,122.0,30.0,120.5,27.0,117.0,23.5,113.5,22.2,110.5,20.4,108.5,21.5,106.5,20.0,106.0,18.0,108.5,15.0,109.2,12.0,107.0,10.5,105.0,8.6,104.8,10.5,103.0,11.0,100.5,13.5,100.0,12.0,99.2,9.5,100.3,7.0,103.4,4.0,104.2,1.4,101.0,3.0,98.5,8.0,98.0,10.0,97.5,16.5,94.5,16.0,94.0,19.0,91.9,22.3,89.0,21.6,86.9,21.0,85.0,19.5,80.3,15.5,80.2,13.0,79.8,10.3,77.5,8.1,76.0,10.0,74.8,12.8,73.0,17.0,72.8,20.5,72.5,21.8,70.0,22.5,68.8,23.8,66.6,25.4,61.5,25.2,57.3,25.8,56.4,27.1,54.0,26.7,51.5,27.9,50.0,30.0,48.0,30.0,48.5,28.5,50.2,26.2,51.6,24.2,54.5,24.2,56.4,26.2,56.3,24.5,59.8,22.4,57.8,19.0,55.0,17.2,52.0,16.0,48.5,14.0,45.0,12.8,43.4,12.7,42.7,15.5,40.0,20.0,38.5,23.0,36.5,26.0,34.9,28.1,34.5,29.5,34.3,31.3,34.9,32.5,35.9,35.4,36.2,36.6,35.0,36.8,32.5,36.1,30.5,36.4,28.3,36.8,27.3,37.5,26.4,38.4,26.8,39.4,26.2,40.0,26.7,40.4,27.5,40.4,29.0,40.9,31.4,41.2,33.0,42.0,35.2,42.0,37.5,41.0,39.7,41.0,41.6,41.6,41.0,43.0,39.0,44.5,37.8,44.7,36.6,45.3,35.4,45.1,34.0,44.4,33.4,44.6,32.5,45.4,33.6,46.1,31.5,46.6,30.7,46.5,29.6,45.4,28.7,44.3,28.0,43.0,27.9,42.0,28.9,41.2,26.0,40.7,24.0,40.8,23.0,40.6,22.6,40.0,23.0,39.2,24.0,38.0,23.1,37.4,23.0,36.5,22.4,36.5,21.7,36.8,21.2,37.8,21.0,38.4,20.7,39.0,20.0,39.7,19.4,40.3,19.5,41.6,18.6,42.4,17.4,43.0,16.0,43.5,15.2,44.2,14.5,45.2,13.7,45.6,12.3,45.3,12.4,44.3,13.6,43.5,14.7,42.1,16.1,41.9,16.0,41.4,17.2,40.9,18.5,40.1,18.0,39.9,17.0,40.4,16.6,39.6,17.1,39.0,16.5,38.4,15.7,37.9,16.0,38.9,15.6,40.1,14.8,40.6,14.2,40.8,13.0,41.2,11.8,42.1,10.5,42.9,10.1,44.0,8.9,44.4,7.6,43.8,6.6,43.2,5.4,43.2,4.5,43.5,3.2,43.1,3.2,41.9,1.0,41.1,0.0,40.0,-0.3,39.4,0.2,38.7,-0.7,37.6,-2.1,36.7,-4.4,36.7];
export const AFRICA = [-17.5,14.7,-16.9,21.0,-13.0,27.5,-9.8,29.8,-9.6,32.5,-6.8,34.0,-5.9,35.8,-2.0,35.1,1.0,36.5,3.0,36.8,7.0,37.0,10.0,37.3,11.0,36.8,10.4,35.0,11.0,33.5,15.0,32.4,19.0,30.3,20.0,32.0,22.0,32.9,25.0,31.7,29.0,30.9,32.3,31.3,34.2,31.2,34.3,27.8,32.6,29.9,35.0,24.0,37.3,21.0,37.5,18.5,39.5,15.5,43.3,12.6,44.5,10.4,51.2,11.8,51.0,10.4,48.0,5.0,43.0,0.0,40.0,-3.0,39.3,-6.5,40.5,-10.5,40.6,-15.0,35.5,-22.0,35.3,-24.0,32.6,-26.0,32.4,-28.8,30.0,-31.3,25.6,-34.0,20.0,-34.8,18.4,-34.0,17.9,-31.0,16.5,-28.6,15.0,-26.5,14.4,-22.5,11.8,-17.3,12.3,-13.0,13.4,-10.0,12.3,-6.0,9.0,-1.0,9.5,4.0,8.0,4.5,6.0,4.3,3.0,6.3,-1.0,5.0,-4.0,5.2,-7.5,4.4,-11.0,6.8,-13.2,8.5,-15.0,11.0,-16.7,12.5];
export const NAMERICA = [-168.0,65.6,-162.0,70.3,-156.0,71.3,-141.0,69.6,-128.0,70.2,-110.0,68.5,-95.0,68.0,-90.0,66.0,-94.5,59.0,-92.0,57.0,-82.5,54.5,-79.5,51.5,-77.0,56.0,-78.0,62.0,-71.0,61.5,-64.5,60.3,-61.5,56.0,-56.0,52.0,-59.5,48.5,-64.5,47.0,-61.0,45.5,-66.0,44.5,-70.5,43.0,-70.0,41.8,-74.0,40.6,-75.5,38.0,-76.0,36.8,-75.5,35.2,-78.0,33.8,-81.0,31.8,-80.0,27.0,-80.4,25.2,-81.8,26.8,-82.8,28.0,-84.0,30.0,-88.0,30.4,-89.5,29.2,-94.0,29.6,-97.3,27.8,-97.5,24.0,-97.0,21.5,-96.0,19.0,-94.5,18.2,-91.0,18.6,-90.4,21.0,-87.0,21.5,-88.0,18.5,-88.5,15.8,-84.0,15.8,-83.5,11.0,-81.0,8.8,-77.5,8.5,-79.5,7.3,-82.0,8.2,-85.7,10.8,-87.5,13.0,-91.5,14.0,-94.5,16.0,-97.0,15.8,-101.5,17.5,-105.5,20.5,-105.2,22.8,-109.0,25.8,-112.0,29.0,-114.7,31.6,-117.0,32.5,-120.6,34.5,-122.5,37.7,-124.2,40.4,-124.0,46.2,-124.6,48.4,-127.0,50.5,-130.0,54.5,-135.0,57.0,-140.0,59.7,-146.0,60.8,-151.0,59.5,-154.0,57.5,-158.0,56.5,-163.0,55.0,-160.0,58.6,-165.0,60.5,-165.0,62.5,-164.5,63.2];
export const SAMERICA = [-71.5,12.2,-63.0,10.7,-60.0,8.5,-57.0,6.0,-52.0,4.5,-50.0,1.8,-48.5,-1.0,-44.0,-2.5,-39.0,-3.5,-35.2,-5.5,-35.0,-9.0,-38.5,-13.0,-39.0,-17.5,-41.0,-22.0,-44.0,-23.0,-48.5,-26.0,-48.8,-28.5,-52.5,-32.5,-54.0,-34.6,-57.5,-35.0,-57.0,-38.0,-62.0,-39.0,-65.0,-42.0,-67.0,-46.0,-65.8,-47.8,-69.0,-51.5,-68.5,-52.5,-70.0,-54.8,-74.0,-52.5,-75.5,-48.0,-73.5,-43.0,-73.5,-37.0,-71.6,-33.0,-71.4,-28.0,-70.3,-18.5,-75.5,-15.0,-79.5,-7.5,-81.3,-4.5,-80.0,-1.0,-80.0,1.0,-78.8,1.8,-77.5,4.0,-77.4,7.0,-76.5,8.6,-75.5,10.5];
export const ISLANDS = [
  [-73,78,-60,82,-30,83.5,-20,81,-18,76,-22,70.5,-32,68.2,-40,65,-43.5,60,-50,62,-53,66,-55,70,-58,75,-66,76], // Greenland
  [-24,65.5,-22,66.4,-16,66.5,-13.5,65.2,-15,64.3,-18.5,63.4,-22.5,63.8], // Iceland
  [-5.7,50.1,-4.2,50.4,-3.4,50.6,-1.5,50.7,0.3,50.8,1.4,51.2,1.0,51.8,1.7,52.6,1.3,53.0,0.2,53.4,-0.2,54.1,-1.2,54.6,-1.6,55.6,-2.5,56.0,-1.8,57.5,-3.3,57.7,-3.1,58.6,-5.0,58.6,-5.3,57.9,-5.8,57.0,-5.6,56.3,-5.6,55.3,-4.9,54.8,-3.4,54.9,-3.2,54.2,-2.9,53.4,-4.6,53.3,-4.2,52.8,-4.1,52.3,-5.1,51.8,-4.2,51.6,-3.0,51.5,-3.3,51.2,-4.2,51.2], // Britain
  [-6.0,52.2,-6.0,53.0,-6.2,53.6,-5.9,54.6,-6.2,55.2,-7.3,55.3,-8.3,55.1,-8.6,54.6,-10.0,54.2,-9.9,53.4,-9.4,52.6,-10.3,51.8,-9.6,51.5,-8.2,51.8,-7.0,52.1], // Ireland
  [12.4,37.9,13.3,38.2,15.6,38.3,15.1,37.3,15.1,36.7,14.3,36.8,12.4,37.6], // Sicily
  [8.2,40.9,9.2,41.2,9.7,40.5,9.6,39.2,9.0,39.1,8.4,38.9,8.4,39.8], // Sardinia
  [9.4,43.0,9.5,42.2,9.2,41.4,8.6,41.8,8.6,42.4,9.0,42.9], // Corsica
  [23.5,35.3,24.5,35.6,26.3,35.2,25.0,34.9,23.6,35.2], // Crete
  [130.0,31.0,131.5,31.5,132.0,33.8,135.0,33.5,137.0,34.6,139.8,35.0,140.8,35.7,141.0,38.3,142.0,40.5,141.4,41.5,140.0,40.4,139.7,38.6,137.3,37.4,136.2,36.0,133.0,35.5,131.0,34.4,129.6,33.4], // Japan
  [140.0,41.5,141.0,43.2,141.8,45.4,143.8,44.2,145.5,43.3,143.3,42.0,141.0,41.8], // Hokkaido
  [109.0,1.5,110.5,-2.9,114.5,-4.0,116.5,-1.5,117.6,1.0,119.0,5.0,117.0,7.0,115.0,5.0,113.0,3.0,110.0,1.8], // Borneo
  [95.3,5.6,98.0,4.0,103.8,-1.0,106.0,-5.9,104.5,-5.9,101.0,-2.5,98.5,1.0], // Sumatra
  [105.5,-6.0,106.0,-7.0,112.0,-8.2,114.5,-8.6,114.4,-7.8,110.5,-6.8,106.5,-6.0], // Java
  [131.0,-1.0,135.0,-3.4,138.0,-1.6,141.0,-2.6,146.0,-5.5,150.0,-10.5,147.0,-10.1,143.0,-9.0,141.0,-9.2,138.0,-8.3,137.5,-5.0,133.5,-4.0,132.0,-2.5], // New Guinea
  [120.0,18.5,122.3,18.4,122.0,16.0,124.0,13.0,121.5,13.8,120.5,14.5,120.0,16.0], // Luzon
  [79.8,9.8,81.9,7.5,81.0,6.0,80.0,6.2], // Sri Lanka
  [-84.9,21.9,-80.0,23.1,-74.2,20.2,-77.7,19.9,-81.0,21.6], // Cuba
  [49.3,-12.0,50.5,-15.5,47.0,-25.0,44.0,-25.0,43.3,-22.0,44.4,-16.2,47.0,-13.5], // Madagascar
  [113.5,-22.0,114.0,-26.5,115.0,-34.0,118.0,-35.0,123.5,-33.8,129.0,-31.6,131.5,-31.5,135.5,-34.8,138.0,-35.6,140.0,-38.0,144.0,-38.3,146.5,-39.0,150.0,-37.5,151.3,-33.8,153.6,-28.0,153.0,-25.0,150.0,-22.5,146.0,-19.0,145.3,-15.0,143.5,-14.0,142.5,-10.7,141.5,-13.0,141.6,-17.0,139.5,-17.5,136.5,-15.5,137.0,-12.0,132.6,-11.5,130.0,-13.0,129.0,-15.0,126.0,-14.0,122.0,-17.0,121.0,-19.5,117.0,-20.5], // Australia
  [144.6,-40.7,148.3,-40.9,148.0,-43.2,146.0,-43.6,145.2,-42.2], // Tasmania
  [172.7,-34.4,174.8,-36.8,178.5,-37.7,177.0,-39.5,175.2,-41.6,174.6,-39.5], // New Zealand, north
  [172.6,-40.5,174.3,-41.7,171.2,-44.4,169.0,-46.6,166.5,-46.0,168.0,-44.0,170.5,-42.8], // New Zealand, south
];
export const LAND = [EURASIA, AFRICA, NAMERICA, SAMERICA, ...ISLANDS];
export const CASPIAN = [47.5,45.5,49.0,46.6,51.5,46.9,53.0,46.0,51.5,44.5,52.5,42.0,54.0,40.5,53.8,37.5,51.0,36.8,49.0,37.5,49.5,40.5,48.0,42.0,47.5,43.5];
export const ANTARCTICA = [-180,-78.0,-165,-78.5,-158,-77.0,-150,-76.0,-140,-75.0,-130,-74.0,-120,-73.5,-110,-74.0,-100,-73.0,-90,-72.5,-80,-73.0,-75,-71.0,-68,-69.5,-66,-67.0,-64,-65.0,-58,-63.3,-60,-64.8,-62,-66.5,-63,-69.0,-61,-72.0,-60,-74.5,-55,-76.5,-45,-78.0,-36,-77.5,-30,-76.0,-25,-74.0,-15,-72.5,-5,-70.5,5,-70.0,15,-70.0,25,-70.0,35,-69.0,45,-67.5,55,-66.5,65,-67.5,70,-71.0,75,-69.5,80,-67.5,90,-66.5,100,-66.0,110,-66.0,120,-66.5,130,-66.0,140,-66.5,150,-68.5,160,-70.0,165,-72.0,170,-71.5,168,-74.0,165,-77.5,170,-78.0,180,-78.0];

export const fillPts = (x, pts, fill, stroke, w = 0) => {
  x.beginPath();
  pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])));
  x.closePath();
  if (fill) {
    x.fillStyle = fill;
    x.fill();
  }
  if (stroke) {
    x.strokeStyle = stroke;
    x.lineWidth = w;
    x.lineJoin = "round";
    x.stroke();
  }
};
/** flat map projection: v = { lon, lat, k } (k px per degree of longitude; latitude stretched ×1.6 for mid-latitudes) */
export const flat = (lon, lat, v) => [960 + (lon - v.lon) * v.k, 540 - (lat - v.lat) * v.k * 1.6];
const flatPoly = (arr, v) => {
  const pts = [];
  for (let i = 0; i < arr.length; i += 2) pts.push(flat(arr[i], arr[i + 1], v));
  return pts;
};
/** a navy flat map with a graticule. Europe: { lon: 6, lat: 49, k: 19 } · Europe + Asia: { lon: 40, lat: 47, k: 10.5 } */
export const flatMap = (x, v, o = {}) => {
  rect(x, -200, -200, W + 400, H + 400, o.sea ?? "#0f2033");
  for (let lon = -180; lon <= 180; lon += 10) {
    const a = flat(lon, 80, v), b = flat(lon, -60, v);
    if (Math.max(a[0], b[0]) > -50 && Math.min(a[0], b[0]) < W + 50) line(x, a[0], a[1], b[0], b[1], 1.5, rgba("#5a7aa0", 0.16), "butt");
  }
  for (let lat = -60; lat <= 80; lat += 10) {
    const a = flat(-180, lat, v), b = flat(180, lat, v);
    line(x, a[0], a[1], b[0], b[1], 1.5, rgba("#5a7aa0", 0.16), "butt");
  }
  LAND.forEach((p) => fillPts(x, flatPoly(p, v), o.land ?? "#2f4561", o.coast ?? "#5a7a9e", 2.5));
  fillPts(x, flatPoly(CASPIAN, v), o.sea ?? "#0f2033", o.coast ?? "#5a7a9e", 2.5);
};
/** orthographic projection for a globe centred on v = { lon, lat }: [x, y, z] on the unit sphere (z > 0 = facing us) */
export const ortho = (lon, lat, v) => {
  const l = lat * RAD, d = (lon - v.lon) * RAD, l0 = v.lat * RAD;
  return [
    Math.cos(l) * Math.sin(d),
    Math.cos(l0) * Math.sin(l) - Math.sin(l0) * Math.cos(l) * Math.cos(d),
    Math.sin(l0) * Math.sin(l) + Math.cos(l0) * Math.cos(l) * Math.cos(d),
  ];
};
/** one coastline on the globe; points behind it are pushed onto the limb. dLat grows a polar ring (sea ice). */
export const globePoly = (x, arr, gx, gy, R, v, fill, stroke, dLat = 0) => {
  const pts = [];
  let vis = 0;
  for (let i = 0; i < arr.length; i += 2) {
    let [px, py, z] = ortho(arr[i], arr[i + 1] + dLat, v);
    if (z > 0) vis++;
    else {
      const m = Math.hypot(px, py) || 1;
      px /= m;
      py /= m;
    }
    pts.push([gx + px * R, gy - py * R]);
  }
  if (vis) fillPts(x, pts, fill, stroke, 2);
};
/** a globe at (gx, gy), radius R, seen from v = { lon, lat } (rotate v.lon over time for a spin; lat −57 shows
 *  Antarctica). o: { sea, seaLight, land, ant, antEdge, trees (colour: tree dots on Antarctica), seaIce (0..1), atmo } */
export const globe = (x, gx, gy, R, v, o) => {
  glow(x, gx, gy, R * 1.25, o.atmo ?? "#6fb6ff", 0.22);
  x.save();
  x.beginPath();
  x.arc(gx, gy, R, 0, Math.PI * 2);
  x.clip();
  x.fillStyle = radGrad(x, gx - R * 0.3, gy - R * 0.35, R * 1.6, [[0, o.seaLight ?? "#3d7fc0"], [1, o.sea ?? "#0d2748"]]);
  x.fillRect(gx - R, gy - R, 2 * R, 2 * R);
  x.strokeStyle = rgba("#bfe0ff", 0.1);
  x.lineWidth = 1.5;
  for (let lat = -60; lat <= 60; lat += 30) {
    x.beginPath();
    let pen = false;
    for (let lon = -180; lon <= 180; lon += 6) {
      const [px, py, z] = ortho(lon, lat, v);
      if (z > 0) {
        pen ? x.lineTo(gx + px * R, gy - py * R) : x.moveTo(gx + px * R, gy - py * R);
        pen = true;
      } else pen = false;
    }
    x.stroke();
  }
  LAND.forEach((p) => globePoly(x, p, gx, gy, R, v, o.land ?? "#5d955c", rgba("#0b1a2c", 0.35)));
  globePoly(x, CASPIAN, gx, gy, R, v, o.sea ?? "#0d2748");
  if (o.seaIce) globePoly(x, ANTARCTICA, gx, gy, R, v, rgba("#e9f4ff", 0.55 * o.seaIce), null, 6);
  globePoly(x, ANTARCTICA, gx, gy, R, v, o.ant ?? "#e6f0fa", o.antEdge);
  if (o.trees)
    for (let i = 0; i < 70; i++) {
      const [px, py, z] = ortho(rnd(i, 51) * 360 - 180, -72 - rnd(i, 52) * 14, v);
      if (z > 0) at(x, gx + px * R, gy - py * R, 0, 1, 1, () => path(x, "M 0 -9 L 6 3 L -6 3 Z", o.trees));
    }
  x.fillStyle = radGrad(x, gx - R * 0.35, gy - R * 0.4, R * 2.1, [[0, "rgba(255,255,255,0.10)"], [0.45, "rgba(0,0,0,0)"], [1, "rgba(0,4,12,0.75)"]]);
  x.fillRect(gx - R, gy - R, 2 * R, 2 * R);
  x.restore();
  x.strokeStyle = rgba(o.atmo ?? "#6fb6ff", 0.55);
  x.lineWidth = 3;
  x.beginPath();
  x.arc(gx, gy, R + 1, 0, Math.PI * 2);
  x.stroke();
};
/** a pulsing red marker on the globe at (lon, lat), popping at time tm (hidden when it turns away) */
export const globeMarker = (x, t, lon, lat, tm, gx, gy, R, v) => {
  const [px, py, z] = ortho(lon, lat, v);
  const k = Math.min(1, Math.max(0, (t - tm) / 0.25));
  if (k <= 0 || z < 0.08) return;
  const mx = gx + px * R, my = gy - py * R;
  const ring = ((t - tm) * 1.3) % 1;
  alpha(x, clamp(z * 4), () => {
    glow(x, mx, my, 50, "#ff4a3d", 0.7 * k);
    circle(x, mx, my, 9 * k, "#ff6a5d");
    x.strokeStyle = rgba("#ff5a50", 0.8 * (1 - ring));
    x.lineWidth = 3;
    x.beginPath();
    x.arc(mx, my, 14 + ring * 50, 0, Math.PI * 2);
    x.stroke();
  });
};
