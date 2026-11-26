import React from "react";
import { THEME } from "./theme";

export type PetExpression = "neutral" | "happy" | "sad" | "surprised" | "worried";

export type PetProps = {
  /** Center of the body, feet on y */
  x: number;
  y?: number;
  scale?: number;
  facing?: 1 | -1;
  kind?: "dog" | "cat";
  expression?: PetExpression;
  headTilt?: number;
  /** Tail angle in degrees (animate with Math.sin(frame) for a wag) */
  tail?: number;
  /** 0 = standing, 1 = sitting */
  sit?: number;
  bob?: number;
  opacity?: number;
};

export const Pet: React.FC<PetProps> = ({
  x,
  y = THEME.groundY,
  scale = 1,
  facing = 1,
  kind = "dog",
  expression = "neutral",
  headTilt = 0,
  tail = 0,
  sit = 0,
  bob = 0,
  opacity = 1,
}) => {
  const ink = THEME.ink;
  // Sitting lowers the hips; front legs stay straight
  const hipX = -95 + sit * 25;
  const hipY = -110 + sit * 75;
  const eyes =
    expression === "surprised" ? (
      <circle cx={52} cy={-212} r={7} fill={ink} stroke="none" />
    ) : expression === "happy" ? (
      <path d="M 44 -212 q 8 -9 16 0" strokeWidth={5} />
    ) : (
      <circle cx={52} cy={-212} r={5.5} fill={ink} stroke="none" />
    );

  const brow =
    expression === "sad" || expression === "worried" ? (
      <path d="M 38 -224 L 62 -232" strokeWidth={5} />
    ) : null;

  const mouth =
    expression === "happy" ? (
      <path d="M 70 -184 q 12 12 26 0" strokeWidth={5} />
    ) : expression === "sad" ? (
      <path d="M 72 -178 q 12 -10 24 0" strokeWidth={5} />
    ) : expression === "surprised" ? (
      <ellipse cx={84} cy={-180} rx={6} ry={8} fill={ink} stroke="none" />
    ) : expression === "worried" ? (
      <path d="M 70 -182 q 6 -6 12 0 q 6 6 12 0" strokeWidth={4} />
    ) : (
      <path d="M 72 -182 L 94 -182" strokeWidth={5} />
    );

  const ears =
    kind === "cat" ? (
      <>
        <path d="M 10 -238 L 18 -290 L 46 -250 Z" fill={THEME.petFill} strokeWidth={7} />
        <path d="M 52 -250 L 76 -286 L 80 -238 Z" fill={THEME.petFill} strokeWidth={7} />
      </>
    ) : (
      <path d="M 14 -240 Q -20 -230 -8 -168" fill={THEME.petFill} strokeWidth={7} />
    );

  return (
    <svg
      width={500}
      height={400}
      viewBox="-250 -340 500 400"
      style={{
        position: "absolute",
        left: x - 250 * scale,
        top: y - 340 * scale,
        width: 500 * scale,
        height: 400 * scale,
        translate: `0px ${bob}px`,
        opacity,
        overflow: "visible",
      }}
    >
      <g
        stroke={ink}
        strokeWidth={THEME.stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        style={{ scale: `${facing} 1` }}
      >
        {/* Tail */}
        <g style={{ transformOrigin: `${hipX}px ${hipY}px`, rotate: `${tail}deg` }}>
          <path
            d={
              kind === "cat"
                ? `M ${hipX} ${hipY} Q ${hipX - 75} ${hipY - 15} ${hipX - 55} ${hipY - 115}`
                : `M ${hipX} ${hipY} Q ${hipX - 45} ${hipY - 25} ${hipX - 55} ${hipY - 75}`
            }
          />
        </g>
        {/* Body */}
        <line x1={hipX} y1={hipY} x2={40} y2={-120} />
        {/* Back legs: straight when standing, folded haunch when sitting */}
        <path
          d={`M ${hipX} ${hipY} L ${hipX + sit * 45 - (1 - sit) * 5} ${hipY + (-hipY) * (1 - sit) * 0.55 + sit * 20} L ${hipX + sit * 60 - (1 - sit) * 10} 0`}
        />
        <path
          d={`M ${hipX + 18} ${hipY} L ${hipX + 18 + sit * 40 + (1 - sit) * 8} ${hipY + (-hipY) * (1 - sit) * 0.55 + sit * 25} L ${hipX + 18 + sit * 55 + (1 - sit) * 12} 0`}
        />
        {/* Front legs */}
        <line x1={30} y1={-118} x2={28} y2={0} />
        <line x1={50} y1={-118} x2={56} y2={0} />
        {/* Neck + head */}
        <line x1={40} y1={-120} x2={40} y2={-180} />
        <g style={{ transformOrigin: "40px -180px", rotate: `${headTilt}deg` }}>
          <circle cx={45} cy={-205} r={42} fill={THEME.petFill} />
          {kind === "dog" ? (
            <path d="M 78 -215 L 112 -200 Q 118 -184 104 -176 L 80 -178" fill={THEME.petFill} />
          ) : (
            <path d="M 85 -196 l 26 -6 M 85 -190 l 26 4" strokeWidth={3} />
          )}
          <circle cx={kind === "dog" ? 110 : 86} cy={kind === "dog" ? -200 : -196} r={6} fill={ink} stroke="none" />
          {ears}
          {eyes}
          {brow}
          {mouth}
        </g>
      </g>
    </svg>
  );
};
