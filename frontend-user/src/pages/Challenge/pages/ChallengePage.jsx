import React, { useCallback, useEffect, useRef, useState } from 'react';
import TypingTest from '../../../components/Typing/TypingTest';
import { getToken } from '../../../services/apiClient';
import { arenaService } from '../../../services/arenaService';
import { DURATIONS, FALLBACK_GLYPHS, COPY } from '../utils/constants';
import Doll3DMascot from '../shared/Doll3DMascot';

function ChallengePage({ lang = 'KH' }) {
  const t = COPY[lang] || COPY.KH;
  const [challenges, setChallenges] = useState([]);
  const [loadingChallenges, setLoadingChallenges] = useState(true);
  const [challengeLoadError, setChallengeLoadError] = useState('');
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
  const resultSubmitted = useRef(false);

  const totalLessons = challenges.length;
  const challenge = totalLessons ? challenges[challengeIndex % totalLessons] : null;
  const currentNumber = totalLessons ? (challengeIndex % totalLessons) + 1 : 0;

  useEffect(() => {
    let active = true;
    arenaService.getChallenges()
      .then((data) => {
        const list = Array.isArray(data) ? data : data?.items || data?.data;
        if (!Array.isArray(list)) {
          throw new Error('ទិន្នន័យប្រកួតពីម៉ាស៊ីនមេមិនត្រឹមត្រូវទេ។');
        }
        if (active) {
          setChallenges(list.map((item) => ({ ...item, text: item.content_text ?? item.text ?? '' })));
          setChallengeLoadError('');
        }
      })
      .catch((error) => {
        if (active) {
          setChallengeLoadError(error instanceof Error ? error.message : 'មិនអាចទាញយកការប្រកួតបានទេ។');
        }
      })
      .finally(() => {
        if (active) setLoadingChallenges(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const spawnTypingMotion = useCallback((rawChar) => {
    const seq = ++seqRef.current;
    const clean = rawChar && rawChar.trim() ? rawChar : FALLBACK_GLYPHS[seq % FALLBACK_GLYPHS.length];
    const id = `${Date.now()}-${seq}`;
    const item = {
      id,
      glyph: clean,
      left: `${10 + ((seq * 17) % 80)}%`,
      driftX: ((seq % 5) - 2) * 36,
      rotateDeg: ((seq % 7) - 3) * 18,
      tiltY: ((seq % 5) - 2) * 24,
    };

    setMotionTrails((prev) => [...prev.slice(-16), item]);
    setKeystrokeCount((c) => c + 1);
    setRunnerPosition((pos) => (pos >= 92 ? 6 : Math.min(92, pos + 2.4)));

    setIsDollHopping(true);
    if (hopTimerRef.current) window.clearTimeout(hopTimerRef.current);
    hopTimerRef.current = window.setTimeout(() => setIsDollHopping(false), 180);

    window.setTimeout(() => {
      setMotionTrails((prev) => prev.filter((entry) => entry.id !== id));
    }, 1450);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key.length === 1) spawnTypingMotion(e.key);
      else if (e.key === 'Backspace' || e.key === 'Enter') spawnTypingMotion(e.key === 'Enter' ? '↵' : '⌫');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [spawnTypingMotion]);

  useEffect(() => () => {
    if (hopTimerRef.current) window.clearTimeout(hopTimerRef.current);
  }, []);

  const resetMotionState = useCallback(() => {
    setMotionTrails([]);
    setKeystrokeCount(0);
    setRunnerPosition(4);
    setIsDollHopping(false);
  }, []);

  const handleComplete = useCallback(
    async (result) => {
      if (resultSubmitted.current || !challenge) return;
      resultSubmitted.current = true;
      try {
        if (!getToken()) {
          throw new Error('សូមចូលគណនីជាមុនសិន ដើម្បីរក្សាទុកលទ្ធផលប្រកួត។');
        }
        await arenaService.submitChallenge(challenge.id, {
          wpm: result.wpm,
          accuracy: result.accuracy,
          completionTime: Math.max(result.elapsedSeconds, 1),
          errors: Math.max(0, result.typedCharacters - result.correctCharacters),
        });
        setSaveError('');
        setSavedNotice(true);
      } catch (error) {
        setSavedNotice(false);
        setSaveError(error instanceof Error ? error.message : t.saveError);
      }
    },
    [challenge, t.saveError]
  );

  const handleSelectDuration = (sec) => {
    resultSubmitted.current = false;
    setDurationSeconds(sec);
    setAttemptKey((k) => k + 1);
    setSaveError('');
    setSavedNotice(false);
    resetMotionState();
  };

  const retryChallenge = () => {
    resultSubmitted.current = false;
    setAttemptKey((k) => k + 1);
    setSaveError('');
    setSavedNotice(false);
    resetMotionState();
  };

  const nextChallenge = () => {
    if (!totalLessons) return;
    resultSubmitted.current = false;
    setChallengeIndex((index) => (index + 1) % totalLessons);
    setAttemptKey((k) => k + 1);
    setSaveError('');
    setSavedNotice(false);
    resetMotionState();
  };

  if (loadingChallenges) {
    return <section className="arena-page-background p-10 text-center text-primary-100">កំពុងទាញយកការប្រកួត...</section>;
  }

  if (challengeLoadError || !challenge) {
    return (
      <section className="arena-page-background p-10 text-center text-primary-100">
        <p role={challengeLoadError ? 'alert' : 'status'}>
          {challengeLoadError || 'មិនទាន់មានការប្រកួតនៅលើម៉ាស៊ីនមេទេ។ សូមបន្ថែមការប្រកួតតាម Admin។'}
        </p>
      </section>
    );
  }

  return (
    <section
      className={`arena-page-background relative min-h-[70vh] overflow-hidden py-12 text-primary-50 sm:py-16 ${
        lang === 'EN' ? 'font-sans' : 'font-khmer'
      }`}
      style={{
        backgroundImage: `linear-gradient(rgba(27, 10, 10, 0.78), rgba(27, 10, 10, 0.92)), url(${process.env.PUBLIC_URL}/angkor-bg.jpg)`,
        backgroundPosition: 'center 25%',
        backgroundSize: 'cover',
      }}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-primary-400/50 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-32 w-[30rem] -translate-x-1/2 rounded-full bg-primary-500/10 blur-3xl" />

      <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" style={{ perspective: '900px' }} aria-hidden="true">
        {motionTrails.map((item) => (
          <span
            key={item.id}
            style={{
              left: item.left,
              bottom: '22%',
              '--drift-x': `${item.driftX}px`,
              '--rotate-deg': `${item.rotateDeg}deg`,
              '--tilt-y': `${item.tiltY}deg`,
              animation: 'challenge3DGlyphRise 1.45s cubic-bezier(0.22, 1, 0.36, 1) forwards',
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
              <span>{t.badgePrefix} • {durationSeconds} {t.seconds}</span>
              <span className="rounded-full bg-primary-400/20 px-2 py-0.5 font-sans text-[11px] text-primary-200">
                {currentNumber}/{totalLessons}
              </span>
            </span>
          </div>

          <h1
            className={`mt-4 text-3xl sm:text-4xl font-bold leading-[1.55] tracking-wide bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-400 bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(245,158,11,0.35)] ${
              lang === 'EN' ? 'font-extrabold' : 'font-moul'
            }`}
          >
            {t.title}
          </h1>

          <p className="mx-auto mt-3 max-w-2xl leading-7 text-primary-100/75">{t.subtitle}</p>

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

        <div
          className="mb-6 rounded-2xl border border-primary-500/25 bg-black/40 px-4 pb-4 pt-9 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-sm"
          style={{ perspective: '800px' }}
        >
          <div className="mb-10 flex items-center justify-between text-xs font-bold text-primary-200/85">
            <span>{t.motionLabel}</span>
            <span className="font-sans text-primary-300">{t.keystrokesLabel}: {keystrokeCount}</span>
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
          <p className="text-sm text-primary-100/65">{savedNotice ? t.savedNotice : t.defaultNotice}</p>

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
          <p className="mt-4 rounded-xl border border-red-400/35 bg-red-950/50 p-3 text-sm text-red-200" role="alert">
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