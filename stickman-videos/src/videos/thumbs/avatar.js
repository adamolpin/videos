// avatar.js — the channel's profile picture (800×800; YouTube shows it as a circle, so everything sits inside the
// middle ~80 %). The same stick dog as the videos. Frame 0, 1, 2 = three colour variants.
import { dog, WARM } from "../dog-leave-house/dog.js";

const V = [
  { a: "#f6c35c", b: "#e0892f", ring: "rgba(255,255,255,0.35)" }, // warm gold
  { a: "#2b3a55", b: "#121826", ring: "rgba(244,183,72,0.55)" }, // night blue
  { a: "#3fb0a6", b: "#1f6f69", ring: "rgba(255,255,255,0.35)" }, // teal
];
export const draw = (x, t, frame) => {
  const v = V[frame % V.length];
  x.setTransform(1, 0, 0, 1, 0, 0);
  const g = x.createRadialGradient(400, 360, 40, 400, 400, 560);
  g.addColorStop(0, v.a);
  g.addColorStop(1, v.b);
  x.fillStyle = g;
  x.fillRect(0, 0, 800, 800);
  x.beginPath();
  x.arc(400, 400, 330, 0, Math.PI * 2);
  x.lineWidth = 10;
  x.strokeStyle = v.ring;
  x.stroke();
  // floor shadow
  x.fillStyle = "rgba(0,0,0,0.18)";
  x.beginPath();
  x.ellipse(330, 632, 150, 18, 0, 0, Math.PI * 2);
  x.fill();
  dog(x, { x: 380, y: 630, s: 1.22, sit: 1, rim: WARM, tail: 52, head: 6, eyes: "happy", look: 0 });
};
