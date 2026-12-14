import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import TypingTest from '../components/Typing/TypingTest';
import { khmerLessons } from '../data/typingData';
import { saveTypingResult } from '../services/typingService';

const STORAGE_LESSON_KEY = 'khmer_typing_last_lesson_id';

/* ── Decorative floating Khmer letters ── */
const FLOATING_GLYPHS = [
  { char: 'ក', top: '8%', left: '6%', size: 'text-6xl', delay: '0s', duration: '14s' },
  { char: 'ខ', top: '22%', left: '92%', size: 'text-5xl', delay: '2s', duration: '16s' },
  { char: 'គ', top: '58%', left: '4%', size: 'text-7xl', delay: '1s', duration: '18s' },
  { char: 'ឃ', top: '74%', left: '88%', size: 'text-5xl', delay: '3s', duration: '15s' },
  { char: 'ង', top: '40%', left: '96%', size: 'text-4xl', delay: '4s', duration: '17s' },
  { char: 'ច', top: '88%', left: '12%', size: 'text-6xl', delay: '2.5s', duration: '19s' },
  { char: 'ជ', top: '14%', left: '48%', size: 'text-4xl', delay: '1.5s', duration: '13s' },
  { char: 'ញ', top: '66%', left: '52%', size: 'text-5xl', delay: '3.5s', duration: '20s' },
];

/* ── Decorative dot particles ── */
const DOTS = Array.from({ length: 18 }, (_, i) => ({
  top: `${(i * 37) % 100}%`,
  left: `${(i * 53) % 100}%`,
  size: i % 3 === 0 ? 'h-1.5 w-1.5' : i % 3 === 1 ? 'h-1 w-1' : 'h-2 w-2',
  delay: `${(i * 0.4) % 5}s`,
  duration: `${4 + (i % 4)}s`,
}));

/* ══════════════════════════════════════════════
   KHMER KEYBOARD LAYOUT MAPPING (NORMAL + SHIFT)
══════════════════════════════════════════════ */
const KEYBOARD_ROWS = [
  // Row 1
  [
    { code: '`', kh: '«', shiftKh: '»' },
    { code: '1', kh: '១', shiftKh: '!' },
    { code: '2', kh: '២', shiftKh: 'ៗ' },
    { code: '3', kh: '៣', shiftKh: '"' },
    { code: '4', kh: '៤', shiftKh: '៛' },
    { code: '5', kh: '៥', shiftKh: '%' },
    { code: '6', kh: '៦', shiftKh: '៍' },
    { code: '7', kh: '៧', shiftKh: '័' },
    { code: '8', kh: '៨', shiftKh: '៏' },
    { code: '9', kh: '៩', shiftKh: '(' },
    { code: '0', kh: '០', shiftKh: ')' },
    { code: '-', kh: '-', shiftKh: '៌' },
    { code: '=', kh: '=', shiftKh: '៎' },
    { code: 'Backspace', kh: 'លុប', shiftKh: 'លុប', flex: 'flex-[2]' },
  ],
  // Row 2
  [
    { code: 'Tab', kh: 'Tab', shiftKh: 'Tab', flex: 'flex-[1.5]' },
    { code: 'q', kh: 'ឆ', shiftKh: 'ឈ' },
    { code: 'w', kh: 'ឹ', shiftKh: 'ឺ' },
    { code: 'e', kh: 'ើ', shiftKh: 'ែ' },
    { code: 'r', kh: 'ភ', shiftKh: 'ឬ' },
    { code: 't', kh: 'រ', shiftKh: 'ឫ' },
    { code: 'y', kh: 'ត', shiftKh: 'ទ' },
    { code: 'u', kh: 'យ', shiftKh: 'ូ' },
    { code: 'i', kh: 'ុ', shiftKh: 'ី' },
    { code: 'o', kh: 'វ', shiftKh: 'ៅ' },
    { code: 'p', kh: 'ប', shiftKh: 'ផ' },
    { code: '[', kh: 'ន', shiftKh: 'ៀ' },
    { code: ']', kh: 'ម', shiftKh: 'ឿ' },
    { code: '\\', kh: '្', shiftKh: '៖', flex: 'flex-[1.5]' },
  ],
  // Row 3
  [
    { code: 'CapsLock', kh: 'Caps', shiftKh: 'Caps', flex: 'flex-[1.8]' },
    { code: 'a', kh: 'អ', shiftKh: 'ាំ' },
    { code: 's', kh: '់', shiftKh: 'ៃ' },
    { code: 'd', kh: 'ិ', shiftKh: 'ី' },
    { code: 'f', kh: 'ទ', shiftKh: 'ធ' },
    { code: 'g', kh: 'ផ', shiftKh: 'ព' },
    { code: 'h', kh: '។', shiftKh: 'ហ' },
    { code: 'j', kh: 'ស', shiftKh: '្ស' },
    { code: 'k', kh: 'ដ', shiftKh: 'ឌ' },
    { code: 'l', kh: 'ថ', shiftKh: 'ឋ' },
    { code: ';', kh: 'ង', shiftKh: 'ញ' },
    { code: "'", kh: 'ហ', shiftKh: '៉' },
    { code: 'Enter', kh: 'បញ្ចូល', shiftKh: 'បញ្ចូល', flex: 'flex-[2.2]' },
  ],
  // Row 4
  [
    { code: 'Shift', kh: 'Shift', shiftKh: 'Shift', flex: 'flex-[2.3]' },
    { code: 'z', kh: 'ព', shiftKh: 'ឍ' },
    { code: 'x', kh: 'ោ', shiftKh: 'ៅ' },
    { code: 'c', kh: 'ះ', shiftKh: 'ច' },
    { code: 'v', kh: 'ឫ', shiftKh: 'ឬ' },
    { code: 'b', kh: 'ឈ', shiftKh: 'ញ' },
    { code: 'n', kh: 'ខ', shiftKh: 'ខ្' },
    { code: 'm', kh: 'ៃ', shiftKh: 'ំ' },
    { code: ',', kh: 'ច', shiftKh: '៖' },
    { code: '.', kh: 'ហ', shiftKh: '។' },
    { code: '/', kh: '។', shiftKh: '៊' },
    { code: 'ShiftRight', kh: 'Shift', shiftKh: 'Shift', flex: 'flex-[2.7]' },
  ],
  // Row 5
  [
    { code: 'Control', kh: 'Ctrl', shiftKh: 'Ctrl', flex: 'flex-[1.5]' },
    { code: 'Alt', kh: 'Alt', shiftKh: 'Alt', flex: 'flex-[1.2]' },
    { code: 'Meta', kh: 'Win', shiftKh: 'Win', flex: 'flex-[1.2]' },
    { code: ' ', kh: 'ចន្លោះ', shiftKh: 'ចន្លោះ', flex: 'flex-[6]' },
    { code: 'AltRight', kh: 'Alt', shiftKh: 'Alt', flex: 'flex-[1.2]' },
    { code: 'ControlRight', kh: 'Ctrl', shiftKh: 'Ctrl', flex: 'flex-[1.5]' },
  ],
];

const COPY = {
  KH: {
    badge: 'មេរៀនហ្វឹកហាត់',
    title: 'ហ្វឹកហាត់វាយអក្សរខ្មែរតាមលំដាប់',
    subtitle: 'ជ្រើសរើសមេរៀន ហើយវាយតាមអត្ថបទ ដើម្បីវាស់ល្បឿន និងភាពត្រឹមត្រូវរបស់អ្នក។',
    progressLabel: 'វឌ្ឍនភាពមេរៀន',
    totalLessons: 'មេរៀនសរុប',
    currentLevel: 'កម្រិតបច្ចុប្បន្ន',
    targetWpm: 'គោលដៅ WPM',
    pickLesson: 'ជ្រើសរើសមេរៀន',
    goalPrefix: 'គោលដៅ',
    practicing: 'កំពុងហាត់',
    startLesson: 'ចាប់ផ្តើម →',
    prevLesson: '← មេរៀនមុន',
    nextLesson: 'មេរៀនបន្ទាប់ →',
    savedNotice: 'បានរក្សាទុកលទ្ធផលហ្វឹកហាត់រួចរាល់!',
    tryKeyboard: 'សាកល្បងចុចលើក្តារចុចរបស់អ្នក',
    shiftHint: 'សង្កត់ Shift ដើម្បីមើលជួរលើ',
    saveError: 'មិនអាចរក្សាទុកលទ្ធផលបានទេ។',
  },
  EN: {
    badge: 'Practice Lessons',
    title: 'Progressive Khmer Typing Practice',
    subtitle: 'Select a lesson and type along to build speed and accuracy.',
    progressLabel: 'Lesson Progress',
    totalLessons: 'Total Lessons',
    currentLevel: 'Current Level',
    targetWpm: 'Target WPM',
    pickLesson: 'Choose a Lesson',
    goalPrefix: 'Target',
    practicing: 'Active',
    startLesson: 'Start →',
    prevLesson: '← Previous',
    nextLesson: 'Next Lesson →',
    savedNotice: 'Practice result saved!',
    tryKeyboard: 'Try pressing keys on your keyboard',
    shiftHint: 'Hold Shift for upper layer',
    saveError: 'Unable to save result.',
  },
};

/* ── Corner ornament ── */
function CornerOrnament({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={`h-8 w-8 text-primary-400/50 ${className}`} aria-hidden="true">
      <path d="M2 2 L2 12 M2 2 L12 2 M2 2 L10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="2" cy="2" r="1.5" fill="currentColor" />
    </svg>
  );
}

/* ══════════════════════════════════════════════
   INTERACTIVE KHMER KEYBOARD
══════════════════════════════════════════════ */
function InteractiveKeyboard({ lang = 'KH' }) {
  const t = COPY[lang] || COPY.KH;
  const [activeKeys, setActiveKeys] = useState(new Set());
  const [shiftPressed, setShiftPressed] = useState(false);

  const normalizeKey = (e) => {
    let keyName = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (keyName === 'Shift' && e.location === 2) keyName = 'ShiftRight';
    if (keyName === 'Control' && e.location === 2) keyName = 'ControlRight';
    if (keyName === 'Alt' && e.location === 2) keyName = 'AltRight';
    return keyName;
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Shift') setShiftPressed(true);
      const keyName = normalizeKey(e);
      setActiveKeys((prev) => new Set(prev).add(keyName));
    };

    const handleKeyUp = (e) => {
      if (e.key === 'Shift') setShiftPressed(false);
      const keyName = normalizeKey(e);
      setActiveKeys((prev) => {
        const next = new Set(prev);
        next.delete(keyName);
        return next;
      });
    };

    const handleBlur = () => {
      setActiveKeys(new Set());
      setShiftPressed(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, []);

  const isShiftActive = shiftPressed || activeKeys.has('Shift') || activeKeys.has('ShiftRight');

  const handleMouseDown = (code) => {
    if (code === 'Shift' || code === 'ShiftRight') setShiftPressed(true);
    setActiveKeys((prev) => new Set(prev).add(code));
  };

  const handleMouseUp = (code) => {
    if (code === 'Shift' || code === 'ShiftRight') setShiftPressed(false);
    setActiveKeys((prev) => {
      const next = new Set(prev);
      next.delete(code);
      return next;
    });
  };

  return (
    <div className="mt-8 overflow-x-auto rounded-2xl border border-[#333] bg-[#18181b] p-4 shadow-2xl shadow-black/50">
      <div className="mb-4 flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider text-primary-300/60">
        <span className="flex items-center gap-2">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M8 16h8" strokeLinecap="round" />
          </svg>
          {t.tryKeyboard}
        </span>
        <span className="hidden sm:inline">
          {isShiftActive ? 'Shift Layer Active' : t.shiftHint}
        </span>
      </div>

      <div className="min-w-[700px] space-y-2">
        {KEYBOARD_ROWS.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-1.5">
            {row.map((key, keyIndex) => {
              const isActive = activeKeys.has(key.code);
              const displayChar = isShiftActive ? key.shiftKh : key.kh;
              return (
                <button
                  key={`${rowIndex}-${keyIndex}`}
                  type="button"
                  onMouseDown={() => handleMouseDown(key.code)}
                  onMouseUp={() => handleMouseUp(key.code)}
                  onMouseLeave={() => handleMouseUp(key.code)}
                  className={`relative flex h-12 select-none items-center justify-center rounded-lg border text-sm font-bold transition-all duration-75 ${
                    key.flex || 'flex-1'
                  } ${
                    isActive
                      ? 'translate-y-[2px] border-primary-400 bg-primary-500/20 text-primary-200 shadow-[0_0_15px_rgba(251,191,36,0.3)]'
                      : 'border-[#3f3f46] bg-[#27272a] text-[#e4e4e7] shadow-[0_2px_0_#18181b] hover:border-[#52525b] hover:bg-[#3f3f46]'
                  }`}
                >
                  {key.code.length === 1 && (
                    <span className="absolute top-1 left-1.5 text-[9px] font-normal text-[#71717a]">
                      {key.code.toUpperCase()}
                    </span>
                  )}
                  <span className={key.code.length === 1 ? 'mt-1' : ''}>{displayChar}</span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════════ */
function PracticePage({ lang = 'KH' }) {
  const t = COPY[lang] || COPY.KH;
  const typingAreaRef = useRef(null);

  const [selectedLesson, setSelectedLesson] = useState(() => {
    try {
      const savedId = window.localStorage.getItem(STORAGE_LESSON_KEY);
      return khmerLessons.find((l) => String(l.id) === String(savedId)) || khmerLessons[0];
    } catch {
      return khmerLessons[0];
    }
  });

  const [saveError, setSaveError] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_LESSON_KEY, String(selectedLesson.id));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [selectedLesson.id]);

  const selectedIndex = Math.max(
    0,
    khmerLessons.findIndex((l) => l.id === selectedLesson.id)
  );
  const progress = ((selectedIndex + 1) / Math.max(khmerLessons.length, 1)) * 100;

  const handleSelectLesson = useCallback((lesson, shouldScroll = false) => {
    if (!lesson) return;
    setSelectedLesson(lesson);
    setSaveError('');
    setSavedNotice(false);
    if (shouldScroll && typingAreaRef.current) {
      typingAreaRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, []);

  const handlePrevLesson = useCallback(() => {
    const prevIdx = (selectedIndex - 1 + khmerLessons.length) % khmerLessons.length;
    handleSelectLesson(khmerLessons[prevIdx], true);
  }, [selectedIndex, handleSelectLesson]);

  const handleNextLesson = useCallback(() => {
    const nextIdx = (selectedIndex + 1) % khmerLessons.length;
    handleSelectLesson(khmerLessons[nextIdx], true);
  }, [selectedIndex, handleSelectLesson]);

  const handleComplete = useCallback(
    (result) => {
      try {
        saveTypingResult({
          ...result,
          lessonId: selectedLesson.id,
          lessonTitle: selectedLesson.title,
          mode: 'practice',
        });
        setSaveError('');
        setSavedNotice(true);
      } catch (error) {
        setSavedNotice(false);
        setSaveError(error instanceof Error ? error.message : t.saveError);
      }
    },
    [selectedLesson, t.saveError]
  );

  const stats = useMemo(
    () => [
      {
        label: t.totalLessons,
        value: khmerLessons.length,
        icon: (
          <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
            <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
          </svg>
        ),
      },
      {
        label: t.currentLevel,
        value: selectedLesson.level,
        icon: (
          <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        ),
      },
      {
        label: t.targetWpm,
        value: selectedLesson.targetWpm,
        icon: (
          <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
            <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
          </svg>
        ),
      },
    ],
    [selectedLesson, t.totalLessons, t.currentLevel, t.targetWpm]
  );

  return (
    <section
      className={`arena-page-background relative min-h-screen overflow-hidden py-12 text-primary-50 sm:py-16 ${
        lang === 'EN' ? 'font-sans' : 'font-khmer'
      }`}
    >
      {/* ═══════ DECORATIVE LAYER ═══════ */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-primary-500/20 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-crimson-500/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-primary-400/10 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[20rem] w-[20rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-500/5 blur-3xl" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          color: 'rgb(var(--primary-200, 186 230 253))',
        }}
      />

      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {FLOATING_GLYPHS.map((g, i) => (
          <span
            key={i}
            className={`absolute select-none font-bold text-primary-400/[0.06] ${g.size}`}
            style={{
              top: g.top,
              left: g.left,
              animation: `floatGlyph ${g.duration} ease-in-out ${g.delay} infinite`,
            }}
          >
            {g.char}
          </span>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {DOTS.map((d, i) => (
          <span
            key={i}
            className={`absolute rounded-full bg-primary-300/40 ${d.size}`}
            style={{
              top: d.top,
              left: d.left,
              animation: `twinkle ${d.duration} ease-in-out ${d.delay} infinite`,
            }}
          />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-400/40 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary-400/30 to-transparent" />

      {/* ═══════ CONTENT ═══════ */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
        {/* Header */}
        <header className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span
              className={`inline-flex items-center gap-2 rounded-full border border-primary-400/40 bg-primary-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary-300 shadow-[0_0_20px_-6px] shadow-primary-500/50 ${
                lang === 'EN' ? '' : 'font-moul leading-relaxed'
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-400" />
              </span>
              {t.badge}
            </span>

            <h1
              className={`mt-4 bg-gradient-to-r from-primary-50 via-primary-100 to-primary-300 bg-clip-text text-3xl text-transparent sm:text-4xl lg:text-5xl ${
                lang === 'EN' ? 'font-extrabold leading-tight' : 'font-ancient leading-[1.45]'
              }`}
            >
              {t.title}
            </h1>

            <p className="mt-3 max-w-xl leading-7 text-primary-100/70">{t.subtitle}</p>
          </div>

          <div className="group relative w-full rounded-2xl border border-primary-500/20 bg-crimson-900/40 p-4 shadow-lg shadow-black/20 backdrop-blur-sm transition-all duration-300 hover:border-primary-400/40 md:w-auto md:min-w-[240px]">
            <CornerOrnament className="absolute -top-1 -left-1" />
            <CornerOrnament className="absolute -top-1 -right-1 rotate-90" />
            <CornerOrnament className="absolute -bottom-1 -left-1 -rotate-90" />
            <CornerOrnament className="absolute -bottom-1 -right-1 rotate-180" />

            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-primary-300/80">
                  {t.progressLabel}
                </p>
                <p className="mt-1 font-sans text-2xl font-extrabold text-primary-50">
                  {selectedIndex + 1}
                  <span className="text-base font-bold text-primary-300/60">
                    /{khmerLessons.length}
                  </span>
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500/15 text-2xl transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                ⌨️
              </div>
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-primary-900/60">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary-400 to-primary-300 transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </header>

        {/* Stats strip */}
        <div className="mb-8 grid grid-cols-3 gap-3">
          {stats.map((s, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-xl border border-primary-500/15 bg-crimson-900/40 p-3 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-400/35 hover:bg-crimson-900/60"
            >
              <div className="pointer-events-none absolute -top-6 -right-6 h-16 w-16 rounded-full bg-primary-500/10 blur-2xl" />
              <div className="flex items-center gap-2 text-primary-300">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-500/15">
                  {s.icon}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary-300/80">
                  {s.label}
                </span>
              </div>
              <p className="mt-2 truncate font-sans text-lg font-extrabold text-primary-50">
                {s.value}
              </p>
            </div>
          ))}
        </div>

        {/* Lesson picker */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-4 w-1 rounded-full bg-gradient-to-b from-primary-400 to-primary-300" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-primary-200/80">
              {t.pickLesson}
            </h2>
            <span className="h-px flex-1 bg-gradient-to-r from-primary-500/30 to-transparent" />
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {khmerLessons.map((lesson, idx) => {
              const isSelected = selectedLesson.id === lesson.id;
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => handleSelectLesson(lesson, false)}
                  aria-pressed={isSelected}
                  className={`group relative cursor-pointer overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 ${
                    isSelected
                      ? 'border-primary-400/70 bg-gradient-to-br from-primary-500/20 to-primary-500/5 shadow-[0_0_30px_-10px] shadow-primary-400/50'
                      : 'border-primary-500/15 bg-crimson-900/50 hover:-translate-y-0.5 hover:border-primary-400/40 hover:bg-crimson-900/70 hover:shadow-lg hover:shadow-black/20'
                  }`}
                >
                  {isSelected && (
                    <span className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-primary-400 to-transparent" />
                  )}
                  <span className="pointer-events-none absolute -top-1/2 left-0 h-full w-full -translate-x-full rotate-12 bg-gradient-to-r from-transparent via-white/5 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-sans text-[11px] font-bold ${
                            isSelected
                              ? 'bg-primary-400 text-crimson-950'
                              : 'bg-primary-500/15 text-primary-300'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <span className="truncate text-[11px] font-bold uppercase tracking-wider text-primary-400">
                          {lesson.level}
                        </span>
                      </div>
                      <span className="mt-2 block truncate font-bold text-primary-50">
                        {lesson.title}
                      </span>
                    </div>
                    {isSelected && (
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-400 text-crimson-950">
                        <svg viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-primary-500/10 px-2 py-1 text-[10px] font-semibold text-primary-200/80">
                      <svg viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3 text-primary-400">
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {t.goalPrefix} <span className="font-sans">{lesson.targetWpm} WPM</span>
                    </span>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider transition-opacity ${
                        isSelected
                          ? 'text-primary-300'
                          : 'text-primary-400/60 opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      {isSelected ? t.practicing : t.startLesson}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Typing test */}
        <div ref={typingAreaRef} className="relative">
          <div className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-r from-primary-500/10 via-transparent to-primary-500/10 blur-xl" />
          <div className="relative rounded-3xl border border-primary-500/15 bg-crimson-900/30 p-1 shadow-2xl shadow-black/30 backdrop-blur-sm">
            <CornerOrnament className="absolute -top-1 -left-1 z-10 h-6 w-6 text-primary-400/60" />
            <CornerOrnament className="absolute -top-1 -right-1 z-10 h-6 w-6 rotate-90 text-primary-400/60" />
            <CornerOrnament className="absolute -bottom-1 -left-1 z-10 h-6 w-6 -rotate-90 text-primary-400/60" />
            <CornerOrnament className="absolute -bottom-1 -right-1 z-10 h-6 w-6 rotate-180 text-primary-400/60" />

            <TypingTest
              key={selectedLesson.id}
              targetText={selectedLesson.text}
              mode="practice"
              eyebrow={selectedLesson.level}
              heading={selectedLesson.title}
              onComplete={handleComplete}
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-primary-200/75">
              {savedNotice ? t.savedNotice : ''}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevLesson}
                className="cursor-pointer rounded-full border border-primary-500/30 bg-black/35 px-4 py-1.5 text-xs font-bold text-primary-200 transition hover:border-primary-400/50 hover:bg-primary-500/10 active:scale-95"
              >
                {t.prevLesson}
              </button>
              <button
                type="button"
                onClick={handleNextLesson}
                className="cursor-pointer rounded-full border border-primary-400/40 bg-primary-500/15 px-4 py-1.5 text-xs font-bold text-primary-200 transition hover:border-primary-300 hover:bg-primary-500/25 active:scale-95"
              >
                {t.nextLesson}
              </button>
            </div>
          </div>
        </div>

        {/* ═══════ INTERACTIVE KEYBOARD ═══════ */}
        <InteractiveKeyboard lang={lang} />

        {/* Save error */}
        {saveError && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-3 rounded-xl border border-red-400/30 bg-red-950/40 p-3 text-sm text-red-200 shadow-lg shadow-red-950/20"
          >
            <svg viewBox="0 0 20 20" fill="currentColor" className="mt-0.5 h-4 w-4 shrink-0 text-red-400">
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            <span>{saveError}</span>
          </div>
        )}

        {/* Footer flourish */}
        <div className="mt-12 flex items-center justify-center gap-3" aria-hidden="true">
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-primary-400/40" />
          <span className="flex items-center gap-1.5 text-primary-400/50">
            <span className="h-1 w-1 rounded-full bg-current" />
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            <span className="h-1 w-1 rounded-full bg-current" />
          </span>
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-primary-400/40" />
        </div>
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes floatGlyph {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-24px) rotate(6deg); }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.15; transform: scale(0.8); }
          50% { opacity: 0.75; transform: scale(1.15); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="floatGlyph"],
          [style*="twinkle"] {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}

export default PracticePage;