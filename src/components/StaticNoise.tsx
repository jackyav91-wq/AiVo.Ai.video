import React, { useMemo } from "react";
import { random } from "remotion";

/**
 * TV-static ko'rinishidagi rangli nuqtalar. `intensity` 0..1 - rasm
 * nechog'li "static" ichida ko'milganini bildiradi (dissolve/resolve uchun).
 * `seedKey` har kadr uchun boshqa pattern berish uchun tashqaridan uzatiladi.
 */
export const StaticNoise: React.FC<{
  intensity: number; // 0..1
  seedKey: number | string;
  tint?: "cyan" | "coral" | "none";
}> = ({ intensity, seedKey, tint = "none" }) => {
  const dots = useMemo(() => {
    const count = 900;
    const arr: { x: number; y: number; c: string; r: number }[] = [];
    for (let i = 0; i < count; i++) {
      const g = Math.floor(random(`static-g-${seedKey}-${i}`) * 255);
      let color = `rgb(${g},${g},${g})`;
      if (tint === "cyan") color = `rgb(${g * 0.3},${g},${g})`;
      if (tint === "coral") color = `rgb(${g},${g * 0.45},${g * 0.4})`;
      arr.push({
        x: random(`static-x-${seedKey}-${i}`) * 100,
        y: random(`static-y-${seedKey}-${i}`) * 100,
        c: color,
        r: 1.5 + random(`static-r-${seedKey}-${i}`) * 2.5,
      });
    }
    return arr;
  }, [seedKey, tint]);

  if (intensity <= 0) return null;

  return (
    <svg
      width="100%"
      height="100%"
      style={{
        position: "absolute",
        inset: 0,
        opacity: Math.min(1, Math.max(0, intensity)),
      }}
    >
      <rect width="100%" height="100%" fill="#05070f" />
      {dots.map((d, i) => (
        <circle key={i} cx={`${d.x}%`} cy={`${d.y}%`} r={d.r} fill={d.c} />
      ))}
    </svg>
  );
};
