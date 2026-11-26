# B-roll over the user's own voiceover

The usual job: the user hands you a finished voiceover (an MP3 or WAV, often an ElevenLabs download) on any topic,
and wants **a picture for every line, cut to their words**, in the Stickman Explainer look. Mostly animation, with a
real photo where a real person, place or discovery is named. Their voice is never changed. The worked example is
`src/examples/antarctica.js` ("Antarctica", 47.6 s, 16 shots, 3 photos): read it before your first B-roll video.

## 0 · Before anything
- Run the doctor (CLAUDE.md). Read STYLE.md (the user's notes first), SOUND.md and this file.
- **Copy the voiceover untouched** to `projects/<slug>/audio/` (check the hash matches the original), and convert it:
  `ffmpeg -i <file> -ar 48000 -ac 1 public/videos/<slug>/voice.wav`. Measure its length with ffprobe.
- **Ask ONE question before building**: *"Do you want the MP4 with your voiceover and the sound effects mixed in
  (mastered to −14 LUFS), or picture-only B-roll plus a separate effects track for your own edit? Either way your
  voiceover stays untouched."*
  - Mixed: `node tools/render.mjs <Name>` (the default).
  - Picture-only: render as usual, then deliver a silent copy
    (`ffmpeg -i out/<Name>/<Name>.mp4 -an -c:v copy out/<Name>/<Name>.picture.mp4`) and `out/<Name>/<Name>.sfx.wav`
    (the effects alone, at the right level against the voice, starting at 0.0 s like the voice).
- No music unless they ask.

## 1 · Transcribe (the word times drive the edit)
`node tools/transcribe.mjs public/videos/<slug>/voice.wav <slug> --language en` → `projects/<slug>/words.json`.
- **The first run downloads a speech model (about 1.6 GB).** Ask before that run, in one line.
- On Windows with an NVIDIA card but no CUDA libraries it falls back to the CPU by itself (slower, still fine).
- Names are often misheard ("Stehlin" → "Stelen"): spell them right in the picture; the transcript stays verbatim.
- Write the verbatim script into PLAN.md.

## 2 · Fact-check the voiceover
Every claim the picture will echo gets a row in PLAN.md's facts table (claim · as spoken · source · status), with a
real source you read (papers, museum or agency pages, encyclopedias citing papers).
- ✓ supported → you may echo it in a label.
- ⚠ debated or unverifiable → **don't change the voiceover**; tell the user in one line, and keep that shot free of
  numbers or strong claims (a picture that echoes the words, no magnitude bars or invented figures).
- Only numbers that are spoken appear on screen, exactly as spoken.

## 3 · The beat sheet (get it approved before building)
One spoken line = one picture. A long sentence splits at its clauses (every 2–4 s), a short phrase can share a shot
with the next. Each shot starts on **the frame before its line's first word** (`Math.floor(t * 24) / 24` from
words.json). Show the user a table: **# · time · line · picture**, and mark which shots are real photos.

Picture ideas that worked (Antarctica):
| Line is about… | Picture |
|---|---|
| a time ("in the early 20th century") | a period set (a lamp-lit museum storeroom) + a pill with the words |
| a real person, named | their **photo** as a framed print on a dark wall (`framedPrint`), pills: role, then name |
| what that person did | a **faceless figure** in a coat and bowler doing it (`scholar`), seen from behind or side-on |
| a real object or discovery | its **photo** full bleed with a slow drift and a moving lamp (`fullBleed` + `lampSweep`) |
| "a point in the record", a boundary | rock layers with fossils; a gold line draws along one boundary on the word |
| a region, "vanished", "replaced" | a flat map (`flatMap`); silhouettes blink out on the word; newcomers travel an arc |
| "the tip of something enormous" | the big move of the act: an iceberg tip, then the camera dives to reveal the berg |
| "the entire planet" | a spinning globe (`globe`) with markers popping where it happened (`globeMarker`) |
| a change of state ("greenhouse → ice house") | the globe flips like a coin (scaleX through 0) and comes up changed; a thermometer |
| "buried under ice", growth, filling | a cross-section that fills up layer by layer |
| "still there today" | a **real photo** of it today, full bleed, slow push, pill TODAY |
| "you" (the viewer) | the hoodie hero in a room (couch, phone), thought bubbles: what they know vs "?" |
| "since the end of the dinosaurs" | a timeline ruler (no numbers): a gold post for this event, a falling T. rex for the old one |
| "nearly taking out our ancestors… us" | a family tree pruned by a cold line to a few branches; climb the gold one to the hero |

## 4 · Real photos (only where they help; mostly animation)
1. **Search** public-domain and openly licensed sources: Wikimedia Commons (check each file page), NASA, USGS, NOAA,
   the Library of Congress, museum and university libraries that state public domain or CC. Prefer public domain;
   CC BY / CC BY-SA are fine with credit. **Never** use an image without a clear licence, a stock photo, or a
   screenshot of someone's video.
2. **Ask before each download**, naming: the file, the source page, the author, the licence, and the size. Wait for a
   yes. Put the originals in `projects/<slug>/photos-original/` and check each file's size matches the source page.
3. **Look at each photo** before using it (scans often include colour charts or borders: crop them with ffmpeg).
   Save web-sized copies (≤ 2200 px) in `public/videos/<slug>/photos/` and list them in the video's `PHOTOS`.
4. **Credit**: a row in PLAN.md's "Image credits" table, a small line in the letterbox bar during the shot
   (`credit()` after `finish()`), and, for CC BY / BY-SA, a line for the user's video description
   ("<title>, photo by <author>, CC BY-SA 3.0, https://creativecommons.org/licenses/by-sa/3.0/, cropped").
5. **Treatments**: a portrait → `framedPrint` + a slow push; an object → `fullBleed` with a drifting 2:1 window on the
   subject + `lampSweep`; a place → `fullBleed` + a slow push + a pill. A tall photo in a 2:1 frame needs a crop
   window on its subject (a whole tall photo at full width shows mostly background).

## 5 · Build, check, sound, export
- `node tools/new-video.mjs <slug> --seconds <voice length + 0.5> --title "<Title>"`; set
  `voice: "videos/<slug>/voice.wav"` in the `.tsx`; put the beat sheet in `S` and in PLAN.md.
- Build each shot (SKILL.md → step 5), importing devices from `src/stickman/broll.js`. Give every held shot life
  (a push, drifting dust, a bob).
- **Stills, rounds of fixes**: `node tools/stills.mjs <Name> out/<slug>/stills-N <times…> --sheet`, a fresh folder
  each round. Check every shot at its key moment; crop labels near the frame edge at the end of a pan.
- **Sound**: marimba tags on pills (−9 to −11 dB), soft foley for actions, beds cut at the next shot (`d`), one
  `swell → boom` (−9 dB, cut after ~3 s) for the act's big reveal, `signal` on the last word. Hits in the pauses.
- Show the user the **stills sheet** (one frame per shot) and a beat summary. **Export only after their go**:
  `node tools/render.mjs <Name>`, then `node tools/qc.mjs <Name>`. Write the QC into PLAN.md.
- Deliver absolute paths, the measured loudness (−14 LUFS, true peak ≤ −1.5 dBTP), the voice clarity, the credits to
  paste into the description, any ⚠ claims, and say that nobody has listened yet. The mix only applies one static
  gain (+ a limiter if a peak needs it) to the whole track: the voice's words and timing are untouched.

## What we learned (don't relearn it)
- **QC misses cuts between look-alike shots** (map → map, globe → globe, dark void → dark void): that's fine, they're
  in the shot table.
- **Faces**: "puzzled" = `eyes: "wide", mouth: "o"` with no brows (`brows: "worried"` reads as angry at small sizes).
- **Arms**: one hand holds a phone (`holdR` + `armIK` with bend −1), the other rests (`armL: [-14, 70]`); two IK arms
  to one prop cross into a knot.
- **A fallen silhouette**: rotate 180° and lift it by its height so it lies on its back, legs up (a 90° turn about the
  feet sinks it through the floor).
- **Long sentences**: the voice may run 5 s on one clause; split the picture at commas so nothing holds > 3.5 s.
- **Windows**: the tools keep uv's Python inside the kit folder (`.uv/`) because the Claude desktop app redirects
  AppData; render and keep stills inside the kit folder (`out/`), never in a temp folder under AppData. Edit files with
  your file tools, not PowerShell's `Get-Content`/`Set-Content` (Windows PowerShell reads UTF-8 as ANSI and turns
  `·` `—` `→` into `Â·` `â€”`), and write JSON without a BOM.
