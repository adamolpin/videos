// antarctica.js — the worked example of a B-roll edit: "Antarctica" (Stickman Explainer over the kit author's own
// voiceover, 47.6 s, three real photos). REFERENCE ONLY: it isn't registered in Root.tsx because its voiceover and photos
// aren't shipped. Read it to see the whole method: a shot per spoken line timed to words.json, real photos with credits,
// a faceless figure for a real person, maps, a globe, one big move (the iceberg dive), pills on the words. Its reusable
// devices live in src/stickman/broll.js — import them from there in a new video rather than copying them from here.
// Each shot is a function (x, t) drawn with src/stickman/kit.js; draw() picks the shot from the shot table S, which
// starts every shot on the first word of its line (projects/antarctica/words.json). Three real photos (IMG, loaded by
// Antarctica.tsx) carry a small credit in the letterbox bar. Stehlin himself is only ever the photo or a faceless
// figure in a bowler hat: no drawn face of a real person.
//
//  0.00 S1  the museum storeroom, lamp-lit table: EARLY 20TH CENTURY      "In the early 20th century,"
//  1.92 S2  photo: Stehlin's portrait, framed                              "Swiss paleontologist Hans Georg Stehlin"
//  4.46 S3  the faceless figure pulls a fossil drawer                      "was digging through fossil collections when he"
//  6.88 S4  photo: a Palaeotherium skeleton under a moving lamp            "uncovered something strange."
//  8.92 S5  rock layers; a gold line on "point"                            "He noticed that there was a point in the fossil record where"
// 11.88 S6  map of Europe: the natives blink out on "vanished"             "most European mammals just vanished,"
// 15.00 S7  wider map: newcomers arrive along an arc from Asia            "only to be replaced with others native to Asia."
// 18.25 S8  the tip of an iceberg → the dive reveals the berg (big move)   "It turns out, Stehlin had just discovered the tip of something enormous,"
// 23.50 S9  a spinning globe; extinction markers pop around it            "an extinction that reshaped the entire planet."
// 26.83 S10 the southern globe flips: green → ice; GREENHOUSE / ICE HOUSE  "This was a moment when the Earth flipped from a greenhouse to an ice house"
// 31.08 S11 cross-section: the ice sheet rises and buries the land        "and buried Antarctica under a thick sheet of ice"
// 34.13 S12 photo: the ice sheet today (NASA)                             "that's still there today."
// 35.75 S13 the hero on the couch: a T. rex bubble, then a "?"            "And while you've probably never heard of this extinction,"
// 38.63 S14 timeline: THIS EXTINCTION ← END OF THE DINOSAURS               "it was the biggest one since the end of the dinosaurs,"
// 41.79 S15 the primate family tree: the cold prunes it to a few branches "nearly taking out our primate ancestors and,"
// 45.25 S16 up the surviving branch to the hero                           "by extension, us."
import {
  C, E, W, H, alpha, armIK, at, circle, clamp, ellipse, figure, finish, glow, joints, layer, lerp, line, linGrad, path, poly,
  radGrad, ramp, rect, rgba, rnd, text, track, voidBg, wob,
} from "../stickman/kit.js";

export const FPS = 24;
export const SECONDS = 47.6;
const f = (n) => n / FPS;
// the shot table: each shot starts on (the frame before) its line's first word
export const S = {
  room: 0, portrait: f(46), drawer: f(107), fossil: f(165), strata: f(214), europe: f(285), asia: f(360), berg: f(438),
  planet: f(564), flip: f(644), buried: f(746), today: f(819), couch: f(858), timeline: f(927), tree: f(1003), us: f(1086),
};

// ── the photos (decoded by Antarctica.tsx before the first frame) ─────────────────────────────────────────────────
export const PHOTOS = {
  stehlin: "videos/antarctica/photos/stehlin.jpg", // 930×1500, the cabinet card cropped from the scan
  fossil: "videos/antarctica/photos/palaeotherium.jpg", // 1800×2254
  ice: "videos/antarctica/photos/icesheet.jpg", // 2200×1650
};
export const IMG = {};
const photo = (x, key, sx, sy, sw, sh, dx, dy, dw, dh) => {
  if (IMG[key]) x.drawImage(IMG[key], sx, sy, sw, sh, dx, dy, dw, dh);
  else rect(x, dx, dy, dw, dh, "#2a2a2a");
};
const credit = (x, str) => text(x, str, W - 36, H - 22, { size: 17, weight: 600, fill: "rgba(246,239,226,0.55)", align: "right", track: 0.02 });

const RAD = Math.PI / 180;
const GOLD = "#f4b748";
const TEAL = "#2f9c94";
const ICE = "#4fa3ff";

// ── the hero ("you") and Stehlin as a faceless figure in a period coat and bowler ─────────────────────────────────
const OUTFIT = { hoodie: "#2f6fe0", dark: "#2459bd", shade: "#1f4ea6", strings: "#e8eef8" };
const hero = (x, o) => figure(x, { tone: "hero", hair: "quiff", outfit: OUTFIT, ...o, face: { brows: true, ...(o.face || {}) } });
const COAT = { hoodie: "#5b4a3a", dark: "#4a3b2e", shade: "#3d3026", strings: "#5b4a3a" };
const WARM = { color: "#ffd9a6", width: 3.5, dx: 4, dy: -4 };
const bowler = (x, hx, hy, s, color = C.ink) =>
  at(x, hx, hy, 0, s, s, () => {
    ellipse(x, 0, -40, 92, 16, color);
    path(x, "M -58 -40 Q -60 -112 0 -116 Q 60 -112 58 -40 Z", color);
    alpha(x, 0.5, () => rect(x, -56, -54, 112, 12, "#3a2c22"));
  });
/** the faceless historical figure: a coat, no face, a bowler hat */
const scholar = (x, o) => {
  const s = o.s ?? 1;
  const P = o.pose ?? {};
  figure(x, { tone: "hero", hood: false, outfit: COAT, ...o, face: { eyes: "none", mouth: "none", look: o.look ?? 0 } });
  const j = joints(P.lean ?? 0, P.bob ?? 0);
  bowler(x, o.x + j.head[0] * s, o.y + j.head[1] * s, s);
};

// a label pill: springs in on the word it echoes (a marimba tag lands on the same frame)
const pill = (x, str, px, py, k, o = {}) =>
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
const dust = (x, t, cx, cy, w, h, n, seed, color = "#ffe9c4") => {
  for (let i = 0; i < n; i++) {
    const px = cx - w / 2 + ((((rnd(i, seed) * w + t * 14 * (rnd(i, seed + 1) - 0.5)) % w) + w) % w);
    const py = cy - h / 2 + ((((rnd(i, seed + 2) * h - t * 10 * (0.3 + rnd(i, seed + 3))) % h) + h) % h);
    alpha(x, 0.2 + 0.45 * rnd(i, seed + 4), () => circle(x, px, py, 1.4 + rnd(i, seed + 5) * 2.4, color));
  }
};
const cone = (x, lx, ly, bw, by, op, color = "#ffe2a8") => {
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

// ── fossils (flat, one light idea each) ───────────────────────────────────────────────────────────────────────────
const jaw = (x, jx, jy, s, rot = 0, color = "#d9c7a1") =>
  at(x, jx, jy, rot, s, s, () => {
    path(x, "M -120 0 Q -126 -20 -100 -24 L 60 -24 Q 80 -26 92 -50 Q 100 -80 118 -84 Q 132 -82 128 -60 L 120 -10 Q 112 14 80 16 L -100 18 Q -122 16 -120 0 Z", color);
    for (let i = 0; i < 7; i++) path(x, `M ${-102 + i * 22} -23 q 2 -15 10 -15 q 8 0 10 15 Z`, "#efe3c6");
    alpha(x, 0.35, () => line(x, -96, 4, 70, 4, 4, "#8f7a56"));
  });
const tooth = (x, tx, ty, s, rot = 0, color = "#ece0c2") =>
  at(x, tx, ty, rot, s, s, () => {
    path(x, "M -16 -10 Q -18 -22 -8 -20 Q 0 -26 8 -20 Q 18 -22 16 -10 L 12 4 Q 10 18 4 20 L 2 6 L -2 6 L -4 20 Q -10 18 -12 4 Z", color);
  });
const bone = (x, bx, by, s, rot = 0, color = "#e6d6b0") =>
  at(x, bx, by, rot, s, s, () => {
    rect(x, -34, -6, 68, 12, color, 6);
    circle(x, -34, -7, 9, color);
    circle(x, -34, 7, 9, color);
    circle(x, 34, -7, 9, color);
    circle(x, 34, 7, 9, color);
  });
const vertebra = (x, vx, vy, s, rot = 0, color = "#e6d6b0") =>
  at(x, vx, vy, rot, s, s, () => {
    rect(x, -12, -10, 24, 20, color, 6);
    path(x, "M -6 -10 L 0 -30 L 6 -10 Z", color);
    rect(x, -26, -4, 52, 8, color, 4);
  });
const shell = (x, sx, sy, s, rot = 0, color = "#e6d6b0") =>
  at(x, sx, sy, rot, s, s, () => {
    circle(x, 0, 0, 16, color);
    x.strokeStyle = rgba("#6d5a40", 0.6);
    x.lineWidth = 2.5;
    x.beginPath();
    for (let a = 0; a < 5 * Math.PI; a += 0.2) {
      const r = 1.6 * a;
      a ? x.lineTo(Math.cos(a) * r, Math.sin(a) * r) : x.moveTo(0, 0);
    }
    x.stroke();
  });
const FOSSIL = [jaw, tooth, bone, vertebra, shell];

// ── mammals (flat silhouettes, ~140 units long, standing on y = 0) ──────────────────────────────────────────────
const beast = (x, kind, bx, by, s, color, flip = false) =>
  at(x, bx, by, 0, flip ? -s : s, s, () => {
    const leg = (lx, h, w = 11) => rect(x, lx - w / 2, -h, w, h, color, w / 2);
    if (kind === "palaeo") {
      // palaeothere: tapir-like, a short trunk
      leg(-34, 30); leg(-20, 28); leg(22, 28); leg(36, 30);
      ellipse(x, 0, -44, 50, 24, color);
      path(x, "M 36 -56 Q 58 -66 72 -54 L 84 -44 Q 88 -36 80 -36 L 66 -38 Q 56 -32 42 -34 Z", color);
      line(x, -48, -48, -56, -34, 6, color);
      path(x, "M 48 -60 L 52 -72 L 58 -60 Z", color);
    } else if (kind === "anoplo") {
      // anoplothere: long body, long heavy tail
      leg(-30, 24); leg(-18, 22); leg(24, 22); leg(36, 24);
      ellipse(x, 0, -36, 54, 18, color);
      path(x, "M -48 -40 Q -92 -44 -116 -18 Q -90 -30 -48 -28 Z", color);
      ellipse(x, 58, -42, 18, 12, color);
      path(x, "M 66 -46 L 82 -40 L 66 -36 Z", color);
    } else if (kind === "primate") {
      // a small early primate sitting up, a long curled tail
      path(x, "M -10 -6 Q -44 6 -44 -30 Q -44 -56 -28 -54", null, color, 6);
      ellipse(x, 0, -26, 16, 24, color);
      circle(x, 2, -58, 15, color);
      circle(x, -4, -60, 4.2, "#0d1118");
      circle(x, 8, -60, 4.2, "#0d1118");
      leg(-6, 8, 10); leg(8, 8, 10);
    } else if (kind === "rhino") {
      // an early hornless rhino: heavy body, a wedge head
      leg(-36, 32, 14); leg(-20, 30, 14); leg(22, 30, 14); leg(38, 32, 14);
      ellipse(x, 0, -48, 56, 28, color);
      path(x, "M 40 -64 Q 66 -70 84 -50 L 90 -40 Q 80 -34 66 -38 L 46 -40 Z", color);
      path(x, "M 50 -66 L 54 -78 L 60 -66 Z", color);
    } else if (kind === "entel") {
      // an entelodont: a hump and a huge head
      leg(-30, 30, 12); leg(-16, 28, 12); leg(20, 28, 12); leg(34, 30, 12);
      ellipse(x, -4, -46, 46, 24, color);
      ellipse(x, 18, -62, 22, 14, color);
      path(x, "M 38 -60 Q 70 -66 88 -48 Q 90 -36 80 -34 L 72 -38 L 70 -30 L 62 -36 L 40 -36 Z", color);
    } else {
      // a little rodent
      ellipse(x, 0, -14, 20, 13, color);
      circle(x, 18, -18, 10, color);
      circle(x, 14, -27, 5, color);
      path(x, "M -18 -10 Q -40 -4 -48 -16", null, color, 3);
      leg(-8, 6, 6); leg(8, 6, 6);
    }
  });

// ── geography: coarse coastlines (lon, lat pairs), drawn flat (equirectangular) or on a globe (orthographic) ────
const EURASIA = [-5.6,36.0,-6.3,36.8,-7.4,37.2,-8.9,37.0,-8.8,38.5,-9.5,38.8,-8.9,40.2,-8.8,42.0,-9.3,43.0,-7.9,43.8,-5.8,43.6,-3.8,43.5,-1.8,43.4,-1.3,44.5,-1.2,46.0,-2.2,47.1,-4.7,48.0,-4.7,48.6,-3.0,48.8,-1.6,48.7,-1.9,49.7,-1.2,49.6,0.2,49.5,1.6,50.4,1.6,50.9,3.2,51.3,4.0,51.9,4.7,52.9,6.0,53.4,7.2,53.6,8.6,53.9,8.9,54.9,8.2,55.6,8.1,56.5,8.6,57.1,10.5,57.7,10.5,56.5,10.0,55.6,9.8,54.8,10.9,54.4,11.5,54.1,13.0,54.4,14.2,53.9,16.0,54.3,18.6,54.5,19.9,54.9,21.1,55.7,21.0,56.8,22.0,57.6,23.5,57.2,24.1,57.1,24.4,58.3,23.5,59.2,25.0,59.6,28.0,59.5,30.2,59.9,28.8,60.5,26.9,60.4,25.0,60.2,22.9,59.8,21.4,60.7,21.4,61.8,21.0,62.8,22.3,63.8,24.5,64.9,25.4,65.4,24.6,65.8,22.3,65.8,21.3,64.8,19.8,63.6,18.0,62.6,17.3,61.6,17.2,60.7,18.7,60.1,18.9,59.3,17.0,58.5,16.6,57.3,16.0,56.2,14.4,55.6,13.0,55.4,12.6,56.2,11.9,57.4,11.2,58.9,10.5,59.4,9.5,58.9,8.0,58.1,6.6,58.1,5.6,58.8,5.0,60.0,5.0,61.6,5.7,62.6,8.5,63.5,10.0,64.5,12.4,66.0,14.0,67.5,15.5,68.6,17.5,69.4,19.0,70.0,21.5,70.3,24.0,71.0,27.0,71.0,29.5,70.5,31.0,70.0,33.0,69.3,36.0,69.0,41.0,67.0,44.0,68.5,50.0,68.0,54.0,68.6,60.0,69.5,66.0,69.5,70.0,73.0,80.0,73.5,95.0,76.0,110.0,77.0,130.0,71.0,150.0,71.0,170.0,69.5,180.0,68.0,180.0,65.0,175.0,64.5,165.0,60.0,163.0,56.0,156.0,51.0,156.0,57.5,151.0,59.5,143.0,59.3,137.0,54.0,141.0,52.5,140.0,48.5,135.0,43.5,131.0,42.5,129.5,40.5,129.5,36.0,127.0,34.5,126.3,37.5,124.5,39.8,121.5,40.9,121.0,37.5,120.0,36.0,121.5,32.0,122.0,30.0,120.5,27.0,117.0,23.5,113.5,22.2,110.5,20.4,108.5,21.5,106.5,20.0,106.0,18.0,108.5,15.0,109.2,12.0,107.0,10.5,105.0,8.6,104.8,10.5,103.0,11.0,100.5,13.5,100.0,12.0,99.2,9.5,100.3,7.0,103.4,4.0,104.2,1.4,101.0,3.0,98.5,8.0,98.0,10.0,97.5,16.5,94.5,16.0,94.0,19.0,91.9,22.3,89.0,21.6,86.9,21.0,85.0,19.5,80.3,15.5,80.2,13.0,79.8,10.3,77.5,8.1,76.0,10.0,74.8,12.8,73.0,17.0,72.8,20.5,72.5,21.8,70.0,22.5,68.8,23.8,66.6,25.4,61.5,25.2,57.3,25.8,56.4,27.1,54.0,26.7,51.5,27.9,50.0,30.0,48.0,30.0,48.5,28.5,50.2,26.2,51.6,24.2,54.5,24.2,56.4,26.2,56.3,24.5,59.8,22.4,57.8,19.0,55.0,17.2,52.0,16.0,48.5,14.0,45.0,12.8,43.4,12.7,42.7,15.5,40.0,20.0,38.5,23.0,36.5,26.0,34.9,28.1,34.5,29.5,34.3,31.3,34.9,32.5,35.9,35.4,36.2,36.6,35.0,36.8,32.5,36.1,30.5,36.4,28.3,36.8,27.3,37.5,26.4,38.4,26.8,39.4,26.2,40.0,26.7,40.4,27.5,40.4,29.0,40.9,31.4,41.2,33.0,42.0,35.2,42.0,37.5,41.0,39.7,41.0,41.6,41.6,41.0,43.0,39.0,44.5,37.8,44.7,36.6,45.3,35.4,45.1,34.0,44.4,33.4,44.6,32.5,45.4,33.6,46.1,31.5,46.6,30.7,46.5,29.6,45.4,28.7,44.3,28.0,43.0,27.9,42.0,28.9,41.2,26.0,40.7,24.0,40.8,23.0,40.6,22.6,40.0,23.0,39.2,24.0,38.0,23.1,37.4,23.0,36.5,22.4,36.5,21.7,36.8,21.2,37.8,21.0,38.4,20.7,39.0,20.0,39.7,19.4,40.3,19.5,41.6,18.6,42.4,17.4,43.0,16.0,43.5,15.2,44.2,14.5,45.2,13.7,45.6,12.3,45.3,12.4,44.3,13.6,43.5,14.7,42.1,16.1,41.9,16.0,41.4,17.2,40.9,18.5,40.1,18.0,39.9,17.0,40.4,16.6,39.6,17.1,39.0,16.5,38.4,15.7,37.9,16.0,38.9,15.6,40.1,14.8,40.6,14.2,40.8,13.0,41.2,11.8,42.1,10.5,42.9,10.1,44.0,8.9,44.4,7.6,43.8,6.6,43.2,5.4,43.2,4.5,43.5,3.2,43.1,3.2,41.9,1.0,41.1,0.0,40.0,-0.3,39.4,0.2,38.7,-0.7,37.6,-2.1,36.7,-4.4,36.7];
const AFRICA = [-17.5,14.7,-16.9,21.0,-13.0,27.5,-9.8,29.8,-9.6,32.5,-6.8,34.0,-5.9,35.8,-2.0,35.1,1.0,36.5,3.0,36.8,7.0,37.0,10.0,37.3,11.0,36.8,10.4,35.0,11.0,33.5,15.0,32.4,19.0,30.3,20.0,32.0,22.0,32.9,25.0,31.7,29.0,30.9,32.3,31.3,34.2,31.2,34.3,27.8,32.6,29.9,35.0,24.0,37.3,21.0,37.5,18.5,39.5,15.5,43.3,12.6,44.5,10.4,51.2,11.8,51.0,10.4,48.0,5.0,43.0,0.0,40.0,-3.0,39.3,-6.5,40.5,-10.5,40.6,-15.0,35.5,-22.0,35.3,-24.0,32.6,-26.0,32.4,-28.8,30.0,-31.3,25.6,-34.0,20.0,-34.8,18.4,-34.0,17.9,-31.0,16.5,-28.6,15.0,-26.5,14.4,-22.5,11.8,-17.3,12.3,-13.0,13.4,-10.0,12.3,-6.0,9.0,-1.0,9.5,4.0,8.0,4.5,6.0,4.3,3.0,6.3,-1.0,5.0,-4.0,5.2,-7.5,4.4,-11.0,6.8,-13.2,8.5,-15.0,11.0,-16.7,12.5];
const NAMERICA = [-168.0,65.6,-162.0,70.3,-156.0,71.3,-141.0,69.6,-128.0,70.2,-110.0,68.5,-95.0,68.0,-90.0,66.0,-94.5,59.0,-92.0,57.0,-82.5,54.5,-79.5,51.5,-77.0,56.0,-78.0,62.0,-71.0,61.5,-64.5,60.3,-61.5,56.0,-56.0,52.0,-59.5,48.5,-64.5,47.0,-61.0,45.5,-66.0,44.5,-70.5,43.0,-70.0,41.8,-74.0,40.6,-75.5,38.0,-76.0,36.8,-75.5,35.2,-78.0,33.8,-81.0,31.8,-80.0,27.0,-80.4,25.2,-81.8,26.8,-82.8,28.0,-84.0,30.0,-88.0,30.4,-89.5,29.2,-94.0,29.6,-97.3,27.8,-97.5,24.0,-97.0,21.5,-96.0,19.0,-94.5,18.2,-91.0,18.6,-90.4,21.0,-87.0,21.5,-88.0,18.5,-88.5,15.8,-84.0,15.8,-83.5,11.0,-81.0,8.8,-77.5,8.5,-79.5,7.3,-82.0,8.2,-85.7,10.8,-87.5,13.0,-91.5,14.0,-94.5,16.0,-97.0,15.8,-101.5,17.5,-105.5,20.5,-105.2,22.8,-109.0,25.8,-112.0,29.0,-114.7,31.6,-117.0,32.5,-120.6,34.5,-122.5,37.7,-124.2,40.4,-124.0,46.2,-124.6,48.4,-127.0,50.5,-130.0,54.5,-135.0,57.0,-140.0,59.7,-146.0,60.8,-151.0,59.5,-154.0,57.5,-158.0,56.5,-163.0,55.0,-160.0,58.6,-165.0,60.5,-165.0,62.5,-164.5,63.2];
const SAMERICA = [-71.5,12.2,-63.0,10.7,-60.0,8.5,-57.0,6.0,-52.0,4.5,-50.0,1.8,-48.5,-1.0,-44.0,-2.5,-39.0,-3.5,-35.2,-5.5,-35.0,-9.0,-38.5,-13.0,-39.0,-17.5,-41.0,-22.0,-44.0,-23.0,-48.5,-26.0,-48.8,-28.5,-52.5,-32.5,-54.0,-34.6,-57.5,-35.0,-57.0,-38.0,-62.0,-39.0,-65.0,-42.0,-67.0,-46.0,-65.8,-47.8,-69.0,-51.5,-68.5,-52.5,-70.0,-54.8,-74.0,-52.5,-75.5,-48.0,-73.5,-43.0,-73.5,-37.0,-71.6,-33.0,-71.4,-28.0,-70.3,-18.5,-75.5,-15.0,-79.5,-7.5,-81.3,-4.5,-80.0,-1.0,-80.0,1.0,-78.8,1.8,-77.5,4.0,-77.4,7.0,-76.5,8.6,-75.5,10.5];
const ISLANDS = [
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
const LAND = [EURASIA, AFRICA, NAMERICA, SAMERICA, ...ISLANDS];
const CASPIAN = [47.5,45.5,49.0,46.6,51.5,46.9,53.0,46.0,51.5,44.5,52.5,42.0,54.0,40.5,53.8,37.5,51.0,36.8,49.0,37.5,49.5,40.5,48.0,42.0,47.5,43.5];
const ANTARCTICA = [-180,-78.0,-165,-78.5,-158,-77.0,-150,-76.0,-140,-75.0,-130,-74.0,-120,-73.5,-110,-74.0,-100,-73.0,-90,-72.5,-80,-73.0,-75,-71.0,-68,-69.5,-66,-67.0,-64,-65.0,-58,-63.3,-60,-64.8,-62,-66.5,-63,-69.0,-61,-72.0,-60,-74.5,-55,-76.5,-45,-78.0,-36,-77.5,-30,-76.0,-25,-74.0,-15,-72.5,-5,-70.5,5,-70.0,15,-70.0,25,-70.0,35,-69.0,45,-67.5,55,-66.5,65,-67.5,70,-71.0,75,-69.5,80,-67.5,90,-66.5,100,-66.0,110,-66.0,120,-66.5,130,-66.0,140,-66.5,150,-68.5,160,-70.0,165,-72.0,170,-71.5,168,-74.0,165,-77.5,170,-78.0,180,-78.0];

const fillPts = (x, pts, fill, stroke, w = 0) => {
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
// flat map: v = { lon, lat, k } (k px per degree of longitude; latitude stretched for mid-latitudes)
const flat = (lon, lat, v) => [960 + (lon - v.lon) * v.k, 540 - (lat - v.lat) * v.k * 1.6];
const flatPoly = (arr, v) => {
  const pts = [];
  for (let i = 0; i < arr.length; i += 2) pts.push(flat(arr[i], arr[i + 1], v));
  return pts;
};
const flatMap = (x, v, o = {}) => {
  rect(x, -200, -200, W + 400, H + 400, o.sea ?? "#0f2033");
  // graticule
  for (let lon = -40; lon <= 140; lon += 10) {
    const a = flat(lon, 80, v), b = flat(lon, 0, v);
    line(x, a[0], a[1], b[0], b[1], 1.5, rgba("#5a7aa0", 0.16), "butt");
  }
  for (let lat = 0; lat <= 80; lat += 10) {
    const a = flat(-40, lat, v), b = flat(140, lat, v);
    line(x, a[0], a[1], b[0], b[1], 1.5, rgba("#5a7aa0", 0.16), "butt");
  }
  LAND.forEach((p) => fillPts(x, flatPoly(p, v), o.land ?? "#2f4561", o.coast ?? "#5a7a9e", 2.5));
  fillPts(x, flatPoly(CASPIAN, v), o.sea ?? "#0f2033", o.coast ?? "#5a7a9e", 2.5);
};

// globe: orthographic; points behind the globe are pushed onto the limb
const ortho = (lon, lat, v) => {
  const l = lat * RAD, d = (lon - v.lon) * RAD, l0 = v.lat * RAD;
  return [
    Math.cos(l) * Math.sin(d),
    Math.cos(l0) * Math.sin(l) - Math.sin(l0) * Math.cos(l) * Math.cos(d),
    Math.sin(l0) * Math.sin(l) + Math.cos(l0) * Math.cos(l) * Math.cos(d),
  ];
};
const globePoly = (x, arr, gx, gy, R, v, fill, stroke, dLat = 0) => {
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
/** o: { sea, land, ant, trees, seaIce, shade } */
const globe = (x, gx, gy, R, v, o) => {
  glow(x, gx, gy, R * 1.25, o.atmo ?? "#6fb6ff", 0.22);
  x.save();
  x.beginPath();
  x.arc(gx, gy, R, 0, Math.PI * 2);
  x.clip();
  x.fillStyle = radGrad(x, gx - R * 0.3, gy - R * 0.35, R * 1.6, [[0, o.seaLight ?? "#3d7fc0"], [1, o.sea ?? "#0d2748"]]);
  x.fillRect(gx - R, gy - R, 2 * R, 2 * R);
  // graticule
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
  LAND.forEach((p) => globePoly(x, p, gx, gy, R, v, o.land, rgba("#0b1a2c", 0.35)));
  globePoly(x, CASPIAN, gx, gy, R, v, o.sea ?? "#0d2748");
  if (o.seaIce) globePoly(x, ANTARCTICA, gx, gy, R, v, rgba("#e9f4ff", 0.55 * o.seaIce), null, 6);
  globePoly(x, ANTARCTICA, gx, gy, R, v, o.ant, o.antEdge);
  if (o.trees)
    for (let i = 0; i < 70; i++) {
      const [px, py, z] = ortho(rnd(i, 51) * 360 - 180, -72 - rnd(i, 52) * 14, v);
      if (z > 0) at(x, gx + px * R, gy - py * R, 0, 1, 1, () => path(x, "M 0 -9 L 6 3 L -6 3 Z", o.trees));
    }
  // night side + sphere shading
  x.fillStyle = radGrad(x, gx - R * 0.35, gy - R * 0.4, R * 2.1, [[0, "rgba(255,255,255,0.10)"], [0.45, "rgba(0,0,0,0)"], [1, "rgba(0,4,12,0.75)"]]);
  x.fillRect(gx - R, gy - R, 2 * R, 2 * R);
  x.restore();
  x.strokeStyle = rgba(o.atmo ?? "#6fb6ff", 0.55);
  x.lineWidth = 3;
  x.beginPath();
  x.arc(gx, gy, R + 1, 0, Math.PI * 2);
  x.stroke();
};
const stars = (x, t, n = 90, seed = 7) => {
  for (let i = 0; i < n; i++) alpha(x, 0.25 + 0.5 * rnd(i, seed) * (0.7 + 0.3 * Math.sin(t * 2 + i)), () => circle(x, rnd(i, seed + 1) * W, rnd(i, seed + 2) * H, 0.8 + rnd(i, seed + 3) * 1.6, "#e8eeff"));
};

// ── the museum storeroom (S1, S3) ─────────────────────────────────────────────────────────────────────────────────
const cabinet = (x, cx, top, w, h, cols, rows, seed, skip = null) => {
  rect(x, cx - w / 2 - 16, top - 30, w + 32, h + 46, "#3e2d20", 6);
  rect(x, cx - w / 2 - 28, top - 50, w + 56, 26, "#5e4530", 4);
  const dw = w / cols, dh = h / rows;
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const X = cx - w / 2 + c * dw + 5, Y = top + r * dh + 5, dW = dw - 10, dH = dh - 10;
      if (skip && skip[0] === r && skip[1] === c) {
        rect(x, X, Y, dW, dH, "#120c08", 2);
        continue;
      }
      const k = rnd(r * 7 + c + seed, 3);
      rect(x, X, Y, dW, dH, k > 0.5 ? "#8c6945" : "#83613f", 3);
      rect(x, X, Y, dW, 4, "#a17c54", 2);
      rect(x, X + dW / 2 - dW * 0.17, Y + dH * 0.16, dW * 0.34, dH * 0.2, "#efe3c4", 2);
      line(x, X + dW / 2 - dW * 0.09, Y + dH * 0.66, X + dW / 2 + dW * 0.09, Y + dH * 0.66, Math.max(4, dH * 0.07), "#d6b066");
    }
};
const storeWall = (x) => {
  x.fillStyle = linGrad(x, 0, 0, 0, 1080, [[0, "#2c1f17"], [1, "#1a120d"]]);
  x.fillRect(-300, -200, 2520, 1500);
  rect(x, -300, 880, 2520, 400, "#2a1d14");
  for (let i = 0; i < 16; i++) rect(x, -300 + i * 170, 880, 3, 400, "#1d140e");
};
const hangingLamp = (x, lx, t, len = 320) => {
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

// ── S1 · the storeroom ───────────────────────────────────────────────────────────────────────────────────────────
const roomShot = (x, t) => {
  const u = t - S.room;
  const push = 1 + 0.03 * ramp(u, 0, 2, E.linear);
  layer(x, { blur: 7, cam: { cx: 960, cy: 540, s: 1.02 + 0.015 * ramp(u, 0, 2, E.linear) } }, (x) => {
    storeWall(x);
    [180, 640, 1280, 1740].forEach((cx, i) => cabinet(x, cx, 170, 380, 660, 3, 7, i * 13));
  });
  layer(x, { cam: { cx: 960, cy: 540, s: push } }, (x) => {
    const [lx, ly] = hangingLamp(x, 960, t, 300);
    cone(x, lx, ly, 1100, 900, 0.16);
    // the table: a trapezoid top with green baize
    path(x, "M 360 790 L 1560 790 L 1720 930 L 200 930 Z", "#6e5036");
    path(x, "M 430 798 L 1490 798 L 1620 912 L 300 912 Z", "#2d4a3a");
    rect(x, 200, 930, 1520, 30, "#4e3826");
    rect(x, 250, 960, 40, 160, "#3e2d20");
    rect(x, 1630, 960, 40, 160, "#3e2d20");
    // on the baize: a jaw, teeth, a bone, a magnifier, the open ledger
    jaw(x, 820, 870, 0.9, -4);
    tooth(x, 640, 860, 1.1, 12);
    tooth(x, 690, 885, 1.0, -20);
    bone(x, 1020, 880, 1.0, 8);
    at(x, 560, 880, -30, 1, 1, () => {
      line(x, 0, 30, 0, 110, 14, "#3b2a1e");
      x.strokeStyle = "#c9a45c";
      x.lineWidth = 8;
      x.beginPath();
      x.arc(0, 0, 36, 0, Math.PI * 2);
      x.stroke();
      alpha(x, 0.25, () => circle(x, 0, 0, 32, "#dff0ff"));
    });
    path(x, "M 1190 820 L 1330 812 L 1340 900 L 1200 906 Z", "#efe3c4");
    path(x, "M 1330 812 L 1470 820 L 1480 906 L 1340 900 Z", "#f4ead0");
    for (let i = 0; i < 6; i++) {
      line(x, 1212, 834 + i * 11, 1316, 829 + i * 11, 2, rgba("#5a4632", 0.5));
      line(x, 1354, 829 + i * 11, 1458, 834 + i * 11, 2, rgba("#5a4632", 0.5));
    }
    dust(x, t, 960, 600, 700, 500, 40, 11);
  });
  layer(x, {}, (x) => pill(x, "EARLY 20TH CENTURY", 560, 170, ramp(t, 0.56, 0.86), { accent: GOLD, size: 40 }));
};

// ── S2 · Stehlin's portrait (photo) ──────────────────────────────────────────────────────────────────────────────
const portraitShot = (x, t) => {
  const u = t - S.portrait;
  const s = 1 + 0.035 * ramp(u, 0, 2.6, E.linear);
  layer(x, { cam: { cx: 960, cy: 540, s } }, (x) => {
    x.fillStyle = radGrad(x, 700, 420, 1300, [[0, "#3b2c2a"], [1, "#100b0b"]]);
    x.fillRect(-200, -200, W + 400, H + 400);
    for (let i = 0; i < 15; i++) alpha(x, 0.14, () => rect(x, -200 + i * 160, 0, 3, H, "#000"));
    glow(x, 700, 250, 560, "#ffd9a6", 0.22);
    const fh = 740, fw = (fh * 930) / 1500;
    const fx = 700 - fw / 2, fy = 552 - fh / 2;
    alpha(x, 0.55, () => rect(x, fx - 26 + 16, fy - 26 + 22, fw + 52, fh + 52, "#000", 6));
    rect(x, fx - 26, fy - 26, fw + 52, fh + 52, "#24180f", 6);
    rect(x, fx - 18, fy - 18, fw + 36, fh + 36, "#6b4a2e", 4);
    rect(x, fx - 6, fy - 6, fw + 12, fh + 12, "#150f0b", 2);
    photo(x, "stehlin", 0, 0, 930, 1500, fx, fy, fw, fh);
    alpha(x, 0.16, () => {
      x.fillStyle = linGrad(x, 0, fy, 0, fy + fh, [[0, "#ffdca8"], [1, "rgba(0,0,0,0)"]]);
      x.fillRect(fx, fy, fw, fh);
    });
    rect(x, 700 - 110, fy - 74, 220, 20, "#c9a45c", 10);
    rect(x, 700 - 6, fy - 56, 12, 30, "#8a6c36");
  });
  layer(x, {}, (x) => {
    pill(x, "SWISS PALEONTOLOGIST", 1340, 470, ramp(t, 2.31, 2.6), { accent: TEAL, size: 34 });
    pill(x, "HANS GEORG STEHLIN", 1340, 580, ramp(t, 3.2, 3.5), { accent: GOLD, size: 44 });
  });
};

// ── S3 · the drawer ──────────────────────────────────────────────────────────────────────────────────────────────
const DR = { cx: 780, top: 150, w: 900, h: 800, cols: 3, rows: 6, r: 2, c: 2 };
const drawerShot = (x, t) => {
  const u = t - S.drawer;
  const open = ramp(t, 4.72, 5.42, E.out);
  layer(x, { blur: 8, cam: { cx: 960, cy: 540, s: 1.02 } }, (x) => {
    storeWall(x);
    cabinet(x, 1820, 200, 420, 700, 3, 7, 5);
  });
  layer(x, { cam: { cx: 960, cy: 540, s: 1.0 + 0.03 * ramp(u, 0, 2.4, E.linear) } }, (x) => {
    const [lx, ly] = hangingLamp(x, 1080, t, 40);
    cone(x, lx, ly, 900, 900, 0.14);
    cabinet(x, DR.cx, DR.top, DR.w, DR.h, DR.cols, DR.rows, 2, [DR.r, DR.c]);
    // the open drawer: its tray seen from above, the front coming toward us
    const dw = DR.w / DR.cols, dh = DR.h / DR.rows;
    const X = DR.cx - DR.w / 2 + DR.c * dw + 5, Y = DR.top + DR.r * dh + 5, dW = dw - 10, dH = dh - 10;
    const g = 1 + 0.3 * open;
    const fx = X + dW / 2, fy = Y + dH / 2 + 110 * open;
    const fW = dW * g, fH = dH * g;
    const trayTop = Y + 6;
    path(x, `M ${X + 4} ${trayTop} L ${X + dW - 4} ${trayTop} L ${fx + fW / 2 - 8} ${fy - fH / 2 + 2} L ${fx - fW / 2 + 8} ${fy - fH / 2 + 2} Z`, "#2a221d");
    if (open > 0.05) {
      x.save();
      x.beginPath();
      x.moveTo(X + 4, trayTop);
      x.lineTo(X + dW - 4, trayTop);
      x.lineTo(fx + fW / 2 - 8, fy - fH / 2 + 2);
      x.lineTo(fx - fW / 2 + 8, fy - fH / 2 + 2);
      x.closePath();
      x.clip();
      jaw(x, fx - 20, fy - fH / 2 - 26, 0.5, 6);
      tooth(x, fx + 92, fy - fH / 2 - 30, 0.8, -15);
      tooth(x, fx - 110, fy - fH / 2 - 24, 0.7, 25);
      x.restore();
    }
    rect(x, fx - fW / 2, fy - fH / 2, fW, fH, "#93704b", 3);
    rect(x, fx - fW / 2, fy - fH / 2, fW, 5, "#b08a5e", 2);
    rect(x, fx - fW * 0.17, fy - fH / 2 + fH * 0.16, fW * 0.34, fH * 0.2, "#efe3c4", 2);
    const hx = fx, hy = fy - fH / 2 + fH * 0.66;
    line(x, hx - fW * 0.09, hy, hx + fW * 0.09, hy, 8, "#e0bd70");
    // Stehlin, faceless, pulling the drawer
    const FX = 1300, FY = 1010, s = 1.0, lean = -7;
    const j = joints(lean, 0);
    const armL = armIK(hx - FX - j.shL[0], hy - FY - j.shL[1], -1);
    scholar(x, { x: FX, y: FY, s, look: -0.45, pose: { lean, armL, armR: [12, 18], legL: [-6, 4], legR: [6, 0] }, rim: WARM });
    dust(x, t, 1000, 520, 700, 600, 34, 23);
  });
};

// ── S4 · the Palaeotherium skeleton (photo) under a moving lamp ─────────────────────────────────────────────────
const fossilShot = (x, t) => {
  const u = t - S.fossil;
  // a slow drift across the neck, ribs and spine (source window 1500×750 → 1380×690)
  const k0 = ramp(u, 0, 2.1, E.linear);
  layer(x, {}, (x) => {
    rect(x, 0, 0, W, H, "#0b0908");
    photo(x, "fossil", lerp(150, 330, k0), lerp(330, 430, k0), lerp(1500, 1380, k0), lerp(750, 690, k0), 0, 60, 1920, 960);
  });
  layer(x, {}, (x) => {
    const k = ramp(u, 0, 1.9, E.inOut);
    const lx = lerp(620, 1080, k), ly = lerp(400, 600, k);
    x.fillStyle = radGrad(x, lx, ly, 1150, [[0, "rgba(255,226,170,0)"], [0.32, "rgba(12,9,6,0.12)"], [1, "rgba(6,4,3,0.85)"]]);
    x.fillRect(0, 0, W, H);
    glow(x, lx, ly, 360, "#ffd9a0", 0.1);
  });
};

// ── S5 · the fossil record: rock layers, a gold line on "point" ─────────────────────────────────────────────────
const STRATA = ["#4e3d30", "#5f4b39", "#6e5641", "#7d6448", "#8a6f4e", "#9b7f58", "#8f7452", "#a3845c", "#b39467", "#c4a574"];
const yB = (i, X) => 1120 - i * 108 + 12 * Math.sin(X * 0.004 + i * 1.7) + 7 * Math.sin(X * 0.011 + i * 2.3);
const POINT = 5;
const strataShot = (x, t) => {
  const u = t - S.strata;
  const cam = { cx: 960, cy: lerp(570, 535, ramp(u, 0, 2.95, E.linear)), s: 1.0 + 0.03 * ramp(u, 0, 2.95, E.linear) };
  layer(x, { cam }, (x) => {
    rect(x, -300, -300, 2520, 1700, "#d8c39a");
    for (let i = 0; i < STRATA.length; i++) {
      x.beginPath();
      for (let X = -300; X <= 2220; X += 40) x.lineTo(X, yB(i, X));
      for (let X = 2220; X >= -300; X -= 40) x.lineTo(X, yB(i + 1, X));
      x.closePath();
      x.fillStyle = STRATA[i];
      x.fill();
      alpha(x, 0.18, () => {
        for (let k = 0; k < 18; k++) circle(x, rnd(i * 40 + k, 2) * 2400 - 250, yB(i, 960) - 20 - rnd(i * 40 + k, 3) * 70, 3 + rnd(i * 40 + k, 4) * 5, "#2b2018");
      });
    }
    // fossils: the old fauna below the point, a different one above it
    for (let i = 0; i < 46; i++) {
      const band = Math.floor(rnd(i, 61) * (STRATA.length - 1));
      const X = rnd(i, 62) * 2000 - 40;
      const Y = (yB(band, X) + yB(band + 1, X)) / 2 + (rnd(i, 63) - 0.5) * 40;
      const below = band < POINT;
      const kind = below ? FOSSIL[i % 5] : FOSSIL[(i % 2) * 2 + 1];
      alpha(x, below ? 0.9 : 0.75, () => kind(x, X, Y, below ? 0.42 + rnd(i, 64) * 0.25 : 0.32 + rnd(i, 64) * 0.2, rnd(i, 65) * 60 - 30, below ? "#ecdcb6" : "#cfe0e6"));
    }
    // the lens of a careful eye, sweeping the record
    const lk = ramp(t, S.strata + 0.1, 10.4, E.inOut);
    const lx = lerp(260, 1240, lk), ly = yB(POINT, 1240) - 10 + Math.sin(lk * Math.PI) * -90;
    alpha(x, 1 - ramp(t, 10.5, 10.8), () => {
      alpha(x, 0.18, () => circle(x, lx, ly, 92, "#fff4dc"));
      x.strokeStyle = "#2b2018";
      x.lineWidth = 14;
      x.beginPath();
      x.arc(lx, ly, 96, 0, Math.PI * 2);
      x.stroke();
      line(x, lx + 68, ly + 68, lx + 170, ly + 170, 22, "#2b2018");
    });
    // the point: a gold line drawn along one boundary
    const k = ramp(t, 10.46, 11.15, E.inOut);
    if (k > 0) {
      const pts = [];
      for (let X = -300; X <= -300 + 2520 * k; X += 20) pts.push([X, yB(POINT, X)]);
      x.save();
      x.shadowColor = "#ff9a3c";
      x.shadowBlur = 24;
      poly(x, pts, 10, "#ffd27a");
      x.restore();
      poly(x, pts, 4, "#fff3d0");
    }
  });
  layer(x, {}, (x) => pill(x, "FOSSIL RECORD", 330, 150, ramp(t, 11.06, 11.36), { accent: GOLD, size: 34 }));
};

// ── S6 / S7 · Europe, then Asia ──────────────────────────────────────────────────────────────────────────────────
const NATIVES = [[2.3, 48.8, "palaeo"], [-1.6, 52.4, "anoplo"], [8.0, 46.7, "primate"], [12.0, 50.5, "palaeo"], [-4.0, 40.6, "anoplo"], [1.6, 44.4, "primate"], [17.5, 47.5, "anoplo"]];
const NEWCOMERS = ["rhino", "entel", "rodent", "rhino", "entel", "rodent", "rhino"];
const NATIVE_C = "#ecdcb6";
const NEW_C = "#7fd8c9";
const vanishFx = (x, px, py, k, s) => {
  for (let i = 0; i < 9; i++) {
    const a = rnd(i, 81) * Math.PI * 2;
    const d = k * (30 + rnd(i, 82) * 50) * s;
    alpha(x, (1 - k) * 0.9, () => circle(x, px + Math.cos(a) * d, py - 26 * s + Math.sin(a) * d * 0.7, 3 * s, NATIVE_C));
  }
};
const europeShot = (x, t) => {
  const u = t - S.europe;
  const v = { lon: 6, lat: 49, k: 19 * (1 + 0.03 * ramp(u, 0, 3.1, E.linear)) };
  layer(x, {}, (x) => {
    flatMap(x, v);
    NATIVES.forEach(([lon, lat, kind], i) => {
      const [px, py] = flat(lon, lat, v);
      const tv = 13.74 + i * 0.09;
      const k = ramp(t, tv, tv + 0.3, E.out);
      const s = 0.78 * (1 + 0.15 * Math.sin(Math.min(1, k * 1.6) * Math.PI)) * (1 - k);
      alpha(x, 0.5 * (1 - k), () => ellipse(x, px, py + 2, 34, 8, "#000"));
      if (k < 1) beast(x, kind, px, py + Math.sin(t * 3 + i) * 2, s, NATIVE_C, i % 2 === 1);
      if (k > 0 && k < 1) vanishFx(x, px, py, k, 1.1);
    });
  });
  layer(x, {}, (x) => pill(x, "EUROPE", 1460, 230, ramp(t, 12.4, 12.7), { accent: GOLD, size: 40 }));
};
const ORIGIN = [86, 46];
const arc = (a, b, v, k) => {
  const pa = flat(a[0], a[1], v), pb = flat(b[0], b[1], v);
  const c = [(pa[0] + pb[0]) / 2, Math.min(pa[1], pb[1]) - 260];
  const q = (s) => [(1 - s) * (1 - s) * pa[0] + 2 * (1 - s) * s * c[0] + s * s * pb[0], (1 - s) * (1 - s) * pa[1] + 2 * (1 - s) * s * c[1] + s * s * pb[1]];
  return q(k);
};
const asiaShot = (x, t) => {
  const u = t - S.asia;
  const v = { lon: lerp(36, 42, ramp(u, 0, 3.25, E.linear)), lat: 47, k: 10.5 };
  layer(x, {}, (x) => {
    flatMap(x, v);
    // the empty places in Europe
    NATIVES.forEach(([lon, lat]) => {
      const [px, py] = flat(lon, lat, v);
      x.save();
      x.setLineDash([5, 6]);
      x.strokeStyle = rgba(NATIVE_C, 0.45);
      x.lineWidth = 2.5;
      x.beginPath();
      x.arc(px, py - 12, 16, 0, Math.PI * 2);
      x.stroke();
      x.restore();
    });
    // the route from Asia
    const dk = ramp(t, 15.9, 16.7, E.inOut);
    if (dk > 0) {
      const pts = [];
      for (let i = 0; i <= 40; i++) pts.push(arc(ORIGIN, [6, 48], v, (i / 40) * dk));
      x.save();
      x.shadowColor = NEW_C;
      x.shadowBlur = 16;
      x.setLineDash([4, 14]);
      poly(x, pts, 8, "#c9fff4");
      x.restore();
    }
    const [ox, oy] = flat(ORIGIN[0], ORIGIN[1], v);
    glow(x, ox, oy, 120, NEW_C, 0.35 * ramp(t, 15.6, 16.0));
    // the newcomers travel the arc and settle in
    NATIVES.forEach(([lon, lat], i) => {
      const k = ramp(t, 16.25 + i * 0.16, 17.25 + i * 0.16, E.inOut);
      if (k <= 0) return;
      const [px, py] = arc(ORIGIN, [lon, lat], v, k);
      const hop = Math.abs(Math.sin(k * Math.PI * 4)) * 8 * (1 - k);
      alpha(x, clamp(k * 5), () => beast(x, NEWCOMERS[i], px, py - hop, 0.42, NEW_C, true));
    });
  });
  layer(x, {}, (x) => {
    const [ox, oy] = flat(ORIGIN[0], ORIGIN[1], { lon: lerp(36, 42, ramp(u, 0, 3.25, E.linear)), lat: 47, k: 10.5 });
    pill(x, "ASIA", ox, oy - 90, ramp(t, 17.52, 17.82), { accent: TEAL, size: 40 });
  });
};

// ── S8 · the tip of something enormous (the big move) ───────────────────────────────────────────────────────────
const SEA = 620;
const TIP = "M 872 620 L 902 566 L 934 548 L 958 500 L 986 478 L 1010 512 L 1042 530 L 1062 572 L 1086 620 Z";
const UNDER = "M 872 620 L 790 660 L 690 760 L 600 900 L 540 1080 L 500 1280 L 530 1480 L 620 1660 L 760 1800 L 940 1880 L 1120 1850 L 1280 1740 L 1390 1560 L 1440 1340 L 1430 1110 L 1370 900 L 1250 740 L 1140 660 L 1086 620 Z";
const bergShot = (x, t) => {
  const cy = track(t, [[S.berg, 540], [21.3, 556, E.linear], [22.75, 1250, E.inOut], [S.planet, 1270, E.linear]]);
  const s = track(t, [[S.berg, 1.0], [21.3, 1.05, E.linear], [22.75, 0.47, E.inOut], [S.planet, 0.455, E.linear]]);
  layer(x, { cam: { cx: 960, cy, s } }, (x) => {
    x.fillStyle = linGrad(x, 0, -900, 0, SEA, [[0, "#1b2a52"], [0.62, "#7480ab"], [1, "#f3c7a1"]]);
    x.fillRect(-1500, -1200, 4920, SEA + 1200);
    glow(x, 1460, SEA - 20, 460, "#ffd7a0", 0.55);
    // far bergs on the horizon
    alpha(x, 0.6, () => {
      path(x, "M 180 620 L 220 596 L 270 590 L 300 620 Z", "#dfe6f5");
      path(x, "M 1560 620 L 1600 600 L 1660 604 L 1700 620 Z", "#dfe6f5");
    });
    // under the water
    x.fillStyle = linGrad(x, 0, SEA, 0, 2300, [[0, "#2c6386"], [0.22, "#173d60"], [1, "#040a16"]]);
    x.fillRect(-1500, SEA, 4920, 2400);
    for (let i = 0; i < 9; i++) {
      const rx = -200 + i * 300 + Math.sin(t * 0.6 + i) * 30;
      alpha(x, 0.05, () => path(x, `M ${rx} ${SEA} L ${rx + 120} ${SEA} L ${rx + 520} 2200 L ${rx + 260} 2200 Z`, "#cfefff"));
    }
    alpha(x, 0.94, () => path(x, UNDER, "#8fc6de"));
    alpha(x, 0.5, () => path(x, "M 872 620 L 790 660 L 690 760 L 600 900 L 540 1080 L 500 1280 L 700 1100 L 820 820 Z", "#c4e6f2"));
    alpha(x, 0.35, () => path(x, "M 1086 620 L 1140 660 L 1250 740 L 1370 900 L 1430 1110 L 1440 1340 L 1300 1200 L 1180 880 Z", "#3d7d9e"));
    alpha(x, 0.3, () => path(x, "M 530 1480 L 620 1660 L 760 1800 L 940 1880 L 1120 1850 L 1000 1640 L 760 1560 Z", "#3d7d9e"));
    for (let i = 0; i < 26; i++) {
      const bx = 500 + rnd(i, 71) * 1000;
      const by = 2100 - ((t * (40 + rnd(i, 72) * 60) + rnd(i, 73) * 1500) % 1500);
      alpha(x, 0.35, () => circle(x, bx + Math.sin(t * 2 + i) * 6, by, 3 + rnd(i, 74) * 5, "#d8f3ff"));
    }
    // the tip, above the water
    path(x, TIP, "#f4fbff");
    alpha(x, 0.6, () => path(x, "M 986 478 L 1010 512 L 1042 530 L 1062 572 L 1086 620 L 1000 620 L 990 540 Z", "#bcd6ea"));
    // the waterline
    for (let i = 0; i < 26; i++) {
      const wx = -1500 + i * 190 + ((t * 30) % 190);
      alpha(x, 0.5, () => line(x, wx, SEA + 2 + Math.sin(t * 2 + i) * 2, wx + 110, SEA + 2 + Math.sin(t * 2 + i) * 2, 3, "#e9f6ff"));
    }
    alpha(x, 0.35, () => rect(x, -1500, SEA - 2, 4920, 5, "#ffffff"));
    // a tiny Stehlin on the tip, lantern in hand
    glow(x, 1000, 450, 60, "#ffd28a", 0.7 + 0.1 * Math.sin(t * 6));
    scholar(x, { x: 988, y: 482, s: 0.075, pose: { armR: [40, 10] }, rim: { color: "#ffd9a6", width: 3, dx: 2, dy: -2 } });
    circle(x, 1004, 452, 3, "#ffe7b0");
    pill(x, "THE TIP", 986, 380, ramp(t, 21.17, 21.45), { accent: GOLD, size: 30 });
  });
};

// ── S9 · the planet ──────────────────────────────────────────────────────────────────────────────────────────────
const MARKS = [[-103, 43.5, 23.85], [-89, 30.5, 24.1], [2.3, 48.8, 24.35], [30.6, 29.4, 24.6], [39.5, -9, 24.85], [104, 45, 26.15]];
const planetShot = (x, t) => {
  const u = t - S.planet;
  layer(x, {}, (x) => {
    voidBg(x, "#1a2540", 960, 560);
    stars(x, t);
  });
  const v = { lon: lerp(-58, 42, ramp(u, 0, 3.33, E.linear)), lat: 16 };
  const R = 372;
  layer(x, { cam: { cx: 960, cy: 560, s: 1 + 0.03 * ramp(u, 0, 3.33, E.linear) } }, (x) => {
    globe(x, 960, 570, R, v, { sea: "#0d2748", seaLight: "#2f6fae", land: "#5d955c", ant: "#e6f0fa" });
    MARKS.forEach(([lon, lat, tm], i) => {
      const [px, py, z] = ortho(lon, lat, v);
      const k = ramp(t, tm, tm + 0.25, E.out);
      if (k <= 0 || z < 0.08) return;
      const mx = 960 + px * R, my = 570 - py * R;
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
    });
  });
  layer(x, {}, (x) => pill(x, "EXTINCTION", 960, 135, ramp(t, 23.69, 23.99), { accent: "#d23b45", size: 40 }));
};

// ── S10 · greenhouse → ice house ─────────────────────────────────────────────────────────────────────────────────
const thermometer = (x, px, py, level, color) =>
  at(x, px, py, 0, 1, 1, () => {
    rect(x, -28, -320, 56, 352, rgba("#0b0f16", 0.6), 28);
    rect(x, -13, -300, 26, 312, "#e9eef5", 13);
    circle(x, 0, 22, 36, "#e9eef5");
    const top = lerp(-40, -286, level);
    rect(x, -7, top, 14, 20 - top, color, 7);
    circle(x, 0, 22, 27, color);
    for (let i = 0; i < 8; i++) line(x, 16, -60 - i * 30, 26, -60 - i * 30, 3, rgba("#0b0f16", 0.5), "butt");
  });
const flipShot = (x, t) => {
  const u = t - S.flip;
  const fk = ramp(t, 29.86, 30.42, E.linear);
  const icy = fk >= 0.5;
  const sx = Math.max(0.02, Math.abs(Math.cos(fk * Math.PI)));
  const cold = ramp(t, 30.0, 30.6, E.inOut);
  const v = { lon: lerp(-10, 22, ramp(u, 0, 4.25, E.linear)), lat: -57 };
  layer(x, {}, (x) => {
    voidBg(x, icy ? "#16284a" : "#2b2a3a", 900, 560);
    stars(x, t, 70, 9);
    if (!icy) glow(x, 900, 560, 700, "#ff9a5a", 0.12);
  });
  layer(x, { cam: { cx: 960, cy: 540, s: 1 + 0.025 * ramp(u, 0, 4.25, E.linear) } }, (x) =>
    at(x, 880, 560, 0, sx, 1, () =>
      globe(x, 0, 0, 392, v, icy
        ? { sea: "#0b2244", seaLight: "#24578f", land: "#4f7a64", ant: "#f2f8ff", antEdge: "#bcd6ea", seaIce: 1, atmo: "#9fd0ff" }
        : { sea: "#13506a", seaLight: "#3a93a8", land: "#6c9a4e", ant: "#4f9a46", trees: "#2b6630", atmo: "#ffc58a" })));
  layer(x, {}, (x) => {
    const mc = cold > 0.5 ? ICE : "#e0503a";
    thermometer(x, 1640, 700, lerp(0.86, 0.14, cold), mc);
    pill(x, "GREENHOUSE", 470, 220, ramp(t, 29.42, 29.72) * (1 - ramp(t, 30.25, 30.4)), { accent: "#e0703a", size: 40 });
    pill(x, "ICE HOUSE", 470, 220, ramp(t, 30.53, 30.83), { accent: ICE, size: 40 });
    if (icy)
      alpha(x, 0.35 * ramp(t, 30.4, 31.0), () => {
        x.fillStyle = radGrad(x, 960, 540, 1100, [[0.55, "rgba(230,245,255,0)"], [1, "rgba(230,245,255,0.9)"]]);
        x.fillRect(0, 0, W, H);
      });
  });
};

// ── S11 · the ice sheet buries Antarctica ────────────────────────────────────────────────────────────────────────
const SL = 860;
const ground = (X) => SL - Math.max(0, 300 * Math.exp(-Math.pow((X - 760) / 170, 2)) + 230 * Math.exp(-Math.pow((X - 1180) / 150, 2)) + 150 * Math.exp(-Math.pow((X - 1480) / 140, 2)) + 120 * Math.exp(-Math.pow((X - 420) / 160, 2)) + 60 * Math.sin(X * 0.02) * Math.exp(-Math.pow((X - 960) / 500, 2)) + 40) * (X > 180 && X < 1740 ? 1 : 0);
const domeTop = (X, k) => SL - k * 560 * Math.sqrt(Math.max(0, 1 - Math.pow((X - 960) / 790, 2)));
const buriedShot = (x, t) => {
  const u = t - S.buried;
  const k = ramp(t, 31.4, 33.75, E.inOut);
  layer(x, { cam: { cx: 960, cy: 540, s: 1.0 + 0.03 * ramp(u, 0, 3.05, E.linear) } }, (x) => {
    x.fillStyle = linGrad(x, 0, -200, 0, SL, [[0, "#3e5f8c"], [1, "#c9dcef"]]);
    x.fillRect(-300, -300, 2520, SL + 300);
    x.fillStyle = linGrad(x, 0, SL, 0, 1300, [[0, "#2b5b80"], [1, "#0d2440"]]);
    x.fillRect(-300, SL, 2520, 600);
    // bedrock, cut away
    x.beginPath();
    x.moveTo(-300, SL + 40);
    for (let X = -300; X <= 2220; X += 10) x.lineTo(X, X > 180 && X < 1740 ? ground(X) : SL + 40);
    x.lineTo(2220, 1300);
    x.lineTo(-300, 1300);
    x.closePath();
    x.fillStyle = "#6b5a4a";
    x.fill();
    for (let i = 0; i < 5; i++) alpha(x, 0.25, () => line(x, 180, SL + 20 + i * 36, 1740, SL + 30 + i * 36, 4, "#4a3e33"));
    // the green land before: trees and grass
    for (let X = 200; X < 1720; X += 12) alpha(x, 0.9, () => line(x, X, ground(X) + 2, X, ground(X) - 6, 6, "#5f9a4c"));
    for (let i = 0; i < 26; i++) {
      const X = 230 + rnd(i, 91) * 1460;
      const gy = ground(X);
      const h = 34 + rnd(i, 92) * 30;
      line(x, X, gy, X, gy - h * 0.5, 6, "#4b3a2a");
      circle(x, X, gy - h * 0.7, h * 0.36, i % 3 ? "#3f7f3e" : "#4f9a46");
    }
    // the ice sheet, rising layer on layer (with the nunataks that still poke through early on)
    if (k > 0) {
      x.beginPath();
      for (let X = 180; X <= 1740; X += 8) x.lineTo(X, Math.min(domeTop(X, k), ground(X)));
      for (let X = 1740; X >= 180; X -= 8) x.lineTo(X, ground(X));
      x.closePath();
      x.fillStyle = linGrad(x, 0, SL - 560 * k, 0, SL, [[0, "#f4faff"], [1, "#b9d7ea"]]);
      x.fill();
      for (let L = 1; L < 7; L++) {
        const kk = (k * L) / 7;
        const pts = [];
        for (let X = 180; X <= 1740; X += 12) if (domeTop(X, kk) < ground(X)) pts.push([X, domeTop(X, kk)]);
        if (pts.length > 1) alpha(x, 0.35, () => poly(x, pts, 2.5, "#8fb8d4"));
      }
    }
    // snow
    for (let i = 0; i < 90; i++) {
      const sx = ((rnd(i, 95) * 2200 + Math.sin(t + i) * 20) % 2200) - 140;
      const sy = ((rnd(i, 96) * 1100 + t * (60 + rnd(i, 97) * 50)) % 1100) - 100;
      alpha(x, 0.7, () => circle(x, sx, sy, 2 + rnd(i, 98) * 2.5, "#ffffff"));
    }
  });
  layer(x, {}, (x) => pill(x, "ANTARCTICA", 960, 150, ramp(t, 32.01, 32.31), { accent: ICE, size: 40 }));
};

// ── S12 · the ice sheet today (photo) ────────────────────────────────────────────────────────────────────────────
const todayShot = (x, t) => {
  const u = t - S.today;
  const s = 1.0 + 0.045 * ramp(u, 0, 1.63, E.linear);
  layer(x, { cam: { cx: 960, cy: 540, s } }, (x) => photo(x, "ice", 0, 430, 2200, 1100, -40, 30, 2000, 1000));
  layer(x, {}, (x) => pill(x, "TODAY", 960, 190, ramp(t, 35.19, 35.45), { accent: GOLD, size: 40 }));
};

// ── S13 · you, on the couch ─────────────────────────────────────────────────────────────────────────────────────
const TREX = (x, tx, ty, s, color, rot = 0) =>
  at(x, tx, ty, rot, s, s, () => {
    path(x, "M -40 -64 Q -110 -66 -170 -34 Q -110 -44 -40 -40 Z", color);
    at(x, 0, -60, -14, 1, 1, () => ellipse(x, 0, 0, 64, 36, color));
    path(x, "M 34 -84 Q 52 -116 78 -124 L 124 -124 Q 136 -120 136 -108 L 136 -102 L 110 -100 L 132 -92 Q 130 -82 118 -82 L 80 -82 Q 64 -68 50 -48 Z", color);
    poly(x, [[10, -36], [24, -10], [8, 0]], 20, color);
    poly(x, [[-18, -36], [-24, -10], [-36, 0]], 18, color);
    poly(x, [[54, -62], [70, -48]], 7, color);
  });
const bubble = (x, bx, by, w, h, k, fn) =>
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
const couchShot = (x, t) => {
  const u = t - S.couch;
  const look = t > 37.75;
  layer(x, { blur: 7, cam: { cx: 960, cy: 540, s: 1.02 } }, (x) => {
    x.fillStyle = linGrad(x, 0, 0, 0, 1080, [[0, "#2f2840"], [1, "#1c1726"]]);
    x.fillRect(-200, -200, W + 400, H + 400);
    x.fillStyle = linGrad(x, 0, 180, 0, 640, [[0, "#14213f"], [1, "#2a3c66"]]);
    x.fillRect(210, 180, 420, 460);
    for (let i = 0; i < 14; i++) circle(x, 230 + rnd(i, 7) * 380, 200 + rnd(i, 8) * 260, 2, "#e8eeff");
    rect(x, 200, 170, 440, 20, "#4a3f5c");
    rect(x, 200, 640, 440, 22, "#4a3f5c");
    rect(x, 410, 180, 14, 460, "#4a3f5c");
    rect(x, 1560, 330, 16, 560, "#3a3046");
    path(x, "M 1490 330 L 1646 330 L 1610 250 L 1526 250 Z", "#e8c98a");
    glow(x, 1568, 300, 420, "#ffd9a0", 0.35);
    rect(x, -200, 890, W + 400, 300, "#2a2232");
  });
  layer(x, { cam: { cx: 960, cy: 540, s: 1.0 + 0.025 * ramp(u, 0, 2.9, E.linear) } }, (x) => {
    // the sofa
    rect(x, 520, 560, 760, 250, "#5b4f7a", 40);
    rect(x, 470, 700, 120, 220, "#4d4268", 36);
    rect(x, 1210, 700, 120, 220, "#4d4268", 36);
    rect(x, 560, 760, 680, 130, "#665a88", 26);
    // you, scrolling — then looking up at the "?"
    const FX = 900, FY = 960, s = 0.72, lean = -4;
    const j = joints(lean, 0);
    const phone = [j.head[0] + 100, j.head[1] + 205];
    const pose = { lean, legL: [78, 88], legR: [86, 96], armR: armIK(phone[0] - j.shR[0], phone[1] - j.shR[1], -1), armL: [-14, 70] };
    hero(x, {
      x: FX, y: FY, s, pose, rim: { color: "#cfd8ff", width: 3, dx: -3, dy: -3 },
      holdR: { kind: "phone", screen: "#9fd3ff", glow: true, size: 1.5, angle: -20 },
      face: look ? { eyes: "wide", mouth: "o", look: 0.4, up: 0.7, brows: false } : { eyes: "dot", mouth: "flat", look: 0.3, up: -0.5, blink: t > 36.9 && t < 37.0 ? 1 : 0 },
    });
    glow(x, FX + phone[0] * s, FY + phone[1] * s - 20, 120, "#9fd3ff", 0.25);
    // what you know: a T. rex
    const b1 = ramp(t, 36.2, 36.45);
    bubble(x, 1300, 300, 330, 220, b1, () => TREX(x, -10, 70, 0.95, "#3a3348"));
    alpha(x, b1, () => {
      circle(x, 1110, 470, 18, "#f6efe2");
      circle(x, 1050, 520, 11, "#f6efe2");
    });
    // what you don't: this one
    const b2 = ramp(t, 37.8, 38.05);
    bubble(x, 1560, 520, 170, 150, b2, () => text(x, "?", 0, 34, { size: 100, fill: "#3a3348", align: "center" }));
  });
};

// ── S14 · the timeline ──────────────────────────────────────────────────────────────────────────────────────────
const MA = (ma) => 2600 - ma * 36;
const timelineShot = (x, t) => {
  const cx = track(t, [[S.timeline, 1400], [39.95, 1360, E.linear], [40.85, 640, E.inOut], [S.tree, 610, E.linear]]);
  const s = track(t, [[S.timeline, 1.0], [39.95, 1.02, E.linear], [40.85, 0.92, E.inOut], [S.tree, 0.93, E.linear]]);
  layer(x, {}, (x) => {
    voidBg(x, "#1d2740", 960, 600);
    stars(x, t, 50, 13);
  });
  layer(x, { cam: { cx, cy: 560, s } }, (x) => {
    const Y = 660;
    line(x, -400, Y, 2900, Y, 6, "#dfd0a1", "butt");
    for (let m = 0; m <= 80; m++) {
      const X = MA(m);
      const L = m % 10 === 0 ? 34 : m % 5 === 0 ? 20 : 10;
      line(x, X, Y, X, Y + L, m % 5 ? 2 : 3, "#dfd0a1", "butt");
    }
    // this extinction: a gold post
    const ek = ramp(t, 39.28, 39.6, E.out);
    const ex = MA(34);
    if (ek > 0) {
      const top = Y - 260 * ek;
      glow(x, ex, top, 120, "#ff9a3c", 0.5 * ek);
      line(x, ex, Y, ex, top, 10, "#ffd27a");
      at(x, ex, top, 45, 1, 1, () => rect(x, -18, -18, 36, 36, "#ffe3a1", 4));
    }
    pill(x, "THIS EXTINCTION", ex, Y - 340, ramp(t, 39.28, 39.58), { accent: GOLD, size: 34 });
    // the end of the dinosaurs: the asteroid, the fall
    const dx = MA(66);
    const ak = ramp(t, 40.55, 41.0, E.in);
    const hit = t >= 41.0;
    if (!hit && ak > 0) {
      const axp = lerp(dx - 700, dx + 40, ak), ayp = lerp(-300, Y - 30, ak);
      for (let i = 0; i < 10; i++) alpha(x, 0.5 * (1 - i / 10), () => circle(x, axp - i * 24, ayp - i * 18, 22 - i * 1.6, "#ffb46a"));
      circle(x, axp, ayp, 20, "#6b5a4a");
    }
    if (hit) {
      const fl = Math.exp(-(t - 41.0) / 0.3);
      glow(x, dx + 40, Y - 20, 300, "#ffd9a0", 0.9 * fl);
      for (let i = 0; i < 8; i++) alpha(x, 0.35 * (1 - ramp(t, 41.0, 41.8)), () => circle(x, dx + 40 + (rnd(i, 3) - 0.5) * 200 * ramp(t, 41.0, 41.6), Y - 20 - rnd(i, 4) * 120 * ramp(t, 41.0, 41.6), 30 + rnd(i, 5) * 30, "#8a7a6a"));
    }
    const fall = ramp(t, 41.0, 41.55, E.in);
    // it topples onto its back, legs in the air
    TREX(x, dx - 60, Y - 4 - 99 * fall, 0.8, hit ? "#8a8298" : "#cfc6b0", 180 * fall);
    pill(x, "END OF THE DINOSAURS", dx, Y - 330, ramp(t, 41.13, 41.43), { accent: "#d23b45", size: 34 });
  });
};

// ── S15 / S16 · the primate family tree ─────────────────────────────────────────────────────────────────────────
const N = 12;
const OURS = 7;
const OTHER = 3;
const CUT = 470;
const branchPts = (i) => {
  const ex = 250 + i * 129;
  const ey = 230 + rnd(i, 31) * 60;
  const pts = [];
  for (let k = 0; k <= 30; k++) {
    const s = k / 30;
    const a = [960, 900], b = [960, 760], c = [ex, 640], d = [ex, ey];
    const m = 1 - s;
    pts.push([m * m * m * a[0] + 3 * m * m * s * b[0] + 3 * m * s * s * c[0] + s * s * s * d[0], m * m * m * a[1] + 3 * m * m * s * b[1] + 3 * m * s * s * c[1] + s * s * s * d[1]]);
  }
  return pts;
};
const primateHead = (x, hx, hy, s, color) =>
  at(x, hx, hy, 0, s, s, () => {
    circle(x, -16, -6, 9, color);
    circle(x, 16, -6, 9, color);
    circle(x, 0, 0, 18, color);
    circle(x, -6, -2, 5, "#0d1118");
    circle(x, 6, -2, 5, "#0d1118");
  });
const OUR_TOP = (i) => {
  const p = branchPts(OURS);
  return p[p.length - 1];
};
const treeWorld = (x, t) => {
  const coldY = lerp(1100, CUT, ramp(t, 42.2, 43.0, E.inOut));
  const prune = ramp(t, 42.95, 43.45, E.inOut);
  // the cold, sweeping up through time
  alpha(x, 0.8, () => {
    x.fillStyle = linGrad(x, 0, coldY, 0, coldY + 360, [[0, rgba("#9fd0ff", 0.0)], [0.12, rgba("#9fd0ff", 0.22)], [1, rgba("#9fd0ff", 0.0)]]);
    x.fillRect(-400, coldY, 2720, 360);
  });
  if (t > 42.2) {
    x.save();
    x.shadowColor = "#9fd0ff";
    x.shadowBlur = 18;
    line(x, -400, coldY, 2320, coldY, 3, rgba("#dff1ff", 0.8));
    x.restore();
  }
  line(x, 960, 1200, 960, 900, 30, "#8a6a4a");
  for (let i = 0; i < N; i++) {
    const pts = branchPts(i);
    const alive = i === OURS || i === OTHER;
    const hit = !alive && coldY <= CUT + 2;
    const col = alive ? (i === OURS ? "#ffd27a" : "#9fbfa8") : hit ? "#6a6f7a" : "#b58a5a";
    const below = pts.filter((p) => p[1] >= CUT);
    const above = pts.filter((p) => p[1] <= CUT);
    if (i === OURS) {
      x.save();
      x.shadowColor = "#ff9a3c";
      x.shadowBlur = 16 * ramp(t, 42.9, 43.4);
      poly(x, pts, 14, col);
      x.restore();
    } else {
      poly(x, below.concat(above.length ? [above[0]] : []), 12, col);
      alpha(x, alive ? 1 : 1 - prune, () => poly(x, above, 12, col));
      if (!alive && prune > 0.5) circle(x, below[below.length - 1][0], CUT, 9, "#6a6f7a");
    }
    const tip = pts[pts.length - 1];
    if (alive || prune < 1)
      alpha(x, alive ? 1 : 1 - prune, () => primateHead(x, tip[0], tip[1] - 26 + (alive ? 0 : prune * 60) + Math.sin(t * 3 + i) * 3, 1, alive ? (i === OURS ? "#ffe3a1" : "#cfe2d4") : hit ? "#8a8f9a" : "#e0c39a"));
  }
};
const treeShot = (x, t) => {
  const u = t - S.tree;
  layer(x, {}, (x) => voidBg(x, "#1d2740", 960, 700));
  layer(x, { cam: { cx: 960, cy: 560, s: 1.0 + 0.03 * ramp(u, 0, 3.45, E.linear) } }, (x) => treeWorld(x, t));
  const tip = OUR_TOP();
  layer(x, {}, (x) => pill(x, "OUR PRIMATE ANCESTORS", tip[0] + 40, 120, ramp(t, 43.27, 43.57), { accent: GOLD, size: 32 }));
};
const usShot = (x, t) => {
  const tip = OUR_TOP();
  const top = [tip[0] + 30, -700];
  const gk = ramp(t, 45.3, 46.3, E.inOut);
  const cy = track(t, [[S.us, 420], [45.35, 400, E.linear], [46.35, -600, E.inOut], [SECONDS, -640, E.linear]]);
  const cx = lerp(1060, top[0], ramp(t, 45.35, 46.35, E.inOut));
  layer(x, {}, (x) => voidBg(x, "#1d2740", 960, 600));
  layer(x, { cam: { cx, cy, s: 1.0 } }, (x) => {
    treeWorld(x, t);
    // our branch keeps going
    const pts = [];
    for (let k = 0; k <= 40 * gk; k++) {
      const s = k / 40;
      pts.push([lerp(tip[0], top[0], s) + Math.sin(s * Math.PI * 2) * 40, lerp(tip[1], top[1], s)]);
    }
    if (pts.length > 1) {
      x.save();
      x.shadowColor = "#ff9a3c";
      x.shadowBlur = 16;
      poly(x, pts, 14, "#ffd27a");
      x.restore();
    }
    // … to you
    const hk = ramp(t, 46.15, 46.45, E.out);
    if (hk > 0) {
      ellipse(x, top[0], top[1] + 4, 70, 12, "#ffd27a");
      const wave = t > 46.41 ? Math.sin((t - 46.41) * 10) * 22 : 0;
      at(x, top[0], top[1], 0, hk, hk, () =>
        hero(x, { x: 0, y: 0, s: 0.42, rim: WARM, pose: { armR: [150 + wave, 10], armL: [-10, 6] }, face: { eyes: "happy", mouth: "smile", look: 0.15 } }),
      );
    }
  });
};

// ── the edit ──────────────────────────────────────────────────────────────────────────────────────────────────────
export const draw = (x, t, frame) => {
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.fillStyle = "#000";
  x.fillRect(0, 0, W, H);
  if (t < S.portrait) roomShot(x, t);
  else if (t < S.drawer) portraitShot(x, t);
  else if (t < S.fossil) drawerShot(x, t);
  else if (t < S.strata) fossilShot(x, t);
  else if (t < S.europe) strataShot(x, t);
  else if (t < S.asia) europeShot(x, t);
  else if (t < S.berg) asiaShot(x, t);
  else if (t < S.planet) bergShot(x, t);
  else if (t < S.flip) planetShot(x, t);
  else if (t < S.buried) flipShot(x, t);
  else if (t < S.today) buriedShot(x, t);
  else if (t < S.couch) todayShot(x, t);
  else if (t < S.timeline) couchShot(x, t);
  else if (t < S.tree) timelineShot(x, t);
  else if (t < S.us) treeShot(x, t);
  else usShot(x, t);
  finish(x, frame, 0.55, 0.035);
  // photo credits, small, in the letterbox bar
  if (t >= S.portrait && t < S.drawer) credit(x, "Photo: C. Ruf · Basel University Library, UBH Portr BS Stehlin HG 1870, 5 (public domain)");
  else if (t >= S.fossil && t < S.strata) credit(x, "Photo: Ghedoghedo · CC BY-SA 3.0 · Palaeotherium magnum, MNHN Paris (cropped)");
  else if (t >= S.today && t < S.couch) credit(x, "Photo: NASA / Christy Hansen · Operation IceBridge (public domain)");
  const out = ramp(t, SECONDS - 0.5, SECONDS);
  if (out > 0) alpha(x, out, () => rect(x, 0, 0, W, H, "#000"));
};
