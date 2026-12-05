import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_CAPTION } from "../theme";
import { scaledCaptions } from "../captions";

/**
 * Pastki uchdan (y~1450) chiqadigan caption. Har bir chunk pastdan
 * spring bilan ko'tariladi. KEYWORD so'zlar 1.5x katta, ko'k, bitta glow pulse.
 */
export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const active = scaledCaptions.find((c) => t >= c.start && t < c.end);
  if (!active) return null;

  const localFrame = frame - Math.round(active.start * fps);
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 12, stiffness: 160, mass: 0.6 },
    durationInFrames: 12,
  });

  const translateY = interpolate(enter, [0, 1], [60, 0]);
  const opacity = interpolate(localFrame, [0, 6], [0, 1], {
    extrapolateRight: "clamp",
  });

  const glowPulse = active.keyword
    ? interpolate(localFrame, [0, 8, 16], [0, 1, 0.4], {
        extrapolateRight: "clamp",
      })
    : 0;

  const fontSize = active.keyword ? 108 : 72;
  const color = active.keyword ? COLORS.cyan : COLORS.white;

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        top: 1450,
        display: "flex",
        justifyContent: "center",
        transform: `translateY(${translateY}px)`,
        opacity,
      }}
    >
      <span
        style={{
          fontFamily: FONT_CAPTION,
          fontWeight: 800,
          fontSize,
          color,
          textAlign: "center",
          lineHeight: 1.1,
          textShadow: active.keyword
            ? `0 0 ${20 + glowPulse * 30}px ${COLORS.cyan}, 0 0 ${8 + glowPulse * 14}px ${COLORS.cyan}`
            : "0 4px 16px rgba(0,0,0,0.6)",
        }}
      >
        {active.text}
      </span>
    </div>
  );
};
