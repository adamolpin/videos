// ── V23 helpers ───────────────────────────────────────────────────────────────────────────────────────────────────
/** the countdown card: a big number in a gold ring and the habit's name under it */
const numCard = (x, t, u, d, n, title, o = {}) =>
  vd(x, t, u, d, (x) => {
    const k = ramp(u, 0.05, 0.45, E.out);
    glow(x, 960, 450, 330, GOLD, 0.32 * k);
    at(x, 960, 450, 0, 0.7 + 0.3 * k, 0.7 + 0.3 * k, () => {
      x.save(); x.globalAlpha = k; x.strokeStyle = GOLD; x.lineWidth = 16; x.beginPath(); x.arc(0, 0, 175, 0, Math.PI * 2); x.stroke(); x.restore();
      alpha(x, k, () => text(x, `#${n}`, 0, 62, { size: 180, weight: 800, fill: "#f6efe2", align: "center" }));
    });
    alpha(x, ramp(u, 0.4, 0.75), () => text(x, title, 960, 790, { size: 64, weight: 800, fill: GOLD, align: "center" }));
    if (o.extra) o.extra(x);
  });
/** the six countdown cards in a row; hi = the highlighted number (6..1), ks pops them in */
const countRow = (x, u, hi = 0, pick = 0, cy = 560) => {
  for (let i = 0; i < 6; i++) {
    const n = 6 - i, cx = 960 + (i - 2.5) * 250, k = ramp(u, 0.1 + i * 0.12, 0.4 + i * 0.12, E.out);
    const on = hi === n, dim = (hi && !on) || (pick && n !== pick);
    alpha(x, k * (dim ? 0.4 : 1), () => {
      if (on || n === pick) glow(x, cx, cy, 190, GOLD, 0.5);
      rect(x, cx - 95, cy - 120, 190, 240, on || n === pick ? GOLD : "#f6efe2", 22);
      text(x, `#${n}`, cx, cy + 34, { size: 96, weight: 800, fill: "#2b2f3a", align: "center" });
    });
  }
};
/** a soft breath puff drifting from (cx, cy) (k 0..1) */
const breath = (x, cx, cy, k) => {
  if (k <= 0 || k >= 1) return;
  x.save(); x.strokeStyle = rgba("#f6efe2", 0.7 * Math.sin(Math.PI * k)); x.lineWidth = 6; x.lineCap = "round";
  for (let j = 0; j < 3; j++) { x.beginPath(); x.arc(cx - 30 * k - j * 26, cy - 20 * k + j * 8, 18 + j * 8, 2.2, 4.2); x.stroke(); }
  x.restore();
};
/** small floating z's over a sleeping dog */
const zzz = (x, t, cx, cy, k = 1) => alpha(x, k, () => { for (let j = 0; j < 3; j++) { const p = (t * 0.5 + j / 3) % 1; alpha(x, Math.sin(Math.PI * p), () => text(x, "z", cx + 30 * p + j * 10, cy - 90 * p, { size: 36 + j * 10, weight: 800, fill: "#f6efe2", align: "center" })); } });
/** the evening couch: the owner seated (x 380); the dog on the rug by the feet (dx), facing them */
const eveCouch = (x, t, u, d, o = {}) =>
  living(x, t, u, d, {
    set: { eve: o.eve ?? 0.7 },
    cam: o.cam || { cx: 700, cy: 600, s0: 1.15 },
    dog: null,
    extra: (x) => {
      if (o.owner !== false) owner(x, { x: 380, y: 850, s: 0.85, pose: o.opose || SEAT });
      if (o.phone) phone(x, 470, 600, o.phone);
      if (o.dog !== null) dog(x, { x: o.dx ?? 700, y: FLOOR, s: 0.72, lie: 1, chin: 1, flip: true, eyes: "closed", ear: 0.35, tail: 8, rim: WARM, ...(o.dog || {}) });
      if (o.extra) o.extra(x);
    },
  });
/** the street: a pale sky, a row of houses, a verge and the pavement; a lamppost at lx */
const lamppost = (x, lx) => { rect(x, lx - 14, 300, 28, FLOOR - 300, "#4a5160", 6); rect(x, lx - 40, FLOOR - 30, 80, 30, "#3c424e", 6); rect(x, lx - 55, 270, 110, 40, "#4a5160", 10); ellipse(x, lx, 318, 36, 14, "#ffe9b0"); };
const street = (x, t, u, d, o = {}) => {
  const c = o.cam || {};
  layer(x, { cam: { cx: c.cx ?? 960, cy: c.cy ?? 540, s: push(u, d, c.s0 ?? 1, c.s1) } }, (x) => {
    x.fillStyle = linGrad(x, 0, -200, 0, FLOOR, [[0, "#cfe3f0"], [1, "#eef3ea"]]);
    x.fillRect(-400, -200, 2720, FLOOR + 200);
    for (let i = 0; i < 7; i++) {
      const hx = -300 + i * 440;
      rect(x, hx, 500, 300, 290, i % 2 ? "#d9cbb5" : "#cbbba3", 8);
      path(x, `M ${hx - 20} 500 L ${hx + 150} 390 L ${hx + 320} 500 Z`, i % 2 ? "#a5776b" : "#8f6a5e");
      rect(x, hx + 120, 650, 70, 140, "#7d5d43", 6);
      rect(x, hx + 30, 560, 60, 60, "#eaf2f3", 6);
      rect(x, hx + 210, 560, 60, 60, "#eaf2f3", 6);
    }
    rect(x, -400, 790, 2720, 80, "#b7c9a0");
    x.fillStyle = linGrad(x, 0, FLOOR, 0, 1200, [[0, "#c9c3b8"], [1, "#a9a398"]]);
    x.fillRect(-400, FLOOR, 2720, 500);
    for (let j = 0; j < 13; j++) line(x, -400 + j * 240, FLOOR, -400 + j * 240, 1200, 3, rgba("#8f897e", 0.6), "butt");
    if (o.lamp !== false) lamppost(x, o.lx ?? 520);
    if (o.under) o.under(x);
    if (o.extra) o.extra(x);
  });
};
/** a leash from the owner's hand to the dog's collar; sag 0 = taut */
const leashLine = (x, x1, y1, x2, y2, sag = 60) => { x.save(); x.strokeStyle = "#c0392b"; x.lineWidth = 6; x.lineCap = "round"; x.beginPath(); x.moveTo(x1, y1); x.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2); x.stroke(); x.restore(); };
const LEASH_ARM = [35, 30];
/** the walk: the owner at ox (walking right when walking), the dog at dx; sniff: the dog's nose down at the post */
const walkScene = (x, t, u, d, o = {}) =>
  street(x, t, u, d, {
    cam: o.cam, lx: o.lx,
    extra: (x) => {
      const ox = o.ox ?? 1100, dx = o.dx ?? 700, ds = o.ds ?? 0.8, of = o.oflip ?? false, df = o.dflip ?? false;
      const sn = o.sniff ?? 0;
      if (o.scent) scent(x, t, (o.lx ?? 520) + 10, FLOOR - 60, 120, 120, o.scent);
      const P = o.owalk ? pose({ ...walk(t * 7.5), armR: LEASH_ARM }) : pose({ armR: LEASH_ARM, lean: o.olean ?? 0 });
      owner(x, { x: ox, y: FLOOR, flip: of, pose: P });
      dog(x, { x: dx, y: FLOOR, s: ds, flip: df, walk: o.dwalk ? t * 26 : undefined, look: sn ? -0.9 * sn : 0.1, head: 18 * sn, ear: 0.5, tail: wag(t, o.happy ? 1 : 0.4), eyes: o.deyes ?? "dot", rim: WARM, ...(o.dog || {}) });
      const hx = ox + (of ? -1 : 1) * 103, hy = FLOOR - 252;
      const cx2 = dx + (df ? -1 : 1) * 96 * ds, cy2 = FLOOR - 205 * ds + 40 * sn * ds;
      leashLine(x, hx, hy, cx2, cy2, o.taut ? 4 : 70);
      if (o.extra) o.extra(x);
    },
  });
/** a closed book (an open book's pages fanned when open) */
const book = (x, cx, cy, s = 1) => at(x, cx, cy, 0, s, s, () => { rect(x, -130, -90, 260, 180, "#7a4b2f", 10); rect(x, -120, -82, 120, 164, "#f6efe2", 6); rect(x, 0, -82, 120, 164, "#efe6d3", 6); for (let j = 0; j < 5; j++) { line(x, -104, -50 + j * 26, -16, -50 + j * 26, 4, "#b9ae98"); line(x, 16, -50 + j * 26, 104, -50 + j * 26, 4, "#b9ae98"); } });
/** three scent boxes on the floor; the middle one hides the scent */
const scentBoxes = (x, t, cy, k) => { for (let j = 0; j < 3; j++) { const cx = 760 + j * 260; rect(x, cx - 70, cy - 100, 140, 100, "#b98a55", 10); rect(x, cx - 70, cy - 100, 140, 18, "#a0754a", 8); } scent(x, t, 1020, cy - 140, 110, 110, k); };
/** a fourteen-day grid filling in */
const daysGrid = (x, cx, cy, n) => { for (let i = 0; i < 14; i++) { const c = i % 7, r = Math.floor(i / 7); rect(x, cx - 330 + c * 96, cy - 90 + r * 96, 80, 80, i < n ? GOLD : rgba("#f6efe2", 0.25), 12); } };
/** the sleep stages: a slow wave between "lighter" and "deeper" (no axes, no numbers) */
const sleepWave = (x, u, cx, cy, w, k) => {
  x.save(); x.strokeStyle = ICE; x.lineWidth = 10; x.lineCap = "round"; x.lineJoin = "round"; x.shadowColor = ICE; x.shadowBlur = 16;
  x.beginPath();
  const n = Math.floor(120 * k);
  for (let i = 0; i <= n; i++) { const p = i / 120, px = cx - w / 2 + p * w, py = cy + 120 * Math.sin(p * Math.PI * 4 - 1.2); i ? x.lineTo(px, py) : x.moveTo(px, py); }
  x.stroke(); x.restore();
};
/** the hallway: the dog asleep across the floor at dx; the owner (optional) at ox */
const sleepHall = (x, t, u, d, o = {}) =>
  hall(x, t, u, d, {
    cam: o.cam || { cx: 900, cy: 600, s0: 1.1 },
    dog: null,
    extra: (x) => {
      const dd = { x: o.dx ?? 900, y: FLOOR, s: 0.8, lie: 1, chin: 1, eyes: "closed", ear: 0.3, tail: 6, rim: WARM, flip: true, ...(o.dog || {}) };
      dog(x, dd);
      if (o.z) zzz(x, t, (o.dx ?? 900) - 190, FLOOR - 220, o.z);
      if (o.owner) owner(x, { x: o.ox ?? 560, y: FLOOR, ...o.owner });
      if (o.extra) o.extra(x);
    },
  });
/** the front door: the owner just in (bag, phone), the dog meeting them */
const homeDoor = (x, t, u, d, o = {}) =>
  hall(x, t, u, d, {
    set: { door: o.door ?? 1 },
    cam: o.cam || { cx: 1060, cy: 580, s0: 1.08 },
    dog: null,
    extra: (x) => {
      if (o.owner !== false) owner(x, { x: o.ox ?? 1330, y: FLOOR, flip: true, pose: o.opose || pose({ armR: [20, 10], armL: [70, 80] }) });
      if (o.bag) bag(x, (o.ox ?? 1330) - 40, FLOOR - 330);
      if (o.ph) phone(x, (o.ox ?? 1330) - 150, FLOOR - 400, o.ph);
      if (o.floorBag) rect(x, (o.ox ?? 1330) + 40, FLOOR - 90, 110, 90, "#6b4b2f", 14);
      if (o.dog !== null) dog(x, { x: o.dx ?? 960, y: FLOOR, s: 0.78, rim: WARM, ear: 0.8, eyes: "happy", mouth: "pant", tail: wag(t, 1.4), ...(o.dog || {}) });
      if (o.extra) o.extra(x);
    },
  });
const HUG = pose({ bob: 140, lean: 22, legL: [85, -90], legR: [5, -85], armR: [80, 40], armL: [70, 50] });
const LEANIN = pose({ lean: 26, armR: [40, 20], armL: [30, 20] });
const REACH = pose({ lean: 28, armR: [30, -20], armL: [10, 10] });
const POINT = pose({ armR: [105, 0], armL: [10, 10] });
const LAUGH = pose({ lean: -8, armR: [30, 40], armL: [-30, 40] });
const PUSH = pose({ lean: 14, armR: [62, 4], armL: [52, 10] });
const FLOORSIT = pose({ bob: 255, lean: -6, legL: [88, 0], legR: [94, 4], armL: [30, 30], armR: [62, 30] });
/** a small day card: the day's name with a tick (ok) or a cross */
const dayCard = (x, cx, cy, day, ok, k = 1, mk = 1) => alpha(x, k, () => { rect(x, cx - 150, cy - 120, 300, 240, "#f6efe2", 20); rect(x, cx - 150, cy - 120, 300, 64, ok === null ? "#2b3554" : ok ? "#2d8f5a" : RED, 20); text(x, day, cx, cy - 74, { size: 34, weight: 800, fill: "#ffffff", align: "center" }); if (ok === true) tick(x, cx, cy + 40, 1.1, "#2d8f5a", mk); else if (ok === false) crossOut(x, cx, cy + 40, 50, mk); else if (ok === null) tick(x, cx, cy + 40, 1.1, "#2d8f5a", mk); });
/** the couch with the dog up on the cushion beside the owner (seated x 380, s .85) */
const couchUp = (x, t, u, d, o = {}) =>
  living(x, t, u, d, {
    set: { eve: o.eve ?? 0 },
    cam: o.cam || { cx: 720, cy: 600, s0: 1.18 },
    dog: null,
    extra: (x) => {
      if (o.seated !== false) owner(x, { x: 380, y: 850, s: 0.85, pose: o.opose || SEAT });
      else owner(x, { x: o.ox ?? 980, y: FLOOR, flip: true, pose: o.opose || STAND });
      if (o.phone) phone(x, 470, 600, o.phone);
      if (o.dog !== null) dog(x, { x: o.dx ?? 640, y: o.dy ?? 700, s: 0.6, lie: o.lie ?? 1, chin: o.chin ?? 0, sit: o.sit ?? 0, flip: true, eyes: "dot", ear: 0.5, tail: 10, rim: WARM, ...(o.dog || {}) });
      if (o.extra) o.extra(x);
    },
  });
/** three small portraits of the quiet signals: the yawn, the lip lick, the head turn (k pops each) */
const signalTrio = (x, t, ks, cy = 640) => {
  [["yawn", { mouth: "yawn", eyes: "closed" }], ["lick", { mouth: "lick" }], ["turn", { flip: true, look: -0.2, head: 8 }]].forEach(([, o], j) => {
    const cx = 480 + j * 480;
    alpha(x, ks[j], () => { glow(x, cx, cy - 120, 200, GOLD, 0.25); dog(x, { x: cx - 30, y: cy, s: 0.8, sit: 1, rim: WARM, ear: 0.4, tail: 10, ...o }); });
  });
};

