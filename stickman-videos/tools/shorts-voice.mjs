#!/usr/bin/env node
// shorts-voice.mjs — cut each Short's voice from its video's untouched voiceover (a straight copy of the window,
// with 10 ms edge fades against clicks; nothing else is changed): public/shorts/<id>.voice.wav
import { spawnSync } from "child_process";
import fs from "fs";
import path from "path";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const { SHORTS } = await import(path.join(ROOT, "src/videos/shorts/shorts.js"));
fs.mkdirSync(path.join(ROOT, "public/shorts"), { recursive: true });
for (const s of SHORTS) {
  const out = path.join(ROOT, "public/shorts", `${s.id}.voice.wav`);
  const d = s.s1 - s.s0;
  const r = spawnSync("ffmpeg", ["-v", "error", "-y", "-ss", String(s.s0), "-t", d.toFixed(3), "-i", path.join(ROOT, "public/videos", s.slug, "voice.wav"),
    "-af", `afade=t=in:d=0.01,afade=t=out:st=${(d - 0.01).toFixed(3)}:d=0.01`, "-c:a", "pcm_s16le", out], { stdio: "inherit" });
  if (r.status) process.exit(r.status);
  console.log(`${s.id}  ${d.toFixed(2)} s  → ${out}`);
}
