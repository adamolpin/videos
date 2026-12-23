// ── V30 helpers ────────────────────────────────────────────────────────────────────────────────────────────────────
const GREYDOG = { color: "#9aa0a8", dark: "#6b7078", light: "#d3d7dc" };
const BEAGLE = { color: "#d39a5a", dark: "#4a3a30", light: "#f4ecdd" };
const DEG = Math.PI / 180;
/** the park: a pale sky, soft hills, two round trees, grass */
const park = (x, t, u, d, o = {}) => {
  const c = o.cam || {};
  layer(x, { cam: { cx: c.cx ?? 960, cy: c.cy ?? 540, s: push(u, d, c.s0 ?? 1, c.s1) } }, (x) => {
    x.fillStyle = linGrad(x, 0, 0, 0, FLOOR, [[0, "#8fc1e6"], [1, "#d9ecf5"]]);
    x.fillRect(-400, -400, W + 800, FLOOR + 400);
    ellipse(x, 420, FLOOR + 40, 900, 260, "#86bd73");
    ellipse(x, 1600, FLOOR + 60, 900, 230, "#79b268");
    [[250, 0.9], [1720, 1.05]].forEach(([tx, s]) => { rect(x, tx - 18 * s, FLOOR - 300 * s, 36 * s, 300 * s, "#7a5638", 8); circle(x, tx, FLOOR - 360 * s, 150 * s, "#4f9a52"); circle(x, tx - 90 * s, FLOOR - 300 * s, 100 * s, "#5aa65c"); circle(x, tx + 90 * s, FLOOR - 300 * s, 100 * s, "#5aa65c"); });
    rect(x, -400, FLOOR, W + 800, H - FLOOR + 400, "#6aa85c");
    rect(x, -400, FLOOR, W + 800, 10, rgba("#ffffff", 0.18));
    if (o.extra) o.extra(x);
  });
};
const ptA = (p, a, L) => [p[0] + Math.sin(a * DEG) * L, p[1] + Math.cos(a * DEG) * L];
/** the tail's three points (hip, control, tip) in world space for a side-view dog o, at tail angle a */
const tailPts = (o, a) => {
  const s = o.s ?? 1, f = o.flip ? -1 : 1, sit = clamp(o.sit ?? 0);
  const hip = [lerp(-100, -70, sit), lerp(-165, -70, sit)];
  const tc = ptA(hip, -90 - a * 0.6, 70), tt = ptA(tc, -90 - a, 70);
  const w = (p) => [o.x + f * s * p[0], o.y + s * p[1]];
  return [w([hip[0] - 10, hip[1] - 10]), w(tc), w(tt)];
};
const arcBetween = (x, cx, cy, r, a1, a2, col, w) => {
  let d = a2 - a1;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  x.save(); x.strokeStyle = col; x.lineWidth = w; x.lineCap = "round"; x.beginPath(); x.arc(cx, cy, r, a1, a1 + d, d < 0); x.stroke(); x.restore();
};
/** motion marks around the tail: loose = two wide soft arcs; stiff = short tight ticks near the tip */
const wagMarks = (x, o, lo, hi, kind = "loose", k = 1) => {
  if (k <= 0) return;
  const s = o.s ?? 1;
  const [h] = tailPts(o, lo), a = tailPts(o, lo)[2], b = tailPts(o, hi)[2];
  const r = Math.hypot(b[0] - h[0], b[1] - h[1]);
  const a1 = Math.atan2(a[1] - h[1], a[0] - h[0]), a2 = Math.atan2(b[1] - h[1], b[0] - h[0]);
  alpha(x, k, () => {
    if (kind === "loose") {
      arcBetween(x, h[0], h[1], r * 1.22, a1, a2, rgba("#f6efe2", 0.75), 9 * s);
      arcBetween(x, h[0], h[1], r * 1.42, a1 + 0.12, a2 - 0.12, rgba("#f6efe2", 0.45), 7 * s);
    } else {
      const am = (a1 + a2) / 2;
      for (let j = -1; j <= 1; j++) {
        const aa = am + j * 0.16;
        line(x, h[0] + Math.cos(aa) * r * 1.18, h[1] + Math.sin(aa) * r * 1.18, h[0] + Math.cos(aa) * r * 1.38, h[1] + Math.sin(aa) * r * 1.38, 8 * s, RED);
      }
    }
  });
};
/** a dashed ghost of the tail at angle a (the dog's "normal") */
const ghostTail = (x, o, a, col = TEAL) => {
  const [h, c, e] = tailPts(o, a);
  x.save(); x.strokeStyle = col; x.lineWidth = 8 * (o.s ?? 1); x.setLineDash([14, 12]); x.lineCap = "round";
  x.beginPath(); x.moveTo(h[0], h[1]); x.quadraticCurveTo(c[0], c[1], e[0], e[1]); x.stroke(); x.restore();
};
const LOOSE = (t) => 18 + 34 * Math.sin(t * 9);
const STIFFW = (t) => 74 + 6 * Math.sin(t * 26);
/** the loose, happy wag: soft eyes, panting, the hips swinging with it */
const happyDog = (x, t, o = {}, marks = 1) => {
  const d = { x: 960, y: 900, s: 0.9, rim: WARM, ear: 0.6, eyes: "happy", mouth: "pant", tail: LOOSE(t), spin: 3.5 * Math.sin(t * 9 + 1), ...o };
  dog(x, d);
  wagMarks(x, { ...d, spin: 0 }, -16, 52, "loose", marks);
};
/** the stiff, high, fast wag: tall and still, ears up, a hard look, mouth closed (never teeth) */
const stiffWag = (x, t, o = {}, marks = 1) => {
  const d = { x: 960, y: 900, s: 0.9, rim: WARM, ear: 1, eyes: "wide", mouth: "closed", head: -4, look: 0, tail: STIFFW(t), ...o };
  dog(x, d);
  wagMarks(x, d, 68, 80, "stiff", marks);
};
/** the dog from behind: rump, legs, ear tips over the back, tail swinging (outlined); bias -1 (its left) .. +1 (its right) */
const rearDog = (x, t, cx, cy, s = 1, o = {}) => at(x, cx, cy, 0, s, s, () => {
  const c = o.col || DOG, bias = o.bias ?? 0, amp = o.amp ?? 30, sp = o.speed ?? 10;
  const th = (tt) => bias * 20 + amp * Math.sin(tt * sp);
  if (o.center) { x.save(); x.strokeStyle = rgba("#f6efe2", 0.5); x.lineWidth = 5; x.setLineDash([14, 12]); x.beginPath(); x.moveTo(0, -500); x.lineTo(0, 10); x.stroke(); x.restore(); }
  const body = c.color ?? c.body;
  circle(x, 0, -300, 56, body);
  ellipse(x, -50, -330, 20, 40, c.dark); ellipse(x, 50, -330, 20, 40, c.dark);
  rect(x, -92, -150, 56, 150, c.dark, 24); rect(x, 36, -150, 56, 150, c.dark, 24);
  ellipse(x, 0, -190, 128, 118, body);
  alpha(x, 0.5, () => ellipse(x, 0, -150, 70, 50, c.light));
  if (o.track) for (let j = 8; j >= 1; j--) { const a = th(t - j * 0.025) * DEG; alpha(x, 0.6 * (1 - j / 9), () => circle(x, Math.sin(a) * 200, -270 - Math.cos(a) * 200, 12, GOLD)); }
  const a = th(t) * DEG, ex = Math.sin(a) * 200, ey = -270 - Math.cos(a) * 200, mx = Math.sin(a) * 90, my = -270 - Math.cos(a) * 120;
  const stroke = (w, col) => { x.save(); x.strokeStyle = col; x.lineWidth = w; x.lineCap = "round"; x.beginPath(); x.moveTo(0, -270); x.quadraticCurveTo(mx, my, ex, ey); x.stroke(); x.restore(); };
  stroke(40, "#ffd9a6"); stroke(26, c.dark);
  circle(x, ex, ey, 12, c.light);
  if (o.track) { circle(x, ex, ey, 18, GOLD); circle(x, ex, ey, 8, "#2b2f3a"); }
  if (o.lr) { text(x, "L", -260, -120, { size: 64, weight: 800, fill: rgba("#f6efe2", 0.7), align: "center" }); text(x, "R", 260, -120, { size: 64, weight: 800, fill: rgba("#f6efe2", 0.7), align: "center" }); }
});
/** a bias meter under a rear dog: an arc from L to R with a needle at the bias */
const biasMeter = (x, cx, cy, bias, k = 1) => alpha(x, k, () => {
  arcBetween(x, cx, cy, 170, Math.PI * 1.15, Math.PI * 1.85, rgba("#f6efe2", 0.35), 18);
  const a = Math.PI * 1.5 + bias * Math.PI * 0.33;
  line(x, cx, cy, cx + Math.cos(a) * 150, cy + Math.sin(a) * 150, 10, GOLD); circle(x, cx, cy, 16, GOLD);
  text(x, "L", cx - 200, cy - 20, { size: 48, weight: 800, fill: "#f6efe2", align: "center" }); text(x, "R", cx + 200, cy - 20, { size: 48, weight: 800, fill: "#f6efe2", align: "center" });
});
/** a TV screen with a rear-view dog wagging on it */
const tvDog = (x, t, cx, cy, bias, s = 1) => at(x, cx, cy, 0, s, s, () => {
  rect(x, -270, -190, 540, 340, "#2b2f3a", 24); rect(x, -245, -168, 490, 296, "#3b4a6e", 12);
  rect(x, -20, 150, 40, 50, "#2b2f3a"); rect(x, -110, 196, 220, 18, "#2b2f3a", 8);
  x.save(); x.beginPath(); x.rect(-245, -168, 490, 296); x.clip(); rearDog(x, t, 0, 140, 0.62, { bias, col: GREYDOG, amp: 26 }); x.restore();
});
/** a beating heart: rate = beats per second */
const beat = (x, t, cx, cy, rate, s = 0.5) => { const p = Math.pow(Math.max(0, Math.sin(t * rate * Math.PI)), 6); heart(x, cx, cy, s * (1 + 0.18 * p), "#e34a4a"); };
/** the split card: the same wag on two dogs, loose (left) vs stiff (right) */
const twoWags = (x, t, u, d, o = {}) => vd(x, t, u, d, (x) => {
  divider(x);
  if (o.hiL) glow(x, 560, 680, 300, GOLD, 0.3 * o.hiL);
  if (o.hiR) glow(x, 1360, 680, 300, RED, 0.25 * o.hiR);
  alpha(x, o.dimL ?? 1, () => happyDog(x, t, { x: 520, s: 0.72 }));
  alpha(x, o.dimR ?? 1, () => stiffWag(x, t, { x: 1400, s: 0.72, flip: true }));
  if (o.tickL) tick(x, 560, 300, 1.2, "#3cc47c", o.tickL);
  if (o.extra) o.extra(x);
});
/** a curly-tailed dog: the tail curls over the back */
const curlyDog = (x, t, o = {}) => {
  const d = { x: 960, y: 900, s: 0.8, rim: WARM, ear: 0.9, eyes: "dot", tail: 80, ...o };
  dog(x, d);
  const e = tailPts(d, 80)[2], s = d.s;
  x.save(); x.strokeStyle = d.dark ?? DOG.dark; x.lineWidth = 22 * s; x.lineCap = "round"; x.beginPath(); x.arc(e[0] + (d.flip ? -1 : 1) * 26 * s, e[1] + 6 * s, 28 * s, 0, Math.PI * 1.6); x.stroke(); x.restore();
};
/** floating music notes */
const notes = (x, t, cx, cy, n = 3) => { for (let j = 0; j < n; j++) { const p = (t * 0.6 + j / n) % 1; alpha(x, 1 - p, () => text(x, "♪", cx + 60 * j - 60, cy - 150 * p, { size: 64, weight: 800, fill: GOLD })); } };
/** the owner standing (or reaching) at ox, facing right toward a dog */
const ownerAt = (x, ox, o = {}) => owner(x, { x: ox, y: 900, ...o });
/** the front door: the owner just in, the dog wiggling with a fast wag */
const doorWag = (x, t, u, d, o = {}) => homeDoor(x, t, u, d, { cam: o.cam, owner: o.owner, dog: { tail: 30 + 34 * Math.sin(t * 15), spin: (o.wiggle ?? 4) * Math.sin(t * 15), eyes: "happy", mouth: "pant", ear: 0.7 }, extra: o.extra });

// ── the shots ───────────────────────────────────────────────────────────────────────────────────────────────────────
const SH = [
  // 1 · COLD OPEN: the door, the wag, the twist (cuts every ~2 s)
  /* 1 */ { k: "", f: (x, t, u, d) => doorWag(x, t, u, d, { cam: { cx: 1100, cy: 580, s0: 1.0, s1: 1.03 } }), kt: [["YOU WALK IN", 960, 180, "walk"]] },
  /* 2 */ { k: "and your dog's tail", f: (x, t, u, d) => doorWag(x, t, u, d, { owner: false, cam: { cx: 900, cy: 660, s0: 1.3, s1: 1.34 } }), kt: [["SO FAST", 960, 180, "fast", { col: GOLD, size: 110 }]] },
  /* 3 */ { k: "their whole back end", f: (x, t, u, d) => doorWag(x, t, u, d, { wiggle: 7, cam: { cx: 1060, cy: 560, s0: 1.0, s1: 1.03 } }), p: [["THE WHOLE BACK END SWINGS", 960, 170, "swings", GOLD]] },
  /* 4 */ { k: "a happy dog right", f: (x, t, u, d) => vd(x, t, u, d, (x) => { happyDog(x, t, { s: 1 }); tick(x, 1300, 380, 1.3, "#3cc47c", ramp(u, 0.3, 0.6)); }), kt: [["A HAPPY DOG?", 960, 180, "happy", { col: GOLD }]] },
  /* 5 */ { k: "maybe", f: (x, t, u, d) => vd(x, t, u, d, (x) => { happyDog(x, t * 0.3, { s: 1 }, 0); qMark(x, 1320, 420, ramp(u, 0.1, 0.4)); }), kt: [["MAYBE.", 960, 180, "maybe", { col: ICE, size: 110 }]] },
  /* 6 */ { k: "that exact wag can", f: (x, t, u, d) => twoWags(x, t, u, d, { dimR: ramp(u, 0.4, 1.2) }), p: [["THE SAME WAG", 960, 170, "exact", GOLD]] },
  /* 7 */ { k: "tense unsure or about", f: (x, t, u, d) => vd(x, t, u, d, (x) => stiffWag(x, t, { s: 1 })), p: [["TENSE", 560, 170, "tense", ICE], ["UNSURE", 960, 170, "unsure", ICE], ["ABOUT TO SNAP", 1360, 170, "snap", RED]] },
  /* 8 */ { k: "and scientists have found", f: (x, t, u, d) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), kt: [["SOMETHING STRANGER", 960, 200, "stranger", { col: GOLD }]] },
  /* 9 */ { k: "the side your dog's", f: (x, t, u, d) => vd(x, t, u, d, (x) => { rearDog(x, t, 960, 900, 1.15, { bias: lerp(-0.8, 0.8, ramp(u, 0.5, d)), center: true, lr: true }); }), p: [["THE SIDE IT SWINGS TOWARD", 960, 170, "side", GOLD]] },
  /* 9b */ { k: "may change once they", f: (x, t, u, d) => vd(x, t, u, d, (x) => { rearDog(x, t, 960, 900, 1.15, { bias: lerp(-0.8, 0.8, ramp(u, 0.1, d)), center: true, lr: true }); }), kt: [["IT MAY CHANGE", 960, 170, "change", { col: GOLD }]] },
  /* 10 */ { k: "to know you", f: (x, t, u, d) => vd(x, t, u, d, (x) => { ownerAt(x, 700, { pose: KNEEL }); happyDog(x, t, { x: 1180, s: 0.75, flip: true }); }), kt: [["ONCE THEY KNOW YOU", 960, 170, "know", { col: GOLD }]] },
  /* 11 */ { k: "we'll get to that", f: (x, t, u, d) => vd(x, t, u, d, (x) => { alpha(x, 0.5, () => rearDog(x, t, 960, 900, 1.0, { bias: 0.6 })); arrowTo(x, 1260, 560, 1640, 560, ramp(u, 0.2, 0.8)); }), p: [["WE'LL GET TO THAT", 960, 170, "get", TEAL]] },
  /* 12 */ { k: "but first the mistake", f: (x, t, u, d) => vd(x, t, u, d, (x) => { ownerAt(x, 640, { pose: REACH }); stiffWag(x, t, { x: 1200, s: 0.75, flip: true }); }), kt: [["THE MISTAKE ALMOST EVERY OWNER MAKES", 960, 170, "mistake", { col: ICE, size: 60 }]] },
  // 2 · NOT A HAPPY METER (Short 1 starts here)
  /* 13 */ { k: "a wagging tail does", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { happyDog(x, t, { s: 1 }); crossOut(x, 1300, 420, 220, wk(u, i, "not")); }), kt: [["A WAG DOES NOT MEAN HAPPY", 960, 170, "not", { col: GOLD, size: 70 }]], s: [["chime", 0.1, -20]] },
  /* 14 */ { k: "it mostly means your", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 300, GOLD, 0.15 + 0.2 * ramp(u, 0.4, d)); happyDog(x, t * 1.3, { x: 960, s: 0.95 }); }), p: [["AROUSED", 760, 170, "aroused", GOLD], ["ALERT", 1160, 170, "alert", GOLD]] },
  /* 14b */ { k: "or ready to interact", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 320, TEAL, 0.25); happyDog(x, t * 1.3, { x: 960, s: 0.95, look: 0.4 }); }), kt: [["READY TO INTERACT", 960, 170, "ready", { col: TEAL }]] },
  /* 15 */ { k: "that energy can be", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 340, GOLD, 0.35); happyDog(x, t, { s: 1 }); }), kt: [["JOY", 960, 180, "joy", { col: GOLD, size: 120 }]] },
  /* 16 */ { k: "but it can also", f: (x, t, u, d) => vd(x, t, u, d, (x) => stiffWag(x, t, { s: 1, eyes: "dot", ear: 0.7 })), p: [["NERVES", 560, 170, "nerves", ICE], ["FRUSTRATION", 960, 170, "frustration", ICE], ["A WARNING", 1360, 170, "warning", RED]] },
  /* 17 */ { k: "a dog can wag while", f: (x, t, u, d) => vd(x, t, u, d, (x) => { grey(x, { x: 1380, y: 900, flip: true, pose: pose({ armR: [40, 10] }) }); const c = ramp(u, 0.2, d, E.inOut); dog(x, { x: lerp(980, 640, c), y: 900, s: 0.8, rim: WARM, ear: 0.3, eyes: "dot", look: 0.1, tail: 8 + 22 * Math.sin(t * 12), walk: c > 0 && c < 1 ? -t * 18 : undefined }); }), p: [["WAGGING WHILE BACKING AWAY", 960, 170, "backing", ICE]] },
  /* 18 */ { k: "a dog can wag right", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { stiffWag(x, t, { s: 1 }); soundWave(x, 1300, 560, u, RED, wk(u, i, "growls")); }), p: [["RIGHT BEFORE A GROWL", 960, 170, "growls", RED]] },
  /* 19 */ { k: "that's why people get", f: (x, t, u, d) => vd(x, t, u, d, (x) => { ownerAt(x, 700, { pose: BACKOFF, face: { mouth: "open" } }); stiffWag(x, t, { x: 1200, s: 0.75, flip: true }); qMark(x, 760, 330, ramp(u, 0.3, 0.6)); }), p: [["SEEMED FRIENDLY A SECOND AGO", 960, 170, "friendly", ICE]] },
  /* 20 */ { k: "so when you see", f: (x, t, u, d) => vd(x, t, u, d, (x) => { ownerAt(x, 640); happyDog(x, t, { x: 1180, s: 0.75, flip: true }); }), p: [["DON'T STOP AT THE WAG", 960, 170, "stop", GOLD]] },
  /* 21 */ { k: "ask what kind of", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const o = { x: 960, s: 1 }; happyDog(x, t, o); ring(x, 800, 620, 140, 160, wk(u, i, "kind")); ring(x, 980, 640, 330, 200, wk(u, i, "body"), TEAL); }), p: [["WHAT KIND OF WAG?", 760, 170, "kind", GOLD], ["THE REST OF THE BODY", 1220, 280, "body", TEAL]] },
  /* 22 */ { k: "the tail starts the", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { happyDog(x, t, { x: 960, s: 0.85 }, 0.5); }), kt: [["THE TAIL STARTS THE SENTENCE", 960, 170, "starts", { col: GOLD, size: 70 }]] },
  /* 22b */ { k: "it doesn't finish it", f: (x, t, u, d) => vd(x, t, u, d, (x) => { happyDog(x, t, { x: 960, s: 0.85 }, 0.5); ring(x, 980, 640, 330, 200, ramp(u, 0.1, 0.4), TEAL); }), kt: [["IT DOESN'T FINISH IT", 960, 170, "doesn't", { col: ICE }]] },
  // 3 · HEIGHT, THEN THE SWING
  /* 23 */ { k: "so how do you", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 960, y: 900, s: 0.95, rim: WARM, ear: 0.6, eyes: "dot", tail: 18 }); qMark(x, 1300, 420, ramp(u, 0.2, 0.5)); }), kt: [["READ THE REST", 960, 170, "rest", { col: GOLD }]] },
  /* 24 */ { k: "start with height", f: (x, t, u, d) => vd(x, t, u, d, (x) => { const o = { x: 1060, y: 900, s: 0.95, rim: WARM, ear: 0.6, eyes: "dot" }; const a = lerp(-50, 75, 0.5 + 0.5 * Math.sin(u * 2.2)); dog(x, { ...o, tail: a }); }), kt: [["HEIGHT", 960, 180, "height", { col: GOLD, size: 120 }]], s: [["chime", 0.1, -20]] },
  /* 25 */ { k: "every dog has a", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const o = { x: 1000, y: 900, s: 1, rim: WARM, ear: 0.6, eyes: "dot", tail: 18 }; dog(x, o); ghostTail(x, o, 18); ring(x, tailPts(o, 18)[2][0], tailPts(o, 18)[2][1], 90, 90, wk(u, i, "neutral")); }), p: [["A NATURAL RESTING POSITION", 960, 170, "natural", TEAL], ["LEARN YOUR DOG'S NEUTRAL", 960, 280, "neutral", GOLD]] },
  /* 26 */ { k: "around that level and", f: (x, t, u, d) => vd(x, t, u, d, (x) => { const o = { x: 1000, y: 900, s: 1, rim: WARM, ear: 0.5, eyes: "happy", tail: 18 + 10 * Math.sin(t * 5) }; ghostTail(x, o, 18); dog(x, o); }), p: [["AT NEUTRAL, LOOSE", 760, 170, "loose", TEAL], ["CALM", 1220, 170, "calm", GOLD]] },
  /* 27 */ { k: "high and stiff often", f: (x, t, u, d) => vd(x, t, u, d, (x) => { const o = { x: 1000, y: 900, s: 1, rim: WARM, ear: 1, eyes: "wide", tail: 72 }; ghostTail(x, o, 18); dog(x, o); }), p: [["HIGH AND STIFF", 960, 170, "high", RED], ["VERY ALERT", 760, 280, "alert", ICE], ["CONFIDENT AND TENSE", 1220, 280, "confident", ICE]] },
  /* 28 */ { k: "low or tucked between", f: (x, t, u, d) => vd(x, t, u, d, (x) => { const o = { x: 1000, y: 900, s: 1, rim: WARM, ear: 0.15, eyes: "sad", look: -0.3, tail: lerp(10, -62, ramp(u, 0.2, 1.2, E.out)) }; ghostTail(x, o, 18); dog(x, o); }), p: [["LOW OR TUCKED", 960, 170, "tucked", ICE], ["WORRY OR FEAR", 960, 280, "worry", ICE]] },
  /* 29 */ { k: "a curly tailed breed", f: (x, t, u, d) => vd(x, t, u, d, (x) => { divider(x); curlyDog(x, t, { x: 560, s: 0.72, ...TERRIER }); dog(x, { x: 1380, y: 900, s: 0.72, rim: WARM, ear: 0.5, eyes: "dot", tail: -38, ...GREYDOG }); }), p: [["CURLY TAIL", 560, 200, "curly", TEAL], ["LOW-SLUNG TAIL", 1380, 200, "-slung", TEAL]] },
  /* 30 */ { k: "look different so compare", f: (x, t, u, d) => vd(x, t, u, d, (x) => { const o = { x: 1000, y: 900, s: 1, rim: WARM, ear: 0.6, eyes: "dot", tail: 26 }; ghostTail(x, o, 26, GOLD); dog(x, o); }), kt: [["COMPARE TO THEIR OWN NORMAL", 960, 170, "compare", { col: GOLD, size: 66 }]], p: [["NOT SOMEONE ELSE'S DOG", 960, 970, "else", ICE]] },
  /* 31 */ { k: "now add the swing", f: (x, t, u, d) => vd(x, t, u, d, (x) => happyDog(x, t, { s: 1 })), kt: [["THE SWING", 960, 180, "add", { col: GOLD, size: 120 }]], s: [["chime", 0.1, -20]] },
  /* 32 */ { k: "a loose wide wag", f: (x, t, u, d) => vd(x, t, u, d, (x) => happyDog(x, t, { s: 1.05, spin: 6 * Math.sin(t * 9 + 1) })), p: [["LOOSE AND WIDE", 760, 170, "loose", TEAL], ["THE HIPS SWING TOO", 1200, 170, "hips", TEAL], ["SOMETIMES IN CIRCLES", 960, 280, "circles", GOLD]] },
  /* 33 */ { k: "usually goes with a", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 320, GOLD, 0.3); happyDog(x, t, { s: 1 }); }), kt: [["RELAXED AND FRIENDLY", 960, 170, "relaxed", { col: GOLD }]] },
  /* 34 */ { k: "a fast tight stiff", f: (x, t, u, d) => vd(x, t, u, d, (x) => stiffWag(x, t, { s: 1.05 })), p: [["FAST", 640, 170, "fast", ICE], ["TIGHT", 960, 170, "tight", ICE], ["STIFF", 1280, 170, "stiff", RED]] },
  /* 35 */ { k: "held high and barely", f: (x, t, u, d) => layer(x, { cam: { cx: 820, cy: 600, s: push(u, d, 1.25, 1.29) } }, (x) => { voidBg(x, "#26324f", 960, 520); stiffWag(x, t, { s: 1 }); }), p: [["HELD HIGH", 760, 200, "held", RED], ["BARELY SWINGING", 1200, 200, "barely", ICE]] },
  /* 36 */ { k: "is a very different", f: (x, t, u, d) => twoWags(x, t, u, d, { hiR: 1 }), kt: [["A VERY DIFFERENT SIGNAL", 960, 170, "different", { col: ICE, size: 70 }]] },
  /* 37 */ { k: "same dog same tail", f: (x, t, u, d) => twoWags(x, t, u, d, {}), p: [["SAME DOG", 560, 170, "dog", TEAL], ["SAME TAIL", 1360, 170, "tail", TEAL]], kt: [["DIFFERENT MESSAGE", 960, 980, "message", { col: GOLD, size: 70 }]] },
  // 4 · THE QUICK TEST
  /* 38 */ { k: "quick test", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 520, 300, GOLD, 0.3); qMark(x, 960, 600, ramp(u, 0.1, 0.4), GOLD); }), kt: [["QUICK TEST", 960, 200, "quick", { col: GOLD, size: 120 }]], s: [["chime", 0.1, -20]] },
  /* 39 */ { k: "two dogs both wagging", f: (x, t, u, d) => twoWags(x, t, u, d, {}), p: [["TWO DOGS, BOTH WAGGING", 960, 170, "two", GOLD]] },
  /* 40 */ { k: "one has a soft", f: (x, t, u, d) => twoWags(x, t, u, d, { hiL: 1, dimR: 0.35 }), p: [["A SOFT FACE", 560, 170, "soft", TEAL], ["A WIGGLY BODY", 560, 280, "wiggly", TEAL], ["A WIDE, LOW SWISH", 560, 390, "swish", GOLD]] },
  /* 41 */ { k: "the other is standing", f: (x, t, u, d) => twoWags(x, t, u, d, { hiR: 1, dimL: 0.35 }), p: [["STANDING TALL AND STILL", 1360, 170, "standing", ICE], ["SHORT, QUICK, UP HIGH", 1360, 280, "quick", RED]] },
  /* 42 */ { k: "which one do you", f: (x, t, u, d) => twoWags(x, t, u, d, { extra: (x) => qMark(x, 960, 300, ramp(u, 0.1, 0.4), GOLD) }), kt: [["WHICH ONE DO YOU GREET?", 960, 170, "which", { col: GOLD, size: 70 }]] },
  /* 43 */ { k: "the first", f: (x, t, u, d) => twoWags(x, t, u, d, { hiL: 1, tickL: ramp(u, 0.1, 0.4) }), kt: [["THE FIRST", 560, 170, "first", { col: "#3cc47c" }]] },
  /* 44 */ { k: "the second is asking", f: (x, t, u, d) => twoWags(x, t, u, d, { hiR: 1, dimL: 0.5 }), p: [["SLOW DOWN", 1360, 170, "slow", RED], ["LOOK CLOSER", 1360, 280, "closer", GOLD]] },
  // 5 · THE SIDE SWITCH (Short 2 starts here) — iScience 2022
  /* 45 */ { k: "your dog's tail may", f: (x, t, u, d) => vd(x, t, u, d, (x) => { rearDog(x, t, 960, 930, 1.1, { bias: lerp(-0.7, 0.7, ramp(u, 0.6, d)), center: true }); }), kt: [["IT MAY SWITCH SIDES", 960, 170, "swing", { col: GOLD }]], s: [["chime", 0.1, -20]] },
  /* 46 */ { k: "scientists have noticed that", f: (x, t, u, d) => vd(x, t, u, d, (x) => rearDog(x, t, 960, 930, 1.1, { bias: -0.6, center: true, lr: true })), p: [["MANY DOGS DON'T WAG EVENLY", 960, 170, "evenly", GOLD]] },
  /* 47 */ { k: "the tail swings a", f: (x, t, u, d) => vd(x, t, u, d, (x) => { rearDog(x, t, 760, 930, 1.0, { bias: 0.7, center: true }); const a = (14 + 26 * Math.sin(t * 3)) * DEG; line(x, 1440, 330, 1440 + Math.sin(a) * 300, 330 + Math.cos(a) * 300, 8, "#f6efe2"); circle(x, 1440 + Math.sin(a) * 300, 330 + Math.cos(a) * 300, 34, GOLD); circle(x, 1440, 330, 12, "#f6efe2"); }), p: [["A LITTLE MORE TO ONE SIDE", 760, 170, "one", TEAL], ["LIKE A PENDULUM, OFF CENTER", 1300, 280, "pendulum", GOLD]] },
  /* 48 */ { k: "in a 2022 study", f: (x, t, u, d) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), kt: [["ISCIENCE|2022", 960, 220, "2022", { study: true }]] },
  /* 49 */ { k: "researchers used motion tracking", f: (x, t, u, d) => vd(x, t, u, d, (x) => rearDog(x, t, 960, 930, 1.1, { col: BEAGLE, track: true, bias: -0.3 })), p: [["MOTION TRACKING", 760, 170, "motion", GOLD], ["FOLLOWING THE TAIL TIPS", 1200, 280, "follow", TEAL]] },
  /* 50 */ { k: "ten beagles as they", f: (x, t, u, d) => vd(x, t, u, d, (x) => { for (let j = 0; j < 10; j++) iconPop(x, ramp(u, 0.05 * j, 1), 280 + (j % 5) * 340, 560 + Math.floor(j / 5) * 340, () => dog(x, { x: 0, y: 0, s: 0.34, ...BEAGLE, eyes: "dot", ear: 0.4, tail: wag(t + j, 0.5) })); }), p: [["TEN BEAGLES", 960, 170, "ten", GOLD], ["MEETING A PERSON", 960, 280, "met", TEAL]] },
  /* 51 */ { k: "once a day for", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { for (let j = 0; j < 3; j++) iconPop(x, ramp(u, wordTime(i, "three") + 0.2 * j, d), 560 + j * 400, 640, () => { rect(x, -140, -150, 280, 300, "#f6efe2", 20); rect(x, -140, -150, 280, 70, "#9e2b2b", 20); rect(x, -140, -110, 280, 30, "#9e2b2b"); text(x, `DAY ${j + 1}`, 0, 70, { size: 64, weight: 800, fill: "#2b2f3a", align: "center" }); }); }), p: [["ONCE A DAY", 760, 170, "once", TEAL], ["FOR THREE DAYS", 1200, 170, "three", GOLD]] },
  /* 52 */ { k: "on the first day", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { grey(x, { x: 1460, y: 900, flip: true }); rearDog(x, t, 820, 930, 0.95, { col: BEAGLE, bias: lerp(0, -0.8, wk(u, i, "left")), center: true, lr: true }); }), p: [["DAY 1: SOMEONE UNFAMILIAR", 960, 170, "unfamiliar", ICE], ["LEANED LEFT", 820, 280, "left", GOLD]] },
  /* 53 */ { k: "or had no bias", f: (x, t, u, d) => vd(x, t, u, d, (x) => { grey(x, { x: 1460, y: 900, flip: true }); rearDog(x, t, 820, 930, 0.95, { col: BEAGLE, bias: 0, center: true, lr: true }); }), p: [["OR NO BIAS AT ALL", 960, 170, "bias", ICE]] },
  /* 54 */ { k: "within three days of", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { grey(x, { x: 1460, y: 900, flip: true }); rearDog(x, t, 820, 930, 0.95, { col: BEAGLE, bias: lerp(-0.5, 0.8, ramp(u, wordTime(i, "shifted"), wordTime(i, "right") + 0.4)), center: true, lr: true }); }), p: [["WITHIN THREE DAYS", 960, 170, "within", TEAL], ["SHIFTED RIGHT", 820, 280, "right", GOLD]] },
  /* 55 */ { k: "the researchers suggested the", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 340, GOLD, 0.25); grey(x, { x: 1260, y: 900, flip: true, pose: pose({ ...KNEEL, armR: [60, -8] }) }); dog(x, { x: 820, y: 900, s: 0.62, ...BEAGLE, eyes: "happy", ear: 0.5, tail: wag(t, 0.8), rim: WARM }); }), kt: [["A SIGN OF GROWING FAMILIARITY", 960, 170, "familiarity", { col: GOLD, size: 64 }]] },
  /* 56 */ { k: "it's a small study", f: (x, t, u, d) => vd(x, t, u, d, (x) => { for (let j = 0; j < 10; j++) dog(x, { x: 280 + (j % 5) * 340, y: 560 + Math.floor(j / 5) * 340, s: 0.34, ...BEAGLE, eyes: "dot", ear: 0.4, tail: 20 }); }), p: [["A SMALL STUDY", 760, 170, "small", ICE], ["HARD TO SEE BY EYE", 1200, 170, "eyes", ICE]] },
  /* 57 */ { k: "but it hints that", f: (x, t, u, d) => vd(x, t, u, d, (x) => { ownerAt(x, 700, { pose: KNEEL }); happyDog(x, t, { x: 1180, s: 0.75, flip: true }); }), kt: [["A WAG MAY CHANGE AS THEY KNOW YOU", 960, 170, "change", { col: GOLD, size: 58 }]] },
  // 6 · THE TWIST: DOGS READ IT TOO (Short 3) — Current Biology 2013
  /* 58 */ { k: "and here's the twist", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 300, GOLD, 0.3); rearDog(x, t, 960, 930, 1.0, { bias: 0.4 }); }), kt: [["THE TWIST", 960, 180, "twist", { col: GOLD, size: 120 }]], s: [["chime", 0.1, -20]] },
  /* 59 */ { k: "you're not the only", f: (x, t, u, d) => vd(x, t, u, d, (x) => { rearDog(x, t, 700, 930, 0.95, { bias: 0.4 }); dog(x, { x: 1400, y: 900, s: 0.75, flip: true, ...GREYDOG, eyes: "dot", ear: 0.9, look: -0.1, tail: 18 }); }), p: [["YOU'RE NOT THE ONLY ONE READING IT", 960, 170, "only", GOLD]] },
  /* 60 */ { k: "dogs can tell which", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { rearDog(x, t, 700, 930, 0.95, { bias: -0.6 }); dog(x, { x: 1400, y: 900, s: 0.75, flip: true, ...GREYDOG, eyes: "wide", ear: 1, tail: 0 }); beat(x, t, 1400, 420, 2.4, 0.45 * wk(u, i, "bodies")); }), kt: [["DOGS CAN TELL WHICH WAY", 960, 170, "tell", { col: GOLD, size: 70 }]], p: [["AND THEIR BODIES REACT", 960, 280, "bodies", RED]] },
  /* 61 */ { k: "in a 2013 study", f: (x, t, u, d) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), kt: [["CURRENT BIOLOGY|2013", 960, 220, "2013", { study: true }]] },
  /* 62 */ { k: "dogs watched videos of", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { tvDog(x, t, 1180, 560, u < wordTime(i, "right") ? -0.8 : 0.8, 1); dog(x, { x: 560, y: 900, s: 0.72, sit: 1, ...GREYDOG, eyes: "dot", ear: 0.8, look: 0.3, tail: 10 }); }), p: [["VIDEOS OF OTHER DOGS", 960, 170, "videos", TEAL], ["MOSTLY LEFT", 1000, 960, "left", GOLD], ["OR MOSTLY RIGHT", 1400, 960, "right", GOLD]] },
  /* 63 */ { k: "when the dog on", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { tvDog(x, t, 1180, 560, -0.8, 1); dog(x, { x: 560, y: 900, s: 0.72, sit: 1, ...GREYDOG, eyes: "wide", ear: 1, look: 0.3, tail: -10 }); beat(x, t, 560, 300, 3, 0.5 * wk(u, i, "heart")); }), p: [["WAGGING LEFT", 1180, 170, "left", ICE], ["HIGHER HEART ACTIVITY", 560, 960, "heart", RED], ["MORE ANXIOUS BEHAVIOR", 1180, 960, "anxious", RED]] },
  /* 64 */ { k: "when it wagged to", f: (x, t, u, d) => vd(x, t, u, d, (x) => { tvDog(x, t, 1180, 560, 0.8, 1); dog(x, { x: 560, y: 900, s: 0.72, sit: 1, ...GREYDOG, eyes: "happy", ear: 0.5, look: 0.3, tail: wag(t, 0.5) }); beat(x, t, 560, 300, 1.2, 0.4); }), p: [["WAGGING RIGHT", 1180, 170, "right", TEAL], ["MORE RELAXED", 560, 960, "relaxed", GOLD]] },
  /* 65 */ { k: "so dogs may pick", f: (x, t, u, d) => vd(x, t, u, d, (x) => { rearDog(x, t, 960, 930, 1.0, { bias: 0.3, track: true }); ring(x, 960, 560, 260, 200, ramp(u, 0.3, 0.8)); }), p: [["DETAILS WE BARELY NOTICE", 960, 170, "barely", GOLD]] },
  /* 66 */ { k: "when your dog meets", f: (x, t, u, d, i) => park(x, t, u, d, { extra: (x) => { const a = { x: 720, y: FLOOR, s: 0.8, rim: WARM, ear: 0.7, eyes: "dot", tail: LOOSE(t) }; dog(x, a); const b = { x: 1240, y: FLOOR, s: 0.8, flip: true, ...GREYDOG, eyes: "dot", ear: 0.7, tail: 30 + 20 * Math.sin(t * 10) }; dog(x, b); const ta = tailPts(a, 20)[2], tb = tailPts(b, 30)[2]; ring(x, ta[0], ta[1], 90, 90, wk(u, i, "both")); ring(x, tb[0], tb[1], 90, 90, wk(u, i, "both")); } }), p: [["WATCH BOTH TAILS", 960, 170, "both", GOLD], ["NOT JUST YOUR OWN DOG'S", 960, 280, "own", TEAL]] },
  /* 67 */ { k: "the other dog may", f: (x, t, u, d) => park(x, t, u, d, { cam: { cx: 1100, cy: 620, s0: 1.15, s1: 1.18 }, extra: (x) => { dog(x, { x: 720, y: FLOOR, s: 0.8, rim: WARM, ear: 0.7, eyes: "dot", tail: LOOSE(t) }); dog(x, { x: 1240, y: FLOOR, s: 0.8, flip: true, ...GREYDOG, eyes: "dot", ear: 1, look: -0.1, tail: 30 }); } }), kt: [["READING SIGNALS YOU'VE MISSED", 960, 170, "signals", { col: GOLD, size: 64 }]] },
  /* 68 */ { k: "if this is changing", f: (x, t, u, d) => SUBS(x, t, u, d), p: [["SUBSCRIBE", 1320, 300, "subscribe", RED]] },
  /* 69 */ { k: "because the next wag", f: (x, t, u, d) => vd(x, t, u, d, (x) => { alpha(x, 0.6, () => stiffWag(x, t, { s: 1 })); warnSign(x, 1380, 380, 0.8 * ramp(u, 0.3, 0.7, E.out)); }), kt: [["THE ONE THAT MATTERS MOST", 960, 170, "matters", { col: ICE, size: 70 }]] },
  // 7 · THE WARNING WAG (Short 4)
  /* 70 */ { k: "if a dog's tail", f: (x, t, u, d) => vd(x, t, u, d, (x) => stiffWag(x, t, { s: 1.05 })), p: [["TAIL WAGGING", 760, 170, "wagging", ICE], ["BODY GONE STILL", 1200, 170, "still", RED]], s: [["chime", 0.1, -20]] },
  /* 71 */ { k: "don't reach out", f: (x, t, u, d) => vd(x, t, u, d, (x) => { ownerAt(x, 640, { pose: REACH }); stiffWag(x, t, { x: 1220, s: 0.8, flip: true }); crossOut(x, 945, 590, 65, ramp(u, 0.2, 0.5)); }), kt: [["DON'T REACH OUT", 960, 170, "reach", { col: RED }]] },
  /* 72 */ { k: "a tail held high", f: (x, t, u, d) => layer(x, { cam: { cx: 820, cy: 600, s: push(u, d, 1.2, 1.24) } }, (x) => { voidBg(x, "#26324f", 960, 520); stiffWag(x, t, { s: 1 }); }), p: [["HELD HIGH", 760, 200, "high", RED], ["A SHORT, STIFF ARC", 1200, 200, "stiff", RED]] },
  /* 73 */ { k: "while everything else freezes", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 340, ICE, 0.2); stiffWag(x, t, { s: 1 }); }), p: [["EVERYTHING ELSE FREEZES", 960, 170, "freezes", ICE], ["NOT AN INVITATION", 960, 280, "invitation", RED]] },
  /* 74 */ { k: "look for a closed", f: (x, t, u, d, i) => layer(x, { cam: { cx: 1040, cy: 560, s: push(u, d, 1.15, 1.19) } }, (x) => { voidBg(x, "#26324f", 960, 520); stiffWag(x, t, { s: 1 }, 0.5); ring(x, 1215, 655, 60, 42, wk(u, i, "closed"), RED); ring(x, 1145, 595, 50, 38, wk(u, i, "hard"), GOLD); arrowTo(x, 900, 760, 1160, 760, wk(u, i, "weight"), TEAL); }), p: [["A CLOSED MOUTH", 600, 200, "closed", RED], ["A HARD STARE", 600, 310, "hard", GOLD], ["WEIGHT LEANING FORWARD", 600, 420, "weight", TEAL]] },
  /* 75 */ { k: "that combination often means", f: (x, t, u, d) => vd(x, t, u, d, (x) => { stiffWag(x, t, { x: 1080, s: 0.95 }); warnSign(x, 480, 560, ramp(u, 0.2, 0.6, E.out)); }), kt: [["UNCOMFORTABLE", 960, 170, "uncomfortable", { col: ICE }]], p: [["MAY BE GETTING READY TO REACT", 960, 280, "react", RED]] },
  /* 76 */ { k: "it's easy to see", f: (x, t, u, d) => vd(x, t, u, d, (x) => { ownerAt(x, lerp(560, 660, ramp(u, 0, d)), { pose: REACH }); stiffWag(x, t, { x: 1220, s: 0.8, flip: true }); }), p: [["EASY TO REACH OUT ANYWAY", 960, 170, "anyway", ICE]] },
  /* 77 */ { k: "don't", f: (x, t, u, d) => vd(x, t, u, d, (x) => { ownerAt(x, 660, { pose: REACH }); stiffWag(x, t, { x: 1220, s: 0.8, flip: true }); crossOut(x, 945, 590, 65, ramp(u, 0.05, 0.3)); }), kt: [["DON'T.", 960, 180, "don't", { col: RED, size: 120 }]] },
  /* 78 */ { k: "give the dog space", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const c = ramp(u, 0.2, d, E.out); ownerAt(x, lerp(700, 480, c), { pose: CALM }); dog(x, { x: lerp(1180, 1500, ramp(u, wordTime(i, "move"), d, E.out)), y: 900, s: 0.8, flip: false, rim: WARM, ear: 0.6, eyes: "dot", tail: 20, walk: u > wordTime(i, "move") ? t * 22 : undefined }); gapMark(x, 760, 1160, 700, ramp(u, 0.3, 0.8)); }), p: [["GIVE THE DOG SPACE", 760, 170, "space", TEAL], ["LET THEM MOVE AWAY", 1220, 280, "move", TEAL]] },
  /* 79 */ { k: "and keep children from", f: (x, t, u, d) => vd(x, t, u, d, (x) => { ownerAt(x, 760, { pose: pose({ armR: [80, -10], armL: [10, 10] }) }); toddler(x, { x: 980, y: 900, flip: true }); dog(x, { x: 1500, y: 900, s: 0.62, flip: true, rim: WARM, ear: 1, eyes: "wide", mouth: "closed", tail: STIFFW(t) }); }), p: [["KEEP CHILDREN BACK", 960, 170, "children", GOLD]] },
  /* 80 */ { k: "if your own dog", f: (x, t, u, d) => vd(x, t, u, d, (x) => { grey(x, { x: 1200, y: 900, flip: true, pose: pose({ armR: [70, 10] }) }); ownerAt(x, 640); sd(x, t, { x: 900, y: 900, s: 0.7, flip: false, eyes: "dot", look: 0.3, tail: 18 }); }), p: [["IF IT HAPPENS OFTEN", 960, 170, "often", ICE], ["A QUALIFIED TRAINER OR BEHAVIORIST", 960, 280, "trainer", GOLD]] },
  // 8 · WHY DOGS WAG AT ALL — Biology Letters 2024
  /* 81 */ { k: "so why do dogs", f: (x, t, u, d) => vd(x, t, u, d, (x) => { happyDog(x, t, { s: 0.95 }); qMark(x, 1320, 420, ramp(u, 0.2, 0.5)); }), kt: [["WHY DO DOGS WAG SO MUCH?", 960, 170, "why", { col: GOLD, size: 70 }]], s: [["chime", 0.1, -20]] },
  /* 82 */ { k: "even scientists say tail", f: (x, t, u, d) => vd(x, t, u, d, (x) => { journal(x, 960, 620, 1); }), p: [["ONE OF THE MOST OBVIOUS", 960, 170, "obvious", GOLD], ["ONE OF THE LEAST STUDIED", 960, 960, "least", ICE]] },
  /* 83 */ { k: "a 2024 review in", f: (x, t, u, d) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), kt: [["BIOLOGY LETTERS|2024", 960, 220, "2024", { study: true }]] },
  /* 84 */ { k: "wag far more than", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { divider(x); happyDog(x, t, { x: 560, s: 0.75 }); alpha(x, ramp(u, wordTime(i, "wolves") - 0.2, wordTime(i, "wolves") + 0.2), () => dog(x, { x: 1380, y: 900, s: 0.8, flip: true, ...WOLF, eyes: "dot", tail: -20 + 4 * Math.sin(t * 2) })); }), p: [["DOGS WAG FAR MORE", 560, 170, "far", GOLD], ["MORE THAN WOLVES", 1380, 170, "wolves", ICE]] },
  /* 85 */ { k: "the authors suggested two", f: (x, t, u, d) => vd(x, t, u, d, (x) => { [560, 1360].forEach((cx, j) => iconPop(x, ramp(u, 0.3 + 0.25 * j, d), cx, 600, () => { rect(x, -180, -200, 360, 400, "#f6efe2", 26); text(x, `${j + 1}`, 0, 70, { size: 200, weight: 800, fill: "#2b2f3a", align: "center" }); })); }), kt: [["TWO POSSIBLE REASONS", 960, 170, "two", { col: GOLD }]] },
  /* 86 */ { k: "maybe wagging came along", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 500, y: 900, s: 0.75, ...WOLF, eyes: "dot", tail: -20 }); arrowTo(x, 760, 640, 1120, 640, ramp(u, 0.6, 1.6)); alpha(x, ramp(u, 1.4, 1.8), () => happyDog(x, t, { x: 1420, s: 0.75, flip: true })); }), p: [["A SIDE EFFECT", 760, 170, "side", TEAL], ["OF BREEDING DOGS TO BE TAMER", 1200, 280, "tamer", GOLD]] },
  /* 87 */ { k: "or maybe humans picked", f: (x, t, u, d) => vd(x, t, u, d, (x) => { ownerAt(x, 640, { pose: KNEEL }); happyDog(x, t, { x: 1120, s: 0.75, flip: true }); notes(x, t, 1300, 420); }), p: [["PICKED ON PURPOSE", 760, 170, "purpose", TEAL], ["WE'RE DRAWN TO RHYTHM", 1200, 280, "rhythm", GOLD]] },
  /* 88 */ { k: "either way it's a", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { line(x, 160, 900, 1760, 900, 6, rgba("#f6efe2", 0.25)); for (let j = 0; j < 3; j++) alpha(x, 0.25 + 0.15 * j, () => { grey(x, { x: 260 + j * 380, y: 900, s: 0.55 }); dog(x, { x: 380 + j * 380, y: 900, s: 0.35, ...GREYDOG, eyes: "dot", tail: wag(t + j, 0.6) }); }); ownerAt(x, 1420, { s: 0.6 }); dog(x, { x: 1580, y: 900, s: 0.4, rim: WARM, eyes: "happy", tail: wag(t, 1) }); }), kt: [["THOUSANDS OF YEARS", 960, 170, "thousands", { col: GOLD }]], p: [["AND WE STILL MISREAD IT", 960, 290, "misread", ICE]] },
  // 9 · READ THE WHOLE DOG
  /* 89 */ { k: "so don't trust the", f: (x, t, u, d) => vd(x, t, u, d, (x) => { happyDog(x, t, { s: 1 }); ring(x, 760, 620, 150, 170, ramp(u, 0.2, 0.6)); }), kt: [["DON'T TRUST THE TAIL ALONE", 960, 170, "trust", { col: GOLD, size: 70 }]], s: [["chime", 0.1, -20]] },
  /* 90 */ { k: "look at the ears", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dog(x, { x: 960, y: 900, s: 1.1, rim: WARM, ear: 0.6, eyes: "dot", tail: 20 }); ring(x, 1075, 570, 62, 62, wk(u, i, "ears")); ring(x, 1155, 595, 46, 36, wk(u, i, "eyes"), TEAL); ring(x, 1220, 650, 56, 40, wk(u, i, "mouth"), RED); ring(x, 960, 760, 300, 150, wk(u, i, "weight"), ICE); }), p: [["EARS", 560, 170, "ears", GOLD], ["EYES", 820, 170, "eyes", TEAL], ["MOUTH", 1100, 170, "mouth", RED], ["WEIGHT", 1380, 170, "weight", ICE]] },
  /* 91 */ { k: "a soft face a", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 320, GOLD, 0.3); happyDog(x, t, { s: 1 }); }), p: [["A SOFT FACE", 560, 170, "soft", TEAL], ["A LOOSE BODY", 960, 170, "body", TEAL], ["A LOOSE WAG", 1360, 170, "wag", TEAL]], kt: [["A HAPPY DOG", 960, 980, "happy", { col: GOLD, size: 70 }]] },
  /* 92 */ { k: "a stiff body with", f: (x, t, u, d) => vd(x, t, u, d, (x) => stiffWag(x, t, { s: 1 })), kt: [["A STIFF WAG MEANS SLOW DOWN", 960, 170, "slow", { col: ICE, size: 70 }]] },
  /* 93 */ { k: "and if you're not", f: (x, t, u, d) => vd(x, t, u, d, (x) => { ownerAt(x, 700, { pose: KNEEL }); dog(x, { x: 1300, y: 900, s: 0.75, flip: true, rim: WARM, ear: 0.6, eyes: "dot", tail: 18 }); clockFace(x, 960, 360, 110, 3, 10 + 30 * ramp(u, 0, d)); }), kt: [["WAIT.", 960, 170, "wait", { col: GOLD, size: 110 }]] },
  /* 94 */ { k: "let the dog come", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 300, y: 900, s: 0.9, pose: KNEEL }); const c = ramp(u, 0.2, 2.2, E.out); happyDog(x, t, { x: lerp(1060, 680, c), y: 900, s: 0.75, flip: true, walk: c < 1 ? t * 22 : undefined }, 0.6); }), p: [["LET THE DOG COME TO YOU", 620, 170, "come", TEAL], ["THEIR WHOLE BODY TELLS YOU", 620, 280, "whole", GOLD]] },
  // 10 · CLOSE (the last 20 s keep the right third clear)
  /* 95 */ { k: "spend a few quiet", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 330, y: 900, s: 0.9, pose: KNEEL }); const o = { x: 760, y: 900, s: 0.8, flip: true, rim: WARM, ear: 0.5, eyes: "happy", tail: 18 }; dog(x, o); ghostTail(x, o, 18, GOLD); }), p: [["A FEW QUIET MINUTES", 620, 170, "quiet", TEAL], ["WHERE THE TAIL SITS", 620, 280, "sits", GOLD]] },
  /* 96 */ { k: "that's your baseline", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 330, y: 900, s: 0.9, pose: KNEEL }); const o = { x: 760, y: 900, s: 0.8, flip: true, rim: WARM, ear: 0.5, eyes: "happy", tail: 18 }; dog(x, o); ghostTail(x, o, 18, GOLD); }), kt: [["YOUR BASELINE", 620, 180, "baseline", { col: GOLD }]] },
  /* 97 */ { k: "learn it notice when", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 330, y: 900, s: 0.9, pose: KNEEL }); sd(x, t, { x: 760, y: 900, s: 0.8, look: 0.5, eyes: "happy", tail: wag(t, 0.6) }); }), p: [["LEARN IT", 620, 170, "learn", TEAL], ["NOTICE WHEN IT CHANGES", 620, 280, "notice", GOLD]] },
  /* 98 */ { k: "and you'll understand your", f: (x, t, u, d) => endStage(x, (x) => { glow(x, 560, 700, 320, GOLD, 0.3); owner(x, { x: 330, y: 900, s: 0.9, pose: KNEEL }); sd(x, t, { x: 700, y: 900, s: 0.8, look: 0.5, eyes: "happy", tail: wag(t, 0.8) }); heart(x, 520, 430, 0.6 * ramp(u, 1.2, 1.6, E.out), "#e34a4a"); }), p: [["UNDERSTAND THEM BETTER THAN MOST", 620, 170, "understand", GOLD]] },
  /* 99 */ { k: "if there's a dog", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 330, y: 900, s: 0.9, pose: KNEEL }); sd(x, t, { x: 760, y: 900, s: 0.8, look: 0.5, eyes: "happy", tail: wag(t, 1) }); }), p: [["COMMENT A BEHAVIOR TO EXPLAIN", 620, 200, "comments", GOLD]] },
  /* 100 */ { k: "and if you want", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 300, y: 900, s: 0.9, pose: KNEEL }); sd(x, t, { x: 640, y: 900, s: 0.8, look: 0.5, eyes: "happy", tail: wag(t, 1) }); const k = ramp(u, 1.4, 1.8, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, "M 1180 650 L 1240 680 L 1180 710 Z", "#f6efe2"); }); }), p: [["LIKE", 900, 380, "another", TEAL], ["SUBSCRIBE", 900, 490, "want", RED], ["WATCH NEXT", 1000, 600, "it's", GOLD]], s: [["signal", 1.6, -18]] },
];
