import React from "react";
import { Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";

export type SfxName = "pop" | "whoosh" | "thud" | "ding";

/** Play a sound effect from public/sfx at a given frame. */
export const Sfx: React.FC<{ name: SfxName; at: number; volume?: number }> = ({
  name,
  at,
  volume = 0.7,
}) => (
  <Sequence from={at} durationInFrames={30} name={`SFX: ${name}`} layout="none">
    <Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} />
  </Sequence>
);
