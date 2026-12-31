// thumbs2.js — thumbnail v2 (Pod's brief #125): the proven dog-channel look. Bright, clean backgrounds; the stick dog
// filling ~40–60 % of the frame; a red arrow or circle on the key detail; 3–6 words with one keyword in a red box;
// the bottom-right corner (YouTube's timestamp) kept clear. Human figures are faceless.
// Frames: 0 = V1 leave · 1 = V2 walks · 2 = V3 talk · 3 = V4 bed · 4 = V5 favorite. Drawn at 1920×1080.
import { C, STAND, circle, figure, glow, rect, at, line, ellipse, alpha } from "../../stickman/kit.js";
import { dog, WARM, OUTFIT, DOG, dogHead } from "../dog-leave-house/dog.js";
import { darkGround, etchedRetriever, etchedBowRetriever, etchedZoomRetriever, etchedClimbRetriever, ownerSeated, etchedBellyRetriever, ownerKneel, etchedLyingYawn, ownerFromBehind, etchedRearRetriever, etchedDoor, ownerAtDoor, etchedLeanRetriever, ownerLegsAtCounter, dtHeadline, dtArrow } from "./etch.js";

export const FPS = 24;
export const FRAMES = 34;
const RED = "#e3262f";
const INK = "#15171d";
const FONT = (s) => `800 ${s}px "Open Sans"`;

// ── pieces ─────────────────────────────────────────────────────────────────────────────────────────────────────────
const sky = (x, top, bottom) => {
  const g = x.createLinearGradient(0, 0, 0, 1080);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  x.fillStyle = g;
  x.fillRect(0, 0, 1920, 1080);
};
/** lines of [word, boxed?]; dark words with a white outline, the boxed keyword white on red */
const headline = (x, lines, X, Y, size) => {
  x.save();
  x.font = FONT(size);
  x.letterSpacing = `${size * 0.01}px`;
  x.textBaseline = "alphabetic";
  x.lineJoin = "round";
  const sp = x.measureText(" ").width;
  lines.forEach((ws, li) => {
    let px = X;
    const by = Y + li * size * 1.08;
    ws.forEach(([w, boxed]) => {
      const wd = x.measureText(w).width;
      if (boxed) {
        const pad = size * 0.16;
        x.save();
        x.shadowColor = "rgba(0,0,0,0.35)";
        x.shadowBlur = 24;
        x.shadowOffsetY = 8;
        x.fillStyle = RED;
        x.beginPath();
        x.roundRect(px - pad, by - size * 0.86, wd + pad * 2, size * 1.04, size * 0.1);
        x.fill();
        x.restore();
        x.fillStyle = "#ffffff";
        x.fillText(w, px, by);
        px += wd + pad * 2 + sp;
      } else {
        x.strokeStyle = "#ffffff";
        x.lineWidth = size * 0.16;
        x.strokeText(w, px, by);
        x.fillStyle = INK;
        x.fillText(w, px, by);
        px += wd + sp;
      }
    });
  });
  x.restore();
};
/** a thick red arrow from (x1,y1) to the tip (x2,y2), white-edged, slightly curved */
const arrow = (x, x1, y1, x2, y2, bend = 0.2) => {
  const mx = (x1 + x2) / 2 - (y2 - y1) * bend, my = (y1 + y2) / 2 + (x2 - x1) * bend;
  const ang = Math.atan2(y2 - my, x2 - mx);
  const hl = 70, hw = 52;
  const bx = x2 - Math.cos(ang) * hl * 0.8, byy = y2 - Math.sin(ang) * hl * 0.8;
  const draw = (col, lw, extra) => {
    x.save();
    x.strokeStyle = col;
    x.fillStyle = col;
    x.lineWidth = lw;
    x.lineCap = "round";
    x.lineJoin = "round";
    x.beginPath();
    x.moveTo(x1, y1);
    x.quadraticCurveTo(mx, my, bx, byy);
    x.stroke();
    x.beginPath();
    x.moveTo(x2 + Math.cos(ang) * extra, y2 + Math.sin(ang) * extra);
    x.lineTo(x2 - Math.cos(ang) * hl + Math.cos(ang + Math.PI / 2) * (hw + extra), y2 - Math.sin(ang) * hl + Math.sin(ang + Math.PI / 2) * (hw + extra));
    x.lineTo(x2 - Math.cos(ang) * hl - Math.cos(ang + Math.PI / 2) * (hw + extra), y2 - Math.sin(ang) * hl - Math.sin(ang + Math.PI / 2) * (hw + extra));
    x.closePath();
    x.fill();
    x.restore();
  };
  x.save();
  x.shadowColor = "rgba(0,0,0,0.3)";
  x.shadowBlur = 18;
  x.shadowOffsetY = 6;
  draw("#ffffff", 46, 12);
  x.restore();
  draw(RED, 28, 0);
};
/** a hand-drawn red ring around a detail */
const ring = (x, cx, cy, rx, ry, rot = -0.15) => {
  const go = (col, lw) => {
    x.save();
    x.strokeStyle = col;
    x.lineWidth = lw;
    x.lineCap = "round";
    x.translate(cx, cy);
    x.rotate(rot);
    x.beginPath();
    x.ellipse(0, 0, rx, ry, 0, -0.35, Math.PI * 2 + 0.1);
    x.stroke();
    x.restore();
  };
  x.save();
  x.shadowColor = "rgba(0,0,0,0.3)";
  x.shadowBlur = 14;
  go("#ffffff", 30);
  x.restore();
  go(RED, 16);
};
const floorShadow = (x, cx, cy, rx) => {
  x.fillStyle = "rgba(60,40,20,0.16)";
  x.beginPath();
  x.ellipse(cx, cy, rx, rx * 0.1, 0, 0, Math.PI * 2);
  x.fill();
};
const person = (x, o) => figure(x, { tone: "hero", hair: "quiff", outfit: OUTFIT, rim: null, ...o, face: { eyes: "none", mouth: "none" } });
const sun = (x, cx, cy, r, col = "#fff4d6") => glow(x, cx, cy, r, col, 0.9);

// ── the five ───────────────────────────────────────────────────────────────────────────────────────────────────────
const V1 = (x) => {
  // WHEN YOU [LEAVE]... — the dog at the front door, the door just closing
  sky(x, "#fdf3e1", "#f3dcb6");
  sun(x, 1300, 420, 700);
  rect(x, 0, 860, 1920, 220, "#d9a66b");
  rect(x, 0, 852, 1920, 12, "#c58c52");
  // the door
  rect(x, 1260, 210, 380, 650, "#ffffff");
  rect(x, 1280, 230, 340, 630, "#a8653a");
  rect(x, 1300, 250, 300, 250, "#b97446");
  rect(x, 1300, 530, 300, 310, "#b97446");
  x.fillStyle = "#f1c24a";
  x.beginPath();
  x.arc(1320, 560, 16, 0, Math.PI * 2);
  x.fill();
  floorShadow(x, 700, 1000, 330);
  dog(x, { x: 560, y: 1000, s: 2.25, sit: 1, rim: WARM, eyes: "sad", ear: 0.1, tail: -12, head: -4, look: 0.15 });
  arrow(x, 1080, 240, 1300, 540, -0.25);
  headline(x, [[["WHEN"], ["YOU"]], [["LEAVE...", true]]], 80, 200, 150);
};
const NOSE_X = 1290, NOSE_Y = 625;
const V2 = (x) => {
  // LET THEM [SNIFF] — nose down in the grass, a red ring on the nose
  sky(x, "#bfe6ff", "#eef8ff");
  sun(x, 1600, 160, 520, "#ffffff");
  // hills and grass
  x.fillStyle = "#a6d98a";
  x.beginPath();
  x.ellipse(500, 980, 1100, 260, 0, 0, Math.PI * 2);
  x.ellipse(1600, 1000, 900, 240, 0, 0, Math.PI * 2);
  x.fill();
  rect(x, 0, 900, 1920, 180, "#7cc35f");
  // a lamppost behind
  rect(x, 1560, 260, 26, 660, "#41506a");
  rect(x, 1530, 240, 86, 34, "#41506a", 10);
  glow(x, 1573, 280, 90, "#fff3c0", 0.6);
  // tufts
  x.fillStyle = "#5aa843";
  for (let i = 0; i < 9; i++) {
    const tx = 1150 + i * 34, ty = 930;
    x.beginPath();
    x.moveTo(tx, ty);
    x.lineTo(tx + 10, ty - 46 - (i % 3) * 12);
    x.lineTo(tx + 22, ty);
    x.fill();
  }
  floorShadow(x, 860, 935, 360);
  dog(x, { x: 820, y: 935, s: 2.15, rim: WARM, look: -1, head: 48, ear: 0.3, eyes: "closed", tail: 55 });
  // the scent rising from the grass to the nose
  for (let k = 0; k < 3; k++) {
    x.save();
    x.strokeStyle = ["rgba(255,196,64,0.9)", "rgba(255,170,60,0.75)", "rgba(255,214,110,0.8)"][k];
    x.lineWidth = 12 - k * 2;
    x.lineCap = "round";
    x.beginPath();
    for (let j = 0; j <= 30; j++) {
      const f = j / 30, yy = 905 - f * 250, xx = 1250 + k * 34 - f * (k * 30) + Math.sin(f * 9 + k * 2) * 22;
      if (j === 0) x.moveTo(xx, yy);
      else x.lineTo(xx, yy);
    }
    x.stroke();
    x.restore();
  }
  ring(x, NOSE_X, NOSE_Y, 110, 90);
  headline(x, [[["LET"], ["THEM"]], [["SNIFF", true]]], 80, 210, 165);
};
const V3 = (x) => {
  // THEY [UNDERSTAND] YOU — head tilt, ear up, toward a speech bubble from a faceless owner
  sky(x, "#fff6ea", "#ffe6c7");
  sun(x, 1250, 450, 650);
  rect(x, 0, 900, 1920, 180, "#e9c294");
  rect(x, 0, 892, 1920, 12, "#d6a874");
  floorShadow(x, 1300, 960, 330);
  dog(x, { x: 1200, y: 960, s: 2.2, sit: 1, rim: WARM, eyes: "wide", ear: 1, head: 14, tail: 50, look: 0.1 });
  // speech bubble with a heart, from off-frame right (the owner)
  x.save();
  x.shadowColor = "rgba(0,0,0,0.18)";
  x.shadowBlur = 30;
  x.fillStyle = "#ffffff";
  x.beginPath();
  x.roundRect(330, 620, 330, 200, 60);
  x.fill();
  x.beginPath();
  x.moveTo(600, 660);
  x.lineTo(760, 600);
  x.lineTo(640, 760);
  x.fill();
  x.restore();
  x.fillStyle = RED;
  x.beginPath();
  const hx = 495, hy = 735, hs = 2.1;
  x.moveTo(hx, hy + 30 * hs);
  x.bezierCurveTo(hx - 52 * hs, hy - 5 * hs, hx - 30 * hs, hy - 42 * hs, hx, hy - 18 * hs);
  x.bezierCurveTo(hx + 30 * hs, hy - 42 * hs, hx + 52 * hs, hy - 5 * hs, hx, hy + 30 * hs);
  x.fill();
  ring(x, 1445, 345, 120, 135, 0.35);
  headline(x, [[["THEY"]], [["UNDERSTAND", true]], [["YOU"]]], 80, 190, 132);
};
const V4 = (x) => {
  // SLEEPS IN YOUR [BED]? — the dog asleep on the duvet, a red arrow on the dog
  sky(x, "#eef1ff", "#dfe5fb");
  // window light
  rect(x, 1380, 90, 420, 360, "#ffffff", 16);
  rect(x, 1400, 110, 380, 320, "#cfe8ff", 8);
  rect(x, 1586, 110, 8, 320, "#ffffff");
  glow(x, 1590, 270, 600, "#fff6dc", 0.6);
  // the bed
  rect(x, 480, 470, 40, 520, "#8a5a3c", 12);
  rect(x, 520, 560, 1500, 420, "#ffffff", 30);
  rect(x, 520, 700, 1500, 280, "#9fc3f0", 30);
  rect(x, 560, 590, 300, 120, "#f7f7fb", 50);
  rect(x, 0, 980, 1920, 100, "#c49b76");
  floorShadow(x, 1250, 716, 420);
  dog(x, { x: 1185, y: 716, s: 2.2, lie: 1, rim: WARM, eyes: "closed", ear: 0.3, tail: 10, chin: 1 });
  x.font = FONT(90);
  x.fillStyle = "#6f86c9";
  x.fillText("z", 1600, 450);
  x.font = FONT(64);
  x.fillText("z", 1670, 380);
  arrow(x, 880, 420, 1090, 560, -0.2);
  headline(x, [[["SLEEPS"], ["IN"]], [["YOUR"], ["BED?", true]]], 80, 190, 140);
};
const V5 = (x) => {
  // THEY PICKED [YOU] — the dog gazing up at a faceless owner, a red arrow on the person
  sky(x, "#fff3e3", "#ffe0bd");
  sun(x, 1250, 400, 700);
  rect(x, 0, 920, 1920, 160, "#e3b98a");
  rect(x, 0, 912, 1920, 12, "#cf9f6c");
  floorShadow(x, 880, 980, 330);
  dog(x, { x: 760, y: 980, s: 2.2, sit: 1, rim: WARM, eyes: "happy", ear: 0.7, head: -18, tail: 60, look: 0.6 });
  person(x, { x: 1480, y: 960, s: 1.25, flip: true, pose: { ...STAND, armR: [40, 30] } });
  arrow(x, 1780, 180, 1560, 300, 0.25);
  headline(x, [[["THEY"], ["PICKED"]], [["YOU", true]]], 70, 190, 148);
};

const V6 = (x) => {
  // WHY DO THEY [FOLLOW] YOU? — the dog's big head peeking around the door frame, right behind the owner's legs
  sky(x, "#fff4e4", "#ffe2bf");
  sun(x, 1100, 420, 700);
  rect(x, 0, 930, 1920, 150, "#d9a66b");
  rect(x, 0, 922, 1920, 12, "#c58c52");
  floorShadow(x, 1560, 935, 180);
  person(x, { x: 1560, y: 935, s: 2.3, flip: true, pose: { ...STAND, armL: [-10, 6], armR: [10, -6] } });
  dog(x, { x: 422, y: 1660, s: 3.4, sit: 1, rim: WARM, eyes: "wide", ear: 0.9, head: -4, look: 0.15, tail: 40 });
  // the door frame and the next room's wall hide the dog's body
  rect(x, 0, 0, 720, 1080, "#f2e4cc");
  rect(x, 704, 0, 46, 1080, "#ffffff");
  rect(x, 0, 922, 720, 158, "#c9975d");
  arrow(x, 560, 900, 840, 700, -0.2);
  headline(x, [[["WHY"], ["DO"], ["THEY"]], [["FOLLOW", true], ["YOU?"]]], 70, 190, 140);
};

const V7 = (x) => {
  // WHY DO DOGS [LICK] YOU? — the dog licking a faceless owner's hand, a red ring on the tongue
  sky(x, "#fff6e6", "#ffe4c4");
  sun(x, 1100, 460, 700);
  rect(x, 0, 960, 1920, 120, "#e9c294");
  // the owner's arm from the right edge, hand reaching down
  x.save();
  x.strokeStyle = "#2f6fe0";
  x.lineWidth = 90;
  x.lineCap = "round";
  x.beginPath();
  x.moveTo(2000, 420);
  x.lineTo(1330, 630);
  x.stroke();
  x.restore();
  circle(x, 1265, 655, 58, C.ink);
  dog(x, { x: 560, y: 1320, s: 2.4, sit: 1, rim: WARM, eyes: "closed", ear: 0.8, head: -8, look: 0.3, mouth: "lick", tail: 50 });
  ring(x, 1160, 655, 150, 105, -0.15);
  headline(x, [[["WHY"], ["DO"], ["DOGS"]], [["LICK", true], ["YOU?"]]], 70, 190, 140);
};

const V8 = (x) => {
  // WHAT DOES THE [PAW] MEAN? — the dog's paw on a faceless owner's arm, a red ring on the paw
  sky(x, "#eef6ff", "#d9ebfb");
  sun(x, 1200, 420, 700, "#ffffff");
  rect(x, 0, 960, 1920, 120, "#c9b08f");
  rect(x, 1080, 920, 840, 40, "#8a6440", 8);
  dog(x, { x: 640, y: 1330, s: 2.3, jump: 0.55, rim: WARM, eyes: "wide", ear: 0.9, look: 0.4, tail: 40 });
  x.save();
  x.strokeStyle = "#2f6fe0";
  x.lineWidth = 96;
  x.lineCap = "round";
  x.beginPath();
  x.moveTo(2000, 860);
  x.lineTo(PAW_X + 60, 870);
  x.stroke();
  x.restore();
  circle(x, PAW_X + 20, 870, 56, C.ink);
  ring(x, PAW_X - 30, 860, 130, 105, -0.1);
  headline(x, [[["WHAT"], ["DOES"], ["THE"]], [["PAW", true], ["MEAN?"]]], 70, 190, 140);
};
const PAW_X = 960;
const V9 = (x) => {
  // 5 THINGS DOGS [LOVE] — a happy dog leaning into a faceless hand, a red arrow on the hand
  sky(x, "#fff3e6", "#ffdcc0");
  sun(x, 1150, 460, 720);
  rect(x, 0, 960, 1920, 120, "#e3b98a");
  dog(x, { x: 640, y: 1330, s: 2.5, sit: 1, rim: WARM, eyes: "closed", mouth: "smile", ear: 0.3, head: -6, look: 0.2, tail: 60 });
  x.save();
  x.strokeStyle = "#2f6fe0";
  x.lineWidth = 96;
  x.lineCap = "round";
  x.beginPath();
  x.moveTo(2000, 60);
  x.lineTo(1090, 330);
  x.stroke();
  x.restore();
  circle(x, 1010, 365, 62, C.ink);
  arrow(x, 1520, 760, 1090, 450, 0.2);
  headline(x, [[["5"], ["THINGS"], ["DOGS"]], [["LOVE", true]]], 70, 190, 150);
};

/** a front-facing version of the channel dog's head (same colours), for the stare and head-tilt thumbnails */
const frontDog = (x, cx, cy, s, tilt = 0, o = {}) => {
  x.save();
  x.translate(cx, cy);
  x.rotate((tilt * Math.PI) / 180);
  x.scale(s, s);
  const B = "#c8843c", D = "#8f5523", L = "#e9b878";
  // neck and collar
  x.fillStyle = B; x.beginPath(); x.ellipse(0, 260, 170, 160, 0, 0, Math.PI * 2); x.fill();
  x.fillStyle = "#d23b45"; x.beginPath(); x.ellipse(0, 190, 150, 30, 0, 0, Math.PI * 2); x.fill();
  // rim light
  x.fillStyle = "#ffd9a6"; x.beginPath(); x.ellipse(6, -6, 238, 218, 0, 0, Math.PI * 2); x.fill();
  // ears (floppy)
  x.fillStyle = D;
  x.beginPath(); x.ellipse(-200, 10, 70, 150, 0.25, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.ellipse(200, 10, 70, 150, -0.25, 0, Math.PI * 2); x.fill();
  // head
  x.fillStyle = B; x.beginPath(); x.ellipse(0, 0, 230, 210, 0, 0, Math.PI * 2); x.fill();
  // muzzle
  x.fillStyle = L; x.beginPath(); x.ellipse(0, 100, 120, 90, 0, 0, Math.PI * 2); x.fill();
  // eyes
  [-80, 80].forEach((ex) => { x.fillStyle = "#1a1210"; x.beginPath(); x.arc(ex, -30, 30, 0, Math.PI * 2); x.fill(); x.fillStyle = "#f4ecd8"; x.beginPath(); x.arc(ex + 9, -41, 10, 0, Math.PI * 2); x.fill(); });
  // soft eyes: relaxed upper lids
  if (o.soft) { x.fillStyle = B; [-80, 80].forEach((ex) => { x.beginPath(); x.ellipse(ex, -70, 40, 18, 0, 0, Math.PI * 2); x.fill(); x.fillStyle = "#f4ecd8"; x.beginPath(); x.arc(ex + 9, -38, 10, 0, Math.PI * 2); x.fill(); x.fillStyle = B; }); }
  // brows (raised for the stare)
  if (o.brows) { x.strokeStyle = D; x.lineWidth = 12; x.lineCap = "round"; [-80, 80].forEach((ex) => { x.beginPath(); x.moveTo(ex - 34, -86 - (ex < 0 ? 0 : 10)); x.quadraticCurveTo(ex, -104, ex + 34, -86 - (ex < 0 ? 10 : 0)); x.stroke(); }); }
  // nose and mouth
  x.fillStyle = "#1a1210"; x.beginPath(); x.ellipse(0, 62, 40, 28, 0, 0, Math.PI * 2); x.fill();
  x.strokeStyle = "#3a1d12"; x.lineWidth = 7; x.beginPath(); x.moveTo(0, 90); x.lineTo(0, 120); x.moveTo(-40, 132); x.quadraticCurveTo(0, 150, 40, 132); x.stroke();
  x.restore();
};
const V10 = (x) => {
  // WHY DOES YOUR DOG [STARE]? — the dog looking straight at you, a red ring on the eyes
  sky(x, "#eaf4ff", "#d6e8fa");
  sun(x, 1200, 480, 720, "#ffffff");
  frontDog(x, 1250, 640, 1.5, 0, { brows: true });
  ring(x, 1250, 595, 250, 100, 0);
  headline(x, [[["WHY"], ["DOES"]], [["YOUR"], ["DOG"]], [["STARE?", true]]], 70, 200, 140);
};
const V11 = (x) => {
  // WHY DO DOGS [TILT]? — the dog mid head tilt, a red arrow at the ear
  sky(x, "#fff4e4", "#ffdfbf");
  sun(x, 1200, 460, 720);
  frontDog(x, 1250, 650, 1.5, -22);
  arrow(x, 1760, 860, 1610, 660, -0.2);
  headline(x, [[["WHY"], ["DO"], ["DOGS"]], [["TILT?", true]]], 70, 210, 150);
};

const V12 = (x) => {
  // IT'S NOT JUST [WARMTH] — a bright bedroom; one sleeper (legs and hip under the duvet, no face); the dog pressed
  // along their legs, asleep; a red arrow on the contact
  sky(x, "#fbf5ea", "#f1e6d3");
  rect(x, 1380, 70, 420, 340, "#ffffff", 16);
  rect(x, 1400, 90, 380, 300, "#dff0ff", 8);
  rect(x, 1586, 90, 8, 300, "#ffffff");
  glow(x, 1590, 240, 640, "#fff8e6", 0.7);
  // the mattress and the floor
  rect(x, 0, 1000, 1920, 80, "#d9b58e");
  rect(x, -40, 640, 2000, 380, "#ffffff", 30);
  // the sleeper's legs and hip under the duvet (head off frame right), knees toward the left
  x.save();
  x.fillStyle = "#a9c6ea";
  x.beginPath();
  x.moveTo(140, 760);
  x.quadraticCurveTo(170, 600, 420, 610);
  x.quadraticCurveTo(700, 620, 900, 590);
  x.quadraticCurveTo(1180, 390, 1480, 430);
  x.quadraticCurveTo(1720, 470, 1960, 470);
  x.lineTo(1960, 780);
  x.lineTo(140, 780);
  x.closePath();
  x.fill();
  x.strokeStyle = "rgba(255,255,255,0.55)";
  x.lineWidth = 10;
  x.lineCap = "round";
  x.beginPath();
  x.moveTo(380, 660);
  x.quadraticCurveTo(800, 640, 1100, 560);
  x.stroke();
  x.restore();
  // the duvet's front edge over the mattress
  rect(x, 120, 740, 1840, 60, "#93b5df", 26);
  floorShadow(x, 1000, 925, 520);
  dog(x, { x: 1060, y: 925, s: 2.3, lie: 1, rim: WARM, eyes: "closed", ear: 0.3, tail: 10, chin: 1, flip: true });
  arrow(x, 820, 420, 1010, 605, 0.14);
  headline(x, [[["IT'S"], ["NOT"], ["JUST"]], [["WARMTH", true]]], 70, 200, 140);
};

const V13 = (x) => {
  // IT'S NOT THE [FOOD] — a bright living room; one dog looking softly at the camera; a red arrow at the eyes
  sky(x, "#fdf8ef", "#f3e9d8");
  rect(x, 1420, 80, 400, 330, "#ffffff", 16);
  rect(x, 1440, 100, 360, 290, "#dff0ff", 8);
  rect(x, 1616, 100, 8, 290, "#ffffff");
  glow(x, 1620, 240, 640, "#fff8e6", 0.7);
  rect(x, 0, 960, 1920, 120, "#d9b58e");
  rect(x, 760, 600, 1160, 300, "#b9c7da", 40);
  rect(x, 700, 780, 1260, 200, "#a9b9cf", 40);
  floorShadow(x, 1250, 1000, 460);
  frontDog(x, 1250, 600, 1.55, 0, { soft: true });
  arrow(x, 1790, 920, 1400, 600, -0.18);
  headline(x, [[["IT'S"], ["NOT"], ["THE"]], [["FOOD", true]]], 70, 210, 150);
};

const V14 = (x) => {
  // IT'S NOT A [REQUEST] — a bright living room; one dog gazing just off-lens, soft and steady; a red arrow at the eyes
  sky(x, "#fbf7f0", "#efe6d6");
  rect(x, 1440, 70, 380, 360, "#ffffff", 16);
  rect(x, 1460, 90, 340, 320, "#e3f1ff", 8);
  rect(x, 1626, 90, 8, 320, "#ffffff");
  glow(x, 1630, 250, 660, "#fff8e6", 0.75);
  rect(x, 0, 960, 1920, 120, "#cfa77f");
  rect(x, 640, 640, 1300, 300, "#c9b49a", 40);
  rect(x, 600, 800, 1380, 180, "#bba486", 40);
  floorShadow(x, 1240, 1000, 460);
  frontDog(x, 1240, 610, 1.55, 6, { soft: true });
  arrow(x, 1800, 930, 1395, 600, -0.18);
  headline(x, [[["IT'S"], ["NOT"], ["A"]], [["REQUEST", true]]], 70, 210, 150);
};

// ── Depth Theory format (V15+): near-black ground, an engraved dog right, a small owner lower left, white caps with one
// red word ending "..", a red curved arrow from the text to the key detail; the bottom-right corner stays clear.
const V15 = (x) => {
  // IT'S NOT THE [TOY].. — the retriever facing left with a worn stuffed toy in its mouth; the owner just inside the door
  darkGround(x, 15);
  etchedRetriever(x, { toy: true, seed: 15 });
  ownerFromBehind(x, 330, 1040, 0.85);
  dtHeadline(x, [[["IT'S"], ["NOT"], ["THE"]], [["TOY..", true]]], 70, 200, 150);
  dtArrow(x, 560, 330, 875, 590, -0.3);
};

const V16 = (x) => {
  // NOT A [STRETCH].. — the retriever in a play bow, facing the owner at the door; the arrow lands on the bowed front legs
  darkGround(x, 16);
  etchedBowRetriever(x, { seed: 16 });
  ownerFromBehind(x, 330, 1040, 0.85);
  dtHeadline(x, [[["NOT"], ["A"]], [["STRETCH..", true]]], 70, 200, 150);
  dtArrow(x, 430, 400, 730, 905, 0.3);
};

const V17 = (x) => {
  // NOT [CRAZY].. — the retriever mid-zoomie, low and loose at full speed; the owner in the doorway, coat on, keys in hand
  darkGround(x, 17);
  etchedZoomRetriever(x, { seed: 17 });
  ownerFromBehind(x, 330, 1040, 0.85, { keys: true });
  dtHeadline(x, [[["NOT"]], [["CRAZY..", true]]], 70, 200, 150);
  dtArrow(x, 760, 280, 1560, 620, -0.3);
};

const V18 = (x) => {
  // NOT [DOMINANCE].. — the retriever reared up, both front paws on the seated owner's chest, face close and soft
  darkGround(x, 18);
  x.save(); x.translate(0, 30);
  ownerSeated(x);
  etchedClimbRetriever(x, { seed: 18 });
  x.restore();
  dtHeadline(x, [[["NOT"]], [["DOMINANCE..", true]]], 70, 150, 125);
  dtArrow(x, 280, 330, 640, 690, 0.4);
};

const V19 = (x) => {
  // NOT A [REQUEST].. — the retriever on its back, a little tense, head tipped away and eye on the hand; the owner kneels
  // lower left, hand paused just short of the belly
  darkGround(x, 19);
  x.save(); x.translate(2435, 148); x.scale(-0.85, 0.85); etchedBellyRetriever(x, { seed: 19, tense: true }); x.restore();
  ownerKneel(x, { x: 680, s: 0.85, hx: 897, hy: 647 });
  dtHeadline(x, [[["NOT"], ["A"]], [["REQUEST..", true]]], 70, 150, 125);
  dtArrow(x, 760, 270, 1110, 720, -0.4);
};

const V20 = (x) => {
  // NOT [SLEEPY].. — the retriever lying down, mid-yawn, eyes half-closed and turned away; the owner kneels lower left,
  // leaning in close with a hand on the floor by the paws
  darkGround(x, 20);
  etchedLyingYawn(x, { seed: 20 });
  ownerKneel(x, { x: 450, s: 0.85, hx: 760, hy: 950 });
  dtHeadline(x, [[["NOT"]], [["SLEEPY..", true]]], 70, 200, 150);
  dtArrow(x, 725, 290, 860, 690, -0.35);
};

const V21 = (x) => {
  // NOT [LOYALTY].. — the bathroom door just ajar (light down the edge, no fixtures), the owner small at the handle; the
  // retriever seen from behind, sitting right outside, watching the door
  darkGround(x, 21);
  x.save(); x.strokeStyle = "rgba(239,228,204,0.25)"; x.lineWidth = 3; x.beginPath(); x.moveTo(760, 910); x.lineTo(1920, 910); x.stroke(); x.restore();
  etchedDoor(x, 1150, 910, 300, 520);
  ownerAtDoor(x, 1080, 912, 0.88, 1252, 668);
  etchedRearRetriever(x, { seed: 21, cx: 1580, fy: 1075, s: 0.92, lx: -600 });
  dtHeadline(x, [[["NOT"]], [["LOYALTY..", true]]], 60, 240, 172);
  dtArrow(x, 1000, 300, 1420, 560, -0.3);
};

const V22 = (x) => {
  // NOT [AFFECTION].. (redo, Pod seq 441-445) — big stacked headline on the left; a smaller, whole owner (the video
  // template's blue-hoodie figure, with his face) at an engraved counter; the solid tan template dog leaning its weight
  // into his legs, eyes soft; the red arrow on the spot where the dog's head meets the owner's leg
  darkGround(x, 22);
  const K = 1.05, OX = 1500, FY = 1030;
  const g = x.createRadialGradient(OX - 120, 640, 60, OX - 120, 640, 760);
  g.addColorStop(0, "rgba(255,214,150,0.22)"); g.addColorStop(1, "rgba(255,214,150,0)");
  x.fillStyle = g; x.fillRect(0, 0, 1920, 1080);
  x.save();
  x.translate(OX, FY); x.scale(-K, K); // drawn in the video's kitchen coordinates (owner at 0, counter to his left), mirrored
  // the counter, engraved: dark slab and cabinet with cream line work
  x.fillStyle = "#101216"; x.fillRect(-900, -334, 850, 334);
  x.save(); x.strokeStyle = "#efe4cc"; x.globalAlpha = 0.35; x.lineWidth = 1.2;
  for (let px = -890; px < -60; px += 9) { x.beginPath(); x.moveTo(px, -296); x.lineTo(px, -6); x.stroke(); }
  x.restore();
  x.save(); x.strokeStyle = "#efe4cc"; x.lineWidth = 4; x.globalAlpha = 0.9;
  x.strokeRect(-920, -334, 880, 34);
  x.lineWidth = 3; x.globalAlpha = 0.55; x.strokeRect(-440, -280, 360, 260); x.strokeRect(-860, -280, 360, 260);
  x.restore();
  figure(x, { tone: "hero", hair: "quiff", outfit: OUTFIT, rim: WARM, x: 0, y: 0, s: 0.92, flip: true,
    pose: { ...STAND, armR: [42, 48], armL: [30, 20] }, face: { eyes: "dot", mouth: "smile", look: 0.2 } });
  x.save(); x.translate(310, 0); x.rotate(-5 * Math.PI / 180);
  dog(x, { x: 0, y: 0, s: 1.15, flip: true, look: 0.15, head: -4, ear: 0.4, eyes: "closed", rim: WARM, tail: 40 });
  x.restore();
  x.restore();
  // the headline: NOT over AFFECTION.., heavy, stacked, filling the upper left
  const word = (w, X, Y, size, fill, sx) => {
    x.save(); x.font = `800 ${size}px "Open Sans"`; x.textBaseline = "alphabetic"; x.translate(X, Y); x.scale(sx, 1);
    x.lineJoin = "round"; x.shadowColor = "rgba(0,0,0,0.85)"; x.shadowBlur = 24;
    x.strokeStyle = "#000"; x.lineWidth = size * 0.09; x.strokeText(w, 0, 0);
    x.shadowBlur = 0; x.fillStyle = fill; x.fillText(w, 0, 0); x.restore();
  };
  word("NOT", 52, 300, 300, "#ffffff", 0.92);
  word("AFFECTION..", 52, 520, 205, "#e3262f", 0.8);
  dtArrow(x, 640, 690, 1468, 672, -0.13, 26);
};


/** the big stacked thumbnail word: heavy, black-stroked, a soft shadow (as V22) */
const bigWord = (x, w, X, Y, size, fill, sx) => {
  x.save(); x.font = `800 ${size}px "Open Sans"`; x.textBaseline = "alphabetic"; x.translate(X, Y); x.scale(sx, 1);
  x.lineJoin = "round"; x.shadowColor = "rgba(0,0,0,0.85)"; x.shadowBlur = 24;
  x.strokeStyle = "#000"; x.lineWidth = size * 0.09; x.strokeText(w, 0, 0);
  x.shadowBlur = 0; x.fillStyle = fill; x.fillText(w, 0, 0); x.restore();
};
/** a faint floor line and a warm pool of light where the dog lies */
const warmPool = (x, cx, cy, r) => {
  const g = x.createRadialGradient(cx, cy, 40, cx, cy, r);
  g.addColorStop(0, "rgba(255,214,150,0.20)"); g.addColorStop(1, "rgba(255,214,150,0)");
  x.fillStyle = g; x.fillRect(0, 0, 1920, 1080);
};

const V23 = (x) => {
  // NEVER DO [THIS].. — the solid tan dog lying chin on paws, sad and worried with a small tear, on the right; the owner
  // small behind, half turned away, looking at a phone; the red arrow from the text to the dog's sad face
  darkGround(x, 23);
  warmPool(x, 1180, 840, 760);
  x.save(); x.strokeStyle = "rgba(239,228,204,0.22)"; x.lineWidth = 3; x.beginPath(); x.moveTo(560, 905); x.lineTo(1920, 905); x.stroke(); x.restore();
  // the owner, small, back right, turned away toward a glowing phone
  figure(x, { tone: "hero", hair: "quiff", outfit: OUTFIT, rim: WARM, x: 1660, y: 905, s: 0.72, flip: false,
    pose: { ...STAND, armR: [70, 95], armL: [20, 10] }, face: { eyes: "dot", mouth: "smile", look: 0.3 } });
  x.save(); x.shadowColor = "rgba(150,200,255,0.9)"; x.shadowBlur = 30; x.fillStyle = "#cfe6ff"; x.fillRect(1752, 478, 30, 52); x.restore();
  dog(x, { x: 1130, y: 905, s: 1.75, lie: 1, chin: 1, flip: true, eyes: "sad", ear: 0.15, look: 0.2, tail: -6, rim: WARM });
  bigWord(x, "NEVER DO", 52, 290, 250, "#ffffff", 0.84);
  bigWord(x, "THIS..", 52, 540, 270, "#e3262f", 0.9);
  dtArrow(x, 470, 620, 760, 730, -0.3, 26);
};

const V24 = (x) => {
  // SECRETLY [UNHAPPY].. — the solid tan dog lying in its spot, head on its paws, eyes open and turned a little down and
  // away, subdued; the owner small at lower left, looking at the dog, unsure; the red arrow to the dog's eyes
  darkGround(x, 24);
  warmPool(x, 1240, 820, 760);
  x.save(); x.strokeStyle = "rgba(239,228,204,0.22)"; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 905); x.lineTo(1920, 905); x.stroke(); x.restore();
  // the dog bed
  x.save(); x.translate(1280, 895); x.scale(1.6, 1.6);
  x.fillStyle = "rgba(0,0,0,0.25)"; x.beginPath(); x.ellipse(0, 30, 230, 60, 0, 0, Math.PI * 2); x.fill();
  x.fillStyle = "#8a6440"; x.beginPath(); x.ellipse(0, 0, 230, 80, 0, 0, Math.PI * 2); x.fill();
  x.fillStyle = "#c9a77e"; x.beginPath(); x.ellipse(0, -6, 180, 52, 0, 0, Math.PI * 2); x.fill();
  x.restore();
  dog(x, { x: 1330, y: 878, s: 1.75, lie: 1, chin: 1, flip: true, eyes: "dot", ear: 0.15, look: -0.35, head: 6, tail: -4, rim: WARM });
  figure(x, { tone: "hero", hair: "quiff", outfit: OUTFIT, rim: WARM, x: 330, y: 905, s: 0.55, flip: false,
    pose: { ...STAND, armR: [20, 10], armL: [-10, 30] }, face: { eyes: "dot", mouth: "smile", look: 0.5 } });
  bigWord(x, "SECRETLY", 52, 280, 235, "#ffffff", 0.8);
  bigWord(x, "UNHAPPY..", 52, 500, 235, "#e3262f", 0.8);
  dtArrow(x, 1240, 470, 935, 725, 0.3, 26);
};

const V25 = (x) => {
  // STOP DOING [THIS].. — the solid tan dog sitting, leaning away from a hug, ears back, a worried sideways look at the
  // small owner leaning in from the right with both arms open; the red arrow from the text to the dog's worried face
  darkGround(x, 25);
  warmPool(x, 1300, 840, 760);
  x.save(); x.strokeStyle = "rgba(239,228,204,0.22)"; x.lineWidth = 3; x.beginPath(); x.moveTo(560, 905); x.lineTo(1920, 905); x.stroke(); x.restore();
  figure(x, { tone: "hero", hair: "quiff", outfit: OUTFIT, rim: WARM, x: 1770, y: 905, s: 0.78, flip: true,
    pose: { ...STAND, lean: 22, armR: [78, -22], armL: [64, -34] }, face: { eyes: "dot", mouth: "smile" } });
  x.save(); x.translate(1270, 905); x.rotate(-7 * Math.PI / 180);
  dog(x, { x: 0, y: 0, s: 1.5, sit: 1, flip: true, eyes: "whale", ear: 0.05, look: -0.45, head: -6, tail: -10, rim: WARM });
  x.restore();
  bigWord(x, "STOP DOING", 52, 290, 205, "#ffffff", 0.8);
  bigWord(x, "THIS..", 52, 540, 270, "#e3262f", 0.9);
  dtArrow(x, 430, 700, 860, 650, -0.3, 26);
};

const V26 = (x) => {
  // DON'T [MISS THIS].. — the solid tan dog frozen low, tail tucked, ears flat, looking up warily from the corner of its
  // eye; the small owner seated at the far right with one hand held out; the red arrow from the text to the dog's eyes
  darkGround(x, 26);
  warmPool(x, 1200, 840, 760);
  x.save(); x.strokeStyle = "rgba(239,228,204,0.22)"; x.lineWidth = 3; x.beginPath(); x.moveTo(560, 905); x.lineTo(1920, 905); x.stroke(); x.restore();
  x.fillStyle = "#5a4330"; x.fillRect(1690, 770, 150, 135);
  figure(x, { tone: "hero", hair: "quiff", outfit: OUTFIT, rim: WARM, x: 1740, y: 880, s: 0.62, flip: true,
    pose: { ...STAND, bob: 105, legL: [82, 86], legR: [78, 82], armR: [86, 4], armL: [24, 46] }, face: { eyes: "dot", mouth: "smile" } });
  dog(x, { x: 1060, y: 905, s: 1.3, bow: 0.5, flip: false, eyes: "whale", ear: 0, look: 0.35, head: -10, tail: -18, rim: WARM });
  bigWord(x, "DON'T", 52, 290, 250, "#ffffff", 0.84);
  bigWord(x, "MISS THIS..", 52, 540, 200, "#e3262f", 0.8);
  dtArrow(x, 960, 420, 1250, 545, -0.45, 26);
};

/** the curled-up ball (nose to tail, legs folded in, eyes closed); flip = head left */
const ballBody27 = (x, m) => {
  const col = (c) => m.mono ?? c, g = m.grow ?? 0;
  const B = col(DOG.body), D = col(DOG.dark), L = col(DOG.light);
  ellipse(x, -50, -64, 112 + g, 64 + g, B);
  ellipse(x, 50, -52, 104 + g, 52 + g, B);
  if (!m.mono) alpha(x, 0.85, () => ellipse(x, -40, -100, 80, 16, L));
  line(x, 0, -12, 110, -10, 26 + g, D);
  x.save(); x.strokeStyle = D; x.lineCap = "round"; x.lineWidth = 24 + g; x.beginPath(); x.moveTo(-150, -56); x.quadraticCurveTo(-176, -4, -80, -2); x.quadraticCurveTo(20, 2, 96, -16); x.stroke(); x.restore();
  at(x, 118, -58, 52, 0.62, 0.62, () => dogHead(x, { ear: 0.1, eyes: "closed", mouth: "closed" }, m, B, D, L, g));
};
const ballDog27 = (x, cx, cy, s) => at(x, cx, cy, 0, -s, s, () => {
  x.save(); x.translate(5, -5); ballBody27(x, { mono: WARM.color, grow: 5 }); x.restore();
  ballBody27(x, {});
});

const V27 = (x) => {
  // NOT [REJECTION].. — the solid tan dog asleep, curled in a cozy ball on a dark bed, eyes closed, "z z" above; the small
  // owner standing at the left edge of the right half, hand on chin, looking at the dog; the red arrow from the text to the dog
  darkGround(x, 27);
  warmPool(x, 1430, 800, 700);
  x.save(); x.strokeStyle = "rgba(239,228,204,0.22)"; x.lineWidth = 3; x.beginPath(); x.moveTo(560, 880); x.lineTo(1920, 880); x.stroke(); x.restore();
  x.save(); x.translate(1450, 860); x.scale(1.45, 1.45);
  x.fillStyle = "rgba(0,0,0,0.3)"; x.beginPath(); x.ellipse(0, 26, 240, 56, 0, 0, Math.PI * 2); x.fill();
  x.fillStyle = "#3b2c22"; x.beginPath(); x.ellipse(0, 0, 230, 72, 0, 0, Math.PI * 2); x.fill();
  x.fillStyle = "#5a4330"; x.beginPath(); x.ellipse(0, -6, 182, 48, 0, 0, Math.PI * 2); x.fill();
  x.restore();
  ballDog27(x, 1470, 862, 1.75);
  x.save(); x.font = '800 70px "Open Sans"'; x.fillStyle = "rgba(246,239,226,0.9)"; x.fillText("z", 1640, 520); x.font = '800 96px "Open Sans"'; x.fillText("z", 1700, 430); x.restore();
  figure(x, { tone: "hero", hair: "quiff", outfit: OUTFIT, rim: WARM, x: 1040, y: 880, s: 0.6, flip: false,
    pose: { ...STAND, armR: [-92.6, 193.5], armL: [8, -6] }, face: { eyes: "dot", mouth: "smile", look: 0.5 } });
  bigWord(x, "NOT", 52, 330, 300, "#ffffff", 0.9);
  bigWord(x, "REJECTION..", 52, 560, 178, "#e3262f", 0.68);
  dtArrow(x, 690, 250, 1270, 680, -0.35, 26);
};

const V28 = (x) => {
  // THEY CHOSE [YOU].. — the solid tan dog sitting, looking up at the small owner with soft happy eyes and an open-mouth
  // smile; the owner standing at the right, looking down at the dog with a small wave; the red arrow from the text to the dog's eyes
  darkGround(x, 28);
  warmPool(x, 1400, 820, 720);
  x.save(); x.strokeStyle = "rgba(239,228,204,0.22)"; x.lineWidth = 3; x.beginPath(); x.moveTo(560, 905); x.lineTo(1920, 905); x.stroke(); x.restore();
  figure(x, { tone: "hero", hair: "quiff", outfit: OUTFIT, rim: WARM, x: 1650, y: 905, s: 0.86, flip: true,
    pose: { ...STAND, lean: 6, armR: [38, 24], armL: [10, 8] }, face: { eyes: "dot", mouth: "smile", look: 0.6 } });
  dog(x, { x: 1160, y: 905, s: 1.25, sit: 1, flip: false, eyes: "happy", mouth: "pant", ear: 0.35, look: -0.8, head: -20, tail: 40, rim: WARM });
  bigWord(x, "THEY CHOSE", 52, 300, 215, "#ffffff", 0.8);
  bigWord(x, "YOU..", 52, 560, 300, "#e3262f", 0.95);
  dtArrow(x, 760, 470, 1150, 540, -0.35, 26);
};

const V29 = (x) => {
  // JEALOUS / [OF THEM].. — the small owner kneeling, reaching to pet a plain grey rival dog; the solid tan dog has pushed its
  // head in between them, looking up at the owner with a side-eye (whites showing), ears up; no teeth; the red arrow to the tan dog's face
  darkGround(x, 29);
  warmPool(x, 1380, 820, 720);
  x.save(); x.strokeStyle = "rgba(239,228,204,0.22)"; x.lineWidth = 3; x.beginPath(); x.moveTo(560, 880); x.lineTo(1920, 880); x.stroke(); x.restore();
  dog(x, { x: 1800, y: 880, s: 0.8, flip: true, eyes: "dot", ear: 0.6, look: 0.1, tail: 30, color: "#9aa0a8", dark: "#6b7078", light: "#d3d7dc" });
  figure(x, { tone: "hero", hair: "quiff", outfit: OUTFIT, rim: WARM, x: 1190, y: 880, s: 0.86, flip: false,
    pose: { ...STAND, bob: 140, lean: 10, legL: [85, -90], legR: [5, -85], armR: [62, -14], armL: [52, 6] }, face: { eyes: "dot", mouth: "smile", look: 0.3 } });
  dog(x, { x: 1560, y: 880, s: 0.78, flip: true, eyes: "whale", ear: 0.9, look: 0.65, head: 6, tail: 10, rim: WARM });
  bigWord(x, "JEALOUS", 52, 330, 290, "#ffffff", 0.84);
  bigWord(x, "OF THEM..", 52, 580, 250, "#e3262f", 0.84);
  dtArrow(x, 1190, 250, 1410, 580, -0.35, 26);
};

const V30 = (x) => {
  // SAME WAG? / NOT HAPPY.. — split screen on black: left, the loose happy tan dog with a wide low wag and a green tick;
  // right, the same tan dog standing stiff, tail high, eyes wide, mouth shut, with a red cross; the small owner in the
  // middle reaching toward the stiff dog; the red curved arrow at the hand. Bottom-right corner left clear.
  darkGround(x, 30);
  warmPool(x, 470, 840, 560);
  x.save(); x.strokeStyle = "rgba(239,228,204,0.25)"; x.lineWidth = 4; x.setLineDash([18, 16]); x.beginPath(); x.moveTo(960, 560); x.lineTo(960, 920); x.stroke(); x.restore();
  x.save(); x.strokeStyle = "rgba(239,228,204,0.22)"; x.lineWidth = 3; x.beginPath(); x.moveTo(60, 900); x.lineTo(1700, 900); x.stroke(); x.restore();
  // wag marks: wide, soft arcs on the left; short tight ticks on the right
  const marks = (cx, cy, r, a0, a1, col, n, lw) => { x.save(); x.strokeStyle = col; x.lineWidth = lw; x.lineCap = "round";
    for (let k = 0; k < n; k++) { x.beginPath(); x.arc(cx, cy, r + k * 26, a0, a1); x.stroke(); } x.restore(); };
  dog(x, { x: 470, y: 900, s: 0.82, flip: false, eyes: "happy", mouth: "pant", ear: 0.3, look: 0, tail: 18, rim: WARM });
  marks(300, 770, 50, Math.PI * 0.95, Math.PI * 1.35, "rgba(255,255,255,0.8)", 3, 9);
  dog(x, { x: 1500, y: 900, s: 0.82, flip: true, eyes: "wide", mouth: "closed", ear: 1, head: -4, look: 0, tail: 78, rim: WARM });
  marks(1660, 700, 30, -Math.PI * 0.42, -Math.PI * 0.08, "#e3262f", 3, 9);
  figure(x, { tone: "hero", hair: "quiff", outfit: OUTFIT, rim: WARM, x: 1080, y: 900, s: 0.55, flip: false,
    pose: { ...STAND, lean: 8, armR: [70, 2], armL: [40, 20] }, face: { eyes: "dot", mouth: "smile", look: 0.5 } });
  // tick and cross
  const tick = (cx, cy) => { const go = (c, w) => { x.save(); x.strokeStyle = c; x.lineWidth = w; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - 60, cy); x.lineTo(cx - 15, cy + 48); x.lineTo(cx + 70, cy - 58); x.stroke(); x.restore(); }; go("#000", 44); go("#2fc46b", 26); };
  const cross = (cx, cy) => { const go = (c, w) => { x.save(); x.strokeStyle = c; x.lineWidth = w; x.lineCap = "round"; x.beginPath(); x.moveTo(cx - 55, cy - 55); x.lineTo(cx + 55, cy + 55); x.moveTo(cx + 55, cy - 55); x.lineTo(cx - 55, cy + 55); x.stroke(); x.restore(); }; go("#000", 44); go("#e3262f", 26); };
  tick(560, 560); cross(1560, 560);
  bigWord(x, "SAME WAG?", 70, 230, 210, "#ffffff", 0.86);
  x.save(); x.font = `800 200px "Open Sans"`; const nw = x.measureText("NOT HAPPY..").width * 0.84; x.restore();
  bigWord(x, "NOT HAPPY..", 1860 - nw, 440, 200, "#e3262f", 0.84);
  dtArrow(x, 1330, 1000, 1245, 735, 0.3, 24);
};

const V31 = (x) => {
  // SAME?.. / YES. — "Mirror match": a tall gold mirror on black; the owner stands at its left, hand on hip, head tilted;
  // in the glass the tan dog sits facing them with the same head tilt. The red arrow from YES. to the dog's tilted head.
  darkGround(x, 31);
  warmPool(x, 1260, 760, 700);
  x.save(); x.strokeStyle = "rgba(239,228,204,0.22)"; x.lineWidth = 3; x.beginPath(); x.moveTo(560, 920); x.lineTo(1700, 920); x.stroke(); x.restore();
  const mx = 1400, my = 560, w = 420, h = 640;
  rect(x, mx - w / 2 - 30, my - h / 2 - 30, w + 60, h + 60, "#d9b24a", 36);
  rect(x, mx - w / 2 - 12, my - h / 2 - 12, w + 24, h + 24, "#8a6a1e", 24);
  x.save(); const g = x.createLinearGradient(mx - w / 2, my - h / 2, mx + w / 2, my + h / 2); g.addColorStop(0, "#41557f"); g.addColorStop(1, "#1f2b47"); x.fillStyle = g; x.fillRect(mx - w / 2, my - h / 2, w, h);
  x.beginPath(); x.rect(mx - w / 2, my - h / 2, w, h); x.clip();
  x.globalAlpha = 0.14; x.fillStyle = "#fff"; x.beginPath(); x.moveTo(mx - w / 2 + 60, my - h / 2); x.lineTo(mx - w / 2 + 170, my - h / 2); x.lineTo(mx - w / 2, my - h / 2 + 210); x.lineTo(mx - w / 2, my - h / 2 + 100); x.closePath(); x.fill(); x.globalAlpha = 1;
  dog(x, { x: mx + 40, y: my + h / 2 - 30, s: 0.95, sit: 1, flip: true, eyes: "happy", mouth: "pant", ear: 0.5, head: 12, look: 0.1, tail: 30, rim: WARM });
  x.restore();
  figure(x, { tone: "hero", hair: "quiff", outfit: OUTFIT, rim: WARM, x: 960, y: 920, s: 0.7, flip: false,
    pose: { ...STAND, tilt: 9 }, face: { eyes: "dot", mouth: "smile", look: 0.2 } });
  bigWord(x, "SAME?..", 52, 300, 260, "#ffffff", 0.84);
  bigWord(x, "YES.", 52, 590, 300, "#e3262f", 0.9);
  dtArrow(x, 590, 470, 1235, 520, -0.26, 26);
};

const V32 = (x) => {
  // NOT THE / HEAD. — "The head pat": the owner (right, facing left) reaches a flat hand down toward the tan dog's head; the
  // dog leans away, ears back, eyes shut, head turned down. A red STOP pill between the hand and the head.
  darkGround(x, 32);
  warmPool(x, 1150, 760, 720);
  x.save(); x.strokeStyle = "rgba(239,228,204,0.22)"; x.lineWidth = 3; x.beginPath(); x.moveTo(560, 905); x.lineTo(1800, 905); x.stroke(); x.restore();
  dog(x, { x: 960, y: 905, s: 1.3, flip: false, eyes: "closed", ear: 0.0, head: 34, look: 0.8, tail: -14, rim: WARM, spin: -5 });
  figure(x, { tone: "hero", hair: "quiff", outfit: OUTFIT, rim: WARM, x: 1460, y: 905, s: 0.95, flip: true,
    pose: { ...STAND, armR: [78, 52], armL: [-10, -6], lean: 10 }, face: { eyes: "dot", mouth: "smile", look: 0.4 } });
  x.save(); x.translate(1290, 200); x.rotate(-0.06);
  x.fillStyle = "#e3262f"; x.beginPath(); x.roundRect(-150, -62, 300, 124, 40); x.fill();
  x.font = '800 96px "Open Sans"'; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#fff"; x.fillText("STOP", 0, 6); x.restore();
  bigWord(x, "NOT THE", 52, 290, 250, "#ffffff", 0.84);
  bigWord(x, "HEAD.", 52, 560, 290, "#e3262f", 0.9);
  dtArrow(x, 880, 560, 1030, 470, -0.35, 26);
};

const V33 = (x) => {
  // THEY KNOW. / HOW? — "The chin on the knee": the owner sits hunched on a low step in a warm lamp pool, one light-blue tear;
  // the tan dog sits close, chin resting on the owner's knee, looking up. The red arrow from HOW? to the dog's face.
  darkGround(x, 33);
  warmPool(x, 1300, 700, 680);
  x.save(); x.strokeStyle = "rgba(239,228,204,0.22)"; x.lineWidth = 3; x.beginPath(); x.moveTo(560, 905); x.lineTo(1800, 905); x.stroke(); x.restore();
  x.fillStyle = "#5a4330"; x.fillRect(1380, 735, 260, 170);
  figure(x, { tone: "hero", hair: "quiff", outfit: OUTFIT, rim: WARM, x: 1480, y: 900, s: 0.9, flip: true,
    pose: { ...STAND, bob: 105, lean: 14, tilt: 10, legL: [82, 86], legR: [78, 82], armR: [40, 60], armL: [30, 70] }, face: { eyes: "dot", mouth: "smile", look: 0.6 } });
  dog(x, { x: 990, y: 905, s: 1.25, sit: 1, flip: false, eyes: "wide", ear: 0.3, look: -0.6, head: -16, tail: 20, rim: WARM });
  bigWord(x, "THEY", 52, 290, 250, "#ffffff", 0.84);
  bigWord(x, "KNOW.", 52, 540, 250, "#ffffff", 0.84);
  bigWord(x, "HOW?", 60, 760, 190, "#e3262f", 0.9);
  x.save(); x.fillStyle = "#8fd0ff"; x.shadowColor = "rgba(143,208,255,0.8)"; x.shadowBlur = 14; x.beginPath(); x.moveTo(1392, 510); x.quadraticCurveTo(1378, 536, 1384, 548); x.arc(1392, 544, 9, Math.PI, 0, true); x.quadraticCurveTo(1406, 536, 1392, 510); x.fill(); x.restore();
  dtArrow(x, 560, 700, 980, 640, -0.25, 24);
};

const V34 = (x) => {
  // NOT JUST / OLD. + DON'T IGNORE pill — "Facing the wall": a dark night room; a cold-blue moonlight pool on a corner where the
  // tan dog stands nose to the wall, head low, tail down. The owner in a warm lit doorway on the left, hand on the frame,
  // looking at the dog. The red dashed arrow from the words to the dog. Bottom-right corner left clear.
  darkGround(x, 34);
  // the corner: two walls meeting at x 1560
  x.save(); x.fillStyle = "rgba(70,92,140,0.18)"; x.beginPath(); x.moveTo(1000, 905); x.lineTo(1560, 860); x.lineTo(1560, 120); x.lineTo(1000, 60); x.closePath(); x.fill();
  x.fillStyle = "rgba(40,55,90,0.22)"; x.beginPath(); x.moveTo(1560, 860); x.lineTo(1920, 905); x.lineTo(1920, 60); x.lineTo(1560, 120); x.closePath(); x.fill();
  x.strokeStyle = "rgba(170,200,255,0.35)"; x.lineWidth = 4; x.beginPath(); x.moveTo(1560, 120); x.lineTo(1560, 860); x.stroke(); x.restore();
  // moonlight pool
  x.save(); const g = x.createRadialGradient(1480, 760, 20, 1480, 760, 520); g.addColorStop(0, "rgba(140,185,255,0.42)"); g.addColorStop(1, "rgba(140,185,255,0)"); x.fillStyle = g; x.fillRect(900, 200, 1020, 880); x.restore();
  x.save(); x.strokeStyle = "rgba(200,220,255,0.25)"; x.lineWidth = 3; x.beginPath(); x.moveTo(560, 905); x.lineTo(1560, 860); x.lineTo(1920, 905); x.stroke(); x.restore();
  // lit doorway on the left
  x.save(); x.shadowColor = "rgba(255,190,110,0.7)"; x.shadowBlur = 60; x.fillStyle = "#e9b26a"; x.fillRect(640, 430, 250, 475); x.restore();
  x.fillStyle = "#3a2a1c"; x.fillRect(624, 414, 16, 491); x.fillRect(890, 414, 16, 491); x.fillRect(624, 414, 282, 16);
  figure(x, { tone: "hero", hair: "quiff", outfit: OUTFIT, rim: WARM, x: 790, y: 905, s: 0.62, flip: false,
    pose: { ...STAND, lean: 4 }, face: { eyes: "dot", mouth: "smile", look: 0.6 } });
  dog(x, { x: 1270, y: 880, s: 1.05, flip: false, eyes: "dot", ear: 0.0, head: 34, look: 0.9, tail: -34, rim: "#8fb8ff" });
  bigWord(x, "NOT JUST", 52, 250, 210, "#ffffff", 0.84);
  bigWord(x, "OLD.", 52, 470, 230, "#ffffff", 0.9);
  x.save(); x.translate(52, 560); x.fillStyle = "#e3262f"; x.beginPath(); x.roundRect(0, 0, 610, 110, 36); x.fill();
  x.font = '800 74px "Open Sans"'; x.textBaseline = "middle"; x.fillStyle = "#fff"; x.fillText("DON'T IGNORE", 26, 60); x.restore();
  x.save(); x.setLineDash([26, 18]); dtArrow(x, 560, 330, 1150, 600, -0.28, 22); x.restore();
};

const ALL = [V1, V2, V3, V4, V5, V6, V7, V8, V9, V10, V11, V12, V13, V14, V15, V16, V17, V18, V19, V20, V21, V22, V23, V24, V25, V26, V27, V28, V29, V30, V31, V32, V33, V34];
export const draw = (x, t, frame) => {
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.clearRect(0, 0, 1920, 1080);
  ALL[frame % ALL.length](x);
};
