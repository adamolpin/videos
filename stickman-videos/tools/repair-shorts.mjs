#!/usr/bin/env node
// repair-shorts.mjs — find and replace mis-tiled frames in rendered Shorts (headless Chrome occasionally returns a
// frame whose top strip is tiled down the whole picture). Each bad frame is re-rendered on its own with renderStill,
// checked, and spliced back in; the audio is copied untouched. Then the whole file is scanned again.
//   node tools/repair-shorts.mjs ShortFol1 ShortFol2 ...
import { createRequire } from "module";
import fs from "fs";
import path from "path";
import { spawnSync } from "child_process";
import { ROOT } from "./lib.mjs";
const require = createRequire(path.join(ROOT, "package.json"));
const { bundle } = require("@remotion/bundler");
const { renderStill, selectComposition } = require("@remotion/renderer");
const scan = (file) => {
  const r = spawnSync("python3", [path.join(ROOT, "tools/tilescan.py"), "--json", file], { encoding: "utf8" });
  return JSON.parse(r.stdout.trim().split("\n").pop());
};
const ids = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.join(ROOT, "src/index.ts"), rootDir: ROOT, publicDir: path.join(ROOT, "public") });
process.on("exit", () => { try { fs.rmSync(serveUrl, { recursive: true, force: true }); } catch {} });
const be = process.env.REMOTION_BROWSER_EXECUTABLE || null;
for (const id of ids) {
  const mp4 = path.join(ROOT, "out", id, `${id}.mp4`);
  let bad = scan(mp4);
  if (!bad.length) { console.log(`${id}: clean`); continue; }
  const composition = await selectComposition({ serveUrl, id, browserExecutable: be });
  const dir = path.join(ROOT, "out", id, "repair");
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  for (const f of bad) {
    const png = path.join(dir, `f${f}.png`);
    for (let k = 0; k < 4; k++) {
      await renderStill({ serveUrl, composition, browserExecutable: be, frame: f, output: png, imageFormat: "png" });
      if (!scan(png).length) break;
      if (k === 3) throw new Error(`${id}: frame ${f} still bad after 4 tries`);
    }
  }
  // splice: overlay each re-rendered frame at its frame number
  const inputs = ["-i", mp4];
  bad.forEach((f) => inputs.push("-i", path.join(dir, `f${f}.png`)));
  let chain = "", last = "[0:v]";
  bad.forEach((f, j) => { const o = `[v${j}]`; chain += `${last}[${j + 1}:v]overlay=0:0:enable='eq(n\\,${f})'${o};`; last = o; });
  const tmp = path.join(dir, `${id}.fixed.mp4`);
  const r = spawnSync("ffmpeg", ["-v", "error", "-y", ...inputs, "-filter_complex", chain.slice(0, -1), "-map", last, "-map", "0:a", "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", tmp], { stdio: "inherit" });
  if (r.status) throw new Error(`${id}: ffmpeg failed`);
  const after = scan(tmp);
  if (after.length) throw new Error(`${id}: still bad after splice: ${after}`);
  fs.renameSync(tmp, mp4);
  console.log(`${id}: replaced frames ${bad.join(", ")} → clean`);
}
