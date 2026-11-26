import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME, clamp } from "./theme";

export type TimedWord = {
  text: string;
  /** Frame (relative to the parent Sequence) when the word appears */
  at: number;
  /** Draw in the accent color */
  emphasis?: boolean;
};

/** On-screen label where each word pops in at its own time (sync to voiceover word timestamps). */
export const WordLabel: React.FC<{
  words: TimedWord[];
  top?: number;
  fontSize?: number;
  maxWidth?: number;
}> = ({ words, top = 90, fontSize = 76, maxWidth = 1500 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: "50%",
        translate: "-50% 0px",
        width: maxWidth,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        columnGap: fontSize * 0.28,
        rowGap: fontSize * 0.1,
        fontFamily: THEME.font,
        fontWeight: 900,
        fontSize,
        lineHeight: 1.1,
        letterSpacing: -1,
      }}
    >
      {words.map((w, i) => {
        const s = spring({ frame: frame - w.at, fps, config: { damping: 14, stiffness: 220 } });
        return (
          <span
            key={i}
            style={{
              color: w.emphasis ? THEME.accent : THEME.ink,
              opacity: frame >= w.at ? 1 : 0,
              scale: `${interpolate(s, [0, 1], [0.6, 1])}`,
              translate: `0px ${interpolate(s, [0, 1], [18, 0])}px`,
              display: "inline-block",
            }}
          >
            {w.text}
          </span>
        );
      })}
    </div>
  );
};

// Circles that make up the cloud, in a 100 x 64 box
const CLOUD: [number, number, number][] = [
  [22, 36, 18],
  [40, 22, 20],
  [62, 20, 19],
  [80, 34, 17],
  [64, 46, 17],
  [40, 46, 18],
  [50, 33, 22],
];

/** Cloud-shaped thought bubble that pops in. Put content (text, emoji, icons) inside. */
export const ThoughtBubble: React.FC<{
  x: number;
  y: number;
  /** Where the trailing dots point to (usually the character's head) */
  toX: number;
  toY: number;
  appearAt?: number;
  width?: number;
  height?: number;
  children: React.ReactNode;
}> = ({ x, y, toX, toY, appearAt = 0, width = 300, height = 190, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - appearAt, fps, config: { damping: 11, stiffness: 180 } });
  if (frame < appearAt) return null;

  const dots = [0.25, 0.5, 0.75].map((t, i) => ({
    cx: toX + (x - toX) * t,
    cy: toY + (y + height / 2 - toY) * t,
    r: 9 + i * 7,
    show: interpolate(frame, [appearAt + i * 3, appearAt + i * 3 + 4], [0, 1], clamp),
  }));

  return (
    <>
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
        {dots.map((d, i) => (
          <circle
            key={i}
            cx={d.cx}
            cy={d.cy}
            r={d.r * d.show}
            fill="#fff"
            stroke={THEME.ink}
            strokeWidth={6}
          />
        ))}
      </svg>
      <div
        style={{
          position: "absolute",
          left: x - width / 2,
          top: y - height / 2,
          width,
          height,
          scale: `${s}`,
        }}
      >
        <svg
          viewBox="0 0 100 64"
          preserveAspectRatio="none"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}
        >
          {CLOUD.map(([cx, cy, r], i) => (
            <circle key={`o${i}`} cx={cx} cy={cy} r={r} fill={THEME.ink} stroke={THEME.ink} strokeWidth={4.5} />
          ))}
          {CLOUD.map(([cx, cy, r], i) => (
            <circle key={`f${i}`} cx={cx} cy={cy} r={r} fill="#fff" />
          ))}
        </svg>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: THEME.font,
            fontWeight: 900,
            fontSize: 90,
            color: THEME.ink,
          }}
        >
          {children}
        </div>
      </div>
    </>
  );
};

/** Simple door prop. open: 0 closed, 1 fully open. */
export const Door: React.FC<{ x: number; open: number; y?: number }> = ({ x, open, y = THEME.groundY }) => {
  const w = 200;
  const h = 400;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h, width: w, height: h }}>
      {/* Doorway (dark when open) */}
      <div style={{ position: "absolute", inset: 0, background: "#2b2b2b", border: `8px solid ${THEME.ink}` }} />
      {/* Door panel swinging open */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#c8a27a",
          border: `8px solid ${THEME.ink}`,
          transformOrigin: "100% 50%",
          scale: `${1 - open * 0.82} 1`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 22,
            top: h / 2,
            width: 22,
            height: 22,
            borderRadius: "50%",
            background: THEME.ink,
          }}
        />
      </div>
    </div>
  );
};

/** Plain paper background with a floor line. */
export const Room: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", inset: 0, background: THEME.paper }}>
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: THEME.groundY,
        height: 9,
        background: THEME.ink,
        borderRadius: 4,
      }}
    />
    {children}
  </div>
);
