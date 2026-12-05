import React, { useState } from "react";
import { staticFile } from "remotion";
import { COLORS, FONT_LABEL } from "../theme";

/**
 * Agar /public/assets/<src> topilmasa, labelli placeholder chizadi
 * (video baribir to'liq render bo'lishi uchun).
 * Remotion'da brauzer <img onError> ishlaganidan foydalanamiz.
 */
export const SmartImg: React.FC<{
  src: string; // public/ ichidagi nisbiy yo'l, masalan "assets/registon-girl.png"
  label: string; // placeholder uchun matn
  style?: React.CSSProperties;
  imgStyle?: React.CSSProperties;
}> = ({ src, label, style, imgStyle }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "repeating-linear-gradient(45deg, #1b2240, #1b2240 20px, #141935 20px, #141935 40px)",
          border: `2px dashed ${COLORS.cyan}`,
          color: COLORS.white,
          fontFamily: FONT_LABEL,
          fontWeight: 700,
          fontSize: 32,
          textAlign: "center",
          padding: 20,
          ...style,
        }}
      >
        [ {label} ]
      </div>
    );
  }

  return (
    // eslint-disable-next-line jsx-a11y/alt-text
    <img
      src={staticFile(src)}
      onError={() => setFailed(true)}
      style={{ ...style, ...imgStyle }}
    />
  );
};
