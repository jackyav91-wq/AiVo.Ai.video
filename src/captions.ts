// Auto-generated from real voiceover pause/speech-segment detection
// (ffmpeg silencedetect on public/assets/voiceover.wav), so each caption
// chunk's start/end lines up with when that phrase is actually spoken,
// instead of a naive even split across each scene's fixed time window.
// Timestamps below are REAL seconds already (no further SCALE needed).

export interface CaptionChunk {
  text: string;
  start: number; // real seconds
  end: number; // real seconds
  keyword?: boolean;
}

export const scaledCaptions: CaptionChunk[] = [
  // Scene: hook
  { text: "Bu rasmni AI", start: 0.000, end: 0.720 },
  { text: "o\u2018n soniyada", start: 0.720, end: 1.440, keyword: true },
  { text: "chizdi.", start: 1.610, end: 1.951 },
  { text: "Lekin u chizishni", start: 1.951, end: 2.780 },
  { text: "mana shundan \u2014", start: 3.580, end: 4.250 },
  { text: "tartibsiz", start: 4.250, end: 4.680, keyword: true },
  { text: "nuqtalardan", start: 5.170, end: 5.730, keyword: true },
  { text: "boshlagan.", start: 6.140, end: 7.850 },

  // Scene: question
  { text: "AI rasmni", start: 9.050, end: 9.189 },
  { text: "qanday chizadi?", start: 9.189, end: 9.420 },
  { text: "Oddiy tilda", start: 9.810, end: 10.435, keyword: true },
  { text: "tushuntiraman.", start: 10.435, end: 11.230 },

  // Scene: learning
  { text: "AI millionlab", start: 11.940, end: 14.640, keyword: true },
  { text: "rasmlarni izohi bilan", start: 14.890, end: 16.400 },
  { text: "ko\u2018rgan.", start: 16.540, end: 17.560 },
  { text: "Lekin eng muhimi \u2014", start: 18.300, end: 18.580 },
  { text: "u bitta mahoratni", start: 18.740, end: 19.390 },
  { text: "o\u2018rgangan:", start: 19.780, end: 20.150 },
  { text: "nuqtalarga ko\u2018milgan", start: 20.330, end: 21.480 },
  { text: "rasmni", start: 22.170, end: 23.810 },
  { text: "qadamma-qadam", start: 24.180, end: 25.700 },
  { text: "tozalash.", start: 26.620, end: 28.070, keyword: true },

  // Scene: drawing
  { text: "Siz matn yozasiz.", start: 28.630, end: 29.162 },
  { text: "AI esa", start: 29.162, end: 29.350 },
  { text: "tartibsiz nuqtalardan", start: 29.500, end: 30.655, keyword: true },
  { text: "boshlaydi", start: 30.655, end: 31.150 },
  { text: "va har qadamda", start: 31.440, end: 32.124 },
  { text: "ularni ozgina", start: 32.124, end: 32.760 },
  { text: "tartibga soladi.", start: 33.060, end: 34.320 },
  { text: "Sizning matningiz", start: 35.120, end: 36.370 },
  { text: "unga yo\u2018l ko\u2018rsatadi:", start: 36.610, end: 37.430, keyword: true },
  { text: "qayerda qizil rang,", start: 38.030, end: 39.190 },
  { text: "qayerda odam,", start: 39.590, end: 40.610 },
  { text: "qayerda bino", start: 40.770, end: 42.600 },
  { text: "bo\u2018lishi kerak.", start: 43.360, end: 44.710 },
  { text: "O\u2018nlab qadamdan keyin \u2014", start: 45.080, end: 45.890 },
  { text: "tayyor rasm.", start: 46.790, end: 47.540, keyword: true },

  // Scene: chance
  { text: "Bir qiziq narsa:", start: 47.930, end: 48.511 },
  { text: "bir xil matnni", start: 48.511, end: 49.020 },
  { text: "ikki marta yozsangiz,", start: 49.150, end: 49.866 },
  { text: "ikki xil rasm", start: 49.866, end: 50.310, keyword: true },
  { text: "chiqadi.", start: 50.590, end: 51.132 },
  { text: "Nega?", start: 51.132, end: 51.470 },
  { text: "Chunki har safar", start: 52.300, end: 52.421 },
  { text: "boshlang\u2018ich nuqtalar", start: 52.421, end: 52.580 },
  { text: "boshqacha bo\u2018ladi.", start: 53.350, end: 54.640 },
  { text: "Nuqtalar boshqa \u2014", start: 54.800, end: 56.700, keyword: true },
  { text: "rasm ham boshqa.", start: 57.490, end: 59.650 },
  { text: "Shuning uchun", start: 60.480, end: 61.940 },
  { text: "natija yoqmasa,", start: 62.190, end: 62.830 },
  { text: "qayta bosing:", start: 63.240, end: 63.680, keyword: true },
  { text: "AI yangi nuqtalardan", start: 63.950, end: 65.050 },
  { text: "yangi rasm chizadi.", start: 65.230, end: 66.340 },

  // Scene: mistake
  { text: "Unda nega AI", start: 67.380, end: 67.773 },
  { text: "ba\u2019zan", start: 67.773, end: 67.970 },
  { text: "oltita barmoq", start: 68.230, end: 69.190, keyword: true },
  { text: "chizadi?", start: 69.190, end: 69.780 },
  { text: "Chunki u", start: 69.910, end: 70.233 },
  { text: "\u201cqo\u2018lda beshta barmoq", start: 70.233, end: 71.080 },
  { text: "bo\u2018ladi\u201d degan", start: 71.910, end: 72.185 },
  { text: "qoidani bilmaydi.", start: 72.185, end: 72.520, keyword: true },
  { text: "U faqat", start: 72.730, end: 73.717 },
  { text: "o\u2018xshashlikni", start: 73.717, end: 75.550, keyword: true },
  { text: "eslab qolgan.", start: 76.170, end: 76.396 },
  { text: "Suratlarda esa", start: 76.396, end: 76.640 },
  { text: "qo\u2018llar har xil:", start: 76.940, end: 77.622 },
  { text: "yarmi yashiringan,", start: 77.622, end: 78.390 },
  { text: "bir-biriga chalkashgan.", start: 79.060, end: 80.650 },
  { text: "Shuning uchun adashadi.", start: 81.020, end: 83.680 },

  // Scene: summary
  { text: "Xulosa:", start: 83.820, end: 84.077 },
  { text: "AI rasmni chizmaydi \u2014", start: 84.077, end: 84.850 },
  { text: "tartibsiz nuqtalardan", start: 85.750, end: 86.140, keyword: true },
  { text: "tozalab chiqaradi.", start: 86.880, end: 87.320 },
  { text: "Matningiz unga", start: 87.590, end: 88.640 },
  { text: "yo\u2018l ko\u2018rsatadi,", start: 88.980, end: 91.060, keyword: true },
  { text: "nuqtalar esa", start: 91.730, end: 93.440 },
  { text: "har safar yangi rasm beradi.", start: 93.930, end: 95.330 },
  { text: "Sizga qaysi biri", start: 95.630, end: 96.680 },
  { text: "yangilik bo\u2018ldi?", start: 97.730, end: 98.180 },
  { text: "Izohda raqamini", start: 98.370, end: 99.490, keyword: true },
  { text: "yozing.", start: 100.230, end: 101.450 },

  // Scene: outro
  { text: "AiVo \u2014", start: 102.320, end: 104.030 },
  { text: "AI\u2019ni oddiy tilda.", start: 104.400, end: 105.090 },

];
