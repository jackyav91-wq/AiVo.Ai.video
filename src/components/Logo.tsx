import React from "react";
import { COLORS, FONT_LABEL } from "../theme";

/**
 * Logotip bo'lmasa (public/assets/aivo-logo.png yo'q bo'lsa) matnli
 * placeholder ko'rsatiladi, shunda ham video to'liq render bo'ladi.
 */
export const Logo: React.FC<{ size?: number }> = ({ size = 80 }) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 70,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <LogoMark size={size} />
    </div>
  );
};

export const LogoMark: React.FC<{ size: number }> = ({ size }) => {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.22,
        background: "linear-gradient(145deg, #121833, #0A0E22)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: `0 0 ${size * 0.4}px rgba(34,211,238,0.35)`,
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <span
        style={{
          fontFamily: FONT_LABEL,
          fontWeight: 800,
          fontSize: size * 0.34,
          color: COLORS.white,
          letterSpacing: -1,
        }}
      >
        Ai
        <span style={{ color: COLORS.cyan }}>Vo</span>
      </span>
    </div>
  );
};
