import { sec } from "./scenes";

export interface CaptionChunk {
  text: string;
  start: number; // seconds, ORIGINAL 90s scenario timing (scaled automatically)
  end: number;
  keyword?: boolean;
}

// Timings below are even subdivisions of each scene's original-scenario window.
// Adjust `start`/`end` per chunk once the voiceover is final; everything is
// expressed in the original 90s timeline and auto-scaled to the real 105.3s audio.

const evenly = (
  words: { text: string; keyword?: boolean }[],
  from: number,
  to: number,
): CaptionChunk[] => {
  const span = (to - from) / words.length;
  return words.map((w, i) => ({
    text: w.text,
    keyword: w.keyword,
    start: from + i * span,
    end: from + (i + 1) * span,
  }));
};

export const captions: CaptionChunk[] = [
  // Scene 1 — Hook (0–6s)
  ...evenly(
    [
      { text: "Bu rasmni AI" },
      { text: "o\u2018n soniyada", keyword: true },
      { text: "chizdi." },
      { text: "Lekin u chizishni" },
      { text: "mana shundan \u2014" },
      { text: "tartibsiz", keyword: true },
      { text: "nuqtalardan", keyword: true },
      { text: "boshlagan." },
    ],
    0,
    6,
  ),

  // Scene 2 — Question (6–10s)
  ...evenly(
    [
      { text: "AI rasmni" },
      { text: "qanday chizadi?" },
      { text: "Oddiy tilda", keyword: true },
      { text: "tushuntiraman." },
    ],
    6,
    10,
  ),

  // Scene 3 — Learning (10–24s)
  ...evenly(
    [
      { text: "AI millionlab", keyword: true },
      { text: "rasmlarni izohi bilan" },
      { text: "ko\u2018rgan." },
      { text: "Lekin eng muhimi \u2014" },
      { text: "u bitta mahoratni" },
      { text: "o\u2018rgangan:" },
      { text: "nuqtalarga ko\u2018milgan" },
      { text: "rasmni" },
      { text: "qadamma-qadam" },
      { text: "tozalash.", keyword: true },
    ],
    10,
    24,
  ),

  // Scene 4 — Drawing (24–40s)
  ...evenly(
    [
      { text: "Siz matn yozasiz." },
      { text: "AI esa" },
      { text: "tartibsiz nuqtalardan", keyword: true },
      { text: "boshlaydi" },
      { text: "va har qadamda" },
      { text: "ularni ozgina" },
      { text: "tartibga soladi." },
      { text: "Sizning matningiz" },
      { text: "unga yo\u2018l ko\u2018rsatadi:", keyword: true },
      { text: "qayerda qizil rang," },
      { text: "qayerda odam," },
      { text: "qayerda bino" },
      { text: "bo\u2018lishi kerak." },
      { text: "O\u2018nlab qadamdan keyin \u2014" },
      { text: "tayyor rasm.", keyword: true },
    ],
    24,
    40,
  ),

  // Scene 5 — Chance (40–56s)
  ...evenly(
    [
      { text: "Bir qiziq narsa:" },
      { text: "bir xil matnni" },
      { text: "ikki marta yozsangiz," },
      { text: "ikki xil rasm", keyword: true },
      { text: "chiqadi." },
      { text: "Nega?" },
      { text: "Chunki har safar" },
      { text: "boshlang\u2018ich nuqtalar" },
      { text: "boshqacha bo\u2018ladi." },
      { text: "Nuqtalar boshqa \u2014", keyword: true },
      { text: "rasm ham boshqa." },
      { text: "Shuning uchun" },
      { text: "natija yoqmasa," },
      { text: "qayta bosing:", keyword: true },
      { text: "AI yangi nuqtalardan" },
      { text: "yangi rasm chizadi." },
    ],
    40,
    56,
  ),

  // Scene 6 — Mistake (56–71s)
  ...evenly(
    [
      { text: "Unda nega AI" },
      { text: "ba\u2019zan" },
      { text: "oltita barmoq", keyword: true },
      { text: "chizadi?" },
      { text: "Chunki u" },
      { text: "\u201cqo\u2018lda beshta barmoq" },
      { text: "bo\u2018ladi\u201d degan" },
      { text: "qoidani bilmaydi.", keyword: true },
      { text: "U faqat" },
      { text: "o\u2018xshashlikni", keyword: true },
      { text: "eslab qolgan." },
      { text: "Suratlarda esa" },
      { text: "qo\u2018llar har xil:" },
      { text: "yarmi yashiringan," },
      { text: "bir-biriga chalkashgan." },
      { text: "Shuning uchun adashadi." },
    ],
    56,
    71,
  ),

  // Scene 7 — Summary (71–86s)
  ...evenly(
    [
      { text: "Xulosa:" },
      { text: "AI rasmni chizmaydi \u2014" },
      { text: "tartibsiz nuqtalardan", keyword: true },
      { text: "tozalab chiqaradi." },
      { text: "Matningiz unga" },
      { text: "yo\u2018l ko\u2018rsatadi,", keyword: true },
      { text: "nuqtalar esa" },
      { text: "har safar yangi rasm beradi." },
      { text: "Sizga qaysi biri" },
      { text: "yangilik bo\u2018ldi?" },
      { text: "Izohda raqamini", keyword: true },
      { text: "yozing." },
    ],
    71,
    86,
  ),

  // Scene 8 — Outro (86–90s)
  ...evenly(
    [{ text: "AiVo \u2014" }, { text: "AI\u2019ni oddiy tilda." }],
    86,
    90,
  ),
];

// Helper: scaled start/end in real seconds for the actual (105.3s) audio.
export const scaledCaptions = captions.map((c) => ({
  ...c,
  start: sec(c.start),
  end: sec(c.end),
}));
