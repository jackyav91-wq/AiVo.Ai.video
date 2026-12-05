import React from "react";
import { COLORS, FONT_LABEL } from "../theme";

export const SectionLabel: React.FC<{ text: string }> = ({ text }) => {
  if (!text) return null;
  return (
    <div
      style={{
        position: "absolute",
        top: 190,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: 40,
          padding: "10px 24px",
          backdropFilter: "blur(6px)",
        }}
      >
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: COLORS.cyan,
            boxShadow: `0 0 10px ${COLORS.cyan}`,
          }}
        />
        <span
          style={{
            fontFamily: FONT_LABEL,
            fontWeight: 700,
            fontSize: 26,
            letterSpacing: 2,
            color: COLORS.white,
            textTransform: "uppercase",
          }}
        >
          {"\u2022 " + text}
        </span>
      </div>
    </div>
  );
};
