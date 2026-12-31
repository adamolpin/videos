// ── V34 helpers: the older dog ───────────────────────────────────────────────────────────────────────────────────────
const OLD = { color: "#c9a274", dark: "#8c6f52", light: "#efe4d2" };   // the older tan dog: paler, greyer
const MOON = "#8fb8ff";
/** the night corner: a dark room, two walls meeting at x 1560, a cold moonlight pool; the older dog, nose to the corner.
 *  o.door: the warm lit doorway at the left (k); o.owner: owner options (in the doorway); o.dog: dog overrides */
const nightCorner = (x, t, u, d, o = {}) => {
  const c = o.cam || {};
  layer(x, { cam: { cx: c.cx ?? 960, cy: c.cy ?? 540, s: push(u, d, c.s0 ?? 1, c.s1) } }, (x) => {
    rect(x, -200, -200, 2320, 1480, "#0b0e16");
    path(x, "M 1000 905 L 1560 860 L 1560 120 L 1000 60 Z", "rgba(70,92,140,0.18)");
    path(x, "M 1560 860 L 2120 905 L 2120 60 L 1560 120 Z", "rgba(40,55,90,0.22)");
    line(x, 1560, 120, 1560, 860, 4, "rgba(170,200,255,0.35)");
    glow(x, 1470, 740, 560, MOON, 0.32);
    line(x, 400, 905, 1560, 860, 3, "rgba(200,220,255,0.25)"); line(x, 1560, 860, 2120, 905, 3, "rgba(200,220,255,0.25)");
    const dk = o.door ?? 0;
    if (dk > 0) alpha(x, dk, () => { glow(x, 765, 660, 300, "#ffbe6e", 0.35); rect(x, 640, 430, 250, 475, "#e9b26a"); rect(x, 624, 414, 16, 491, "#3a2a1c"); rect(x, 890, 414, 16, 491, "#3a2a1c"); rect(x, 624, 414, 282, 16, "#3a2a1c"); });
    if (o.owner) owner(x, { x: 765, y: 905, s: 0.62, ...o.owner });
    if (o.dog !== null) dog(x, { x: 1270, y: 880, s: 1.05, eyes: "dot", ear: 0, head: 34, look: 0.9, tail: -34 + 3 * Math.sin(t * 0.8), rim: MOON, ...OLD, ...(o.dog || {}) });
    if (o.extra) o.extra(x);
  });
};
/** a door seen flat: hinges on the left edge, the handle on the right; the light gap glows on the handle side */
const hingeDoor = (x, t, u, d, o = {}) => vd(x, t, u, d, (x) => {
  const cx = o.cx ?? 1060, by = 900, g = o.gap ?? 1;
  glow(x, cx + 180, by - 300, 220, GOLD, 0.35 * g);
  rect(x, cx - 190, by - 600, 380, 600, "#3a2a1c", 8);
  rect(x, cx - 170, by - 580, 340, 580, "#8a5a36", 6);
  rect(x, cx - 140, by - 550, 280, 220, "#7a4d2d", 8); rect(x, cx - 140, by - 300, 280, 240, "#7a4d2d", 8);
  [by - 500, by - 140].forEach((y) => rect(x, cx - 180, y, 22, 64, "#c9b28a", 4));
  circle(x, cx + 125, by - 300, 17, "#e9c27a");
  rect(x, cx + 168, by - 580, 10, 580, rgba(GOLD, 0.85 * g), 3);
  if (o.dog !== null) dog(x, { x: o.dx ?? cx - 420, y: by, s: 0.85, sit: 1, rim: WARM, eyes: "dot", ear: 0.3, look: 0.3, tail: 0, ...OLD, ...(o.dog || {}) });
  if (o.extra) o.extra(x);
}, "#1d2438");
/** the older dog stuck behind a sofa, its head poking out toward the wall */
const stuckSofa = (x, t, u, d, o = {}) => vd(x, t, u, d, (x) => {
  rect(x, 1600, 160, 520, 760, "#2a3350");
  dog(x, { x: 1430, y: 900, s: 0.9, rim: WARM, eyes: "dot", ear: 0.2, look: 0.7, head: 4 + 3 * Math.sin(t * 2), tail: -10, ...OLD });
  rect(x, 620, 640, 820, 260, "#4a5d86", 34); rect(x, 560, 560, 130, 340, "#3f5176", 30); rect(x, 1360, 560, 130, 340, "#3f5176", 30); rect(x, 690, 600, 680, 90, "#566a96", 26);
  if (o.extra) o.extra(x);
}, "#1d2438");
/** the seven areas, as a strip of pills along the bottom: n lit, cur highlighted gold */
const AREAS = ["LOST", "CONNECTION", "SLEEP", "ACCIDENTS", "MEMORY", "ACTIVITY", "ANXIETY"];
const areaRow = (x, n, cur = -1, k = 1) => alpha(x, k, () => AREAS.forEach((s, j) => {
  const cx = 186 + j * 258, on = j < n, hi = j === cur;
  rect(x, cx - 120, 930, 240, 56, hi ? GOLD : on ? rgba("#f6efe2", 0.85) : rgba("#f6efe2", 0.1), 28);
  text(x, s, cx, 968, { size: 26, weight: 800, fill: on || hi ? "#1d2438" : rgba("#f6efe2", 0.4), align: "center" });
}));
/** seven dog icons in a row, the middle one (index 3) glowing: "about one in seven" */
const sevenDogs = (x, u, lit = 1, t0 = 0.1, y = 640) => { for (let j = 0; j < 7; j++) iconPop(x, ramp(u, t0 + 0.07 * j, t0 + 0.07 * j + 1), 300 + j * 220, y, () => { if (j === 3) glow(x, 0, -40, 170, GOLD, 0.55 * lit); dog(x, { x: -60, y: 60, s: 0.42, ...(j === 3 ? OLD : GREYDOG), rim: j === 3 ? WARM : null, eyes: "dot", ear: 0.4, tail: 0 }); }); };
/** a crescent moon */
const moon = (x, cx, cy, s = 1, k = 1) => alpha(x, k, () => at(x, cx, cy, -0.3, s, s, () => { glow(x, 0, 0, 160, MOON, 0.3); path(x, "M 0 -80 A 80 80 0 1 0 0 80 A 58 80 0 1 1 0 -80 Z", "#eef3ff"); }));
/** a small puddle on the floor */
const floorPuddle = (x, cx, cy, k = 1) => alpha(x, k, () => { ellipse(x, cx, cy, 120 * k, 26 * k, rgba(ICE, 0.55)); ellipse(x, cx - 30, cy - 6, 40 * k, 8 * k, rgba("#ffffff", 0.35)); });
/** a capsule, a pill bottle and a food bowl (diets, supplements, medications) */
const capsule = (x, cx, cy, s = 1) => at(x, cx, cy, -0.5, s, s, () => { rect(x, -70, -30, 140, 60, "#f6efe2", 30); rect(x, 0, -30, 70, 60, "#3a7bd5", 30); rect(x, 0, -30, 30, 60, "#3a7bd5"); });
const bottle = (x, cx, cy, s = 1) => at(x, cx, cy, 0, s, s, () => { rect(x, -70, -90, 140, 180, "#e6a03a", 22); rect(x, -80, -130, 160, 50, "#f6efe2", 12); rect(x, -50, -30, 100, 70, "#f6efe2", 8); });
/** a small notebook with dated lines */
const notebook = (x, cx, cy, n = 3, s = 1) => at(x, cx, cy, -0.04, s, s, () => {
  rect(x, -200, -240, 400, 480, "#f6efe2", 14); rect(x, -200, -240, 400, 70, "#3a7bd5", 14);
  for (let j = 0; j < 5; j++) { rect(x, -160, -130 + j * 70, 70, 26, j < n ? GOLD : "#e6dfd2", 6); rect(x, -70, -127 + j * 70, 230, 20, j < n ? "#b9b2a6" : "#e6dfd2", 6); }
});
/** a lightning bolt (pain) */
const bolt = (x, cx, cy, s = 1, col = GOLD) => at(x, cx, cy, 0, s, s, () => path(x, "M 20 -110 L -50 10 L 0 10 L -20 110 L 50 -10 L 0 -10 Z", col));
/** the dog pacing back and forth across the floor at night */
const pacer = (x, t, o = {}) => { const ph = t * (o.rate ?? 0.7), px = (o.cx ?? 960) + (o.w ?? 420) * Math.sin(ph); dog(x, { x: px, y: o.y ?? FLOOR, s: o.s ?? 0.75, flip: Math.cos(ph) < 0, walk: t * 22, rim: o.rim ?? MOON, eyes: "dot", ear: 0.3, tail: -10, ...OLD, ...(o.dog || {}) }); };
/** a winding dotted path with the dog on it (aimless wandering / a new route) */
const loopPath = (x, k, col = rgba("#f6efe2", 0.5)) => { x.save(); x.strokeStyle = col; x.lineWidth = 8; x.setLineDash([14, 16]); x.lineCap = "round"; x.beginPath(); x.moveTo(300, 820); x.bezierCurveTo(600, 500, 900, 940, 1100, 700); x.bezierCurveTo(1300, 460, 1600, 900, 1500, 620); x.stroke(); x.restore(); };
/** the busy-mind treat search: three cups, a treat under one, the dog sniffing along */
const cups = (x, t, u, o = {}) => { [700, 1000, 1300].forEach((cx, j) => { if (j === 2 && (o.lift ?? 0) > 0) alpha(x, o.lift, () => treat(x, cx, 860)); at(x, cx, 880 - 90 * (j === 2 ? o.lift ?? 0 : 0), 0, 1, 1, () => path(x, "M -80 0 L -55 -130 L 55 -130 L 80 0 Z", "#d24a4a")); }); };
/** the owner holding a notebook (writing the changes down) */
const ownerNotes = (x, o = {}) => { owner(x, { x: o.x ?? 760, y: o.y ?? FLOOR, flip: o.flip ?? false, pose: pose({ armR: [40, 70], armL: [30, 80] }) }); notebook(x, (o.x ?? 760) + (o.flip ? -70 : 70), (o.y ?? FLOOR) - 330, o.n ?? 3, 0.28); };
/** the older dog lying on its bed, sleeping */
const sleepyDog = (x, t, cx, k = 1, o = {}) => { dogBed(x, cx, FLOOR - 20, 1.2); dog(x, { x: cx - 120, y: FLOOR - 30, s: 0.75, lie: 1, eyes: "closed", ear: 0.2, tail: -6, rim: WARM, ...OLD, ...o }); zzz(x, t, cx + 40, FLOOR - 230, k); };
const CUE = pose({ armR: [112, 36] });
