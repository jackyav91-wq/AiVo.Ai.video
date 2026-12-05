// Sahna vaqtlari (soniyalarda). Asl scenario 90s uchun yozilgan edi,
// ovoz yozuvi 105.3s bo'lgani uchun barcha vaqtlar x1.1689 (105/90) nisbatida cho'zildi.
// Ovozni tinglab bu qiymatlarni to'g'ridan-to'g'ri shu yerda o'zgartiring (frame = sekund * FPS).

export const FPS = 30;
export const SCALE = 105.3 / 90; // asl 90s scenario -> haqiqiy 105.3s ovoz

export const sec = (s: number) => s * SCALE;
export const frame = (s: number) => Math.round(sec(s) * FPS);

export type SceneId =
  | "hook"
  | "question"
  | "learning"
  | "drawing"
  | "chance"
  | "mistake"
  | "summary"
  | "outro";

export interface SceneConfig {
  id: SceneId;
  label: string; // section pill text, e.g. "01 / O'RGANISH"
  startSec: number; // original-scenario seconds (pre-scale)
  endSec: number;
}

// Original (90s) scenario boundaries, scaled at render time via `sec()`.
export const scenes: SceneConfig[] = [
  { id: "hook", label: "", startSec: 0, endSec: 6 },
  { id: "question", label: "", startSec: 6, endSec: 10 },
  { id: "learning", label: "01 / O\u2018RGANISH", startSec: 10, endSec: 24 },
  { id: "drawing", label: "02 / CHIZISH", startSec: 24, endSec: 40 },
  { id: "chance", label: "03 / TASODIF", startSec: 40, endSec: 56 },
  { id: "mistake", label: "04 / XATO", startSec: 56, endSec: 71 },
  { id: "summary", label: "XULOSA", startSec: 71, endSec: 86 },
  { id: "outro", label: "", startSec: 86, endSec: 90 },
];

export const totalDurationSec = sec(90);
export const totalDurationFrames = Math.round(totalDurationSec * FPS);

export const sceneFrames = scenes.map((s) => ({
  ...s,
  fromFrame: frame(s.startSec),
  durationInFrames: frame(s.endSec) - frame(s.startSec),
}));
