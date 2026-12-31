
// ── V32 helpers ─────────────────────────────────────────────────────────────────────────────────────────────────────
const PUG = { color: "#d6b27a", dark: "#4a3a2c", light: "#f0dfbc" };      // a flat-faced type
const YORKIE = { color: "#a07a52", dark: "#3e4553", light: "#d9b27c" };   // a Yorkshire terrier type
/** where the standing dog's parts are (dog at dx, 900, scale s, facing right) */
const HEAD = (dx, s) => [dx + 150 * s, 900 - 300 * s], CHEST = (dx, s) => [dx + 120 * s, 900 - 160 * s], PAWS = (dx, s) => [dx + 110 * s, 900 - 30 * s];
/** the owner (right, facing left) reaching toward the dog's head; the dog ducks away as the hand comes (duck 0..1) */
const patScene = (x, t, u, d, o = {}) => vd(x, t, u, d, (x) => {
  const r = o.reach ?? ramp(u, 0.15, 0.7, E.out), dk = (o.duck ?? 1) * r, dx = o.dx ?? 760, s = o.ds ?? 0.9;
  if (o.under) o.under(x, dx, s);
  dog(x, { x: dx - 30 * dk, y: 900, s, rim: WARM, eyes: dk > 0.5 ? "closed" : "dot", ear: lerp(0.5, 0.05, dk), head: 30 * dk, look: 0.4, tail: lerp(10, -12, dk), ...(o.dog || {}) });
  owner(x, { x: o.ox ?? 1060, y: 900, flip: true, pose: pose({ armR: [lerp(10, 52, r), lerp(0, 18, r)], lean: 16 * r }) });
  if (o.extra) o.extra(x, dx, s);
});
/** the owner kneeling to scratch the dog's chest; the dog leans in, happy */
const chestScene = (x, t, u, d, o = {}) => vd(x, t, u, d, (x) => {
  const r = o.reach ?? ramp(u, 0.15, 0.7, E.out), dx = o.dx ?? 780, s = 0.9;
  if (o.under) o.under(x, dx, s);
  at(x, dx, 900, (o.lean ?? 0) * -4, 1, 1, () => dog(x, { x: 0, y: 0, s, rim: WARM, eyes: o.eyes ?? "happy", ear: 0.5, head: -6, look: 0.4, tail: wag(t, 0.8), ...(o.dog || {}) }));
  if (o.owner !== false) owner(x, { x: o.ox ?? 1180, y: 900, flip: true, pose: pose({ bob: 140, lean: 10, legL: [85, -90], legR: [5, -85], armR: [lerp(30, 72, r), lerp(10, 30, r)], armL: [48, 22] }) });
  if (o.extra) o.extra(x, dx, s);
});
/** tug: the dog (left, play bow) and the owner or a grey handler (right) on a rope */
const tugScene = (x, t, u, d, o = {}) => vd(x, t, u, d, (x) => {
  const dx = o.dx ?? 700, s = 0.85, ox = o.ox ?? 1260, who = o.grey ? grey : owner, w = Math.sin(t * (o.drill ? 2 : 7)) * (o.drill ? 4 : 14);
  if (o.under) o.under(x);
  dog(x, { x: dx + w, y: 900, s, bow: o.drill ? 0 : 0.6, rim: WARM, eyes: o.eyes ?? (o.drill ? "dot" : "happy"), ear: o.drill ? 0.15 : 0.8, look: 0.3, tail: o.drill ? -8 : wag(t, 1.2), ...(o.dog || {}) });
  who(x, { x: ox, y: 900, flip: true, pose: pose({ armR: [72, 8], armL: o.drill ? [100, 60] : [20, 30], lean: o.drill ? -4 : 6 }) });
  tug(x, dx + w + 200 * s, 900 - 235 * s + (o.drill ? 0 : 30), ox - 130, 640, u);
  if (o.extra) o.extra(x);
});
/** an eye, with a red arrow rising beside it (up 0..1) */
const eyeIcon = (x, cx, cy, s = 1, up = 0) => at(x, cx, cy, 0, s, s, () => {
  path(x, "M -160 0 Q 0 -120 160 0 Q 0 120 -160 0 Z", "#f6efe2");
  circle(x, 0, 0, 60, "#7a5232"); circle(x, 0, 0, 28, "#11131a"); circle(x, -16, -16, 11, "#ffffff");
  if (up > 0) alpha(x, Math.min(1, up * 2), () => { const top = -40 - 70 * up; line(x, 240, 70, 240, top + 20, 18, RED); path(x, `M 205 ${top + 30} L 240 ${top - 20} L 275 ${top + 30} Z`, RED); });
});
/** a lifespan bar growing from the left (yrs sets the length; no axis, no ticks) */
const lifeBar = (x, y, yrs, k, col) => { rect(x, 300, y - 34, 1020, 68, rgba("#f6efe2", 0.1), 34); rect(x, 300, y - 34, Math.max(68, 60 * yrs * k), 68, col, 34); };
/** a wide (overweight) or regular dog */
const wideDog = (x, cx, y, s, wide, o = {}) => at(x, cx, y, 0, wide ? 1.28 : 1, 1, () => dog(x, { x: 0, y: 0, s, rim: WARM, eyes: "dot", ear: 0.5, tail: 14, ...o }));
/** a plain door on the void, with chew marks at the bottom (chew 0..1) */
const doorIcon = (x, cx, by, chew = 0) => {
  rect(x, cx - 170, by - 560, 340, 560, "#8a5a36", 10); rect(x, cx - 140, by - 530, 280, 220, "#7a4d2d", 8); rect(x, cx - 140, by - 280, 280, 230, "#7a4d2d", 8); circle(x, cx + 120, by - 290, 16, "#e9c27a");
  if (chew > 0) alpha(x, chew, () => { for (let j = 0; j < 6; j++) line(x, cx - 120 + j * 22, by - 10, cx - 110 + j * 24, by - 90 - (j % 3) * 30, 8, "#e8cba0"); });
};
/** the three-bowl test: a bowl that pays (left), one that doesn't (right), and an unclear one between */
const bowlTest = (x, u, mid = 0, look = 0) => {
  at(x, 420, 880, 0, 1.8, 1.8, () => bowl(x, 0, 0, 1)); at(x, 1500, 880, 0, 1.8, 1.8, () => bowl(x, 0, 0, 0, "#6b7280"));
  alpha(x, mid, () => { at(x, 1180, 880, 0, 1.8, 1.8, () => bowl(x, 0, 0, 0, "#8a8f9a")); qMark(x, 1180, 640, mid, GOLD); });
};
const ownerSmile = { eyes: "dot", mouth: "smile" };
