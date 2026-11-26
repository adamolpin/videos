import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import {
  Door,
  POSES,
  Pet,
  Room,
  Sfx,
  Stickman,
  ThoughtBubble,
  WordLabel,
  clamp,
  mixPose,
  walkBob,
  walkPose,
} from "./stickman";

// 5-second template demo: "What your pet actually thinks when you leave the house."
const WAVE_END = 42;
const WALK_START = 48;
const WALK_END = 98;
const DOOR_CLOSE = 102;
const THOUGHT = 112;

const Owner: React.FC = () => {
  const frame = useCurrentFrame();

  const walking = frame >= WALK_START && frame < WALK_END;
  const facing: 1 | -1 = frame < WALK_START - 3 ? -1 : 1;

  // Wave goodbye (hand wiggles), then turn and walk out the door
  const wave = { ...POSES.wave, armFront: [125, 40 + Math.sin(frame * 0.6) * 25] as [number, number] };
  const pose = walking
    ? walkPose(frame)
    : frame < WAVE_END
      ? mixPose(POSES.stand, wave, interpolate(frame, [0, 8], [0, 1], clamp))
      : POSES.stand;

  return (
    <Stickman
      x={interpolate(frame, [WALK_START, WALK_END], [1080, 1640], {
        ...clamp,
        easing: Easing.inOut(Easing.quad),
      })}
      facing={facing}
      pose={pose}
      expression="happy"
      hat="cap"
      bob={walking ? walkBob(frame) : 0}
      opacity={interpolate(frame, [WALK_END - 8, WALK_END], [1, 0], clamp)}
    />
  );
};

const Dog: React.FC = () => {
  const frame = useCurrentFrame();
  const sad = frame >= DOOR_CLOSE + 4;
  return (
    <Pet
      x={560}
      facing={1}
      kind="dog"
      expression={sad ? "sad" : "happy"}
      sit={1}
      tail={sad ? 30 : Math.sin(frame * 0.9) * 22}
      headTilt={interpolate(frame, [DOOR_CLOSE + 4, DOOR_CLOSE + 14], [0, 16], clamp)}
      scale={1.05}
    />
  );
};

const DoorProp: React.FC = () => {
  const frame = useCurrentFrame();
  const open = interpolate(
    frame,
    [WALK_START + 10, WALK_START + 22, WALK_END, DOOR_CLOSE],
    [0, 1, 1, 0],
    clamp,
  );
  return <Door x={1680} open={open} />;
};

export const StickmanDemo: React.FC = () => {
  return (
    <AbsoluteFill>
      <Room>
        <DoorProp />
        <Dog />
        <Owner />
        <ThoughtBubble x={420} y={420} toX={590} toY={600} appearAt={THOUGHT} width={260} height={170}>
          ?!
        </ThoughtBubble>
      </Room>

      <WordLabel
        words={[
          { text: "What", at: 4 },
          { text: "your", at: 11 },
          { text: "pet", at: 17 },
          { text: "ACTUALLY", at: 25, emphasis: true },
          { text: "THINKS", at: 35, emphasis: true },
          { text: "when", at: 48 },
          { text: "you", at: 54 },
          { text: "leave", at: 60 },
          { text: "the", at: 68 },
          { text: "house", at: 73 },
        ]}
      />

      <Sfx name="ding" at={25} volume={0.4} />
      <Sfx name="whoosh" at={WALK_START} volume={0.5} />
      <Sfx name="thud" at={DOOR_CLOSE} />
      <Sfx name="pop" at={THOUGHT} />
    </AbsoluteFill>
  );
};
