import React from "react";
import { EMOJI_FONT_FAMILY } from "../loadFont";

/**
 * Tizimda emoji shrifti bo'lmagan render muhitlarida pictographic emoji
 * (⏱✨🪄🎲✋✌️👌✍️👆 va h.k.) tofu-box bo'lib chiqmasligi uchun, ularni
 * shu komponent orqali local Noto Color Emoji subset shrifti bilan chiqaramiz.
 * Oddiy matn/belgilar (✕, ✓, —, •) uchun kerak emas — ular Noto Sans'da bor.
 */
export const Emoji: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <span style={{ fontFamily: EMOJI_FONT_FAMILY, ...style }}>{children}</span>
);
