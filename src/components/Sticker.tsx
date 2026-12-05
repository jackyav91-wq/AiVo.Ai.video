import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_LABEL } from "../theme";
import { EMOJI_FONT_FAMILY } from "../loadFont";

/**
 * Pop-in sticker: scale 0 -> 120% -> 100% (overshoot spring), chip ko'rinishida.
 * `appearFrame` - kompozitsiya ichidagi absolut kadr, shundan boshlab paydo bo'ladi.
 */
export const Sticker: React.FC<{
  appearFrame: number;
  text: React.ReactNode;
  bg: string;
  color?: string;
  top: number;
  left?: number;
  right?: number;
  rotate?: number;
}> = ({ appearFrame, text, bg, color = "#1A1200", top, left, right, rotate = -4 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - appearFrame;
  if (local < 0) return null;

  const s = spring({
    frame: local,
    fps,
    config: { damping: 9, stiffness: 180, mass: 0.7 },
    durationInFrames: 14,
  });

  return (
    <div
      style={{
        position: "absolute",
        top,
        left,
        right,
        transform: `scale(${s}) rotate(${rotate}deg)`,
        background: bg,
        color,
        fontFamily: `${FONT_LABEL}, ${EMOJI_FONT_FAMILY}`,
        fontWeight: 800,
        fontSize: 40,
        padding: "16px 32px",
        borderRadius: 48,
        boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
        whiteSpace: "nowrap",
        display: "flex",
        alignItems: "center",
        gap: 10,
      }}
    >
      {text}
    </div>
  );
};
