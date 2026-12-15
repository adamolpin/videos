// ── V27 helpers ────────────────────────────────────────────────────────────────────────────────────────────────────
const BX = 260; // the bed: mattress x 260..1160, top y 640; the owner's head on the pillow at (380, 580)
/** the owner asleep in bed: closed eyes + his white smile; the blanket in his hoodie blue */
const ownerAsleep = (x, t, o = {}) => {
  sleeper(x, t, { bx: BX, blanket: OUTFIT.hoodie, ...o });
  x.save(); x.strokeStyle = "#f4ecd8"; x.lineWidth = 5; x.lineCap = "round"; x.beginPath(); x.arc(BX + 132, 600, 12, 0.35, Math.PI - 0.35); x.stroke(); x.restore();
};
/** the bedroom at night with the owner asleep; o.dog(x) draws the dog; o.door adds the bedroom door at the right */
const nightBed = (x, t, u, d, o = {}) => {
  const c = o.cam || {};
  layer(x, { cam: { cx: c.cx ?? 960, cy: c.cy ?? 560, s: push(u, d, c.s0 ?? 1, c.s1) } }, (x) => {
    bedroom(x, t, { bx: BX });
    if (o.door) { rect(x, 1700, 400, 200, 470, "#3a2c22", 8); rect(x, 1715, 415, 170, 455, "#5a4330", 6); circle(x, 1730, 650, 9, GOLD); }
    if (o.under) o.under(x);
    if (o.owner !== false) ownerAsleep(x, t, o.sleepO || {});
    if (o.dog) o.dog(x);
    if (o.extra) o.extra(x);
  });
};
/** dogs on the bed (all lying, eyes closed unless o.eyes) */
const bedDog = (x, t, o = {}) => dog(x, { x: 1000, y: 652, s: 0.5, lie: 1, chin: 1, eyes: "closed", ear: 0.25, tail: 6, flip: true, rim: WARM, ...o });
const FEET = { x: 1060 }, KNEES = { x: 880 }, HIP = { x: 720 };
const snug = (x, t, o = {}) => dog(x, { x: 860, y: 700, s: 0.62, lie: 1, chin: 1, eyes: "closed", ear: 0.2, tail: 10, flip: true, rim: WARM, ...o });
const backTurned = (x, t, o = {}) => dog(x, { x: 860, y: 652, s: 0.55, lie: 1, chin: 1, eyes: "closed", ear: 0.25, tail: 6, flip: false, rim: WARM, ...o });
const floorDog = (x, t, o = {}) => dog(x, { x: 1460, y: FLOOR, s: 0.7, lie: 1, chin: 1, eyes: "closed", ear: 0.25, tail: 8, flip: true, rim: WARM, ...o });
/** the curled-up ball: nose tucked toward the tail, legs folded in, body wrapped into a small circle (flip: head left) */
const ballBody = (x, t, m, o) => {
  const col = (c) => m.mono ?? c;
  const g = m.grow ?? 0;
  const B = col(DOG.body), D = col(DOG.dark), L = col(DOG.light);
  const br = Math.sin(t * 1.6) * 3;
  ellipse(x, -50, -64 - br / 2, 112 + g, 64 + g + br / 2, B);
  ellipse(x, 50, -52 - br / 2, 104 + g, 52 + g + br / 2, B);
  if (!m.mono) alpha(x, 0.85, () => ellipse(x, -40, -100 - br / 2, 80, 16, L));
  line(x, 0, -12, 110, -10, 26 + g, D);
  x.save(); x.strokeStyle = D; x.lineCap = "round"; x.lineWidth = 24 + g; x.beginPath(); x.moveTo(-150, -56); x.quadraticCurveTo(-176, -4, -80, -2); x.quadraticCurveTo(20, 2, 96, -16); x.stroke(); x.restore();
  at(x, 118, -58, 52, 0.62, 0.62, () => dogHead(x, { ear: 0.1, eyes: o.eyes ?? "closed", mouth: "closed" }, m, B, D, L, g));
};
const ballDog = (x, t, o = {}) => {
  const s = o.s ?? 0.9;
  alpha(x, o.k ?? 1, () => at(x, o.x ?? 960, o.y ?? FLOOR, 0, o.flip ? -s : s, s, () => {
    if (o.rim !== null) { x.save(); x.translate(5, -5); ballBody(x, t, { mono: WARM.color, grow: 5 }, o); x.restore(); }
    ballBody(x, t, {}, o);
  }));
};
/** two rooms at night: the owner asleep in the bedroom (left), the dog on its own bed in the next room (right) */
const apart = (x, t, u, d, o = {}) => layer(x, { cam: { cx: 960, cy: 560, s: push(u, d, 1, 1.03) } }, (x) => {
  at(x, 0, 260, 0, 0.56, 0.56, () => { bedroom(x, t, { bx: BX }); ownerAsleep(x, t); });
  x.fillStyle = linGrad(x, 0, 0, 0, FLOOR, [[0, "#2c3550"], [1, "#222a40"]]); x.fillRect(980, 0, 940, FLOOR);
  x.fillStyle = "#2f2419"; x.fillRect(980, FLOOR, 940, 300);
  rect(x, 950, 0, 40, 1080, "#151b2b");
  if (o.light) alpha(x, 0.12, () => path(x, "M 1060 300 L 1180 300 L 1260 870 L 980 870 Z", "#f6e7c4"));
  dogBed(x, 1450, FLOOR - 10, 1.0);
  if (o.dog !== false) (o.dog || ((x) => ballDog(x, t, { x: 1450, y: FLOOR - 26, s: 0.62, flip: true })))(x);
  if (o.extra) o.extra(x);
});
/** a thermometer icon: level 0..1, colour */
const thermo = (x, cx, cy, lvl, col = ICE, s = 1) => at(x, cx, cy, 0, s, s, () => {
  rect(x, -26, -150, 52, 190, "#f6efe2", 26); circle(x, 0, 60, 46, "#f6efe2");
  rect(x, -12, 40 - 170 * lvl, 24, 170 * lvl, col, 12); circle(x, 0, 60, 32, col);
});
/** a soft mattress: sag 0..1 */
const softBed = (x, cx, cy, sag = 1) => { path(x, `M ${cx - 160} ${cy - 40} Q ${cx} ${cy - 40 + 60 * sag} ${cx + 160} ${cy - 40} L ${cx + 160} ${cy + 30} L ${cx - 160} ${cy + 30} Z`, "#e9e4da"); rect(x, cx - 160, cy + 30, 320, 24, "#5a3f2c", 8); };
/** motion lines (a busy bed) */
const busy = (x, t, cx, cy, col = "#f6efe2") => { x.save(); x.strokeStyle = rgba(col, 0.8); x.lineWidth = 8; x.lineCap = "round"; for (let j = 0; j < 3; j++) { const o = Math.sin(t * 9 + j) * 8; x.beginPath(); x.moveTo(cx - 70 + o, cy - 50 + j * 50); x.quadraticCurveTo(cx, cy - 70 + j * 50 - o, cx + 70 + o, cy - 50 + j * 50); x.stroke(); } x.restore(); };
/** a sight cone from (cx, cy) toward dir (1 right, -1 left) */
const cone = (x, cx, cy, dir, k = 1, col = GOLD) => alpha(x, 0.28 * k, () => path(x, `M ${cx} ${cy} L ${cx + dir * 620} ${cy - 260} L ${cx + dir * 620} ${cy + 220} Z`, col));
/** a gap bracket between x0 and x1 at height y */
const gapMark = (x, x0, x1, y, k = 1, col = GOLD) => { if (k <= 0) return; const xm = lerp(x0, x1, 0.5), w = (x1 - x0) * k / 2; line(x, xm - w, y, xm + w, y, 6, col); line(x, xm - w, y - 22, xm - w, y + 22, 6, col); line(x, xm + w, y - 22, xm + w, y + 22, 6, col); };
/** heat rising (wavy lines) */
const heatUp = (x, t, cx, cy, k = 1, col = "#ff8a5c") => alpha(x, k, () => { x.save(); x.strokeStyle = col; x.lineWidth = 7; x.lineCap = "round"; for (let j = 0; j < 3; j++) { const p = (t * 0.7 + j / 3) % 1; alpha(x, Math.sin(Math.PI * p), () => { x.beginPath(); const y0 = cy - 140 * p; x.moveTo(cx - 50 + j * 50, y0); x.bezierCurveTo(cx - 30 + j * 50, y0 - 30, cx - 70 + j * 50, y0 - 60, cx - 50 + j * 50, y0 - 90); x.stroke(); }); } x.restore(); });
/** a highlight ring */
const ring = (x, cx, cy, rx, ry, k = 1, col = GOLD) => { if (k <= 0) return; x.save(); x.strokeStyle = col; x.lineWidth = 8; x.setLineDash([18, 14]); x.beginPath(); x.ellipse(cx, cy, rx * k, ry * k, 0, 0, Math.PI * 2); x.stroke(); x.restore(); };
/** the spot recap card for the countdown: #n */
const ballVoid = (x, t, u, d, o = {}) => vd(x, t, u, d, (x) => { if (o.glow) glow(x, 960, 720, 360, o.glowC ?? GOLD, o.glow); if (o.bed !== false) dogBed(x, 960, 880, 1.6); ballDog(x, t, { x: 960, y: 860, s: 1.25, flip: true, ...(o.dog || {}) }); if (o.extra) o.extra(x); });
const bellyVoid = (x, t, u, d, o = {}) => vd(x, t, u, d, (x) => { if (o.glow) glow(x, 960, 700, 360, o.glowC ?? GOLD, o.glow); bellyDog(x, t, { x: 1010, y: 860, s: 1.05, flip: true, sleep: true, ...(o.dog || {}) }); if (o.extra) o.extra(x); });
const PHOTO = pose({ armR: [70, -80], armL: [60, -70] });
const AWAKE = pose({ armR: [20, 30], armL: [10, 10] });

// ── the shots (k = the words the shot starts on; f gets i = this shot's index; kt = kinetic words; b2 = second beat) ──
const SH = [
  // 1 · COLD OPEN: the dog isn't at the door (cuts every 2–3 s)
  /* 1 */ { k: "", f: (x, t, u, d) => hall(x, t, u, d, { dog: null, cam: { s0: 1.05, s1: 1.08 } }), kt: [["PICTURE THIS", 960, 220, 0.1]] },
  /* 2 */ { k: "you come home after", f: (x, t, u, d) => hall(x, t, u, d, { dog: null, set: { door: 1 }, extra: (x) => owner(x, { x: 1240, y: FLOOR }) }), p: [["AFTER A LONG DAY", 960, 160, "long", TEAL]] },
  /* 3 */ { k: "and your dog doesn't", f: (x, t, u, d, i) => hall(x, t, u, d, { dog: null, extra: (x) => { owner(x, { x: 900, y: FLOOR, face: { mouth: "flat" } }); qMark(x, 1180, 560, wk(u, i, "meet")); } }), kt: [["NOT AT THE DOOR", 960, 220, "door", { col: ICE }]] },
  /* 4 */ { k: "you find them in", f: (x, t, u, d) => apart(x, t, u, d, { light: true }), p: [["IN THE NEXT ROOM", 1450, 160, "next", TEAL]] },
  /* 5 */ { k: "curled up tight", f: (x, t, u, d) => ballVoid(x, t, u, d), kt: [["CURLED UP TIGHT", 960, 220, "curled", { size: 84 }]] },
  /* 6 */ { k: "turned away from you", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 420, y: 900, face: { mouth: "flat" } }); dogBed(x, 1200, 880, 1.4); ballDog(x, t, { x: 1200, y: 862, s: 1.05, flip: false }); }), kt: [["TURNED AWAY FROM YOU", 960, 220, "turned", { col: ICE, size: 80 }]] },
  /* 7 */ { k: "barely moving and the", f: (x, t, u, d) => ballVoid(x, t, u, d, { dog: { s: 1.4, y: 880 } }), p: [["BARELY MOVING", 960, 160, "barely", ICE]] },
  /* 8 */ { k: "thought hits you", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 760, y: 900, pose: pose({ armR: [150, -150], armL: [10, 10] }), face: { mouth: "flat" } }); dogBed(x, 1300, 880, 1.1); ballDog(x, t, { x: 1300, y: 866, s: 0.8, flip: false }); }), p: [["AND THE THOUGHT HITS YOU", 960, 160, "thought", TEAL]] },
  /* 9 */ { k: "did i do something", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 760, y: 900, face: { mouth: "flat" } }); dogBed(x, 1300, 880, 1.1); ballDog(x, t, { x: 1300, y: 866, s: 0.8, flip: false }); }), kt: [["DID I DO SOMETHING WRONG?", 960, 220, "wrong", { col: ICE, size: 76 }]] },
  /* 10 */ { k: "do they even want", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 760, y: 900, face: { mouth: "flat" } }); dogBed(x, 1300, 880, 1.1); ballDog(x, t, { x: 1300, y: 866, s: 0.8, flip: false }); }), kt: [["DO THEY EVEN WANT ME AROUND?", 960, 220, "want", { col: ICE, size: 72 }]] },
  /* 11 */ { k: "most owners never stop", f: (x, t, u, d) => nightBed(x, t, u, d, { cam: { cx: 820, cy: 600, s0: 1.2, s1: 1.25 } }), p: [["MOST OWNERS NEVER ASK", 960, 160, "never", TEAL]] },
  /* 11b */ { k: "where their dog sleeps", f: (x, t, u, d, i) => nightBed(x, t, u, d, { dog: (x) => { alpha(x, wk(u, i, "sleeps"), () => bedDog(x, t, FEET)); alpha(x, wk(u, i, "why"), () => floorDog(x, t)); } }), p: [["WHERE THEY SLEEP", 760, 160, "where", TEAL], ["AND WHY", 1300, 270, "why", GOLD]] },
  /* 12 */ { k: "but that spot is", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { glow(x, 1060, 640, 220, GOLD, 0.45); bedDog(x, t, FEET); } }), kt: [["THAT SPOT", 960, 220, "spot", { col: GOLD }]] },
  /* 12b */ { k: "one of the most", f: (x, t, u, d) => nightBed(x, t, u, d, { cam: { cx: 1000, cy: 620, s0: 1.5, s1: 1.56 }, dog: (x) => { glow(x, 1060, 640, 220, GOLD, 0.45); bedDog(x, t, FEET); } }), kt: [["ONE OF THE MOST HONEST CLUES", 1000, 300, "honest", { col: GOLD, size: 64 }]] },
  /* 13 */ { k: "and it's easy to", f: (x, t, u, d) => ballVoid(x, t, u, d, { extra: (x) => qMark(x, 1250, 560, ramp(u, 0.3, 0.6)) }), p: [["EASY TO MISREAD", 960, 160, "misread", RED]] },
  // 2 · ROADMAP
  /* 14 */ { k: "today we're counting down", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, u)), kt: [["SEVEN SLEEPING SPOTS", 960, 230, "seven", { size: 80 }]] },
  /* 15 */ { k: "from the ones that", f: (x, t, u, d) => apart(x, t, u, d), p: [["CAN FEEL LIKE DISTANCE", 1450, 160, "distance", ICE]] },
  /* 16 */ { k: "looks like rejection but", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { dogBed(x, 960, 880, 1.6); ballDog(x, t, { x: 960, y: 860, s: 1.25, flip: false }); }), p: [["LOOKS LIKE REJECTION", 960, 160, "rejection", RED], ["MEANS SOMETHING VERY DIFFERENT", 960, 270, "different", GOLD]] },
  /* 17 */ { k: "number three will surprise", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 3)), p: [["WILL SURPRISE A LOT OF PEOPLE", 960, 880, "surprise", TEAL]] },
  /* 18 */ { k: "and number one the", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 1)), p: [["THE MOST IMPORTANT", 960, 880, "important", GOLD], ["DON'T SKIP IT", 960, 200, "skip", RED]] },
  // 3 · #7 A SEPARATE ROOM
  /* 19 */ { k: "number seven a separate", f: (x, t, u, d) => numCard(x, t, u, d, 7, "A SEPARATE ROOM"), s: [["chime", 0.1, -20]] },
  /* 20 */ { k: "your dog could be", f: (x, t, u, d, i) => nightBed(x, t, u, d, { door: true, dog: (x) => { alpha(x, 0.5 * wk(u, i, "foot"), () => bedDog(x, t, FEET)); alpha(x, 0.5 * wk(u, i, "outside"), () => dog(x, { x: 1580, y: FLOOR, s: 0.6, lie: 1, chin: 1, eyes: "closed", ear: 0.25, tail: 6, flip: true, rim: WARM })); } }), p: [["AT THE FOOT OF YOUR BED", 1000, 160, "foot", TEAL], ["ON THE COUCH", 1000, 270, "couch", TEAL], ["RIGHT OUTSIDE YOUR DOOR", 1440, 380, "outside", TEAL]] },
  /* 21 */ { k: "instead they pick a", f: (x, t, u, d) => apart(x, t, u, d), kt: [["A ROOM WITHOUT YOU IN IT", 1450, 220, "without", { col: ICE, size: 64 }]] },
  /* 22 */ { k: "that can sting but", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 760, y: 900, face: { mouth: "flat" } }); rect(x, 1060, 400, 220, 470, "#3a2c22", 8); rect(x, 1075, 415, 190, 455, "#5a4330", 6); circle(x, 1090, 650, 9, GOLD); }), p: [["THAT CAN STING", 960, 160, "sting", ICE]] },
  /* 23 */ { k: "before you read it", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { alpha(x, ramp(u, 0.1, 0.4), () => { rect(x, 660, 470, 600, 150, "#f6efe2", 20); text(x, "REJECTION?", 960, 570, { size: 72, weight: 800, fill: "#2b2f3a", align: "center" }); }); crossOut(x, 960, 545, 300, ramp(u, wordTime(i, "rejection") + 0.2, wordTime(i, "rejection") + 0.6)); }), p: [["BEFORE YOU READ IT THAT WAY", 960, 200, "read", TEAL]] },
  /* 24 */ { k: "look at the practical", f: (x, t, u, d) => vd(x, t, u, d, (x) => { iconPop(x, ramp(u, 0.2, d), 560, 600, () => thermo(x, 0, 0, 0.3, ICE, 0.8)); iconPop(x, ramp(u, 0.45, d), 960, 600, () => softBed(x, 0, 20, 1)); iconPop(x, ramp(u, 0.7, d), 1360, 600, () => dogBed(x, 0, 60, 0.8)); }), kt: [["THE PRACTICAL SIDE", 960, 220, "practical", { col: GOLD }]] },
  /* 25 */ { k: "maybe that room is", f: (x, t, u, d) => apart(x, t, u, d, { extra: (x) => thermo(x, 1150, 470, 0.25, ICE, 0.8) }), p: [["COOLER", 1450, 160, "cooler", ICE]] },
  /* 26 */ { k: "maybe the bed is", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { iconPop(x, ramp(u, wordTime(i, "soft"), d), 520, 620, () => softBed(x, 0, 0, 1)); iconPop(x, ramp(u, wordTime(i, "warm"), d), 960, 600, () => thermo(x, 0, 0, 0.85, "#ff6a4a", 0.8)); iconPop(x, ramp(u, wordTime(i, "busy"), d), 1400, 600, () => busy(x, t, 0, 0)); }), p: [["TOO SOFT", 520, 200, "soft", TEAL], ["TOO WARM", 960, 200, "warm", RED], ["TOO BUSY WITH MOVEMENT", 1400, 200, "busy", GOLD]] },
  /* 27 */ { k: "plenty of dogs simply", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 720, 380, GOLD, 0.3); dogBed(x, 960, 880, 1.6); dog(x, { x: 960, y: 850, s: 0.85, lie: 1, chin: 1, flip: true, eyes: "closed", ear: 0.3, tail: 8, rim: WARM }); zzz(x, t, 1120, 640); }), kt: [["THEIR OWN SPACE", 960, 220, "space", { col: GOLD }]] },
  /* 28 */ { k: "and that doesn't mean", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 640, y: 900 }); dog(x, { x: 1240, y: 900, s: 0.85, sit: 1, flip: true, eyes: "happy", ear: 0.6, tail: wag(t, 0.6), rim: WARM }); heart(x, 940, 520, 0.9 * ramp(u, 0.6, 1, E.out), "#e34a4a"); }), p: [["IT DOESN'T MEAN THEY LOVE YOU LESS", 960, 160, "love", GOLD]] },
  /* 29 */ { k: "it matters more when", f: (x, t, u, d) => vd(x, t, u, d, (x) => { daysGrid(x, 960, 600, 13); alpha(x, ramp(u, 0.5, 0.9), () => { rect(x, 1110, 640, 80, 80, RED, 12); text(x, "NEW", 1150, 695, { size: 30, weight: 800, fill: "#fff", align: "center" }); }); }), kt: [["WHEN THE HABIT IS NEW", 960, 260, "new", { col: RED }]] },
  /* 30 */ { k: "if your dog used", f: (x, t, u, d, i) => nightBed(x, t, u, d, { dog: (x) => { const m = wk(u, i, "moved"); alpha(x, 1 - m, () => snug(x, t)); alpha(x, m, () => floorDog(x, t, { x: 1560, eyes: "dot" })); } }), p: [["USED TO SLEEP NEAR YOU", 960, 160, "used", TEAL], ["SUDDENLY MOVED AWAY", 960, 270, "suddenly", RED]] },
  /* 31 */ { k: "or seems restless or", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const r = Math.sin(t * 5) * 6 * (1 - wk(u, i, "stiff")); dog(x, { x: 960, y: 900, s: 1.0, rim: WARM, eyes: "wide", ear: 0.2, tail: -4, head: r, look: r * 0.04, ...(wk(u, i, "stiff") > 0.5 ? STIFF : {}) }); if (wk(u, i, "stiff") < 0.5) busy(x, t, 1250, 560); }), p: [["RESTLESS", 760, 200, "restless", ICE], ["STIFF", 1160, 200, "stiff", ICE]] },
  /* 32 */ { k: "book a vet check", f: (x, t, u, d) => vd(x, t, u, d, (x) => iconPop(x, ramp(u, 0.1, d), 960, 560, () => iconVet(x, 0, 0))), kt: [["BOOK A VET CHECK", 960, 260, "vet", { col: GOLD }]] },
  /* 33 */ { k: "because pain and illness", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { iconPop(x, ramp(u, wordTime(i, "pain"), d), 640, 560, () => { circle(x, 0, 0, 56, rgba(RED, 0.5)); circle(x, 0, 0, 24, "#f6efe2"); }); iconPop(x, ramp(u, wordTime(i, "illness"), d), 1280, 560, () => stormIcon(x, t, 0, 0)); }), p: [["PAIN", 640, 200, "pain", RED], ["ILLNESS", 1280, 200, "illness", RED], ["CAN CHANGE WHERE A DOG RESTS", 960, 880, "rests", GOLD]] },
  /* 34 */ { k: "and if nothing has", f: (x, t, u, d) => apart(x, t, u, d, { extra: (x) => tick(x, 1700, 300, 1.4, "#3cc47c", ramp(u, 0.5, 1)) }), p: [["NOTHING HAS CHANGED", 1450, 160, "nothing", TEAL]] },
  /* 35 */ { k: "give them more calm", f: (x, t, u, d) => couch(x, t, u, d, { pet: true, dogO: { eyes: "closed" } }), kt: [["MORE CALM TIME TOGETHER", 960, 220, "calm", { col: GOLD, size: 76 }]] },
  /* 36 */ { k: "and let them choose", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { const c = ramp(u, 0.3, d * 0.9); dog(x, { x: lerp(1700, 1380, c), y: FLOOR, s: 0.6, flip: true, walk: c > 0 && c < 0.98 ? t * 14 : undefined, rim: WARM, eyes: "dot", ear: 0.5, tail: wag(t, 0.4) }); } }), p: [["LET THEM CHOOSE TO COME CLOSER", 960, 160, "choose", GOLD]] },
  // 4 · #6 CURLED IN A TIGHT BALL
  /* 37 */ { k: "number six curled up", f: (x, t, u, d) => numCard(x, t, u, d, 6, "CURLED UP IN A TIGHT BALL"), s: [["chime", 0.1, -20]] },
  /* 38 */ { k: "nose tucked toward the", f: (x, t, u, d) => ballVoid(x, t, u, d, { extra: (x) => arrowTo(x, 700, 560, 790, 740, ramp(u, 0.2, 0.6), GOLD) }), p: [["NOSE TUCKED TOWARD THE TAIL", 960, 160, "nose", TEAL]] },
  /* 39 */ { k: "legs folded in", f: (x, t, u, d) => ballVoid(x, t, u, d, { extra: (x) => ring(x, 900, 840, 150, 40, ramp(u, 0.2, 0.6)) }), p: [["LEGS FOLDED IN", 960, 160, "legs", TEAL]] },
  /* 40 */ { k: "body wrapped into a", f: (x, t, u, d) => ballVoid(x, t, u, d, { extra: (x) => ring(x, 960, 790, 270, 120, ramp(u, 0.2, 0.8)) }), kt: [["A SMALL CIRCLE", 960, 260, "circle", { col: GOLD }]] },
  /* 41 */ { k: "vets often explain this", f: (x, t, u, d) => ballVoid(x, t, u, d, { glow: 0.5, glowC: "#ff9a5c" }), p: [["A WAY TO HOLD IN WARMTH", 960, 160, "warmth", GOLD]] },
  /* 42 */ { k: "and some note it", f: (x, t, u, d) => ballVoid(x, t, u, d, { extra: (x) => ring(x, 1000, 830, 170, 50, ramp(u, 0.3, 0.8), ICE) }), p: [["IT CAN COVER THE BELLY", 960, 160, "belly", ICE], ["A VULNERABLE SPOT", 960, 270, "vulnerable", TEAL]] },
  /* 43 */ { k: "so a tight curl", f: (x, t, u, d, i) => ballVoid(x, t, u, d, { extra: (x) => { alpha(x, ramp(u, 0.1, 0.4), () => { rect(x, 1220, 470, 380, 110, "#f6efe2", 18); text(x, "ANXIOUS?", 1410, 545, { size: 56, weight: 800, fill: "#2b2f3a", align: "center" }); }); crossOut(x, 1410, 525, 200, wk(u, i, "proof")); } }), p: [["NOT PROOF", 960, 160, "proof", ICE]] },
  /* 44 */ { k: "but it's worth noticing", f: (x, t, u, d) => ballVoid(x, t, u, d, { glow: 0.3 }), kt: [["WORTH NOTICING", 960, 260, "noticing", { col: GOLD }]] },
  /* 45 */ { k: "a cold room a", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { iconPop(x, ramp(u, wordTime(i, "cold"), d), 520, 600, () => thermo(x, 0, 0, 0.15, ICE, 0.8)); iconPop(x, ramp(u, wordTime(i, "thin"), d), 960, 640, () => { rect(x, -160, -14, 320, 28, "#e9e4da", 10); rect(x, -160, 14, 320, 20, "#5a3f2c", 8); }); iconPop(x, ramp(u, wordTime(i, "home"), d), 1400, 640, () => house(x, 0, 0, 0.9)); }), p: [["A COLD ROOM", 520, 200, "cold", ICE], ["A THIN BED", 960, 200, "thin", TEAL], ["A NEW HOME", 1400, 200, "home", GOLD]] },
  /* 46 */ { k: "feel the room add", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { owner(x, { x: 560, y: 900, pose: pose({ armR: [80, -10], armL: [10, 10] }) }); thermo(x, 820, 470, 0.3, ICE, 0.6); const w = wk(u, i, "warmer"); dogBed(x, 1300, 880, 1.4); alpha(x, w, () => blanket(x, 1300, 860, 0.9)); ballDog(x, t, { x: 1300, y: 850, s: 0.85, flip: true }); }), p: [["FEEL THE ROOM", 760, 160, "feel", TEAL], ["ADD A WARMER BED", 1300, 270, "warmer", GOLD]] },
  /* 47 */ { k: "and watch what happens", f: (x, t, u, d) => vd(x, t, u, d, (x) => daysGrid(x, 960, 600, Math.floor(14 * ramp(u, 0.2, d)))), p: [["WATCH WHAT HAPPENS OVER TIME", 960, 200, "time", GOLD]] },
  /* 48 */ { k: "if your dog slowly", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { const c = ramp(u, wordTime(i, "uncurls"), d * 0.85); dogBed(x, 960, 880, 1.9); ballDog(x, t, { x: 960, y: 860, s: 1.25, flip: true, k: 1 - c }); dog(x, { x: 960, y: 852, s: 0.95, lie: 1, chin: 1, flip: true, eyes: "closed", ear: 0.35, tail: 10, rim: WARM, opacity: c }); }), p: [["SLOWLY UNCURLS", 960, 160, "uncurls", GOLD], ["AS THE WEEKS GO BY", 960, 270, "weeks", TEAL]], b2: false },
  /* 49 */ { k: "that's a good sign", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 720, 380, GOLD, 0.4); dogBed(x, 960, 880, 1.9); dog(x, { x: 960, y: 852, s: 0.95, lie: 1, chin: 1, flip: true, eyes: "closed", ear: 0.35, tail: 10, rim: WARM }); }), kt: [["MORE AT EASE", 960, 260, "ease", { col: GOLD }]] },
  /* 50 */ { k: "just don't judge one", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dayCard(x, 960, 560, "ONE NIGHT", null, ramp(u, 0.1, 0.4)); crossOut(x, 960, 560, 200, ramp(u, 0.6, 1)); }), p: [["DON'T JUDGE ONE NIGHT", 960, 200, "judge", RED]] },
  /* 51 */ { k: "look for the pattern", f: (x, t, u, d) => vd(x, t, u, d, (x) => daysGrid(x, 960, 600, Math.floor(14 * ramp(u, 0, d * 0.8)))), kt: [["LOOK FOR THE PATTERN", 960, 260, "pattern", { col: GOLD }]] },
  // 5 · #5 BACK TURNED TO YOU
  /* 52 */ { k: "number five back turned", f: (x, t, u, d) => numCard(x, t, u, d, 5, "BACK TURNED TO YOU"), s: [["chime", 0.1, -20]] },
  /* 53 */ { k: "you roll over and", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => backTurned(x, t) }), p: [["YOU ROLL OVER", 960, 160, "roll", TEAL]] },
  /* 54 */ { k: "all you see is", f: (x, t, u, d) => nightBed(x, t, u, d, { cam: { cx: 900, cy: 620, s0: 1.7, s1: 1.76 }, dog: (x) => backTurned(x, t) }), p: [["THE BACK OF THEIR HEAD", 900, 300, "back", ICE]] },
  /* 55 */ { k: "or even their rear", f: (x, t, u, d) => nightBed(x, t, u, d, { cam: { cx: 760, cy: 620, s0: 1.7, s1: 1.76 }, dog: (x) => backTurned(x, t, { x: 800 }) }), kt: [["THEIR REAR, POINTED AT YOU", 760, 360, "rear", { col: ICE, size: 60 }]] },
  /* 56 */ { k: "it feels like being", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 760, y: 900, s: 1.1, face: { mouth: "flat" } }); dog(x, { x: 1280, y: 900, s: 0.85, lie: 1, chin: 1, flip: false, eyes: "closed", ear: 0.25, tail: 6, rim: WARM }); }), kt: [["FEELS LIKE A SNUB", 960, 220, "snubbed", { col: RED }]] },
  /* 57 */ { k: "but think about what", f: (x, t, u, d) => vd(x, t, u, d, (x) => { cone(x, 1140, 640, 1, ramp(u, 0.3, 0.8)); dog(x, { x: 960, y: 900, s: 1.0, rim: WARM, eyes: "dot", ear: 0.5, tail: 6 }); }), p: [["WHAT TURNING YOUR BACK MEANS", 960, 160, "turning", TEAL]] },
  /* 58 */ { k: "it's the side they", f: (x, t, u, d) => vd(x, t, u, d, (x) => { cone(x, 1140, 640, 1); alpha(x, 0.35 * ramp(u, 0.2, 0.6), () => path(x, "M 780 640 L 160 380 L 160 860 Z", "#0b0f1a")); dog(x, { x: 960, y: 900, s: 1.0, rim: WARM, eyes: "dot", ear: 0.5, tail: 6 }); }), p: [["THE SIDE THEY CAN'T WATCH", 560, 200, "can't", ICE]] },
  /* 59 */ { k: "a dog who isn't", f: (x, t, u, d) => vd(x, t, u, d, (x) => { cone(x, 1080, 640, 1); vacuum(x, 1520, FLOOR + 20, 1.1); dog(x, { x: 900, y: 900, s: 1.0, rim: WARM, eyes: "wide", ear: 0.3, tail: 0 }); }), p: [["NOT SURE? KEEP IT IN VIEW", 960, 160, "view", ICE]] },
  /* 60 */ { k: "so a dog who", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { glow(x, 860, 620, 240, GOLD, 0.35); backTurned(x, t); } }), kt: [["SAFE ENOUGH NOT TO WATCH YOU", 960, 220, "safe", { col: GOLD, size: 66 }]] },
  /* 61 */ { k: "their attention faces the", f: (x, t, u, d, i) => nightBed(x, t, u, d, { door: true, dog: (x) => { backTurned(x, t, { eyes: "dot" }); arrowTo(x, 1060, 560, 1620, 560, wk(u, i, "doorway"), GOLD); } }), p: [["THE ROOM", 1200, 200, "room", TEAL], ["THE DOORWAY", 1600, 310, "doorway", TEAL]] },
  /* 62 */ { k: "whatever else is going", f: (x, t, u, d, i) => nightBed(x, t, u, d, { door: true, dog: (x) => { backTurned(x, t, { eyes: "dot" }); alpha(x, wk(u, i, "stopped"), () => glow(x, 420, 600, 220, GOLD, 0.4)); } }), p: [["THE SIDE THEY'VE STOPPED WORRYING ABOUT", 960, 160, "stopped", GOLD]] },
  /* 63 */ { k: "this one hasn't been", f: (x, t, u, d) => vd(x, t, u, d, (x) => { iconPop(x, ramp(u, 0.1, d), 960, 600, () => { path(x, "M -50 -130 L 50 -130 L 50 -40 L 120 90 L -120 90 L -50 -40 Z", "#f6efe2"); rect(x, -64, -150, 128, 24, "#c9ced6", 8); }); crossOut(x, 960, 580, 180, ramp(u, 0.7, 1.1)); }), p: [["NOT TESTED IN A LAB", 960, 200, "lab", ICE]] },
  /* 64 */ { k: "so treat it as", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => backTurned(x, t) }), p: [["A THOUGHTFUL READING", 960, 160, "thoughtful", TEAL], ["NOT A RULE", 960, 270, "rule", GOLD]] },
  /* 65 */ { k: "still that rear end", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { glow(x, 700, 600, 260, GOLD, 0.35); backTurned(x, t, { x: 800 }); heart(x, 560, 470, 0.6 * ramp(u, 0.6, 1, E.out), "#e34a4a"); } }), kt: [["A QUIET COMPLIMENT", 960, 220, "compliment", { col: GOLD }]] },
  // 6 · #4 AT YOUR FEET
  /* 66 */ { k: "number four at your", f: (x, t, u, d) => numCard(x, t, u, d, 4, "AT YOUR FEET"), s: [["chime", 0.1, -20]] },
  /* 67 */ { k: "your dog settles across", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => bedDog(x, t, FEET) }), p: [["ACROSS YOUR ANKLES", 1060, 160, "ankles", TEAL]] },
  /* 68 */ { k: "and you wonder if", f: (x, t, u, d) => nightBed(x, t, u, d, { cam: { cx: 820, cy: 600, s0: 1.3, s1: 1.35 }, dog: (x) => bedDog(x, t, FEET) }), kt: [["DEMOTED?", 820, 300, "demoted", { col: ICE }]] },
  /* 69 */ { k: "you probably haven't", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { glow(x, 1060, 640, 220, GOLD, 0.4); bedDog(x, t, FEET); } }), kt: [["YOU PROBABLY HAVEN'T", 960, 220, "probably", { col: GOLD, size: 80 }]] },
  /* 70 */ { k: "the bottom of the", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { ring(x, 1060, 640, 180, 70, ramp(u, 0.2, 0.7)); bedDog(x, t, FEET); } }), p: [["A PRACTICAL SPOT", 1060, 160, "practical", TEAL]] },
  /* 71 */ { k: "it's often a little", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { bedDog(x, t, FEET); thermo(x, 1350, 420, 0.3, ICE, 0.6); } }), p: [["A LITTLE COOLER", 1060, 160, "cooler", ICE]] },
  /* 72 */ { k: "there's room to stretch", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => bedDog(x, t, { ...FEET, s: 0.55 }) }), p: [["ROOM TO STRETCH", 1060, 160, "stretch", TEAL]] },
  /* 73 */ { k: "and every time you", f: (x, t, u, d, i) => nightBed(x, t, u, d, { dog: (x) => { bedDog(x, t, FEET); const m = wk(u, i, "shift"); busy(x, t * m, 460, 470); alpha(x, 0.5 * m, () => busy(x, t * 0.3, 1000, 500)); } }), p: [["EVERY TIME YOU SHIFT", 960, 160, "shift", TEAL], ["YOUR LEGS MOVE LESS", 1060, 270, "legs", GOLD]] },
  /* 74 */ { k: "for a dog who", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { bedDog(x, t, FEET); zzz(x, t, 1120, 560); } }), p: [["STEADY, UNBROKEN SLEEP", 960, 160, "steady", TEAL]] },
  /* 75 */ { k: "that's a comfortable place", f: (x, t, u, d) => nightBed(x, t, u, d, { cam: { cx: 1060, cy: 620, s0: 1.6, s1: 1.66 }, dog: (x) => { glow(x, 1060, 640, 220, GOLD, 0.4); bedDog(x, t, FEET); } }), kt: [["A COMFORTABLE PLACE TO BE", 1060, 380, "comfortable", { col: GOLD, size: 60 }]] },
  /* 76 */ { k: "and from there they", f: (x, t, u, d, i) => nightBed(x, t, u, d, { door: true, dog: (x) => { bedDog(x, t, { ...FEET, eyes: "dot", flip: false }); arrowTo(x, 1160, 600, 1660, 600, wk(u, i, "door"), GOLD); } }), p: [["THEY CAN SEE THE DOOR", 1300, 160, "door", GOLD]] },
  /* 77 */ { k: "some dogs like to", f: (x, t, u, d) => nightBed(x, t, u, d, { door: true, dog: (x) => { glow(x, 1800, 640, 200, GOLD, 0.35); bedDog(x, t, { ...FEET, eyes: "dot", flip: false }); } }), p: [["FACING THE ENTRANCE", 1300, 160, "entrance", TEAL]] },
  /* 78 */ { k: "if your dog is", f: (x, t, u, d) => vd(x, t, u, d, (x) => { house(x, 760, 720, 1.4); sd(x, t, { x: 1200, flip: true, eyes: "dot", ear: 0.4, tail: 4 }); }), p: [["IF YOUR DOG IS A RESCUE", 960, 160, "rescue", GOLD]] },
  /* 79 */ { k: "you might notice them", f: (x, t, u, d, i) => nightBed(x, t, u, d, { dog: (x) => { const a = wk(u, i, "knees"), b = wk(u, i, "hip"); bedDog(x, t, { x: lerp(lerp(FEET.x, KNEES.x, a), HIP.x, b) }); } }), p: [["FEET", 1060, 400, "feet", TEAL], ["KNEES", 880, 400, "knees", TEAL], ["HIP", 700, 400, "hip", GOLD], ["MOVING UP OVER THE MONTHS", 960, 160, "months", TEAL]], b2: false },
  /* 80 */ { k: "not every dog does", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => bedDog(x, t, HIP) }), p: [["NOT EVERY DOG", 960, 160, "every", ICE]] },
  /* 81 */ { k: "but when it happens", f: (x, t, u, d) => nightBed(x, t, u, d, { cam: { cx: 640, cy: 600, s0: 1.4, s1: 1.46 }, dog: (x) => { glow(x, 640, 620, 240, GOLD, 0.4); bedDog(x, t, HIP); heart(x, 560, 470, 0.6 * ramp(u, 0.5, 0.9, E.out), "#e34a4a"); } }), kt: [["A LOVELY THING TO WATCH", 640, 330, "lovely", { col: GOLD, size: 62 }]] },
  // 7 · #3 PRESSED RIGHT UP AGAINST YOU
  /* 82 */ { k: "number three pressed right", f: (x, t, u, d) => numCard(x, t, u, d, 3, "PRESSED RIGHT UP AGAINST YOU"), s: [["chime", 0.1, -20]] },
  /* 83 */ { k: "warmth your scent and", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => snug(x, t) }), p: [["WARMTH", 600, 160, "warmth", GOLD], ["YOUR SCENT", 960, 160, "scent", TEAL], ["YOUR BREATHING", 1320, 160, "breathing", TEAL]] },
  /* 84 */ { k: "when a dog chooses", f: (x, t, u, d) => nightBed(x, t, u, d, { cam: { cx: 760, cy: 620, s0: 1.35, s1: 1.4 }, dog: (x) => { glow(x, 760, 640, 260, GOLD, 0.4); snug(x, t); } }), kt: [["COMFORTABLE AND CLOSE", 760, 330, "comfortable", { col: GOLD, size: 64 }]] },
  /* 85 */ { k: "and your scent may", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { snug(x, t, { eyes: "happy" }); scent(x, t, 520, 520, 360, 120, ramp(u, 0.2, 0.7)); } }), kt: [["YOUR SCENT MATTERS", 960, 220, "scent", { col: GOLD }]] },
  /* 86 */ { k: "in a 2015 brain", f: (x, t, u, d) => vd(x, t, u, d, (x) => journal(x, 960, 600, ramp(u, 0.1, 0.5))), kt: [["EMORY UNIVERSITY|2015", 960, 220, "2015", { study: true }]] },
  /* 87 */ { k: "12 dogs were trained", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { if (wk(u, i, "scanner") < 0.5) dogRow(x, 12, 960, 560, 0, ramp(u, 0.1, 0.6), 6, 170); else scanner(x, t, 960, 600, 1); }), p: [["12 DOGS", 960, 200, "12", GOLD], ["LIE STILL IN A SCANNER", 960, 880, "scanner", TEAL]] },
  /* 88 */ { k: "smelled five different scents", f: (x, t, u, d) => vd(x, t, u, d, (x) => { for (let j = 0; j < 5; j++) iconPop(x, ramp(u, 0.15 + j * 0.15, d), 520 + j * 220, 620, () => { rect(x, -60, -50, 120, 90, "#b98a55", 10); scent(x, t, 0, -90, 70, 70, 1, j + 3); }); }), p: [["FIVE DIFFERENT SCENTS", 960, 200, "five", GOLD]] },
  /* 89 */ { k: "the area linked with", f: (x, t, u, d) => vd(x, t, u, d, (x) => brainHead(x, 960, 600, 1.2, 0.3 + 0.5 * ramp(u, 0.4, d))), p: [["THE REWARD AREA", 960, 200, "reward", GOLD]] },
  /* 90 */ { k: "a familiar person", f: (x, t, u, d) => vd(x, t, u, d, (x) => { brainHead(x, 640, 600, 1.0, 0.9); arrowTo(x, 860, 600, 1180, 600, ramp(u, 0.1, 0.5), GOLD); owner(x, { x: 1400, y: 900, s: 0.85 }); }), kt: [["A FAMILIAR PERSON", 960, 220, "familiar", { col: GOLD }]] },
  /* 91 */ { k: "even though that person", f: (x, t, u, d) => vd(x, t, u, d, (x) => { brainHead(x, 640, 600, 1.0, 0.9); alpha(x, 0.25, () => owner(x, { x: 1400, y: 900, s: 0.85 })); crossOut(x, 1400, 640, 200, ramp(u, 0.5, 0.9)); }), p: [["NOT EVEN IN THE ROOM", 960, 200, "wasn't", ICE]] },
  /* 92 */ { k: "it's a small study", f: (x, t, u, d) => vd(x, t, u, d, (x) => dogRow(x, 12, 960, 600, 0, 1, 6, 170)), p: [["A SMALL STUDY", 960, 200, "small", TEAL], ["DON'T OVERREAD IT", 960, 900, "overread", RED]] },
  /* 93 */ { k: "but it suggests your", f: (x, t, u, d) => vd(x, t, u, d, (x) => { scent(x, t, 760, 560, 360, 160, 1); heart(x, 1240, 560, 1.1 * ramp(u, 0.4, 0.9, E.out), "#e34a4a"); }), kt: [["YOUR SMELL MEANS SOMETHING GOOD", 960, 220, "positive", { col: GOLD, size: 64 }]] },
  /* 94 */ { k: "if your dog presses", f: (x, t, u, d, i) => nightBed(x, t, u, d, { dog: (x) => { snug(x, t); zzz(x, t, 520, 470); } }), p: [["LET THEM STAY", 960, 160, "stay", GOLD], ["AS LONG AS YOU BOTH SLEEP WELL", 960, 270, "both", TEAL]] },
  /* 95 */ { k: "if this is changing", f: (x, t, u, d) => SUBS(x, t, u, d), p: [["SUBSCRIBE", 1320, 300, "subscribe", RED]] },
  // 8 · #2 CLOSE BY, BUT NOT TOUCHING
  /* 96 */ { k: "number two close by", f: (x, t, u, d) => numCard(x, t, u, d, 2, "CLOSE BY, BUT NOT TOUCHING"), s: [["chime", 0.1, -20]] },
  /* 97 */ { k: "this one confuses a", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 860, y: 900, pose: pose({ armR: [150, -150], armL: [10, 10] }) }); qMark(x, 1100, 460, ramp(u, 0.3, 0.6)); }), p: [["CONFUSES A LOT OF OWNERS", 960, 160, "confuses", TEAL]] },
  /* 98 */ { k: "your dog walks past", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dogBed(x, 760, 880, 1.2); const c = ramp(u, 0, d); dog(x, { x: lerp(500, 1500, c), y: 900, s: 0.8, walk: t * 16, rim: WARM, eyes: "dot", ear: 0.5, tail: 4 }); }), p: [["PAST THEIR OWN BED", 960, 160, "past", TEAL], ["AND EVERY OTHER OPTION", 960, 270, "every", TEAL]] },
  /* 99 */ { k: "then lies down on", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => floorDog(x, t, { x: 1400 }) }), p: [["ON THE FLOOR BESIDE YOUR BED", 1100, 160, "beside", TEAL]] },
  /* 100 */ { k: "a foot or two", f: (x, t, u, d) => nightBed(x, t, u, d, { cam: { cx: 1200, cy: 640, s0: 1.4, s1: 1.45 }, dog: (x) => { floorDog(x, t, { x: 1400 }); gapMark(x, 1170, 1300, 800, ramp(u, 0.2, 0.6)); } }), p: [["A FOOT OR TWO AWAY", 1200, 340, "foot", GOLD]] },
  /* 101 */ { k: "there's a gap and", f: (x, t, u, d) => nightBed(x, t, u, d, { cam: { cx: 1200, cy: 640, s0: 1.45, s1: 1.5 }, dog: (x) => { floorDog(x, t, { x: 1400 }); gapMark(x, 1170, 1300, 800, 1); } }), kt: [["WHY DIDN'T THEY CLOSE IT?", 1200, 360, "close", { col: ICE, size: 56 }]] },
  /* 102 */ { k: "but near you and", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { alpha(x, wk(u, i, "near"), () => { owner(x, { x: 460, y: 900, s: 0.8, pose: KNEEL }); dog(x, { x: 760, y: 900, s: 0.6, lie: 1, chin: 1, flip: true, eyes: "closed", rim: WARM }); }); alpha(x, wk(u, i, "top"), () => { owner(x, { x: 1240, y: 900, s: 0.8, pose: KNEEL }); dog(x, { x: 1360, y: 720, s: 0.6, lie: 1, chin: 1, flip: true, eyes: "closed", rim: WARM }); }); divider(x); }), p: [["NEAR YOU", 620, 200, "near", TEAL], ["ON TOP OF YOU", 1300, 200, "top", TEAL], ["NOT THE SAME THING", 960, 900, "same", GOLD]] },
  /* 103 */ { k: "some dogs run warm", f: (x, t, u, d) => vd(x, t, u, d, (x) => { thermo(x, 1300, 600, 0.8, "#ff6a4a", 0.9); dog(x, { x: 820, y: 900, s: 0.9, lie: 1, chin: 1, flip: true, eyes: "closed", ear: 0.3, rim: WARM, mouth: "pant" }); }), p: [["SOME RUN WARM", 960, 160, "warm", RED]] },
  /* 104 */ { k: "some like room to", f: (x, t, u, d) => vd(x, t, u, d, (x) => { dog(x, { x: 960, y: 900, s: 1.05, lie: 1, flip: true, eyes: "closed", ear: 0.3, tail: 14, rim: WARM }); gapMark(x, 560, 1360, 980, ramp(u, 0.2, 0.7), TEAL); }), p: [["ROOM TO STRETCH OUT", 960, 160, "stretch", TEAL]] },
  /* 105 */ { k: "some just sleep better", f: (x, t, u, d) => vd(x, t, u, d, (x) => { ring(x, 960, 830, 340, 140, ramp(u, 0.2, 0.7), TEAL); dog(x, { x: 960, y: 880, s: 0.85, lie: 1, chin: 1, flip: true, eyes: "closed", ear: 0.3, rim: WARM }); zzz(x, t, 1120, 640); }), p: [["A LITTLE SPACE", 960, 160, "space", TEAL]] },
  /* 106 */ { k: "choosing to be close", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { glow(x, 1400, 800, 220, GOLD, 0.4); floorDog(x, t, { x: 1400 }); } }), kt: [["A CHOICE TO BE NEAR YOU", 960, 220, "choice", { col: GOLD, size: 76 }]] },
  /* 107 */ { k: "they could have gone", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { house(x, 960, 760, 3.0, rgba("#f6efe2", 0.6)); owner(x, { x: 700, y: 900, s: 0.55, pose: KNEEL }); dog(x, { x: 880, y: 900, s: 0.45, lie: 1, chin: 1, flip: true, eyes: "closed", rim: WARM }); alpha(x, wk(u, i, "reach"), () => ring(x, 790, 860, 210, 80, 1, GOLD)); }), p: [["ANYWHERE IN THE HOUSE", 960, 160, "anywhere", TEAL], ["THEY STAYED WITHIN REACH", 960, 270, "reach", GOLD]] },
  /* 108 */ { k: "that's not distance", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => floorDog(x, t, { x: 1400 }) }), kt: [["NOT DISTANCE", 960, 220, "distance", { col: ICE }]] },
  /* 109 */ { k: "that's company on their", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { glow(x, 1200, 700, 360, GOLD, 0.35); floorDog(x, t, { x: 1400, eyes: "happy" }); } }), kt: [["COMPANY, ON THEIR TERMS", 960, 220, "company", { col: GOLD, size: 80 }]] },
  // 9 · #1 ON THEIR BACK, BELLY UP
  /* 110 */ { k: "and now number one", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 1)), p: [["NEVER IGNORE THIS ONE", 960, 880, "ignore", RED]] },
  /* 111 */ { k: "because it's the one", f: (x, t, u, d) => vd(x, t, u, d, (x) => { glow(x, 960, 560, 300, GOLD, 0.35); text(x, "#1", 960, 620, { size: 220, weight: 800, fill: GOLD, align: "center" }); }), p: [["THE ONE MOST OWNERS GET WRONG", 960, 880, "wrong", RED]] },
  /* 112 */ { k: "number one on their", f: (x, t, u, d) => numCard(x, t, u, d, 1, "ON THEIR BACK, BELLY UP"), s: [["chime", 0.1, -20]] },
  /* 113 */ { k: "paws in the air", f: (x, t, u, d) => bellyVoid(x, t, u, d), p: [["PAWS IN THE AIR", 760, 200, "paws", TEAL], ["BELLY EXPOSED", 1200, 200, "exposed", GOLD]] },
  /* 114 */ { k: "sometimes twisted into a", f: (x, t, u, d) => bellyVoid(x, t, u, d, { dog: { head: -40, x: 1010 } }), kt: [["LOOKS UNCOMFORTABLE", 960, 260, "uncomfortable", { col: ICE, size: 80 }]] },
  /* 115 */ { k: "plenty of owners laugh", f: (x, t, u, d) => vd(x, t, u, d, (x) => { owner(x, { x: 560, y: 900, pose: PHOTO, face: { mouth: "smile" } }); phone(x, 700, 470); bellyDog(x, t, { x: 1240, y: 880, s: 0.85, flip: true, sleep: true }); alpha(x, ramp(u, 0.8, 0.9) * (1 - ramp(u, 0.9, 1.1)), () => rect(x, 0, 0, 1920, 1080, rgba("#ffffff", 0.35))); }), p: [["LAUGH AND TAKE A PHOTO", 960, 160, "photo", TEAL]] },
  /* 116 */ { k: "few realize what it", f: (x, t, u, d) => bellyVoid(x, t, u, d, { glow: 0.35 }), kt: [["WHAT IT CAN SAY", 960, 260, "say", { col: GOLD }]] },
  /* 117 */ { k: "the belly is one", f: (x, t, u, d) => bellyVoid(x, t, u, d, { extra: (x) => ring(x, 1000, 690, 200, 70, ramp(u, 0.3, 0.8), ICE) }), p: [["ONE OF THE MOST VULNERABLE PARTS", 960, 200, "vulnerable", ICE]] },
  /* 118 */ { k: "a dog who feels", f: (x, t, u, d, i) => vd(x, t, u, d, (x) => { stormIcon(x, t, 1350, 360); dog(x, { x: 900, y: 900, s: 1.0, rim: WARM, ...TENSE(t) }); alpha(x, wk(u, i, "protected"), () => ring(x, 900, 760, 200, 60, 1, ICE)); }), p: [["FEELS UNSAFE", 760, 200, "unsafe", ICE], ["KEEPS IT PROTECTED", 1200, 200, "protected", TEAL]] },
  /* 119 */ { k: "so when your dog", f: (x, t, u, d, i) => nightBed(x, t, u, d, { dog: (x) => flop(x, t, ramp(u, wordTime(i, "flops"), wordTime(i, "flops") + 0.8), { x: 800, y: 668, s: 0.5, flip: true, sleep: true }) }), p: [["FLOPS ONTO THEIR BACK", 960, 160, "flops", GOLD]], b2: false },
  /* 120 */ { k: "especially near you", f: (x, t, u, d) => nightBed(x, t, u, d, { cam: { cx: 640, cy: 600, s0: 1.45, s1: 1.5 }, dog: (x) => { glow(x, 640, 620, 260, GOLD, 0.4); bellyDog(x, t, { x: 760, y: 668, s: 0.5, flip: true, sleep: true }); } }), kt: [["ESPECIALLY NEAR YOU", 640, 330, "especially", { col: GOLD, size: 64 }]] },
  /* 121 */ { k: "it's often a sign", f: (x, t, u, d) => bellyVoid(x, t, u, d, { glow: 0.45 }), kt: [["RELAXED AND SECURE", 960, 260, "relaxed", { col: GOLD }]] },
  /* 122 */ { k: "the american kennel club's", f: (x, t, u, d) => vd(x, t, u, d, (x) => { iconPop(x, ramp(u, 0.1, d), 960, 600, () => iconVet(x, 0, 0)); }), p: [["AMERICAN KENNEL CLUB", 960, 200, "american", GOLD], ["CHIEF VETERINARIAN", 960, 310, "chief", TEAL], ["CAN SIGNAL", 960, 880, "signal", TEAL]] },
  /* 123 */ { k: "that a dog feels", f: (x, t, u, d) => vd(x, t, u, d, (x) => { house(x, 960, 760, 2.6, rgba("#f6efe2", 0.5)); bellyDog(x, t, { x: 1000, y: 880, s: 0.7, flip: true, sleep: true }); }), kt: [["SAFE AND COMFORTABLE IN THE HOME", 960, 220, "safe", { col: GOLD, size: 60 }]] },
  /* 124 */ { k: "there's a simpler reason", f: (x, t, u, d) => bellyVoid(x, t, u, d), kt: [["A SIMPLER REASON", 960, 260, "simpler"]] },
  /* 125 */ { k: "dogs lose heat through", f: (x, t, u, d, i) => bellyVoid(x, t, u, d, { extra: (x) => { heatUp(x, t, 1000, 640, wk(u, i, "belly")); heatUp(x, t, 1150, 560, wk(u, i, "paw")); heatUp(x, t, 840, 580, wk(u, i, "paw")); } }), p: [["THE BELLY", 760, 200, "belly", GOLD], ["THE PAW PADS", 1200, 200, "paw", GOLD], ["HELPS THEM COOL DOWN", 960, 900, "cool", ICE]], b2: false },
  /* 126 */ { k: "a warm room can", f: (x, t, u, d) => bellyVoid(x, t, u, d, { extra: (x) => thermo(x, 1500, 560, 0.85, "#ff6a4a", 0.8) }), p: [["A WARM ROOM", 960, 200, "warm", RED]] },
  /* 127 */ { k: "but look at the", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => bellyDog(x, t, { x: 800, y: 668, s: 0.5, flip: true, sleep: true }) }), kt: [["LOOK AT THE WHOLE PICTURE", 960, 220, "whole", { col: GOLD, size: 76 }]] },
  /* 128 */ { k: "if your dog is", f: (x, t, u, d, i) => bellyVoid(x, t, u, d, { extra: (x) => alpha(x, wk(u, i, "paddling"), () => zzz(x, t, 1260, 560)) }), p: [["LOOSE", 600, 200, "loose", TEAL], ["BREATHING SLOWLY", 960, 200, "breathing", TEAL], ["PADDLING THROUGH A DREAM", 1340, 200, "paddling", GOLD]], b2: false },
  /* 129 */ { k: "and they chose to", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { glow(x, 700, 620, 260, GOLD, 0.35); bellyDog(x, t, { x: 760, y: 668, s: 0.5, flip: true, sleep: true }); } }), p: [["THEY CHOSE TO DO IT CLOSE TO YOU", 960, 160, "chose", GOLD]] },
  /* 130 */ { k: "that's not a dog", f: (x, t, u, d) => bellyVoid(x, t, u, d), kt: [["NOT A DOG ON GUARD", 960, 260, "guard", { col: ICE }]] },
  /* 131 */ { k: "that's a dog who", f: (x, t, u, d) => bellyVoid(x, t, u, d, { glow: 0.5 }), kt: [["SAFE ENOUGH TO LET GO", 960, 260, "let", { col: GOLD }]] },
  /* 132 */ { k: "so never ignore it", f: (x, t, u, d) => nightBed(x, t, u, d, { dog: (x) => { glow(x, 700, 620, 260, GOLD, 0.35); bellyDog(x, t, { x: 760, y: 668, s: 0.5, flip: true, sleep: true }); } }), p: [["NEVER IGNORE IT", 960, 160, "ignore", RED], ["BELLY UP BESIDE YOU", 960, 270, "beside", GOLD]] },
  /* 133 */ { k: "it may be the", f: (x, t, u, d) => nightBed(x, t, u, d, { cam: { cx: 640, cy: 600, s0: 1.45, s1: 1.52 }, dog: (x) => { glow(x, 640, 620, 280, GOLD, 0.45); bellyDog(x, t, { x: 760, y: 668, s: 0.5, flip: true, sleep: true }); } }), kt: [["THEY FEEL AT HOME WITH YOU", 640, 330, "home", { col: GOLD, size: 56 }]] },
  // 10 · RECAP (the last 20 s keep the right third clear)
  /* 134 */ { k: "let's look back at", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, u)), kt: [["THE SEVEN, LOOKING BACK", 960, 230, "back", { size: 72 }]] },
  /* 135 */ { k: "a separate room is", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 7)), p: [["COMFORT OR PREFERENCE", 960, 200, "comfort", TEAL], ["UNLESS IT'S NEW", 960, 880, "unless", RED]] },
  /* 136 */ { k: "a tight curl can", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 6)), p: [["WARMTH", 960, 880, "warmth", GOLD]] },
  /* 137 */ { k: "a back turned to", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 5)), p: [["NO NEED TO WATCH YOU", 960, 880, "need", TEAL]] },
  /* 138 */ { k: "the foot of the", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 4)), p: [["STEADY AND PRACTICAL", 960, 880, "steady", TEAL]] },
  /* 139 */ { k: "pressed against you means", f: (x, t, u, d) => vd(x, t, u, d, (x) => countRow7(x, 9, 3)), p: [["THEY WANT TO BE CLOSE", 960, 880, "close", GOLD]] },
  /* 140 */ { k: "nearby but not touching", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 330, y: 900, s: 0.9, pose: KNEEL }); dog(x, { x: 840, y: 900, s: 0.7, lie: 1, chin: 1, flip: true, eyes: "closed", rim: WARM }); }), p: [["YOUR COMPANY, ON THEIR TERMS", 620, 200, "company", TEAL]], b2: false },
  /* 141 */ { k: "and belly up right", f: (x, t, u, d) => endStage(x, (x) => { glow(x, 620, 720, 320, GOLD, 0.35); bellyDog(x, t, { x: 700, y: 880, s: 0.75, flip: true, sleep: true }); }), p: [["BELLY UP, RIGHT BESIDE YOU", 620, 200, "belly", GOLD], ["SAFE ENOUGH TO BE VULNERABLE", 620, 310, "vulnerable", GOLD]], b2: false },
  /* 142 */ { k: "none of these spots", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 330, y: 900, s: 0.9, pose: KNEEL }); dog(x, { x: 760, y: 900, s: 0.7, lie: 1, chin: 1, flip: true, eyes: "closed", rim: WARM }); }), p: [["NONE OF THESE SPOTS IS WRONG", 620, 200, "none", GOLD]] },
  /* 143 */ { k: "each dog has its", f: (x, t, u, d, i) => endStage(x, (x) => daysGrid(x, 620, 600, Math.floor(14 * ramp(u, 0.2, d)))), p: [["EACH DOG RESTS ITS OWN WAY", 620, 200, "own", TEAL], ["NOTICE THE PATTERN", 620, 900, "pattern", GOLD]], b2: false },
  /* 144 */ { k: "if there's a sleeping", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 330, y: 900, s: 0.9, pose: KNEEL }); sd(x, t, { x: 760, y: 900, s: 0.8, look: 0.5, eyes: "happy", tail: wag(t, 1) }); }), p: [["COMMENT A SPOT TO EXPLAIN", 620, 200, "comments", GOLD]] },
  /* 145 */ { k: "and if you want", f: (x, t, u, d) => endStage(x, (x) => { owner(x, { x: 300, y: 900, s: 0.9, pose: KNEEL }); sd(x, t, { x: 640, y: 900, s: 0.8, look: 0.5, eyes: "happy", tail: wag(t, 1) }); const k = ramp(u, 1.4, 1.8, E.out); alpha(x, k, () => { line(x, 980, 680, 980 + 200 * k, 680, 12, "#f6efe2"); path(x, "M 1180 650 L 1240 680 L 1180 710 Z", "#f6efe2"); }); }), p: [["LIKE", 900, 380, "another", TEAL], ["SUBSCRIBE", 900, 490, "want", RED], ["WATCH NEXT", 1000, 600, "here", GOLD]], s: [["signal", 1.6, -18]] },
];
