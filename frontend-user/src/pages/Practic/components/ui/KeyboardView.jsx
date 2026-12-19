import {
  ALTGR_ROWS,
  ENGLISH_ROWS,
  KHMER_ROWS,
  SHIFTED_ENGLISH_ROWS,
  SHIFTED_KHMER_ROWS,
  SHIFTED_ALTGR_ROWS,
  getActiveFingerIds,
  getKeyboardKeyInfo,
} from '../../utils/khmerKeys';

const MOD_KEYS = new Set([
  'Backspace', 'Tab', 'Caps Lock', 'Enter', 'Shift', 'Ctrl', 'Alt',
  'Alt Gr', 'Windows', 'Menu',
]);
const KHMER_MOD_LABELS = {
  Backspace: 'លុបថយក្រោយ',
  Tab: 'ថេប',
  'Caps Lock': 'ចាក់សោអក្សរធំ',
  Enter: 'បញ្ចូល',
  Shift: 'ប្តូរ',
  Ctrl: 'បញ្ជា',
  Alt: 'ជំនួស',
  'Alt Gr': 'ជំនួស',
  Space: 'ដកឃ្លា',
};

export default function KeyboardView({ target }) {
  const activeFingers = getActiveFingerIds(target);
  const activeKey = getKeyboardKeyInfo(target);

  return (
    <div className="kta-kb-wrap">
      <div className="kta-keyboard" aria-label="Khmer Keyboard">
        {KHMER_ROWS.map((row, rIdx) => (
          <div key={rIdx} className="kta-krow">
            {row.map((keyLabel, kIdx) => {
              const englishLabel = ENGLISH_ROWS[rIdx][kIdx];
              const shiftedEnglishLabel = SHIFTED_ENGLISH_ROWS[rIdx][kIdx];
              const shiftedKhmerLabel = SHIFTED_KHMER_ROWS[rIdx][kIdx];
              const altGrLabel = ALTGR_ROWS[rIdx][kIdx];
              const shiftedAltGrLabel = SHIFTED_ALTGR_ROWS[rIdx][kIdx];
              const isSpace = keyLabel === 'Space';
              const isMod = MOD_KEYS.has(keyLabel);
              const isBlankMod = keyLabel === 'Windows' || keyLabel === 'Menu';
              const isWide = ['Backspace', 'Caps Lock', 'Enter', 'Shift'].includes(keyLabel);
              const isHit = isSpace
                ? activeKey.keyLabel === 'Space'
                : !isMod && keyLabel === activeKey.keyLabel;
              const isShiftHit = keyLabel === 'Shift'
                && activeKey.requiresShift
                && ((activeKey.shiftHand === 'left' && kIdx === 0)
                  || (activeKey.shiftHand === 'right' && kIdx === row.length - 1));
              const altGrTitle = [
                altGrLabel && `AltGr: ${altGrLabel}`,
                shiftedAltGrLabel && `AltGr+Shift: ${shiftedAltGrLabel}`,
              ].filter(Boolean).join(' · ');
              let keyContent = keyLabel;
              if (isSpace || isMod) {
                keyContent = isBlankMod ? null : (
                  <>
                    <span className="kta-key-special-en">{isSpace ? 'SPACE' : keyLabel}</span>
                    <span className="kta-key-special-kh">{KHMER_MOD_LABELS[keyLabel]}</span>
                  </>
                );
              } else {
                keyContent = (
                  <>
                    <span className="kta-key-en-shift">{shiftedEnglishLabel}</span>
                    {shiftedKhmerLabel && (
                      <span className="kta-key-kh-shift">{shiftedKhmerLabel}</span>
                    )}
                    <span className="kta-key-en">{englishLabel}</span>
                    <span className="kta-key-kh">{keyLabel}</span>
                  </>
                );
              }
              const ariaLabel = isSpace || isMod
                ? KHMER_MOD_LABELS[keyLabel]
                  ? `${keyLabel}: ${KHMER_MOD_LABELS[keyLabel]}`
                  : keyLabel
                : `${englishLabel}: ${keyLabel}`;

              return (
                <kbd
                  key={`${rIdx}-${kIdx}`}
                  aria-label={ariaLabel}
                  title={altGrTitle || undefined}
                  className={[
                    isSpace ? 'space' : '',
                    isMod ? 'mod' : '',
                    isBlankMod ? 'blank-mod' : '',
                    isWide ? 'wide' : '',
                    isHit ? 'hit' : '',
                    isShiftHit ? 'shift-hit' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {keyContent}
                </kbd>
              );
            })}
          </div>
        ))}
      </div>
      <svg className="kta-hands-overlay" viewBox="0 0 700 220" aria-hidden="true">
        {/* Left Hand */}
        <g className="hand-group">
          <path d="M95 220 C98 175, 102 145, 114 115 L122 92 C125 82, 137 84, 136 96 L132 132" className={activeFingers.includes('L5') ? 'on' : ''} />
          <path d="M132 132 L144 76 C147 64, 161 66, 159 79 L154 126" className={activeFingers.includes('L4') ? 'on' : ''} />
          <path d="M154 126 L168 62 C171 50, 186 52, 184 66 L178 124" className={activeFingers.includes('L3') ? 'on' : ''} />
          <path d="M178 124 L196 74 C200 62, 214 66, 210 79 L198 134" className={activeFingers.includes('L2') ? 'on' : ''} />
          <path d="M198 134 L222 114 C232 106, 242 118, 232 130 L212 162 C206 178, 198 198, 188 220" className={activeFingers.includes('L1') ? 'on' : ''} />
        </g>
        {/* Right Hand */}
        <g className="hand-group">
          <path d="M605 220 C602 175, 598 145, 586 115 L578 92 C575 82, 563 84, 564 96 L568 132" className={activeFingers.includes('R5') ? 'on' : ''} />
          <path d="M568 132 L556 76 C553 64, 539 66, 541 79 L546 126" className={activeFingers.includes('R4') ? 'on' : ''} />
          <path d="M546 126 L532 62 C529 50, 514 52, 516 66 L522 124" className={activeFingers.includes('R3') ? 'on' : ''} />
          <path d="M522 124 L504 74 C500 62, 486 66, 490 79 L502 134" className={activeFingers.includes('R2') ? 'on' : ''} />
          <path d="M502 134 L478 114 C468 106, 458 118, 468 130 L488 162 C494 178, 502 198, 512 220" className={activeFingers.includes('R1') ? 'on' : ''} />
        </g>
      </svg>
    </div>
  );
}
