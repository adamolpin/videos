// Shorts — the YouTube Shorts cut from the four dog videos (1080×1920, 24 fps). The picture is shorts.js; the voice
// is a straight cut of each video's untouched voiceover (public/shorts/<id>.voice.wav, made by
// tools/shorts-voice.mjs), plus the source's effect cues in that window.
import React from "react";
import { Audio, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/OpenSans";
// @ts-expect-error plain JS module (canvas kit)
import { SHORTS, makeDraw, cuesFor, FPS as F, WIDTH as WD, HEIGHT as HT } from "./shorts.js";
import { Cue, SfxTrack, Soundtrack } from "../../kit/sound";
import { CanvasStage } from "../../kit/stage";

loadFont("normal", { weights: ["600", "700", "800"], subsets: ["latin"] });
loadFont("italic", { weights: ["800"], subsets: ["latin"] });
const FONTS = ['600 20px "Open Sans"', '700 20px "Open Sans"', '800 20px "Open Sans"', 'italic 800 20px "Open Sans"'];

type Short = { id: string; seconds: number; voice: number };
export const FPS: number = F;
export const WIDTH: number = WD;
export const HEIGHT: number = HT;

export const LIST = (SHORTS as Short[]).map((sh) => {
  const cues = cuesFor(sh) as Cue<string>[];
  const draw = makeDraw(sh);
  const SOUND: Soundtrack = { voice: `shorts/${sh.id}.voice.wav`, master: true, seconds: sh.seconds, cues, sfxDir: "sfx/stickman" };
  const Component: React.FC = () => (
    <>
      <CanvasStage draw={draw} fonts={FONTS} />
      <Audio src={staticFile(SOUND.voice!)} />
      <SfxTrack cues={cues} dir="sfx/stickman" />
    </>
  );
  return { id: sh.id, frames: Math.round(sh.seconds * FPS), Component, SOUND };
});

export const SOUNDS: Record<string, Soundtrack> = Object.fromEntries(LIST.map((s) => [s.id, s.SOUND]));
