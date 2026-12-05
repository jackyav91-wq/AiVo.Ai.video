import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { StaticNoise } from "./StaticNoise";

/**
 * 0.3s RGB-split + static o'tish effekti. `progress` 0..1,
 * sahna oxiridagi local vaqtdan hisoblanadi (0 = effekt boshi, 1 = tugashi).
 */
export const GlitchTransition: React.FC<{ progress: number; seed: number }> = ({
  progress,
  seed,
}) => {
  if (progress <= 0 || progress >= 1) return null;

  const splitAmount = interpolate(
    progress,
    [0, 0.3, 0.5, 0.7, 1],
    [0, 18, 24, 10, 0],
  );
  const noiseOpacity = interpolate(
    progress,
    [0, 0.4, 0.5, 0.6, 1],
    [0, 0.6, 1, 0.6, 0],
  );

  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen" }}>
      <AbsoluteFill
        style={{
          transform: `translateX(${splitAmount}px)`,
          backgroundColor: "rgba(255,0,60,0.25)",
        }}
      />
      <AbsoluteFill
        style={{
          transform: `translateX(${-splitAmount}px)`,
          backgroundColor: "rgba(0,220,255,0.25)",
        }}
      />
      <AbsoluteFill style={{ opacity: noiseOpacity }}>
        <StaticNoise intensity={1} seedKey={`glitch-${seed}`} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
