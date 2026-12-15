// DogSleepSpots — "7 Sleeping Spots That Reveal How Your Dog Really Feels (Never Ignore #1)", a Stickman Explainer (1920×1080, 24 fps, 2:1 letterbox). Scaffolded by tools/new-video.mjs.
// The picture is dog-sleep-spots.js (drawn with src/stickman/kit.js + broll.js), plus any real photos it lists in PHOTOS
// (files in public/videos/dog-sleep-spots/photos/, credits in projects/dog-sleep-spots/PLAN.md), decoded here before the first frame.
// The voice: set `voice` once the voiceover is placed (public/videos/dog-sleep-spots/voice.wav; references/VOICE.md). The
// user's own voiceover is never altered. Effects from public/sfx/stickman/ (INDEX.md); music only if the user asks.
import React, { useEffect, useState } from "react";
import { Audio, cancelRender, continueRender, delayRender, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/OpenSans";
// @ts-expect-error plain JS module (canvas kit)
import { draw, FPS as F, SECONDS as SEC, PHOTOS, IMG, CUES as SHOT_CUES } from "./dog-sleep-spots.js";
import { Cue, SfxTrack, Soundtrack } from "../../kit/sound";
import { CanvasStage } from "../../kit/stage";

loadFont("normal", { weights: ["600", "700", "800"], subsets: ["latin"] });
loadFont("italic", { weights: ["800"], subsets: ["latin"] });
const FONTS = ['600 20px "Open Sans"', '700 20px "Open Sans"', '800 20px "Open Sans"', 'italic 800 20px "Open Sans"'];

export const FPS: number = F;
export const SECONDS: number = SEC;
export const FRAMES = Math.round(SECONDS * FPS);
export const WIDTH = 1920;
export const HEIGHT = 1080;

// every cue sits on its visual beat (the shot table S); gains are relative to each sound's designed level.
// Hits go in the voice's pauses (words.json → pauses); a tag that lands on a word stays at −9 to −11 dB.
const CUES: Cue<string>[] = [
  ...(SHOT_CUES as Cue<string>[]),
];

export const SOUND: Soundtrack = {
  voice: "videos/dog-sleep-spots/voice.wav", // the Sollo (Bill) voiceover at 1.25x, untouched
  master: true, // without a voice, the effects are mastered to −14 LUFS on their own
  seconds: SECONDS,
  cues: CUES,
  sfxDir: "sfx/stickman",
  // music: { src: "public/music/dog-sleep-spots/score.wav", keys: [[0, -8], [SEC, -8]] },   ← only when the user asked for music
};

// the photos are drawn on the canvas, so they must be decoded before the first frame
const loadPhotos = () =>
  Promise.all(
    Object.entries(PHOTOS as Record<string, string>).map(
      ([key, src]) =>
        new Promise<void>((ok, fail) => {
          const im = new Image();
          im.onload = () => {
            (IMG as Record<string, HTMLImageElement>)[key] = im;
            ok();
          };
          im.onerror = () => fail(new Error(`could not load the photo ${src}`));
          im.src = staticFile(src);
        }),
    ),
  );

export const DogSleepSpots: React.FC = () => {
  const [handle] = useState(() => delayRender("photos for the canvas"));
  const [ready, setReady] = useState(false);
  useEffect(() => {
    loadPhotos()
      .then(() => setReady(true))
      .catch((e) => cancelRender(e));
  }, []);
  // released only after the stage has mounted (and taken its own hold for the fonts)
  useEffect(() => {
    if (ready) continueRender(handle);
  }, [ready, handle]);
  return (
    <>
      {ready ? <CanvasStage draw={draw} fonts={FONTS} /> : null}
      {SOUND.voice ? <Audio src={staticFile(SOUND.voice)} /> : null}
      <SfxTrack cues={CUES} dir="sfx/stickman" />
    </>
  );
};
