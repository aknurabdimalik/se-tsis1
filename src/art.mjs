// Illustrations drawn for this site. All are decorative, so screen readers skip them.
const C = { night: "#24251a", olive: "#3b3d25", moss: "#5c5a35", khaki: "#8f875a", sand: "#cfc596", pale: "#ece6cc", blush: "#eeb9a3" };
const svg = (cls, box, body, more = "") => `<svg class="${cls}" viewBox="${box}" aria-hidden="true" focusable="false"${more}>${body}</svg>`;
const rect = (x, y, w, h, fill, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const circle = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const line = (d, stroke, w) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

// A curtain is a row of folds gathered at a tie. Each fold has a lit and a shaded side.
export function curtain(side) {
  const strips = 24;
  const shades = ["#5c5734", "#7d764b", "#a39a69", "#8a8255", "#5f5a37", "#464326"];
  const edge = (i) => {
    const t = i / strips;
    return { top: t * 300, tie: t * 82, low: t * 150 };
  };
  let folds = "";
  for (let i = 0; i < strips; i++) {
    const a = edge(i), b = edge(i + 1.15);
    folds += path(`M${a.top} 0C${a.top} 300 ${a.tie} 380 ${a.tie} 520C${a.tie} 600 ${a.low} 640 ${a.low} 800H${b.low}C${b.low} 640 ${b.tie} 600 ${b.tie} 520C${b.tie} 380 ${b.top} 300 ${b.top} 0Z`, shades[i % 6]);
  }
  const tie = path("M0 498Q50 530 90 504V530Q50 558 0 526Z", C.blush) + line("M0 512Q50 544 90 517", "#b97f69", 3);
  return svg(`curtain ${side}`, "0 0 310 800", folds + tie, ' preserveAspectRatio="none"');
}

const swag = (x) => {
  const folds = [[78, "#4d4a2b"], [66, "#89814f"], [52, "#6a653d"], [38, "#a1986a"], [24, "#7d764b"], [10, "#5c5734"]];
  return folds.map(([d, c]) => path(`M${x} 0Q${x + 60} ${d * 1.7} ${x + 120} 0Z`, c)).join("") +
    line(`M${x} 1Q${x + 60} ${133} ${x + 120} 1`, C.blush, 2.5);
};
export const valance = svg("valance", "0 0 2400 80", Array.from({ length: 20 }, (_, i) => swag(i * 120)).join(""), ' preserveAspectRatio="xMidYMin slice"');

// Things on the stage: books and a laptop on a table, a microphone for debate.
export const props = svg("props", "0 0 520 270",
  `<ellipse cx="260" cy="238" rx="250" ry="28" fill="#d9cf9f" opacity=".35"/>` +
  path("M92 136H352V150H92Z", C.sand) + path("M92 150H352V158H92Z", C.khaki) +
  path("M112 158H124L116 240H106ZM320 158H332L338 240H328Z", C.khaki) +
  rect(112, 120, 84, 16, C.blush, 2) + rect(118, 104, 74, 16, C.pale, 2) + rect(108, 90, 80, 14, C.khaki, 2) + rect(122, 124, 20, 8, "#b97f69") + rect(128, 94, 24, 6, C.sand) +
  path("M222 60Q222 54 228 54H326Q332 54 332 60V126H222Z", C.night) + rect(229, 61, 96, 59, C.pale) +
  line("M240 76H262M240 88H290M252 100H282", C.moss, 5) + circle(306, 78, 8, C.blush) + path("M210 126H344L338 136H216Z", "#a39a69") +
  line("M424 70V230", C.sand, 6) + line("M390 238L424 222L458 238", C.sand, 6) + line("M424 76L404 52", C.sand, 6) +
  `<g transform="rotate(-40 396 38)">${rect(384, 8, 26, 44, C.pale, 13)}${line("M385 24H409M385 33H409", C.khaki, 3)}${rect(387, 46, 20, 16, C.blush, 3)}</g>`);

const ART = {
  education: [C.sand, path("M130 98V142Q200 182 270 142V98Z", C.moss) + path("M200 46L326 98L200 150L74 98Z", C.olive) + line("M200 98L306 110V158", C.blush, 5) + circle(306, 166, 9, C.blush) + path("M60 210Q130 184 200 210Q270 184 340 210V232Q270 206 200 232Q130 206 60 232Z", "#fff") + line("M200 210V232", C.khaki, 3)],
  projects: [C.khaki, rect(76, 48, 248, 162, C.night, 10) + rect(76, 48, 248, 28, C.olive, 10) + circle(94, 62, 5, C.blush) + circle(110, 62, 5, C.sand) + line("M130 110L100 138L130 166M270 110L300 138L270 166", C.sand, 10) + line("M216 98L184 178", C.blush, 10)],
  activities: [C.olive, path("M82 70H222V156H146L116 186V156H82Z", C.sand) + path("M190 108H330V192H300V222L270 192H190Z", C.blush) + line("M106 98H196M106 120H170", C.moss, 7) + line("M214 138H304M214 160H274", "#8a4e3c", 7)],
  trip: [C.sand, circle(296, 74, 34, "#fff") + path("M0 190Q90 110 190 180T400 150V250H0Z", C.khaki) + path("M0 216Q110 160 230 206T400 196V250H0Z", C.moss) + rect(128, 110, 112, 92, C.blush, 10) + line("M160 110V90Q160 82 168 82H200Q208 82 208 90V110", C.olive, 8) + rect(148, 110, 10, 92, "#b97f69") + rect(210, 110, 10, 92, "#b97f69")],
  university: [C.khaki, path("M200 42L330 98H70Z", C.pale) + rect(80, 98, 240, 14, C.sand) + [96, 148, 198, 248, 284].slice(0, 4).map((x) => rect(x + 8, 112, 22, 82, C.pale)).join("") + rect(80, 194, 240, 14, C.sand) + rect(62, 208, 276, 16, C.pale) + circle(200, 78, 11, C.olive) + rect(0, 224, 400, 26, C.moss)],
  phone: [C.olive, rect(142, 26, 116, 204, C.night, 16) + rect(150, 40, 100, 172, C.pale, 6) + rect(160, 52, 80, 44, C.blush, 6) + rect(160, 106, 36, 36, C.khaki, 6) + rect(204, 106, 36, 36, C.sand, 6) + line("M164 160H236M164 176H214", C.moss, 6) + circle(276, 186, 22, C.sand) + line("M266 186H286M276 176V196", C.olive, 5)],
  taxi: [C.pale, rect(30, 70, 54, 110, C.sand) + rect(92, 40, 64, 140, "#ded6b0") + rect(258, 56, 58, 124, C.sand) + rect(322, 90, 50, 90, "#ded6b0") + rect(0, 180, 400, 70, C.olive) + line("M20 222H80M120 222H180M220 222H280M320 222H380", C.sand, 5) + path("M86 150Q90 136 108 134L134 104Q140 98 150 98H226Q236 98 244 106L270 134L302 140Q316 144 316 158V186H86Z", C.khaki) + path("M128 134L148 110H184V134ZM194 110H226L250 134H194Z", C.night) + rect(172, 84, 38, 14, C.blush, 3) + circle(134, 186, 20, C.night) + circle(134, 186, 8, C.sand) + circle(266, 186, 20, C.night) + circle(266, 186, 8, C.sand)],
  snake: [C.moss, Array.from({ length: 60 }, (_, i) => rect(20 + (i % 10) * 36, 17 + Math.floor(i / 10) * 36, 34, 34, C.olive, 4)).join("") + [[1, 4], [2, 4], [3, 4], [3, 3], [3, 2], [4, 2], [5, 2], [6, 2], [6, 3]].map(([x, y]) => rect(20 + x * 36, 17 + y * 36, 34, 34, C.sand, 4)).join("") + circle(246, 140, 4, C.night) + circle(260, 140, 4, C.night) + circle(289, 178, 13, C.blush)],
  papers: [C.blush, `<g transform="rotate(-8 160 130)">${rect(98, 44, 116, 160, "#fff", 4)}${line("M116 72H196M116 92H180M116 112H196M116 132H170", C.sand, 7)}</g><g transform="rotate(7 240 130)">${rect(186, 48, 116, 160, C.pale, 4)}${line("M204 76H284M204 96H268M204 136H258", C.khaki, 7)}${line("M204 116H284", "#a1523b", 9)}</g>` + `<circle cx="244" cy="164" r="36" fill="#fff" fill-opacity=".45" stroke="${C.olive}" stroke-width="9"/>` + line("M271 191L306 226", C.olive, 13)],
  masks: [C.olive, path("M70 60Q130 84 190 60V124Q186 184 130 198Q74 184 70 124Z", C.sand) + path("M212 76Q270 98 330 76V138Q326 196 270 212Q214 196 212 138Z", C.blush) + line("M96 108Q108 96 120 108M142 108Q154 96 166 108", C.olive, 6) + path("M98 136Q130 180 162 136Z", C.olive) + line("M236 128Q248 138 260 128M282 128Q294 138 306 128", "#8a4e3c", 6) + line("M246 178Q270 154 296 178", "#8a4e3c", 8)],
  music: [C.sand, line("M112 150V128Q112 50 200 50T288 128V150", C.olive, 14) + rect(92, 136, 42, 72, C.khaki, 16) + rect(266, 136, 42, 72, C.khaki, 16) + rect(126, 144, 14, 56, C.night, 5) + rect(260, 144, 14, 56, C.night, 5) + line("M170 160V184M190 136V206M210 150V194M230 164V180", "#a1523b", 8)],
  film: [C.khaki, rect(88, 102, 224, 118, C.night, 8) + `<g transform="rotate(-9 92 98)">${rect(88, 64, 224, 34, C.pale, 4)}${path("M112 64H146L128 98H94ZM180 64H214L196 98H162ZM248 64H282L264 98H230Z", C.night)}</g>` + path("M180 132L232 162L180 192Z", C.blush)],
};
export const art = (name) => {
  const [background, body] = ART[name];
  return svg("art", "0 0 400 250", rect(0, 0, 400, 250, background) + body, ' preserveAspectRatio="xMidYMid slice"');
};
