# How these videos are made: the setup and the process

**The picture and the sound are both written as code**, rendered on your computer, and checked by measurement before
anyone sees them. There's no video editor, no stock footage and no downloaded sound effects. The AI (Claude) writes
the drawing code and the sound code, and checks facts. It can't watch or hear video, so it checks everything as still
images and numbers. You watch and listen to the result.

## The style
| | **Stickman Explainer** |
|---|---|
| Story | your own voiceover on any topic (B-roll for every line), or a "what if…" script written with you |
| Look | flat vector figures, a hoodie hero, rim light, a 2:1 letterbox; real photos where a real person, place or discovery is named |
| Edit | a cut on every spoken line; label pills on the words; one big camera move per act |
| Sound | your voice + crisp UI and foley effects (music only if you ask) |
| Frame | 1920×1080, 24 fps |
| Drawing kit | `src/stickman/kit.js` (figures, sets, data scenes) + `src/stickman/broll.js` (photos, pills, maps, globe) |
| Worked examples | `src/examples/antarctica.js` (B-roll over a voiceover with real photos) · `src/examples/fly.js` ("What If You Could Fly?") |

## The setup (what each tool does)
```
 your voiceover ──► word times (whisper) ──► beat sheet (time · line · picture) ──► drawing code (Canvas 2D kit) ──┐
        │                                                                                                         ├─► Remotion renders every frame ─► ffmpeg ─► MP4
        └──► the voice, untouched ─► mix with code-made effects ─► master to −14 LUFS ───────────────────────────┘
```

| Piece | What it is | Why |
|---|---|---|
| **Node.js** | runs Remotion and the kit's tools (`tools/*.mjs`) | |
| **Remotion 4** (React) | the frame engine: one composition per video, renders every frame in its own headless Chrome and encodes H.264 | deterministic (frame N always looks the same), scriptable, previewable (`npm run studio`) |
| **The drawing kit** (plain JS, Canvas 2D) | functions like `figure()`, `layer()`, `pill()`, `globe()`, `fullBleed()`, each drawing onto a canvas for a time `t` | fast to render, and every shot is a plain function of time: easy to read and change |
| **A video** = `src/videos/<slug>/` | `<Name>.tsx` (fonts, photos, the canvas, voice, cues) plus `<slug>.js` (the shots and the shot table) | one table holds every time, and the picture and the sound both read it |
| **uv + Python** (numpy, scipy) | synthesises every sound effect (`tools/sfx/build_stickman.py`), and original music when you ask | no licences, designed to the frame, rebuilt in seconds |
| **whisper** (faster-whisper / mlx-whisper, via uv) | word-by-word timings of your voiceover (`tools/transcribe.mjs`); a one-time 1.6 GB model download | every cut lands on its spoken line |
| **`tools/sfx/mix.py`** | lays the voice, the effects and any music, then masters to −14 LUFS integrated with a true peak of −1.5 dBTP or lower (one gain for the whole track) | YouTube's loudness target; no clipping; your voice isn't otherwise touched |
| **ffmpeg / ffprobe** | encodes, muxes audio and video, and measures (loudness, black and freeze detection, cuts, contact sheets) | the QC is measurement, not opinion |
| **`tools/doctor.mjs`** | checks all of the above at the start of every project and prints the install command for anything missing | nothing starts on a broken machine |

## The process (voiceover → MP4)
1. **Tool check.** `node tools/doctor.mjs`. If anything is missing, the AI asks you to install it, with the exact
   command, and waits until the doctor says ready.
2. **Your voiceover.** Copied untouched. One question: the MP4 with your voice and effects mixed in, or picture-only
   B-roll plus an effects track for your own edit.
3. **Word times.** whisper times every word (it asks before the first model download).
4. **Facts.** Every claim the picture echoes is checked against real sources; anything shaky is flagged to you, and
   your words are never changed.
5. **Beat sheet.** A table of time · line · picture, including which shots are real photos. You approve it.
6. **Photos** (where they help). Public-domain or openly licensed (Wikimedia Commons, NASA, …). The AI asks before each
   download (file, source, size, licence) and credits each one.
7. **Animate in code.** Each shot is a function of time `t`. Motion comes from small helpers: `ramp` (eased 0→1),
   `track` (keyframes), inverse kinematics for arms and legs, a camera with depth of field.
8. **Check with stills.** `node tools/stills.mjs` renders chosen frames. The AI looks at them, fixes and repeats.
   You see a stills sheet (one frame per shot) before the export.
9. **Sound.** Effects from the library, each placed on its visual beat, mostly in the pauses of your voice.
10. **Render** after your go: `node tools/render.mjs <Name>` (a syntax check, the cues, the mix and master, every
    frame, the audio, the loudness, a contact sheet).
11. **QC.** `node tools/qc.mjs <Name>`: format, black and frozen stretches, cuts, loudness and true peak, voice
    clarity, and a dense contact sheet.
12. **Deliver.** Absolute paths, a beat summary, the measured loudness and the photo credits for your description.
    The AI says it hasn't listened; you should.

## Where things live
```
CLAUDE.md                 the AI's instructions: the style, the tool check, the guidelines, the rules
HOW-IT-WORKS.md           this file
.claude/skills/           stickman-explainer (SKILL.md + references/: STYLE · BROLL · SCRIPT · VOICE · SOUND) · original-music · kit-setup · style-note
src/stickman/             kit.js (the drawing kit) · broll.js (photos, pills, maps, globe, …)
src/examples/ · src/demos/  the worked examples · the 5-second setup demo
src/videos/<slug>/        your videos
public/sfx/stickman/      the code-made sound library (INDEX.md) · public/videos/<slug>/ (voice.wav, photos/) · public/music/<slug>/
tools/                    doctor · new-video · stills · render · qc · compare · transcribe · place-voice · check · sheet · build-sounds · unpack
tools/sfx/                sfxlib.py (ingredients, instruments) · build_stickman.py · mix · voice_clarity
projects/<slug>/          each video's PLAN.md (script, facts, beat sheet, credits, QC), your voiceover, words.json
out/<Name>/               the MP4, the mix, the effects alone, contact sheets, qc.json
```
