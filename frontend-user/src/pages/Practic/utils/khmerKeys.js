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
  ['Ctrl', 'Alt', 'Space', 'Alt', 'Ctrl'],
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
];

export const EN_TO_KM = {
  '`': '«', '1': '១', '2': '២', '3': '៣', '4': '៤', '5': '៥', '6': '៦', '7': '៧', '8': '៨', '9': '៩', '0': '០', '-': 'ឥ', '=': 'ឲ',
  q: 'ឆ', w: 'ឹ', e: 'េ', r: 'រ', t: 'ត', y: 'យ', u: 'ុ', i: 'ិ', o: 'ោ', p: 'ផ', '[': 'ៀ', ']': 'ឪ', '\\': 'ឮ',
  a: 'ា', s: 'ស', d: 'ដ', f: 'ថ', g: 'ង', h: 'ហ', j: '្', k: 'ក', l: 'ល', ';': 'ើ', "'": '់',
  z: 'ឋ', x: 'ខ', c: 'ច', v: 'វ', b: 'ប', n: 'ន', m: 'ម', ',': 'ុំ', '.': '។', '/': '៊',
  Q: 'ឈ', W: 'ឺ', E: 'ែ', R: 'ឬ', T: 'ទ', Y: 'ួ', U: 'ូ', I: 'ី', O: 'ៅ', P: 'ភ', '{': 'ឿ', '}': 'ឧ', '|': 'ឭ',
  A: 'ាំ', S: 'ៃ', D: 'ឌ', F: 'ធ', G: 'អ', H: 'ះ', J: 'ញ', K: 'គ', L: 'ឡ', ':': 'ោះ', '"': '៉',
  Z: 'ឍ', X: 'ឃ', C: 'ជ', V: 'េះ', B: 'ព', N: 'ណ', M: 'ំ', '<': 'ុះ', '>': '៕', '?': '?',
};

export function mapKeyToKhmer(key) {
  return EN_TO_KM[key] || key;
}

const FINGER_IDS = ['L5', 'L5', 'L4', 'L3', 'L2', 'L2', 'R2', 'R2', 'R3', 'R4', 'R5', 'R5', 'R5'];

export function getActiveFingerId(target) {
  if (!target) return null;
  if (target === ' ') return 'R1';
  for (const row of KHMER_ROWS.slice(0, 4)) {
    const col = row.indexOf(target);
    if (col !== -1) return FINGER_IDS[col] || null;
  }
  return null;
}

export function getFingerHint(target) {
  if (!target) return 'រួចរាល់! (Completed)';
  if (target === ' ') return 'មេដៃ (Thumb) — ចុច Space';
  const enKey = Object.keys(EN_TO_KM).find((k) => EN_TO_KM[k] === target);
  const keyText = enKey ? `"${target}" (ឬ ${enKey.toUpperCase()})` : `"${target}"`;
  for (const row of KHMER_ROWS.slice(0, 4)) {
    const col = row.indexOf(target);
    if (col !== -1) {
      const finger = FINGER_BY_COL[col] || 'ម្រាមដៃ';
      return `${finger} — ចុច ${keyText}`;
    }
  }
  return `ចុចអក្សរ ${keyText}`;
}
