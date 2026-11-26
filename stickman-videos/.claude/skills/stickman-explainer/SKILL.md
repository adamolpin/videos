---
name: stickman-explainer
description: Make a Stickman Explainer video — flat vector figures with round heads and thick limbs, a hoodie hero with rim light, a 2:1 letterbox, a cut on every spoken line, label pills on the words, data scenes (rulers, maps, a globe, timelines), real photos where they help, crisp code-made sound effects — with the canvas kits src/stickman/kit.js + broll.js inside Remotion. Use for any video request in this kit: animate the user's own voiceover as B-roll on any topic ("here's my voiceover", "animate this MP3"), write a "what if" script and voice it, build a scene, notes on one, or a style test against a reference video.
---

# Make a Stickman Explainer

**Step 0, always: the tool check.** Run `node tools/doctor.mjs`. If anything is ✗, ask the user to install it (see
"First: check the tools" in CLAUDE.md) and continue only when it says ready.

Read first, every time:
- `references/STYLE.md`: frame, palette, type, characters, camera, data scenes. **Its "The user's notes" table
  outranks everything.**
- `references/BROLL.md`: **the user's own voiceover → B-roll** (the usual job): the one question, transcription,
  fact-checking, the beat sheet, real photos and their licences, what worked.
- `references/SCRIPT.md`: the "what if" formula, when you write the script together.
- `references/VOICE.md`: the user's file, or a connected text-to-speech tool; placing the takes; word timings.
- `references/SOUND.md`: the effects library, cue rules, voice clarity, the master.
- the worked examples:
  - `src/examples/antarctica.js`: **B-roll over a real voiceover** (47.6 s, 16 shots, 3 real photos: a portrait, a
    fossil, the ice sheet today; a museum storeroom, rock layers, maps, an iceberg dive, a globe that flips, a
    cross-section, the hero on a couch, a timeline, a family tree). Reference only (its voice and photos aren't
    shipped); its devices are in `src/stickman/broll.js`.
  - `src/examples/fly.js`: "What If You Could Fly?" (37.5 s, 12 shots): a top-down gridlock, an office, a launch from
    a window, rooftops, a map with a timer, a coworker beat, the gold title card, an altitude climb, frost, a radar
    insert. Renders as `ExampleFly`.

## The loop
1. **Words first.**
   - **(a) The user's voiceover:** follow BROLL.md §0–§3: copy it untouched, ask the one question (mixed MP4 or
     picture-only + effects track), transcribe (ask before the first model download), fact-check, and get the
     **beat sheet** (time · line · picture) approved.
   - **(b) A script:** write it with SCRIPT.md (one paragraph per act, second person, present tense, fragments;
     every number researched and sourced; a line → picture table). Get an OK, then voice it (VOICE.md §2: show the
     cost first) or let the user record it. Then transcribe as in (a).
2. **Place the voice.** `public/videos/<slug>/voice.wav` (48 kHz mono). Several takes:
   `node tools/place-voice.mjs public/videos/<slug>/voice.wav <take>@<seconds> …` (leave a gap for a title card).
3. **Scaffold.** `node tools/new-video.mjs <slug> --seconds <voice length + 0.5> --title "<Title>"`. It creates
   `src/videos/<slug>/<Name>.tsx` (fonts, photo loading, voice, cues) and `<slug>.js` (the shot table `S`, `PHOTOS`,
   starter shots), and registers both. Set `voice: "videos/<slug>/voice.wav"` in the `.tsx`.
4. **Shot table from the words.** One spoken line is one picture: each shot starts on the frame before its line's
   first word (words.json). Put the table in `S` and in `projects/<slug>/PLAN.md`.
5. **Real photos** (only where they help, only after the user's yes to each download: BROLL.md §4). Put them in
   `public/videos/<slug>/photos/`, list them in `PHOTOS`, credit them in PLAN.md and with `credit()`.
6. **Build** each shot as a function `(x, t)`:
   - **Layers:** `layer(x, { cam, blur, opacity }, fn)`, with background layers blurred 7–10 px.
   - **Figures:** `figure(x, { … })` (the hero for "you"; `scholar()` for a real person: never a drawn face).
   - **Labels:** `pill()` on the word it echoes.
   - **Finish:** `finish(x, frame, 0.55, 0.035)` on top; photo credits after it.

   Import devices from `broll.js`; copy staging ideas from the two examples (never their stories).
7. **Verify.**
   - Render stills into a fresh folder each round: `node tools/stills.mjs <Name> out/<slug>/stills-N <times…> --sheet`,
     or `auto --sheet`.
   - Check every shot at its start and its key moment. Crop faces and labels. Check that each on-screen number reads
     exactly as spoken, and that labels near the frame edge survive the end of a pan.
8. **Sound.** Add cues `{ n, t, g, d? }` from `public/sfx/stickman/INDEX.md` on their visual beats (SOUND.md).
   - New effect designs go into `tools/sfx/build_stickman.py` (`node tools/build-sounds.mjs <name>` rebuilds one).
   - **Music only if the user asks**, using the `original-music` skill.
9. **Show** the stills sheet (one frame per shot) and a beat summary. **Export after the user's go** with
   `node tools/render.mjs <Name>`. It mixes the voice and the effects (and music) to −14 LUFS with a true peak of
   −1.5 dBTP or lower, and also writes `<Name>.sfx.wav` (the effects alone).
10. **QC** with `node tools/qc.mjs <Name>`. It reports:
    - **Format:** streams and frames.
    - **Black stretches.**
    - **Freezes:** a held shot of 0.6 s or more needs a little life (sway, drift).
    - **Cuts:** compare them to the planned shot times (look-alike shots can go undetected).
    - **Loudness.**
    - **Voice clarity:** the voice over the effects and music, median ≥ 12 dB. Move effects into the gaps if it's
      lower.

    Write the results into PLAN.md.
11. **Deliver** absolute paths, the beat summary, the measured loudness, the photo credits for the description and
    any ⚠ claims. Say that nobody has listened to it yet.

## Kit cheat sheet
`src/stickman/kit.js`:
| Group | API |
|---|---|
| Constants | `W` `H` `BAR=62` (2:1 letterbox) `SANS` (Open Sans) `C` (palette: `ink crowd hoodie rimWarm rimCool eye navy navyDeep cream robot wood…`) |
| Time | `ramp(t,a,b,ease)` `track(t,[[t,v,ease]…])` `E` (eases) `wob(t,seed)` `rnd(i,seed)` `lerp` `clamp` |
| Draw | `rect` `circle` `ellipse` `poly` `line` `path(x,svgPath,fill,stroke,w)` `at(x,tx,ty,rot,sx,sy,fn)` `alpha(x,a,fn)` `text(x,str,X,Y,{size,weight,italic,align,track,fill,glow:[color,r1,r2,k],stroke,strokeWidth})` `glow` `linGrad` `radGrad` |
| Camera | `layer(x,{cam:{cx,cy,s,rot},blur,opacity},fn)` · `CAM0` · `finish(x,frame,vignette,grain)` |
| Figures | `figure(x,{x,y,s,pose,tone:"hero"\|…,face:{eyes:dot\|wide\|smug\|happy\|closed\|none,mouth:smile\|smirk\|grin\|flat\|o\|chatter\|none,look,up,brows,blink},rim:{color,width,dx,dy,glow},holdR,holdL,flip,outfit:{hoodie,dark,shade,strings},hood,build:"muscular",hair:"quiff"\|"bun",shoes,rot,flutter})` · `STAND` `walk(phase,stride)` `armIK(dx,dy,bend)` `joints` |
| Hands | `robotHand` `handAt` `holdHand` `watch` |
| Props | `phone` `bars` `battery` `steam` `mug` `plateToast` `tweezers` `chip` `screwTray` `car` |
| Sets | `desk` `elevatorHall` `garage` `kitchen` `tileCounter` `steelWall` `voidBg(x,tint)` |
| Data | `peopleBell` `bellCurve` `ruler` `valueLabel` `farAxis` (a normal curve on an axis: `iqX`/`curveY` map a value to x/y) |

`src/stickman/broll.js`:
| Group | API |
|---|---|
| Labels | `pill(x,str,px,py,k,{accent,size,fill,bg})` · accents `GOLD` `TEAL` `ICE` `RED` |
| Photos | `drawPhoto(x,img,sx,sy,sw,sh,dx,dy,dw,dh)` `fullBleed(x,img,sx,sy,sw)` (a 2:1 window) `lampSweep(x,k,from,to)` `framedPrint(x,img,iw,ih,cx,cy,fh)` `credit(x,str)` (after `finish`) |
| A real person | `scholar(x,{x,y,s,pose,look,rim,hat,outfit})` (faceless, period coat, bowler) `bowler` `COAT` |
| Light | `dust(x,t,cx,cy,w,h,n,seed)` `cone(x,lx,ly,bw,by,op)` `hangingLamp(x,lx,t,len)` `stars(x,t,n,seed)` |
| Props | `thermometer(x,px,py,level,color)` `bubble(x,bx,by,w,h,k,fn)` (thought bubble) `trex(x,tx,ty,s,color,rot)` |
| Geography | `flatMap(x,{lon,lat,k})` `flat(lon,lat,v)` · `globe(x,gx,gy,R,{lon,lat},{sea,land,ant,trees,seaIce,atmo})` `ortho` `globePoly` `globeMarker(x,t,lon,lat,tm,gx,gy,R,v)` · data `LAND` `EURASIA` `AFRICA` `NAMERICA` `SAMERICA` `ISLANDS` `ANTARCTICA` `CASPIAN` `fillPts` |

New props and sets go into `kit.js` (or `broll.js`) as flat shapes with one light idea each.

## What we learned (don't relearn it)
- **A held shot needs life:** a held shot of 0.6 s or more freezes. Add a sway, drifting clouds, dust or a push.
- **Arcs:** a high-jump arc reads only with a hip-pivot path (the body rotates about the hips), landing on the back,
  not upside-down.
- **Effects under the voice:** effects on top of words drop the voice clarity. Put hits in the pauses (words.json),
  and duck the music under speech.
- **B-roll lessons** (crops, faces, arms, fallen silhouettes, look-alike cuts, Windows): BROLL.md → "What we learned".
- **Speed:** a 40–50 s video renders in about a minute (a few minutes on an older PC), sound included.
