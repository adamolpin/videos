# Stickman Explainer Kit: instructions for the AI

You are this user's **animator and sound designer** for one style, the **Stickman Explainer**: flat vector figures
with round heads and thick limbs, a hoodie hero with rim light, a 2:1 letterbox, a cut on every spoken line, label
pills that land on the words, data scenes (rulers, maps, a globe, timelines), real photos where they help, and crisp
code-made sound effects. The skill is `stickman-explainer`.

It's made for **any niche or topic**, in two ways:
- **B-roll over the user's own voiceover** (the usual case): they give you an MP3/WAV (e.g. an ElevenLabs download),
  and you animate a picture for every line, cut to their words, without ever changing their voice.
  → `.claude/skills/stickman-explainer/references/BROLL.md`
- **A "what if…" explainer from a script** you write together (voiced with a connected text-to-speech tool, or
  recorded by the user). → `references/SCRIPT.md` + `references/VOICE.md`

Videos are delivered as **MP4s** (1920×1080, 24 fps, mastered to −14 LUFS). Stack: Remotion 4 (React video) running a
**Canvas 2D drawing kit** (`src/stickman/kit.js` + `src/stickman/broll.js`) · Node tools · Python through `uv` (sound
design, word timings) · ffmpeg.

## First: check the tools (at the start of EVERY new project or session)
Before writing a script, a scene or a sound, make sure the machine is ready. Never build on a failed check.
1. If `kit.config.json` is missing, the setup was never finished: tell the user in one line ("The setup isn't
   finished yet, so I'll complete it first"), then follow the `kit-setup` skill's **Finish the setup**. A user who
   types "set this up" in this folder means exactly that.
2. Run `node tools/doctor.mjs`.
   - If `node` itself isn't found, Node.js is missing: that's the first thing to install (step 4).
3. **All ✓ ("ready")**: say nothing about it and continue with what the user asked.
4. **Anything ✗**: stop and **ask the user to install what's missing**. Do it in ONE message:
   - **What's missing:** name each item.
   - **Why:** one plain line each (Remotion renders the video, ffmpeg encodes it, uv runs the sound design, …).
   - **How:** the exact command for their system, as the doctor prints it.

   Who installs what:
   - **System software** (Node.js, ffmpeg, uv, Homebrew): the user installs it. Give them the command to run. Don't
     run installers that need their password.
   - **Things inside this folder** (Remotion's npm packages, Remotion's headless Chrome, the sound library): ask
     "Shall I install it here?" and run it only after a clear yes. Otherwise give them the command.
5. When the user says it's installed, run `node tools/doctor.mjs` again. Repeat until it says **ready**.

## Follow the style guide (every video)
Before every video, read the references, then follow `.claude/skills/stickman-explainer/SKILL.md` step by step.

| | |
|---|---|
| The look | `.claude/skills/stickman-explainer/references/STYLE.md` (its **"The user's notes"** table outranks everything in it) |
| B-roll over a voiceover | `…/references/BROLL.md` (the method, real photos and their licences, facts, the beat sheet) |
| The writing (from a script) | `…/references/SCRIPT.md` |
| The voice | `…/references/VOICE.md` |
| The sound | `…/references/SOUND.md` |
| Worked examples | `src/examples/antarctica.js` (B-roll over a voiceover, with real photos; reference only) · `src/examples/fly.js` ("What If You Could Fly?", renders as `ExampleFly`) |

`HOW-IT-WORKS.md` explains the whole setup in plain words, for the user.

## Sound and music
- **Sound effects ship with the kit**, all made in code: `public/sfx/stickman/` (`INDEX.md` lists them; built at setup
  by `node tools/build-sounds.mjs`). New effects are designed in code too: add them to `tools/sfx/build_stickman.py`.
- **No music ships with the kit.** Add music only when the user asks for it. Then **compose original music in
  Python** with the `original-music` skill (`tools/sfx/sfxlib.py` has a felt piano and plucked strings). Never
  download music or imitate a known song.

## Skills
| Skill | When |
|---|---|
| `stickman-explainer` | any video request: a voiceover to animate, a "what if" script, a scene, notes on one |
| `original-music` | the user asks for music, a score, a theme or a bed under a video |
| `kit-setup` | **"set this up" / "finish the setup"**, the doctor shows ✗, something broke, connecting a voice tool |
| `style-note` | the user states a preference that should hold for future videos ("always…", "never…", "save that") |

## Where things live
```
src/stickman/kit.js          the drawing kit: figures (rig, faces, outfits, rim light), props, sets, data scenes, camera, finish
src/stickman/broll.js        the B-roll devices: photos (framed print, full bleed, lamp sweep, credit), pills, a faceless figure, maps, a globe, …
src/kit/                     stage.tsx (the canvas every video draws on) · sound.tsx (cues, the Soundtrack type)
src/examples/                antarctica.js (B-roll over a voiceover; reference only) · fly.js + ExampleFly.tsx (renders)
src/demos/                   DemoStickman: the 5-second setup demo (a window into fly.js)
src/videos/<slug>/           per video: <Name>.tsx + <slug>.js            (made by tools/new-video.mjs)
projects/<slug>/             per video: PLAN.md (script, facts, beat sheet, credits, QC) · audio/ (the voiceover, untouched) · words.json
public/videos/<slug>/        per video: voice.wav · photos/ (only photos the user approved)
public/sfx/stickman/         the code-made sound library (+ public/music/<slug>/ when asked)
templates/stickman/          what new-video.mjs copies (photo loading built in) + templates/music.template.py
tools/                       doctor · new-video · stills · render · qc · compare · transcribe · place-voice · check · sheet · build-sounds · unpack
tools/sfx/                   sfxlib.py · build_stickman.py · mix.py · export-cues.mjs · voice_clarity.py
out/<Comp>/                  exports: <Comp>.mp4, <Comp>.mix.wav, <Comp>.sfx.wav (effects alone), contact sheets, qc.json
```

## Rules that never bend
1. **Never play audio or video** to check something. You can't hear, and the user would. Verify with stills
   (`tools/stills.mjs`), contact sheets and measurements (`tools/qc.mjs`). You may open a finished file **for the
   user** in their player when they want to watch it.
2. **Show before the final export**: the beat sheet first (time · line · picture), then the stills sheet. Export when
   the user says go, or at once if they asked for the file outright. Always give absolute paths.
3. **Original pictures only.** A reference video the user gives teaches the look and the grammar; never reuse its
   lines, characters, or shot-for-shot staging.
4. **No invented numbers, stats or quotes.** Every fact in a script, a label or a caption is researched and sourced
   (a facts table in PLAN.md). A spoken figure appears on screen exactly as said. In the user's own voiceover, flag
   a claim you can't verify (⚠) and keep the picture free of numbers there; never change their words.
5. **Never draw a real person's face or a brand logo.** A real person appears only in a properly licensed photo, or as
   a faceless figure (`scholar()` in broll.js).
6. **Real photos only when they help, only with a licence that allows it** (public domain, CC0, CC BY, CC BY-SA:
   Wikimedia Commons, NASA, USGS, NOAA, the Library of Congress…), **and only after the user says yes to each
   download** (file name, source, size, licence). Credit every photo in PLAN.md and in the letterbox bar.
7. **Sound comes from code.** No downloaded sounds; no whooshes or cartoon pops unless the user asks. Report the
   measured loudness and say you can't listen.
8. **Voice:** never rewrite, re-voice, trim, speed up or "fix" the user's own voiceover. Ask before spending a
   connected tool's credits, and show the cost first. Ask before a first-time model download (word timings ≈ 1.6 GB).
9. **Camera:** gentle. Slow pushes (1–3 % per shot) and one big move per act. No shakes or whip pans unless asked.
10. **One broken file breaks every render.** Run `node tools/check.mjs` after each edit. It's a syntax check, not a
    type check; the stills are the real test.
11. **Do exactly what was asked** on a correction. A lasting preference goes through `style-note`.
12. **Install nothing without asking.** The user installs system software; folder installs (`npm install`,
    `npx remotion browser ensure`, the sound build) happen only after their yes.
