import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_LABEL } from "../theme";
import { LogoMark } from "../components/Logo";
import { Sfx } from "../components/Sfx";
import { sec } from "../scenes";

const TAGLINE = "AI\u2019ni oddiy tilda";

export const Scene8Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const burstAt = sec(0.6);
  const burstLocal = frame - Math.round(burstAt * fps);
  const preBurst = interpolate(t, [0, burstAt], [1, 0.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const logoPop = spring({
    frame: burstLocal,
    fps,
    config: { damping: 10, stiffness: 160, mass: 0.8 },
    durationInFrames: 18,
  });
  const logoScale = interpolate(logoPop, [0, 1], [0, 1]) * 2.2; // 40% kenglik hissi

  const taglineStart = sec(1.5);
  const charsShown = Math.round(
    interpolate(t, [taglineStart, taglineStart + 1.0], [0, TAGLINE.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  return (
    <AbsoluteFill
      style={{
        background: COLORS.bg,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Sfx name="whoosh" atFrame={Math.round(burstAt * fps)} volume={0.55} />
      {burstLocal < 0 && (
        <div
          style={{
            width: 20,
            height: 20,
            borderRadius: "50%",
            background: COLORS.cyan,
            boxShadow: `0 0 ${60 * preBurst}px ${COLORS.cyan}`,
            transform: `scale(${1 / Math.max(preBurst, 0.05)})`,
          }}
        />
      )}

      {burstLocal >= 0 && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 36,
            transform: `scale(${logoScale})`,
          }}
        >
          <LogoMark size={190} />
        </div>
      )}

      {t >= taglineStart && (
        <div
          style={{
            position: "absolute",
            bottom: 700,
            fontFamily: FONT_LABEL,
            fontWeight: 800,
            fontSize: 56,
            backgroundImage: `linear-gradient(90deg, ${COLORS.cyan}, ${COLORS.coral})`,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          {TAGLINE.slice(0, charsShown)}
        </div>
      )}
    </AbsoluteFill>
  );
};
