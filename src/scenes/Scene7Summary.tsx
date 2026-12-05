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
import { Arrow } from "../components/Arrow";
import { Sfx } from "../components/Sfx";
import { sec } from "../scenes";

const CARDS: {
  emoji: string;
  title: string;
  subPre: string;
  subArrow?: boolean;
  subPost: string;
}[] = [
  {
    emoji: "\uD83D\uDCDA",
    title: "O\u2018rganish",
    subPre: "millionlab rasm + izoh",
    subPost: "",
  },
  {
    emoji: "\uD83C\uDF2B",
    title: "Chizish",
    subPre: "nuqtalar ",
    subArrow: true,
    subPost: " rasm",
  },
  {
    emoji: "\uD83C\uDFB2",
    title: "Tasodif",
    subPre: "yangi nuqtalar = yangi rasm",
    subPost: "",
  },
  {
    emoji: "\u270B",
    title: "Xato",
    subPre: "qoida emas, o\u2018xshashlik",
    subPost: "",
  },
];

export const Scene7Summary: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const pointerAt = sec(11);
  const pointerWobble = Math.sin(frame / 8) * 8;

  return (
    <AbsoluteFill style={{ background: COLORS.bg }}>
      {CARDS.map((_, i) => (
        <Sfx
          key={i}
          name="pop"
          atFrame={Math.round((sec(0.5) + i * sec(1.0)) * fps)}
          volume={0.45}
        />
      ))}
      <div
        style={{
          position: "absolute",
          top: 320,
          left: 70,
          right: 70,
          display: "flex",
          flexDirection: "column",
          gap: 28,
        }}
      >
        {CARDS.map((c, i) => {
          const appearAt = sec(0.5) + i * sec(1.0);
          const local = frame - Math.round(appearAt * fps);
          if (local < 0) return null;
          const pop = spring({
            frame: local,
            fps,
            config: { damping: 10, stiffness: 170, mass: 0.7 },
            durationInFrames: 14,
          });
          const scale = interpolate(pop, [0, 1], [0, 1]);
          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 28,
                padding: "26px 32px",
                transform: `scale(${scale})`,
                boxShadow: `0 0 30px rgba(34,211,238,0.12)`,
              }}
            >
              <span style={{ fontSize: 64, fontFamily: EMOJI_FONT_FAMILY }}>{c.emoji}</span>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontFamily: FONT_LABEL,
                    fontWeight: 800,
                    fontSize: 40,
                    color: COLORS.white,
                  }}
                >
                  {c.title}
                </span>
                <span
                  style={{
                    fontFamily: FONT_LABEL,
                    fontWeight: 600,
                    fontSize: 26,
                    color: "rgba(255,255,255,0.7)",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  {c.subPre}
                  {c.subArrow && (
                    <Arrow size={18} color="rgba(255,255,255,0.7)" />
                  )}
                  {c.subPost}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          top: 1280,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 24,
        }}
      >
        {["01", "02", "03", "04"].map((n, i) => {
          const pulseAt = sec(9) + i * sec(0.4);
          const dist = Math.abs(t - pulseAt);
          const pulse = dist < 0.3 ? interpolate(dist, [0, 0.3], [1, 0]) : 0;
          return (
            <span
              key={n}
              style={{
                fontFamily: FONT_LABEL,
                fontWeight: 800,
                fontSize: 36,
                color: COLORS.cyan,
                opacity: 0.5 + pulse * 0.5,
                transform: `scale(${1 + pulse * 0.3})`,
              }}
            >
              {n}
            </span>
          );
        })}
      </div>

      {t >= pointerAt && (
        <div
          style={{
            position: "absolute",
            top: 1130,
            left: "50%",
            transform: `translateX(-50%) rotate(${pointerWobble}deg)`,
            fontSize: 70,
            fontFamily: EMOJI_FONT_FAMILY,
          }}
        >
          👆
        </div>
      )}

      {t >= pointerAt && (
        <div
          style={{
            position: "absolute",
            top: 1200,
            left: "50%",
            transform: "translateX(-50%)",
            background: `linear-gradient(180deg, ${COLORS.coral}, #C7372A)`,
            color: COLORS.white,
            fontFamily: FONT_LABEL,
            fontWeight: 800,
            fontSize: 32,
            padding: "16px 32px",
            borderRadius: 48,
            whiteSpace: "nowrap",
          }}
        >
          Izohga yozing
        </div>
      )}
    </AbsoluteFill>
  );
};
