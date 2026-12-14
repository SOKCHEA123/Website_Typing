import React, { useCallback, useState } from 'react';
import TypingTest from '../components/Typing/TypingTest';
import { khmerLessons } from '../data/typingData';
import { saveTypingResult } from '../services/typingService';

function ChallengePage() {
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [saveError, setSaveError] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);
  const challenge = khmerLessons[challengeIndex % khmerLessons.length];

  const handleComplete = useCallback(
    (result) => {
      try {
        saveTypingResult({
          ...result,
          lessonId: challenge.id,
          lessonTitle: challenge.title,
          mode: 'challenge',
        });
        setSaveError('');
        setSavedNotice(true);
      } catch (error) {
        setSavedNotice(false);
        setSaveError(
          error instanceof Error ? error.message : 'មិនអាចរក្សាទុកលទ្ធផលបានទេ។'
        );
      }
    },
    [challenge]
  );

  const nextChallenge = () => {
    setChallengeIndex((index) => (index + 1) % khmerLessons.length);
    setSaveError('');
    setSavedNotice(false);
  };

  return (
    <section className="arena-page-background relative min-h-[70vh] overflow-hidden py-12 sm:py-16 text-primary-50">
      {/* ពន្លឺពណ៌មាសស្រាលៗខាងលើ */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-primary-400/50 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 w-[30rem] h-32 bg-primary-500/10 blur-3xl rounded-full" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-8">
        <header className="mb-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary-400/35 bg-primary-500/10 px-4 py-1 text-xs font-bold text-primary-300 shadow-[0_0_20px_rgba(245,158,11,0.12)]">
            សង្វៀនប្រកួត • ៦០ វិនាទី
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-primary-50 sm:text-4xl">
            ប្រកួតប្រជែងល្បឿនវាយអក្សរខ្មែរ
          </h1>
          <p className="mx-auto mt-3 max-w-2xl leading-7 text-primary-100/75">
            វាយឲ្យបានលឿន និងត្រឹមត្រូវតាមដែលអាចធ្វើបាន មុនពេលអស់ម៉ោង។
          </p>
        </header>

        <div className="rounded-3xl border border-primary-500/25 bg-crimson-800/60 backdrop-blur-md p-4 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
          <TypingTest
            key={challenge.id}
            targetText={challenge.text}
            mode="challenge"
            durationSeconds={60}
            eyebrow="Challenge"
            heading={challenge.title}
            onComplete={handleComplete}
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-primary-100/65">
            {savedNotice
              ? 'បានរក្សាទុកលទ្ធផលទៅតារាងពិន្ទុរួចរាល់!'
              : 'លទ្ធផលត្រូវបានបន្ថែមទៅតារាងពិន្ទុក្នុងឧបករណ៍នេះ។'}
          </p>
          <button
            type="button"
            onClick={nextChallenge}
            className="rounded-full border border-primary-400/35 bg-primary-500/10 px-5 py-2 text-sm font-bold text-primary-200 transition hover:border-primary-300 hover:bg-primary-500/20 hover:text-primary-100 active:scale-95 cursor-pointer"
          >
            ប្តូរអត្ថបទប្រកួត
          </button>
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