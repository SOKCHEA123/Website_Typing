import React, { useEffect, useRef, useState } from 'react';
import { calculateTypingStats } from '../../services/typingService';

const noop = () => {};

function TypingTest({
  targetText,
  mode,
  eyebrow,
  heading,
  durationSeconds,
  onComplete = noop,
}) {
  const [typedText, setTypedText] = useState('');
  const [startTime, setStartTime] = useState(null);
  const [currentTime, setCurrentTime] = useState(Date.now());
  const [isComplete, setIsComplete] = useState(false);
  const inputRef = useRef(null);
  const targetChars = Array.from(targetText);
  const elapsedMs = startTime ? Math.max(0, currentTime - startTime) : 0;
  const stats = calculateTypingStats(typedText, targetText, elapsedMs);
  const timeLeft = durationSeconds
    ? Math.max(0, Math.ceil(durationSeconds - elapsedMs / 1000))
    : null;

  useEffect(() => {
    if (!startTime || isComplete || !durationSeconds) {
      return undefined;
    }

    const timerId = window.setInterval(() => {
      const timestamp = Date.now();
      setCurrentTime(timestamp);

      if (timestamp - startTime >= durationSeconds * 1000) {
        setIsComplete(true);
        onComplete({
          ...calculateTypingStats(typedText, targetText, durationSeconds * 1000),
          mode,
        });
      }
    }, 200);

    return () => window.clearInterval(timerId);
  }, [durationSeconds, isComplete, mode, onComplete, startTime, targetText, typedText]);

  const handleChange = (event) => {
    if (isComplete) {
      return;
    }

    const timestamp = Date.now();
    const nextTypedText = Array.from(event.target.value)
      .slice(0, targetChars.length)
      .join('');
    const sessionStart = startTime || timestamp;

    setTypedText(nextTypedText);
    setCurrentTime(timestamp);

    if (!startTime) {
      setStartTime(timestamp);
    }

    if (Array.from(nextTypedText).length === targetChars.length) {
      setIsComplete(true);
      onComplete({
        ...calculateTypingStats(nextTypedText, targetText, timestamp - sessionStart),
        mode,
      });
    }
  };

  const reset = () => {
    setTypedText('');
    setStartTime(null);
    setCurrentTime(Date.now());
    setIsComplete(false);
    inputRef.current?.focus();
  };

  const typedChars = Array.from(typedText);
  const progress = targetChars.length
    ? Math.min(100, Math.round((typedChars.length / targetChars.length) * 100))
    : 0;

  return (
    <section className="rounded-3xl border border-primary-500/20 bg-crimson-900/70 p-5 shadow-xl shadow-black/20 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-primary-500/15 pb-5">
        <div>
          <span className="inline-flex rounded-full border border-primary-400/30 bg-primary-500/10 px-3 py-1 text-xs font-bold text-primary-300">
            {eyebrow}
          </span>
          <h2 className="mt-3 text-xl font-extrabold text-primary-50 sm:text-2xl">{heading}</h2>
        </div>
        {timeLeft !== null && (
          <div className="rounded-2xl border border-primary-400/30 bg-crimson-950 px-4 py-2 text-center">
            <div className="text-xs text-primary-100/60">ពេលនៅសល់</div>
            <div className="font-sans text-xl font-bold text-primary-300">{timeLeft}s</div>
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between gap-4 text-sm">
        <span className="text-primary-100/70">វឌ្ឍនភាព</span>
        <span className="font-sans font-bold text-primary-300">{progress}%</span>
      </div>
      <div
        className="mt-2 h-2 overflow-hidden rounded-full bg-white/10"
        role="progressbar"
        aria-label="វឌ្ឍនភាព"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary-400 to-primary-600 transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-5 rounded-2xl border border-primary-500/15 bg-crimson-950/80 p-4 sm:p-5">
        <p className="mb-2 text-xs font-semibold text-primary-300/80">សូមវាយអត្ថបទខាងក្រោម</p>
        <p className="text-lg font-bold leading-relaxed tracking-wide sm:text-2xl" aria-label="អត្ថបទគោលដៅ">
          {targetChars.map((character, index) => {
            let colorClass = 'text-primary-100/45';
            if (index < typedChars.length) {
              colorClass = typedChars[index] === character
                ? 'text-primary-300'
                : 'rounded bg-red-500/20 text-red-300';
            }

            return (
              <span key={`${index}-${character}`} className={colorClass}>
                {character}
              </span>
            );
          })}
        </p>
      </div>

      <label htmlFor="typing-input" className="sr-only">ប្រអប់វាយអត្ថបទ</label>
      <textarea
        ref={inputRef}
        id="typing-input"
        value={typedText}
        onChange={handleChange}
        disabled={isComplete}
        placeholder="ចាប់ផ្តើមវាយនៅទីនេះ..."
        rows={3}
        className="mt-4 w-full resize-y rounded-2xl border border-primary-400/30 bg-black/30 px-4 py-3 text-lg leading-relaxed text-primary-50 outline-none transition placeholder:text-primary-100/35 focus:border-primary-300 focus:ring-2 focus:ring-primary-400/20 disabled:opacity-70"
      />

      <div className="mt-5 grid grid-cols-3 gap-3">
        {[
          { label: 'ល្បឿន (WPM)', value: stats.wpm },
          { label: 'ភាពត្រឹមត្រូវ', value: `${stats.accuracy}%` },
          { label: 'តួអក្សរត្រឹមត្រូវ', value: stats.correctCharacters },
        ].map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-primary-500/15 bg-white/[0.03] p-3 text-center">
            <div className="text-[11px] leading-5 text-primary-100/60 sm:text-xs">{stat.label}</div>
            <div className="mt-1 font-sans text-lg font-extrabold text-primary-300 sm:text-xl">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-primary-100/65" role="status" aria-live="polite">
          {isComplete ? 'ចប់ហើយ! សូមមើលលទ្ធផល និងសាកល្បងម្ដងទៀត។' : 'វាយតាមឃ្លាខាងលើ ដើម្បីចាប់ផ្តើម។'}
        </p>
        <button
          type="button"
          onClick={reset}
          className="rounded-xl border border-primary-400/30 px-4 py-2 text-sm font-bold text-primary-200 transition hover:border-primary-300 hover:bg-primary-500/10"
        >
          ចាប់ផ្តើមម្ដងទៀត
        </button>
      </div>
    </section>
  );
}

export default TypingTest;
