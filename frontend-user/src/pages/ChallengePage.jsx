import React, { useCallback, useEffect, useRef, useState } from 'react';
import TypingTest from '../components/Typing/TypingTest';
import { khmerLessons } from '../data/typingData';
import { saveTypingResult } from '../services/typingService';

const DURATIONS = [30, 60, 120];
const FALLBACK_GLYPHS = ['ក', 'ខ', 'គ', 'ឃ', 'ង', 'ច', 'ឆ', 'ជ', 'ញ', 'ដ', 'ត', 'ស', 'អ'];

const COPY = {
  KH: {
    badgePrefix: 'សង្វៀនប្រកួត',
    seconds: 'វិនាទី',
    title: 'ប្រកួតប្រជែងល្បឿនវាយអក្សរខ្មែរ',
    subtitle:
      'វាយឱ្យបានលឿន និងត្រឹមត្រូវតាមដែលអាចធ្វើបាន មុនពេលអស់ម៉ោង។',
    savedNotice: 'បានរក្សាទុកលទ្ធផលទៅតារាងពិន្ទុរួចរាល់!',
    defaultNotice: 'លទ្ធផលត្រូវបានបន្ថែមទៅតារាងពិន្ទុក្នុងឧបករណ៍នេះ។',
    retryBtn: 'លេងម្តងទៀត',
    nextBtn: 'ប្តូរអត្ថបទប្រកួត',
    saveError: 'មិនអាចរក្សាទុកលទ្ធផលបានទេ។',
    eyebrow: 'ប្រកួតប្រជែង',
    motionLabel: 'ចលនាតុក្កតា 3D តាមការវាយអក្សរ',
    keystrokesLabel: 'ចំនួនចុច',
    mascotName: 'តុក្កតា 3D ល្បឿនខ្មែរ',
  },
  EN: {
    badgePrefix: 'Speed Arena',
    seconds: 'sec',
    title: 'Khmer Typing Speed Challenge',
    subtitle:
      'Type as fast and accurately as you can before the timer runs out.',
    savedNotice: 'Result saved to the leaderboard!',
    defaultNotice: 'Results are recorded to the leaderboard on this device.',
    retryBtn: 'Restart',
    nextBtn: 'Next Text',
    saveError: 'Unable to save result.',
    eyebrow: 'Challenge',
    motionLabel: '3D Mascot Typing Motion',
    keystrokesLabel: 'Keystrokes',
    mascotName: '3D Speed Mascot',
  },
};

function Doll3DMascot({ isHopping }) {
  return (
    <div
      className={`relative flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-300/60 bg-gradient-to-br from-amber-300 via-primary-400 to-amber-700 shadow-[0_8px_20px_rgba(245,158,11,0.45),inset_0_2px_4px_rgba(255,255,255,0.65)] transition-transform duration-150 ${
        isHopping ? '-translate-y-2 scale-110 rotate-3' : 'translate-y-0 scale-100 rotate-0'
      }`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <svg
        viewBox="0 0 64 64"
        className="h-10 w-10 drop-shadow-[0_3px_4px_rgba(0,0,0,0.35)]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="dollHeadGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFF7D6" />
            <stop offset="55%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#B45309" />
          </radialGradient>
          <linearGradient id="dollBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="60%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#78350F" />
          </linearGradient>
        </defs>
        {/* 3D Stylized Cartoon Head */}
        <circle cx="32" cy="24" r="14" fill="url(#dollHeadGrad)" stroke="#FEF3C7" strokeWidth="1.5" />
        {/* Expressive 3D Eyes */}
        <ellipse cx="27" cy="23" rx="2.4" ry="3.4" fill="#291507" />
        <circle cx="26.2" cy="21.8" r="1" fill="#FFFFFF" />
        <ellipse cx="37" cy="23" rx="2.4" ry="3.4" fill="#291507" />
        <circle cx="36.2" cy="21.8" r="1" fill="#FFFFFF" />
        {/* Rosy Cheeks */}
        <ellipse cx="22.5" cy="27" rx="2.5" ry="1.5" fill="#FB7185" opacity="0.7" />
        <ellipse cx="41.5" cy="27" rx="2.5" ry="1.5" fill="#FB7185" opacity="0.7" />
        {/* Cheerful Smile */}
        <path
          d="M28 29.5 Q32 33 36 29.5"
          fill="none"
          stroke="#291507"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* 3D Cartoon Torso */}
        <path
          d="M20 42 Q32 37 44 42 L47 56 Q32 60 17 56 Z"
          fill="url(#dollBodyGrad)"
          stroke="#FDE68A"
          strokeWidth="1.2"
        />
        {/* Waving 3D Arms */}
        <path
          d="M19 43 Q11 39 10 32"
          fill="none"
          stroke="#FCD34D"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M45 43 Q53 39 54 32"
          fill="none"
          stroke="#FCD34D"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function ChallengePage({ lang = 'KH' }) {
  const t = COPY[lang] || COPY.KH;
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [durationSeconds, setDurationSeconds] = useState(60);
  const [attemptKey, setAttemptKey] = useState(0);
  const [saveError, setSaveError] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const [motionTrails, setMotionTrails] = useState([]);
  const [keystrokeCount, setKeystrokeCount] = useState(0);
  const [runnerPosition, setRunnerPosition] = useState(4);
  const [isDollHopping, setIsDollHopping] = useState(false);
  const seqRef = useRef(0);
  const hopTimerRef = useRef(null);

  const totalLessons = khmerLessons.length;
  const challenge = khmerLessons[challengeIndex % totalLessons];
  const currentNumber = (challengeIndex % totalLessons) + 1;

  const spawnTypingMotion = useCallback((rawChar) => {
    const seq = ++seqRef.current;
    const clean =
      rawChar && rawChar.trim() ? rawChar : FALLBACK_GLYPHS[seq % FALLBACK_GLYPHS.length];
    const id = `${Date.now()}-${seq}`;
    const leftPercent = 10 + ((seq * 17) % 80);
    const driftX = ((seq % 5) - 2) * 36;
    const rotateDeg = ((seq % 7) - 3) * 18;
    const tiltY = ((seq % 5) - 2) * 24;

    const item = {
      id,
      glyph: clean,
      left: `${leftPercent}%`,
      driftX,
      rotateDeg,
      tiltY,
    };

    setMotionTrails((prev) => [...prev.slice(-16), item]);
    setKeystrokeCount((c) => c + 1);
    setRunnerPosition((pos) => (pos >= 92 ? 6 : Math.min(92, pos + 2.4)));

    setIsDollHopping(true);
    if (hopTimerRef.current) {
      window.clearTimeout(hopTimerRef.current);
    }
    hopTimerRef.current = window.setTimeout(() => {
      setIsDollHopping(false);
    }, 180);

    window.setTimeout(() => {
      setMotionTrails((prev) => prev.filter((entry) => entry.id !== id));
    }, 1450);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key.length === 1) {
        spawnTypingMotion(e.key);
      } else if (e.key === 'Backspace' || e.key === 'Enter') {
        spawnTypingMotion(e.key === 'Enter' ? '↵' : '⌫');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [spawnTypingMotion]);

  useEffect(() => {
    return () => {
      if (hopTimerRef.current) {
        window.clearTimeout(hopTimerRef.current);
      }
    };
  }, []);

  const resetMotionState = useCallback(() => {
    setMotionTrails([]);
    setKeystrokeCount(0);
    setRunnerPosition(4);
    setIsDollHopping(false);
  }, []);

  const handleComplete = useCallback(
    (result) => {
      try {
        saveTypingResult({
          ...result,
          lessonId: challenge.id,
          lessonTitle: challenge.title,
          durationSeconds,
          mode: 'challenge',
        });
        setSaveError('');
        setSavedNotice(true);
      } catch (error) {
        setSavedNotice(false);
        setSaveError(error instanceof Error ? error.message : t.saveError);
      }
    },
    [challenge, durationSeconds, t.saveError]
  );

  const handleSelectDuration = (sec) => {
    setDurationSeconds(sec);
    setAttemptKey((k) => k + 1);
    setSaveError('');
    setSavedNotice(false);
    resetMotionState();
  };

  const retryChallenge = () => {
    setAttemptKey((k) => k + 1);
    setSaveError('');
    setSavedNotice(false);
    resetMotionState();
  };

  const nextChallenge = () => {
    setChallengeIndex((index) => (index + 1) % totalLessons);
    setAttemptKey((k) => k + 1);
    setSaveError('');
    setSavedNotice(false);
    resetMotionState();
  };

  return (
    <section
      className={`arena-page-background relative min-h-[70vh] overflow-hidden py-12 text-primary-50 sm:py-16 ${
        lang === 'EN' ? 'font-sans' : 'font-khmer'
      }`}
    >
      {/* ពន្លឺពណ៌មាសស្រាលៗខាងលើ */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-primary-400/50 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-32 w-[30rem] -translate-x-1/2 rounded-full bg-primary-500/10 blur-3xl" />

      {/* 3D Animated Glyphs spawned on typing */}
      <div
        className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
        style={{ perspective: '900px' }}
        aria-hidden="true"
      >
        {motionTrails.map((item) => (
          <span
            key={item.id}
            style={{
              left: item.left,
              bottom: '22%',
              '--drift-x': `${item.driftX}px`,
              '--rotate-deg': `${item.rotateDeg}deg`,
              '--tilt-y': `${item.tiltY}deg`,
              animation:
                'challenge3DGlyphRise 1.45s cubic-bezier(0.22, 1, 0.36, 1) forwards',
            }}
            className="absolute flex h-14 w-14 select-none items-center justify-center rounded-2xl border border-amber-200/50 bg-gradient-to-br from-amber-300/30 via-primary-500/20 to-amber-900/40 font-khmer text-3xl font-black text-amber-200 shadow-[0_10px_24px_rgba(245,158,11,0.45),inset_0_2px_4px_rgba(255,255,255,0.45)] backdrop-blur-sm sm:h-16 sm:w-16 sm:text-4xl"
          >
            {item.glyph}
          </span>
        ))}
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-8">
        <header className="mb-8 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2">
            <span
              className={`inline-flex items-center gap-2 rounded-full border border-primary-400/35 bg-primary-500/10 px-4 py-1.5 text-xs font-bold text-primary-300 shadow-[0_0_20px_rgba(245,158,11,0.12)] ${
                lang === 'EN' ? '' : 'font-moul leading-relaxed'
              }`}
            >
              <span>
                {t.badgePrefix} • {durationSeconds} {t.seconds}
              </span>
              <span className="rounded-full bg-primary-400/20 px-2 py-0.5 font-sans text-[11px] text-primary-200">
                {currentNumber}/{totalLessons}
              </span>
            </span>
          </div>

          <h1
            className={`mt-4 text-3xl text-primary-50 sm:text-4xl ${
              lang === 'EN' ? 'font-extrabold' : 'font-ancient leading-[1.45]'
            }`}
          >
            {t.title}
          </h1>

          <p className="mx-auto mt-3 max-w-2xl leading-7 text-primary-100/75">
            {t.subtitle}
          </p>

          {/* Timer Duration Pills */}
          <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-primary-500/25 bg-black/35 p-1">
            {DURATIONS.map((sec) => {
              const active = durationSeconds === sec;
              return (
                <button
                  key={sec}
                  type="button"
                  onClick={() => handleSelectDuration(sec)}
                  className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-bold transition ${
                    active
                      ? 'bg-primary-400 text-crimson-950 shadow-[0_0_12px_rgba(251,191,36,0.4)]'
                      : 'text-primary-200/75 hover:bg-white/5 hover:text-primary-100'
                  }`}
                >
                  {sec}s
                </button>
              );
            })}
          </div>
        </header>

        {/* Live 3D Doll Typing Motion Track */}
        <div
          className="mb-6 rounded-2xl border border-primary-500/25 bg-black/40 px-4 pb-4 pt-9 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-sm"
          style={{ perspective: '800px' }}
        >
          <div className="mb-3 flex items-center justify-between text-xs font-bold text-primary-200/85">
            <span>{t.motionLabel}</span>
            <span className="font-sans text-primary-300">
              {t.keystrokesLabel}: {keystrokeCount}
            </span>
          </div>

          <div className="relative h-3 w-full rounded-full bg-white/10 shadow-inner">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-500 via-primary-400 to-amber-200 shadow-[0_0_14px_rgba(251,191,36,0.6)] transition-all duration-200 ease-out"
              style={{ width: `${runnerPosition}%` }}
            />
            <div
              className="absolute -top-6 -translate-x-1/2 -translate-y-1/2 transition-all duration-200 ease-out"
              style={{ left: `${runnerPosition}%` }}
              title={t.mascotName}
              aria-hidden="true"
            >
              <Doll3DMascot isHopping={isDollHopping} />
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-primary-500/25 bg-crimson-800/60 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-md sm:p-6">
          <TypingTest
            key={`${challenge.id}-${durationSeconds}-${attemptKey}`}
            targetText={challenge.text}
            mode="challenge"
            durationSeconds={durationSeconds}
            eyebrow={t.eyebrow}
            heading={challenge.title}
            onComplete={handleComplete}
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-primary-100/65">
            {savedNotice ? t.savedNotice : t.defaultNotice}
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={retryChallenge}
              className="cursor-pointer rounded-full border border-primary-500/30 bg-black/35 px-4 py-2 text-sm font-semibold text-primary-200/85 transition hover:border-primary-400/50 hover:bg-primary-500/10 hover:text-primary-100 active:scale-95"
            >
              {t.retryBtn}
            </button>
            <button
              type="button"
              onClick={nextChallenge}
              className="cursor-pointer rounded-full border border-primary-400/35 bg-primary-500/10 px-5 py-2 text-sm font-bold text-primary-200 transition hover:border-primary-300 hover:bg-primary-500/20 hover:text-primary-100 active:scale-95"
            >
              {t.nextBtn}
            </button>
          </div>
        </div>

        {saveError && (
          <p
            className="mt-4 rounded-xl border border-red-400/35 bg-red-950/50 p-3 text-sm text-red-200"
            role="alert"
          >
            {saveError}
          </p>
        )}
      </div>

      <style>{`
        @keyframes challenge3DGlyphRise {
          0% {
            opacity: 0;
            transform: translate3d(0, 18px, -40px) scale(0.7) rotateX(25deg) rotateY(0deg) rotateZ(0deg);
          }
          20% {
            opacity: 1;
            transform: translate3d(calc(var(--drift-x) * 0.25), -24px, 35px) scale(1.14) rotateX(10deg) rotateY(calc(var(--tilt-y) * 0.5)) rotateZ(calc(var(--rotate-deg) * 0.4));
          }
          100% {
            opacity: 0;
            transform: translate3d(var(--drift-x), -155px, 60px) scale(0.92) rotateX(-12deg) rotateY(var(--tilt-y)) rotateZ(var(--rotate-deg));
          }
        }

        @media (prefers-reduced-motion: reduce) {
          [style*="challenge3DGlyphRise"] {
            animation: none !important;
            opacity: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}

export default ChallengePage;