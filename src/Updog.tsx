import React from "react";
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const GROUND_Y = 820;
const INK = "#1f2937";
const STROKE = 8;

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

// ---------- Boy ----------

const Boy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const walkEnd = 2.5 * fps;
  const laughStart = 7.8 * fps;

  const x = interpolate(frame, [0, walkEnd], [220, 980], {
    ...clamp,
    easing: Easing.bezier(0.33, 0, 0.4, 1),
  });

  const walking = frame < walkEnd;
  const laughing = frame >= laughStart;
  const stride = walking ? Math.sin(frame * 0.45) : 0;

  // Gentle bob while walking, big bounce while laughing
  const bob = walking
    ? Math.abs(Math.sin(frame * 0.45)) * -8
    : laughing
      ? Math.abs(Math.sin((frame - laughStart) * 0.55)) * -22
      : 0;

  const lean = laughing
    ? interpolate(frame, [laughStart, laughStart + 8], [0, -10], clamp) +
      Math.sin((frame - laughStart) * 0.55) * 3
    : 0;

  const legAngle = walking ? stride * 28 : 12;
  const armAngle = stride * 24;

  const hipY = -140;
  const shoulderY = -235;
  const neckY = -265;
  const headY = -305;
  const legLen = 140;
  const armLen = 110;

  const leg = (deg: number) => {
    const r = (deg * Math.PI) / 180;
    return { x: Math.sin(r) * legLen, y: hipY + Math.cos(r) * legLen };
  };
  const arm = (deg: number) => {
    const r = (deg * Math.PI) / 180;
    return { x: Math.sin(r) * armLen, y: shoulderY + Math.cos(r) * armLen };
  };

  const l1 = leg(legAngle);
  const l2 = leg(-legAngle);

  // Arms: swing while walking, wave to dog when talking, hold belly when laughing
  let a1 = arm(armAngle);
  let a2 = arm(-armAngle);
  if (!walking && !laughing) {
    a1 = arm(-18);
    a2 = arm(40);
  }
  if (laughing) {
    a1 = { x: 45, y: -170 };
    a2 = { x: -35, y: -165 };
  }

  return (
    <svg
      width={400}
      height={420}
      viewBox="-200 -380 400 420"
      style={{
        position: "absolute",
        left: x - 200,
        top: GROUND_Y - 380,
        translate: `0px ${bob}px`,
        overflow: "visible",
      }}
    >
      <g stroke={INK} strokeWidth={STROKE} strokeLinecap="round" fill="none">
        {/* Legs stay planted; only the upper body leans */}
        <line x1={0} y1={hipY} x2={l1.x} y2={l1.y} />
        <line x1={0} y1={hipY} x2={l2.x} y2={l2.y} />
      </g>
      <g
        stroke={INK}
        strokeWidth={STROKE}
        strokeLinecap="round"
        fill="none"
        style={{ transformOrigin: "0px -140px", rotate: `${lean}deg` }}
      >
        {/* Body */}
        <line x1={0} y1={neckY} x2={0} y2={hipY} />
        {/* Arms */}
        <line x1={0} y1={shoulderY} x2={a1.x} y2={a1.y} />
        <line x1={0} y1={shoulderY} x2={a2.x} y2={a2.y} />
        {/* Head */}
        <circle cx={0} cy={headY} r={40} fill="#fff" />
        {/* Cap */}
        <path
          d="M -38 -318 Q 0 -365 38 -318 Z"
          fill="#ef4444"
          stroke={INK}
          strokeWidth={6}
        />
        <line x1={30} y1={-320} x2={62} y2={-316} strokeWidth={7} stroke="#ef4444" />
        {/* Face (looking right toward the dog) */}
        {laughing ? (
          <>
            <path d="M 4 -312 q 7 -8 14 0" strokeWidth={5} />
            <path d="M 20 -312 q 7 -8 14 0" strokeWidth={5} />
            <path d="M 2 -295 Q 20 -268 36 -295 Z" fill={INK} strokeWidth={4} />
          </>
        ) : (
          <>
            <circle cx={12} cy={-310} r={4} fill={INK} stroke="none" />
            <circle cx={28} cy={-310} r={4} fill={INK} stroke="none" />
            <path d="M 8 -290 Q 20 -280 32 -290" strokeWidth={5} />
          </>
        )}
      </g>
    </svg>
  );
};

// ---------- Dog ----------

const Dog: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const askStart = 5.6 * fps;
  const askEnd = 7.8 * fps;

  const tailWag = Math.sin(frame * 0.9) * 22;
  const headTilt =
    interpolate(frame, [askStart, askStart + 8, askEnd, askEnd + 10], [0, -16, -16, 0], clamp);
  const mouthOpen =
    frame >= askStart && frame < askEnd ? Math.abs(Math.sin(frame * 0.7)) * 10 : 0;
  const hop =
    frame >= askEnd ? Math.abs(Math.sin((frame - askEnd) * 0.4)) * -6 : 0;

  return (
    <svg
      width={460}
      height={320}
      viewBox="-230 -280 460 320"
      style={{
        position: "absolute",
        left: 1380 - 230,
        top: GROUND_Y - 280,
        translate: `0px ${hop}px`,
        overflow: "visible",
      }}
    >
      <g stroke={INK} strokeWidth={STROKE} strokeLinecap="round" fill="none">
        {/* Tail */}
        <g style={{ transformOrigin: "110px -120px", rotate: `${tailWag}deg` }}>
          <path d="M 110 -120 Q 150 -150 160 -200" />
        </g>
        {/* Body */}
        <line x1={-80} y1={-120} x2={110} y2={-120} />
        {/* Legs */}
        <line x1={-70} y1={-120} x2={-80} y2={0} />
        <line x1={-40} y1={-120} x2={-30} y2={0} />
        <line x1={80} y1={-120} x2={70} y2={0} />
        <line x1={105} y1={-120} x2={120} y2={0} />
        {/* Neck */}
        <line x1={-80} y1={-120} x2={-110} y2={-175} />
        {/* Head (facing left toward the boy) */}
        <g style={{ transformOrigin: "-110px -175px", rotate: `${headTilt}deg` }}>
          <circle cx={-125} cy={-195} r={36} fill="#fbbf24" />
          {/* Snout */}
          <path
            d={`M -150 -200 L -190 -192 Q -196 -180 -188 ${-172 + mouthOpen} L -150 -172`}
            fill="#fbbf24"
          />
          <circle cx={-192} cy={-190} r={6} fill={INK} stroke="none" />
          {/* Mouth */}
          {mouthOpen > 1 ? (
            <path
              d={`M -185 -178 Q -170 ${-170 + mouthOpen} -155 -178`}
              fill="#f87171"
              strokeWidth={4}
            />
          ) : null}
          {/* Eye */}
          <circle cx={-135} cy={-205} r={5} fill={INK} stroke="none" />
          {/* Ear */}
          <path d="M -110 -222 Q -85 -215 -92 -170" fill="#d97706" strokeWidth={6} />
        </g>
      </g>
    </svg>
  );
};

// ---------- Speech bubble ----------

const SpeechBubble: React.FC<{
  text: string;
  left: number;
  top: number;
  tail: "left" | "right";
  color: string;
}> = ({ text, left, top, tail, color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12, stiffness: 180 } });

  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        scale: `${pop}`,
        transformOrigin: tail === "left" ? "15% 100%" : "85% 100%",
        background: "#fff",
        border: `6px solid ${INK}`,
        borderRadius: 40,
        padding: "28px 44px",
        fontFamily: "'Comic Sans MS', 'Comic Neue', 'Chalkboard SE', sans-serif",
        fontSize: 56,
        fontWeight: 700,
        color,
        whiteSpace: "nowrap",
        boxShadow: "0 10px 0 rgba(31,41,55,0.15)",
      }}
    >
      {text}
      <div
        style={{
          position: "absolute",
          bottom: -38,
          [tail === "left" ? "left" : "right"]: 70,
          width: 0,
          height: 0,
          borderLeft: "22px solid transparent",
          borderRight: "22px solid transparent",
          borderTop: `38px solid ${INK}`,
        }}
      />
    </div>
  );
};

// ---------- Laugh text ----------

const Laugh: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = ["HA", "HA", "HA!"];

  return (
    <AbsoluteFill>
      {words.map((w, i) => {
        const start = i * 0.35 * fps;
        const s = spring({ frame: frame - start, fps, config: { damping: 9 } });
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 820 + i * 150,
              top: 230 - i * 40,
              scale: `${s}`,
              rotate: `${(i % 2 === 0 ? -1 : 1) * 10}deg`,
              fontFamily: "'Comic Sans MS', 'Comic Neue', 'Chalkboard SE', sans-serif",
              fontSize: 90,
              fontWeight: 900,
              color: "#ef4444",
              WebkitTextStroke: `4px ${INK}`,
            }}
          >
            {w}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- Scene ----------

export const Updog: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ background: "linear-gradient(#bfe3ff, #eaf6ff 70%)" }}>
      {/* Sun */}
      <div
        style={{
          position: "absolute",
          left: 1620,
          top: 90,
          width: 150,
          height: 150,
          borderRadius: "50%",
          background: "#fde047",
          border: `6px solid ${INK}`,
        }}
      />
      {/* Ground */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: GROUND_Y,
          bottom: 0,
          background: "#86efac",
          borderTop: `8px solid ${INK}`,
        }}
      />

      <Dog />
      <Boy />

      <Sequence from={2.8 * fps} durationInFrames={2.7 * fps} name="Boy: updog">
        <SpeechBubble
          text="It smells like updog in here!"
          left={260}
          top={250}
          tail="right"
          color={INK}
        />
      </Sequence>

      <Sequence from={5.6 * fps} durationInFrames={2.2 * fps} name="Dog: what's updog?">
        <SpeechBubble
          text="What's updog?"
          left={1180}
          top={330}
          tail="left"
          color="#b45309"
        />
      </Sequence>

      <Sequence from={7.8 * fps} name="Boy laughs">
        <Laugh />
      </Sequence>
    </AbsoluteFill>
  );
};
