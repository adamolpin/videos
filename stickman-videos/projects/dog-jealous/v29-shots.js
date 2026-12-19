// ── V29 helpers ────────────────────────────────────────────────────────────────────────────────────────────────────
/** a baby's rattle */
const rattle = (x, cx, cy, s = 1) => at(x, cx, cy, 0, s, s, () => { line(x, 0, 0, 0, 130, 22, "#f4b748"); circle(x, 0, -40, 70, "#e86a8a"); circle(x, 0, -40, 40, "#f6c1cf"); circle(x, 0, 140, 22, "#f4b748"); });
const GREYDOG = { color: "#9aa0a8", dark: "#6b7078", light: "#d3d7dc" };
const TOYDOG = { color: "#c9b48e", dark: "#8f7c5c", light: "#efe3c8" };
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
/** the park greeting: the owner kneels (ox) to a grey dog (rx, facing left); our dog (sq 0..1) runs in from the left and wedges between */
const parkGreet = (x, t, u, d, o = {}) => park(x, t, u, d, {
  cam: o.cam,
  extra: (x) => {
    const ox = o.ox ?? 700, rx = o.rx ?? 1240, sq = clamp(o.sq ?? 0);
    dog(x, { x: rx, y: FLOOR, s: 0.78, flip: true, ear: 0.6, eyes: "dot", tail: wag(t, 0.5), look: 0.1, ...GREYDOG, ...(o.rival || {}) });
    owner(x, { x: ox, y: FLOOR, pose: o.opose || pose({ ...KNEEL, armR: [70, -6] }), face: o.oface });
    if (o.dog !== null) {
      const dx = lerp(o.from ?? 120, o.to ?? 980, E.out(sq));
      dog(x, { x: dx, y: FLOOR, s: 0.8, flip: sq >= 1 && o.turn !== false, walk: sq > 0 && sq < 1 ? t * 26 : undefined, rim: WARM, ear: 0.8, eyes: o.eyes ?? "dot", look: sq >= 1 ? 0.6 : 0.1, tail: wag(t, 0.8), ...(o.dog || {}) });
    }
    if (o.extra) o.extra(x);
  },
});
/** the stuffed toy dog: a tan toy with a stitched seam and a little tag (bark: waves at its mouth) */
const toyDog = (x, t, cx, cy, s = 1, o = {}) => {
  dog(x, { x: cx, y: cy, s, sit: 1, flip: !!o.flip, eyes: "dot", ear: 0.4, tail: o.wag ? 20 + 26 * Math.sin(t * 14) : 12, mouth: o.bark ? "o" : "closed", ...TOYDOG });
  const f = o.flip ? -1 : 1;
  x.save(); x.strokeStyle = "#8f7c5c"; x.lineWidth = 4 * s; x.setLineDash([8 * s, 8 * s]); x.beginPath(); x.moveTo(cx - 40 * s * f, cy - 150 * s); x.lineTo(cx + 30 * s * f, cy - 40 * s); x.stroke(); x.restore();
  rect(x, cx - 70 * s * f - 18 * s, cy - 120 * s, 36 * s, 26 * s, "#f6efe2", 6 * s);
  if (o.bark) soundWave(x, cx + 190 * s * f, cy - 220 * s, t, GOLD, 0.8);
};
/** a jack-o'-lantern pail with a handle */
const pail = (x, cx, cy, s = 1) => at(x, cx, cy, 0, s, s, () => {
  x.save(); x.strokeStyle = "#2b2f3a"; x.lineWidth = 10; x.beginPath(); x.arc(0, -110, 100, Math.PI * 1.1, Math.PI * 1.9); x.stroke(); x.restore();
  ellipse(x, 0, -50, 110, 95, "#f08a24"); rect(x, -110, -60, 220, 60, "#f08a24", 20); ellipse(x, 0, -128, 100, 22, "#c86a14");
  path(x, "M -60 -80 L -30 -80 L -45 -55 Z", "#2b2f3a"); path(x, "M 30 -80 L 60 -80 L 45 -55 Z", "#2b2f3a"); path(x, "M -60 -30 Q 0 10 60 -30 Q 0 -5 -60 -30 Z", "#2b2f3a");
});
/** a pop-up children's book, open, with a little house popping up and notes */
const popBook = (x, t, cx, cy, s = 1) => at(x, cx, cy, 0, s, s, () => {
  path(x, "M -170 0 L 0 30 L 170 0 L 170 -20 L 0 10 L -170 -20 Z", "#7a4b2f");
  path(x, "M -160 -16 L 0 14 L 0 -120 L -160 -150 Z", "#f6efe2"); path(x, "M 160 -16 L 0 14 L 0 -120 L 160 -150 Z", "#efe6d3");
  house(x, 0, -110, 0.6 + 0.04 * Math.sin(t * 3), "#e86a8a");
  for (let j = 0; j < 2; j++) { const p = (t * 0.6 + j / 2) % 1; alpha(x, 1 - p, () => text(x, "♪", 120 + 40 * j, -170 - 120 * p, { size: 56, weight: 800, fill: GOLD })); }
});
/** a plain fleece cylinder */
const fleece = (x, cx, cy, s = 1) => at(x, cx, cy, 0, s, s, () => { rect(x, -70, -240, 140, 240, "#e9e2d3", 60); for (let j = 0; j < 6; j++) circle(x, -40 + (j % 3) * 40, -190 + Math.floor(j / 3) * 90, 12, rgba("#ffffff", 0.6)); });
/** the at-home test: the owner kneeling at 820 facing right, giving affection to obj ("toy" | "pail" | "book" | null) at 1180;
 *  our dog at dx (facing left toward them by default) */
const OBJX = 1180;
const testHome = (x, t, u, d, o = {}) => living(x, t, u, d, {
  cam: o.cam, dog: null,
  extra: (x) => {
    const pet = pose({ ...KNEEL, armR: [60 + 10 * Math.sin(t * 4), -8] });
    if (o.obj === "toy") toyDog(x, t, OBJX, FLOOR, 0.75, { flip: true, bark: o.bark, wag: o.bark });
    if (o.obj === "pail") pail(x, OBJX, FLOOR, 0.9);
    if (o.obj === "book") popBook(x, t, OBJX - 140, FLOOR - 250, 0.9);
    owner(x, { x: o.ox ?? 820, y: FLOOR, pose: o.obj === "book" ? pose({ ...KNEEL, armR: [80, -30], armL: [60, -20] }) : o.obj ? pet : KNEEL, face: o.oface });
    if (o.dog !== null) dog(x, { x: o.dx ?? 380, y: FLOOR, s: 0.6, rim: WARM, ear: 0.8, eyes: "dot", look: 0.3, tail: wag(t, 0.4), ...(o.dog || {}) });
    if (o.extra) o.extra(x);
  },
});
/** two people hugging (the owner left, a grey friend right); our dog (sq 0..1) wedges in at their knees */
const hugScene = (x, t, u, d, o = {}) => vd(x, t, u, d, (x) => {
  const sq = clamp(o.sq ?? 0);
  owner(x, { x: 860, y: 900, pose: pose({ lean: 10, armR: [70, 50], armL: [60, 60] }) });
  grey(x, { x: 1080, y: 900, flip: true, pose: pose({ lean: 10, armR: [70, 50], armL: [60, 60] }) });
  if (o.dog !== null) dog(x, { x: lerp(420, 970, E.out(sq)), y: 900, s: 0.62, flip: false, walk: sq > 0 && sq < 1 ? t * 26 : undefined, rim: WARM, ear: 0.7, eyes: "dot", look: sq >= 1 ? 0.7 : 0, tail: wag(t, 0.6) });
  if (o.extra) o.extra(x);
});
/** the barrier test: a screen at 960 hides the owner (right) from our dog (left); rival: "fake" | "fleece" | null */
const barrier = (x, t, u, d, o = {}) => vd(x, t, u, d, (x) => {
  if (o.see !== false) {
    if (o.rival === "fake") dog(x, { x: 1560, y: 900, s: 0.7, flip: true, ear: 0.5, eyes: "dot", tail: 10, ...GREYDOG });
    if (o.rival === "fleece") fleece(x, 1560, 900, 1);
    owner(x, { x: 1280, y: 900, pose: o.rival ? pose({ ...KNEEL, armR: [60 + 10 * Math.sin(t * 4), -8] }) : KNEEL });
  }
  rect(x, 940, 260, 40, 640, "#d8cdb9", 12); rect(x, 900, 880, 120, 24, "#bfb29b", 10);
  const pace = o.pace ? 0.5 + 0.5 * Math.sin(u * 1.8) : 0;
  dog(x, { x: (o.dx ?? 600) + (o.pace ? lerp(-140, 140, pace) : 0), y: 900, s: 0.75, flip: o.pace ? Math.cos(u * 1.8) < 0 : false, walk: o.pace ? t * 22 : undefined, rim: WARM, ear: o.alert ? 1 : 0.5, eyes: o.alert ? "wide" : "dot", look: 0.2, tail: o.alert ? -6 : wag(t, 0.3), ...(o.dog || {}) });
  if (o.extra) o.extra(x);
});
/** a split card: left a grey dog partner, right an object (pail), each with a level glow over the owner icon */
const dogVsObj = (x, t, u, a = 0.8, b = 0.25) => {
  divider(x);
  dog(x, { x: 560, y: 820, s: 0.6, flip: true, ...GREYDOG, eyes: "dot", tail: 10 });
  pail(x, 1420, 820, 0.8);
  level(x, 300, 820, 420, a, RED); level(x, 1660, 820, 420, b, ICE);
};
/** a thought bubble over (cx, cy) holding a tiny owner-and-grey-dog picture */
const thinkPic = (x, cx, cy, k = 1) => alpha(x, k, () => {
  circle(x, cx - 150, cy + 170, 16, "#f6efe2"); circle(x, cx - 110, cy + 120, 24, "#f6efe2");
  ellipse(x, cx, cy, 230, 150, "#f6efe2");
  owner(x, { x: cx - 60, y: cy + 90, s: 0.3, pose: KNEEL });
  dog(x, { x: cx + 80, y: cy + 90, s: 0.3, flip: true, ...GREYDOG, eyes: "dot", tail: 10 });
});
/** the lip-lift warning dog (no teeth): stiff, ears back, a small open mouth */
const stiffDog = (x, t, o = {}) => dog(x, { x: 960, y: 900, s: 1.05, rim: WARM, ear: 1, tail: -14, eyes: "whale", mouth: "o", head: -4, ...o });
/** two rooms: the owner with a grey puppy in the left room; our dog waiting at the shared door on the right */
const nextRoom = (x, t, u, d, o = {}) => layer(x, { cam: { cx: 960, cy: 560, s: push(u, d, 1, 1.03) } }, (x) => {
  rect(x, 0, 0, W, H, "#2a3550"); rect(x, 80, 240, 840, 640, "#c4c9d2", 10); rect(x, 1000, 240, 840, 640, "#bfc5cf", 10);
  rect(x, 920, 240, 80, 640, "#59647a"); rect(x, 930, 470, 60, 410, "#8a6440", 6);
  owner(x, { x: 420, y: 880, s: 0.8, pose: pose({ ...KNEEL, armR: [60 + 10 * Math.sin(t * 4), -8] }) });
  dog(x, { x: 700, y: 880, s: 0.42, flip: true, ...GREYDOG, eyes: "happy", tail: wag(t, 1) });
  const pace = o.pace ? 0.5 + 0.5 * Math.sin(u * 1.8) : 0;
  dog(x, { x: (o.pace ? lerp(1120, 1460, pace) : 1120), y: 880, s: 0.62, flip: o.pace ? Math.cos(u * 1.8) < 0 : true, walk: o.pace ? t * 22 : undefined, rim: WARM, ear: 0.9, eyes: "dot", look: 0.2, tail: wag(t, 0.2) });
  if (o.extra) o.extra(x);
});

// ── the shots ───────────────────────────────────────────────────────────────────────────────────────────────────────
const SH = [
  // 1 · COLD OPEN: the squeeze-in at the park (cuts every 2–3 s)
  /* 1 */ { k: "", f: (x, t, u, d) => parkGreet(x, t, u, d, { dog: null, cam: { cx: 960, s0: 1.0, s1: 1.03 } }), kt: [["PICTURE THIS", 960, 200, 0.1]] },
  /* 2 */ { k: "you crouch down at", f: (x, t, u, d) => parkGreet(x, t, u, d, { dog: null, cam: { cx: 980, cy: 600, s0: 1.15, s1: 1.18 } }), kt: [["YOU CROUCH DOWN", 960, 200, "crouch", { col: GOLD }]] },
  /* 2b */ { k: "to say hello to", f: (x, t, u, d) => parkGreet(x, t, u, d, { dog: null, cam: { cx: 1100, cy: 620, s0: 1.3, s1: 1.33 } }), p: [["SOMEONE ELSE'S DOG", 1100, 300, "else", TEAL]] },
  /* 3 */ { k: "before your hand even", f: (x, t, u, d) => parkGreet(x, t, u, d, { sq: ramp(u, 0.2, d) * 0.7, cam: { cx: 900, cy: 620, s0: 1.2, s1: 1.24 } }), kt: [["BEFORE YOUR HAND EVEN LANDS", 960, 200, "hand", { col: GOLD, size: 70 }]] },
  /* 4 */ { k: "your own dog is", f: (x, t, u, d) => parkGreet(x, t, u, d, { sq: 0.7 + 0.3 * ramp(u, 0, 1.2), cam: { cx: 960, cy: 620, s0: 1.25, s1: 1.29 } }), p: [["PUSHING THEIR HEAD UNDER YOUR ARM", 960, 160, "pushing", GOLD]] },
  /* 5 */ { k: "squeezing in between you", f: (x, t, u, d) => parkGreet(x, t, u, d, { sq: 1, extra: (x) => gapMark(x, 820, 1140, 500, ramp(u, 0.2, 0.6)) }), kt: [["SQUEEZING IN BETWEEN", 960, 200, "squeezing", { col: GOLD }]] },
  /* 6 */ { k: "staring up at you", f: (x, t, u, d) => parkGreet(x, t, u, d, { sq: 1, dog: { eyes: "sad", look: 0.8, ear: 0.4 }, cam: { cx: 960, cy: 640, s0: 1.3, s1: 1.34 } }), p: [["LIKE YOU JUST BROKE A PROMISE", 960, 960, "promise", ICE]] },
  /* 7 */ { k: "it's easy to laugh", f: (x, t, u, d) => parkGreet(x, t, u, d, { sq: 1, opose: pose({ ...KNEEL, armR: [30, 40], lean: -4 }), oface: { mouth: "open" } }), p: [["EASY TO LAUGH OFF", 960, 160, "laugh", ICE]] },
  /* 8 */ { k: "but scientists have a", f: (x, t, u, d) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), kt: [["SCIENTISTS HAVE A NAME FOR IT", 960, 200, "name", { col: GOLD, size: 70 }]] },
  /* 8b */ { k: "for what your dog", f: (x, t, u, d) => parkGreet(x, t, u, d, { sq: 1, cam: { cx: 960, cy: 620, s0: 1.35, s1: 1.4 }, extra: (x) => qMark(x, 960, 330, ramp(u, 0.2, 0.5)) }), p: [["WHAT YOUR DOG MAY BE FEELING", 960, 160, "feeling", TEAL]] },
  /* 9 */ { k: "and it's one most", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 760, y: 900 }); sd(x, t, { x: 1080, y: 900, flip: true, look: 0.5 }); qMark(x, 960, 330, ramp(u, 0.3, 0.7)); }), p: [["MOST PEOPLE ASSUME…", 960, 160, "most", ICE]] },
  /* 9b */ { k: "only humans have", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 600, 320, GOLD, 0.3); owner(x, { x: 960, y: 900 }); qMark(x, 1180, 380, ramp(u, 0.2, 0.5)); }), kt: [["ONLY HUMANS?", 960, 160, "humans", { col: ICE }]] },
  // 2 · ROADMAP
  /* 10 */ { k: "today we're counting down", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, u)), kt: [["SEVEN SIGNS", 960, 230, "seven", { size: 84 }]] },
  /* 11 */ { k: "your dog is jealous", f: (x, t, u, d) => parkGreet(x, t, u, d, { sq: 1 }), kt: [["YOUR DOG IS JEALOUS", 960, 200, "jealous", { col: GOLD }]] },
  /* 12 */ { k: "most owners miss at", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9)), p: [["MOST OWNERS MISS A FEW", 960, 880, "miss", ICE]] },
  /* 13 */ { k: "because they look like", f: (x, t, u, d) => sofaPhone(x, t, u, d, { dx: 700, dog: { hold: null } }), p: [["LOOKS LIKE ORDINARY DOG BEHAVIOR", 960, 160, "ordinary", ICE]] },
  /* 14 */ { k: "number four is the", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 4)), p: [["SURPRISES PEOPLE MOST", 960, 880, "surprises", TEAL]] },
  /* 15 */ { k: "and don't ignore number", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 1)), p: [["DON'T IGNORE #1", 960, 880, "ignore", RED]] },
  /* 16 */ { k: "because it shows your", f: (x, t, u, d) => barrier(x, t, u, d, { rival: "fake", alert: true }), p: [["EVEN WHEN THEY CAN'T SEE IT", 960, 160, "see", GOLD]] },
  // 3 · #7 THEY NUDGE YOU
  /* 17 */ { k: "number seven they nudge", f: (x, t, u, d) => numCard(x, t, u, d, 7, "THEY NUDGE YOU"), s: [["chime", 0.1, -20]] },
  /* 18 */ { k: "you sit down with", f: (x, t, u, d) => sofaPhone(x, t, u, d, { dx: 1000, dog: { hold: null, eyes: "dot" } }), p: [["YOU SIT WITH YOUR PHONE", 760, 160, "sit", TEAL]] },
  /* 19 */ { k: "or start talking to", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 700, y: 900, pose: pose({ armR: [70, 20] }) }); soundWave(x, 820, 470, u, GOLD); grey(x, { x: 1100, y: 900, flip: true }); sd(x, t, { x: 420, y: 900, s: 0.7, flip: false, look: 0.6 }); }), p: [["TALKING TO A FRIEND", 960, 160, "talking", TEAL]] },
  /* 20 */ { k: "and suddenly there's a", f: (x, t, u, d) => sofaPhone(x, t, u, d, { dx: lerp(900, 640, ramp(u, 0, 0.8, E.out)), sit: 0, cam: { cx: 600, cy: 660, s0: 1.25, s1: 1.29 }, dog: { hold: null, look: 0.5, head: 10 * Math.sin(t * 5) } }), kt: [["A NOSE UNDER YOUR ELBOW", 960, 960, "nose", { col: GOLD, size: 60 }]] },
  /* 21 */ { k: "a paw on your", f: (x, t, u, d, i) => sofaPhone(x, t, u, d, { dx: 640, sit: 1, cam: { cx: 600, cy: 660, s0: 1.22, s1: 1.26 }, dog: { hold: null, look: 0.5, mouth: u > wordTime(i, "whine") ? "o" : "closed" } }), p: [["A PAW ON YOUR KNEE", 1420, 300, "paw", TEAL], ["A SOFT WHINE", 1420, 410, "whine", ICE]] },
  /* 22 */ { k: "one nudge on its", f: (x, t, u, d) => sofaPhone(x, t, u, d, { dx: 640, dog: { hold: null, look: 0.5 } }), p: [["ONE NUDGE ON ITS OWN?", 760, 160, "nudge", ICE], ["DOESN'T MEAN MUCH", 760, 270, "doesn", TEAL]] },
  /* 23 */ { k: "but when it shows", f: (x, t, u, d) => sofaPhone(x, t, u, d, { dx: 640, sit: 0, dog: { hold: null, look: 0.5, head: 14 * Math.max(0, Math.sin(u * 4)) } }), kt: [["EVERY TIME YOUR FOCUS DRIFTS", 960, 140, "focus", { col: GOLD, size: 66 }]] },
  /* 24 */ { k: "that's your dog trying", f: (x, t, u, d) => sofaPhone(x, t, u, d, { dx: 640, phone: false, dog: { hold: null, look: 0.6, eyes: "happy" }, extra: (x) => arrowTo(x, 900, 400, 560, 520, ramp(u, 0.3, 0.9)) }), kt: [["PULLING YOUR ATTENTION BACK", 960, 140, "pull", { col: GOLD, size: 66 }]] },
  /* 25 */ { k: "in a 2018 study", f: (x, t, u, d) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), kt: [["SCIENTIFIC REPORTS|2018", 960, 220, "2018", { study: true }]] },
  /* 26 */ { k: "owners gave all their", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { glow(x, 1180, 700, 260, GOLD, 0.3 * wk(u, i, "attention")); owner(x, { x: 1000, y: 900, pose: pose({ ...KNEEL, armR: [60 + 10 * Math.sin(t * 4), -8] }) }); dog(x, { x: 1380, y: 900, s: 0.7, flip: true, ...GREYDOG, eyes: "happy", tail: wag(t, 1) }); sd(x, t, { x: 520, y: 900, s: 0.75, flip: false, look: 0.6, ear: 0.4 }); }), p: [["ALL THEIR ATTENTION ON A PARTNER", 960, 160, "attention", GOLD], ["IGNORING THEIR OWN DOG", 960, 270, "ignored", ICE]] },
  /* 27 */ { k: "when that partner was", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => dogVsObj(x, t, u, 0.2 + 0.6 * ramp(u, wordTime(i, "owners"), wordTime(i, "owners") + 1), 0.2 + 0.1 * ramp(u, wordTime(i, "object"), wordTime(i, "object") + 1))), p: [["A DOG PARTNER", 560, 200, "partner", RED], ["MORE BEHAVIOR AIMED AT THE OWNER", 960, 940, "aimed", GOLD], ["AN OBJECT", 1420, 200, "showed", ICE]] },
  /* 28 */ { k: "so that nudge isn't", f: (x, t, u, d) => sofaPhone(x, t, u, d, { dx: 640, dog: { hold: null, look: 0.5 }, extra: (x) => ring(x, 560, 620, 220, 120, ramp(u, 0.3, 0.8)) }), kt: [["IT'S AIMED AT YOU", 960, 140, "aimed", { col: GOLD }]] },
  /* 29 */ { k: "the trick is not", f: (x, t, u, d) => sofaPhone(x, t, u, d, { dx: 640, dog: { hold: null, look: 0.5 } }), p: [["DON'T LET THE NUDGE BE THE ONLY WAY", 960, 160, "only", ICE]] },
  /* 30 */ { k: "give them calm attention", f: (x, t, u, d) => couchPet(x, t, u, d, { pet: true }), p: [["CALM ATTENTION WHEN THEY'RE QUIET", 960, 160, "quiet", GOLD], ["ON YOUR TERMS", 960, 270, "terms", TEAL]] },
  /* 31 */ { k: "and the pushing usually", f: (x, t, u, d) => couchPet(x, t, u, d, { pet: true, cam: { cx: 700, cy: 600, s0: 1.2, s1: 1.25 } }), kt: [["THE PUSHING EASES OFF", 960, 140, "eases", { col: GOLD }]] },
  // 4 · #6 THEY SQUEEZE IN BETWEEN
  /* 32 */ { k: "number six they squeeze", f: (x, t, u, d) => numCard(x, t, u, d, 6, "THEY SQUEEZE IN BETWEEN"), s: [["chime", 0.1, -20]] },
  /* 33 */ { k: "you hug a friend", f: (x, t, u, d) => hugScene(x, t, u, d, { sq: 0 }), p: [["YOU HUG A FRIEND", 960, 160, "hug", TEAL]] },
  /* 34 */ { k: "or pet another dog", f: (x, t, u, d) => parkGreet(x, t, u, d, { dog: null }), p: [["OR PET ANOTHER DOG", 960, 160, "pet", TEAL]] },
  /* 35 */ { k: "and your dog wedges", f: (x, t, u, d) => hugScene(x, t, u, d, { sq: ramp(u, 0, d * 0.8) }), kt: [["WEDGED RIGHT INTO THE GAP", 960, 160, "wedges", { col: GOLD, size: 70 }]] },
  /* 36 */ { k: "they don't bark", f: (x, t, u, d) => hugScene(x, t, u, d, { sq: 1 }), p: [["NO BARKING", 760, 160, "bark", ICE], ["NO FUSS", 1160, 160, "fuss", ICE]] },
  /* 37 */ { k: "they just take up", f: (x, t, u, d) => parkGreet(x, t, u, d, { sq: 1, extra: (x) => gapMark(x, 820, 1140, 500, ramp(u, 0.2, 0.6)) }), kt: [["THEY TAKE UP THE SPACE", 960, 160, "just", { col: GOLD }]] },
  /* 38 */ { k: "it looks like clumsiness", f: (x, t, u, d) => parkGreet(x, t, u, d, { sq: 1, cam: { cx: 960, cy: 620, s0: 1.2, s1: 1.25 } }), p: [["CLUMSY?", 760, 220, "clumsiness", ICE], ["OFTEN DELIBERATE", 1160, 220, "deliberate", GOLD]] },
  /* 39 */ { k: "in that same 2018", f: (x, t, u, d) => vd(x, t, u, d, (x) => journal(x, 960, 600, 1)), kt: [["SCIENTIFIC REPORTS|2018", 960, 220, "2018", { study: true }]] },
  /* 40 */ { k: "dogs tried to separate", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 560, y: 900, pose: pose({ ...KNEEL, armR: [70, -6] }) }); dog(x, { x: 1460, y: 900, s: 0.7, flip: true, ...GREYDOG, eyes: "dot", tail: 10 }); const c = ramp(u, 0.3, 1.6, E.out); dog(x, { x: lerp(760, 1010, c), y: 900, s: 0.7, flip: false, walk: c < 1 ? t * 22 : undefined, rim: WARM, eyes: "dot", look: 0.3, ear: 0.8, tail: wag(t, 0.4) }); alpha(x, ramp(u, 1.6, 2.0), () => { arrowTo(x, 900, 520, 720, 520, 1, GOLD); arrowTo(x, 1120, 520, 1300, 520, 1, GOLD); }); }), p: [["TRIED TO SEPARATE THEM", 960, 160, "separate", GOLD], ["MORE WITH ANOTHER DOG", 960, 270, "another", TEAL]] },
  /* 41 */ { k: "splitting you up is", f: (x, t, u, d) => parkGreet(x, t, u, d, { sq: 1 }), kt: [["ONE OF THE CLEAREST MOVES", 960, 160, "clearest", { col: GOLD, size: 70 }]] },
  /* 42 */ { k: "and it's the one", f: (x, t, u, d) => parkGreet(x, t, u, d, { sq: 1, opose: pose({ ...KNEEL, armR: [30, 40], lean: -4 }), oface: { mouth: "open" } }), p: [["THE ONE OWNERS LAUGH OFF MOST", 960, 160, "laugh", ICE]] },
  // 5 · #5 THEY SUDDENLY SHOW OFF
  /* 43 */ { k: "number five they suddenly", f: (x, t, u, d) => numCard(x, t, u, d, 5, "THEY SUDDENLY SHOW OFF"), s: [["chime", 0.1, -20]] },
  /* 44 */ { k: "a toy appears at", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 640, y: 900, pose: pose({ armR: [70, 20] }) }); grey(x, { x: 1300, y: 900, flip: true }); const c = ramp(u, 0, 1.2, E.out); dog(x, { x: lerp(1000, 860, c), y: 900, s: 0.7, flip: true, sit: c >= 1 ? 1 : 0, walk: c < 1 ? t * 22 : undefined, rim: WARM, eyes: "happy", look: 0.5, tail: wag(t, 1), hold: c < 1 ? HOLD_ROPE : null }); if (c >= 1) rope(x, 740, 880, 0.7); }), p: [["A TOY AT YOUR FEET", 960, 160, "toy", TEAL]] },
  /* 45 */ { k: "they sit very politely", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 640, y: 900 }); rope(x, 740, 880, 0.7); sd(x, t, { x: 1060, y: 900, s: 0.85, look: 0.6, eyes: "happy", tail: wag(t, 0.6), ear: 0.7 }); }), p: [["A VERY POLITE SIT", 960, 160, "politely", TEAL], ["NOBODY ASKED", 960, 270, "asked", ICE]] },
  /* 46 */ { k: "they roll over or", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { if (u < wordTime(i, "run")) flop(x, t, ramp(u, 0.2, 0.8), { x: 960, y: 900, s: 0.9 }); else zoomDog(x, t, { cx: 960, rx: 520, y: 900 }); }), p: [["ROLL OVER", 760, 160, "roll", TEAL], ["A LAP OF THE ROOM", 1160, 160, "lap", GOLD]] },
  /* 47 */ { k: "out of nowhere your", f: (x, t, u, d) => vd(x, t, u, d, (x) => bowDog(x, t, { x: 960, y: 900, s: 1 })), kt: [["EVERY TRICK THEY KNOW", 960, 160, "trick", { col: GOLD }]] },
  /* 48 */ { k: "and it happens to", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 560, y: 900, pose: pose({ armR: [70, 20] }) }); soundWave(x, 680, 470, u, GOLD); grey(x, { x: 980, y: 900, flip: true }); bowDog(x, t, { x: 1420, y: 900, s: 0.75, flip: true }); }), p: [["RIGHT WHEN YOU'RE BUSY WITH SOMEONE ELSE", 960, 160, "someone", GOLD]] },
  /* 49 */ { k: "not every burst of", f: (x, t, u, d) => vd(x, t, u, d, (x) => zoomDog(x, t, { cx: 960, rx: 520, y: 900 })), p: [["NOT EVERY BURST IS JEALOUSY", 960, 160, "jealousy", ICE]] },
  /* 50 */ { k: "but when the timing", f: (x, t, u, d) => vd(x, t, u, d, (x) => { clockFace(x, 560, 520, 150, 3, 10 + 30 * ramp(u, 0, d)); owner(x, { x: 1060, y: 900, pose: pose({ armR: [70, 20] }) }); grey(x, { x: 1400, y: 900, flip: true }); bowDog(x, t, { x: 1000, y: 900, s: 0.6 }); }), p: [["THE TIMING LINES UP", 960, 160, "timing", TEAL], ["AGAIN AND AGAIN", 960, 270, "again", GOLD]] },
  /* 51 */ { k: "your dog may be", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 640, 340, GOLD, 0.3); sd(x, t, { x: 960, y: 900, s: 1.0, flip: true, look: 0.7, eyes: "happy", tail: wag(t, 1), ear: 0.8 }); }), kt: [["COMPETING FOR YOUR ATTENTION", 960, 160, "competing", { col: GOLD, size: 68 }]] },
  /* 52 */ { k: "you don't have to", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 700, y: 900, pose: pose({ armR: [40, 30] }) }); sd(x, t, { x: 1080, y: 900, flip: true, look: 0.5, eyes: "dot", tail: wag(t, 0.3) }); }), p: [["NO NEED TO REWARD EVERY BID", 960, 160, "reward", TEAL], ["DON'T SCOLD THEM EITHER", 960, 270, "scold", ICE]] },
  // 6 · #4 THEY TREAT A TOY DOG LIKE A REAL RIVAL
  /* 53 */ { k: "number four they treat", f: (x, t, u, d) => numCard(x, t, u, d, 4, "A TOY DOG AS A RIVAL"), s: [["chime", 0.1, -20]] },
  /* 54 */ { k: "this is where the", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 700, 300, GOLD, 0.3); toyDog(x, t, 960, 900, 1.0); }), kt: [["THE SURPRISING PART", 960, 180, "surprising", { col: GOLD }]] },
  /* 55 */ { k: "in a 2014 study", f: (x, t, u, d) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), kt: [["PLOS ONE|2014", 960, 220, "2014", { study: true }]] },
  /* 56 */ { k: "researchers tested 36 small", f: (x, t, u, d) => vd(x, t, u, d, (x) => dogRow(x, 36, 960, 400, 0, ramp(u, 0.1, 0.8), 12, 120, 0.24)), p: [["36 SMALL DOGS", 960, 860, "36", GOLD], ["IN THEIR OWN HOMES", 960, 970, "homes", TEAL]] },
  /* 57 */ { k: "each owner ignored their", f: (x, t, u, d) => testHome(x, t, u, d, { obj: null, dog: { look: 0.5, ear: 0.6 } }), p: [["THE OWNER IGNORES THE DOG", 960, 160, "ignored", ICE]] },
  /* 58 */ { k: "and gave affection to", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { iconPop(x, ramp(u, wordTime(i, "three"), d), 520, 760, () => toyDog(x, t, 0, 100, 0.55)); iconPop(x, ramp(u, wordTime(i, "three") + 0.25, d), 960, 760, () => pail(x, 0, 100, 0.8)); iconPop(x, ramp(u, wordTime(i, "three") + 0.5, d), 1400, 700, () => popBook(x, t, 0, 0, 0.8)); }), p: [["THREE THINGS IN TURN", 960, 200, "three", GOLD], ["ONE MINUTE EACH", 960, 310, "minute", TEAL]] },
  /* 59 */ { k: "a realistic stuffed toy", f: (x, t, u, d, i) => testHome(x, t, u, d, { obj: "toy", bark: u > wordTime(i, "barked"), dog: { look: 0.4 } }), p: [["A REALISTIC STUFFED DOG", 960, 160, "stuffed", GOLD], ["IT BARKED AND WAGGED", 960, 270, "barked", TEAL]] },
  /* 60 */ { k: "a plastic jack a", f: (x, t, u, d) => testHome(x, t, u, d, { obj: "pail", dog: { look: 0.3 } }), p: [["A JACK-O'-LANTERN PAIL", 960, 160, "jack", TEAL]] },
  /* 61 */ { k: "and a pop up", f: (x, t, u, d) => testHome(x, t, u, d, { obj: "book", dog: { look: 0.3 } }), p: [["A POP-UP BOOK, READ ALOUD", 960, 160, "pop", TEAL]] },
  /* 62 */ { k: "it's the same kind", f: (x, t, u, d) => vd(x, t, u, d, (x) => { journal(x, 760, 600, 1); iconPop(x, ramp(u, 0.6, d), 1200, 560, () => rattle(x, 0, 0)); }), p: [["A TEST USED WITH HUMAN BABIES", 960, 160, "babies", GOLD]] },
  /* 63 */ { k: "the dogs reacted most", f: (x, t, u, d) => testHome(x, t, u, d, { obj: "toy", dog: { eyes: "wide", ear: 1, look: 0.4, tail: -4 }, extra: (x) => ring(x, OBJX, FLOOR - 150, 170, 190, ramp(u, 0.3, 0.8)) }), kt: [["THE TOY DOG GOT THE MOST", 960, 140, "most", { col: GOLD, size: 70 }]] },
  /* 64 */ { k: "they pushed and touched", f: (x, t, u, d) => testHome(x, t, u, d, { obj: "toy", dx: lerp(380, 640, ramp(u, 0, 1, E.out)), dog: { s: 0.62, look: 0.6, ear: 0.9, head: 8 * Math.sin(t * 6), walk: u < 1 ? t * 22 : undefined } }), p: [["PUSHED AND TOUCHED THEIR OWNERS", 960, 160, "pushed", GOLD]] },
  /* 65 */ { k: "and tried to get", f: (x, t, u, d) => testHome(x, t, u, d, { obj: "toy", ox: 700, dx: lerp(640, 990, ramp(u, 0.2, 1.4, E.out)), dog: { s: 0.55, look: 0.5, ear: 0.9, walk: u < 1.4 ? t * 22 : undefined } }), p: [["GOT BETWEEN THEM", 960, 160, "between", GOLD]] },
  /* 66 */ { k: "and 86 % of", f: (x, t, u, d) => vd(x, t, u, d, (x) => { toyDog(x, t, 1180, 900, 0.8, { flip: true }); dog(x, { x: 700, y: 900, s: 0.75, rim: WARM, ear: 0.7, eyes: "dot", look: -0.5, head: 14, tail: wag(t, 0.6) }); scent(x, t, 960, 800, 50, 50, 0.6 * ramp(u, 0.5, 1.2)); }), kt: [["86%", 960, 230, "86", { col: GOLD, size: 130 }]], p: [["SNIFFED THE TOY DOG'S REAR END", 960, 380, "sniffed", TEAL]] },
  /* 67 */ { k: "the way dogs greet", f: (x, t, u, d) => park(x, t, u, d, { extra: (x) => { dog(x, { x: 820, y: FLOOR, s: 0.75, rim: WARM, ear: 0.7, eyes: "dot", look: -0.5, head: 14, tail: wag(t, 0.8) }); dog(x, { x: 1200, y: FLOOR, s: 0.75, flip: false, ...GREYDOG, eyes: "dot", tail: wag(t, 0.6) }); } }), p: [["HOW DOGS GREET EACH OTHER", 960, 160, "greet", TEAL]] },
  /* 68 */ { k: "the researchers say they", f: (x, t, u, d) => vd(x, t, u, d, (x) => { toyDog(x, t, 960, 900, 1.0); qMark(x, 1240, 380, ramp(u, 0.3, 0.7)); }), p: [["THEY CAN'T BE SURE EVERY DOG BELIEVED IT", 960, 160, "sure", ICE]] },
  /* 69 */ { k: "but many of them", f: (x, t, u, d) => testHome(x, t, u, d, { obj: "toy", dx: 990, ox: 700, dog: { s: 0.55, look: 0.4, ear: 0.9 } }), kt: [["MANY ACTED AS IF IT MIGHT BE", 960, 140, "acted", { col: GOLD, size: 66 }]] },
  /* 70 */ { k: "if this is changing", f: (x, t, u, d) => SUBS(x, t, u, d), p: [["SUBSCRIBE", 1320, 300, "subscribe", RED]] },
  // 7 · #3 WHO, NOT WHAT
  /* 71 */ { k: "number 3 they care", f: (x, t, u, d) => numCard(x, t, u, d, 3, "WHO IT IS, NOT WHAT"), s: [["chime", 0.1, -20]] },
  /* 72 */ { k: "here's something most owners", f: (x, t, u, d) => couchPet(x, t, u, d, {}), p: [["MOST OWNERS NEVER NOTICE", 960, 160, "notice", ICE]] },
  /* 73 */ { k: "your dog may barely", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 640, y: 900, pose: pose({ armR: [80, -30], armL: [60, -20] }) }); if (u < wordTime(i, "game")) book(x, 790, 560, 0.6); else phone(x, 760, 560); dog(x, { x: 1240, y: 900, s: 0.8, lie: 1, chin: 1, flip: true, eyes: "closed", ear: 0.3, tail: 6, rim: WARM }); zzz(x, t, 1150, 650); }), p: [["A BOOK", 760, 160, "book", TEAL], ["A GAME", 1160, 160, "game", TEAL]] },
  /* 74 */ { k: "but give that same", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 640, y: 900, pose: pose({ ...KNEEL, armR: [60 + 10 * Math.sin(t * 4), -8] }) }); dog(x, { x: 960, y: 900, s: 0.65, flip: true, ...GREYDOG, eyes: "happy", tail: wag(t, 1) }); const c = ramp(u, 0.6, 1.4, E.out); dog(x, { x: 1300, y: 900, s: 0.8, flip: true, lie: 1 - c, rim: WARM, eyes: c > 0.5 ? "wide" : "closed", ear: lerp(0.3, 1, c), look: 0.2, tail: -4 }); }), kt: [["EVERYTHING CHANGES", 960, 160, "changes", { col: GOLD }]] },
  /* 75 */ { k: "in the 2014 study", f: (x, t, u, d) => vd(x, t, u, d, (x) => { [[toyDog, 0.85], [null, 0.2], [null, 0.15]].forEach(([, lv], j) => { const cx = 520 + j * 440; level(x, cx, 560, 300, lv * ramp(u, 0.3 + j * 0.2, 1.2 + j * 0.2), j ? ICE : RED); }); toyDog(x, t, 520, 900, 0.5); pail(x, 960, 900, 0.7); popBook(x, t, 1400, 840, 0.6); }), kt: [["PLOS ONE|2014", 960, 140, "2014", { study: true }]], p: [["THE PAIL AND THE BOOK: FAR LESS", 960, 1000, "less", ICE]] },
  /* 76 */ { k: "and the 2018 study", f: (x, t, u, d) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), kt: [["SCIENTIFIC REPORTS|2018", 960, 220, "2018", { study: true }]] },
  /* 77 */ { k: "dogs showed more jealous", f: (x, t, u, d) => vd(x, t, u, d, (x) => dogVsObj(x, t, u, 0.2 + 0.6 * ramp(u, 0.4, 1.4), 0.25)), p: [["A DOG PARTNER", 560, 200, "dog", RED], ["MORE THAN AN OBJECT", 1420, 200, "jealous", ICE]] },
  /* 78 */ { k: "so if your dog", f: (x, t, u, d) => parkGreet(x, t, u, d, { sq: 1 }), p: [["PUSHY ONLY AROUND OTHER ANIMALS?", 960, 160, "animals", ICE]] },
  /* 79 */ { k: "they're reacting to a", f: (x, t, u, d) => parkGreet(x, t, u, d, { sq: 1, extra: (x) => ring(x, 1240, FLOOR - 150, 190, 190, ramp(u, 0.3, 0.8), RED) }), kt: [["A SOCIAL RIVAL", 960, 160, "social", { col: GOLD }]] },
  /* 80 */ { k: "someone who could take", f: (x, t, u, d) => parkGreet(x, t, u, d, { sq: 1, cam: { cx: 1000, cy: 600, s0: 1.2, s1: 1.25 } }), p: [["SOMEONE WHO COULD TAKE THEIR PLACE", 960, 200, "place", GOLD]] },
  // 8 · #2 THEY SNAP AT THE RIVAL
  /* 81 */ { k: "number 2 they snap", f: (x, t, u, d) => numCard(x, t, u, d, 2, "THEY SNAP AT THE RIVAL"), s: [["chime", 0.1, -20]] },
  /* 82 */ { k: "this is the one", f: (x, t, u, d) => vd(x, t, u, d, (x) => warnSign(x, 960, 560, 1.2 * ramp(u, 0.1, 0.5, E.out))), kt: [["TAKE THIS ONE SERIOUSLY", 960, 180, "seriously", { col: ICE, size: 72 }]] },
  /* 83 */ { k: "in the 2014 study", f: (x, t, u, d) => vd(x, t, u, d, (x) => journal(x, 960, 600, 1)), kt: [["PLOS ONE|2014", 960, 220, "2014", { study: true }]] },
  /* 84 */ { k: "one in four dogs", f: (x, t, u, d) => vd(x, t, u, d, (x) => dogRow(x, 4, 960, 640, 1, ramp(u, 0.3, 0.8), 4, 300, 0.6)), kt: [["ONE IN FOUR", 960, 220, "one", { col: GOLD, size: 110 }]], p: [["SNAPPED AT THE TOY DOG", 960, 900, "snapped", TEAL]] },
  /* 85 */ { k: "only one dog snapped", f: (x, t, u, d) => vd(x, t, u, d, (x) => { pail(x, 640, 760, 0.8); popBook(x, t, 1280, 700, 0.8); }), p: [["THE OTHER TWO: ONLY ONE DOG", 960, 200, "other", ICE]] },
  /* 86 */ { k: "these were small dogs", f: (x, t, u, d) => vd(x, t, u, d, (x) => { toyDog(x, t, 1240, 900, 0.8, { flip: true }); dog(x, { x: 700, y: 900, s: 0.5, rim: WARM, ear: 0.8, eyes: "dot", tail: 6 }); }), p: [["SMALL DOGS", 760, 200, "small", TEAL], ["AIMED AT A TOY", 1160, 200, "snaps", TEAL]] },
  /* 87 */ { k: "but in a real", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { alpha(x, 1 - ramp(u, wordTime(i, "puppy") - 0.2, wordTime(i, "puppy") + 0.2), () => { house(x, 960, 700, 2.4, rgba("#f6efe2", 0.5)); sd(x, t, { x: 960, y: 900, s: 0.6, flip: true, eyes: "dot", look: 0.3 }); }); iconPop(x, ramp(u, wordTime(i, "puppy"), d), 480, 820, () => dog(x, { x: 0, y: 0, s: 0.45, flip: true, ...GREYDOG, eyes: "happy", tail: 20 })); iconPop(x, ramp(u, wordTime(i, "visiting"), d), 960, 820, () => dog(x, { x: 0, y: 0, s: 0.65, flip: true, ...GREYDOG, eyes: "dot", tail: 10 })); alpha(x, ramp(u, wordTime(i, "person"), wordTime(i, "person") + 0.3), () => grey(x, { x: 1440, y: 900, s: 0.55 })); }), p: [["IN A REAL HOME", 960, 160, "real", GOLD], ["A NEW PUPPY", 480, 280, "puppy", TEAL], ["A VISITING DOG", 960, 280, "visiting", TEAL], ["A NEW PERSON", 1440, 280, "person", TEAL]] },
  /* 88 */ { k: "if you see a", f: (x, t, u, d) => vd(x, t, u, d, (x) => stiffDog(x, t)), p: [["A LIP LIFT", 560, 200, "lip", ICE], ["A STIFF BODY", 960, 200, "stiff", ICE], ["A SNAP", 1360, 200, "snap", RED]] },
  /* 89 */ { k: "don't punish it", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 760, y: 900, pose: SCOLD }); sd(x, t, { x: 1080, y: 900, flip: true, eyes: "dot", ear: 0.2, tail: -6 }); crossOut(x, 900, 600, 300, ramp(u, 0.3, 0.7)); }), kt: [["DON'T PUNISH IT", 960, 160, "punish", { col: ICE }]] },
  /* 90 */ { k: "calmly step back give", f: (x, t, u, d) => vd(x, t, u, d, (x) => { const c = ramp(u, 0.2, 1.4, E.out); owner(x, { x: 960, y: 900, pose: CALM }); dog(x, { x: lerp(820, 520, c), y: 900, s: 0.7, rim: WARM, ear: 0.5, eyes: "dot", tail: 6 }); dog(x, { x: lerp(1100, 1400, c), y: 900, s: 0.62, flip: true, ...GREYDOG, eyes: "dot", tail: 6 }); }), p: [["STEP BACK", 560, 160, "step", TEAL], ["GIVE EACH OF THEM SPACE", 1260, 160, "space", TEAL]] },
  /* 91 */ { k: "and spread your attention", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 960, y: 900, pose: pose({ ...KNEEL, armR: [60, -8], armL: [-60, -8] }) }); sd(x, t, { x: 700, y: 900, s: 0.7, flip: false, eyes: "happy", look: 0.4, tail: wag(t, 0.6) }); dog(x, { x: 1230, y: 900, s: 0.62, sit: 1, flip: true, ...GREYDOG, eyes: "happy", tail: wag(t, 0.6) }); glow(x, 960, 640, 360, GOLD, 0.25); }), p: [["SPREAD YOUR ATTENTION", 960, 160, "spread", GOLD]] },
  /* 92 */ { k: "and if it keeps", f: (x, t, u, d) => vd(x, t, u, d, (x) => { grey(x, { x: 1160, y: 900, flip: true, pose: pose({ armR: [70, 10] }) }); owner(x, { x: 640, y: 900 }); sd(x, t, { x: 900, y: 900, s: 0.7, eyes: "dot", look: 0.3, tail: wag(t, 0.3) }); }), p: [["A QUALIFIED TRAINER OR BEHAVIORIST", 960, 160, "trainer", GOLD]] },
  // 9 · #1 THEY FEEL IT EVEN WHEN THEY CAN'T SEE IT
  /* 93 */ { k: "and now number 1", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 1)), p: [["DON'T IGNORE THIS ONE", 960, 880, "ignore", RED]] },
  /* 94 */ { k: "because it's the easiest", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 300, GOLD, 0.35); text(x, "#1", 960, 620, { size: 220, weight: 800, fill: GOLD, align: "center" }); }), p: [["EASIEST TO OVERLOOK", 960, 880, "easiest", ICE], ["THE MOST TELLING", 960, 200, "telling", GOLD]] },
  /* 95 */ { k: "number 1 they feel", f: (x, t, u, d) => numCard(x, t, u, d, 1, "THEY FEEL IT UNSEEN"), s: [["chime", 0.1, -20]] },
  /* 96 */ { k: "you might think jealousy", f: (x, t, u, d) => parkGreet(x, t, u, d, { sq: 1 }), kt: [["JEALOUSY NEEDS AN AUDIENCE?", 960, 160, "audience", { col: ICE, size: 70 }]] },
  /* 97 */ { k: "that your dog only", f: (x, t, u, d) => parkGreet(x, t, u, d, { sq: 1, extra: (x) => cone(x, 960, 620, 1, ramp(u, 0.3, 0.8)) }), p: [["ONLY WHAT'S RIGHT IN FRONT OF THEM?", 960, 160, "front", ICE]] },
  /* 98 */ { k: "but in a 2021", f: (x, t, u, d) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), kt: [["PSYCHOLOGICAL SCIENCE|2021", 960, 220, "2021", { study: true }]] },
  /* 99 */ { k: "researchers tested 18 dogs", f: (x, t, u, d) => vd(x, t, u, d, (x) => dogRow(x, 18, 960, 470, 0, ramp(u, 0.1, 0.8), 9, 150, 0.3)), p: [["18 DOGS", 960, 900, "18", GOLD]] },
  /* 100 */ { k: "this time the owner", f: (x, t, u, d) => barrier(x, t, u, d, { rival: "fake" }), p: [["A FAKE DOG BEHIND A BARRIER", 960, 160, "barrier", GOLD]] },
  /* 101 */ { k: "where their own dog", f: (x, t, u, d) => barrier(x, t, u, d, { rival: "fake", extra: (x) => { cone(x, 700, 700, 1, 0.6); crossOut(x, 1300, 600, 220, ramp(u, 0.4, 0.8)); } }), p: [["OUT OF SIGHT", 560, 160, "see", ICE]] },
  /* 102 */ { k: "the dogs still reacted", f: (x, t, u, d) => barrier(x, t, u, d, { rival: "fake", alert: true, pace: true }), kt: [["THEY STILL REACTED", 960, 160, "still", { col: GOLD }]] },
  /* 103 */ { k: "and when the fake", f: (x, t, u, d) => barrier(x, t, u, d, { rival: "fleece", dog: { lie: 1, chin: 1, eyes: "closed", ear: 0.3, tail: 6 } }), p: [["A PLAIN FLEECE CYLINDER", 1360, 160, "fleece", TEAL], ["NOT THE SAME REACTION", 560, 160, "same", ICE]] },
  /* 104 */ { k: "it wasn't just the", f: (x, t, u, d) => barrier(x, t, u, d, { rival: "fake", see: true, alert: true }), p: [["NOT JUST THE SIGHT OF A DOG", 960, 160, "sight", ICE]] },
  /* 105 */ { k: "it was the idea", f: (x, t, u, d) => barrier(x, t, u, d, { rival: "fake", alert: true, extra: (x) => thinkPic(x, 560, 400, ramp(u, 0.2, 0.6)) }), kt: [["THE IDEA OF YOUR ATTENTION", 960, 140, "idea", { col: GOLD, size: 66 }]] },
  /* 106 */ { k: "the researchers said this", f: (x, t, u, d) => vd(x, t, u, d, (x) => { journal(x, 960, 620, 1); glow(x, 960, 620, 300, GOLD, 0.3); }), kt: [["THE FIRST EVIDENCE", 960, 200, "first", { col: GOLD }]] },
  /* 107 */ { k: "can mentally picture a", f: (x, t, u, d) => vd(x, t, u, d, (x) => { sd(x, t, { x: 1100, y: 900, s: 0.9, flip: true, look: 0.4, ear: 0.9, eyes: "dot" }); thinkPic(x, 760, 420, ramp(u, 0.2, 0.6)); }), p: [["THEY CAN PICTURE IT", 960, 160, "picture", GOLD]] },
  /* 108 */ { k: "so when you're in", f: (x, t, u, d) => nextRoom(x, t, u, d), p: [["IN THE NEXT ROOM", 960, 160, "next", TEAL], ["WITH THE NEW PUPPY", 960, 270, "puppy", TEAL]] },
  /* 109 */ { k: "your dog may still", f: (x, t, u, d) => nextRoom(x, t, u, d, { extra: (x) => thinkPic(x, 1380, 380, ramp(u, 0.2, 0.6)) }), kt: [["THEY KNOW WHO HAS YOUR ATTENTION", 960, 140, "attention", { col: GOLD, size: 62 }]] },
  /* 110 */ { k: "that restless pacing by", f: (x, t, u, d) => nextRoom(x, t, u, d, { pace: true }), p: [["PACING BY THE DOOR", 1420, 160, "pacing", ICE], ["NOT JUST BOREDOM", 1420, 270, "boredom", GOLD]] },
  /* 111 */ { k: "make sure they get", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 900, 640, 360, GOLD, 0.35); owner(x, { x: 700, y: 900, pose: KNEEL }); sd(x, t, { x: 1080, y: 900, eyes: "happy", look: 0.4, tail: wag(t, 1) }); heart(x, 900, 440, 0.6 * ramp(u, 0.4, 0.8, E.out), "#e34a4a"); }), kt: [["THEIR OWN TIME WITH YOU", 960, 140, "own", { col: GOLD }]] },
  /* 112 */ { k: "every day even when", f: (x, t, u, d) => vd(x, t, u, d, (x) => { calendar(x, 1450, 520, 1); owner(x, { x: 640, y: 900, pose: KNEEL }); sd(x, t, { x: 1000, y: 900, eyes: "happy", look: 0.4, tail: wag(t, 1) }); }), p: [["EVERY DAY", 760, 160, "every", TEAL], ["EVEN WHEN SOMEONE NEW ARRIVES", 960, 270, "new", GOLD]] },
  // 10 · RECAP (the last 20 s keep the right third clear)
  /* 113 */ { k: "let's look back at", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, u)), kt: [["THE SEVEN, LOOKING BACK", 960, 230, "back", { size: 72 }]] },
  /* 114 */ { k: "they nudge you when", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 7)), p: [["THEY NUDGE YOU", 960, 880, "nudge", TEAL]] },
  /* 115 */ { k: "they squeeze in between", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 6)), p: [["THEY SQUEEZE IN BETWEEN", 960, 880, "squeeze", TEAL]] },
  /* 116 */ { k: "they suddenly show off", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 5)), p: [["THEY SUDDENLY SHOW OFF", 960, 880, "show", TEAL]] },
  /* 117 */ { k: "they treat a toy", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 4)), p: [["A TOY DOG AS A RIVAL", 960, 880, "toy", TEAL]] },
  /* 118 */ { k: "they care who it", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 3)), p: [["WHO IT IS, NOT WHAT", 960, 880, "care", TEAL]] },
  /* 119 */ { k: "they snap at the", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 2)), p: [["THEY SNAP AT THE RIVAL", 960, 880, "snap", TEAL]] },
  /* 120 */ { k: "and they feel it", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 1)), p: [["THEY FEEL IT, EVEN UNSEEN", 960, 880, "feel", GOLD]] },
  /* 121 */ { k: "jealousy in dogs isn't", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 330, y: 900, s: 0.9, pose: KNEEL }); sd(x, t, { x: 760, y: 900, s: 0.8, look: 0.5, eyes: "happy", tail: wag(t, 0.6) }); }), p: [["NOT A BAD TRAIT", 620, 200, "bad", ICE]] },
  /* 122 */ { k: "researchers think it exists", f: (x, t, u, d) => endStage(x, (x) => { glow(x, 560, 700, 320, GOLD, 0.3); owner(x, { x: 330, y: 900, s: 0.9, pose: KNEEL }); sd(x, t, { x: 700, y: 900, s: 0.8, look: 0.5, eyes: "happy", tail: wag(t, 0.6) }); }), p: [["IT PROTECTS THE BONDS THAT MATTER", 620, 200, "bonds", GOLD]] },
  /* 123 */ { k: "your dog isn't being", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 330, y: 900, s: 0.9, pose: KNEEL }); sd(x, t, { x: 700, y: 900, s: 0.8, look: 0.5, eyes: "happy", tail: wag(t, 0.6) }); }), p: [["NOT BEING DIFFICULT", 620, 200, "difficult", ICE], ["PROTECTING THEIR PLACE WITH YOU", 620, 310, "protecting", GOLD]] },
  /* 124 */ { k: "so notice the signs", f: (x, t, u, d) => endStage(x, (x) => { glow(x, 560, 700, 320, GOLD, 0.3); owner(x, { x: 330, y: 900, s: 0.9, pose: KNEEL }); sd(x, t, { x: 700, y: 900, s: 0.8, look: 0.5, eyes: "happy", tail: wag(t, 0.8) }); heart(x, 520, 430, 0.6 * ramp(u, 1.2, 1.6, E.out), "#e34a4a"); }), p: [["NOTICE THE SIGNS", 620, 160, "notice", TEAL], ["KEEP THINGS FAIR", 620, 270, "fair", TEAL], ["HELP THEM FEEL SECURE", 620, 380, "secure", GOLD]] },
  /* 125 */ { k: "if there's a dog", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 330, y: 900, s: 0.9, pose: KNEEL }); sd(x, t, { x: 760, y: 900, s: 0.8, look: 0.5, eyes: "happy", tail: wag(t, 1) }); }), p: [["COMMENT A BEHAVIOR TO EXPLAIN", 620, 200, "comments", GOLD]] },
  /* 126 */ { k: "and if you want", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 300, y: 900, s: 0.9, pose: KNEEL }); sd(x, t, { x: 640, y: 900, s: 0.8, look: 0.5, eyes: "happy", tail: wag(t, 1) }); const k = ramp(u, 1.4, 1.8, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, "M 1180 650 L 1240 680 L 1180 710 Z", "#f6efe2"); }); }), p: [["LIKE", 900, 380, "another", TEAL], ["SUBSCRIBE", 900, 490, "want", RED], ["WATCH NEXT", 1000, 600, "it's", GOLD]], s: [["signal", 1.6, -18]] },
];
