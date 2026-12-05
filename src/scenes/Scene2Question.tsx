import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_LABEL } from "../theme";
import { StaticNoise } from "../components/StaticNoise";
import { Sticker } from "../components/Sticker";
import { Sfx } from "../components/Sfx";
import { CheckIcon } from "../components/Arrow";
import { sec } from "../scenes";

export const Scene2Question: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const staticFade = interpolate(t, [0, sec(1.0)], [1, 0.25], {
    extrapolateRight: "clamp",
  });

  const popIn = spring({
    frame,
    fps,
    config: { damping: 9, stiffness: 160, mass: 0.8 },
    durationInFrames: 16,
  });
  const scale = interpolate(popIn, [0, 1], [0, 1.2]);
  const settledScale = frame > 16 ? 1 + Math.sin(frame / 10) * 0.03 : scale;
  const rotate = Math.sin(frame / 14) * 6;

  return (
    <AbsoluteFill style={{ background: COLORS.bg }}>
      <Sfx name="pop" atFrame={0} volume={0.6} />
      <Sfx name="chime" atFrame={Math.round(sec(2.5) * fps)} volume={0.5} />
      <AbsoluteFill style={{ opacity: staticFade }}>
        <StaticNoise intensity={1} seedKey={`q-${Math.floor(frame / 2)}`} />
      </AbsoluteFill>

      <AbsoluteFill
        style={{ alignItems: "center", justifyContent: "center" }}
      >
        <div
          style={{
            width: 360,
            height: 360,
            borderRadius: 80,
            background: `radial-gradient(circle at 30% 25%, #6FF7FF, ${COLORS.cyan} 55%, #0E9DB8 100%)`,
            boxShadow: `0 0 90px ${COLORS.cyan}, inset 0 -20px 40px rgba(0,0,0,0.25)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${settledScale}) rotate(${rotate}deg)`,
          }}
        >
          <span
            style={{
              fontFamily: FONT_LABEL,
              fontWeight: 800,
              fontSize: 220,
              color: "#06313A",
              textShadow: "0 8px 0 rgba(255,255,255,0.25)",
            }}
          >
            ?
          </span>
        </div>
      </AbsoluteFill>

      {t >= sec(2.5) && (
        <Sticker
          appearFrame={Math.round(sec(2.5) * fps)}
          text={
            <>
              <CheckIcon size={34} color="#0B3D1E" /> Oddiy tilda
            </>
          }
          bg={`linear-gradient(180deg, #8CF5A8, ${COLORS.green})`}
          color="#0B3D1E"
          top={150}
          left={60}
          rotate={-5}
        />
      )}
    </AbsoluteFill>
  );
};
