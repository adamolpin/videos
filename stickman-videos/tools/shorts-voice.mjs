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
  const src = path.join(ROOT, "public/videos", s.slug, "voice.wav");
  // the window, or two pieces around a cut, each with 10 ms edge fades, joined end to end
  const parts = s.cut ? [[s.s0, s.cut[0]], [s.cut[1], s.s1]] : [[s.s0, s.s1]];
  const d = parts.reduce((a, [p0, p1]) => a + p1 - p0, 0);
  const chains = parts.map(([p0, p1], k) => `[0:a]atrim=start=${p0}:end=${p1},asetpts=PTS-STARTPTS,afade=t=in:d=0.01,afade=t=out:st=${(p1 - p0 - 0.06).toFixed(3)}:d=0.06${k === parts.length - 1 && s.pad ? `,apad=pad_dur=${s.pad}` : ""}[p${k}]`);
  const fc = [...chains, `${parts.map((_, k) => `[p${k}]`).join("")}concat=n=${parts.length}:v=0:a=1[out]`].join(";");
  const r = spawnSync("ffmpeg", ["-v", "error", "-y", "-i", src, "-filter_complex", fc, "-map", "[out]", "-c:a", "pcm_s16le", out], { stdio: "inherit" });
  if (r.status) process.exit(r.status);
  console.log(`${s.id}  ${d.toFixed(2)} s  → ${out}`);
}
