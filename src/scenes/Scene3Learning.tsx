import React from "react";
import {
  AbsoluteFill,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_LABEL } from "../theme";
import { EMOJI_FONT_FAMILY } from "../loadFont";
import { StaticNoise } from "../components/StaticNoise";
import { Sfx } from "../components/Sfx";
import { sec } from "../scenes";

const CARD_LABELS = ["mushuk", "tog\u2018", "odam", "somsa"];
const CARD_EMOJI = ["\uD83D\uDC31", "\u26F0\uFE0F", "\uD83E\uDDCD", "\uD83E\uDD5F"];
const CARD_COLORS = ["#FF6B5A", "#22D3EE", "#FFD166", "#8CF5A8"];

const Card: React.FC<{
  idx: number;
  frame: number;
  fps: number;
}> = ({ idx, frame, fps }) => {
  const delay = idx * 3 + Math.floor(random(`card-delay-${idx}`) * 6);
  const local = frame - delay;
  const fall = spring({
    frame: local,
    fps,
    config: { damping: 14, stiffness: 120, mass: 1 },
    durationInFrames: 24,
  });
  if (local < 0) return null;

  const xJitter = (random(`card-x-${idx}`) - 0.5) * 640;
  const finalY = 1150 - (idx % 6) * 10;
  const y = interpolate(fall, [0, 1], [-400, finalY]);
  const rot = (random(`card-rot-${idx}`) - 0.5) * 50;

  return (
    <div
      style={{
        position: "absolute",
        left: 540 + xJitter - 90,
        top: y,
        width: 180,
        height: 220,
        borderRadius: 24,
        background: CARD_COLORS[idx % CARD_COLORS.length],
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        transform: `rotate(${rot}deg)`,
        boxShadow: "0 12px 24px rgba(0,0,0,0.4)",
      }}
    >
      <span style={{ fontSize: 64, fontFamily: EMOJI_FONT_FAMILY }}>
        {CARD_EMOJI[idx % CARD_EMOJI.length]}
      </span>
      <span
        style={{
          fontFamily: FONT_LABEL,
          fontWeight: 800,
          fontSize: 22,
          color: "#101225",
        }}
      >
        {CARD_LABELS[idx % CARD_LABELS.length]}
      </span>
    </div>
  );
};

export const Scene3Learning: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const counterStart = sec(5);
  const counterEnd = sec(7);
  const counterT = interpolate(t, [counterStart, counterEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const counterValue = Math.floor(interpolate(counterT, [0, 1], [0, 1_000_000]));
  const showFinal = t >= counterEnd;
  const flash = interpolate(t, [counterEnd, counterEnd + 0.2, counterEnd + 0.5], [1, 0.4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const wandAt = sec(9);
  const wandLocal = frame - Math.round(wandAt * fps);
  const buryProgress = interpolate(
    t,
    [sec(8), sec(9)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const resolveProgress = interpolate(
    t,
    [sec(9.3), sec(10.2)],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const cardStaticIntensity = Math.max(
    Math.min(buryProgress, 1),
    t >= sec(9.3) ? Math.max(resolveProgress, 0) : 0,
  );

  return (
    <AbsoluteFill style={{ background: COLORS.bg, overflow: "hidden" }}>
      <Sfx name="chime" atFrame={Math.round(counterEnd * fps)} volume={0.55} />
      <Sfx name="pop" atFrame={Math.round(wandAt * fps)} volume={0.5} />
      {Array.from({ length: 22 }).map((_, i) => (
        <Card key={i} idx={i} frame={frame} fps={fps} />
      ))}

      {t >= counterStart && (
        <div
          style={{
            position: "absolute",
            top: 500,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            transform: `scale(${1 + flash * 0.3})`,
          }}
        >
          <span
            style={{
              fontFamily: FONT_LABEL,
              fontWeight: 800,
              fontSize: 96,
              color: showFinal ? COLORS.gold : COLORS.white,
              textShadow: showFinal
                ? `0 0 ${30 + flash * 40}px ${COLORS.gold}`
                : "0 4px 16px rgba(0,0,0,0.5)",
            }}
          >
            {counterValue.toLocaleString("en-US")}
            {showFinal ? "+" : ""}
          </span>
        </div>
      )}

      {t >= sec(8) && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "60%",
            transform: "translate(-50%, -50%)",
            width: 240,
            height: 300,
            borderRadius: 24,
            overflow: "hidden",
            background: CARD_COLORS[0],
          }}
        >
          <AbsoluteFill style={{ opacity: cardStaticIntensity }}>
            <StaticNoise intensity={1} seedKey={`center-card-${Math.floor(frame / 2)}`} />
          </AbsoluteFill>
          {cardStaticIntensity < 0.95 && (
            <AbsoluteFill
              style={{
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                opacity: 1 - cardStaticIntensity,
              }}
            >
              <span style={{ fontSize: 84, fontFamily: EMOJI_FONT_FAMILY }}>
                {CARD_EMOJI[0]}
              </span>
              <span
                style={{
                  fontFamily: FONT_LABEL,
                  fontWeight: 800,
                  fontSize: 28,
                  color: "#101225",
                }}
              >
                {CARD_LABELS[0]}
              </span>
            </AbsoluteFill>
          )}
        </div>
      )}

      {wandLocal >= 0 && wandLocal < 40 && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "48%",
            transform: `translate(-50%, -50%) rotate(${interpolate(
              wandLocal,
              [0, 20, 40],
              [-30, 20, -10],
            )}deg)`,
            fontSize: 110,
            fontFamily: EMOJI_FONT_FAMILY,
            filter: `drop-shadow(0 0 24px ${COLORS.cyan})`,
          }}
        >
          🪄
        </div>
      )}
    </AbsoluteFill>
  );
};
