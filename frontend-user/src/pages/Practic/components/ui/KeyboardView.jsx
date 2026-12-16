import { KHMER_ROWS, getActiveFingerId } from '../../utils/khmerKeys';

const MOD_KEYS = new Set(['Backspace', 'Tab', 'Caps Lock', 'Enter', 'Shift', 'Ctrl', 'Alt']);
const FINGERS = [
  { id: 'L5', label: 'កូន' },
  { id: 'L4', label: 'នាង' },
  { id: 'L3', label: 'កណ្តាល' },
  { id: 'L2', label: 'ចង្អុល' },
  { id: 'L1', label: 'មេដៃ' },
  { id: 'R1', label: 'មេដៃ' },
  { id: 'R2', label: 'ចង្អុល' },
  { id: 'R3', label: 'កណ្តាល' },
  { id: 'R4', label: 'នាង' },
  { id: 'R5', label: 'កូន' },
];

export default function KeyboardView({ target }) {
  const activeFinger = getActiveFingerId(target);

  return (
    <div className="kta-kb-wrap">
      <div className="kta-keyboard" aria-label="Khmer Keyboard">
        {KHMER_ROWS.map((row, rIdx) => (
          <div key={rIdx} className="kta-krow">
            {row.map((keyLabel, kIdx) => {
              const isSpace = keyLabel === 'Space';
              const isMod = MOD_KEYS.has(keyLabel);
              const isWide = keyLabel === 'Backspace' || keyLabel === 'Caps Lock' || keyLabel === 'Enter' || keyLabel === 'Shift';
              const isHit =
                (isSpace && target === ' ') ||
                (!isSpace && !isMod && target && keyLabel === target);
              return (
                <kbd
                  key={`${rIdx}-${kIdx}`}
                  className={[
                    isSpace ? 'space' : '',
                    isMod ? 'mod' : '',
                    isWide ? 'wide' : '',
                    isHit ? 'hit' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {isSpace ? '' : keyLabel}
                </kbd>
              );
            })}
          </div>
        ))}
      </div>
      <svg className="kta-hands-overlay" viewBox="0 0 700 220" aria-hidden="true">
        {/* Left Hand */}
        <g className="hand-group">
          <path d="M95 220 C98 175, 102 145, 114 115 L122 92 C125 82, 137 84, 136 96 L132 132" className={activeFinger === 'L5' ? 'on' : ''} />
          <path d="M132 132 L144 76 C147 64, 161 66, 159 79 L154 126" className={activeFinger === 'L4' ? 'on' : ''} />
          <path d="M154 126 L168 62 C171 50, 186 52, 184 66 L178 124" className={activeFinger === 'L3' ? 'on' : ''} />
          <path d="M178 124 L196 74 C200 62, 214 66, 210 79 L198 134" className={activeFinger === 'L2' ? 'on' : ''} />
          <path d="M198 134 L222 114 C232 106, 242 118, 232 130 L212 162 C206 178, 198 198, 188 220" className={activeFinger === 'L1' ? 'on' : ''} />
        </g>
        {/* Right Hand */}
        <g className="hand-group">
          <path d="M605 220 C602 175, 598 145, 586 115 L578 92 C575 82, 563 84, 564 96 L568 132" className={activeFinger === 'R5' ? 'on' : ''} />
          <path d="M568 132 L556 76 C553 64, 539 66, 541 79 L546 126" className={activeFinger === 'R4' ? 'on' : ''} />
          <path d="M546 126 L532 62 C529 50, 514 52, 516 66 L522 124" className={activeFinger === 'R3' ? 'on' : ''} />
          <path d="M522 124 L504 74 C500 62, 486 66, 490 79 L502 134" className={activeFinger === 'R2' ? 'on' : ''} />
          <path d="M502 134 L478 114 C468 106, 458 118, 468 130 L488 162 C494 178, 502 198, 512 220" className={activeFinger === 'R1' ? 'on' : ''} />
        </g>
      </svg>
    </div>
  );
}
