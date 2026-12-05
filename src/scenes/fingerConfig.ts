// six-fingers.jpg uchun barmoq uchlarining taxminiy nisbiy koordinatalari
// (rasmning o'zi bo'yicha, 0..1). Foydalanuvchi aytganidek, bular keyinchalik
// nozik sozlanishi mumkin - faqat shu massivni o'zgartirish kifoya.
// Rasm manbai: 1536x2752 (bosh barmoq chapda, 6-barmoq kaftning tashqi chetida).

export interface FingerPoint {
  n: number; // sanoq raqami (1..6)
  x: number; // 0..1, rasm kengligiga nisbatan
  y: number; // 0..1, rasm balandligiga nisbatan
  isExtra?: boolean; // 6-barmoq (qo'shimcha, qizil portlaydi)
}

export const FINGER_POINTS: FingerPoint[] = [
  { n: 1, x: 0.09, y: 0.44 }, // bosh barmoq
  { n: 2, x: 0.31, y: 0.22 }, // ko'rsatkich barmoq
  { n: 3, x: 0.49, y: 0.2 }, // o'rta barmoq
  { n: 4, x: 0.65, y: 0.22 }, // nomsiz barmoq
  { n: 5, x: 0.8, y: 0.27 }, // jimjilloq
  { n: 6, x: 0.9, y: 0.41, isExtra: true }, // qo'shimcha barmoq (kaftning o'rtasida, jimjilloq bilan nomsiz orasida, pastroq)
];

// Zoom qilingan hudud: rasmning yuqori 55% qismi (barmoq uchlari joylashgan joy).
// Bu hudud kadrni to'ldirishi uchun crop/scale qilinadi, va koordinatalar
// shu cropga nisbatan qayta hisoblanadi (pastdagi helper orqali).
export const FINGER_ZOOM_REGION = {
  top: 0, // rasmning 0% dan
  height: 0.55, // 55% balandligigacha
};

export const mapFingerToZoomedFrame = (
  p: FingerPoint,
  frameW: number,
  frameH: number,
) => {
  const regionTop = FINGER_ZOOM_REGION.top;
  const regionH = FINGER_ZOOM_REGION.height;
  const yInRegion = (p.y - regionTop) / regionH; // 0..1 ichida, agar nuqta region ichida bo'lsa
  return {
    x: p.x * frameW,
    y: yInRegion * frameH,
  };
};
