export function calcStats({ typed, errors, elapsed }) {
  const minutes = Math.max(elapsed, 1) / 60;
  const cpm = elapsed > 0 ? Math.round(typed / minutes) : 0;
  const total = typed + errors;
  const accuracy = total > 0 ? Math.round((typed / total) * 100) : 100;
  return { cpm, accuracy };
}

export const KHMER_ROWS = [
  ['«', '១', '២', '៣', '៤', '៥', '៦', '៧', '៨', '៩', '០', 'ឥ', 'ឲ', 'Backspace'],
  ['Tab', 'ឆ', 'ឹ', 'េ', 'រ', 'ត', 'យ', 'ុ', 'ិ', 'ោ', 'ផ', 'ៀ', 'ឪ', 'ឮ'],
  ['Caps Lock', 'ា', 'ស', 'ដ', 'ថ', 'ង', 'ហ', '្', 'ក', 'ល', 'ើ', '់', 'Enter'],
  ['Shift', 'ឋ', 'ខ', 'ច', 'វ', 'ប', 'ន', 'ម', 'ុំ', '។', '៊', 'Shift'],
  ['Ctrl', 'Windows', 'Alt', 'Space', 'Alt Gr', 'Windows', 'Menu', 'Ctrl'],
];

export const SHIFTED_KHMER_ROWS = [
  ['»', '!', '\u17d7', '\u17d1', '\u17db', '%', '\u17cd', '\u17d0', '\u17cf', '(', ')', '\u17cc', '=', 'Backspace'],
  ['Tab', 'ឈ', 'ឺ', 'ែ', 'ឬ', 'ទ', 'ួ', 'ូ', 'ី', 'ៅ', 'ភ', 'ឿ', 'ឧ', 'ឭ'],
  ['Caps Lock', 'ាំ', 'ៃ', 'ឌ', 'ធ', 'អ', 'ះ', 'ញ', 'គ', 'ឡ', 'ោះ', '៉', 'Enter'],
  ['Shift', 'ឍ', 'ឃ', 'ជ', 'េះ', 'ព', 'ណ', 'ំ', 'ុះ', '៕', '?', 'Shift'],
  ['Ctrl', 'Windows', 'Alt', 'Space', 'Alt Gr', 'Windows', 'Menu', 'Ctrl'],
];

export const ALTGR_ROWS = [
  ['ZWJ', 'ZWNJ', '@', '\u17d1', '$', '€', '\u17d9', '\u17da', '*', '{', '}', 'x', '\u17ce', 'Backspace'],
  ['Tab', '\u17dc', '\u17dd', '\u17af', '\u17ab', '\u17a8', '', '', '\u17a6', '\u17b1', '\u17b0', '\u17a9', '\u17b3', '\\'],
  ['Caps Lock', '', '', '', '', '', '', '', '\u179d', '', '\u17d6', '\u17c8', 'Enter'],
  ['Shift', '', '', '', '', '\u179e', '', '', ',', '.', '/', 'Shift'],
  ['Ctrl', 'Windows', 'Alt', 'Space', 'Alt Gr', 'Windows', 'Menu', 'Ctrl'],
];

export const SHIFTED_ALTGR_ROWS = [
  ['', '\u17f1', '\u17f2', '\u17f3', '\u17f4', '\u17f5', '\u17f6', '\u17f7', '\u17f8', '\u17f9', '\u17f0', '', '', 'Backspace'],
  ['Tab', '\u19e0', '\u19e1', '\u19e2', '\u19e3', '\u19e4', '\u19e5', '\u19e6', '\u19e7', '\u19e8', '\u19e9', '\u19ea', '\u19eb', '\\'],
  ['Caps Lock', '\u19ec', '\u19ed', '\u19ee', '\u19ef', '\u19f0', '\u19f1', '\u19f2', '\u19f3', '\u19f4', '\u19f5', '\u19f6', 'Enter'],
  ['Shift', '\u19f7', '\u19f8', '\u19f9', '\u19fa', '\u19fb', '\u19fc', '\u19fd', '\u19fe', '\u19ff', '', 'Shift'],
  ['Ctrl', 'Windows', 'Alt', 'Space', 'Alt Gr', 'Windows', 'Menu', 'Ctrl'],
];

export const ENGLISH_ROWS = [
  ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'Backspace'],
  ['Tab', 'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']', '\\'],
  ['Caps Lock', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'", 'Enter'],
  ['Shift', 'z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/', 'Shift'],
  ['Ctrl', 'Windows', 'Alt', 'Space', 'Alt Gr', 'Windows', 'Menu', 'Ctrl'],
];

export const SHIFTED_ENGLISH_ROWS = [
  ['~', '!', '@', '#', '$', '%', '^', '&', '*', '(', ')', '_', '+', 'Backspace'],
  ['Tab', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '{', '}', '|'],
  ['Caps Lock', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ':', '"', 'Enter'],
  ['Shift', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', '<', '>', '?', 'Shift'],
  ['Ctrl', 'Windows', 'Alt', 'Space', 'Alt Gr', 'Windows', 'Menu', 'Ctrl'],
];

const FINGER_BY_COL = [
  'កូនដៃឆ្វេង (Left Pinky)',
  'កូនដៃឆ្វេង (Left Pinky)',
  'នាងដៃឆ្វេង (Left Ring)',
  'ម្រាមកណ្តាលឆ្វេង (Left Middle)',
  'ចង្អុលដៃឆ្វេង (Left Index)',
  'ចង្អុលដៃឆ្វេង (Left Index)',
  'ចង្អុលដៃស្តាំ (Right Index)',
  'ចង្អុលដៃស្តាំ (Right Index)',
  'ម្រាមកណ្តាលស្តាំ (Right Middle)',
  'នាងដៃស្តាំ (Right Ring)',
  'កូនដៃស្តាំ (Right Pinky)',
  'កូនដៃស្តាំ (Right Pinky)',
  'កូនដៃស្តាំ (Right Pinky)',
  'កូនដៃស្តាំ (Right Pinky)',
];

export const EN_TO_KM = {
  '`': '«', '1': '១', '2': '២', '3': '៣', '4': '៤', '5': '៥', '6': '៦', '7': '៧', '8': '៨', '9': '៩', '0': '០', '-': 'ឥ', '=': 'ឲ',
  '~': '»', '@': '\u17d7', '#': '\u17d1', '$': '\u17db', '^': '\u17cd', '&': '\u17d0', '*': '\u17cf', _: '\u17cc',
  q: 'ឆ', w: 'ឹ', e: 'េ', r: 'រ', t: 'ត', y: 'យ', u: 'ុ', i: 'ិ', o: 'ោ', p: 'ផ', '[': 'ៀ', ']': 'ឪ', '\\': 'ឮ',
  a: 'ា', s: 'ស', d: 'ដ', f: 'ថ', g: 'ង', h: 'ហ', j: '្', k: 'ក', l: 'ល', ';': 'ើ', "'": '់',
  z: 'ឋ', x: 'ខ', c: 'ច', v: 'វ', b: 'ប', n: 'ន', m: 'ម', ',': 'ុំ', '.': '។', '/': '៊',
  Q: 'ឈ', W: 'ឺ', E: 'ែ', R: 'ឬ', T: 'ទ', Y: 'ួ', U: 'ូ', I: 'ី', O: 'ៅ', P: 'ភ', '{': 'ឿ', '}': 'ឧ', '|': 'ឭ',
  A: 'ាំ', S: 'ៃ', D: 'ឌ', F: 'ធ', G: 'អ', H: 'ះ', J: 'ញ', K: 'គ', L: 'ឡ', ':': 'ោះ', '"': '៉',
  Z: 'ឍ', X: 'ឃ', C: 'ជ', V: 'េះ', B: 'ព', N: 'ណ', M: 'ំ', '<': 'ុះ', '>': '៕', '?': '?',
};

const NIDA_COMPOSITION_MAP = {
  '\u17fb': 'ុះ',
  '\u17fc': 'ុំ',
  '\u17fd': 'េះ',
  '\u17fe': 'ោះ',
  '\u17ff': 'ាំ',
};

const NIDA_CODE_POSITIONS = {
  Backquote: [0, 0],
  Digit1: [0, 1],
  Digit2: [0, 2],
  Digit3: [0, 3],
  Digit4: [0, 4],
  Digit5: [0, 5],
  Digit6: [0, 6],
  Digit7: [0, 7],
  Digit8: [0, 8],
  Digit9: [0, 9],
  Digit0: [0, 10],
  Minus: [0, 11],
  Equal: [0, 12],
  KeyQ: [1, 1],
  KeyW: [1, 2],
  KeyE: [1, 3],
  KeyR: [1, 4],
  KeyT: [1, 5],
  KeyY: [1, 6],
  KeyU: [1, 7],
  KeyI: [1, 8],
  KeyO: [1, 9],
  KeyP: [1, 10],
  BracketLeft: [1, 11],
  BracketRight: [1, 12],
  Backslash: [1, 13],
  KeyA: [2, 1],
  KeyS: [2, 2],
  KeyD: [2, 3],
  KeyF: [2, 4],
  KeyG: [2, 5],
  KeyH: [2, 6],
  KeyJ: [2, 7],
  KeyK: [2, 8],
  KeyL: [2, 9],
  Semicolon: [2, 10],
  Quote: [2, 11],
  KeyZ: [3, 1],
  KeyX: [3, 2],
  KeyC: [3, 3],
  KeyV: [3, 4],
  KeyB: [3, 5],
  KeyN: [3, 6],
  KeyM: [3, 7],
  Comma: [3, 8],
  Period: [3, 9],
  Slash: [3, 10],
};

const MULTI_CHAR_OUTPUTS = [...new Set(
  Object.values(EN_TO_KM).filter((value) => Array.from(value).length > 1)
)].sort((a, b) => Array.from(b).length - Array.from(a).length);

function normalizeNidaOutput(value) {
  return value
    .replace(/[\u17fb-\u17ff]/g, (char) => NIDA_COMPOSITION_MAP[char] || char)
    .replace(/[\u00a0\u1680\u2000-\u200a\u202f\u205f\u3000]/g, ' ')
    .replace(/[\u200b\ufeff]/g, '');
}

export function normalizeNidaText(text) {
  return normalizeNidaOutput(text).replace(/[ \t]*(?:\r\n?|\n)[ \t]*/g, ' ');
}

export function mapKeyToKhmer(key) {
  if (EN_TO_KM[key]) return EN_TO_KM[key];
  return normalizeNidaOutput(key);
}

export function mapPhysicalKeyToKhmer(code, shifted = false) {
  if (code === 'Space') return ' ';

  const position = NIDA_CODE_POSITIONS[code];
  if (!position) return '';

  const [rowIndex, keyIndex] = position;
  const output = shifted
    ? SHIFTED_KHMER_ROWS[rowIndex][keyIndex]
    : KHMER_ROWS[rowIndex][keyIndex];
  return normalizeNidaOutput(output);
}

export function getKeyboardTarget(chars, index) {
  if (!Array.isArray(chars) || index < 0 || index >= chars.length) return '';
  const remaining = chars.slice(index).join('');
  return MULTI_CHAR_OUTPUTS.find((value) => remaining.startsWith(value)) || chars[index];
}

const FINGER_IDS = ['L5', 'L5', 'L4', 'L3', 'L2', 'L2', 'R2', 'R2', 'R3', 'R4', 'R5', 'R5', 'R5', 'R5'];
const FINGER_NAME_BY_ID = Object.fromEntries(
  FINGER_IDS.map((fingerId, index) => [fingerId, FINGER_BY_COL[index]])
);
const KM_TO_EN = Object.fromEntries(
  Object.entries(EN_TO_KM).map(([key, value]) => [value, key])
);
const SHIFTED_TO_BASE = {
  '~': '`',
  '!': '1',
  '@': '2',
  '#': '3',
  '$': '4',
  '%': '5',
  '^': '6',
  '&': '7',
  '*': '8',
  '(': '9',
  ')': '0',
  _: '-',
  '+': '=',
  '{': '[',
  '}': ']',
  '|': '\\',
  ':': ';',
  '"': "'",
  '<': ',',
  '>': '.',
  '?': '/',
};

function getBaseKey(key) {
  return SHIFTED_TO_BASE[key] || (key.length === 1 ? key.toLowerCase() : key);
}

export function getKeyboardKeyInfo(target) {
  const normalizedTarget = normalizeNidaOutput(target);
  if (normalizedTarget !== target) return getKeyboardKeyInfo(normalizedTarget);

  if (target === ' ') {
    return { keyLabel: 'Space', physicalKey: 'Space', requiresShift: false, shiftHand: null };
  }

  const sourceKey = KM_TO_EN[target] || (SHIFTED_TO_BASE[target] ? target : null);
  if (!sourceKey) {
    return { keyLabel: target, physicalKey: target, requiresShift: false, shiftHand: null };
  }

  const physicalKey = getBaseKey(sourceKey);
  const keyLabel = EN_TO_KM[physicalKey] || target;
  const row = KHMER_ROWS.slice(0, 4).find((keys) => keys.includes(keyLabel));
  const fingerId = row ? FINGER_IDS[row.indexOf(keyLabel)] : null;
  const requiresShift = sourceKey !== physicalKey;
  let shiftHand = null;
  if (requiresShift && fingerId) {
    shiftHand = fingerId.startsWith('L') ? 'right' : 'left';
  }

  return {
    keyLabel,
    physicalKey,
    requiresShift,
    shiftHand,
  };
}

export function getActiveFingerId(target) {
  if (!target) return null;
  const { keyLabel } = getKeyboardKeyInfo(target);
  if (keyLabel === 'Space') return 'R1';
  const row = KHMER_ROWS.slice(0, 4).find((keys) => keys.includes(keyLabel));
  return row ? FINGER_IDS[row.indexOf(keyLabel)] || null : null;
}

export function getActiveFingerIds(target) {
  const activeFinger = getActiveFingerId(target);
  if (!activeFinger) return [];

  const { requiresShift, shiftHand } = getKeyboardKeyInfo(target);
  if (!requiresShift || !shiftHand) return [activeFinger];

  const shiftFinger = shiftHand === 'left' ? 'L5' : 'R5';
  return [shiftFinger, activeFinger];
}

export function getFingerHint(target) {
  if (!target) return 'រួចរាល់! (Completed)';
  if (target === ' ') return 'មេដៃ (Thumb) — ចុច Space';
  if (!KM_TO_EN[target] && !SHIFTED_TO_BASE[target]) {
    return `ចុចអក្សរ "${target}"`;
  }

  const keyInfo = getKeyboardKeyInfo(target);
  const fingerId = getActiveFingerId(target);
  const finger = FINGER_NAME_BY_ID[fingerId] || 'ម្រាមដៃ';
  const keyName = keyInfo.physicalKey.length === 1
    ? keyInfo.physicalKey.toUpperCase()
    : keyInfo.physicalKey;
  const keySequence = keyInfo.requiresShift ? `Shift + ${keyName}` : keyName;
  return `${finger} — ចុច ${keySequence} ដើម្បីវាយ "${target}"`;
}
