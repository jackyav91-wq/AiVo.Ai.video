import { loadFont } from "@remotion/google-fonts/Montserrat";
import { staticFile } from "remotion";

// ExtraBold caption va SemiBold label uchun kerakli weight'larni yuklaymiz.
const { fontFamily } = loadFont("normal", {
  weights: ["600", "700", "800"],
});

export const MONTSERRAT_FONT_FAMILY = fontFamily;

// Sandbox render muhitida tizimda emoji shrift yo'q (faqat Noto Sans bor),
// shu sababli pictographic emoji (⏱✨🪄🎲✋✌️👌✍️👆 va h.k.) tofu-box bo'lib
// chiqadi. Noto Color Emoji'ning kerakli belgilar subset'ini local @font-face
// orqali yuklaymiz — faqat shu belgilar uchun ishlatiladi (EMOJI_FONT_FAMILY).
export const EMOJI_FONT_FAMILY = "NotoColorEmojiSubset";

if (typeof document !== "undefined") {
  const styleId = "emoji-font-face";
  if (!document.getElementById(styleId)) {
    const style = document.createElement("style");
    style.id = styleId;
    style.textContent = `
      @font-face {
        font-family: "${EMOJI_FONT_FAMILY}";
        src: url("${staticFile("fonts/noto-emoji-subset.ttf")}") format("truetype");
      }
    `;
    document.head.appendChild(style);
  }
}
