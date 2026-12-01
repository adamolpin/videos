// banner.js — the channel banner (2560×1440). YouTube shows only the middle 1546×423 on every device (x 507–2053,
// y 508–931), so the dog, the owner and the words live there; the rest is atmosphere for TVs and wide screens.
import { STAND, figure, text } from "../../stickman/kit.js";
import { GOLD } from "../../stickman/broll.js";
import { dog, WARM, OUTFIT } from "../dog-leave-house/dog.js";

const rnd = (i) => ((Math.sin(i * 127.1) * 43758.5453) % 1 + 1) % 1;
export const draw = (x, t, frame) => {
  x.setTransform(1, 0, 0, 1, 0, 0);
  const g = x.createLinearGradient(0, 0, 0, 1440);
  g.addColorStop(0, "#151d2c");
  g.addColorStop(1, "#0b0f17");
  x.fillStyle = g;
  x.fillRect(0, 0, 2560, 1440);
  // a warm pool of light behind the pair
  const r = x.createRadialGradient(835, 740, 0, 835, 740, 620);
  r.addColorStop(0, "rgba(244,183,72,0.30)");
  r.addColorStop(1, "rgba(244,183,72,0)");
  x.fillStyle = r;
  x.fillRect(0, 0, 2560, 1440);
  // soft dots, like a night sky
  for (let i = 0; i < 140; i++) {
    const px = rnd(i) * 2560, py = rnd(i + 500) * 1440, s = 1.5 + rnd(i + 900) * 3;
    x.fillStyle = `rgba(255,236,200,${0.08 + rnd(i + 1300) * 0.22})`;
    x.beginPath();
    x.arc(px, py, s, 0, Math.PI * 2);
    x.fill();
  }
  // floor line
  const f = x.createLinearGradient(300, 0, 1500, 0);
  f.addColorStop(0, "rgba(255,217,166,0)");
  f.addColorStop(0.5, "rgba(255,217,166,0.45)");
  f.addColorStop(1, "rgba(255,217,166,0)");
  x.fillStyle = f;
  x.fillRect(400, 912, 1100, 4);
  // the owner and the dog, looking at each other
  figure(x, { x: 715, y: 912, s: 0.56, tone: "hero", hair: "quiff", outfit: OUTFIT, rim: WARM, pose: { ...STAND, armR: [62, 14] }, face: { brows: true, eyes: "dot", mouth: "smile" } });
  dog(x, { x: 903, y: 912, s: 0.76, sit: 1, flip: true, rim: WARM, tail: 50, head: 8, eyes: "happy" });
  // the words
  text(x, "WHAT YOUR DOG", 1075, 676, { size: 100, fill: "#ffffff", track: 0.02 });
  text(x, "REALLY THINKS", 1075, 790, { size: 100, fill: GOLD, track: 0.02 });
  x.fillStyle = "rgba(255,255,255,0.18)";
  x.fillRect(1079, 822, 640, 4);
  text(x, "THE SCIENCE OF YOUR DOG'S BRAIN, EXPLAINED", 1079, 872, { size: 32, weight: 700, fill: "#c9d1dc", track: 0.06 });
  if (frame === 1) {
    x.strokeStyle = "#ff3355";
    x.lineWidth = 3;
    x.strokeRect(507, 508, 1546, 423);
  }
};
