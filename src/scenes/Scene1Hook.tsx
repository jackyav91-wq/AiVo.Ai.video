import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../theme";
import { SmartImg } from "../components/SmartImg";
import { StaticNoise } from "../components/StaticNoise";
import { Sticker } from "../components/Sticker";
import { Sfx } from "../components/Sfx";
import { sec } from "../scenes";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Punch zoom kirishda (0 -> ~0.4s)
  const popIn = spring({
    frame,
    fps,
    config: { damping: 11, stiffness: 150, mass: 0.8 },
    durationInFrames: 14,
  });
  const popScale = interpolate(popIn, [0, 1], [1.5, 1]);

  const impactAt = sec(3.0);
  const impactLocal = t - impactAt;
  // Impact: shake + static resolve (0.0 -> 1.0s ichida)
  const dissolveProgress = interpolate(impactLocal, [0, 0.4, 1.0], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shaking = impactLocal >= 0 && impactLocal < 0.15;
  const shakeX = shaking ? Math.sin(frame * 9) * 14 : 0;
  const shakeY = shaking ? Math.cos(frame * 11) * 10 : 0;

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Sfx name="glitch-static" atFrame={Math.round(impactAt * fps)} volume={0.6} />
      <AbsoluteFill
        style={{
          transform: `scale(${popScale}) translate(${shakeX}px, ${shakeY}px)`,
        }}
      >
        <SmartImg
          src="assets/registon-girl.png"
          label="REGISTON QIZ"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 1 - dissolveProgress,
          }}
        />
      </AbsoluteFill>

      <AbsoluteFill style={{ opacity: dissolveProgress }}>
        <StaticNoise intensity={1} seedKey={Math.floor(frame / 2)} />
      </AbsoluteFill>

      {t >= sec(1.5) && (
        <Sticker
          appearFrame={Math.round(sec(1.5) * fps)}
          text="⏱ 10 soniya"
          bg={`linear-gradient(180deg, ${COLORS.gold}, #FF8A3D)`}
          top={160}
          right={60}
          rotate={6}
        />
      )}
    </AbsoluteFill>
  );
};
