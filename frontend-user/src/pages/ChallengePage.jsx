import React, { useCallback, useState } from 'react';
import TypingTest from '../components/Typing/TypingTest';
import { khmerLessons } from '../data/typingData';
import { saveTypingResult } from '../services/typingService';

const DURATIONS = [30, 60, 120];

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
  },
};

function ChallengePage({ lang = 'KH' }) {
  const t = COPY[lang] || COPY.KH;
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [durationSeconds, setDurationSeconds] = useState(60);
  const [attemptKey, setAttemptKey] = useState(0);
  const [saveError, setSaveError] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const totalLessons = khmerLessons.length;
  const challenge = khmerLessons[challengeIndex % totalLessons];
  const currentNumber = (challengeIndex % totalLessons) + 1;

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
  };

  const retryChallenge = () => {
    setAttemptKey((k) => k + 1);
    setSaveError('');
    setSavedNotice(false);
  };

  const nextChallenge = () => {
    setChallengeIndex((index) => (index + 1) % totalLessons);
    setAttemptKey((k) => k + 1);
    setSaveError('');
    setSavedNotice(false);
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
    </section>
  );
}

export default ChallengePage;