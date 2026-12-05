import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_LABEL } from "../theme";
import { EMOJI_FONT_FAMILY } from "../loadFont";
import { SmartImg } from "../components/SmartImg";
import { StaticNoise } from "../components/StaticNoise";
import { Sfx } from "../components/Sfx";
import { sec } from "../scenes";

export const Scene5Chance: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const diceAt = sec(0.3);
  const diceLocal = frame - Math.round(diceAt * fps);
  const diceDrop = spring({
    frame: diceLocal,
    fps,
    config: { damping: 8, stiffness: 150, mass: 1 },
    durationInFrames: 20,
  });
  const diceY = interpolate(diceDrop, [0, 1], [-500, 0]);
  const diceRot = interpolate(diceDrop, [0, 1], [0, 720]);
  const diceVisible = t < sec(3.5);

  const resolveStart = sec(2.5);
  const resolveEnd = sec(6);
  const resolveProgress = interpolate(t, [resolveStart, resolveEnd], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const neqAt = sec(6.3);
  const neqScale = spring({
    frame: frame - Math.round(neqAt * fps),
    fps,
    config: { damping: 9, stiffness: 180 },
    durationInFrames: 14,
  });

  // Slot cycling for the "Qayta" button section (last ~4s of the scene)
  const cycleStart = sec(12);
  const cycleEnd = sec(14.5);
  const cycling = t >= cycleStart && t < cycleEnd;
  const cycleTint = Math.floor(frame / 3) % 2 === 0 ? "cyan" : "coral";

  return (
    <AbsoluteFill style={{ background: COLORS.bg }}>
      <Sfx name="dice-clack" atFrame={Math.round(diceAt * fps) + 20} volume={0.6} />
      <Sfx name="error-buzz" atFrame={Math.round(neqAt * fps)} volume={0.5} />
      <Sfx name="pop" atFrame={Math.round(cycleStart * fps)} volume={0.45} />
      <AbsoluteFill style={{ flexDirection: "row", display: "flex" }}>
        <div style={{ width: "50%", height: "100%", position: "relative", overflow: "hidden" }}>
          {!cycling ? (
            <>
              <SmartImg
                src="assets/variant-a.png"
                label="VARIANT A"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  position: "absolute",
                  opacity: 1 - resolveProgress,
                }}
              />
              <AbsoluteFill style={{ opacity: resolveProgress }}>
                <StaticNoise intensity={1} seedKey={`chance-l-${Math.floor(frame / 2)}`} tint="cyan" />
              </AbsoluteFill>
            </>
          ) : (
            <StaticNoise intensity={1} seedKey={`cycle-l-${Math.floor(frame / 2)}`} tint={cycleTint} />
          )}
        </div>
        <div style={{ width: "50%", height: "100%", position: "relative", overflow: "hidden" }}>
          {!cycling ? (
            <>
              <SmartImg
                src="assets/variant-b.png"
                label="VARIANT B"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  position: "absolute",
                  opacity: 1 - resolveProgress,
                }}
              />
              <AbsoluteFill style={{ opacity: resolveProgress }}>
                <StaticNoise intensity={1} seedKey={`chance-r-${Math.floor(frame / 2)}`} tint="coral" />
              </AbsoluteFill>
            </>
          ) : (
            <StaticNoise intensity={1} seedKey={`cycle-r-${Math.floor(frame / 2)}`} tint={cycleTint === "cyan" ? "coral" : "cyan"} />
          )}
        </div>
      </AbsoluteFill>

      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 0,
          bottom: 0,
          width: 4,
          background: "rgba(255,255,255,0.3)",
          transform: "translateX(-2px)",
        }}
      />

      {diceVisible && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "45%",
            transform: `translate(-50%, -50%) translateY(${diceY}px) rotate(${diceRot}deg)`,
            fontSize: 140,
            fontFamily: EMOJI_FONT_FAMILY,
            filter: `drop-shadow(0 10px 30px rgba(0,0,0,0.6))`,
          }}
        >
          🎲
        </div>
      )}

      {t >= neqAt && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: `translate(-50%, -50%) scale(${neqScale})`,
            fontFamily: FONT_LABEL,
            fontWeight: 800,
            fontSize: 140,
            color: COLORS.coral,
            textShadow: `0 0 30px ${COLORS.coral}`,
          }}
        >
          ≠
        </div>
      )}

      {t >= sec(10.5) && t < cycleEnd + 0.3 && (
        <div
          style={{
            position: "absolute",
            bottom: 260,
            left: "50%",
            transform: `translateX(-50%) scale(${
              cycling && Math.floor(frame / 3) % 2 === 0 ? 0.92 : 1
            })`,
            background: `linear-gradient(180deg, ${COLORS.coral}, #C7372A)`,
            color: COLORS.white,
            fontFamily: `${FONT_LABEL}, ${EMOJI_FONT_FAMILY}`,
            fontWeight: 800,
            fontSize: 38,
            padding: "20px 44px",
            borderRadius: 56,
            boxShadow: "0 12px 26px rgba(0,0,0,0.4)",
          }}
        >
          {"\uD83D\uDD04 Qayta"}
        </div>
      )}
    </AbsoluteFill>
  );
};
