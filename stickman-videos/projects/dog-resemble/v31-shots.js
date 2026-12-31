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

// ── the shots ───────────────────────────────────────────────────────────────────────────────────────────────────────
const SH = [
  // 1 · COLD OPEN: lookalikes at the park (2–3 s cuts), the promise
  /* 1 */ { k: "", f: (x, t, u, d) => park(x, t, u, d, { cam: { s0: 1.0, s1: 1.03 }, extra: (x) => { owner(x, { x: 1300, y: FLOOR, pose: pose(walk(t * 7.5)) }); dog(x, { x: 1040, y: FLOOR, s: 0.75, rim: WARM, ear: 0.5, eyes: "happy", tail: wag(t, 0.8), walk: t * 24 }); } }), kt: [["AT THE PARK", 960, 180, "park"]] },
  /* 2 */ { k: "a tall lanky person", f: (x, t, u, d) => park(x, t, u, d, { cam: { s0: 1.02, s1: 1.05 }, extra: (x) => { lanky(x, 720, FLOOR, (x) => grey(x, { x: 0, y: 0, s: 0.85 }), 0.8, 1.14); lanky(x, 1180, FLOOR, (x) => dog(x, { x: 0, y: 0, s: 0.8, flip: true, ...GREYDOG, eyes: "dot", ear: 0.7, tail: wag(t, 0.5) }), 0.82, 1.32); } }), p: [["TALL AND LANKY", 960, 170, "lanky", GOLD]] },
  /* 3 */ { k: "a fluffy haired owner", f: (x, t, u, d) => park(x, t, u, d, { cam: { s0: 1.02, s1: 1.05 }, extra: (x) => { puffHair(x, 720, FLOOR); grey(x, { x: 720, y: FLOOR }); fluffyDog(x, { x: 1180, flip: true, tail: wag(t, 0.7) }); } }), p: [["FLUFFY OWNER, FLUFFY DOG", 960, 170, "fluffy", GOLD]] },
  /* 4 */ { k: "everyone jokes that dogs", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pairV(x, t, { ox: 700, dx: 1180 }); }), kt: [["DOGS LOOK LIKE THEIR OWNERS", 960, 170, "look", { col: GOLD, size: 70 }]] },
  /* 5 */ { k: "but scientists actually tested", f: (x, t, u, d) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), kt: [["SCIENTISTS TESTED IT", 960, 180, "tested", { col: ICE }]] },
  /* 6 */ { k: "and the answer is", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 320, "#3cc47c", 0.25 * wk(u, i, "yes")); tick(x, 960, 600, 2, "#3cc47c", wk(u, i, "yes")); }), kt: [["YES.", 960, 200, "yes", { col: "#3cc47c", size: 130 }]], s: [["chime", 0.6, -20]] },
  /* 7 */ { k: "just not for the", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pairV(x, t, { ox: 700, dx: 1180, eyes: "dot" }); qMark(x, 960, 420, ramp(u, 0.2, 0.5), GOLD); }), kt: [["NOT FOR THE REASON YOU THINK", 960, 170, "reason", { col: GOLD, size: 64 }]] },
  /* 8 */ { k: "and the look is", f: (x, t, u, d) => mirrorScene(x, t, u, d, {}), kt: [["THE LOOK IS THE LEAST OF IT", 960, 150, "least", { col: ICE, size: 64 }]] },
  /* 9 */ { k: "by the end you'll", f: (x, t, u, d) => mirrorScene(x, t, u, d, { glow: ramp(u, 0.3, 1) }), p: [["BY THE END", 960, 150, "end", TEAL]] },
  /* 10 */ { k: "may be copying something", f: (x, t, u, d, i) => mirrorScene(x, t, u, d, { glow: 1, extra: (x) => ring(x, 1180, 560, 250, 330, wk(u, i, "mirror"), GOLD) }), p: [["YOUR DOG MAY BE COPYING YOU", 960, 150, "copying", GOLD]] },
  /* 10b */ { k: "about you that you", f: (x, t, u, d, i) => mirrorScene(x, t, u, d, { glow: 1, tilt: -16, extra: (x) => ring(x, 1180, 560, 250, 330, wk(u, i, "mirror"), GOLD) }), kt: [["NOT IN A MIRROR", 960, 150, "mirror", { col: ICE, size: 80 }]] },
  // 2 · PICK THE OWNER (Short 1) — Psychological Science 2004
  /* 11 */ { k: "strangers can match dogs", f: (x, t, u, d) => vd(x, t, u, d, (x) => matchCards(x, u)), kt: [["STRANGERS CAN MATCH THEM", 960, 170, "match", { col: GOLD, size: 72 }]], s: [["chime", 0.1, -20]] },
  /* 12 */ { k: "just by looking at", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => matchCards(x, 1, { hiA: wk(u, i, "photos") })), p: [["JUST FROM PHOTOS", 960, 170, "photos", TEAL]] },
  /* 13 */ { k: "in a 2004 study", f: (x, t, u, d) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), kt: [["PSYCHOLOGICAL SCIENCE|2004", 960, 220, "2004", { study: true }]] },
  /* 13b */ { k: "in the journal psychological", f: (x, t, u, d) => vd(x, t, u, d, (x) => { alpha(x, 0.35, () => matchCards(x, 1)); journal(x, 960, 600, 1); }), kt: [["PSYCHOLOGICAL SCIENCE|2004", 960, 220, "psychological", { study: true }]] },
  /* 14 */ { k: "researchers photographed 45 dogs", f: (x, t, u, d) => vd(x, t, u, d, (x) => { for (let j = 0; j < 45; j++) iconPop(x, ramp(u, 0.3 + 0.03 * j, d), 300 + (j % 9) * 165, 440 + Math.floor(j / 9) * 115, () => dog(x, { x: 0, y: 40, s: 0.2, rim: null, eyes: "dot", ear: 0.5, tail: 20, ...ICONS45[j % 6] })); }), p: [["45 DOGS", 760, 170, "45", GOLD], ["PHOTOGRAPHED SEPARATELY", 1200, 170, "separately", TEAL]] },
  /* 15 */ { k: "then judges were shown", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { matchCards(x, 1, { hiO: wk(u, i, "one"), hiA: wk(u, i, "owner's"), hiB: wk(u, i, "other"), colB: ICE }); }), p: [["ONE OWNER", 520, 170, "one", GOLD], ["THEIR DOG", 1080, 170, "owner's", GOLD], ["ONE OTHER DOG", 1420, 280, "other", ICE]] },
  /* 16 */ { k: "and asked to pick", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { grey(x, { x: 170, y: 900, s: 0.8, pose: pose({ armR: [80, 0] }) }); matchCards(x, 1); qMark(x, 1250, 330, ramp(u, 0.1, 0.4), GOLD); }), kt: [["PICK THE REAL MATCH", 960, 170, "pick", { col: GOLD }]] },
  /* 17 */ { k: "for purebred dogs the", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { matchCards(x, 1, { hiA: wk(u, i, "could"), colA: "#3cc47c" }); tick(x, 1080, 330, 1.2, "#3cc47c", wk(u, i, "could")); }), kt: [["PUREBREDS: THEY COULD", 960, 170, "purebred", { col: "#3cc47c", size: 72 }]] },
  /* 18 */ { k: "for mixed breed dogs", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { photoCard(x, 520, 600, "person", { rot: -3, label: "OWNER" }); photoCard(x, 1080, 600, "dog", { rot: 2, label: "DOG A", dog: { ...TERRIER } }); photoCard(x, 1420, 600, "dog", { rot: -2, label: "DOG B", dog: { ...HOUND } }); crossOut(x, 1250, 600, 200, wk(u, i, "couldn't")); }), kt: [["MIXED BREEDS: THEY COULDN'T", 960, 170, "mixed", { col: ICE, size: 70 }]] },
  /* 19 */ { k: "and here's the strange", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 320, GOLD, 0.3); qMark(x, 960, 640, ramp(u, 0.1, 0.4), GOLD); }), kt: [["THE STRANGE PART", 960, 200, "strange", { col: GOLD, size: 110 }]], s: [["chime", 0.1, -20]] },
  /* 20 */ { k: "it wasn't about size", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { [[560, "size"], [960, "hairiness"], [1360, "simple"]].forEach(([cx, key], j) => { const k = wk(u, i, key); alpha(x, Math.max(0.3, k), () => { if (j === 0) { lanky(x, cx, 760, (x) => dog(x, { x: 0, y: 0, s: 0.5, rim: null, eyes: "dot", tail: 20 }), 1.2, 1.2); } else if (j === 1) fluffyDog(x, { x: cx, y: 760, s: 0.5, rim: null }); else { ring(x, cx, 640, 110, 110, 1, ICE); text(x, "?", cx, 680, { size: 110, weight: 800, fill: "#f6efe2", align: "center" }); } crossOut(x, cx, 640, 120, k); }); }); }), p: [["NOT SIZE", 560, 300, "size", ICE], ["NOT HAIRINESS", 960, 300, "hairiness", ICE], ["NO SIMPLE FEATURE", 1360, 300, "simple", ICE]] },
  /* 21 */ { k: "something about the whole", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 600, 420, GOLD, 0.25 * wk(u, i, "fit")); photoCard(x, 760, 600, "person", { rot: -3, label: "OWNER", puff: true }); photoCard(x, 1160, 600, "fluffy", { rot: 2, label: "THEIR DOG", hi: wk(u, i, "fit") }); ring(x, 960, 600, 420, 250, wk(u, i, "whole")); }), kt: [["THE WHOLE LOOK JUST FIT", 960, 170, "fit", { col: GOLD, size: 72 }]] },
  // 3 · TWO STORIES, AND HOW THEY TOLD THEM APART
  /* 22 */ { k: "so why does it", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pairV(x, t, { ox: 700, dx: 1180, dog: POODLE, own: { s: 0.8 } }); qMark(x, 960, 420, ramp(u, 0.1, 0.4), GOLD); }), kt: [["SO WHY?", 960, 190, "why", { col: GOLD, size: 120 }]], s: [["chime", 0.1, -20]] },
  /* 23 */ { k: "there are two possible", f: (x, t, u, d) => vd(x, t, u, d, (x) => { [560, 1360].forEach((cx, j) => iconPop(x, ramp(u, 0.3 + 0.25 * j, d), cx, 600, () => { rect(x, -180, -200, 360, 400, "#f6efe2", 26); text(x, `${j + 1}`, 0, 70, { size: 200, weight: 800, fill: "#2b2f3a", align: "center" }); })); }), kt: [["TWO POSSIBLE STORIES", 960, 170, "two", { col: GOLD }]] },
  /* 24 */ { k: "maybe dogs and owners", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pairV(x, t, { ox: 640, dx: 1260, w: 0.3 }); loopArrows(x, t, 960, 560, 170, 80, ramp(u, 0.4, 1.0), GOLD); }), p: [["1 · THEY GROW ALIKE", 960, 170, "grow", GOLD]] },
  /* 25 */ { k: "the way some people", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { for (let j = 0; j < 4; j++) iconPop(x, ramp(u, 0.2 + 0.25 * j, d), 480 + j * 320, 600, () => { rect(x, -110, -130, 220, 260, "#f6efe2", 18); rect(x, -110, -130, 220, 60, "#9e2b2b", 18); rect(x, -110, -100, 220, 30, "#9e2b2b"); text(x, "YEAR", 0, 60, { size: 46, weight: 800, fill: "#2b2f3a", align: "center" }); }); }), p: [["SLOWLY, OVER THE YEARS", 960, 170, "way", TEAL], ["LIKE LONG-MARRIED COUPLES", 960, 280, "long", ICE]] },
  /* 26 */ { k: "or maybe people pick", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 380, y: 900, pose: pose({ armR: [80, 0] }) }); [[860, GREYDOG], [1200, DOG], [1540, BORDER]].forEach(([cx, col], j) => { if (j === 1) glow(x, cx, 720, 220, GOLD, 0.4 * wk(u, i, "like")); dog(x, { x: cx, y: 900, s: 0.6, flip: true, rim: j === 1 ? WARM : null, eyes: "dot", ear: 0.5, tail: 20, ...col }); }); }), p: [["2 · THEY PICK A DOG LIKE THEM", 960, 170, "pick", GOLD]] },
  /* 27 */ { k: "here's how the researchers", f: (x, t, u, d) => vd(x, t, u, d, (x) => { [560, 1360].forEach((cx, j) => { rect(x, cx - 150, 450, 300, 330, "#f6efe2", 24); text(x, `${j + 1}`, cx, 690, { size: 170, weight: 800, fill: "#2b2f3a", align: "center" }); }); gapMark(x, 740, 1180, 615, ramp(u, 0.3, 1.0)); }), kt: [["HOW THEY TOLD THEM APART", 960, 170, "apart", { col: GOLD, size: 76 }]], s: [["chime", 0.1, -20]] },
  /* 28 */ { k: "if dogs and owners", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { for (let j = 0; j < 5; j++) alpha(x, Math.max(0.25, ramp(u, wordTime(i, "longer") + 0.15 * j, wordTime(i, "longer") + 0.15 * j + 0.2)), () => { rect(x, 300 + j * 280, 760, 220, 40, GOLD, 20); }); pairV(x, t, { ox: 760, dx: 1180, ds: 0.6, own: { s: 0.7 }, w: 0.3 }); }), p: [["IF THEY GREW ALIKE…", 960, 170, "grew", GOLD], ["THE LONGER TOGETHER, THE EASIER THE MATCH", 960, 280, "easier", TEAL]] },
  /* 29 */ { k: "it didn't", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pairV(x, t, { ox: 520, dx: 1400, ds: 0.6, own: { s: 0.7 }, w: 0.3 }); crossOut(x, 960, 640, 150, ramp(u, 0.05, 0.3)); }), kt: [["IT DIDN'T.", 960, 190, "didn't", { col: RED, size: 120 }]] },
  /* 30 */ { k: "there was no link", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { house(x, 960, 640, 1.6); crossOut(x, 960, 600, 220, wk(u, i, "link")); }), p: [["NO LINK AT ALL", 960, 170, "link", RED], ["WITH TIME SHARING A HOME", 960, 280, "home", ICE]] },
  /* 31 */ { k: "and the match only", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 700, 300, GOLD, 0.3 * wk(u, i, "getting")); dog(x, { x: 960, y: 900, s: 0.55, rim: WARM, eyes: "happy", ear: 0.4, tail: wag(t, 0.8), ...PUPPY }); }), p: [["ONLY FOR PUREBREDS", 960, 170, "purebreds", GOLD], ["YOU KNOW WHAT YOU'RE GETTING", 960, 280, "getting", TEAL]] },
  /* 32 */ { k: "so the researchers concluded", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 420, y: 900, pose: pose({ armR: [80, 0] }) }); [[860, GREYDOG, 0], [1200, POODLE, 1], [1540, HOUND, 0]].forEach(([cx, col, hit]) => { if (hit) { glow(x, cx, 720, 220, GOLD, 0.45 * wk(u, i, "resembles")); fluffyDog(x, { x: cx, y: 900, s: 0.6, flip: true }); } else alpha(x, 1 - 0.6 * wk(u, i, "resembles"), () => dog(x, { x: cx, y: 900, s: 0.6, flip: true, rim: null, eyes: "dot", ear: 0.5, tail: 20, ...col })); }); }), kt: [["PEOPLE PICK A DOG THAT RESEMBLES THEM", 960, 170, "resembles", { col: GOLD, size: 58 }]] },
  /* 33 */ { k: "and when they get", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 340, GOLD, 0.3); owner(x, { x: 700, y: 900, pose: KNEEL }); fluffyDog(x, { x: 1120, y: 900, s: 0.75, flip: true, tail: wag(t, 1) }); heart(x, 920, 430, 0.6 * ramp(u, 0.8, 1.2, E.out), "#e34a4a"); }), kt: [["THEY GET WHAT THEY WANT", 960, 170, "want", { col: GOLD, size: 72 }]] },
  /* 34 */ { k: "so the look comes", f: (x, t, u, d) => mirrorScene(x, t, u, d, { glow: 0.6 }), kt: [["THE LOOK COMES FROM YOU", 960, 150, "comes", { col: GOLD, size: 70 }]] },
  /* 35 */ { k: "you chose it maybe", f: (x, t, u, d, i) => mirrorScene(x, t, u, d, { opose: pose({ armR: [100, 10] }) }), p: [["YOU CHOSE IT", 960, 150, "chose", GOLD], ["MAYBE WITHOUT REALIZING", 960, 970, "realizing", ICE]] },
  /* 36 */ { k: "but the next thing", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pairMove(x, t, u, { ox0: 860, ox1: 1260, dx0: 560, dx1: 960, a: 0.6, b: 2.0 }); }), kt: [["NOT SOMETHING YOU CHOSE", 960, 170, "isn't", { col: ICE, size: 72 }]] },
  /* 37 */ { k: "it's something your dog", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { pairMove(x, t, u, { ox0: 1260, ox1: 760, dx0: 1500, dx1: 1040, a: 0.3, b: 1.8 }); }), p: [["SOMETHING YOUR DOG DOES WITH YOU", 700, 170, "does", GOLD], ["EVERY DAY", 1320, 170, "every", TEAL]] },
  // 4 · YOUR DOG COPIES HOW YOU MOVE (Short 2) — Scientific Reports 2017; the 2018 follow-up
  /* 38 */ { k: "your dog is quietly", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pairMove(x, t, u, { ox0: 760, ox1: 1260, dx0: 480, dx1: 980, a: 0.4, b: 2.0, lag: 0.25 }); }), kt: [["YOUR DOG COPIES HOW YOU MOVE", 960, 170, "copying", { col: GOLD, size: 70 }]], s: [["chime", 0.1, -20]] },
  /* 39 */ { k: "in a 2017 study", f: (x, t, u, d) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), kt: [["SCIENTIFIC REPORTS|2017", 960, 220, "2017", { study: true }]] },
  /* 40 */ { k: "owners and their dogs", f: (x, t, u, d, i) => room(x, t, u, d, (x) => { const k = ramp(u, wordTime(i, "loose"), wordTime(i, "loose") + 1.2, E.out); owner(x, { x: lerp(400, 700, k), y: FLOOR, s: 0.72, pose: k > 0 && k < 1 ? pose(walk(t * 7.5)) : undefined }); dog(x, { x: lerp(240, 520, k), y: FLOOR, s: 0.56, rim: WARM, ear: 0.6, eyes: "dot", look: 0.3, tail: wag(t, 0.4), walk: k > 0 && k < 1 ? t * 24 : undefined }); }), p: [["LET LOOSE", 960, 170, "loose", TEAL], ["IN AN UNFAMILIAR ROOM", 960, 280, "unfamiliar", GOLD]] },
  /* 41 */ { k: "the dogs stayed close", f: (x, t, u, d, i) => room(x, t, u, d, (x) => { owner(x, { x: 1000, y: FLOOR, s: 0.72 }); dog(x, { x: 800, y: FLOOR, s: 0.56, rim: WARM, ear: 0.6, eyes: "dot", look: 0.4, tail: wag(t, 0.4) }); gapMark(x, 860, 960, 640, wk(u, i, "close"), GOLD); ring(x, 900, 790, 280, 140, wk(u, i, "areas"), TEAL); }), p: [["STAYED CLOSE", 760, 170, "close", GOLD], ["WENT TO THE SAME AREAS", 1200, 170, "areas", TEAL]] },
  /* 42 */ { k: "they moved when the", f: (x, t, u, d, i) => room(x, t, u, d, (x) => pairMove(x, t, u, { ox0: 600, ox1: 1300, dx0: 380, dx1: 1080, a: wordTime(i, "owner"), b: wordTime(i, "owner") + 1.4, lag: 0.3, y: FLOOR, os: 0.72, ds: 0.56 })), p: [["MOVED WHEN YOU MOVED", 960, 170, "moved", GOLD]] },
  /* 43 */ { k: "and stood still when", f: (x, t, u, d, i) => room(x, t, u, d, (x) => { owner(x, { x: 1300, y: FLOOR, s: 0.72 }); dog(x, { x: 1080, y: FLOOR, s: 0.56, rim: WARM, ear: 0.6, eyes: "dot", look: 0.3, tail: 10 }); ring(x, 1190, 700, 280, 240, wk(u, i, "still"), ICE); }), p: [["STOOD STILL WHEN YOU STOOD STILL", 960, 170, "still", ICE]] },
  /* 44 */ { k: "they even looked in", f: (x, t, u, d, i) => room(x, t, u, d, (x) => { cone(x, 1280, FLOOR - 430, -1, wk(u, i, "looked"), GOLD); cone(x, 1010, FLOOR - 150, -1, wk(u, i, "direction"), GOLD); owner(x, { x: 1300, y: FLOOR, s: 0.72, flip: true }); dog(x, { x: 1080, y: FLOOR, s: 0.56, flip: true, rim: WARM, ear: 0.6, eyes: "dot", look: 0.1, tail: 10 }); }), p: [["LOOKED THE SAME WAY", 960, 170, "direction", GOLD]] },
  /* 45 */ { k: "the researchers said owners", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 1200, y: 900, flip: true }); magnet(x, 1000, 430, 0.6 * wk(u, i, "magnet"), -90); const k = ramp(u, wordTime(i, "magnet"), wordTime(i, "magnet") + 1, E.out); dog(x, { x: lerp(480, 820, k), y: 900, s: 0.72, rim: WARM, ear: 0.6, eyes: "happy", tail: wag(t, 0.8), walk: k > 0 && k < 1 ? t * 24 : undefined }); }), kt: [["OWNERS ACT LIKE A MAGNET", 960, 170, "magnet", { col: RED, size: 76 }]] },
  /* 46 */ { k: "the way mothers do", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pairMove(x, t, u, { ox0: 860, ox1: 1260, dx0: 600, dx1: 1000, a: 0.2, b: 1.4, extra: () => {} }); }), p: [["LIKE MOTHERS AND THEIR CHILDREN", 960, 170, "mothers", TEAL]] },
  /* 47 */ { k: "a follow up study", f: (x, t, u, d) => stride(x, t, u, d, { cam: { s0: 1.0, s1: 1.03 } }), kt: [["ANIMAL COGNITION|2018", 520, 220, "2018", { study: true }]], p: [["OUTDOORS", 520, 340, "outdoors", TEAL]] },
  /* 48 */ { k: "dogs walked when their", f: (x, t, u, d) => stride(x, t, u, d, { cam: { cx: 960, cy: 600, s0: 1.12, s1: 1.15 } }), p: [["WALKED WHEN YOU WALKED", 520, 170, "walked", GOLD], ["AT THE SAME PACE", 520, 280, "pace", TEAL]] },
  /* 49 */ { k: "try it this week", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 300, GOLD, 0.3); leash(x, 960, 640, 1.6); }), kt: [["TRY IT THIS WEEK", 960, 200, "try", { col: GOLD, size: 110 }]], s: [["chime", 0.1, -20]] },
  /* 50 */ { k: "on your next walk", f: (x, t, u, d, i) => stride(x, t, u, d, { stop: u > wordTime(i, "stop") }), p: [["STOP SUDDENLY", 520, 170, "stop", RED]] },
  /* 51 */ { k: "then speed up", f: (x, t, u, d) => stride(x, t, u, d, { speed: 1.6 }), p: [["SPEED UP", 520, 170, "speed", GOLD]] },
  /* 52 */ { k: "watch how fast your", f: (x, t, u, d) => stride(x, t, u, d, { cam: { cx: 860, cy: 600, s0: 1.05, s1: 1.08 } }), kt: [["WATCH HOW FAST THEY MATCH YOU", 600, 170, "matches", { col: GOLD, size: 58 }]] },
  // 5 · THE TWIST: WOLVES DON'T (Short 3) — PLOS ONE 2024
  /* 53 */ { k: "now here's a twist", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 600, 300, GOLD, 0.3); dog(x, { x: 960, y: 900, s: 0.9, ...WOLF, eyes: "dot", tail: -14, rim: null }); }), kt: [["THE TWIST", 960, 190, "twist", { col: GOLD, size: 120 }]], s: [["chime", 0.1, -20]] },
  /* 54 */ { k: "wolves raised around people", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => handler(x, t, u, { a: wordTime(i, "match"), b: wordTime(i, "match") + 1.6 })), kt: [["WOLVES DON'T MATCH THEIR HANDLER", 960, 170, "don't", { col: ICE, size: 66 }]] },
  /* 55 */ { k: "in a 2024 study", f: (x, t, u, d) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), kt: [["PLOS ONE|2024", 960, 220, "2024", { study: true }]] },
  /* 56 */ { k: "companion dogs matched their", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => pairMove(x, t, u, { ox0: 700, ox1: 1200, dx0: 440, dx1: 940, a: wordTime(i, "walking"), b: wordTime(i, "walking") + 0.9, lag: 0.25 })), p: [["PET DOGS MATCHED", 960, 170, "companion", GOLD], ["WALKING", 560, 280, "walking", TEAL], ["STANDING", 900, 280, "standing", TEAL]] },
  /* 57 */ { k: "whether the owner had", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { [[560, "ignored", (x) => phone(x, 560, 560)], [960, "petted", (x) => heart(x, 960, 560, 0.7, "#e34a4a")], [1360, "played", (x) => toyBall(x, 1360, 560, 1.4)]].forEach(([cx, key, fn]) => iconPop(x, wk(u, i, key), 0, 0, () => fn(x))); pairV(x, t, { ox: 1060, dx: 820, ds: 0.6, own: { s: 0.72, flip: true }, dog: { flip: false }, eyes: "dot" }); }), p: [["IGNORED", 560, 280, "ignored", ICE], ["PETTED", 960, 280, "petted", GOLD], ["PLAYED WITH", 1360, 280, "played", TEAL]] },
  /* 58 */ { k: "old breeds and hunting", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 1340, y: 900, flip: true }); dog(x, { x: 640, y: 900, s: 0.66, rim: WARM, ear: 1, eyes: "dot", tail: 70, ...BASENJI }); alpha(x, wk(u, i, "hunting"), () => dog(x, { x: 1000, y: 900, s: 0.7, rim: WARM, ear: 0.3, eyes: "dot", tail: 20, ...HOUND })); }), p: [["OLD BREEDS", 640, 170, "old", GOLD], ["HUNTING BREEDS", 1000, 280, "hunting", GOLD], ["MATCHED TOO", 1340, 170, "matched", TEAL]] },
  /* 59 */ { k: "but six pack living", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { divider(x); for (let j = 0; j < 6; j++) iconPop(x, ramp(u, 0.2 + 0.08 * j, d), 300 + (j % 3) * 190, 560 + Math.floor(j / 3) * 180, () => dog(x, { x: 0, y: 40, s: 0.3, ...WOLF, rim: null, eyes: "dot", tail: -14 })); for (let j = 0; j < 6; j++) iconPop(x, ramp(u, wordTime(i, "dogs") + 0.08 * j, d), 1240 + (j % 3) * 190, 560 + Math.floor(j / 3) * 180, () => dog(x, { x: 0, y: 40, s: 0.3, ...GREYDOG, rim: null, eyes: "dot", tail: 10 })); }), p: [["6 PACK-LIVING WOLVES", 480, 280, "wolves", ICE], ["6 PACK-LIVING DOGS", 1440, 280, "dogs", ICE]] },
  /* 60 */ { k: "both socialized to people", f: (x, t, u, d) => vd(x, t, u, d, (x) => { grey(x, { x: 1200, y: 900, flip: true, pose: KNEEL }); dog(x, { x: 820, y: 900, s: 0.8, ...WOLF, eyes: "dot", ear: 0.8, tail: -6, rim: null }); }), p: [["SOCIALIZED TO PEOPLE", 960, 170, "socialized", TEAL]] },
  /* 61 */ { k: "did not change how", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { handler(x, t, u, { a: wordTime(i, "walked") - 0.2, b: wordTime(i, "walked") + 1.2, hx0: 900, hx1: 1400 }); ring(x, 640, 740, 220, 170, wk(u, i, "change"), ICE); }), kt: [["DIDN'T FOLLOW THE HANDLER", 960, 170, "change", { col: RED, size: 72 }]] },
  /* 62 */ { k: "the researchers suggested that", f: (x, t, u, d, i) => living(x, t, u, d, { dog: { x: 980, s: 0.75, happy: true, eyes: "happy" }, extra: (x) => owner(x, { x: 1340, y: FLOOR, flip: true }) }), p: [["IT MAY DEPEND ON", 700, 170, "depend", ICE], ["A LIFE SHARED WITH PEOPLE", 700, 280, "shared", GOLD]] },
  /* 63 */ { k: "so it isn't just", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pairMove(x, t, u, { ox0: 760, ox1: 1160, dx0: 520, dx1: 920, a: 0.3, b: 1.3, lag: 0.2 }); }), p: [["NOT JUST THAT DOGS CAN", 960, 170, "isn't", ICE]] },
  /* 64 */ { k: "it's that living with", f: (x, t, u, d) => living(x, t, u, d, { cam: { s0: 1.05, s1: 1.08 }, dog: { x: 880, s: 0.75, happy: true, eyes: "happy" }, extra: (x) => { glow(x, 1040, 640, 360, GOLD, 0.25); owner(x, { x: 1200, y: FLOOR, flip: true, pose: KNEEL }); } }), kt: [["LIVING WITH YOU TEACHES IT", 960, 170, "teaches", { col: GOLD, size: 72 }]] },
  /* 65 */ { k: "if this is changing", f: (x, t, u, d) => SUBS(x, t, u, d), p: [["SUBSCRIBE", 1320, 300, "changing", RED]] },
  /* 66 */ { k: "because the last one", f: (x, t, u, d) => mirrorScene(x, t, u, d, { glow: 0.5, eyes: "dot" }), kt: [["THE LAST ONE GOES DEEPER", 960, 150, "deeper", { col: ICE, size: 72 }]] },
  // 6 · YOUR STRESS, THEIR HAIR (Short 4) — Scientific Reports 2019
  /* 67 */ { k: "your stress may show", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 700, y: 900, face: { mouth: "open" } }); at(x, 860, 330, 0, 0.6, 0.6, () => stormIcon(x, t, 0, 0)); dog(x, { x: 1180, y: 900, s: 0.8, flip: true, rim: WARM, ear: 0.3, eyes: "dot", tail: 6 }); ring(x, 1180, 760, 220, 150, wk(u, i, "body"), ICE); }), kt: [["YOUR STRESS, IN YOUR DOG'S BODY", 960, 170, "body", { col: ICE, size: 66 }]], s: [["chime", 0.1, -20]] },
  /* 68 */ { k: "in a 2019 study", f: (x, t, u, d) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), kt: [["SCIENTIFIC REPORTS|2019", 960, 220, "2019", { study: true }]] },
  /* 69 */ { k: "researchers measured a stress", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 600, 260, ICE, 0.3); molecule(x, 960, 600, 2.6 * wk(u, i, "cortisol"), t * 0.4); }), kt: [["CORTISOL", 960, 200, "cortisol", { col: ICE, size: 120 }]], p: [["A STRESS HORMONE", 960, 900, "hormone", GOLD]] },
  /* 70 */ { k: "hair of 58 dogs", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { hairStrand(x, 960, 420, 900, ramp(u, 0.1, 0.5)); for (let j = 0; j < 12; j++) iconPop(x, ramp(u, wordTime(i, "58") + 0.04 * j, d), 300 + j * 120, 760, () => dog(x, { x: 0, y: 40, s: 0.18, rim: null, eyes: "dot", tail: 20, ...(j % 2 ? BORDER : SABLE) })); }), p: [["IN THE HAIR", 960, 170, "hair", GOLD], ["58 DOGS AND THEIR OWNERS", 960, 920, "58", TEAL]] },
  /* 71 */ { k: "hair holds a record", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { hairStrand(x, 960, 600, 1200, 1, Math.min(6, Math.floor(6 * ramp(u, 0.3, d)))); }), p: [["A RECORD OF STRESS", 960, 170, "record", GOLD], ["MONTHS, NOT MINUTES", 960, 280, "months", TEAL]] },
  /* 72 */ { k: "they took samples twice", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { divider(x); sun(x, 560, 600, wk(u, i, "summer")); snow(x, 1360, 600, wk(u, i, "winter")); }), p: [["SAMPLED TWICE", 960, 170, "twice", GOLD], ["SUMMER", 560, 820, "summer", GOLD], ["WINTER", 1360, 820, "winter", ICE]] },
  /* 73 */ { k: "times the owner's long", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const k = 0.25 + 0.5 * ramp(u, 0.4, 1.4, E.out); meters(x, k, k * wk(u, i, "matched") + (1 - wk(u, i, "matched")) * 0.25); }), kt: [["THEIR STRESS MATCHED", 960, 170, "matched", { col: GOLD, size: 80 }]] },
  /* 74 */ { k: "the dog's own activity", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { toyBall(x, 760, 620, 2); crossOut(x, 760, 620, 140, wk(u, i, "explain")); dog(x, { x: 1260, y: 900, s: 0.7, flip: true, rim: WARM, ear: 0.6, eyes: "dot", tail: 20 }); }), p: [["NOT THE DOG'S ACTIVITY", 960, 170, "activity", ICE]] },
  /* 75 */ { k: "and the dog's personalities", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 960, y: 900, s: 0.85, rim: WARM, ear: 0.6, eyes: "dot", tail: 20 }); qMark(x, 1200, 420, 0.5); }), p: [["THE DOG'S PERSONALITY", 960, 170, "personalities", ICE], ["LITTLE EFFECT", 960, 280, "little", ICE]] },
  /* 76 */ { k: "but the owner's personalities", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 320, GOLD, 0.35 * wk(u, i, "did")); owner(x, { x: 960, y: 900 }); }), kt: [["THE OWNER'S PERSONALITY DID", 960, 170, "did", { col: GOLD, size: 72 }]] },
  /* 77 */ { k: "the study used shetland", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { divider(x); dog(x, { x: 560, y: 900, s: 0.75, rim: WARM, ear: 0.7, eyes: "dot", tail: 20, ...SABLE }); dog(x, { x: 1360, y: 900, s: 0.75, flip: true, rim: WARM, ear: 0.6, eyes: "dot", tail: 20, ...BORDER }); }), p: [["SHETLAND SHEEPDOGS", 560, 170, "shetland", GOLD], ["BORDER COLLIES", 1360, 170, "border", GOLD], ["NOT EVERY BREED", 960, 960, "every", ICE]] },
  /* 78 */ { k: "still the researchers concluded", f: (x, t, u, d, i) => mirrorScene(x, t, u, d, { eyes: "dot", glow: wk(u, i, "mirror"), extra: (x) => { level(x, 330, 860, 360, 0.7, ICE); level(x, 1500, 860, 360, 0.7 * wk(u, i, "mirror"), ICE); } }), kt: [["DOGS MIRROR THEIR OWNER'S STRESS", 960, 150, "mirror", { col: ICE, size: 64 }]] },
  /* 79 */ { k: "that doesn't mean your", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 700, y: 900 }); alpha(x, 1 - ramp(u, 0.6, 1.6), () => at(x, 860, 330, 0, 0.6, 0.6, () => stormIcon(x, t, 0, 0))); dog(x, { x: 1180, y: 900, s: 0.8, flip: true, rim: WARM, ear: 0.5, eyes: "happy", tail: wag(t, 0.8) }); }), kt: [["A BAD DAY WON'T RUIN YOUR DOG", 960, 170, "ruins", { col: GOLD, size: 66 }]] },
  /* 80 */ { k: "a link like this", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { meters(x, 0.6, 0.6); arrowTo(x, 830, 560, 1090, 560, wk(u, i, "causes"), GOLD); qMark(x, 960, 470, wk(u, i, "causes"), GOLD); }), p: [["A LINK ISN'T A CAUSE", 960, 170, "causes", ICE]] },
  /* 81 */ { k: "but it's a good", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 900, 640, 340, GOLD, 0.3); owner(x, { x: 700, y: 900, pose: KNEEL }); sd(x, t, { x: 1100, look: 0.5, eyes: "happy", tail: wag(t, 0.8) }); }), p: [["NOTICE HOW YOU'RE DOING", 960, 170, "notice", GOLD], ["NOT JUST YOUR DOG", 960, 280, "just", TEAL]] },
  // 7 · CLOSE (the last 20 s keep the right third clear)
  /* 82 */ { k: "so do dogs look", f: (x, t, u, d) => mirrorScene(x, t, u, d, { glow: 0.4 }), kt: [["DO DOGS LOOK LIKE THEIR OWNERS?", 960, 150, "look", { col: GOLD, size: 64 }]], s: [["chime", 0.1, -20]] },
  /* 83 */ { k: "often yes because many", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 1120, 700, 260, GOLD, 0.35); owner(x, { x: 720, y: 900 }); fluffyDog(x, { x: 1120, y: 900, s: 0.75, flip: true, tail: wag(t, 1) }); }), kt: [["OFTEN, YES", 960, 170, "yes", { col: "#3cc47c", size: 90 }]], p: [["WE PICK DOGS THAT FIT US", 960, 290, "fit", GOLD]] },
  /* 84 */ { k: "but that's the shallow", f: (x, t, u, d) => mirrorScene(x, t, u, d, { eyes: "dot" }), kt: [["THE SHALLOW VERSION", 960, 150, "shallow", { col: ICE, size: 80 }]] },
  /* 85 */ { k: "your dog also moves", f: (x, t, u, d, i) => endStage(x, (x) => { const kl = wk(u, i, "looks"); if (kl > 0) { cone(x, 590, FLOOR - 560, 1, kl, GOLD); } pairMove(x, t, u, { ox0: 260, ox1: 560, dx0: 90, dx1: 340, a: 0.2, b: 1.0, y: FLOOR }); }), p: [["MOVES WHEN YOU MOVE", 960, 170, "moves", GOLD], ["STOPS WHEN YOU STOP", 960, 280, "stops", TEAL], ["LOOKS WHERE YOU LOOK", 960, 390, "looks", GOLD]] },
  /* 86 */ { k: "and over months your", f: (x, t, u, d, i) => endStage(x, (x) => { owner(x, { x: 330, y: FLOOR }); dog(x, { x: 700, y: FLOOR, s: 0.75, flip: true, rim: WARM, ear: 0.5, eyes: "dot", tail: 18 }); level(x, 960, 820, 360, 0.5 * wk(u, i, "trace"), ICE); }), p: [["A TRACE OF YOUR STRESS", 620, 170, "trace", ICE]] },
  /* 87 */ { k: "so the next time", f: (x, t, u, d, i) => endStage(x, (x) => { glow(x, 560, 680, 320, GOLD, 0.3 * wk(u, i, "compliment")); owner(x, { x: 330, y: FLOOR, pose: pose({ armR: [40, 40] }) }); fluffyDog(x, { x: 720, s: 0.75, flip: true, tail: wag(t, 1) }); }), kt: [["TAKE IT AS A COMPLIMENT", 620, 170, "compliment", { col: GOLD, size: 66 }]] },
  /* 88 */ { k: "then take a breath", f: (x, t, u, d, i) => endStage(x, (x) => { owner(x, { x: 330, y: FLOOR, pose: KNEEL }); sd(x, t, { x: 720, y: FLOOR, s: 0.8, look: 0.5, eyes: "happy", tail: wag(t, 0.6) }); breath(x, 330, 260, wk(u, i, "breath")); }), p: [["TAKE A BREATH", 780, 170, "breath", TEAL], ["SLOW DOWN", 780, 280, "slow", TEAL], ["LET YOUR DOG COPY THAT", 780, 390, "copy", GOLD]] },
  /* 89 */ { k: "if there's a dog", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 330, y: FLOOR, pose: KNEEL }); sd(x, t, { x: 720, y: FLOOR, s: 0.8, look: 0.5, eyes: "happy", tail: wag(t, 1) }); }), p: [["COMMENT A BEHAVIOR TO EXPLAIN", 620, 200, "comments", GOLD]] },
  /* 90 */ { k: "and if you want", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 300, y: FLOOR, pose: KNEEL }); sd(x, t, { x: 640, y: FLOOR, s: 0.8, look: 0.5, eyes: "happy", tail: wag(t, 1) }); const k = ramp(u, 1.4, 1.8, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, "M 1180 650 L 1240 680 L 1180 710 Z", "#f6efe2"); }); }), p: [["LIKE", 900, 300, "like", TEAL], ["SUBSCRIBE", 900, 410, "another", RED], ["WATCH NEXT", 900, 520, "here", GOLD]] },
];
