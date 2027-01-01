// paint.js — V35 "5 Truths About Dogs Who Always Wait by the Door": the painted-still format.
// Each shot is one of Pod's painted images with a gentle Ken Burns move (framing from projects/dog-door/framing.py,
// built into timeline.js), a colour grade where the manifest asked for one, rain on the street shots, comic pop-up
// keyword stickers, the truth title cards and the end card. Shared by the long video and the Shorts.
import { SHOTS } from "./timeline.js";

const ease = (k) => (k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;

export const shotAt = (t) => {
  let lo = 0, hi = SHOTS.length - 1;
  while (lo < hi) {
    const m = (lo + hi + 1) >> 1;
    if (SHOTS[m].t0 <= t) lo = m;
    else hi = m - 1;
  }
  return lo;
};

// the view (center in image-normalized coords + zoom) of a shot at local progress k
export const viewOf = (s, u) => {
  const d = s.t1 - s.t0;
  if (s.seq) {
    const j = Math.min(s.seq.length - 1, Math.floor((u / d) * s.seq.length));
    const [c, z] = s.seq[j];
    const kk = ((u / d) * s.seq.length) % 1;
    return { c, z: z * (1 + 0.03 * kk) };
  }
  const k = ease(clamp(u / d, 0, 1)) * 0.85 + clamp(u / d, 0, 1) * 0.15;
  return { c: [lerp(s.c0[0], s.c1[0], k), lerp(s.c0[1], s.c1[1], k)], z: lerp(s.z0, s.z1, k) };
};

// draw the image so the view fills the box (bx, by, bw, bh)
export const drawView = (x, img, v, bx, by, bw, bh) => {
  const iw = img.naturalWidth, ih = img.naturalHeight;
  // visible image region for this zoom, matching the box aspect
  let vw = iw / v.z, vh = vw * (bh / bw);
  if (vh > ih / v.z) { vh = ih / v.z; vw = vh * (bw / bh); }
  let cx = v.c[0] * iw, cy = v.c[1] * ih;
  cx = clamp(cx, vw / 2, iw - vw / 2);
  cy = clamp(cy, vh / 2, ih - vh / 2);
  x.imageSmoothingEnabled = true;
  x.imageSmoothingQuality = "high";
  x.drawImage(img, cx - vw / 2, cy - vh / 2, vw, vh, bx, by, bw, bh);
};

const fillOp = (x, op, col, bx, by, bw, bh) => {
  x.save();
  x.globalCompositeOperation = op;
  x.fillStyle = col;
  x.fillRect(bx, by, bw, bh);
  x.restore();
};

export const grade = (x, s, u, bx, by, bw, bh) => {
  const k = clamp(u / (s.t1 - s.t0), 0, 1);
  const cool = (a) => { fillOp(x, "multiply", `rgba(150,175,235,${a})`, bx, by, bw, bh); };
  const warm = (a) => { fillOp(x, "soft-light", `rgba(255,170,70,${a})`, bx, by, bw, bh); };
  const dim = (a) => { fillOp(x, "source-over", `rgba(0,0,10,${a})`, bx, by, bw, bh); };
  switch (s.g) {
    case "cool": cool(0.55); break;
    case "warm": warm(0.45); break;
    case "dim": dim(0.15 + 0.2 * k); break;
    case "bright": fillOp(x, "screen", "rgba(255,240,215,0.16)", bx, by, bw, bh); break;
    case "w2c": warm(0.4 * (1 - k)); cool(0.55 * k); break;
    case "cooldim": cool(0.6); dim(0.2); break;
    case "cooldimramp": cool(0.6 * k); dim(0.28 * k); break;
    case "glow": {
      const gc = s.gc || [0.5, 0.5];
      const v = viewOf(s, u);
      const px = bx + bw / 2 + (gc[0] - v.c[0]) * v.z * bw, py = by + bh / 2 + (gc[1] - v.c[1]) * v.z * bh;
      const r = x.createRadialGradient(px, py, 0, px, py, bw * 0.45);
      r.addColorStop(0, `rgba(255,200,90,${0.35 + 0.1 * Math.sin(u * 2)})`);
      r.addColorStop(1, "rgba(255,200,90,0)");
      x.save(); x.globalCompositeOperation = "screen"; x.fillStyle = r; x.fillRect(bx, by, bw, bh); x.restore();
      break;
    }
    default:
  }
};

// deterministic rain streaks over the street shots (the animated opening + the return to the street)
const RAIN = Array.from({ length: 260 }, (_, i) => {
  const r = (n) => { const s = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return s - Math.floor(s); };
  return { x: r(1), y: r(2), sp: 0.9 + r(3) * 0.8, l: 14 + r(4) * 26, a: 0.12 + r(5) * 0.22 };
});
export const rain = (x, t, bx, by, bw, bh) => {
  x.save();
  x.beginPath();
  x.rect(bx, by, bw, bh);
  x.clip();
  x.lineCap = "round";
  for (const d of RAIN) {
    const yy = ((d.y + t * d.sp * 1.1) % 1) * (bh + 80) - 40;
    const xx = ((d.x + t * 0.05) % 1) * bw;
    x.strokeStyle = `rgba(210,225,255,${d.a})`;
    x.lineWidth = 1.6 * (bw / 1920);
    x.beginPath();
    x.moveTo(bx + xx, by + yy);
    x.lineTo(bx + xx - d.l * 0.18 * (bw / 1920), by + yy + d.l * (bw / 1920));
    x.stroke();
  }
  x.restore();
};

const COLS = {
  yellow: { bg: "#FFD23F", fg: "#1b1b1b" },
  white: { bg: "#FFF8EC", fg: "#1b1b1b" },
  red: { bg: "#E63946", fg: "#FFFFFF" },
};
const FONT = (px) => `italic 800 ${px}px "Open Sans"`;

const rrect = (x, a, b, w, h, r) => {
  x.beginPath();
  x.moveTo(a + r, b);
  x.arcTo(a + w, b, a + w, b + h, r);
  x.arcTo(a + w, b + h, a, b + h, r);
  x.arcTo(a, b + h, a, b, r);
  x.arcTo(a, b, a + w, b, r);
  x.closePath();
};

// comic pop-up sticker: tilted rounded card, thick dark outline, hard offset shadow; pops with overshoot
export const sticker = (x, txt, col, cx, cy, rot, age, sc = 1) => {
  if (age < 0) return;
  const k = clamp(age / 0.28, 0, 1);
  const pop = k < 1 ? (k < 0.6 ? lerp(0.2, 1.14, ease(k / 0.6)) : lerp(1.14, 1, ease((k - 0.6) / 0.4))) : 1;
  const c = COLS[col] || COLS.yellow;
  const px = 70 * sc;
  x.save();
  x.font = FONT(px);
  const tw = x.measureText(txt).width;
  const w = tw + 56 * sc, h = px * 1.55;
  x.translate(cx, cy);
  x.rotate((rot * Math.PI) / 180);
  x.scale(pop, pop);
  x.globalAlpha = clamp(k * 3, 0, 1);
  x.fillStyle = "rgba(0,0,0,0.55)";
  rrect(x, -w / 2 + 9 * sc, -h / 2 + 10 * sc, w, h, 16 * sc);
  x.fill();
  x.fillStyle = c.bg;
  x.strokeStyle = "#151515";
  x.lineWidth = 7 * sc;
  rrect(x, -w / 2, -h / 2, w, h, 16 * sc);
  x.fill();
  x.stroke();
  x.fillStyle = c.fg;
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.fillText(txt, 0, px * 0.04);
  x.restore();
};

// the truth title cards (and the main title): a big outlined comic number + a strip with the line
export const titleCard = (x, big, sub, age, cx, cy, sc = 1) => {
  if (age < 0) return;
  const k = clamp(age / 0.35, 0, 1);
  const pop = k < 0.6 ? lerp(0.3, 1.1, ease(k / 0.6)) : lerp(1.1, 1, ease((k - 0.6) / 0.4));
  x.save();
  x.translate(cx, cy);
  x.save();
  x.rotate(-0.04);
  x.scale(pop, pop);
  x.globalAlpha = clamp(k * 3, 0, 1);
  x.font = FONT(150 * sc);
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.lineJoin = "round";
  x.fillStyle = "rgba(0,0,0,0.5)";
  x.fillText(big, 10 * sc, 12 * sc);
  x.strokeStyle = "#151515";
  x.lineWidth = 22 * sc;
  x.strokeText(big, 0, 0);
  x.fillStyle = "#FFD23F";
  x.fillText(big, 0, 0);
  x.restore();
  const k2 = clamp((age - 0.25) / 0.3, 0, 1);
  if (k2 > 0) {
    x.globalAlpha = k2;
    x.font = FONT(56 * sc);
    const tw = x.measureText(sub).width;
    const w = tw + 60 * sc, h = 82 * sc, yy = 118 * sc + (1 - ease(k2)) * 20;
    x.fillStyle = "rgba(0,0,0,0.5)";
    rrect(x, -w / 2 + 8 * sc, yy - h / 2 + 9 * sc, w, h, 14 * sc);
    x.fill();
    x.fillStyle = "#FFF8EC";
    x.strokeStyle = "#151515";
    x.lineWidth = 6 * sc;
    rrect(x, -w / 2, yy - h / 2, w, h, 14 * sc);
    x.fill();
    x.stroke();
    x.fillStyle = "#1b1b1b";
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText(sub, 0, yy + 2 * sc);
  }
  x.restore();
};

// end card (long video): LIKE / SUBSCRIBE / WATCH NEXT on the left, the right third stays clear for the end screen
export const endCard = (x, age) => {
  const items = [["LIKE", "white"], ["SUBSCRIBE", "red"], ["WATCH NEXT", "yellow"]];
  items.forEach(([txt, col], j) => sticker(x, txt, col, 300, 420 + j * 130, [-3, 2, -2][j], age - j * 0.35, 0.85));
};

// one frame of a shot into a box (long video: the whole frame; Shorts: the picture window)
export const paintShot = (x, IMGS, t, bx, by, bw, bh, opts = {}) => {
  const i = shotAt(t);
  const s = SHOTS[i];
  const u = t - s.t0;
  const img = IMGS[s.f];
  const v = viewOf(s, u);
  if (img) drawView(x, img, v, bx, by, bw, bh);
  else { x.fillStyle = "#111"; x.fillRect(bx, by, bw, bh); }
  // pose swap: a second still of the same shot (shot_NNN_b.jpg) snaps or quick-dissolves in on the beat (s.bt),
  // drawn with the SAME view so the Ken Burns move runs continuously across A and B
  if (s.fb && IMGS[s.fb] && u >= s.bt) {
    const k = s.bd > 0 ? Math.min(1, (u - s.bt) / s.bd) : 1;
    x.save();
    x.globalAlpha = k;
    drawView(x, IMGS[s.fb], v, bx, by, bw, bh);
    x.restore();
  }
  if (s.g) grade(x, s, u, bx, by, bw, bh);
  if (s.rain) rain(x, t, bx, by, bw, bh);
  const S = bw / 1920;
  if (s.title && !opts.noTitle) titleCard(x, s.title.big, s.title.sub, u - s.title.at, bx + (s.title.x || 960) * S, by + (s.n === 14 ? 330 : 220) * S, S);
  if (s.st && !opts.noSticker) sticker(x, s.st.txt, s.st.col, bx + s.st.x * S, by + s.st.y * S, s.st.rot, u - s.st.at, S * (opts.stickerScale || 1));
  return s;
};
