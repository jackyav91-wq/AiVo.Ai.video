import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_LABEL } from "../theme";
import { SmartImg } from "../components/SmartImg";
import { StaticNoise } from "../components/StaticNoise";
import { Sticker } from "../components/Sticker";
import { Arrow } from "../components/Arrow";
import { Sfx } from "../components/Sfx";
import { sec } from "../scenes";

const TERMINAL_TEXT =
  "> Registon oldida qizil ko\u2018ylakdagi qiz";

export const Scene4Drawing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const typeStart = sec(0.3);
  const typeEnd = sec(2.5);
  const typeProgress = interpolate(t, [typeStart, typeEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const charsShown = Math.round(typeProgress * TERMINAL_TEXT.length);
  const cursorBlink = Math.floor(frame / 8) % 2 === 0;

  const resolveStart = sec(3);
  const resolveEnd = sec(13);
  const resolveProgress = interpolate(t, [resolveStart, resolveEnd], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const step = Math.min(
    30,
    Math.max(
      1,
      Math.round(interpolate(t, [resolveStart, resolveEnd], [1, 30], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })),
    ),
  );

  const whiteFlash = interpolate(
    t,
    [resolveEnd - 0.1, resolveEnd, resolveEnd + 0.3],
    [0, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const keywordHold = sec(0.9); // har bir so'z shu vaqt davomida ko'rinadi
  const keywords = [
    { text: "qizil", at: sec(4) },
    { text: "qiz", at: sec(5) },
    { text: "Registon", at: sec(6) },
  ];

  return (
    <AbsoluteFill style={{ background: COLORS.bg }}>
      <Sfx name="whoosh" atFrame={Math.round(resolveEnd * fps)} volume={0.55} />
      {/* Terminal line */}
      <div
        style={{
          position: "absolute",
          top: 260,
          left: 70,
          right: 70,
          fontFamily: "monospace",
          fontSize: 34,
          color: COLORS.cyan,
          whiteSpace: "pre-wrap",
          display: "flex",
          alignItems: "center",
        }}
      >
        <span>{TERMINAL_TEXT.slice(0, charsShown)}</span>
        <span
          style={{
            display: "inline-block",
            width: "0.55em",
            height: "0.85em",
            marginLeft: 2,
            background: COLORS.cyan,
            opacity: cursorBlink ? 1 : 0,
          }}
        />
      </div>

      {/* Step counter */}
      <div
        style={{
          position: "absolute",
          top: 400,
          right: 90,
          fontFamily: FONT_LABEL,
          fontWeight: 700,
          fontSize: 30,
          color: COLORS.white,
          opacity: 0.8,
        }}
      >
        01 <Arrow size={24} color={COLORS.white} style={{ opacity: 0.8 }} /> {step}
      </div>

      {/* Resolving frame */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "52%",
          transform: "translate(-50%, -50%)",
          width: 700,
          height: 850,
          borderRadius: 32,
          overflow: "hidden",
          border: `2px solid rgba(255,255,255,0.1)`,
        }}
      >
        <SmartImg
          src="assets/registon-girl.png"
          label="REGISTON QIZ"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            position: "absolute",
            opacity: 1 - resolveProgress,
          }}
        />
        <AbsoluteFill style={{ opacity: resolveProgress }}>
          <StaticNoise intensity={1} seedKey={`draw-${Math.floor(frame / 2)}`} />
        </AbsoluteFill>
        <AbsoluteFill style={{ background: "#fff", opacity: whiteFlash }} />
      </div>

      {keywords.map((k, i) => {
        if (t < k.at || t > k.at + keywordHold) return null;
        const opacity = interpolate(
          t,
          [k.at, k.at + 0.3, k.at + keywordHold - 0.25, k.at + keywordHold],
          [0, 1, 1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        );
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: 330,
              left: 70,
              fontFamily: FONT_LABEL,
              fontWeight: 800,
              fontSize: 30,
              color: COLORS.cyan,
              textShadow: `0 0 16px ${COLORS.cyan}`,
              opacity,
            }}
          >
            {k.text}
          </div>
        );
      })}

      {t >= resolveEnd && (
        <Sticker
          appearFrame={Math.round(resolveEnd * fps)}
          text="✨ Tayyor"
          bg={`linear-gradient(180deg, #fff, #E2F7FF)`}
          color="#06313A"
          top={150}
          right={70}
          rotate={5}
        />
      )}
    </AbsoluteFill>
  );
};
