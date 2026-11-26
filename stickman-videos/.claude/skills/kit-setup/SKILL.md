---
name: kit-setup
description: Set up, check, repair or update the Stickman Explainer Kit — "set this up" in a freshly unpacked folder, finish an interrupted setup (kit.config.json missing), run the doctor and ask the user to install whatever is missing (Node.js, ffmpeg, uv, Remotion and its headless Chrome, the sound library), render the 5-second demo, rebuild the sounds, connect a voice tool, or update the kit from a newer STICKMAN-EXPLAINER-KIT.md. Use when the user says "set this up" / "finish the setup", the doctor shows ✗, or something "doesn't work".
---

# Kit setup & maintenance

## The tool check (start of every project; CLAUDE.md sends you here when the doctor shows ✗)
```bash
node tools/doctor.mjs
```
For each ✗, **ask the user to install it**. Use one message that names each missing item, says why it's needed, and
gives the exact command for their system (the doctor prints it; the table below has all of them). Then wait.

| Missing | Why | macOS | Windows | Linux | Who installs |
|---|---|---|---|---|---|
| Node.js 20+ LTS | runs Remotion and every tool | `brew install node` | `winget install OpenJS.NodeJS.LTS` | nodejs.org installer, or nvm | the user |
| ffmpeg (+ ffprobe) | encodes the MP4, mixes and measures the sound | `brew install ffmpeg` | `winget install Gyan.FFmpeg` | `sudo apt install ffmpeg` | the user |
| uv | runs the Python sound design and the word timings with no Python setup | `brew install uv` | `winget install astral-sh.uv` | `curl -LsSf https://astral.sh/uv/install.sh \| sh` | the user |
| Homebrew (macOS) | the `brew` commands above | https://brew.sh (asks for their password) | — | — | the user |
| Remotion (npm packages) | the video engine | `npm install` (in this folder) | same | same | you, after a yes |
| Remotion's headless Chrome | renders the frames | `npx remotion browser ensure` | same | same (+ `sudo apt install libnss3 libatk-bridge2.0-0 libgbm1` if Chrome won't start) | you, after a yes |
| Stickman Explainer sounds | the style's effects, made in code | `node tools/build-sounds.mjs` | same | same | you, after a yes |

- Windows: after a winget install, a **new terminal** is needed before the tool is found. If the session still
  can't find it, the user restarts the Claude app (it reads the new PATH on start).
- Never run an installer that needs the user's password. Give them the command.
- When they say it's done, run the doctor again. Continue only when it says **ready**.

### Known problems and their fixes
- **`uv` picks an old Python** (e.g. 3.6, and `mix.py` fails with a `capture_output` error): the kit ships a
  `.python-version` file with `3.12`, so uv fetches its own 3.12. Make sure that file is in the folder.
- **Windows + the Claude desktop app: uv fails with "Missing expected target directory for Python minor version
  link"** (or similar errors under `AppData\Local\Packages\Claude_…`). The app redirects writes under AppData, which
  breaks uv's managed-Python folder. The kit's tools already keep uv's Pythons in this folder (`tools/lib.mjs` sets
  `UV_PYTHON_INSTALL_DIR` to `.uv\python`). For a `uv` command you type yourself, set the same variable first, e.g.
  in PowerShell: `$env:UV_PYTHON_INSTALL_DIR = "$PWD\.uv\python"`. To make it permanent, write
  `.claude/settings.local.json` with `{"env":{"UV_PYTHON_INSTALL_DIR":"<this folder>\\.uv\\python"}}` (the absolute
  path, backslashes doubled) and restart the session.
- **Word timings fail with `cublas64_12.dll is not found`** (an NVIDIA card without the CUDA 12 libraries): the kit's
  `tools/fw_transcribe.py` already falls back to the CPU. If an older copy fails, update that file.
- **Remotion's Chrome won't start from a temp folder**: render and write stills inside this folder (`out/…`), never
  under `AppData\Local\Temp`.

## Finish the setup ("set this up" in the unpacked folder, or kit.config.json missing)
1. Say one line: "The setup isn't finished yet, so I'll complete it first."
2. Do the tool check above, until the doctor says ready (the `kit.config.json` row aside). Ask before `npm install`,
   `npx remotion browser ensure` ("Shall I install Remotion here? It downloads about 300 MB into this folder.") and
   the sound build.
3. Write `kit.config.json` from `kit.config.example.json`: `version` from `package.json`, `setupDate` today. Note how
   the user will bring voiceovers (their own files, e.g. from ElevenLabs, or a connected text-to-speech tool) in
   `voiceGeneration.notes`.
4. **Render the 5-second demo** (this proves everything works):
   ```bash
   node tools/stills.mjs DemoStickman out/setup-check/stickman 0.3s 1.5s 2.5s 4.7s --sheet
   node tools/render.mjs DemoStickman
   node tools/qc.mjs DemoStickman
   ```
   Look at the sheet: a hero in a red hoodie at a bedroom window at dawn, papers flying out as he leaves, then flying
   over rooftops, and a pigeon with a "?". The demo must QC at 5.00 s for audio and video and about −14 LUFS, with
   one planned cut at 1.75 s (window → rooftops).
5. Tell the user it's ready:
   - the demo's path (`out/DemoStickman/DemoStickman.mp4`), and **offer to open it** in their player (never play it
     yourself);
   - how to start: *"Drag your voiceover (MP3 or WAV) in and say: animate this as a Stickman Explainer"* — or *"Let's
     write a 45-second 'what if' script about …"*;
   - that the first voiceover needs a one-time download of the speech-timing model (about 1.6 GB), and you'll ask
     before it;
   - *"Say **save that** when a note should apply to every future video."*

## Connect a voice tool (optional; for scripts you write together)
Follow `.claude/skills/stickman-explainer/references/VOICE.md` §2:
1. Discover the text-to-speech tool and read its schema. List the voices and let the user pick (you can't listen).
2. Preflight the cost and ask before spending. Generate ONE short test line, then record what worked in
   `kit.config.json → voiceGeneration`.

If the tool isn't connected yet, the user adds it in Claude's connector settings and starts a new session. Never ask
for or handle their API keys.

## Rebuild the sounds
- `node tools/build-sounds.mjs` rebuilds the whole library and its `INDEX.md`.
- `node tools/build-sounds.mjs tag-d,boom` rebuilds just the named sounds.
- Sounds are deterministic (fixed seeds).

## Update the kit from a newer kit file
1. Back up: `src/Root.tsx`, `src/soundtracks.ts`, `STYLE.md` (it holds the user's notes), and any sounds the user
   added to `tools/sfx/build_stickman.py`.
2. Run `node tools/unpack.mjs "<new STICKMAN-EXPLAINER-KIT.md>" --force`. It overwrites the kit's own files. The
   user's videos are never in the kit file: `src/videos/`, `projects/`, `public/videos/`, `public/music/`,
   `tools/music/`, `tools/sfx/build_<slug>.py` and `kit.config.json`.
3. Merge the backups back in. Re-register the videos between the `@videos` markers, and restore the notes table and
   added sounds.
4. Run `npm install`, `node tools/build-sounds.mjs`, the doctor, and one demo still.
