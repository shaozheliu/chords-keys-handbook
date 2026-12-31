/* 每日练习 draft. Day first, then that day’s keys. 练和弦 / 练进行 as tabs. */

const CIRCLE = ["C", "G", "D", "A", "E", "B", "F#", "Db", "Ab", "Eb", "Bb", "F"];
const RELATIVE = {
  C: "Am", G: "Em", D: "Bm", A: "F#m", E: "C#m", B: "G#m",
  "F#": "Ebm", Db: "Bbm", Ab: "Fm", Eb: "Cm", Bb: "Gm", F: "Dm",
};
const FOURTH = {
  C: "F", G: "C", D: "G", A: "D", E: "A", B: "E",
  "F#": "B", Db: "Gb", Ab: "Db", Eb: "Ab", Bb: "Eb", F: "Bb",
};
const FIFTH = {
  C: "G", G: "D", D: "A", A: "E", E: "B", B: "F#",
  "F#": "C#", Db: "Ab", Ab: "Eb", Eb: "Bb", Bb: "F", F: "C",
};
const SIG = {
  C: "没有升降号", G: "1 个升号", D: "2 个升号", A: "3 个升号",
  E: "4 个升号", B: "5 个升号", "F#": "6 个升号",
  Db: "5 个降号", Ab: "4 个降号", Eb: "3 个降号", Bb: "2 个降号", F: "1 个降号",
};
const CN = {
  C: "C", G: "G", D: "D", A: "A", E: "E", B: "B",
  "F#": "升F", Db: "降D", Ab: "降A", Eb: "降E", Bb: "降B", F: "F",
};
const LETTERS = ["C", "D", "E", "F", "G", "A", "B"];
const LETTER_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const TONIC_LETTER = {
  C: "C", G: "G", D: "D", A: "A", E: "E", B: "B",
  "F#": "F", Db: "D", Ab: "A", Eb: "E", Bb: "B", F: "F",
};
const TONIC_ACC = {
  C: 0, G: 0, D: 0, A: 0, E: 0, B: 0,
  "F#": 1, Db: -1, Ab: -1, Eb: -1, Bb: -1, F: 0,
};
const TONIC_PC = {
  C: 0, G: 7, D: 2, A: 9, E: 4, B: 11,
  "F#": 6, Db: 1, Ab: 8, Eb: 3, Bb: 10, F: 5,
};

const WEEK = [
  { day: "周一", short: "一", tonics: ["F", "C", "G"], note: "白键友好，建立手型手感" },
  { day: "周二", short: "二", tonics: ["D", "A", "E"], note: "升号渐多，平移手型" },
  { day: "周三", short: "三", tonics: ["B", "F#", "Db"], note: "升降号最多，两天分摊巩固" },
  { day: "周四", short: "四", tonics: ["B", "F#", "Db"], note: "升降号最多，两天分摊巩固" },
  { day: "周五", short: "五", tonics: ["Ab", "Eb", "Bb"], note: "降号调，两天分摊巩固" },
  { day: "周六", short: "六", tonics: ["Ab", "Eb", "Bb"], note: "降号调，两天分摊巩固" },
  { day: "周日", short: "日", tonics: CIRCLE.slice(), note: "完整五度圈跑一遍，查漏补缺" },
];
const CIRCLE_MINOR = CIRCLE.map((k) => RELATIVE[k]);

const SONGS = {
  F: { title: "需要人陪", line: "跟 F 大调标准练习谱同一课。先走上面的 1645，再弹这首。" },
  C: { title: "月亮代表我的心", line: "现有曲目库里的 C 大调样板。跟本调标准练习谱放在同一页。" },
  A: { title: "出现又离开", line: "现有曲目库里的 A 大调样板。跟本调标准练习谱放在同一页。" },
};

const CATALOG = [
  {
    id: "xu-yao-ren-pei",
    title: "需要人陪",
    key: "F",
    meter: "4/4",
    prog: "1645",
    pages: 5,
    dir: "songs/xu-yao-ren-pei",
  },
];

const TEXTURES = [
  { id: "block", name: "柱式", left: "每拍根音。", right: "每拍把位全部同时按。" },
  { id: "half", name: "半分解", left: "拍 1、3 根音；拍 2、4 休止。", right: "拍 1、3 把位最低音；拍 2、4 中音与高音。" },
  { id: "broken", name: "分解", left: "每拍根音。", right: "四分音符：低–中–高–中。" },
];

const PRACTICE_PROGS = [
  { id: "1645", order: ["1", "6", "4", "5"] },
  { id: "1564", order: ["1", "5", "6", "4"] },
];

const CHORD_TYPES = [
  {
    id: "major", name: "大三", intervals: [0, 4, 7], suffix: "", folder: "major",
    shapes: [
      {
        id: 1, label: "手型一 · 紧凑型",
        tip: "左手 3 指弹根音，右手 1-2-4 指弹五音、根音、三音。",
        notes: [
          { offset: -12, finger: 3, hand: "L" },
          { offset: -5, finger: 1, hand: "R" },
          { offset: 0, finger: 2, hand: "R" },
          { offset: 4, finger: 4, hand: "R" },
        ],
      },
      {
        id: 2, label: "手型二 · 丰满型",
        tip: "左手 5 指与 2 指弹根音和五音，右手 1-2-3-5 指弹四音和弦。",
        notes: [
          { offset: -12, finger: 5, hand: "L" },
          { offset: -5, finger: 2, hand: "L" },
          { offset: 0, finger: 1, hand: "R" },
          { offset: 4, finger: 2, hand: "R" },
          { offset: 7, finger: 3, hand: "R" },
          { offset: 12, finger: 5, hand: "R" },
        ],
      },
    ],
  },
  {
    id: "minor", name: "小三", intervals: [0, 3, 7], suffix: "m", folder: "minor",
    shapes: [
      {
        id: 1, label: "手型一 · 紧凑型",
        tip: "左手 3 指弹根音，右手 1-2-4 指弹五音、根音、降三音。",
        notes: [
          { offset: -12, finger: 3, hand: "L" },
          { offset: -5, finger: 1, hand: "R" },
          { offset: 0, finger: 2, hand: "R" },
          { offset: 3, finger: 4, hand: "R" },
        ],
      },
      {
        id: 2, label: "手型二 · 扩张型",
        tip: "左手 5 指与 2 指弹根音和五音，右手 1-2-3-5 指弹根音、降三音、五音和高八度根音。",
        notes: [
          { offset: -12, finger: 5, hand: "L" },
          { offset: -5, finger: 2, hand: "L" },
          { offset: 0, finger: 1, hand: "R" },
          { offset: 3, finger: 2, hand: "R" },
          { offset: 7, finger: 3, hand: "R" },
          { offset: 12, finger: 5, hand: "R" },
        ],
      },
    ],
  },
  {
    id: "m7", name: "小七", intervals: [0, 3, 7, 10], suffix: "m7", folder: "m7",
    shapes: [
      {
        id: 1, label: "手型一",
        tip: "左手 3-1 指根音-五音，右手 1-2-4 指七音-三音-五音。",
        notes: [
          { offset: -12, finger: 3, hand: "L" },
          { offset: -5, finger: 1, hand: "L" },
          { offset: -2, finger: 1, hand: "R" },
          { offset: 3, finger: 2, hand: "R" },
          { offset: 7, finger: 4, hand: "R" },
        ],
      },
      {
        id: 2, label: "手型二",
        tip: "左手 5-2-1 指根音-五音-高八度根音，右手 1-2-3-5 指三音-五音-七音-高八度三音。",
        notes: [
          { offset: -12, finger: 5, hand: "L" },
          { offset: -5, finger: 2, hand: "L" },
          { offset: 0, finger: 1, hand: "L" },
          { offset: 3, finger: 1, hand: "R" },
          { offset: 7, finger: 2, hand: "R" },
          { offset: 10, finger: 3, hand: "R" },
          { offset: 15, finger: 5, hand: "R" },
        ],
      },
    ],
  },
  {
    id: "maj7", name: "大七", intervals: [0, 4, 7, 11], suffix: "maj7", folder: "maj7",
    shapes: [
      {
        id: 1, label: "手型一 · 收缩型",
        tip: "左手 3 指弹根音，右手 1-2-4 指弹五音、七音、三音。",
        notes: [
          { offset: -12, finger: 3, hand: "L" },
          { offset: -5, finger: 1, hand: "R" },
          { offset: -1, finger: 2, hand: "R" },
          { offset: 4, finger: 4, hand: "R" },
        ],
      },
      {
        id: 2, label: "手型二 · 中间型",
        tip: "左手 5 指与 1 指弹根音和高八度根音，右手 1-2-4 指弹三音、五音、七音。",
        notes: [
          { offset: -12, finger: 5, hand: "L" },
          { offset: 0, finger: 1, hand: "L" },
          { offset: 4, finger: 1, hand: "R" },
          { offset: 7, finger: 2, hand: "R" },
          { offset: 11, finger: 4, hand: "R" },
        ],
      },
    ],
  },
  {
    id: "dom7", name: "属七", intervals: [0, 4, 7, 10], suffix: "7", folder: "dom7",
    shapes: [
      {
        id: 1, label: "手型一 · 收缩型",
        tip: "左手 3 指弹根音，右手 1-2-4 指弹五音、降七音、三音。",
        notes: [
          { offset: -12, finger: 3, hand: "L" },
          { offset: -5, finger: 1, hand: "R" },
          { offset: -2, finger: 2, hand: "R" },
          { offset: 4, finger: 4, hand: "R" },
        ],
      },
      {
        id: 2, label: "手型二 · 扩张型",
        tip: "左手 5-2-1 指弹根音、五音、降七音，右手 1-2-3-5 指弹根音、三音、五音和高八度根音。",
        notes: [
          { offset: -12, finger: 5, hand: "L" },
          { offset: -5, finger: 2, hand: "L" },
          { offset: -2, finger: 1, hand: "L" },
          { offset: 0, finger: 1, hand: "R" },
          { offset: 4, finger: 2, hand: "R" },
          { offset: 7, finger: 3, hand: "R" },
          { offset: 12, finger: 5, hand: "R" },
        ],
      },
    ],
  },
  {
    id: "sus2", name: "挂二", intervals: [0, 2, 7], suffix: "sus2", folder: "sus2",
    shapes: [
      {
        id: 1, label: "手型一 · 紧凑型",
        tip: "左手 3 指弹根音，右手 1-2-3 指弹五音、根音、二音。",
        notes: [
          { offset: -12, finger: 3, hand: "L" },
          { offset: -5, finger: 1, hand: "R" },
          { offset: 0, finger: 2, hand: "R" },
          { offset: 2, finger: 3, hand: "R" },
        ],
      },
      {
        id: 2, label: "手型二 · 扩张型",
        tip: "左手 5-2-1 指弹根音、五音和高八度根音，右手 1-2-5 指弹二音、五音和高八度二音。",
        notes: [
          { offset: -12, finger: 5, hand: "L" },
          { offset: -5, finger: 2, hand: "L" },
          { offset: 0, finger: 1, hand: "L" },
          { offset: 2, finger: 1, hand: "R" },
          { offset: 7, finger: 2, hand: "R" },
          { offset: 14, finger: 5, hand: "R" },
        ],
      },
    ],
  },
  {
    id: "sus4", name: "挂四", intervals: [0, 5, 7], suffix: "sus4", folder: "sus4",
    shapes: [
      {
        id: 2, label: "手型二 · 扩张型",
        tip: "没有手型一图，用手型二。左手 5-2 根音和五音，右手 1-2-3-5。",
        notes: [
          { offset: -12, finger: 5, hand: "L" },
          { offset: -5, finger: 2, hand: "L" },
          { offset: 0, finger: 1, hand: "R" },
          { offset: 5, finger: 2, hand: "R" },
          { offset: 7, finger: 3, hand: "R" },
          { offset: 12, finger: 5, hand: "R" },
        ],
      },
    ],
  },
  {
    id: "add9", name: "加九", intervals: [0, 4, 7, 14], suffix: "add9", folder: "add9",
    shapes: [
      {
        id: 1, label: "手型一 · 收缩型",
        tip: "左手 3 指弹根音，右手 1-2-3-4 指弹五音、根音、九音、三音。",
        notes: [
          { offset: -12, finger: 3, hand: "L" },
          { offset: -5, finger: 1, hand: "R" },
          { offset: 0, finger: 2, hand: "R" },
          { offset: 2, finger: 3, hand: "R" },
          { offset: 4, finger: 4, hand: "R" },
        ],
      },
      {
        id: 2, label: "手型二 · 扩张型",
        tip: "左手 5-4-1 指弹根音、五音和高八度根音，右手 1-2-3-5 指弹九音、三音、五音和高八度根音。",
        notes: [
          { offset: -12, finger: 5, hand: "L" },
          { offset: -5, finger: 4, hand: "L" },
          { offset: 0, finger: 1, hand: "L" },
          { offset: 2, finger: 1, hand: "R" },
          { offset: 4, finger: 2, hand: "R" },
          { offset: 7, finger: 3, hand: "R" },
          { offset: 12, finger: 5, hand: "R" },
        ],
      },
    ],
  },
  {
    id: "maj6", name: "六", intervals: [0, 4, 7, 9], suffix: "6", folder: "maj6",
    shapes: [
      {
        id: 1, label: "手型一 · 收缩型",
        tip: "左手 3-1 指根音和五音，右手 1-2-4 指六音、根音、三音。",
        notes: [
          { offset: -12, finger: 3, hand: "L" },
          { offset: -5, finger: 1, hand: "L" },
          { offset: -3, finger: 1, hand: "R" },
          { offset: 0, finger: 2, hand: "R" },
          { offset: 4, finger: 4, hand: "R" },
        ],
      },
      {
        id: 2, label: "手型二 · 扩张型",
        tip: "左手 5 指与 2 指弹根音和五音，右手 1-2-3-4 指弹根音、三音、五音、六音。",
        notes: [
          { offset: -12, finger: 5, hand: "L" },
          { offset: -5, finger: 2, hand: "L" },
          { offset: 0, finger: 1, hand: "R" },
          { offset: 4, finger: 2, hand: "R" },
          { offset: 7, finger: 3, hand: "R" },
          { offset: 9, finger: 4, hand: "R" },
        ],
      },
    ],
  },
];

const state = {
  view: "key",
  key: WEEK[0].tonics[0],
  texture: "block",
  day: 0,
  chordType: "major",
  mode: "chord",
  prog: "1645",
  songId: null,
  songKey: "all",
};

function todayGroup() {
  return WEEK[state.day] || WEEK[0];
}

function todayKey() {
  return todayGroup().tonics[0];
}

function degreeName(tonic, d) {
  if (d === "6") return RELATIVE[tonic];
  if (d === "4") return FOURTH[tonic];
  if (d === "5") return FIFTH[tonic];
  return tonic;
}

function degreesOf(tonic, progId) {
  const prog = PRACTICE_PROGS.find((p) => p.id === progId) || PRACTICE_PROGS[0];
  return prog.order.map((d) => ({ d, name: degreeName(tonic, d) }));
}

function parseHash() {
  const raw = location.hash.replace(/^#\/?/, "");
  const [path, query] = raw.split("?");
  const q = new URLSearchParams(query || "");
  const tex = q.get("tex");
  const day = Number(q.get("day"));
  const type = q.get("type");
  const mode = q.get("mode");
  const prog = q.get("prog");
  const skey = q.get("skey");
  if (tex && TEXTURES.some((t) => t.id === tex)) state.texture = tex;
  if (Number.isInteger(day) && day >= 0 && day < WEEK.length) state.day = day;
  if (type && CHORD_TYPES.some((t) => t.id === type)) state.chordType = type;
  if (PRACTICE_PROGS.some((p) => p.id === prog)) state.prog = prog;
  if (skey === "all" || CIRCLE.includes(skey)) state.songKey = skey;
  if (mode === "prog" || mode === "progression") state.mode = "progression";
  else if (mode === "chord") state.mode = "chord";
  if (!path || path === "today" || path === "keys") return { view: "key", key: todayKey() };
  if (path === "chords" || path === "progressions") return { view: "key", key: todayKey() };
  if (path === "songs") {
    if (!skey) state.songKey = "all";
    return { view: "songs", songId: null };
  }
  const songPath = path.match(/^songs\/([^/]+)$/);
  if (songPath) {
    const id = decodeURIComponent(songPath[1]);
    if (CATALOG.some((s) => s.id === id)) return { view: "songs", songId: id };
    return { view: "songs", songId: null };
  }
  const m = path.match(/^key\/([^/]+)$/);
  if (m && CIRCLE.includes(decodeURIComponent(m[1]))) {
    return { view: "key", key: decodeURIComponent(m[1]) };
  }
  return { view: "key", key: todayKey() };
}

function querySuffix() {
  const q = new URLSearchParams();
  if (state.view === "songs") {
    if (!state.songId && state.songKey !== "all") q.set("skey", state.songKey);
  } else {
    if (state.day) q.set("day", String(state.day));
    if (state.mode === "progression") q.set("mode", "prog");
    if (state.chordType !== "major") q.set("type", state.chordType);
    if (state.texture !== "block") q.set("tex", state.texture);
    if (state.prog !== "1645") q.set("prog", state.prog);
  }
  const s = q.toString();
  return s ? `?${s}` : "";
}

function writeHash() {
  let next = "#/today";
  if (state.view === "songs") {
    next = state.songId ? `#/songs/${encodeURIComponent(state.songId)}` : "#/songs";
  }
  else if (state.view === "key") {
    next = state.key === todayKey() ? "#/today" : `#/key/${encodeURIComponent(state.key)}`;
  }
  next += querySuffix();
  if (location.hash !== next) history.replaceState(null, "", next);
}

function letterOffForInterval(iv) {
  const x = ((iv % 12) + 12) % 12;
  const map = { 0: 0, 1: 1, 2: 1, 3: 2, 4: 2, 5: 3, 6: 4, 7: 4, 8: 5, 9: 5, 10: 6, 11: 6 };
  return map[x];
}

function spellInterval(tonic, interval) {
  const tLetter = TONIC_LETTER[tonic];
  const tAcc = TONIC_ACC[tonic];
  const tIdx = LETTERS.indexOf(tLetter);
  const tPc = (LETTER_PC[tLetter] + tAcc + 120) % 12;
  const targetPc = (tPc + interval) % 12;
  const letter = LETTERS[(tIdx + letterOffForInterval(interval)) % 7];
  const nat = LETTER_PC[letter];
  let acc = targetPc - nat;
  if (acc > 6) acc -= 12;
  if (acc < -6) acc += 12;
  return { letter, acc, pc: targetPc };
}

function accMark(acc) {
  if (acc === -1) return "♭";
  if (acc === 1) return "♯";
  if (acc === -2) return "𝄫";
  if (acc === 2) return "𝄪";
  return "";
}

function formatNote(n) {
  const a = accMark(n.acc);
  if (n.acc === -1) return `${n.letter}b`;
  if (n.acc === 1) return `${n.letter}#`;
  return n.letter + a;
}

function chordSymbol(tonic, type) {
  return `${tonic}${type.suffix}`;
}

function firstRowShapes(type) {
  return (type.shapes || []).slice(0, 2);
}

function handSrc(tonic, folder, shapeId) {
  const seg = `hands/by-tonic/${tonic}/${folder}/shape-${shapeId}.svg`;
  return seg.split("/").map(encodeURIComponent).join("/");
}

function combinedPregenStaffSrc(tonic, type) {
  if (tonic === "C" && type.id === "major") {
    return "staff-kit/chords/C/major/shape-1.svg?v=9";
  }
  return "";
}

function pregenProgStaffSrc(tonic, progId, texId) {
  if (tonic !== "C") return "";
  if (!PRACTICE_PROGS.some((p) => p.id === progId)) return "";
  if (!TEXTURES.some((t) => t.id === texId)) return "";
  return `staff-kit/progressions/C/${progId}-${texId}.svg?v=4`;
}

function shapePitches(tonic, notes) {
  const tonicMidi = 60 + TONIC_PC[tonic];
  return notes.map((n) => {
    const midi = tonicMidi + n.offset;
    const iv = ((n.offset % 12) + 12) % 12;
    const sp = spellInterval(tonic, iv);
    return {
      ...sp,
      midi,
      oct: Math.floor(midi / 12) - 1,
      hand: n.hand,
      finger: n.finger,
    };
  });
}

function diatonicIndex(letter, oct) {
  return LETTERS.indexOf(letter) + oct * 7;
}

function noteY(letter, oct, staffTop, gap, clef) {
  const idx = diatonicIndex(letter, oct);
  if (clef === "treble") {
    const e4 = diatonicIndex("E", 4);
    return staffTop + 4 * gap + (e4 - idx) * (gap / 2);
  }
  const g2 = diatonicIndex("G", 2);
  return staffTop + 4 * gap + (g2 - idx) * (gap / 2);
}

function ledgerLines(x, y, staffTop, gap) {
  const topLine = staffTop;
  const botLine = staffTop + 4 * gap;
  const lines = [];
  if (y > botLine + 0.5) {
    for (let ly = botLine + gap; ly < y + gap / 4; ly += gap) lines.push(ly);
  }
  if (y < topLine - 0.5) {
    for (let ly = topLine - gap; ly > y - gap / 4; ly -= gap) lines.push(ly);
  }
  return lines.map((ly) =>
    `<line x1="${x - 12}" y1="${ly}" x2="${x + 12}" y2="${ly}" stroke="#16120e" stroke-width="1.1"/>`
  ).join("");
}

function clusterHeads(notes, cx, y0, gap, clef) {
  const sorted = notes.slice().sort((a, b) => a.midi - b.midi);
  let prevIdx = -99;
  return sorted.map((n) => {
    const idx = diatonicIndex(n.letter, n.oct);
    const x = idx - prevIdx === 1 ? cx + 14 : cx;
    prevIdx = idx;
    const y = noteY(n.letter, n.oct, y0, gap, clef);
    const acc = accMark(n.acc);
    const accText = acc
      ? `<text x="${x - 22}" y="${y + 5}" font-size="18" font-family="Instrument Sans, serif">${acc}</text>`
      : "";
    const finger = `<text x="${x + 14}" y="${y + 4}" font-size="11" fill="#5c564c">${n.finger}</text>`;
    return `${ledgerLines(x, y, y0, gap)}${accText}<ellipse cx="${x}" cy="${y}" rx="8" ry="5.5" fill="#16120e"/>${finger}`;
  }).join("");
}

function shapeStaffSvg(tonic, type, shape) {
  const notes = shapePitches(tonic, shape.notes);
  const leftNotes = notes.filter((n) => n.hand === "L");
  const rightNotes = notes.filter((n) => n.hand === "R");
  const w = 560, h = 248;
  const left = 78, right = 520, top1 = 40, gap = 16;
  const staffH = gap * 4;
  const top2 = top1 + staffH + 36;
  const bottom = top2 + staffH;
  const cx = 300;
  const lines = (y0) => Array.from({ length: 5 }, (_, i) => {
    const y = y0 + i * gap;
    return `<line x1="${left}" y1="${y}" x2="${right}" y2="${y}" stroke="#16120e" stroke-width="1.15"/>`;
  }).join("");
  const spelled = notes.map(formatNote).join("–");
  return `
    <svg class="staff staff-inv" viewBox="0 0 ${w} ${h}" role="img" aria-label="${chordSymbol(tonic, type)} ${shape.label} 左加右 ${spelled}">
      <text x="18" y="${top1 + staffH * 0.55}" font-size="12" fill="#5c564c">右</text>
      <text x="18" y="${top2 + staffH * 0.55}" font-size="12" fill="#5c564c">左</text>
      <path d="M58 ${top1} L58 ${bottom} L65 ${bottom} L65 ${top1} Z" fill="#16120e"/>
      <path d="M65 ${top1} C90 ${top1 + 44} 90 ${bottom - 44} 65 ${bottom}" fill="none" stroke="#16120e" stroke-width="1.8"/>
      ${lines(top1)}
      ${lines(top2)}
      <g>${clusterHeads(rightNotes, cx, top1, gap, "treble")}</g>
      <g>${clusterHeads(leftNotes, cx, top2, gap, "bass")}</g>
    </svg>`;
}

function texMark(id) {
  if (id === "half") {
    return `<svg class="tex-mark" viewBox="0 0 44 14" aria-hidden="true"><rect x="2" y="8" width="8" height="4"/><rect x="18" y="3" width="10" height="4"/><rect x="18" y="9" width="10" height="4"/><rect x="34" y="8" width="8" height="4"/></svg>`;
  }
  if (id === "broken") {
    return `<svg class="tex-mark" viewBox="0 0 44 14" aria-hidden="true"><circle cx="6" cy="10" r="2.2"/><circle cx="16" cy="6" r="2.2"/><circle cx="26" cy="3.5" r="2.2"/><circle cx="36" cy="6" r="2.2"/></svg>`;
  }
  return `<svg class="tex-mark" viewBox="0 0 44 14" aria-hidden="true"><rect x="4" y="2" width="8" height="10"/><rect x="18" y="2" width="8" height="10"/><rect x="32" y="2" width="8" height="10"/></svg>`;
}

function textureMarks(kind, x0, width, yTop, yBot, gap) {
  const beats = 4;
  const step = width / beats;
  const g = gap;
  return Array.from({ length: beats }, (_, b) => {
    const x = x0 + step * (b + 0.5);
    if (kind === "block") {
      return `<rect x="${x - 9}" y="${yTop + g * 0.8}" width="18" height="${g * 2.2}"/><rect x="${x - 7}" y="${yBot + g * 1.2}" width="14" height="${g}"/>`;
    }
    if (kind === "half") {
      if (b % 2 === 0) {
        return `<rect x="${x - 7}" y="${yTop + g * 2.2}" width="14" height="${g * 0.8}"/><rect x="${x - 7}" y="${yBot + g * 1.2}" width="14" height="${g}"/>`;
      }
      return `<rect x="${x - 9}" y="${yTop + g * 0.8}" width="18" height="${g}"/><rect x="${x - 9}" y="${yTop + g * 2}" width="18" height="${g}"/>`;
    }
    const ys = [yTop + g * 2.4, yTop + g * 1.6, yTop + g * 0.8, yTop + g * 1.6];
    return `<circle cx="${x}" cy="${ys[b]}" r="5"/><rect x="${x - 4}" y="${yBot + g * 1.4}" width="8" height="${g * 0.8}"/>`;
  }).join("");
}

function polar(cx, cy, r, deg) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function ringWedge(cx, cy, rOuter, rInner, i) {
  const start = i * 30 - 15;
  const end = start + 30;
  const [x1, y1] = polar(cx, cy, rOuter, start);
  const [x2, y2] = polar(cx, cy, rOuter, end);
  const [x3, y3] = polar(cx, cy, rInner, end);
  const [x4, y4] = polar(cx, cy, rInner, start);
  return `M${x1.toFixed(2)} ${y1.toFixed(2)} A${rOuter} ${rOuter} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} L${x3.toFixed(2)} ${y3.toFixed(2)} A${rInner} ${rInner} 0 0 0 ${x4.toFixed(2)} ${y4.toFixed(2)} Z`;
}

function fifthsSvg(group, current) {
  const today = new Set(group.tonics);
  const cx = 200, cy = 200, rOut = 188, rMid = 128, rIn = 72;
  const fillFor = (tonic) => {
    if (tonic === current) return "#047857";
    if (today.has(tonic)) return "#16120e";
    return "none";
  };
  const labelFor = (tonic) => (tonic === current || today.has(tonic) ? "#f4eee0" : "#8a8376");
  const wedges = (names, r0, r1, size, isMajor) => names.map((name, i) => {
    const tonic = isMajor ? name : CIRCLE[i];
    const [lx, ly] = polar(cx, cy, (r0 + r1) / 2, i * 30);
    return `<g data-go-key="${tonic}">
      <path d="${ringWedge(cx, cy, r0, r1, i)}" fill="${fillFor(tonic)}" stroke="#c4bbaa" stroke-width="1.15"/>
      <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="${size}" font-weight="500" fill="${labelFor(tonic)}" font-family="Instrument Sans, sans-serif">${name}</text>
    </g>`;
  }).join("");
  return `
    <svg class="fifths-svg" viewBox="0 0 400 400" role="img" aria-label="五度圈，当日调组高亮，当前 ${current}">
      ${wedges(CIRCLE, rOut, rMid, 15, true)}
      ${wedges(CIRCLE_MINOR, rMid, rIn, 11, false)}
      <circle cx="${cx}" cy="${cy}" r="${rIn - 4}" fill="none" stroke="#c4bbaa" stroke-width="1.15"/>
      <text x="${cx}" y="${cy - 6}" text-anchor="middle" font-size="22" font-weight="500" fill="#16120e" font-family="Instrument Sans, sans-serif">${current}</text>
      <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#8a8376">${group.day}</text>
    </svg>`;
}

function staffSvg(tonic, kind, progId) {
  const degs = degreesOf(tonic, progId);
  const w = 980, h = 248;
  const left = 78, right = 962, top1 = 40, gap = 16;
  const staffH = gap * 4;
  const top2 = top1 + staffH + 36;
  const barW = (right - left - 40) / 4;
  const bottom = top2 + staffH;
  const lines = (y0) => Array.from({ length: 5 }, (_, i) => {
    const y = y0 + i * gap;
    return `<line x1="${left}" y1="${y}" x2="${right}" y2="${y}" stroke="#16120e" stroke-width="1.15"/>`;
  }).join("");
  const bars = [0, 1, 2, 3, 4].map((i) => {
    const x = left + 40 + i * barW;
    return `<line x1="${x}" y1="${top1}" x2="${x}" y2="${bottom}" stroke="#16120e" stroke-width="${i === 4 ? 2.6 : 1.15}"/>`;
  }).join("");
  const labels = degs.map((d, i) => {
    const x = left + 40 + (i + 0.5) * barW;
    return `<text x="${x}" y="26" text-anchor="middle" font-size="14" font-weight="600" font-family="Instrument Sans, sans-serif">${d.d}　${d.name}</text>`;
  }).join("");
  const marks = degs.map((_, i) => {
    const x0 = left + 40 + i * barW;
    return textureMarks(kind, x0, barW, top1, top2, gap);
  }).join("");
  return `
    <svg class="staff" viewBox="0 0 ${w} ${h}" role="img" aria-label="${tonic} 大调 ${progId || "1645"} ${kind} 布局示意">
      <text x="18" y="${top1 + staffH * 0.55}" font-size="12" fill="#5c564c">右</text>
      <text x="18" y="${top2 + staffH * 0.55}" font-size="12" fill="#5c564c">左</text>
      <path d="M58 ${top1} L58 ${bottom} L65 ${bottom} L65 ${top1} Z" fill="#16120e"/>
      <path d="M65 ${top1} C90 ${top1 + 44} 90 ${bottom - 44} 65 ${bottom}" fill="none" stroke="#16120e" stroke-width="1.8"/>
      ${lines(top1)}
      ${lines(top2)}
      ${bars}
      ${labels}
      <g fill="#16120e">${marks}</g>
    </svg>`;
}

function renderNav() {
  const items = [
    ["key", "每日练习", "#/today"],
    ["songs", "曲目", "#/songs"],
  ];
  const current = state.view === "key" ? "key" : state.view;
  const html = items.map(([id, label, href]) =>
    `<a href="${href}" ${id === current ? 'aria-current="page"' : ""}>${label}</a>`
  ).join("");
  document.querySelectorAll("[data-nav-links], [data-nav-links-wide]").forEach((el) => {
    el.innerHTML = html;
  });
  const group = todayGroup();
  document.querySelector("[data-nav-mark]").textContent =
    state.view === "key"
      ? `${group.day} · ${state.key} · ${state.mode === "progression" ? "练进行" : "练和弦"}`
      : state.view === "songs"
        ? (CATALOG.find((s) => s.id === state.songId)?.title || "曲目")
        : "";
}

function renderKeyPage() {
  const tonic = state.key;
  const group = todayGroup();
  const type = CHORD_TYPES.find((t) => t.id === state.chordType) || CHORD_TYPES[0];
  const tex = TEXTURES.find((t) => t.id === state.texture) || TEXTURES[0];
  const song = SONGS[tonic];
  const letterClass = state.letterIn ? "key-letter is-in" : "key-letter";
  const isChord = state.mode !== "progression";

  const types = CHORD_TYPES.map((t) => `
      <button class="type-tab" type="button" role="tab" aria-selected="${t.id === type.id}" aria-pressed="${t.id === type.id}" data-chord-type="${t.id}">
        <span class="lbl">${t.name}</span>
        <span class="val">${chordSymbol(tonic, t)}</span>
      </button>`).join("");

  const shapes = firstRowShapes(type);
  const symbol = chordSymbol(tonic, type);
  const hands = shapes.map((shape) => `
        <figure class="hand-card">
          <figcaption>
            <span class="lbl">${shape.label}</span>
            <span class="val">${symbol}</span>
          </figcaption>
          <img class="hand-shot" src="${handSrc(tonic, type.folder, shape.id)}" width="640" height="360" alt="${tonic} ${type.name} ${shape.label}">
        </figure>`).join("");
  const combined = combinedPregenStaffSrc(tonic, type);
  const staves = combined
    ? `
        <section class="staff-block is-combined" id="shape-${type.id}-combined">
          <p class="staff-kicker">${shapes.map((s) => s.label).join(" · ")}</p>
          <div class="staff-wrap">
            <img class="staff-shot" src="${combined}" alt="${symbol} 首行 左右手谱">
          </div>
          <p class="sheet-note">${shapes.map((s) => `${s.label} ${shapePitches(tonic, s.notes).map(formatNote).join("–")}。${s.tip}`).join(" ")}</p>
        </section>`
    : shapes.map((shape) => {
      const spelled = shapePitches(tonic, shape.notes).map(formatNote).join("–");
      return `
        <section class="staff-block" id="shape-${type.id}-${shape.id}">
          <p class="staff-kicker">${shape.label}</p>
          <div class="staff-wrap">${shapeStaffSvg(tonic, type, shape)}</div>
          <p class="sheet-note">${spelled}。${shape.tip}</p>
        </section>`;
    }).join("");

  const chordPanel = `
        <div class="type-tabs" role="tablist" aria-label="和弦类型">${types}</div>
        <div class="sheet chord-sheet">
          <div class="hand-band">${hands}</div>
          <div class="staff-band">${staves}</div>
        </div>`;

  const progId = PRACTICE_PROGS.some((p) => p.id === state.prog) ? state.prog : "1645";
  const progStaff = pregenProgStaffSrc(tonic, progId, state.texture);
  const progStaffHtml = progStaff
    ? `<img class="staff-shot" src="${progStaff}" alt="${tonic} 大调 ${progId} ${tex.name} 左右手谱">`
    : staffSvg(tonic, state.texture, progId);
  const progTabs = PRACTICE_PROGS.map((p) => `
            <button class="prog-tab" type="button" role="tab" aria-selected="${p.id === progId}" aria-pressed="${p.id === progId}" data-prog="${p.id}">
              <span class="lbl">进行</span>
              <span class="val">${p.id}</span>
            </button>`).join("");
  const progPanel = `
        <p class="panel-lead">${tonic} 大调 ${progId}。换弹法，不断开。</p>
        <div class="prog-tabs" role="tablist" aria-label="进行">${progTabs}</div>
        <div class="tex-row" role="tablist" aria-label="弹法">
          ${TEXTURES.map((t) => `
            <button class="tex" type="button" aria-pressed="${t.id === state.texture}" data-tex="${t.id}">${texMark(t.id)}<span>${t.name}</span></button>
          `).join("")}
        </div>
        <div class="sheet${progStaff ? " is-pregen" : ""}">
          <div class="staff-wrap">${progStaffHtml}</div>
          <p class="sheet-note">左：${tex.left} 右：${tex.right}</p>
          ${song && progId === "1645" ? `<p class="song-lead">日练曲《${song.title}》跟这条进行同一课。</p>` : ""}
        </div>`;

  document.querySelector("[data-key-page]").innerHTML = `
    <div class="top-band">
      <header class="day-hero">
        <div class="week-strip" role="tablist" aria-label="练习日">
          ${WEEK.map((g, i) =>
            `<button type="button" data-day="${i}" aria-pressed="${i === state.day}"><span class="week-idx">${g.short}</span><span class="week-name">${g.day}</span></button>`
          ).join("")}
        </div>
        <p class="day-now">${group.day}</p>
        <p class="day-note">${group.note}</p>
        <div class="key-row" role="tablist" aria-label="${group.day}的调">
          ${group.tonics.map((k) =>
            `<button type="button" class="${letterClass}" data-go-key="${k}" aria-current="${k === tonic}">${k}</button>`
          ).join("")}
        </div>
      </header>
      <div class="fifths-slot">
        ${fifthsSvg(group, tonic)}
      </div>
    </div>

    <div class="studio">
      <div class="mode-tabs" role="tablist" aria-label="练习内容">
        <button class="mode-tab" type="button" role="tab" aria-selected="${isChord}" aria-pressed="${isChord}" data-practice-mode="chord">练和弦</button>
        <button class="mode-tab" type="button" role="tab" aria-selected="${!isChord}" aria-pressed="${!isChord}" data-practice-mode="progression">练进行</button>
      </div>
      <div class="studio-body ${state.panelIn ? "is-in" : ""}" data-mode-panel="${isChord ? "chord" : "progression"}">
        ${isChord ? chordPanel : progPanel}
      </div>
    </div>
  `;
}

function songUnit(song) {
  return [song.key && `${song.key} 大调`, song.meter, song.prog].filter(Boolean).join(" · ");
}

function songsKeyFilter() {
  const keys = [{ id: "all", label: "全部" }, ...CIRCLE.map((k) => ({ id: k, label: k }))];
  return `
    <div class="songs-keys" role="tablist" aria-label="调">
      ${keys.map((k) =>
        `<button type="button" class="key-letter" data-song-key="${k.id}" aria-current="${k.id === state.songKey}">${k.label}</button>`
      ).join("")}
    </div>`;
}

function renderSongsPage() {
  const root = document.querySelector("[data-songs-page]");
  if (!root) return;
  const song = CATALOG.find((s) => s.id === state.songId);
  if (song) {
    const pages = Array.from({ length: song.pages }, (_, i) => i + 1);
    root.innerHTML = `
      <button class="song-back" type="button" data-songs-back>曲目</button>
      <h1 class="songs-h">${song.title}</h1>
      <p class="song-meta">${songUnit(song)} · ${song.pages} 页</p>
      <div class="sheet song-sheet">
        <div class="song-score">
          ${pages.map((n) =>
            `<img class="song-page" src="${song.dir}/page-${n}.svg?v=5" alt="《${song.title}》第 ${n} 页" width="840">`
          ).join("")}
        </div>
      </div>`;
    return;
  }
  const list = state.songKey === "all"
    ? CATALOG
    : CATALOG.filter((s) => s.key === state.songKey);
  const rows = list.length
    ? list.map((s) => `
      <button class="song-row" type="button" data-song-id="${s.id}">
        <span class="val">${s.title}</span>
        <span class="unit">${songUnit(s)}</span>
      </button>`).join("")
    : `<p class="empty-songs">${state.songKey === "all" ? "还没有曲目。" : "这个调还没有曲目。"}</p>`;
  root.innerHTML = `
    <h1 class="songs-h">曲目</h1>
    ${songsKeyFilter()}
    ${rows}`;
}

function showView() {
  document.documentElement.dataset.key = state.key;
  document.querySelectorAll(".view").forEach((el) => {
    el.classList.toggle("is-on", el.dataset.view === state.view);
  });
  renderNav();
  if (state.view === "key") renderKeyPage();
  if (state.view === "songs") renderSongsPage();
  const fold = document.querySelector(".nav-fold");
  if (fold) fold.open = false;
}

function weekdayForTonic(k) {
  const i = WEEK.findIndex((g, idx) => idx < 6 && g.tonics.includes(k));
  return i >= 0 ? i : 6;
}

function goKey(k) {
  state.letterIn = k !== state.key;
  state.view = "key";
  state.key = k;
  if (state.day !== 6 && !todayGroup().tonics.includes(k)) {
    state.day = weekdayForTonic(k);
  }
  writeHash();
  showView();
  window.scrollTo(0, 0);
  state.letterIn = false;
}

function goDay(i) {
  state.day = i;
  const group = todayGroup();
  if (!group.tonics.includes(state.key)) {
    state.letterIn = true;
    state.key = group.tonics[0];
  }
  writeHash();
  showView();
  state.letterIn = false;
}

function applyHash() {
  const next = parseHash();
  state.view = next.view;
  if (next.key) state.key = next.key;
  state.songId = next.songId || null;
  if (state.view === "key" && !todayGroup().tonics.includes(state.key)) {
    state.key = todayKey();
  }
  showView();
}

document.addEventListener("click", (e) => {
  const dayBtn = e.target.closest("[data-day]");
  if (dayBtn) {
    e.preventDefault();
    goDay(Number(dayBtn.dataset.day));
    return;
  }
  const keyBtn = e.target.closest("[data-go-key]");
  if (keyBtn) {
    e.preventDefault();
    goKey(keyBtn.getAttribute("data-go-key"));
    return;
  }
  const hashBtn = e.target.closest("[data-go-hash]");
  if (hashBtn) {
    e.preventDefault();
    location.hash = hashBtn.getAttribute("data-go-hash");
    return;
  }
  const modeBtn = e.target.closest("[data-practice-mode]");
  if (modeBtn) {
    const next = modeBtn.dataset.practiceMode === "progression" ? "progression" : "chord";
    state.panelIn = next !== state.mode;
    state.mode = next;
    writeHash();
    renderNav();
    renderKeyPage();
    state.panelIn = false;
    return;
  }
  const kind = e.target.closest("[data-chord-type]");
  if (kind) {
    state.chordType = kind.dataset.chordType;
    writeHash();
    renderKeyPage();
    return;
  }
  const progBtn = e.target.closest("[data-prog]");
  if (progBtn) {
    state.prog = progBtn.dataset.prog;
    writeHash();
    renderKeyPage();
    return;
  }
  const songKeyBtn = e.target.closest("[data-song-key]");
  if (songKeyBtn) {
    state.songKey = songKeyBtn.dataset.songKey;
    state.songId = null;
    writeHash();
    renderSongsPage();
    renderNav();
    return;
  }
  const songBtn = e.target.closest("[data-song-id]");
  if (songBtn) {
    state.songId = songBtn.dataset.songId;
    writeHash();
    renderSongsPage();
    renderNav();
    window.scrollTo(0, 0);
    return;
  }
  const songsBack = e.target.closest("[data-songs-back]");
  if (songsBack) {
    state.songId = null;
    writeHash();
    renderSongsPage();
    renderNav();
    window.scrollTo(0, 0);
    return;
  }
  const tex = e.target.closest("[data-tex]");
  if (tex) {
    state.texture = tex.dataset.tex;
    writeHash();
    renderKeyPage();
  }
});

document.addEventListener("keydown", (e) => {
  if (state.view !== "key") return;
  if (e.target.closest("input, textarea, [contenteditable]")) return;
  const keys = todayGroup().tonics;
  const i = keys.indexOf(state.key);
  if (e.key === "ArrowRight" && i >= 0) {
    e.preventDefault();
    goKey(keys[(i + 1) % keys.length]);
  }
  if (e.key === "ArrowLeft" && i >= 0) {
    e.preventDefault();
    goKey(keys[(i - 1 + keys.length) % keys.length]);
  }
});

window.addEventListener("hashchange", applyHash);
applyHash();
writeHash();
