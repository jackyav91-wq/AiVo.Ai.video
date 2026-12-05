import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, random } from "remotion";

/**
 * Doimiy harakatlanuvchi film-grain overlay.
 * Har N kadrda random seed almashadi, shunda ekran hech qachon to'liq tin bo'lmaydi.
 */
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.05 }) => {
  const frame = useCurrentFrame();
  const seed = Math.floor(frame / 2); // ~15 marta/sek yangilanadi

  const dots = useMemo(() => {
    const arr: { x: number; y: number; o: number }[] = [];
    for (let i = 0; i < 160; i++) {
      arr.push({
        x: random(`grain-x-${seed}-${i}`) * 100,
        y: random(`grain-y-${seed}-${i}`) * 100,
        o: random(`grain-o-${seed}-${i}`),
      });
    }
    return arr;
  }, [seed]);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "overlay" }}>
      <svg width="100%" height="100%" style={{ opacity }}>
        {dots.map((d, i) => (
          <circle
            key={i}
            cx={`${d.x}%`}
            cy={`${d.y}%`}
            r={1 + d.o}
            fill="#ffffff"
            opacity={d.o}
          />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
