// ── V31 helpers ────────────────────────────────────────────────────────────────────────────────────────────────────
const GREYDOG = { color: "#9aa0a8", dark: "#6b7078", light: "#d3d7dc" };
const POODLE = { color: "#efe0c2", dark: "#c4ad84", light: "#fbf4e6" };
const SABLE = { color: "#c98a46", dark: "#5a3a22", light: "#f4ead8" }; // a Shetland sheepdog type
const BASENJI = { color: "#c6763a", dark: "#7a4524", light: "#f2e2cc" }; // an "old breed" type
const DEG = Math.PI / 180;
/** the park: a pale sky, soft hills, two round trees, grass */
const park = (x, t, u, d, o = {}) => {
  const c = o.cam || {};
  layer(x, { cam: { cx: c.cx ?? 960, cy: c.cy ?? 540, s: push(u, d, c.s0 ?? 1, c.s1) } }, (x) => {
    x.fillStyle = linGrad(x, 0, 0, 0, FLOOR, [[0, "#8fc1e6"], [1, "#d9ecf5"]]);
    x.fillRect(-400, -400, W + 800, FLOOR + 400);
    ellipse(x, 420, FLOOR + 40, 900, 260, "#86bd73");
    ellipse(x, 1600, FLOOR + 60, 900, 230, "#79b268");
    [[180, 0.9], [1780, 1.05]].forEach(([tx, s]) => { rect(x, tx - 18 * s, FLOOR - 300 * s, 36 * s, 300 * s, "#7a5638", 8); circle(x, tx, FLOOR - 360 * s, 150 * s, "#4f9a52"); circle(x, tx - 90 * s, FLOOR - 300 * s, 100 * s, "#5aa65c"); circle(x, tx + 90 * s, FLOOR - 300 * s, 100 * s, "#5aa65c"); });
    rect(x, -400, FLOOR, W + 800, H - FLOOR + 400, "#6aa85c");
    rect(x, -400, FLOOR, W + 800, 10, rgba("#ffffff", 0.18));
    if (o.extra) o.extra(x);
  });
};
/** a fluffy dog: a soft halo of fur drawn behind the same dog */
const fluffyDog = (x, o = {}) => {
  const c = { y: FLOOR, s: 0.8, rim: WARM, ear: 0.4, eyes: "happy", tail: 30, ...POODLE, ...o }, s = c.s;
  for (let j = 0; j < 10; j++) { const a = j * 0.628; dog(x, { ...c, x: c.x + Math.cos(a) * 11 * s, y: c.y + Math.sin(a) * 8 * s - 5 * s, color: c.light, dark: c.light, light: c.light, rim: null, eyes: "closed", mouth: "closed" }); }
  dog(x, c);
};
/** a stretched (lanky) drawing: fn draws at (0, 0), feet on the floor line */
const lanky = (x, cx, y, fn, sx = 0.8, sy = 1.25) => at(x, cx, y, 0, sx, sy, () => fn(x));
/** a puff of curly hair around a figure's head (drawn before the figure) */
const puffHair = (x, cx, y, s = 0.92, col = "#6b4b2f") => { const hx = cx, hy = y - 618 * s, r = 78 * s; for (let j = 0; j < 11; j++) { const a = Math.PI * (0.95 + j * 0.11); circle(x, hx + Math.cos(a) * r, hy + Math.sin(a) * r, 34 * s, col); } };
/** a tall gold mirror frame with dark glass */
const mirror = (x, cx, cy, w, h, k = 1) => alpha(x, k, () => {
  rect(x, cx - w / 2 - 24, cy - h / 2 - 24, w + 48, h + 48, "#d9b24a", 30);
  rect(x, cx - w / 2 - 10, cy - h / 2 - 10, w + 20, h + 20, "#8a6a1e", 20);
  x.save(); x.fillStyle = linGrad(x, cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2, [[0, "#41557f"], [1, "#1f2b47"]]); x.fillRect(cx - w / 2, cy - h / 2, w, h); x.restore();
  alpha(x, 0.14, () => path(x, `M ${cx - w / 2 + 50} ${cy - h / 2} L ${cx - w / 2 + 150} ${cy - h / 2} L ${cx - w / 2} ${cy - h / 2 + 190} L ${cx - w / 2} ${cy - h / 2 + 90} Z`, "#ffffff"));
});
/** the owner beside a tall mirror; in the glass, the tan dog sits facing them with the same head tilt */
const mirrorScene = (x, t, u, d, o = {}) => vd(x, t, u, d, (x) => {
  const mx = o.mx ?? 1180, my = 560, w = 440, h = 620;
  if (o.glow) glow(x, mx, my, 380, GOLD, 0.28 * o.glow);
  mirror(x, mx, my, w, h);
  x.save(); x.beginPath(); x.rect(mx - w / 2, my - h / 2, w, h); x.clip();
  dog(x, { x: mx + 30, y: my + h / 2 - 30, s: 0.78, sit: 1, flip: true, rim: WARM, ear: 0.5, eyes: o.eyes ?? "happy", head: o.tilt ?? -10, look: 0.2, tail: wag(t, 0.5) });
  x.restore();
  owner(x, { x: o.ox ?? 620, y: 900, s: 0.92, pose: o.opose });
  if (o.extra) o.extra(x);
});
/** a printed photo: a grey faceless person, or a dog */
const photoCard = (x, cx, cy, kind, o = {}) => alpha(x, o.k ?? 1, () => at(x, cx, cy, o.rot ?? 0, o.s ?? 1, o.s ?? 1, () => {
  rect(x, -130, -165, 260, 330, "#f6efe2", 14);
  x.save(); x.beginPath(); x.rect(-112, -147, 224, 250); x.clip();
  x.fillStyle = linGrad(x, 0, -147, 0, 103, [[0, "#9fb9d8"], [1, "#c8d6e6"]]); x.fillRect(-112, -147, 224, 250);
  if (kind === "dog") dog(x, { x: 10, y: 95, s: 0.42, rim: null, ear: 0.5, eyes: "dot", tail: 20, ...(o.dog || {}) });
  else if (kind === "fluffy") fluffyDog(x, { x: 10, y: 95, s: 0.42, rim: null });
  else { if (o.puff) puffHair(x, 0, 250, 0.5); grey(x, { x: 0, y: 250, s: 0.5 }); }
  x.restore();
  if (o.label) text(x, o.label, 0, 148, { size: 28, weight: 800, fill: "#2b2f3a", align: "center" });
  if (o.hi) alpha(x, o.hi, () => { x.save(); x.strokeStyle = o.hiCol ?? GOLD; x.lineWidth = 12; x.strokeRect(-136, -171, 272, 342); x.restore(); });
}));
/** the matching test: one owner's photo, their dog's photo, one other dog's photo */
const matchCards = (x, u, o = {}) => {
  photoCard(x, 520, 600, "person", { k: ramp(u, 0, 0.25), rot: -3, label: "OWNER", puff: true, hi: o.hiO });
  photoCard(x, 1080, 600, "fluffy", { k: ramp(u, o.d ?? 0.15, (o.d ?? 0.15) + 0.25), rot: 2, label: "DOG A", hi: o.hiA, hiCol: o.colA });
  photoCard(x, 1420, 600, "dog", { k: ramp(u, (o.d ?? 0.15) + 0.15, (o.d ?? 0.15) + 0.4), rot: -2, label: "DOG B", dog: GREYDOG, hi: o.hiB, hiCol: o.colB });
};
/** a horseshoe magnet, prongs up */
const magnet = (x, cx, cy, s = 1, rot = 0) => at(x, cx, cy, rot, s, s, () => {
  x.save(); x.strokeStyle = "#d23b45"; x.lineWidth = 60; x.beginPath(); x.arc(0, 0, 90, 0, Math.PI); x.stroke(); x.restore();
  rect(x, -120, -120, 60, 122, "#d23b45"); rect(x, 60, -120, 60, 122, "#d23b45");
  rect(x, -120, -175, 60, 55, "#e6e9ef"); rect(x, 60, -175, 60, 55, "#e6e9ef");
});
/** a strand of hair, with month bands along it */
const hairStrand = (x, cx, cy, w, k = 1, bands = 0, col = "#6b4b2f") => alpha(x, k, () => {
  x.save(); x.strokeStyle = col; x.lineWidth = 16; x.lineCap = "round"; x.beginPath();
  for (let j = 0; j <= 60; j++) { const px = cx - w / 2 + (w * j) / 60, py = cy + 16 * Math.sin(j * 0.33); j ? x.lineTo(px, py) : x.moveTo(px, py); }
  x.stroke(); x.restore();
  for (let m = 0; m < bands; m++) { const px = cx - w / 2 + (w * (m + 0.5)) / 6; alpha(x, 0.85, () => rect(x, px - 7, cy - 40 + 16 * Math.sin(((px - cx + w / 2) / w) * 60 * 0.33), 14, 80, GOLD, 6)); }
});
const sun = (x, cx, cy, k = 1) => alpha(x, k, () => { for (let j = 0; j < 10; j++) { const a = (j * Math.PI) / 5; line(x, cx + Math.cos(a) * 82, cy + Math.sin(a) * 82, cx + Math.cos(a) * 118, cy + Math.sin(a) * 118, 12, "#ffd36b"); } circle(x, cx, cy, 64, "#ffd36b"); });
const snow = (x, cx, cy, k = 1) => alpha(x, k, () => { for (let j = 0; j < 6; j++) { const a = (j * Math.PI) / 3, bx = cx + Math.cos(a) * 62, by = cy + Math.sin(a) * 62; line(x, cx, cy, cx + Math.cos(a) * 104, cy + Math.sin(a) * 104, 12, "#cfe6ff"); line(x, bx, by, bx + Math.cos(a + 0.7) * 32, by + Math.sin(a + 0.7) * 32, 8, "#cfe6ff"); line(x, bx, by, bx + Math.cos(a - 0.7) * 32, by + Math.sin(a - 0.7) * 32, 8, "#cfe6ff"); } });
/** two stress meters side by side: the owner's and the dog's */
const meters = (x, kO, kD, o = {}) => {
  const cxO = o.cxO ?? 760, cxD = o.cxD ?? 1160, by = o.by ?? 820, h = o.h ?? 420;
  level(x, cxO, by, h, kO, o.col ?? GOLD); level(x, cxD, by, h, kD, o.col ?? GOLD);
  text(x, "YOU", cxO, by + 70, { size: 44, weight: 800, fill: "#f6efe2", align: "center" });
  text(x, "YOUR DOG", cxD, by + 70, { size: 44, weight: 800, fill: "#f6efe2", align: "center" });
};
/** owner and dog moving together: the owner goes from ox0 to ox1 over [a, b]; the dog follows a beat later */
const pairMove = (x, t, u, o = {}) => {
  const a = o.a ?? 0.3, b = o.b ?? 2.0, lag = o.lag ?? 0.35, y = o.y ?? FLOOR;
  const ko = ramp(u, a, b, E.inOut), kd = ramp(u, a + lag, b + lag, E.inOut);
  const ox = lerp(o.ox0 ?? 760, o.ox1 ?? o.ox0 ?? 760, ko), dx = lerp(o.dx0 ?? 520, o.dx1 ?? o.dx0 ?? 520, kd);
  const fl = (o.ox1 ?? 0) < (o.ox0 ?? 0) && o.ox1 !== undefined;
  const om = ko > 0 && ko < 1, dm = kd > 0 && kd < 1;
  dog(x, { x: dx, y, s: o.ds ?? 0.72, flip: fl, rim: WARM, ear: 0.5, eyes: "dot", look: o.look ?? 0, tail: wag(t, 0.5), walk: dm ? t * 24 : undefined, ...(o.dog || {}) });
  owner(x, { x: ox, y, flip: fl, pose: om ? pose(walk(t * 7.5)) : o.opose, ...(o.os ? { s: o.os } : {}) });
  if (o.extra) o.extra(x, ox, dx);
};
/** the owner walking the dog on the street, both stepping together (or stopped) */
const stride = (x, t, u, d, o = {}) => walkScene(x, t * (o.speed ?? 1), u, d, { owalk: !o.stop, dwalk: !o.stop, ox: o.ox ?? 1100, dx: o.dx ?? 760, happy: true, cam: o.cam, dog: o.dog, extra: o.extra });
/** a wolf (or dog) with a grey handler */
const handler = (x, t, u, o = {}) => {
  const k = ramp(u, o.a ?? 0.3, o.b ?? 2.2, E.inOut), hx = lerp(o.hx0 ?? 980, o.hx1 ?? 1380, k), mv = k > 0 && k < 1;
  grey(x, { x: hx, y: 900, pose: mv ? pose(walk(t * 7.5)) : undefined });
  dog(x, { x: o.wx ?? 640, y: 900, s: 0.8, ...WOLF, eyes: "dot", ear: 1, look: o.wlook ?? -0.2, tail: -14, flip: o.wflip ?? true, rim: null });
};
const pairV = (x, t, o = {}) => { owner(x, { x: o.ox ?? 680, y: 900, ...(o.own || {}) }); dog(x, { x: o.dx ?? 1180, y: 900, s: o.ds ?? 0.8, flip: true, rim: WARM, ear: 0.5, eyes: o.eyes ?? "happy", tail: wag(t, o.w ?? 0.6), ...(o.dog || {}) }); };
const ICONS45 = [DOG, GREYDOG, POODLE, BORDER, HOUND, SABLE];

