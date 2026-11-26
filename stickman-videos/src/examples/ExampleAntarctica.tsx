// ExampleAntarctica — the worked example's wrapper (REFERENCE ONLY, not registered: its voiceover and photos aren't
// shipped). It shows the cue list of a B-roll edit over a voiceover and the photo loading that every new video's .tsx
// now gets from templates/stickman/Video.template.tsx. The original: B-roll over the kit author's own voiceover.
// The picture is antarctica.js (drawn with src/stickman/kit.js) plus three real photos (public/videos/antarctica/photos/,
// credits in projects/antarctica/PLAN.md), loaded here before the first frame is drawn. The voice is the user's file,
// untouched. Effects from public/sfx/stickman/ (INDEX.md); no music.
import React, { useEffect, useState } from "react";
import { Audio, cancelRender, continueRender, delayRender, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/OpenSans";
// @ts-expect-error plain JS module (canvas kit)
import { draw, FPS as F, SECONDS as SEC, S, PHOTOS, IMG } from "./antarctica.js";
import { Cue, SfxTrack, Soundtrack } from "../kit/sound";
import { CanvasStage } from "../kit/stage";

loadFont("normal", { weights: ["600", "700", "800"], subsets: ["latin"] });
loadFont("italic", { weights: ["800"], subsets: ["latin"] });
const FONTS = ['600 20px "Open Sans"', '700 20px "Open Sans"', '800 20px "Open Sans"', 'italic 800 20px "Open Sans"'];

export const FPS: number = F;
export const SECONDS: number = SEC;
export const FRAMES = Math.round(SECONDS * FPS);
export const WIDTH = 1920;
export const HEIGHT = 1080;

// every cue sits on its visual beat (the shot table S); gains are relative to each sound's designed level.
// Hits sit in the voice's pauses where they can (projects/antarctica/words.json); the rest are kept low.
const CUES: Cue<string>[] = [
  { n: "tag-d", t: 0.56, g: -9 }, // EARLY 20TH CENTURY
  { n: "tag-fs", t: 2.31, g: -10 }, // SWISS PALEONTOLOGIST
  { n: "tag-a", t: 3.2, g: -9 }, // HANS GEORG STEHLIN
  { n: "papers", t: 4.7, g: -12 }, // the drawer slides out
  { n: "chip-seat", t: 5.42, g: -12 }, // … and stops
  { n: "swell", t: 5.62, g: -16 }, // into the fossil
  { n: "shimmer", t: 10.46, g: -10 }, // the gold line draws across the record
  { n: "tag-d", t: 11.06, g: -11 }, // FOSSIL RECORD
  { n: "tag-fs", t: 12.4, g: -10 }, // EUROPE
  { n: "ui", t: 13.8, g: -10 }, // the mammals blink out
  { n: "ui", t: 13.98, g: -12 },
  { n: "ui", t: 14.16, g: -14 },
  { n: "shimmer", t: 15.9, g: -12 }, // the arc from Asia draws
  { n: "tag-a", t: 17.52, g: -9 }, // ASIA
  { n: "wind", t: S.berg, g: -16, d: 3.3 }, // the polar sea
  { n: "tag-d", t: 21.17, g: -11 }, // THE TIP
  { n: "swell", t: 21.0, g: -14 }, // the dive …
  { n: "boom", t: 22.2, g: -9, d: 3.0 }, // … reveals the berg
  { n: "tag-fs", t: 23.69, g: -10 }, // EXTINCTION
  { n: "ping", t: 24.45, g: -16 }, // extinction markers
  { n: "ui", t: 25.2, g: -14 },
  { n: "tag-a", t: 29.42, g: -9 }, // GREENHOUSE
  { n: "thermo", t: 29.95, g: -10 }, // the flip, the mercury drops
  { n: "tag-d", t: 30.53, g: -10 }, // ICE HOUSE
  { n: "frost", t: 30.6, g: -10 },
  { n: "wind", t: S.buried, g: -16, d: 3.0 }, // snow falls on Antarctica
  { n: "tag-fs", t: 32.01, g: -10 }, // ANTARCTICA
  { n: "wind", t: S.today, g: -15, d: 1.6 }, // the real ice sheet
  { n: "tag-a", t: 35.19, g: -10 }, // TODAY
  { n: "screen-on", t: 35.62, g: -14 }, // the phone
  { n: "ui", t: 36.25, g: -13 }, // the dinosaur bubble
  { n: "ui", t: 37.85, g: -12 }, // the "?" bubble
  { n: "tag-d", t: 39.28, g: -10 }, // THIS EXTINCTION
  { n: "thud", t: 41.0, g: -15 }, // the asteroid
  { n: "tag-fs", t: 41.13, g: -11 }, // END OF THE DINOSAURS
  { n: "frost", t: 42.3, g: -13 }, // the cold sweeps up the tree
  { n: "tag-a", t: 43.27, g: -10 }, // OUR PRIMATE ANCESTORS
  { n: "signal", t: 46.42, g: -11 }, // us.
];

export const SOUND: Soundtrack = {
  voice: "videos/antarctica/voice.wav", // the user's voiceover, untouched (converted to 48 kHz WAV only)
  master: true,
  seconds: SECONDS,
  cues: CUES,
  sfxDir: "sfx/stickman",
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

export const Antarctica: React.FC = () => {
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
      <Audio src={staticFile(SOUND.voice!)} />
      <SfxTrack cues={CUES} dir="sfx/stickman" />
    </>
  );
};
