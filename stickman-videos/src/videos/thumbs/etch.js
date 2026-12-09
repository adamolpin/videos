// etch.js — the "Depth Theory"-format thumbnail look in our own drawing: a near-black ground, one engraved / ink-etching
// dog made of thousands of short cream fur strokes (lit from the upper left), a small owner silhouette, heavy white
// caps with one red word ending in "..", and a plain red curved arrow. Everything is drawn in code, deterministic.

const CREAM = "#efe4cc";
export const DT_RED = "#e3262f";
const FONT = (s) => `800 ${s}px "Open Sans"`;

/** seeded random (mulberry32) so every render draws the same strokes */
export const rng = (seed) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

/** a near-black ground with a faint vignette and paper grain */
export const darkGround = (x, seed = 7) => {
  x.fillStyle = "#07080a";
  x.fillRect(0, 0, 1920, 1080);
  const g = x.createRadialGradient(1300, 520, 80, 1300, 520, 1100);
  g.addColorStop(0, "rgba(60,52,40,0.35)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 1920, 1080);
  const r = rng(seed);
  x.fillStyle = "rgba(239,228,204,0.035)";
  for (let i = 0; i < 2500; i++) x.fillRect(r() * 1920, r() * 1080, 1.4, 1.4);
};

/**
 * Fill a region with engraved fur strokes.
 * shape(x) adds the region's subpaths (it is used as a clip); dir(px, py) gives the stroke angle (radians);
 * light(px, py) gives 0..1 brightness. n strokes, length len, seeded.
 */
export const furFill = (x, shape, box, dir, light, o = {}) => {
  const r = rng(o.seed ?? 1);
  const n = o.n ?? 2500, len = o.len ?? 22, w = o.w ?? 2.1;
  x.save();
  x.beginPath();
  shape(x);
  x.clip();
  x.lineCap = "round";
  const [x0, y0, x1, y1] = box;
  for (let i = 0; i < n; i++) {
    const px = x0 + r() * (x1 - x0), py = y0 + r() * (y1 - y0);
    const b = clamp(light(px, py));
    if (r() > Math.pow(b, 0.8) * 0.95 + 0.05) continue; // shadows: fewer strokes, the black shows through
    const a = dir(px, py) + (r() - 0.5) * 0.35;
    const l = len * (0.6 + r() * 0.8);
    const c = Math.cos(a), s = Math.sin(a);
    x.strokeStyle = o.color ?? CREAM;
    x.globalAlpha = clamp(0.25 + 0.75 * b);
    x.lineWidth = w * (0.7 + 0.6 * b);
    x.beginPath();
    // a slightly curved hair
    const bend = (r() - 0.5) * l * 0.25;
    x.moveTo(px, py);
    x.quadraticCurveTo(px + c * l * 0.5 - s * bend, py + s * l * 0.5 + c * bend, px + c * l, py + s * l);
    x.stroke();
  }
  x.restore();
};

/** parallel engraving hatch (straight lines at angle ang, spacing sp) inside a shape, fading with light */
export const hatch = (x, shape, box, ang, sp, light, o = {}) => {
  const [x0, y0, x1, y1] = box;
  x.save();
  x.beginPath();
  shape(x);
  x.clip();
  x.strokeStyle = o.color ?? CREAM;
  x.lineWidth = o.w ?? 1.6;
  const c = Math.cos(ang), s = Math.sin(ang);
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, R = Math.hypot(x1 - x0, y1 - y0) / 2;
  for (let d = -R; d <= R; d += sp) {
    const steps = 40;
    for (let k = 0; k < steps; k++) {
      const t0 = -R + (2 * R * k) / steps, t1 = t0 + (2 * R) / steps;
      const ax = cx + c * t0 - s * d, ay = cy + s * t0 + c * d;
      const bx = cx + c * t1 - s * d, by = cy + s * t1 + c * d;
      const b = clamp(light((ax + bx) / 2, (ay + by) / 2));
      if (b < 0.08) continue;
      x.globalAlpha = clamp(b * (o.a ?? 0.8));
      x.beginPath();
      x.moveTo(ax, ay);
      x.lineTo(bx, by);
      x.stroke();
    }
  }
  x.restore();
};

/** an engraved contour line (varying width along it, thicker in shadow) */
export const contour = (x, pts, w = 4, col = CREAM, a = 0.95) => {
  x.save();
  x.strokeStyle = col;
  x.globalAlpha = a;
  x.lineCap = "round";
  x.lineJoin = "round";
  x.lineWidth = w;
  x.beginPath();
  x.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
    x.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
  }
  const L = pts[pts.length - 1];
  x.lineTo(L[0], L[1]);
  x.stroke();
  x.restore();
};

const ell = (x, cx, cy, rx, ry, rot = 0) => { x.moveTo(cx + rx * Math.cos(rot), cy + rx * Math.sin(rot)); x.ellipse(cx, cy, rx, ry, rot, 0, Math.PI * 2); };

/** light from the upper left: brightness falls off from a highlight point h inside each part */
const litFrom = (hx, hy, R, base = 0.12) => (px, py) => base + (1 - base) * clamp(1 - Math.hypot(px - hx, py - hy) / R);

/**
 * A sitting golden-retriever type, three-quarter view facing left, engraved. o.toy: draw a small stuffed toy in its
 * mouth. Coordinates are for the dog's head at about (1180, 380) and paws at y ≈ 1060; place with at().
 */
export const etchedRetriever = (x, o = {}) => {
  const seed = o.seed ?? 11;
  // body parts (one union for the overall clip)
  const torso = (x) => { ell(x, 1330, 690, 215, 270, -0.15); ell(x, 1540, 820, 250, 230, 0.1); ell(x, 1640, 930, 190, 150, 0); };
  const legs = (x) => { x.moveTo(1215, 760); x.lineTo(1300, 760); x.lineTo(1310, 1050); x.lineTo(1205, 1050); x.closePath(); x.moveTo(1335, 780); x.lineTo(1420, 780); x.lineTo(1425, 1050); x.lineTo(1325, 1050); x.closePath(); ell(x, 1245, 1050, 75, 32); ell(x, 1370, 1052, 75, 32); };
  const head = (x) => { ell(x, 1190, 370, 160, 150, 0); ell(x, 1035, 440, 125, 80, 0.12); };
  const ear = (x) => { x.moveTo(1235, 300); x.bezierCurveTo(1340, 300, 1370, 470, 1330, 610); x.bezierCurveTo(1300, 660, 1230, 650, 1215, 590); x.bezierCurveTo(1200, 480, 1200, 360, 1235, 300); };
  const tail = (x) => { x.moveTo(1760, 860); x.bezierCurveTo(1860, 760, 1880, 600, 1830, 470); x.bezierCurveTo(1810, 560, 1760, 680, 1700, 780); x.closePath(); };

  // fur
  furFill(x, torso, [1100, 400, 1900, 1080], (px, py) => (py < 700 && px < 1450 ? 1.45 : 1.75), litFrom(1220, 520, 560, 0.08), { seed, n: 9000, len: 26 });
  furFill(x, legs, [1190, 740, 1460, 1090], () => Math.PI / 2, litFrom(1230, 800, 360, 0.1), { seed: seed + 1, n: 2600, len: 18 });
  furFill(x, tail, [1680, 440, 1900, 880], (px, py) => -1.2 + (py - 440) / 900, litFrom(1800, 560, 360, 0.1), { seed: seed + 2, n: 1300, len: 30 });
  // a small stuffed toy, drawn under the head so the muzzle grips its top
  if (o.toy) etchedPlush(x, 1000, 585, 1.08, seed + 5, 0.12);
  furFill(x, head, [900, 210, 1360, 530], (px, py) => Math.atan2(py - 420, px - 980) * 0.5 + 0.1, litFrom(1120, 300, 330, 0.12), { seed: seed + 3, n: 6500, len: 14, w: 1.8 });
  furFill(x, ear, [1190, 290, 1380, 670], (px, py) => 1.45 + (px - 1280) / 900, litFrom(1250, 360, 360, 0.06), { seed: seed + 4, n: 2600, len: 30, w: 2.2 });
  // shading hatch in the shadow side (adds engraving texture)
  hatch(x, torso, [1100, 400, 1900, 1080], 0.6, 9, (px, py) => clamp((px - 1400) / 600 + (py - 700) / 800) * 0.6, { w: 1.3, a: 0.5 });
  // contours
  contour(x, [[1135, 230], [1080, 250], [1010, 320], [960, 380], [915, 420]], 4); // brow to nose bridge
  if (!o.yawn) contour(x, [[930, 470], [990, 505], [1070, 512], [1140, 495]], 3.5); // lower jaw
  contour(x, [[1235, 300], [1340, 330], [1370, 470], [1330, 610], [1270, 650], [1215, 590]], 3.2); // ear
  contour(x, [[1150, 520], [1130, 620], [1150, 740], [1210, 800]], 3.5); // chest front
  contour(x, [[1360, 430], [1480, 480], [1600, 560], [1740, 680], [1790, 820], [1780, 960]], 3); // back line
  // eye: wide and soft, a cream highlight
  const ex = o.eyeX ?? 1095, ey = o.eyeY ?? 355;
  if (o.yawn) {
    etchedYawn(x, o);
    // eyes squeezed to a soft slit, still turned toward the owner
    x.save(); x.strokeStyle = "#07080a"; x.lineWidth = 9; x.lineCap = "round";
    x.beginPath(); x.ellipse(ex, ey + 6, 30, 12, -0.15, Math.PI * 1.1, Math.PI * 1.9); x.stroke();
    x.strokeStyle = CREAM; x.lineWidth = 3; x.globalAlpha = 0.9;
    x.beginPath(); x.ellipse(ex, ey - 2, 36, 18, -0.15, Math.PI * 1.1, Math.PI * 1.9); x.stroke();
    x.globalAlpha = 1; x.fillStyle = "#07080a"; x.beginPath(); ell(x, 922, 425, 40, 30, 0.2); x.fill();
    x.strokeStyle = CREAM; x.lineWidth = 2.5; x.beginPath(); x.ellipse(922, 425, 42, 32, 0.2, Math.PI * 1.1, Math.PI * 1.9); x.stroke();
    x.restore();
    return;
  }
  x.save();
  x.fillStyle = "#07080a";
  x.beginPath(); ell(x, ex, ey, 30, 24, -0.15); x.fill();
  x.strokeStyle = CREAM; x.lineWidth = 3.5; x.globalAlpha = 0.95;
  x.beginPath(); x.ellipse(ex, ey, 34, 28, -0.15, Math.PI * 1.05, Math.PI * 1.95); x.stroke(); // upper lid
  x.lineWidth = 2; x.globalAlpha = 0.6;
  x.beginPath(); x.ellipse(ex, ey + 3, 34, 28, -0.15, Math.PI * 0.15, Math.PI * 0.85); x.stroke(); // lower lid
  x.globalAlpha = 1; x.fillStyle = CREAM;
  x.beginPath(); x.arc(ex - 9, ey - 8, 7, 0, Math.PI * 2); x.fill();
  x.globalAlpha = 0.55; x.beginPath(); x.arc(ex + 9, ey + 6, 3, 0, Math.PI * 2); x.fill();
  // nose
  x.globalAlpha = 1; x.fillStyle = "#07080a";
  x.beginPath(); ell(x, 922, 425, 40, 30, 0.2); x.fill();
  x.strokeStyle = CREAM; x.lineWidth = 2.5;
  x.beginPath(); x.ellipse(922, 425, 42, 32, 0.2, Math.PI * 1.1, Math.PI * 1.9); x.stroke();
  x.globalAlpha = 0.85; x.beginPath(); x.arc(912, 414, 6, 0, Math.PI * 2); x.fill();
  x.restore();
};

/** a slightly worn stuffed bear, engraved, centred at (cx, cy) */
export const etchedPlush = (x, cx, cy, s = 1, seed = 3, rot = -0.25) => {
  x.save();
  x.translate(cx, cy);
  x.rotate(rot);
  x.scale(s, s);
  const shape = (x) => { ell(x, 0, 0, 78, 62); ell(x, -58, -52, 26, 26); ell(x, 44, -60, 26, 26); ell(x, 0, 92, 62, 52); ell(x, -66, 112, 24, 30, 0.4); ell(x, 70, 104, 24, 30, -0.4); };
  // a soft fill first so the toy reads as one object, then the strokes
  x.save(); x.beginPath(); shape(x); x.clip(); x.fillStyle = "rgba(196,150,96,0.32)"; x.fillRect(-140, -120, 280, 280); x.restore();
  furFill(x, shape, [-110, -100, 110, 160], (px, py) => Math.atan2(py, px) + Math.PI / 2, (px, py) => 0.25 + 0.75 * clamp(1 - Math.hypot(px + 30, py + 30) / 190), { seed, n: 1400, len: 9, w: 1.6, color: "#e9c99a" });
  x.fillStyle = "#07080a";
  x.beginPath(); ell(x, -24, -10, 7, 7); ell(x, 24, -14, 7, 7); x.fill();
  x.beginPath(); ell(x, 0, 14, 12, 9); x.fill();
  // a worn seam
  contour(x, [[-30, 50], [-10, 62], [10, 56], [30, 66]], 2.5, "#e9c99a", 0.9);
  x.restore();
};

/** a small owner silhouette seen from behind (one person), with a bag, standing in a doorway at (cx, floor y) */
export const ownerFromBehind = (x, cx, fy, s = 1, o = {}) => {
  x.save();
  x.translate(cx, fy);
  x.scale(s, s);
  // doorway light
  if (o.door !== false) {
    const g = x.createLinearGradient(0, -520, 0, 0);
    g.addColorStop(0, "rgba(239,228,204,0.10)");
    g.addColorStop(1, "rgba(239,228,204,0.22)");
    x.fillStyle = g;
    x.fillRect(-150, -520, 300, 520);
    x.strokeStyle = CREAM; x.globalAlpha = 0.5; x.lineWidth = 4;
    x.strokeRect(-150, -520, 300, 520);
    x.globalAlpha = 1;
  }
  // the person, dark against the light, with a thin cream rim
  const body = (x) => {
    x.beginPath();
    x.arc(0, -390, 46, 0, Math.PI * 2);
    x.moveTo(-70, -330); x.quadraticCurveTo(0, -350, 70, -330); x.lineTo(80, -150); x.lineTo(-80, -150); x.closePath();
    x.moveTo(-62, -160); x.lineTo(-10, -160); x.lineTo(-18, 0); x.lineTo(-58, 0); x.closePath();
    x.moveTo(10, -160); x.lineTo(62, -160); x.lineTo(58, 0); x.lineTo(18, 0); x.closePath();
    x.moveTo(-70, -325); x.lineTo(-96, -170); x.lineTo(-74, -166); x.lineTo(-56, -300); x.closePath();
    x.moveTo(70, -325); x.lineTo(96, -170); x.lineTo(74, -166); x.lineTo(56, -300); x.closePath();
  };
  x.save(); x.translate(3, -3); x.fillStyle = CREAM; x.globalAlpha = 0.55; body(x); x.fill(); x.restore();
  x.fillStyle = "#0b0c0f"; body(x); x.fill();
  if (o.keys) {
    // still in the coat (a longer hem), keys in the hand
    const coat = (x) => { x.beginPath(); x.moveTo(-70, -332); x.quadraticCurveTo(0, -350, 70, -332); x.lineTo(94, -92); x.lineTo(-94, -92); x.closePath(); };
    x.save(); x.translate(3, -3); x.fillStyle = CREAM; x.globalAlpha = 0.5; coat(x); x.fill(); x.restore();
    x.fillStyle = "#0b0c0f"; coat(x); x.fill();
    x.strokeStyle = CREAM; x.globalAlpha = 0.35; x.lineWidth = 2; x.beginPath(); x.moveTo(0, -330); x.lineTo(0, -96); x.stroke();
    x.globalAlpha = 0.9; x.lineWidth = 4;
    x.beginPath(); x.arc(112, -150, 13, 0, Math.PI * 2); x.stroke();
    x.beginPath(); x.moveTo(116, -138); x.lineTo(124, -104); x.moveTo(106, -138); x.lineTo(100, -110); x.stroke();
  } else if (!o.bare) {
    // the bag on the shoulder strap
    x.strokeStyle = CREAM; x.globalAlpha = 0.6; x.lineWidth = 3;
    x.beginPath(); x.moveTo(-50, -330); x.lineTo(70, -200); x.stroke();
    x.globalAlpha = 1; x.fillStyle = "#0b0c0f"; x.fillRect(60, -230, 70, 64);
    x.globalAlpha = 0.7; x.strokeRect(60, -230, 70, 64);
  }
  x.restore();
};

/** heavy white caps; lines = [[word, red?], …]; the red word ends the last line with ".." */
export const dtHeadline = (x, lines, X, Y, size) => {
  x.save();
  x.font = FONT(size);
  x.textBaseline = "alphabetic";
  const sp = x.measureText(" ").width;
  lines.forEach((ws, li) => {
    let px = X;
    const by = Y + li * size * 1.05;
    ws.forEach(([w, red]) => {
      x.save();
      x.shadowColor = "rgba(0,0,0,0.8)";
      x.shadowBlur = 20;
      x.fillStyle = red ? DT_RED : "#ffffff";
      x.fillText(w, px, by);
      x.restore();
      px += x.measureText(w).width + sp;
    });
  });
  x.restore();
};

/** a plain red curved arrow from (x1, y1) to (x2, y2) */
export const dtArrow = (x, x1, y1, x2, y2, bend = 0.25, lw = 22) => {
  const mx = (x1 + x2) / 2 - (y2 - y1) * bend, my = (y1 + y2) / 2 + (x2 - x1) * bend;
  const ang = Math.atan2(y2 - my, x2 - mx);
  const hl = 62, hw = 44;
  x.save();
  x.strokeStyle = DT_RED; x.fillStyle = DT_RED; x.lineWidth = lw; x.lineCap = "round";
  x.beginPath();
  x.moveTo(x1, y1);
  x.quadraticCurveTo(mx, my, x2 - Math.cos(ang) * hl * 0.8, y2 - Math.sin(ang) * hl * 0.8);
  x.stroke();
  x.beginPath();
  x.moveTo(x2, y2);
  x.lineTo(x2 - Math.cos(ang) * hl + Math.cos(ang + Math.PI / 2) * hw, y2 - Math.sin(ang) * hl + Math.sin(ang + Math.PI / 2) * hw);
  x.lineTo(x2 - Math.cos(ang) * hl - Math.cos(ang + Math.PI / 2) * hw, y2 - Math.sin(ang) * hl - Math.sin(ang + Math.PI / 2) * hw);
  x.closePath();
  x.fill();
  x.restore();
};

/**
 * A golden-retriever type in a play bow, facing left, engraved: front legs flat out along the floor, chest low,
 * rear end up, tail raised, head lifted toward the owner on the left. Floor at y ≈ 975.
 */
export const etchedBowRetriever = (x, o = {}) => {
  const seed = o.seed ?? 16;
  const torso = (x) => { ell(x, 1340, 720, 300, 145, -0.42); ell(x, 1590, 600, 165, 170, 0); ell(x, 1130, 820, 150, 115, -0.2); };
  const rear = (x) => { x.moveTo(1520, 660); x.lineTo(1650, 660); x.lineTo(1665, 965); x.lineTo(1560, 965); x.closePath(); x.moveTo(1625, 640); x.lineTo(1735, 650); x.lineTo(1745, 960); x.lineTo(1650, 960); x.closePath(); ell(x, 1600, 968, 70, 26); ell(x, 1690, 962, 64, 24); };
  const front = (x) => { x.moveTo(1170, 850); x.lineTo(1120, 935); x.lineTo(810, 975); x.lineTo(810, 920); x.closePath(); x.moveTo(1120, 820); x.lineTo(1080, 880); x.lineTo(860, 925); x.lineTo(870, 880); x.closePath(); ell(x, 800, 952, 62, 28); ell(x, 860, 905, 54, 24); };
  const head = (x) => { ell(x, 1020, 610, 130, 120, 0); ell(x, 880, 665, 115, 72, 0.15); ell(x, 1090, 740, 105, 120, 0.35); };
  const ear = (x) => { x.moveTo(1060, 545); x.bezierCurveTo(1150, 560, 1170, 700, 1130, 800); x.bezierCurveTo(1100, 840, 1040, 820, 1035, 770); x.bezierCurveTo(1030, 680, 1030, 590, 1060, 545); };
  const tail = (x) => { x.moveTo(1700, 540); x.bezierCurveTo(1790, 480, 1830, 380, 1800, 260); x.bezierCurveTo(1770, 340, 1730, 430, 1670, 500); x.closePath(); };
  furFill(x, rear, [1500, 620, 1780, 1000], () => Math.PI / 2, litFrom(1560, 700, 360, 0.08), { seed: seed + 1, n: 2600, len: 18 });
  furFill(x, torso, [960, 420, 1780, 960], (px, py) => -0.42 + (py > 760 ? 0.6 : 0), litFrom(1260, 600, 520, 0.08), { seed, n: 9000, len: 26 });
  furFill(x, front, [760, 800, 1200, 1000], () => Math.PI - 0.12, litFrom(900, 900, 360, 0.12), { seed: seed + 2, n: 2400, len: 18 });
  furFill(x, tail, [1650, 240, 1850, 560], (px, py) => -1.3 + (py - 260) / 900, litFrom(1780, 330, 300, 0.1), { seed: seed + 3, n: 1300, len: 30 });
  furFill(x, head, [760, 480, 1220, 880], (px, py) => Math.atan2(py - 650, px - 900) * 0.5 + Math.PI, litFrom(960, 540, 330, 0.12), { seed: seed + 4, n: 6500, len: 14, w: 1.8 });
  furFill(x, ear, [1020, 540, 1180, 850], (px, py) => 1.5 + (px - 1100) / 900, litFrom(1070, 600, 300, 0.06), { seed: seed + 5, n: 2200, len: 30, w: 2.2 });
  hatch(x, torso, [960, 420, 1780, 960], 0.6, 9, (px, py) => clamp((py - 700) / 300 + (px - 1500) / 800) * 0.6, { w: 1.3, a: 0.5 });
  contour(x, [[1080, 495], [990, 500], [920, 560], [860, 610], [780, 640]], 4); // brow to nose bridge
  contour(x, [[790, 700], [860, 728], [940, 730], [1000, 712]], 3.5); // lower jaw
  contour(x, [[1060, 545], [1150, 570], [1165, 700], [1130, 800], [1070, 825], [1035, 770]], 3.2); // ear
  contour(x, [[1210, 590], [1350, 560], [1470, 470], [1600, 430], [1720, 480]], 3); // back line, rising to the rump
  contour(x, [[1180, 920], [1300, 880], [1450, 820], [1540, 760]], 3); // belly
  // eye: wide and bright, looking up-left at the owner
  const ex = 950, ey = 590;
  x.save();
  x.fillStyle = "#07080a";
  x.beginPath(); ell(x, ex, ey, 30, 24, -0.15); x.fill();
  x.strokeStyle = CREAM; x.lineWidth = 3.5; x.globalAlpha = 0.95;
  x.beginPath(); x.ellipse(ex, ey, 34, 28, -0.15, Math.PI * 1.05, Math.PI * 1.95); x.stroke();
  x.lineWidth = 2; x.globalAlpha = 0.6;
  x.beginPath(); x.ellipse(ex, ey + 3, 34, 28, -0.15, Math.PI * 0.15, Math.PI * 0.85); x.stroke();
  x.globalAlpha = 1; x.fillStyle = CREAM;
  x.beginPath(); x.arc(ex - 10, ey - 8, 7, 0, Math.PI * 2); x.fill();
  x.globalAlpha = 0.55; x.beginPath(); x.arc(ex + 9, ey + 6, 3, 0, Math.PI * 2); x.fill();
  // nose
  x.globalAlpha = 1; x.fillStyle = "#07080a";
  x.beginPath(); ell(x, 778, 650, 40, 30, 0.2); x.fill();
  x.strokeStyle = CREAM; x.lineWidth = 2.5;
  x.beginPath(); x.ellipse(778, 650, 42, 32, 0.2, Math.PI * 1.1, Math.PI * 1.9); x.stroke();
  x.globalAlpha = 0.85; x.beginPath(); x.arc(768, 638, 6, 0, Math.PI * 2); x.fill();
  x.restore();
};

/**
 * A golden-retriever type mid-zoomie, engraved: low and stretched out at full speed toward the left, back end tucked
 * under, front legs reaching, ears and tail streaming back, a loose open-mouthed face, speed trails behind.
 */
export const etchedZoomRetriever = (x, o = {}) => {
  const seed = o.seed ?? 17;
  // speed trails first (behind everything)
  x.save(); x.strokeStyle = CREAM; x.lineCap = "round";
  [[600, 30, 0.35], [660, 18, 0.25], [740, 12, 0.18], [820, 8, 0.12]].forEach(([y, w, a], i) => { x.globalAlpha = a; x.lineWidth = w * 0.4; x.beginPath(); x.moveTo(1700 + i * 20, y); x.quadraticCurveTo(1810, y - 30 - i * 6, 1900, y - 10 + i * 30); x.stroke(); });
  x.globalAlpha = 0.18; x.lineWidth = 5; x.beginPath(); x.moveTo(820, 960); x.quadraticCurveTo(1350, 1010, 1900, 900); x.stroke();
  x.restore();
  const torso = (x) => { ell(x, 1300, 700, 290, 112, -0.06); ell(x, 1560, 715, 150, 128, 0.1); ell(x, 1110, 712, 140, 118, -0.25); };
  const legs = (x) => {
    x.moveTo(1080, 760); x.lineTo(1150, 800); x.lineTo(900, 890); x.lineTo(870, 850); x.closePath(); ell(x, 870, 878, 48, 26, -0.3); // front, reaching
    x.moveTo(1150, 770); x.lineTo(1215, 760); x.lineTo(1265, 880); x.lineTo(1215, 895); x.closePath(); ell(x, 1252, 898, 44, 22, 0.2); // front, tucked
    x.moveTo(1470, 760); x.lineTo(1555, 780); x.lineTo(1420, 890); x.lineTo(1370, 860); x.closePath(); ell(x, 1385, 885, 48, 24, -0.4); // hind, tucked under
    x.moveTo(1600, 760); x.lineTo(1670, 730); x.lineTo(1800, 820); x.lineTo(1770, 860); x.closePath(); ell(x, 1800, 846, 44, 22, 0.5); // hind, kicking back
  };
  const head = (x) => { ell(x, 1000, 620, 118, 108, 0); ell(x, 870, 662, 108, 62, 0.1); };
  const ear = (x) => { x.moveTo(1040, 540); x.bezierCurveTo(1120, 520, 1230, 560, 1250, 610); x.bezierCurveTo(1220, 640, 1120, 640, 1070, 620); x.bezierCurveTo(1040, 600, 1030, 570, 1040, 540); };
  const tail = (x) => { x.moveTo(1680, 680); x.bezierCurveTo(1760, 650, 1840, 660, 1890, 700); x.bezierCurveTo(1830, 710, 1760, 720, 1690, 730); x.closePath(); };
  furFill(x, legs, [840, 720, 1840, 930], (px, py) => (px < 1300 ? Math.PI - 0.4 : 0.6), litFrom(1100, 780, 700, 0.45), { seed: seed + 1, n: 4200, len: 16 });
  furFill(x, torso, [960, 560, 1720, 860], () => Math.PI + 0.03, litFrom(1200, 620, 520, 0.08), { seed, n: 8500, len: 28 });
  furFill(x, tail, [1670, 630, 1900, 740], () => 0.05, litFrom(1760, 680, 200, 0.15), { seed: seed + 2, n: 900, len: 30 });
  furFill(x, head, [750, 500, 1130, 740], (px, py) => Math.atan2(py - 640, px - 880) * 0.4 + Math.PI, litFrom(960, 560, 300, 0.12), { seed: seed + 3, n: 5800, len: 13, w: 1.8 });
  furFill(x, ear, [1030, 515, 1260, 650], () => 0.15, litFrom(1100, 570, 300, 0.4), { seed: seed + 4, n: 2000, len: 30, w: 2.2, color: "#d9c7a0" });
  contour(x, [[1040, 540], [1120, 522], [1230, 560], [1250, 610], [1220, 640], [1120, 640], [1070, 620]], 3); // ear
  contour(x, [[1020, 760], [1080, 800], [1200, 815], [1360, 815], [1500, 830], [1600, 830]], 3); // belly
  contour(x, [[1150, 800], [1000, 845], [900, 890]], 2.5, CREAM, 0.7); // reaching leg
  contour(x, [[1555, 780], [1470, 830], [1420, 890]], 2.5, CREAM, 0.7); // tucked hind leg
  hatch(x, torso, [960, 560, 1720, 860], 0.6, 9, (px, py) => clamp((py - 700) / 200 + (px - 1450) / 900) * 0.6, { w: 1.3, a: 0.5 });
  contour(x, [[1060, 520], [980, 515], [900, 570], [840, 610], [770, 630]], 4); // brow to nose
  contour(x, [[1180, 600], [1330, 588], [1480, 600], [1620, 600], [1690, 650]], 3); // back line, flat at speed
  // an open, loose mouth with the tongue out (playful, not fearful)
  x.save();
  x.fillStyle = "#07080a"; x.beginPath(); x.moveTo(800, 688); x.quadraticCurveTo(880, 740, 960, 700); x.quadraticCurveTo(880, 712, 800, 688); x.fill();
  x.fillStyle = "#c46a6a"; x.beginPath(); x.ellipse(880, 728, 26, 34, 0.25, 0, Math.PI * 2); x.fill();
  x.strokeStyle = CREAM; x.lineWidth = 3; x.globalAlpha = 0.9; x.beginPath(); x.moveTo(800, 688); x.quadraticCurveTo(880, 745, 965, 700); x.stroke();
  // eye: soft and happy, a little squint
  const ex = 950, ey = 600;
  x.globalAlpha = 1; x.fillStyle = "#07080a"; x.beginPath(); ell(x, ex, ey, 26, 20, -0.1); x.fill();
  x.strokeStyle = CREAM; x.lineWidth = 3.5; x.beginPath(); x.ellipse(ex, ey, 30, 24, -0.1, Math.PI * 1.05, Math.PI * 1.95); x.stroke();
  x.fillStyle = CREAM; x.beginPath(); x.arc(ex - 8, ey - 6, 6, 0, Math.PI * 2); x.fill();
  // nose
  x.fillStyle = "#07080a"; x.beginPath(); ell(x, 772, 645, 36, 27, 0.2); x.fill();
  x.lineWidth = 2.5; x.beginPath(); x.ellipse(772, 645, 38, 29, 0.2, Math.PI * 1.1, Math.PI * 1.9); x.stroke();
  x.globalAlpha = 0.85; x.beginPath(); x.arc(762, 634, 5, 0, Math.PI * 2); x.fill();
  x.restore();
};

/** an owner seated on a couch, side view facing right (one person, faceless), dark with a cream rim */
export const ownerSeated = (x, o = {}) => {
  const couch = (x) => { x.beginPath(); x.roundRect(280, 520, 120, 350, 28); x.roundRect(320, 760, 560, 110, 22); x.roundRect(280, 860, 620, 70, 16); };
  x.save(); couch(x); x.fillStyle = "#16171d"; x.fill(); x.strokeStyle = CREAM; x.globalAlpha = 0.4; x.lineWidth = 3; x.stroke(); x.restore();
  const body = (x) => {
    x.beginPath();
    x.arc(510, 392, 56, 0, Math.PI * 2);
    x.moveTo(430, 475); x.quadraticCurveTo(530, 450, 630, 485); x.lineTo(645, 705); x.lineTo(440, 715); x.closePath(); // torso
    x.moveTo(450, 690); x.lineTo(835, 705); x.lineTo(840, 770); x.lineTo(455, 775); x.closePath(); // thighs
    x.moveTo(785, 720); x.lineTo(845, 720); x.lineTo(855, 1048); x.lineTo(800, 1048); x.closePath(); // shins
    x.moveTo(800, 1026); x.lineTo(900, 1032); x.lineTo(900, 1056); x.lineTo(800, 1056); x.closePath(); // foot
  };
  // one clean silhouette: a cream rim (the shape nudged around) under the dark fill
  x.save(); x.fillStyle = CREAM; x.globalAlpha = 0.7;
  [[3, -3], [-3, -3], [3, 3], [-3, 3]].forEach(([dx, dy]) => { x.save(); x.translate(dx, dy); body(x); x.fill(); x.restore(); });
  x.globalAlpha = 1; x.fillStyle = "#1b1d24"; body(x); x.fill(); x.restore();
};

/**
 * A golden-retriever type reared up, engraved, facing left: both front paws planted on the seated owner's chest
 * (about x 650, y 600–660), the face close and soft, looking up at them; hind legs on the floor, tail low and loose.
 */
export const etchedClimbRetriever = (x, o = {}) => {
  const seed = o.seed ?? 18;
  const torso = (x) => { ell(x, 1050, 720, 270, 128, 0.8); ell(x, 885, 585, 135, 122, 0.3); ell(x, 1215, 885, 150, 140, 0); };
  const hind = (x) => { x.moveTo(1170, 930); x.lineTo(1260, 950); x.lineTo(1250, 1044); x.lineTo(1160, 1044); x.closePath(); x.moveTo(1290, 920); x.lineTo(1360, 940); x.lineTo(1375, 1040); x.lineTo(1295, 1040); x.closePath(); ell(x, 1140, 1050, 74, 22); ell(x, 1340, 1046, 66, 20); };
  const front = (x) => { x.moveTo(860, 640); x.lineTo(880, 705); x.lineTo(680, 690); x.lineTo(680, 640); x.closePath(); x.moveTo(830, 575); x.lineTo(845, 630); x.lineTo(690, 625); x.lineTo(690, 580); x.closePath(); ell(x, 668, 665, 32, 30); ell(x, 680, 602, 28, 25); };
  const head = (x) => { ell(x, 830, 420, 122, 112, 0); ell(x, 705, 462, 102, 60, 0.18); };
  const ear = (x) => { x.moveTo(872, 355); x.bezierCurveTo(960, 365, 985, 500, 950, 600); x.bezierCurveTo(920, 640, 862, 625, 855, 575); x.bezierCurveTo(848, 480, 848, 400, 872, 355); };
  const tail = (x) => { x.moveTo(1340, 870); x.bezierCurveTo(1430, 900, 1500, 960, 1530, 1030); x.bezierCurveTo(1470, 1000, 1410, 950, 1330, 920); x.closePath(); };
  furFill(x, hind, [1130, 900, 1400, 1075], () => Math.PI / 2, litFrom(1200, 930, 300, 0.12), { seed: seed + 1, n: 2400, len: 16 });
  furFill(x, tail, [1320, 850, 1540, 1040], () => 0.8, litFrom(1360, 880, 220, 0.12), { seed: seed + 2, n: 900, len: 30 });
  furFill(x, torso, [740, 450, 1380, 1030], () => 0.8 + Math.PI, litFrom(900, 520, 600, 0.08), { seed, n: 9000, len: 26 });
  furFill(x, front, [630, 560, 900, 720], () => Math.PI + 0.05, litFrom(760, 600, 300, 0.25), { seed: seed + 3, n: 2200, len: 16 });
  furFill(x, head, [595, 300, 960, 550], (px, py) => Math.atan2(py - 450, px - 720) * 0.5 + Math.PI, litFrom(790, 340, 320, 0.12), { seed: seed + 4, n: 6000, len: 14, w: 1.8 });
  furFill(x, ear, [845, 350, 990, 645], (px, py) => 1.5 + (px - 900) / 900, litFrom(900, 380, 260, 0.04), { seed: seed + 5, n: 1300, len: 28, w: 2 });
  hatch(x, ear, [845, 350, 990, 645], 1.2, 8, (px, py) => clamp((py - 420) / 260) * 0.7, { w: 1.3, a: 0.6 });
  hatch(x, torso, [740, 450, 1380, 1030], 0.6, 9, (px, py) => clamp((py - 760) / 260 + (px - 1100) / 500) * 0.6, { w: 1.3, a: 0.5 });
  contour(x, [[880, 312], [800, 312], [735, 360], [670, 410], [615, 432]], 4); // brow to nose
  contour(x, [[625, 495], [695, 520], [775, 520], [835, 500]], 3.5); // lower jaw
  contour(x, [[872, 355], [960, 375], [982, 500], [950, 600], [892, 632], [855, 575]], 3.2); // ear
  contour(x, [[985, 500], [1080, 600], [1180, 720], [1290, 790], [1350, 880]], 3); // back line, down to the rump
  contour(x, [[880, 705], [960, 800], [1060, 880], [1120, 930]], 3); // belly
  contour(x, [[1215, 800], [1300, 860], [1330, 950]], 2.5, CREAM, 0.7); // haunch
  // eye: soft, looking up at the owner
  const ex = 770, ey = 400;
  x.save();
  x.fillStyle = "#07080a"; x.beginPath(); ell(x, ex, ey, 28, 22, -0.25); x.fill();
  x.strokeStyle = CREAM; x.lineWidth = 3.5; x.globalAlpha = 0.95;
  x.beginPath(); x.ellipse(ex, ey, 32, 26, -0.25, Math.PI * 1.05, Math.PI * 1.95); x.stroke();
  x.lineWidth = 2; x.globalAlpha = 0.6; x.beginPath(); x.ellipse(ex, ey + 3, 32, 26, -0.25, Math.PI * 0.15, Math.PI * 0.85); x.stroke();
  x.globalAlpha = 1; x.fillStyle = CREAM; x.beginPath(); x.arc(ex - 10, ey - 9, 7, 0, Math.PI * 2); x.fill();
  x.globalAlpha = 0.55; x.beginPath(); x.arc(ex + 8, ey + 5, 3, 0, Math.PI * 2); x.fill();
  // nose
  x.globalAlpha = 1; x.fillStyle = "#07080a"; x.beginPath(); ell(x, 618, 446, 34, 26, 0.15); x.fill();
  x.strokeStyle = CREAM; x.lineWidth = 2.5; x.beginPath(); x.ellipse(618, 446, 36, 28, 0.15, Math.PI * 1.1, Math.PI * 1.9); x.stroke();
  x.globalAlpha = 0.85; x.beginPath(); x.arc(608, 435, 5, 0, Math.PI * 2); x.fill();
  x.restore();
};

/** a closed polygon around a polyline (a limb), half-width w; one subpath with a consistent winding */
const limbPath = (x, pts, w) => {
  const nrm = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; return [-dy / L * w, dx / L * w]; };
  const ns = pts.map((p, i) => { const a = nrm(pts[Math.max(0, i - 1)], pts[Math.min(pts.length - 1, i + 1)]); return a; });
  x.moveTo(pts[0][0] + ns[0][0], pts[0][1] + ns[0][1]);
  for (let i = 1; i < pts.length; i++) x.lineTo(pts[i][0] + ns[i][0], pts[i][1] + ns[i][1]);
  for (let i = pts.length - 1; i >= 0; i--) x.lineTo(pts[i][0] - ns[i][0], pts[i][1] - ns[i][1]);
  x.closePath();
};

/**
 * A golden-retriever type lying on its back, engraved: belly up and lit, all four legs loose in the air, the head at
 * the left end turned to look up-left at the owner, ear flopped on the floor, tail out along the floor.
 */
export const etchedBellyRetriever = (x, o = {}) => {
  const seed = o.seed ?? 19;
  const torso = (x) => { ell(x, 1330, 870, 320, 116, 0.04); ell(x, 1080, 855, 165, 128, 0); ell(x, 1610, 875, 150, 122, 0.1); };
  const belly = (x) => { ell(x, 1320, 792, 260, 60, 0.04); };
  const legsF = (x) => { limbPath(x, [[1050, 790], [1030, 660], [965, 625]], 36); limbPath(x, [[1140, 780], [1140, 650], [1080, 600]], 32); };
  // o.tense: hind legs drawn up and tucked low instead of loose in the air
  const legsH = (x) => { if (o.tense) { limbPath(x, [[1580, 800], [1650, 720], [1730, 745]], 42); limbPath(x, [[1680, 815], [1765, 755], [1835, 785]], 38); } else { limbPath(x, [[1580, 800], [1640, 660], [1715, 625]], 42); limbPath(x, [[1680, 810], [1770, 705], [1840, 700]], 38); } };
  const paws = (x) => { ell(x, 955, 628, 40, 30, 0.3); ell(x, 1068, 600, 36, 28, 0.3); if (o.tense) { ell(x, 1745, 748, 44, 30, 0.2); ell(x, 1850, 790, 40, 28, 0.3); } else { ell(x, 1728, 625, 44, 32, -0.2); ell(x, 1852, 702, 40, 30, 0); } };
  const tail = (x) => { x.moveTo(1740, 900); x.bezierCurveTo(1800, 920, 1860, 950, 1905, 990); x.bezierCurveTo(1845, 985, 1795, 960, 1735, 940); x.closePath(); };
  x.save(); x.globalAlpha = 0.25; x.fillStyle = "#000"; x.beginPath(); ell(x, 1250, 990, 700, 34); x.fill(); x.restore();
  furFill(x, tail, [1720, 880, 1920, 1000], () => 0.5, litFrom(1780, 900, 200, 0.12), { seed: seed + 1, n: 700, len: 28 });
  furFill(x, legsF, [900, 560, 1200, 820], () => -1.65, litFrom(1050, 640, 280, 0.35), { seed: seed + 2, n: 3000, len: 15 });
  furFill(x, legsH, [1520, 580, 1900, 840], () => -1.2, litFrom(1660, 660, 300, 0.3), { seed: seed + 3, n: 3400, len: 15 });
  furFill(x, paws, [900, 560, 1900, 830], () => -1.5, litFrom(1300, 600, 700, 0.55), { seed: seed + 4, n: 1600, len: 9, w: 1.6 });
  furFill(x, torso, [900, 740, 1780, 1000], () => 0.04, litFrom(1300, 760, 600, 0.06), { seed, n: 9000, len: 26 });
  furFill(x, belly, [1050, 720, 1590, 860], (px, py) => 0.04 + (py - 790) / 300, litFrom(1300, 760, 360, 0.45), { seed: seed + 5, n: 3200, len: 14, w: 1.6, color: "#f6ecd6" });
  hatch(x, torso, [900, 740, 1780, 1000], 0.6, 9, (px, py) => clamp((py - 880) / 120) * 0.7, { w: 1.3, a: 0.5 });
  contour(x, [[1080, 750], [1200, 738], [1350, 732], [1500, 742], [1630, 765]], 3); // belly line
  contour(x, [[1020, 978], [1200, 988], [1400, 990], [1600, 985], [1730, 960]], 3, CREAM, 0.6); // back on the floor
  // the head: the retriever's profile resting on the floor (o.tense: tipped a little away, watching the hand)
  x.save(); x.translate(880, 830); x.rotate(o.tense ? 0.22 : -0.12); x.scale(0.78, 0.78); x.translate(-1150, -400);
  const head = (x) => { ell(x, 1190, 370, 160, 150, 0); ell(x, 1035, 440, 125, 80, 0.12); };
  const ear = (x) => { x.moveTo(1235, 300); x.bezierCurveTo(1340, 300, 1370, 470, 1330, 610); x.bezierCurveTo(1300, 660, 1230, 650, 1215, 590); x.bezierCurveTo(1200, 480, 1200, 360, 1235, 300); };
  furFill(x, head, [900, 210, 1360, 530], (px, py) => Math.atan2(py - 420, px - 980) * 0.5 + 0.1, litFrom(1120, 300, 330, 0.12), { seed: seed + 6, n: 6500, len: 14, w: 1.8 });
  furFill(x, ear, [1190, 290, 1380, 670], (px, py) => 1.45 + (px - 1280) / 900, litFrom(1250, 360, 300, 0.05), { seed: seed + 7, n: 1800, len: 30, w: 2.2 });
  contour(x, [[1135, 230], [1080, 250], [1010, 320], [960, 380], [915, 420]], 4);
  contour(x, [[930, 470], [990, 505], [1070, 512], [1140, 495]], 3.5);
  contour(x, [[1235, 300], [1340, 330], [1370, 470], [1330, 610], [1270, 650], [1215, 590]], 3.2);
  const ex = 1095, ey = 355;
  if (o.tense) {
    // mouth closed tight; whale eye: the white shows at the front corner, the iris pushed back toward the hand
    contour(x, [[935, 470], [985, 492], [1040, 496]], 3.5, CREAM, 0.8);
    x.fillStyle = "#efe4cc"; x.beginPath(); ell(x, ex, ey, 36, 24, -0.15); x.fill();
    x.fillStyle = "#07080a"; x.beginPath(); ell(x, ex + 14, ey - 2, 21, 21, 0); x.fill();
    x.strokeStyle = "#07080a"; x.lineWidth = 4; x.beginPath(); x.ellipse(ex, ey, 37, 25, -0.15, 0, Math.PI * 2); x.stroke();
    x.strokeStyle = CREAM; x.lineWidth = 3.5; x.globalAlpha = 0.95; x.beginPath(); x.ellipse(ex, ey - 3, 42, 30, -0.15, Math.PI * 1.08, Math.PI * 1.92); x.stroke();
    x.globalAlpha = 1; x.fillStyle = CREAM; x.beginPath(); x.arc(ex + 8, ey - 9, 5, 0, Math.PI * 2); x.fill();
  } else {
    // a relaxed open mouth, tongue just showing
    x.fillStyle = "#c46a6a"; x.beginPath(); ell(x, 1000, 500, 34, 22, 0.2); x.fill();
    x.fillStyle = "#07080a"; x.beginPath(); ell(x, ex, ey, 30, 24, -0.15); x.fill();
    x.strokeStyle = CREAM; x.lineWidth = 3.5; x.globalAlpha = 0.95; x.beginPath(); x.ellipse(ex, ey, 34, 28, -0.15, Math.PI * 1.05, Math.PI * 1.95); x.stroke();
    x.globalAlpha = 1; x.fillStyle = CREAM; x.beginPath(); x.arc(ex - 9, ey - 8, 7, 0, Math.PI * 2); x.fill();
  }
  x.fillStyle = "#07080a"; x.beginPath(); ell(x, 922, 425, 40, 30, 0.2); x.fill();
  x.lineWidth = 2.5; x.beginPath(); x.ellipse(922, 425, 42, 32, 0.2, Math.PI * 1.1, Math.PI * 1.9); x.stroke();
  x.globalAlpha = 0.85; x.beginPath(); x.arc(912, 414, 6, 0, Math.PI * 2); x.fill();
  x.restore();
};

/** the sitting retriever's face mid-yawn: jaw dropped wide, tongue curled, teeth, eyes squeezed nearly shut */
export const etchedYawn = (x, o = {}) => {
  const seed = o.seed ?? 20;
  // the lower jaw dropped open
  const jaw = (x) => { x.moveTo(1120, 470); x.quadraticCurveTo(1060, 640, 960, 610); x.quadraticCurveTo(900, 590, 920, 540); x.lineTo(1100, 470); x.closePath(); };
  furFill(x, jaw, [900, 460, 1130, 650], () => Math.PI - 0.6, litFrom(1000, 600, 200, 0.15), { seed: seed + 9, n: 1400, len: 12 });
  // the open mouth
  x.save();
  x.fillStyle = "#1a0b0b"; x.beginPath(); x.moveTo(925, 440); x.quadraticCurveTo(1000, 470, 1110, 470); x.quadraticCurveTo(1040, 600, 960, 585); x.quadraticCurveTo(915, 560, 925, 440); x.fill();
  x.fillStyle = "#c46a6a"; x.beginPath(); x.moveTo(945, 560); x.quadraticCurveTo(1000, 520, 1060, 545); x.quadraticCurveTo(1020, 590, 960, 580); x.closePath(); x.fill();
  x.strokeStyle = "#8e4646"; x.lineWidth = 2.5; x.beginPath(); x.moveTo(970, 562); x.quadraticCurveTo(1000, 548, 1035, 553); x.stroke();
  x.strokeStyle = CREAM; x.lineWidth = 3; x.globalAlpha = 0.9; x.beginPath(); x.moveTo(925, 440); x.quadraticCurveTo(1000, 472, 1112, 470); x.quadraticCurveTo(1040, 605, 958, 590); x.stroke();
  x.restore();
};

/** a small owner kneeling on one knee, side view facing right, one arm reaching forward; the open hand at (hx, hy) in
 * local coords; o.x / o.s place it (the floor point (450, 1000) maps to (o.x, 1000)) */
export const ownerKneel = (x, o = {}) => {
  const hx = o.hx ?? 900, hy = o.hy ?? 730;
  const parts = [
    (x) => x.arc(450, 560, 48, 0, Math.PI * 2),
    (x) => { x.moveTo(400, 610); x.quadraticCurveTo(470, 595, 520, 625); x.lineTo(470, 810); x.lineTo(345, 800); x.closePath(); },
    (x) => limbPath(x, [[380, 790], [320, 985], [205, 990]], 30),
    (x) => limbPath(x, [[440, 790], [590, 830], [600, 990]], 30),
    (x) => { x.moveTo(600, 975); x.lineTo(680, 980); x.lineTo(680, 1000); x.lineTo(600, 1000); x.closePath(); },
    (x) => limbPath(x, [[495, 640], [660, 655], [hx - 30, hy]], 22),
    (x) => { x.moveTo(hx - 40, hy - 18); x.lineTo(hx + 18, hy - 22); x.lineTo(hx + 24, hy + 6); x.lineTo(hx - 40, hy + 20); x.closePath(); },
  ];
  const fillAll = (x) => parts.forEach((p) => { x.beginPath(); p(x); x.fill(); });
  x.save();
  x.translate(o.x ?? 450, 1000); x.scale(o.s ?? 1, o.s ?? 1); x.translate(-450, -1000);
  x.fillStyle = CREAM; x.globalAlpha = 0.7;
  [[3, -3], [-3, -3], [3, 3], [-3, 3]].forEach(([dx, dy]) => { x.save(); x.translate(dx, dy); fillAll(x); x.restore(); });
  x.globalAlpha = 1; x.fillStyle = "#1b1d24"; fillAll(x);
  x.restore();
};

/** a retriever lying down (sphinx pose, facing left), head raised mid-yawn: jaw wide, eyes half-closed and turned a
 * little away, ears swept back. Canvas coords: the head at about (1080, 620), the body along the floor to x ≈ 1880. */
export const etchedLyingYawn = (x, o = {}) => {
  const seed = o.seed ?? 20;
  const torso = (x) => { ell(x, 1450, 870, 380, 130, 0.03); ell(x, 1170, 840, 175, 150, 0); ell(x, 1700, 845, 190, 160, 0); ell(x, 1180, 720, 120, 160, -0.45); };
  const legs = (x) => { limbPath(x, [[1110, 930], [960, 972], [835, 982]], 40); limbPath(x, [[1210, 955], [1060, 1000], [930, 1004]], 38); };
  const paws = (x) => { ell(x, 820, 985, 52, 26, 0); ell(x, 915, 1008, 50, 24, 0); ell(x, 1555, 995, 62, 26, 0); };
  const tail = (x) => { x.moveTo(1850, 900); x.bezierCurveTo(1900, 930, 1915, 980, 1912, 1030); x.bezierCurveTo(1880, 1000, 1860, 960, 1825, 930); x.closePath(); };
  x.save(); x.globalAlpha = 0.25; x.fillStyle = "#000"; x.beginPath(); ell(x, 1330, 1020, 640, 30); x.fill(); x.restore();
  furFill(x, tail, [1810, 880, 1920, 1040], () => 1.2, litFrom(1860, 920, 200, 0.1), { seed: seed + 1, n: 700, len: 26 });
  furFill(x, torso, [990, 560, 1900, 1010], (px, py) => (px < 1250 ? 1.5 : 0.05), litFrom(1180, 700, 620, 0.07), { seed, n: 10000, len: 26 });
  hatch(x, torso, [990, 560, 1900, 1010], 0.6, 9, (px, py) => clamp((py - 860) / 160 + (px - 1500) / 1200) * 0.6, { w: 1.3, a: 0.5 });
  furFill(x, legs, [790, 900, 1230, 1030], () => 0.1, litFrom(950, 950, 300, 0.25), { seed: seed + 2, n: 2600, len: 16 });
  furFill(x, paws, [760, 950, 1630, 1040], () => 0.05, litFrom(900, 970, 500, 0.4), { seed: seed + 4, n: 1400, len: 9, w: 1.6 });
  contour(x, [[1260, 705], [1420, 738], [1580, 724], [1700, 688], [1840, 740]], 3); // back line
  contour(x, [[1080, 800], [1060, 880], [1090, 930]], 3, CREAM, 0.7); // chest front
  // the head, raised and tipped up into the yawn
  x.save(); x.translate(o.hx ?? 1090, o.hy ?? 590); x.rotate(0.32); x.scale(0.95, 0.95); x.translate(-1190, -370);
  const head = (x) => { ell(x, 1190, 370, 160, 150, 0); ell(x, 1035, 440, 125, 80, 0.12); };
  const ear = (x) => { x.save(); x.translate(1235, 300); x.rotate(-0.15); x.translate(-1235, -300); x.moveTo(1235, 300); x.bezierCurveTo(1340, 300, 1370, 470, 1330, 610); x.bezierCurveTo(1300, 660, 1230, 650, 1215, 590); x.bezierCurveTo(1200, 480, 1200, 360, 1235, 300); x.restore(); };
  furFill(x, head, [900, 210, 1360, 530], (px, py) => Math.atan2(py - 420, px - 980) * 0.5 + 0.1, litFrom(1120, 300, 330, 0.12), { seed: seed + 3, n: 6500, len: 14, w: 1.8 });
  furFill(x, ear, [1180, 280, 1480, 640], (px, py) => 1.2 + (px - 1280) / 900, litFrom(1250, 340, 260, 0.03), { seed: seed + 5, n: 2000, len: 30, w: 2.2 });
  // the yawn: the lower jaw dropped far open, lips drawn back to the corner, tongue curled
  const jaw = (x) => { x.moveTo(1125, 470); x.quadraticCurveTo(1095, 720, 960, 728); x.quadraticCurveTo(895, 712, 902, 650); x.lineTo(962, 690); x.quadraticCurveTo(1062, 664, 1112, 482); x.closePath(); };
  furFill(x, jaw, [880, 460, 1140, 740], () => Math.PI - 1.0, litFrom(1000, 690, 220, 0.2), { seed: seed + 9, n: 1600, len: 12 });
  x.fillStyle = "#1a0b0b"; x.beginPath(); x.moveTo(916, 452); x.quadraticCurveTo(1010, 472, 1116, 478); x.quadraticCurveTo(1062, 664, 962, 692); x.quadraticCurveTo(900, 650, 916, 452); x.fill();
  x.fillStyle = "#c46a6a"; x.beginPath(); x.moveTo(925, 650); x.quadraticCurveTo(985, 598, 1050, 612); x.quadraticCurveTo(1012, 690, 952, 684); x.closePath(); x.fill();
  x.strokeStyle = "#8e4646"; x.lineWidth = 2.5; x.beginPath(); x.moveTo(950, 655); x.quadraticCurveTo(985, 630, 1025, 630); x.stroke();
  x.strokeStyle = CREAM; x.lineWidth = 3; x.globalAlpha = 0.9; x.beginPath(); x.moveTo(916, 452); x.quadraticCurveTo(1010, 474, 1118, 478); x.quadraticCurveTo(1062, 668, 960, 694); x.stroke(); x.globalAlpha = 1;
  // eye half-closed, the iris drifting back and away from the owner
  const ex = 1095, ey = 355;
  x.fillStyle = "#07080a"; x.beginPath(); ell(x, ex, ey + 4, 30, 15, -0.15); x.fill();
  x.fillStyle = CREAM; x.globalAlpha = 0.9; x.beginPath(); x.arc(ex + 12, ey + 4, 4, 0, Math.PI * 2); x.fill();
  x.strokeStyle = CREAM; x.lineWidth = 4; x.globalAlpha = 0.95; x.beginPath(); x.moveTo(ex - 36, ey + 2); x.quadraticCurveTo(ex, ey - 8, ex + 36, ey - 6); x.stroke(); // heavy upper lid
  x.lineWidth = 2; x.globalAlpha = 0.55; x.beginPath(); x.ellipse(ex, ey + 6, 34, 18, -0.15, Math.PI * 0.15, Math.PI * 0.85); x.stroke();
  x.globalAlpha = 1; x.fillStyle = "#07080a"; x.beginPath(); ell(x, 922, 425, 40, 30, 0.2); x.fill();
  x.strokeStyle = CREAM; x.lineWidth = 2.5; x.beginPath(); x.ellipse(922, 425, 42, 32, 0.2, Math.PI * 1.1, Math.PI * 1.9); x.stroke();
  x.globalAlpha = 0.85; x.beginPath(); x.arc(912, 414, 6, 0, Math.PI * 2); x.fill();
  x.restore();
};

/**
 * A sitting golden-retriever type seen from behind (V21), engraved: wide haunches on the floor, the back rising to the
 * shoulders, head up and turned a little left toward the door, both ears hanging, tail curled on the floor to the right.
 * Centre cx, floor fy, scale s. Light from the door on the left (o.lx).
 */
export const etchedRearRetriever = (x, o = {}) => {
  const seed = o.seed ?? 21, cx = o.cx ?? 1560, fy = o.fy ?? 1080, s = o.s ?? 1;
  x.save();
  x.translate(cx, fy);
  x.scale(s, s);
  const haunch = (x) => { ell(x, -150, -150, 150, 150, 0.2); ell(x, 150, -150, 150, 150, -0.2); ell(x, 0, -120, 200, 120); };
  const back = (x) => { x.moveTo(-190, -180); x.bezierCurveTo(-200, -360, -150, -470, -90, -520); x.lineTo(90, -520); x.bezierCurveTo(150, -470, 200, -360, 190, -180); x.closePath(); };
  const neck = (x) => { ell(x, -10, -540, 115, 90); };
  const head = (x) => { ell(x, -30, -640, 118, 108, -0.1); };
  const earL = (x) => { x.moveTo(-120, -700); x.bezierCurveTo(-190, -680, -200, -560, -175, -480); x.bezierCurveTo(-150, -455, -110, -470, -100, -520); x.bezierCurveTo(-95, -590, -100, -660, -120, -700); };
  const earR = (x) => { x.moveTo(60, -705); x.bezierCurveTo(120, -690, 130, -580, 110, -500); x.bezierCurveTo(90, -475, 55, -490, 48, -540); x.bezierCurveTo(45, -600, 45, -660, 60, -705); };
  const tail = (x) => { x.moveTo(150, -40); x.bezierCurveTo(260, -30, 330, -60, 360, -120); x.bezierCurveTo(330, -40, 250, 10, 140, 0); x.closePath(); };
  const lx = o.lx ?? -400;
  const lit = (hx, hy, R, b) => (px, py) => b + (1 - b) * clamp(1 - Math.hypot(px - hx, py - hy) / R);
  const muzzle = (x) => { ell(x, -150, -600, 62, 40, -0.25); };
  // a dark underfill so nothing behind shows through the fur
  x.save(); x.fillStyle = "#07080a"; x.beginPath(); haunch(x); back(x); neck(x); head(x); earL(x); earR(x); tail(x); muzzle(x); x.fill(); x.restore();
  furFill(x, muzzle, [-215, -645, -90, -560], () => Math.PI, lit(-170, -615, 110, 0.2), { seed: seed + 7, n: 500, len: 11, w: 1.7 });
  furFill(x, tail, [130, -140, 370, 20], (px) => -0.25 + (px - 150) / 600, lit(200, -60, 260, 0.15), { seed: seed + 5, n: 900, len: 24 });
  furFill(x, haunch, [-320, -320, 320, 10], (px) => (px < 0 ? 2.2 : 0.95), lit(lx * 0.35, -260, 420, 0.1), { seed, n: 5200, len: 24 });
  furFill(x, back, [-210, -540, 210, -170], (px) => Math.PI / 2 + px / 900, lit(lx * 0.3, -420, 420, 0.1), { seed: seed + 1, n: 5200, len: 26 });
  furFill(x, neck, [-130, -630, 110, -450], () => Math.PI / 2, lit(-80, -580, 220, 0.12), { seed: seed + 2, n: 1600, len: 18 });
  furFill(x, head, [-150, -750, 90, -530], (px, py) => Math.atan2(py + 640, px + 30) * 0.4 + Math.PI / 2, lit(-90, -700, 230, 0.15), { seed: seed + 3, n: 3000, len: 13, w: 1.8 });
  furFill(x, earL, [-205, -710, -90, -455], (px) => 1.75 + (px + 150) / 500, lit(-170, -620, 230, 0.12), { seed: seed + 4, n: 1300, len: 26, w: 2.1, color: "#c9a774" });
  furFill(x, earR, [40, -710, 135, -470], (px) => 1.4 + (px - 80) / 500, lit(70, -640, 220, 0.06), { seed: seed + 6, n: 900, len: 26, w: 2.1, color: "#c9a774" });
  hatch(x, (x) => { haunch(x); back(x); }, [-320, -540, 320, 10], 0.7, 9, (px, py) => clamp((px + 40) / 400) * 0.55, { w: 1.3, a: 0.5 });
  // contours: the back line, haunches, head outline
  contour(x, [[-185, -190], [-195, -330], [-160, -440], [-100, -505]], 3.4);
  contour(x, [[185, -190], [195, -330], [160, -440], [100, -505]], 2.6, CREAM, 0.6);
  contour(x, [[-300, -60], [-290, -200], [-210, -290]], 3);
  contour(x, [[300, -60], [290, -200], [210, -290]], 2.4, CREAM, 0.55);
  contour(x, [[-130, -700], [-90, -745], [-20, -752], [50, -730], [80, -690]], 3.2);
  contour(x, [[-60, -40], [0, -10], [60, -40]], 2.2, CREAM, 0.5);
  // ears, muzzle, the collar and the spine
  contour(x, [[-120, -700], [-190, -670], [-200, -560], [-175, -480], [-140, -462], [-104, -505], [-100, -600], [-120, -700]], 3.6);
  contour(x, [[60, -705], [120, -690], [130, -580], [110, -500], [80, -480], [50, -530], [45, -640], [60, -705]], 3);
  contour(x, [[-150, -640], [-200, -625], [-212, -598], [-185, -570], [-120, -566]], 3);
  x.save(); x.fillStyle = "#07080a"; x.beginPath(); x.moveTo(-118, -505); x.quadraticCurveTo(-10, -478, 100, -500); x.lineTo(104, -470); x.quadraticCurveTo(-10, -448, -122, -475); x.closePath(); x.fill();
  x.strokeStyle = CREAM; x.lineWidth = 2.5; x.globalAlpha = 0.85; x.stroke(); x.restore();
  contour(x, [[0, -440], [6, -340], [0, -240]], 2.2, CREAM, 0.45);
  contour(x, [[-110, -440], [-60, -400]], 2.4, CREAM, 0.6);
  contour(x, [[110, -440], [60, -400]], 2, CREAM, 0.45);
  x.restore();
};

/** an engraved door at (cx, floor fy), w × h, ajar: a sliver of warm light down the handle side and under it */
export const etchedDoor = (x, cx, fy, w = 300, h = 520, o = {}) => {
  const x0 = cx - w / 2, y0 = fy - h;
  x.save();
  // the light inside: a thin bright sliver at the right edge, and a glow under the door
  const gap = o.gap ?? 18;
  const g = x.createRadialGradient(x0 + w, fy - h * 0.45, 10, x0 + w, fy - h * 0.45, h * 0.9);
  g.addColorStop(0, "rgba(255,226,170,0.30)");
  g.addColorStop(1, "rgba(255,226,170,0)");
  x.fillStyle = g; x.fillRect(x0 - 300, y0 - 200, w + 700, h + 300);
  x.fillStyle = "#ffe8b8"; x.globalAlpha = 0.95; x.fillRect(x0 + w - gap, y0 + 6, gap, h - 6);
  x.globalAlpha = 0.8; x.fillRect(x0, fy - 6, w, 6);
  x.globalAlpha = 1;
  // the frame and door panel, engraved
  const panel = (x) => x.rect(x0, y0, w - gap, h);
  hatch(x, panel, [x0, y0, x0 + w, fy], Math.PI / 2, 7, (px) => 0.15 + 0.5 * clamp((px - x0) / w), { w: 1.4, a: 0.55 });
  x.strokeStyle = CREAM; x.lineWidth = 5; x.globalAlpha = 0.9;
  x.strokeRect(x0 - 26, y0 - 26, w + 52, h + 26);
  x.lineWidth = 3; x.globalAlpha = 0.6;
  x.strokeRect(x0 + 30, y0 + 40, w - gap - 60, h * 0.36);
  x.strokeRect(x0 + 30, y0 + 70 + h * 0.36, w - gap - 60, h * 0.5);
  x.globalAlpha = 1;
  x.fillStyle = "#d9b54a"; x.beginPath(); x.arc(x0 + w - gap - 30, fy - h * 0.47, 11, 0, Math.PI * 2); x.fill();
  x.restore();
};

/** a small owner from behind (no bag), right arm out to the door handle at (hx, hy) */
export const ownerAtDoor = (x, cx, fy, s, hx, hy) => {
  ownerFromBehind(x, cx, fy, s, { door: false, bare: true });
  // the reaching arm, dark with a cream rim
  const sx = cx + 66 * s, sy = fy - 320 * s;
  x.save();
  x.lineCap = "round";
  x.strokeStyle = CREAM; x.globalAlpha = 0.55; x.lineWidth = 30 * s; x.beginPath(); x.moveTo(sx + 2, sy - 2); x.lineTo(hx + 2, hy - 2); x.stroke();
  x.globalAlpha = 1; x.strokeStyle = "#0b0c0f"; x.lineWidth = 26 * s; x.beginPath(); x.moveTo(sx, sy); x.lineTo(hx, hy); x.stroke();
  x.restore();
};

/**
 * A standing golden-retriever type (V22), facing left, engraved, leaning its weight left into a person's legs: legs
 * slanted under the shifted body, head lowered with the muzzle and cheek pressed in, eye soft and half-closed, tail low.
 * Floor at y ≈ 1040; contact point about (1000, 700).
 */
export const etchedLeanRetriever = (x, o = {}) => {
  const seed = o.seed ?? 22;
  const torso = (x) => { ell(x, 1430, 690, 310, 165, 0.04); ell(x, 1200, 700, 165, 185, 0); ell(x, 1660, 690, 170, 175, 0); };
  const legs = (x) => {
    const leg = (tx, bx, w) => { x.moveTo(tx - w, 760); x.lineTo(tx + w, 760); x.lineTo(bx + w * 0.8, 1025); x.lineTo(bx - w * 0.8, 1025); x.closePath(); };
    leg(1150, 1190, 46); leg(1270, 1310, 44); leg(1620, 1660, 52); leg(1730, 1770, 48);
    ell(x, 1180, 1030, 62, 24); ell(x, 1300, 1030, 58, 22); ell(x, 1652, 1032, 64, 24); ell(x, 1762, 1030, 58, 22);
  };
  const head = (x) => { ell(x, 1060, 560, 128, 112, 0); ell(x, 935, 640, 112, 64, 0.5); ell(x, 1120, 640, 110, 130, 0.3); };
  const ear = (x) => { x.moveTo(1095, 490); x.bezierCurveTo(1185, 500, 1200, 650, 1165, 740); x.bezierCurveTo(1135, 785, 1075, 765, 1070, 715); x.bezierCurveTo(1065, 630, 1065, 540, 1095, 490); };
  const tail = (x) => { x.moveTo(1800, 640); x.bezierCurveTo(1880, 690, 1900, 800, 1880, 900); x.bezierCurveTo(1860, 820, 1820, 740, 1775, 700); x.closePath(); };
  x.save(); x.fillStyle = "#07080a"; x.beginPath(); torso(x); legs(x); head(x); ear(x); tail(x); x.fill(); x.restore();
  furFill(x, tail, [1760, 620, 1910, 910], (px, py) => 1.2 + (py - 640) / 600, litFrom(1820, 680, 260, 0.1), { seed: seed + 2, n: 900, len: 28 });
  furFill(x, legs, [1100, 740, 1830, 1060], () => Math.PI / 2 + 0.12, litFrom(1200, 780, 520, 0.1), { seed: seed + 1, n: 3400, len: 18 });
  furFill(x, torso, [1020, 500, 1850, 880], (px, py) => (px < 1260 ? 1.6 : 0.15 + (py - 690) / 900), litFrom(1240, 560, 620, 0.08), { seed, n: 10000, len: 26 });
  furFill(x, head, [810, 440, 1240, 780], (px, py) => Math.atan2(py - 600, px - 900) * 0.5 + 0.3, litFrom(1010, 500, 330, 0.12), { seed: seed + 3, n: 6000, len: 14, w: 1.8 });
  furFill(x, ear, [1060, 480, 1210, 790], (px) => 1.45 + (px - 1130) / 900, litFrom(1100, 540, 300, 0.06), { seed: seed + 4, n: 1300, len: 30, w: 2.0, color: "#c9a774" });
  hatch(x, torso, [1020, 500, 1850, 880], 0.6, 9, (px, py) => clamp((py - 650) / 300) * 0.55, { w: 1.3, a: 0.5 });
  contour(x, [[1100, 452], [1020, 458], [960, 500], [900, 560], [850, 615]], 4); // brow to nose
  contour(x, [[868, 680], [930, 705], [1010, 702], [1070, 680]], 3.2); // lower jaw, resting
  contour(x, [[1095, 490], [1185, 510], [1200, 650], [1165, 740], [1110, 775], [1070, 715]], 3.2); // ear
  contour(x, [[1190, 480], [1330, 530], [1500, 530], [1660, 520], [1790, 580], [1810, 650]], 3); // back line
  contour(x, [[1080, 760], [1110, 820], [1150, 860]], 3); // chest
  // soft half-closed eye
  const ex = 985, ey = 548;
  x.save();
  x.fillStyle = "#07080a"; x.beginPath(); ell(x, ex, ey + 4, 26, 13, -0.2); x.fill();
  x.strokeStyle = CREAM; x.lineWidth = 3.5; x.globalAlpha = 0.95;
  x.beginPath(); x.ellipse(ex, ey, 31, 20, -0.2, Math.PI * 1.05, Math.PI * 1.95); x.stroke();
  x.globalAlpha = 1; x.fillStyle = CREAM; x.beginPath(); x.arc(ex - 8, ey, 4.5, 0, Math.PI * 2); x.fill();
  x.fillStyle = "#07080a"; x.beginPath(); ell(x, 842, 642, 36, 27, 0.5); x.fill();
  x.strokeStyle = CREAM; x.lineWidth = 2.5; x.beginPath(); x.ellipse(842, 642, 38, 29, 0.5, Math.PI * 1.1, Math.PI * 1.9); x.stroke();
  x.restore();
};

/** an owner seen from the side from the waist down (no face in frame), facing left, a hand resting on a counter */
export const ownerLegsAtCounter = (x, o = {}) => {
  const cx = o.cx ?? 880, fy = o.fy ?? 1040;
  // the counter (engraved): top slab and cabinet front, left of the owner
  const cab = (x) => x.rect(140, 620, 640, fy - 620);
  hatch(x, cab, [140, 620, 780, fy], Math.PI / 2, 8, (px) => 0.12 + 0.35 * clamp((px - 140) / 640), { w: 1.4, a: 0.55 });
  x.save();
  x.strokeStyle = CREAM; x.globalAlpha = 0.9; x.lineWidth = 5;
  x.strokeRect(120, 584, 690, 36);
  x.lineWidth = 3; x.globalAlpha = 0.55;
  x.strokeRect(160, 650, 280, fy - 690); x.strokeRect(470, 650, 280, fy - 690);
  x.restore();
  const body = (x) => {
    x.beginPath();
    x.moveTo(cx - 80, -20); x.lineTo(cx + 85, -20); x.lineTo(cx + 92, 520); x.lineTo(cx - 88, 520); x.closePath(); // torso and hips
    x.moveTo(cx - 80, 500); x.lineTo(cx + 10, 500); x.lineTo(cx - 10, fy - 30); x.lineTo(cx - 70, fy - 30); x.closePath(); // far leg
    x.moveTo(cx - 6, 500); x.lineTo(cx + 88, 500); x.lineTo(cx + 64, fy - 30); x.lineTo(cx + 2, fy - 30); x.closePath(); // near leg
    x.moveTo(cx - 70, fy - 46); x.lineTo(cx - 10, fy - 46); x.lineTo(cx - 6, fy); x.lineTo(cx - 140, fy); x.quadraticCurveTo(cx - 140, fy - 30, cx - 70, fy - 46); // far shoe
    x.moveTo(cx + 2, fy - 46); x.lineTo(cx + 64, fy - 46); x.lineTo(cx + 68, fy); x.lineTo(cx - 70, fy); x.quadraticCurveTo(cx - 70, fy - 30, cx + 2, fy - 46); // near shoe
    // the arm, down and forward to the counter top
    x.moveTo(cx - 40, 120); x.lineTo(cx + 10, 130); x.lineTo(cx - 190, 585); x.lineTo(cx - 250, 575); x.closePath();
    x.moveTo(cx - 300, 572); x.lineTo(cx - 180, 566); x.lineTo(cx - 182, 592); x.lineTo(cx - 300, 594); x.closePath(); // hand flat on the top
  };
  const g = x.createRadialGradient(cx + 60, 420, 40, cx + 60, 420, 620);
  g.addColorStop(0, "rgba(255,226,170,0.16)"); g.addColorStop(1, "rgba(255,226,170,0)");
  x.fillStyle = g; x.fillRect(cx - 600, -100, 1200, 1200);
  x.save(); x.lineJoin = "round"; x.strokeStyle = CREAM; x.globalAlpha = 0.85; x.lineWidth = 7; body(x); x.stroke(); x.restore();
  x.fillStyle = "#101216"; body(x); x.fill();
};
