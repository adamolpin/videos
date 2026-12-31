
// ── V33 helpers ─────────────────────────────────────────────────────────────────────────────────────────────────────
const LAB = { color: "#e7c98e", dark: "#b8945a", light: "#f6ead0" };
const GOLDEN = { color: "#d99a45", dark: "#9a6328", light: "#f2d3a0" };
/** a small light-blue tear (k scales it in) */
const tearDrop = (x, cx, cy, k = 1) => { if (k <= 0) return; at(x, cx, cy, 0, k, k, () => { x.save(); x.fillStyle = "#8fd0ff"; x.shadowColor = "rgba(143,208,255,0.8)"; x.shadowBlur = 14; x.beginPath(); x.moveTo(0, -22); x.quadraticCurveTo(-14, 4, -8, 16); x.arc(0, 12, 9, Math.PI, 0, true); x.quadraticCurveTo(14, 4, 0, -22); x.fill(); x.restore(); }); };
/** the owner seated on a low step; flip = facing left (the dog on the left), else facing right */
const sitOwner = (x, cx, o = {}) => {
  const f = o.flip ?? true;
  rect(x, cx + (f ? -100 : -160), 735, 260, 165, "#5a4330", 10);
  owner(x, { x: cx, y: 900, s: 0.9, flip: f, pose: pose({ bob: 105, lean: o.lean ?? 14, tilt: o.tilt ?? 10, legL: [82, 86], legR: [78, 82], armR: o.armR ?? [40, 60], armL: [30, 70] }) });
  if (o.tear) tearDrop(x, cx + (f ? -70 : 70), 528, o.tear);
};
/** the dog sitting at the owner's knee, chin up, eyes on the face (cx = owner x; flip as sitOwner) */
const kneeDog = (x, t, cx, o = {}) => { const f = o.flip ?? true; dog(x, { x: cx + (f ? -490 : 490), y: 900, s: 1.25, sit: 1, flip: !f, eyes: o.eyes ?? "wide", ear: 0.3, look: -0.6, head: -16, tail: wag(t, 0.3), rim: WARM, ...(o.dog || {}) }); };
/** the hard-day scene: the owner on the step (right), the dog arriving from the left (come 0..1, or null for no dog) */
const sadSit = (x, t, u, d, o = {}) => vd(x, t, u, d, (x) => {
  glow(x, 1300, 640, 520, "#ffd9a6", 0.18);
  const c = o.come;
  if (c !== null && c !== undefined && c < 1) dog(x, { x: lerp(200, 990, c), y: 900, s: 1.25, rim: WARM, eyes: "dot", ear: 0.4, tail: wag(t, 0.4), walk: c > 0 ? t * 24 : undefined });
  else if (c === 1) kneeDog(x, t, 1480, o);
  sitOwner(x, 1480, { tear: o.tear ?? 1, armR: o.armR });
  if (o.extra) o.extra(x);
}, o.tint);
/** a grey person standing, a tear on their face (k) */
const greyCry = (x, cx, k = 1, flip = false, s = 1) => { grey(x, { x: cx, y: 900, s, flip, pose: pose({ armR: [30, 120], armL: [30, 120], tilt: 8 }) }); tearDrop(x, cx + (flip ? -30 : 30) * s, 900 - 560 * s, k); };
/** the door test: a wall with a door (open 0..1) on the right; a grey person behind it */
const doorTest = (x, t, u, o = {}) => {
  rect(x, 1330, 300, 40, 600, "#3a4466", 6);
  const op = o.open ?? 0;
  rect(x, 1350, 360, 22, 540, "#2b3554");
  at(x, 1370, 360, 0, 1 - 0.85 * op, 1, () => { rect(x, 0, 0, 260, 540, "#8a5a36", 8); circle(x, 230, 280, 14, "#e9c27a"); });
  grey(x, { x: 1680, y: 900, s: 0.85, pose: pose({ armR: [30, 120], armL: [30, 120], tilt: 6 }) });
  if (o.cry) tearDrop(x, 1680 + 26, 900 - 480, o.cry);
  if (o.hum) thought(x, 1580, 230, "HMM-HMM", o.hum);
  const w = o.walk ?? 0;
  dog(x, { x: lerp(560, 1220, w), y: 900, s: 0.85, rim: WARM, eyes: "dot", ear: 0.6, look: 0.2, tail: wag(t, 0.6), walk: w > 0 && w < 1 ? t * 24 : undefined, ...(o.dog || {}) });
};
/** a sample vial (glass, a coloured fill, a cap) */
const vial = (x, cx, cy, col, k = 1, lit = 0) => alpha(x, k, () => {
  if (lit) glow(x, cx, cy, 160, col, 0.4 * lit);
  rect(x, cx - 50, cy - 130, 100, 260, rgba("#f6efe2", 0.25), 40); rect(x, cx - 40, cy - 20, 80, 140, col, 34); rect(x, cx - 58, cy - 160, 116, 44, "#c9ced6", 12);
});
/** a heartbeat line (rate: beats over the width) */
const pulse = (x, cx, cy, w, t, rate, col = RED) => {
  x.save(); x.strokeStyle = col; x.lineWidth = 10; x.lineJoin = "round"; x.lineCap = "round"; x.beginPath();
  for (let i = 0; i <= 240; i++) { const px = cx - w / 2 + (w * i) / 240, ph = ((i / 240) * rate - t * rate * 0.4) % 1, q = ph < 0 ? ph + 1 : ph; const py = cy - (q > 0.45 && q < 0.5 ? 120 : q >= 0.5 && q < 0.55 ? -60 : 0); i ? x.lineTo(px, py) : x.moveTo(px, py); }
  x.stroke(); x.restore();
};
/** the hard-day scene for the last 20 s: owner seated at the left facing right, dog close at his knee (right third clear) */
const endSit = (x, t, u, o = {}) => endStage(x, (x) => { sitOwner(x, 360, { flip: false, tear: o.tear ?? 0 }); if (o.dog !== false) dog(x, { x: o.dx ?? 820, y: FLOOR + 30, s: 1.1, sit: 1, flip: true, eyes: o.eyes ?? "happy", ear: 0.4, look: -0.5, head: -14, tail: wag(t, 0.6), rim: WARM }); if (o.extra) o.extra(x); });
/** a sound wave at a readable size */
const wave = (x, cx, cy, u, col = GOLD, k = 1, s = 2.6) => at(x, cx, cy, 0, s, s, () => soundWave(x, 0, 0, u, col, k));
