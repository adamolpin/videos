import React from "react";
import { THEME } from "./theme";

/**
 * Pose = limb angles in degrees. 0 = hanging straight down,
 * positive = rotated toward the direction the stickman faces.
 * Each limb is [upper, lower], where lower is relative to upper.
 */
export type Pose = {
  armFront: [number, number];
  armBack: [number, number];
  legFront: [number, number];
  legBack: [number, number];
  lean: number; // whole upper body, degrees forward
  headTilt: number; // degrees, positive = chin down/forward
};

export type Expression =
  | "neutral"
  | "happy"
  | "sad"
  | "surprised"
  | "worried"
  | "laugh"
  | "angry";

export const POSES: Record<string, Pose> = {
  stand: { armFront: [12, 8], armBack: [-12, -8], legFront: [8, 0], legBack: [-8, 0], lean: 0, headTilt: 0 },
  wave: { armFront: [125, 40], armBack: [-12, -8], legFront: [8, 0], legBack: [-8, 0], lean: -3, headTilt: -4 },
  point: { armFront: [88, 0], armBack: [-12, -8], legFront: [10, 0], legBack: [-8, 0], lean: 4, headTilt: 0 },
  think: { armFront: [30, 140], armBack: [-25, -95], legFront: [8, 0], legBack: [-8, 0], lean: 0, headTilt: -8 },
  shrug: { armFront: [60, 110], armBack: [-60, -110], legFront: [8, 0], legBack: [-8, 0], lean: 0, headTilt: 6 },
  cheer: { armFront: [160, 10], armBack: [-160, -10], legFront: [14, 0], legBack: [-14, 0], lean: -4, headTilt: -10 },
  sad: { armFront: [4, 0], armBack: [-4, 0], legFront: [5, 0], legBack: [-5, 0], lean: 10, headTilt: 18 },
  facepalm: { armFront: [40, 140], armBack: [-12, -8], legFront: [8, 0], legBack: [-8, 0], lean: 8, headTilt: 14 },
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Blend two poses. t = 0 -> a, t = 1 -> b. */
export const mixPose = (a: Pose, b: Pose, t: number): Pose => ({
  armFront: [lerp(a.armFront[0], b.armFront[0], t), lerp(a.armFront[1], b.armFront[1], t)],
  armBack: [lerp(a.armBack[0], b.armBack[0], t), lerp(a.armBack[1], b.armBack[1], t)],
  legFront: [lerp(a.legFront[0], b.legFront[0], t), lerp(a.legFront[1], b.legFront[1], t)],
  legBack: [lerp(a.legBack[0], b.legBack[0], t), lerp(a.legBack[1], b.legBack[1], t)],
  lean: lerp(a.lean, b.lean, t),
  headTilt: lerp(a.headTilt, b.headTilt, t),
});

/** Walk cycle pose for a given frame. */
export const walkPose = (frame: number, speed = 0.45): Pose => {
  const s = Math.sin(frame * speed);
  return {
    armFront: [-s * 28, 10],
    armBack: [s * 28, -10],
    legFront: [s * 26, s > 0 ? 0 : -18],
    legBack: [-s * 26, s < 0 ? 0 : -18],
    lean: 3,
    headTilt: 0,
  };
};

/** Small up-down body bob that goes with walkPose. */
export const walkBob = (frame: number, speed = 0.45) =>
  -Math.abs(Math.sin(frame * speed)) * 8;

// Body measurements (feet at y = 0)
const HIP = -150;
const SHOULDER = -255;
const NECK = -270;
const HEAD = -315;
const HEAD_R = 44;
const UPPER = 72;
const LOWER = 70;

const limb = (
  ox: number,
  oy: number,
  [upper, lower]: [number, number],
  dir: 1 | -1,
) => {
  const r1 = (upper * Math.PI) / 180;
  const kx = ox + Math.sin(r1) * UPPER * dir;
  const ky = oy + Math.cos(r1) * UPPER;
  const r2 = ((upper + lower) * Math.PI) / 180;
  const hx = kx + Math.sin(r2) * LOWER * dir;
  const hy = ky + Math.cos(r2) * LOWER;
  return `M ${ox} ${oy} L ${kx} ${ky} L ${hx} ${hy}`;
};

const Face: React.FC<{ expression: Expression; dir: 1 | -1 }> = ({ expression, dir }) => {
  const ex = 14 * dir; // eyes shifted toward facing side
  const ink = THEME.ink;
  const eyeY = HEAD - 8;
  const mouthY = HEAD + 18;
  const e1 = ex - 11;
  const e2 = ex + 11;

  const eyes =
    expression === "laugh" ? (
      <>
        <path d={`M ${e1 - 7} ${eyeY + 2} q 7 -9 14 0`} strokeWidth={5} />
        <path d={`M ${e2 - 7} ${eyeY + 2} q 7 -9 14 0`} strokeWidth={5} />
      </>
    ) : expression === "surprised" ? (
      <>
        <circle cx={e1} cy={eyeY} r={6.5} fill={ink} stroke="none" />
        <circle cx={e2} cy={eyeY} r={6.5} fill={ink} stroke="none" />
      </>
    ) : (
      <>
        <circle cx={e1} cy={eyeY} r={5} fill={ink} stroke="none" />
        <circle cx={e2} cy={eyeY} r={5} fill={ink} stroke="none" />
      </>
    );

  const brows =
    expression === "angry" ? (
      <>
        <path d={`M ${e1 - 9} ${eyeY - 16} L ${e1 + 6} ${eyeY - 9}`} strokeWidth={5} />
        <path d={`M ${e2 + 9} ${eyeY - 16} L ${e2 - 6} ${eyeY - 9}`} strokeWidth={5} />
      </>
    ) : expression === "worried" || expression === "sad" ? (
      <>
        <path d={`M ${e1 - 9} ${eyeY - 10} L ${e1 + 6} ${eyeY - 17}`} strokeWidth={5} />
        <path d={`M ${e2 + 9} ${eyeY - 10} L ${e2 - 6} ${eyeY - 17}`} strokeWidth={5} />
      </>
    ) : expression === "surprised" ? (
      <>
        <path d={`M ${e1 - 8} ${eyeY - 18} q 8 -6 16 0`} strokeWidth={5} />
        <path d={`M ${e2 - 8} ${eyeY - 18} q 8 -6 16 0`} strokeWidth={5} />
      </>
    ) : null;

  const mouths: Record<Expression, React.ReactNode> = {
    neutral: <path d={`M ${ex - 10} ${mouthY} L ${ex + 10} ${mouthY}`} strokeWidth={5} />,
    happy: <path d={`M ${ex - 14} ${mouthY - 4} Q ${ex} ${mouthY + 10} ${ex + 14} ${mouthY - 4}`} strokeWidth={5} />,
    sad: <path d={`M ${ex - 13} ${mouthY + 5} Q ${ex} ${mouthY - 8} ${ex + 13} ${mouthY + 5}`} strokeWidth={5} />,
    surprised: <ellipse cx={ex} cy={mouthY + 2} rx={8} ry={11} fill={ink} stroke="none" />,
    worried: <path d={`M ${ex - 14} ${mouthY + 2} q 7 -7 14 0 q 7 7 14 0`} strokeWidth={5} />,
    laugh: <path d={`M ${ex - 16} ${mouthY - 6} Q ${ex} ${mouthY + 22} ${ex + 16} ${mouthY - 6} Z`} fill={ink} strokeWidth={4} />,
    angry: <path d={`M ${ex - 12} ${mouthY + 4} L ${ex + 12} ${mouthY + 4}`} strokeWidth={6} />,
  };

  return (
    <g>
      {eyes}
      {brows}
      {mouths[expression]}
    </g>
  );
};

export type StickmanProps = {
  /** Feet position in video pixels */
  x: number;
  y?: number;
  scale?: number;
  facing?: 1 | -1;
  pose?: Pose;
  expression?: Expression;
  /** Extra vertical offset (e.g. walkBob, jumps) */
  bob?: number;
  opacity?: number;
  color?: string;
  /** Optional accessory drawn on the head */
  hat?: "none" | "cap" | "bow";
  hatColor?: string;
};

export const Stickman: React.FC<StickmanProps> = ({
  x,
  y = THEME.groundY,
  scale = 1,
  facing = 1,
  pose = POSES.stand,
  expression = "neutral",
  bob = 0,
  opacity = 1,
  color = THEME.ink,
  hat = "none",
  hatColor = THEME.accent,
}) => {
  const dir = facing;
  return (
    <svg
      width={600}
      height={600}
      viewBox="-300 -520 600 600"
      style={{
        position: "absolute",
        left: x - 300 * scale,
        top: y - 520 * scale,
        width: 600 * scale,
        height: 600 * scale,
        translate: `0px ${bob}px`,
        opacity,
        overflow: "visible",
      }}
    >
      <g stroke={color} strokeWidth={THEME.stroke} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* Legs stay planted while the upper body leans */}
        <path d={limb(0, HIP, pose.legBack, dir)} />
        <path d={limb(0, HIP, pose.legFront, dir)} />
        <g style={{ transformOrigin: `0px ${HIP}px`, rotate: `${pose.lean * dir}deg` }}>
          <path d={limb(0, SHOULDER, pose.armBack, dir)} />
          <line x1={0} y1={NECK} x2={0} y2={HIP} />
          <g style={{ transformOrigin: `0px ${NECK}px`, rotate: `${pose.headTilt * dir}deg` }}>
            <circle cx={0} cy={HEAD} r={HEAD_R} fill={THEME.skin} />
            {hat === "cap" ? (
              <>
                <path d={`M -42 ${HEAD - 12} Q 0 ${HEAD - 66} 42 ${HEAD - 12} Z`} fill={hatColor} strokeWidth={6} />
                <line x1={30 * dir} y1={HEAD - 14} x2={70 * dir} y2={HEAD - 10} stroke={hatColor} strokeWidth={9} />
              </>
            ) : null}
            {hat === "bow" ? (
              <path
                d={`M ${-10 * dir} ${HEAD - 44} l -22 -14 l 0 28 Z M ${-10 * dir} ${HEAD - 44} l 22 -14 l 0 28 Z`}
                fill={hatColor}
                strokeWidth={5}
              />
            ) : null}
            <Face expression={expression} dir={dir} />
          </g>
          <path d={limb(0, SHOULDER, pose.armFront, dir)} />
        </g>
      </g>
    </svg>
  );
};
