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
import { Sticker } from "../components/Sticker";
import { Sfx } from "../components/Sfx";
import { CrossIcon } from "../components/Arrow";
import { sec } from "../scenes";
import { FINGER_POINTS, mapFingerToZoomedFrame } from "./fingerConfig";

const FRAME_W = 900;
const FRAME_H = 1100;

export const Scene6Mistake: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Zoom-in to fingertip region before counting starts
  const zoomStart = sec(0.2);
  const zoomEnd = sec(1.2);
  const zoomProgress = interpolate(t, [zoomStart, zoomEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const frameScale = interpolate(zoomProgress, [0, 1], [1.15, 1]);

  const countStart = sec(1.5);
  const perCount = sec(0.55);

  const explodeAt = countStart + 5 * perCount; // "6!" paydo bo'lgandan keyin
  const impactLocal = t - explodeAt;
  const shaking = impactLocal >= 0 && impactLocal < 0.15;
  const shakeX = shaking ? Math.sin(frame * 10) * 12 : 0;
  const shakeY = shaking ? Math.cos(frame * 12) * 9 : 0;

  const crossAt = explodeAt + 0.3;
  const crossScale = spring({
    frame: frame - Math.round(crossAt * fps),
    fps,
    config: { damping: 8, stiffness: 200 },
    durationInFrames: 10,
  });

  // Book section
  const bookAt = sec(8);
  const bookLocal = frame - Math.round(bookAt * fps);
  const bookOpen = interpolate(bookLocal, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bookCrossAt = bookAt + 2.2;
  const bookCrossProgress = interpolate(
    t,
    [bookCrossAt, bookCrossAt + 0.3],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Hand carousel
  const carouselAt = sec(11);
  const carouselActive = t >= carouselAt;
  const carouselIdx = Math.floor((frame - Math.round(carouselAt * fps)) / 10) % 4;

  return (
    <AbsoluteFill style={{ background: COLORS.bg }}>
      <Sfx name="error-buzz" atFrame={Math.round(explodeAt * fps)} volume={0.6} />
      <Sfx name="whoosh" atFrame={Math.round(crossAt * fps)} volume={0.5} />
      <Sfx name="pop" atFrame={Math.round(carouselAt * fps)} volume={0.45} />
      {t < sec(7.5) && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "38%",
            transform: `translate(-50%, -50%) scale(${frameScale}) translate(${shakeX}px, ${shakeY}px)`,
            width: FRAME_W,
            height: FRAME_H,
            borderRadius: 28,
            overflow: "hidden",
            border: "2px solid rgba(255,255,255,0.12)",
          }}
        >
          <SmartImg
            src="assets/six-fingers.jpg"
            label="6 BARMOQLI QO'L"
            style={{
              position: "absolute",
              width: "100%",
              height: "180%",
              top: "-10%",
              objectFit: "cover",
            }}
          />

          {FINGER_POINTS.map((p) => {
            const pos = mapFingerToZoomedFrame(p, FRAME_W, FRAME_H);
            const appearAt = countStart + (p.n - 1) * perCount;
            const local = t - appearAt;
            if (local < 0) return null;
            const pop = Math.min(1, local / 0.15);
            const isExploding = p.isExtra && impactLocal >= 0;
            return (
              <div
                key={p.n}
                style={{
                  position: "absolute",
                  left: pos.x,
                  top: pos.y - 70,
                  transform: `translate(-50%, -50%) scale(${
                    isExploding ? 1 + Math.min(impactLocal, 0.3) * 2 : pop
                  })`,
                  fontFamily: FONT_LABEL,
                  fontWeight: 800,
                  fontSize: 64,
                  color: isExploding ? COLORS.red : COLORS.white,
                  textShadow: isExploding
                    ? `0 0 30px ${COLORS.red}`
                    : "0 4px 10px rgba(0,0,0,0.6)",
                  opacity: isExploding
                    ? interpolate(impactLocal, [0, 0.6], [1, 0], {
                        extrapolateRight: "clamp",
                      })
                    : 1,
                }}
              >
                {p.n === 6 ? "6!" : p.n}
              </div>
            );
          })}
        </div>
      )}

      {crossAt > 0 && t >= crossAt && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "46%",
            transform: `translate(-50%, -50%) scale(${crossScale}) rotate(10deg)`,
            filter: `drop-shadow(0 0 30px ${COLORS.red})`,
          }}
        >
          <CrossIcon size={220} color={COLORS.red} strokeWidth={4} />
        </div>
      )}

      {t >= bookAt && t < sec(11) && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
          <div style={{ position: "relative", width: 480, height: 360 }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(145deg, #D9C9A3, #B8A074)",
                borderRadius: 16,
                transform: `rotateY(${interpolate(bookOpen, [0, 1], [0, -25])}deg)`,
                boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 24,
                left: 24,
                right: 24,
                bottom: 24,
                background: "#FFFDF6",
                borderRadius: 8,
                opacity: bookOpen,
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: -60,
                left: 0,
                right: 0,
                textAlign: "center",
                fontFamily: FONT_LABEL,
                fontWeight: 800,
                fontSize: 40,
                color: COLORS.white,
              }}
            >
              Qoida
            </div>
            {bookCrossProgress > 0 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    width: `${bookCrossProgress * 100}%`,
                    height: 8,
                    background: COLORS.red,
                    transform: "rotate(-18deg)",
                    boxShadow: `0 0 14px ${COLORS.red}`,
                  }}
                />
              </div>
            )}
          </div>
        </AbsoluteFill>
      )}

      {carouselActive && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
          <div
            style={{
              width: 420,
              height: 540,
              borderRadius: 24,
              background: `linear-gradient(145deg, #1c2448, #121833)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `rotateY(${(carouselIdx % 2 === 0 ? 1 : -1) * 8}deg)`,
              boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
            }}
          >
            <span style={{ fontSize: 140, fontFamily: EMOJI_FONT_FAMILY }}>
              {["✋", "✌️", "👌", "✍️"][carouselIdx]}
            </span>
          </div>
          <Sticker
            appearFrame={Math.round(carouselAt * fps)}
            text="O‘xshashlik"
            bg={`linear-gradient(180deg, ${COLORS.cyan}, #0E9DB8)`}
            color="#06313A"
            top={200}
            left={0}
            right={0}
            rotate={0}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
