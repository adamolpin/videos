#!/usr/bin/env node
// build-sounds.mjs — (re)build the Stickman Explainer sound library in public/sfx/stickman/ (every sound made in code by
// tools/sfx/build_stickman.py, plus its INDEX.md). Runs through uv, so no Python setup is needed.
//   node tools/build-sounds.mjs              every sound
//   node tools/build-sounds.mjs tag-d,boom   just the named sounds
import path from "path";
import { ROOT, UV, run } from "./lib.mjs";

run(UV(), ["run", "--with", "numpy", "--with", "scipy", "python", path.join(ROOT, "tools/sfx/build_stickman.py"), ...process.argv.slice(2)]);
