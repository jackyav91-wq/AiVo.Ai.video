import React from "react";

/**
 * A handful of symbol glyphs drawn with inline SVG instead of plain text.
 * This sandbox's installed fonts (Noto Sans and the Noto Color Emoji
 * subset) only cover true pictographic emoji, not generic dingbat/symbol
 * codepoints like U+2192 (arrow), U+2713 (check), U+2715 (cross), and
 * U+2260 (not-equal) — those render as tofu boxes as plain text. Each
 * icon below renders the same visual shape with vector paths, which has
 * no font-coverage dependency.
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

export const CheckIcon: React.FC<{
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
      d="M4 13l5 5L20 6"
      stroke={color}
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

export const CrossIcon: React.FC<{
  size?: number;
  color?: string;
  strokeWidth?: number;
  style?: React.CSSProperties;
}> = ({ size = 28, color = "currentColor", strokeWidth = 3, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    style={{ display: "inline-block", verticalAlign: "middle", ...style }}
  >
    <path
      d="M5 5l14 14M19 5L5 19"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

export const NotEqualIcon: React.FC<{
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
      d="M4 10h16M4 14h16M8 20L16 4"
      stroke={color}
      strokeWidth={2.4}
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);
