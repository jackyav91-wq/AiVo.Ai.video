import React from "react";

/**
 * A right-pointing arrow drawn with SVG instead of the U+2192 glyph.
 * The sandbox's installed fonts (Noto Sans and the Noto Color Emoji
 * subset) do not include a glyph for U+2192, so any text rendering of
 * "\u2192" shows as a tofu box. This component renders the same visual
 * shape with inline SVG, which has no font-coverage dependency.
 */
export const Arrow: React.FC<{
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ size = 28, color = "currentColor", style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    style={{ display: "inline-block", verticalAlign: "middle", ...style }}
  >
    <path
      d="M4 12h15M13 5l7 7-7 7"
      stroke={color}
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);
