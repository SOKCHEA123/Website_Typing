import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Keyboard, Play } from 'lucide-react';
import { COPY, FINGER_GUIDE, KEYBOARD_ROWS } from '../utils/constants';
import { AnimatedTip } from './AnimatedTip';

const LEGEND_FINGERS = ['lp', 'lr', 'lm', 'li', 'lt', 'rt', 'ri', 'rm', 'rr', 'rp'];
const LEFT_FINGERS = ['lp', 'lr', 'lm', 'li', 'lt'];
const RIGHT_FINGERS = ['rp', 'rr', 'rm', 'ri', 'rt'];

const EN_SHIFT_KEYS = {
  Digit1: '!',
  Digit2: '@',
  Digit3: '#',
  Digit4: '$',
  Digit5: '%',
  Digit6: '^',
  Digit7: '&',
  Digit8: '*',
  Digit9: '(',
  Digit0: ')',
};

/* ── កំណត់ម្រាមដៃ និងចលនាលូកទៅចុចតាម Key Code (dx, dy) ── */
function getFingerInfo(code) {
  if (code === 'Space') {
    return { hand: 'both', finger: 4, fingerId: 'th', keyLabel: 'Space', dx: 0, dy: -6 };
  }

  // finger: 0=កូនដៃ, 1=នាង, 2=កណ្តាល, 3=ចង្អុល, 4=មេដៃ
  const leftMap = {
    Backquote: { finger: 0, dx: -12, dy: -46 },
    Digit1: { finger: 0, dx: -4, dy: -46 },
    Digit2: { finger: 1, dx: -4, dy: -46 },
    Digit3: { finger: 2, dx: -4, dy: -46 },
    Digit4: { finger: 3, dx: -4, dy: -46 },
    Digit5: { finger: 3, dx: 20, dy: -46 },

    Tab: { finger: 0, dx: -18, dy: -28 },
    KeyQ: { finger: 0, dx: -2, dy: -28 },
    KeyW: { finger: 1, dx: -2, dy: -28 },
    KeyE: { finger: 2, dx: -2, dy: -28 },
    KeyR: { finger: 3, dx: -2, dy: -28 },
    KeyT: { finger: 3, dx: 22, dy: -28 },

    CapsLock: { finger: 0, dx: -20, dy: -10 },
    KeyA: { finger: 0, dx: 0, dy: -8 },
    KeyS: { finger: 1, dx: 0, dy: -8 },
    KeyD: { finger: 2, dx: 0, dy: -8 },
    KeyF: { finger: 3, dx: 0, dy: -8 },
    KeyG: { finger: 3, dx: 24, dy: -8 },

    ShiftLeft: { finger: 0, dx: -22, dy: 10 },
    KeyZ: { finger: 0, dx: 6, dy: 10 },
    KeyX: { finger: 1, dx: 6, dy: 10 },
    KeyC: { finger: 2, dx: 6, dy: 10 },
    KeyV: { finger: 3, dx: 6, dy: 10 },
    KeyB: { finger: 3, dx: 28, dy: 10 },

    ControlLeft: { finger: 0, dx: -20, dy: 24 },
    MetaLeft: { finger: 0, dx: -6, dy: 24 },
    AltLeft: { finger: 4, dx: -8, dy: 24 },
  };

  const rightMap = {
    Digit6: { finger: 3, dx: 24, dy: -46 },
    Digit7: { finger: 3, dx: 4, dy: -46 },
    Digit8: { finger: 2, dx: 4, dy: -46 },
    Digit9: { finger: 1, dx: 4, dy: -46 },
    Digit0: { finger: 0, dx: 4, dy: -46 },
    Minus: { finger: 0, dx: -18, dy: -46 },
    Equal: { finger: 0, dx: -38, dy: -46 },
    Backspace: { finger: 0, dx: -56, dy: -46 },

    KeyY: { finger: 3, dx: 22, dy: -28 },
    KeyU: { finger: 3, dx: 2, dy: -28 },
    KeyI: { finger: 2, dx: 2, dy: -28 },
    KeyO: { finger: 1, dx: 2, dy: -28 },
    KeyP: { finger: 0, dx: 2, dy: -28 },
    BracketLeft: { finger: 0, dx: -20, dy: -28 },
    BracketRight: { finger: 0, dx: -40, dy: -28 },
    Backslash: { finger: 0, dx: -58, dy: -28 },

    KeyH: { finger: 3, dx: 24, dy: -10 },
    KeyJ: { finger: 3, dx: 0, dy: -8 },
    KeyK: { finger: 2, dx: 0, dy: -8 },
    KeyL: { finger: 1, dx: 0, dy: -8 },
    Semicolon: { finger: 0, dx: 0, dy: -8 },
    Quote: { finger: 0, dx: -22, dy: -8 },
    Enter: { finger: 0, dx: -46, dy: -8 },

    KeyN: { finger: 3, dx: 18, dy: 10 },
    KeyM: { finger: 3, dx: -2, dy: 10 },
    Comma: { finger: 2, dx: -2, dy: 10 },
    Period: { finger: 1, dx: -2, dy: 10 },
    Slash: { finger: 0, dx: -2, dy: 10 },
    ShiftRight: { finger: 0, dx: -30, dy: 10 },

    AltRight: { finger: 4, dx: 6, dy: 24 },
    ControlRight: { finger: 0, dx: -20, dy: 24 },
  };

  if (leftMap[code]) {
    const info = leftMap[code];
    return {
      hand: 'left',
      ...info,
      fingerId: LEFT_FINGERS[info.finger],
      keyLabel: KEYBOARD_ROWS.flat().find((key) => key.code === code)?.en || code,
    };
  }
  if (rightMap[code]) {
    const info = rightMap[code];
    return {
      hand: 'right',
      ...info,
      fingerId: RIGHT_FINGERS[info.finger],
      keyLabel: KEYBOARD_ROWS.flat().find((key) => key.code === code)?.en || code,
    };
  }
  const key = KEYBOARD_ROWS.flat().find((entry) => entry.code === code);
  const leftFinger = key ? LEFT_FINGERS.indexOf(key.finger) : -1;
  const rightFinger = key ? RIGHT_FINGERS.indexOf(key.finger) : -1;
  if (leftFinger >= 0 || rightFinger >= 0) {
    const hand = leftFinger >= 0 ? 'left' : 'right';
    const finger = leftFinger >= 0 ? leftFinger : rightFinger;
    return {
      hand,
      finger,
      fingerId: key.finger,
      keyLabel: key.en || code,
      dx: 0,
      dy: 0,
    };
  }
  return { hand: null, finger: null, fingerId: null, keyLabel: code, dx: 0, dy: 0 };
}

/* ══════════════════════════════════════════════════════════
   🖐️ COLOR-CODED CARTOON HANDS OVERLAY (ម៉ូដពណ៌ម្រាមដៃ + រង្វង់ចុងម្រាម)
══════════════════════════════════════════════════════════ */
function TypingHandsOverlay({ fingerInfo }) {
  const { hand: activeHand, finger: activeFinger, dx = 0, dy = 0 } = fingerInfo;

  const SingleHand = ({ side }) => {
    const isThisHand = activeHand === side || (activeHand === 'both' && activeFinger === 4);
    const isTarget = (f) => isThisHand && activeFinger === f;
    const fingerColor = (f) =>
      FINGER_GUIDE[(side === 'left' ? LEFT_FINGERS : RIGHT_FINGERS)[f]].color;

    const getFingerTransform = (f) => {
      if (!isTarget(f)) {
        return {
          transform: 'translate(0px, 0px)',
          transition: 'transform 110ms cubic-bezier(0.22, 1, 0.36, 1)',
        };
      }
      return {
        transform: `translate(${dx}px, ${dy}px)`,
        transition: 'transform 75ms cubic-bezier(0.22, 1, 0.36, 1)',
      };
    };

    const palmOffset = isThisHand
      ? {
          transform: `translate(${dx * 0.12}px, ${dy * 0.14}px)`,
          transition: 'transform 110ms ease-out',
        }
      : {
          transform: 'translate(0px, 0px)',
          transition: 'transform 130ms ease-out',
        };

    return (
      <g style={palmOffset} filter="url(#attractiveShadow)">
        {/* 1. ម្រាមកូនដៃ (Pinky) */}
        <g
          style={{
            ...getFingerTransform(0),
            filter: isTarget(0) ? `drop-shadow(0 0 10px ${fingerColor(0)})` : undefined,
          }}
        >
          <path
            d="M 60 226
               C 56 190, 62 154, 76 148
               C 90 142, 100 162, 98 198
               C 97 216, 86 230, 72 232 Z"
            fill={fingerColor(0)}
            fillOpacity={isTarget(0) ? 1 : 0.92}
          />
          <circle
            cx="77"
            cy="159"
            r="4.2"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.6"
            opacity="0.88"
          />
        </g>

        {/* 2. ម្រាមនាង (Ring) */}
        <g
          style={{
            ...getFingerTransform(1),
            filter: isTarget(1) ? `drop-shadow(0 0 10px ${fingerColor(1)})` : undefined,
          }}
        >
          <path
            d="M 94 212
               C 92 164, 99 116, 115 110
               C 131 105, 141 130, 138 178
               C 136 202, 122 218, 106 218 Z"
            fill={fingerColor(1)}
            fillOpacity={isTarget(1) ? 1 : 0.92}
          />
          <circle
            cx="116"
            cy="122"
            r="4.6"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.6"
            opacity="0.88"
          />
        </g>

        {/* 3. ម្រាមកណ្តាល (Middle) */}
        <g
          style={{
            ...getFingerTransform(2),
            filter: isTarget(2) ? `drop-shadow(0 0 10px ${fingerColor(2)})` : undefined,
          }}
        >
          <path
            d="M 134 206
               C 134 152, 142 98, 159 94
               C 175 90, 184 118, 180 172
               C 178 198, 163 212, 146 212 Z"
            fill={fingerColor(2)}
            fillOpacity={isTarget(2) ? 1 : 0.92}
          />
          <circle
            cx="160"
            cy="106"
            r="4.8"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.6"
            opacity="0.88"
          />
        </g>

        {/* 4. ម្រាមចង្អុល (Index) */}
        <g
          style={{
            ...getFingerTransform(3),
            filter: isTarget(3) ? `drop-shadow(0 0 10px ${fingerColor(3)})` : undefined,
          }}
        >
          <path
            d="M 176 212
               C 178 166, 187 124, 203 120
               C 218 117, 226 142, 221 186
               C 218 208, 203 220, 188 218 Z"
            fill={fingerColor(3)}
            fillOpacity={isTarget(3) ? 1 : 0.92}
          />
          <circle
            cx="204"
            cy="132"
            r="4.6"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.6"
            opacity="0.88"
          />
        </g>

        {/* បាតដៃ និងកដៃមូលទន់បែប Cartoon */}
        <path
          d="M 86 355
             C 84 316, 62 284, 58 250
             C 55 220, 80 198, 144 198
             C 208 198, 242 216, 246 248
             C 250 282, 224 316, 220 355 Z"
          fill="url(#palmSoft)"
        />

        {/* 5. មេដៃ (Thumb) */}
        <g
          style={{
            ...getFingerTransform(4),
            filter: isTarget(4) ? `drop-shadow(0 0 10px ${fingerColor(4)})` : undefined,
          }}
        >
          <path
            d="M 218 242
               C 246 226, 282 220, 294 234
               C 305 247, 290 268, 258 274
               C 236 278, 218 264, 218 242 Z"
            fill={fingerColor(4)}
            fillOpacity={isTarget(4) ? 1 : 0.92}
          />
          <circle
            cx="281"
            cy="238"
            r="4.4"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.6"
            opacity="0.88"
          />
        </g>
      </g>
    );
  };

  return (
    <div className="pointer-events-none relative z-10 mx-auto mt-4 w-full max-w-[760px] overflow-hidden rounded-2xl border border-sky-200/10 bg-gradient-to-br from-blue-950/45 to-slate-950/65 px-3 py-2">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(56,189,248,0.12),transparent_65%)]" />
      <svg
        viewBox="20 75 720 275"
        preserveAspectRatio="xMidYMid meet"
        className="relative mx-auto h-auto w-full"
      >
        <defs>
          <linearGradient id="palmSoft" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5dac8" />
            <stop offset="65%" stopColor="#ecc6b0" />
            <stop offset="100%" stopColor="#deb097" />
          </linearGradient>

          <filter id="attractiveShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#020617" floodOpacity="0.35" />
          </filter>
        </defs>

        <g transform="translate(56, 0)">
          <SingleHand side="left" />
        </g>

        <g transform="translate(704, 0) scale(-1, 1)">
          <SingleHand side="right" />
        </g>
      </svg>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   KEYBOARD COMPONENT
══════════════════════════════════════════════════════════ */
export function InteractiveKeyboard({
  lang = 'KH',
  showHands = true,
  onStartPractice,
}) {
  const t = COPY[lang] || COPY.KH;
  const [activeKeys, setActiveKeys] = useState(new Set());
  const [shiftPressed, setShiftPressed] = useState(false);
  const [showGuide, setShowGuide] = useState(showHands);
  const [fingerInfo, setFingerInfo] = useState({});
  const fingerResetTimer = useRef(null);

  const pressKey = useCallback((code) => {
    if (fingerResetTimer.current) window.clearTimeout(fingerResetTimer.current);
    if (code === 'ShiftLeft' || code === 'ShiftRight') setShiftPressed(true);
    setActiveKeys((previous) => new Set(previous).add(code));
    setFingerInfo(getFingerInfo(code));
  }, []);

  const releaseKey = useCallback((code) => {
    if (code === 'ShiftLeft' || code === 'ShiftRight') setShiftPressed(false);
    setActiveKeys((previous) => {
      const next = new Set(previous);
      next.delete(code);
      return next;
    });
    if (fingerResetTimer.current) window.clearTimeout(fingerResetTimer.current);
    fingerResetTimer.current = window.setTimeout(() => setFingerInfo({}), 900);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => pressKey(event.code);
    const handleKeyUp = (event) => releaseKey(event.code);
    const handleBlur = () => {
      if (fingerResetTimer.current) window.clearTimeout(fingerResetTimer.current);
      setActiveKeys(new Set());
      setShiftPressed(false);
      setFingerInfo({});
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
      if (fingerResetTimer.current) window.clearTimeout(fingerResetTimer.current);
    };
  }, [pressKey, releaseKey]);

  const isShiftActive =
    shiftPressed || activeKeys.has('ShiftLeft') || activeKeys.has('ShiftRight');

  return (
    <section className="relative mt-8 rounded-[2rem] border border-amber-300/25 bg-gradient-to-br from-blue-950/85 via-slate-950/95 to-amber-950/30 p-4 shadow-[0_24px_70px_rgba(2,6,23,0.6)] sm:p-6">
      <div className="absolute inset-2 rounded-[1.6rem] border border-amber-200/10" aria-hidden="true" />
      <div className="relative z-10">
        <header className="mb-5 flex flex-col gap-4 border-b border-amber-200/15 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-amber-300">
              <Keyboard className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-[0.2em]">{t.tryKeyboard}</span>
            </div>
            <h2 className="mt-2 text-xl font-black text-white sm:text-2xl">{t.guideTitle}</h2>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-300">{t.guideSubtitle}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {onStartPractice && (
              <button
                type="button"
                onClick={onStartPractice}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-300/60 bg-gradient-to-r from-amber-300 to-yellow-500 px-4 py-2 text-sm font-extrabold text-blue-950 shadow-[0_8px_24px_rgba(251,191,36,0.18)] transition hover:brightness-110"
              >
                <Play className="h-4 w-4 fill-current" />
                {t.startPractice}
              </button>
            )}
          </div>
        </header>

        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
            <span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1 text-amber-100">
              {t.leftHand}
            </span>
            <span className="rounded-full border border-blue-300/20 bg-blue-300/10 px-3 py-1 text-blue-100">
              {t.rightHand}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowGuide((visible) => !visible)}
              aria-pressed={showGuide}
              className="rounded-lg border border-slate-500/40 bg-slate-900/80 px-3 py-1.5 text-xs font-bold text-slate-200 transition hover:border-amber-300/50"
            >
              {showGuide ? t.hideHands : t.showHands}
            </button>
            <span
              className={`rounded-lg border px-3 py-1.5 text-xs font-bold ${
                isShiftActive
                  ? 'border-amber-300 bg-amber-300 text-blue-950'
                  : 'border-slate-500/40 bg-slate-900/80 text-slate-300'
              }`}
            >
              {isShiftActive ? t.shiftActive : t.shiftHint}
            </span>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-600/70 bg-[#0a1730] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:p-4">
          <div className="min-w-[720px] space-y-1.5">
            {KEYBOARD_ROWS.map((row, rowIndex) => (
              <div key={rowIndex} className="flex gap-1.5">
                {row.map((key, keyIndex) => {
                  const isActive = activeKeys.has(key.code);
                  const isModifier = key.type === 'mod' || key.type === 'space';
                  const finger = FINGER_GUIDE[key.finger] || FINGER_GUIDE.th;
                  const isLetter = /^[a-z]$/i.test(key.en || '');
                  const englishLabel = isLetter
                    ? isShiftActive
                      ? key.en.toUpperCase()
                      : key.en.toLowerCase()
                    : isShiftActive
                    ? key.enShift || EN_SHIFT_KEYS[key.code] || key.en
                    : key.en;
                  const keyLabel = lang === 'EN'
                    ? englishLabel || t.spaceLabel
                    : isShiftActive
                    ? key.shiftKh
                    : key.kh;

                  return (
                    <motion.button
                      key={`${rowIndex}-${keyIndex}`}
                      type="button"
                      whileTap={{ scale: 0.94, y: 2 }}
                      onPointerDown={() => pressKey(key.code)}
                      onPointerUp={() => releaseKey(key.code)}
                      onPointerLeave={() => {
                        if (activeKeys.has(key.code)) releaseKey(key.code);
                      }}
                      onPointerCancel={() => releaseKey(key.code)}
                      aria-label={`${key.en || t.spaceLabel}, ${finger[lang]}`}
                      aria-pressed={isActive}
                      className={`relative flex h-12 select-none flex-col items-center justify-center rounded-lg border text-slate-950 transition-all duration-100 ${
                        key.flex || 'flex-1'
                      } ${
                        isActive
                          ? 'translate-y-0.5 text-white shadow-[0_0_20px_rgba(251,191,36,0.32)]'
                          : 'text-white shadow-[0_3px_0_rgba(2,6,23,0.7)] hover:brightness-110'
                      } ${key.home ? 'ring-1 ring-amber-200/50' : ''}`}
                      style={{
                        borderColor: isActive ? finger.color : `${finger.color}99`,
                        backgroundColor: isActive ? finger.color : `${finger.color}28`,
                        boxShadow: isActive ? `0 0 18px ${finger.color}70` : undefined,
                      }}
                    >
                      {isModifier ? (
                        <span className="px-1 text-center text-[10px] font-extrabold leading-tight sm:text-xs">
                          {keyLabel}
                        </span>
                      ) : (
                        <>
                          <span className="absolute left-1.5 top-1 font-mono text-[9px] font-black text-white/85">
                            {key.en}
                          </span>
                          {(key.enShift || EN_SHIFT_KEYS[key.code]) && (
                            <span className="absolute right-1.5 top-1 font-mono text-[8px] font-bold text-white/65">
                              {key.enShift || EN_SHIFT_KEYS[key.code]}
                            </span>
                          )}
                          <span className="mt-1 text-base font-black leading-none sm:text-lg">
                            {keyLabel}
                          </span>
                          {key.homeMark && (
                            <span className="absolute bottom-1 h-0.5 w-4 rounded-full bg-amber-100/90" />
                          )}
                        </>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {showGuide && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25 }}
            >
              <TypingHandsOverlay fingerInfo={fingerInfo} />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(250px,0.7fr)]">
          <div className="rounded-2xl border border-amber-200/15 bg-slate-950/50 p-4">
            <h3 className="text-sm font-extrabold text-amber-100">{t.legendTitle}</h3>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {LEGEND_FINGERS.map((fingerId) => {
                const finger = FINGER_GUIDE[fingerId];
                return (
                  <div
                    key={fingerId}
                    className="flex min-w-0 items-center gap-2 rounded-lg border border-white/5 bg-white/[0.035] px-2 py-2"
                  >
                    <span
                      className="h-3 w-3 shrink-0 rounded-full ring-2 ring-white/10"
                      style={{ backgroundColor: finger.color }}
                    />
                    <span className="truncate text-[11px] font-semibold text-slate-200">
                      {finger[lang]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-blue-300/15 bg-blue-950/35 p-4">
            <h3 className="text-sm font-extrabold text-blue-100">{t.homeRowTitle}</h3>
            <p className="mt-2 font-mono text-lg font-black tracking-[0.24em] text-amber-200">
              A S D F <span className="text-slate-500">|</span> J K L ;
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">{t.homeRowHint}</p>
          </div>
        </div>

        <AnimatedTip fingerInfo={fingerInfo} lang={lang} />
      </div>
    </section>
  );
}