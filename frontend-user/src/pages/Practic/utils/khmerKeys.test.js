import {
  ENGLISH_ROWS,
  ALTGR_ROWS,
  getActiveFingerIds,
  getFingerHint,
  KHMER_ROWS,
  getKeyboardTarget,
  getKeyboardKeyInfo,
  mapKeyToKhmer,
  mapPhysicalKeyToKhmer,
  normalizeNidaText,
  SHIFTED_ENGLISH_ROWS,
  SHIFTED_KHMER_ROWS,
  SHIFTED_ALTGR_ROWS,
} from './khmerKeys';

describe('Khmer NIDA keyboard guidance', () => {
  it('keeps the English and Khmer labels aligned on every virtual key', () => {
    expect(ENGLISH_ROWS.map((row) => row.length))
      .toEqual(KHMER_ROWS.map((row) => row.length));
    expect(SHIFTED_ENGLISH_ROWS.map((row) => row.length))
      .toEqual(KHMER_ROWS.map((row) => row.length));
    expect(SHIFTED_KHMER_ROWS.map((row) => row.length))
      .toEqual(KHMER_ROWS.map((row) => row.length));
    expect(ALTGR_ROWS.map((row) => row.length))
      .toEqual(KHMER_ROWS.map((row) => row.length));
    expect(SHIFTED_ALTGR_ROWS.map((row) => row.length))
      .toEqual(KHMER_ROWS.map((row) => row.length));
  });

  it('maps an unshifted Khmer character to its displayed physical key', () => {
    expect(getKeyboardKeyInfo('ក')).toEqual({
      keyLabel: 'ក',
      physicalKey: 'k',
      requiresShift: false,
      shiftHand: null,
    });
  });

  it('accepts direct Khmer (NIDA) output and normalizes its five composed vowels', () => {
    expect(mapKeyToKhmer('ឈ')).toBe('ឈ');
    expect(['\u17fb', '\u17fc', '\u17fd', '\u17fe', '\u17ff'].map(mapKeyToKhmer))
      .toEqual(['ុះ', 'ុំ', 'េះ', 'ោះ', 'ាំ']);
  });

  it('normalizes lesson text so NIDA composition targets highlight their physical key', () => {
    const text = normalizeNidaText('ក\u17ff');

    expect(text).toBe('កា\u17c6');
    expect(getKeyboardTarget(Array.from(text), 1)).toBe('ាំ');
    expect(getKeyboardKeyInfo('\u17ff')).toMatchObject({
      keyLabel: 'ា',
      physicalKey: 'a',
      requiresShift: true,
    });
  });

  it('converts non-breaking spaces and removes zero-width formatting marks', () => {
    expect(normalizeNidaText('ក\u00a0ខ')).toBe('ក ខ');
    expect(normalizeNidaText('ក\u2009ខ\u3000ឃ')).toBe('ក ខ ឃ');
    expect(normalizeNidaText('ក\u200bខ\ufeff')).toBe('កខ');
    expect(normalizeNidaText('ក ខ\nគ ឃ\r\nង')).toBe('ក ខ គ ឃ ង');
    expect(getKeyboardKeyInfo('\u00a0')).toMatchObject({
      keyLabel: 'Space',
      physicalKey: 'Space',
    });
  });

  it('maps physical key positions to the NIDA base and Shift outputs', () => {
    expect(mapPhysicalKeyToKhmer('KeyQ')).toBe('ឆ');
    expect(mapPhysicalKeyToKhmer('KeyQ', true)).toBe('ឈ');
    expect(mapPhysicalKeyToKhmer('KeyA')).toBe('ា');
    expect(mapPhysicalKeyToKhmer('KeyA', true)).toBe('ាំ');
    expect(mapPhysicalKeyToKhmer('Digit1', true)).toBe('!');
    expect(mapPhysicalKeyToKhmer('Digit7', true)).toBe('\u17d0');
    expect(mapPhysicalKeyToKhmer('Space')).toBe(' ');
    expect(mapPhysicalKeyToKhmer('Unidentified')).toBe('');
  });

  it('highlights Shift + 7 for the Khmer NIDA shifted-seven character', () => {
    expect(getKeyboardKeyInfo('\u17d0')).toEqual({
      keyLabel: '៧',
      physicalKey: '7',
      requiresShift: true,
      shiftHand: 'left',
    });
    expect(getFingerHint('\u17d0')).toContain('Shift + 7');
  });

  it('highlights the base key and opposite-hand Shift for shifted characters', () => {
    expect(getKeyboardKeyInfo('គ')).toEqual({
      keyLabel: 'ក',
      physicalKey: 'k',
      requiresShift: true,
      shiftHand: 'left',
    });
    expect(getActiveFingerIds('គ')).toEqual(['L5', 'R3']);
    expect(getFingerHint('គ')).toContain('Shift + K');
  });

  it('maps shifted punctuation to its unshifted keyboard key', () => {
    expect(getKeyboardKeyInfo('ោះ')).toEqual({
      keyLabel: 'ើ',
      physicalKey: ';',
      requiresShift: true,
      shiftHand: 'left',
    });
  });

  it('keeps NIDA outputs made of multiple code points together as one key target', () => {
    const textChars = Array.from('នេះ');
    const target = getKeyboardTarget(textChars, 1);

    expect(target).toBe('េះ');
    expect(getKeyboardKeyInfo(target)).toMatchObject({
      keyLabel: 'វ',
      physicalKey: 'v',
      requiresShift: true,
    });
  });
});
