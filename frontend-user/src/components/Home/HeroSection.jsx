import React, { useEffect, useMemo, useState } from 'react';

const BACKGROUND_IMAGES = [
  {
    src: 'https://s.rfi.fr/media/display/eb9e666a-346a-11eb-ac64-005056a98db9/w:1024/p:16x9/Angkor_Wat_W-Seite.jpg',
    alt: 'Angkor Wat',
  },
  {
    src: 'https://cdn.cc-times.com/kh.cc-times.com/media/42060/large/410551212_890456396047913_7339970178606610258_n.jpg?1703225930',
    alt: 'Cambodia Heritage 1',
  },
  {
    src: 'https://s3.ams.com.kh/infotainment/2023/09/PP-1.jpg',
    alt: 'Phnom Penh',
  },
  {
    src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxG2CjpN62FFUqxwaXmLaJsz02HqxN9GGDjG9WOrGGqT8Lk4B9JkOBhoGT&s=10',
    alt: 'Cambodia Landmark',
  },
];

const SAMPLE_PHRASES = [
  {
    id: 'culture',
    labelKh: 'វប្បធម៌ជាតិ',
    labelEn: 'Heritage',
    text: 'អក្សរសាស្ត្រខ្មែរជាដួងព្រលឹងនៃជាតិ',
    defaultTyped: 'អក្សរសាស្ត្រខ្មែរ',
  },
  {
    id: 'proverb',
    labelKh: 'សុភាសិត',
    labelEn: 'Proverb',
    text: 'ចេះមកពីរៀន មានមកពីធ្វើ',
    defaultTyped: '',
  },
  {
    id: 'arena',
    labelKh: 'ប្រកួតល្បឿន',
    labelEn: 'Speed Arena',
    text: 'ហ្វឹកហាត់រាល់ថ្ងៃ ល្បឿនកើនឡើងឆាប់រហ័ស',
    defaultTyped: '',
  },
];

const COPY = {
  KH: {
    badge: 'សង្វៀនប្រកួតវាយអក្សរខ្មែរ • Season 1',
    titleLine1: 'បង្កើនល្បឿនម្រាមដៃ',
    titleLine2: 'លើក្តារចុចអក្សរខ្មែរ',
    subtitle:
      'ហ្វឹកហាត់វាយអក្សរខ្មែរ Unicode ឱ្យកាន់តែស្ទាត់ជំនាញ ត្រឹមត្រូវ និងចូលរួមប្រកួតប្រជែងល្បឿន (WPM) ជាមួយអ្នកលេងទូទាំងប្រទេសកម្ពុជាក្នុងពេលតែមួយ។',
    startChallenge: 'ចាប់ផ្តើមប្រកួតឥឡូវនេះ',
    startPractice: 'ហ្វឹកហាត់តាមមេរៀន',
    stat1Label: 'អ្នកចូលរួមហ្វឹកហាត់',
    stat2Label: 'កំណត់ត្រាលឿនបំផុត',
    stat3Label: 'មេរៀន និងអត្ថបទខ្មែរ',
    you: 'អ្នក (You)',
    bot: 'Bot ជើងឯកអង្គរ',
    promptHint: 'សាកល្បងវាយឃ្លាខាងក្រោម៖',
    nextChar: 'តួអក្សរបន្ទាប់៖',
    completed: 'រួចរាល់!',
    placeholder: 'ចាប់ផ្តើមវាយអក្សរខ្មែរនៅទីនេះ...',
    resetTitle: 'សាកល្បងម្តងទៀត',
  },
  EN: {
    badge: 'Khmer Typing Arena • Season 1',
    titleLine1: 'Boost Your Typing Speed',
    titleLine2: 'On Khmer Keyboard',
    subtitle:
      'Practice Khmer Unicode typing for greater speed and accuracy, and compete in real-time WPM races with players across Cambodia.',
    startChallenge: 'Start Challenge Now',
    startPractice: 'Practice Lessons',
    stat1Label: 'Active Learners',
    stat2Label: 'Top Record Speed',
    stat3Label: 'Khmer Lessons & Texts',
    you: 'You',
    bot: 'Angkor Champion Bot',
    promptHint: 'Try typing the phrase below:',
    nextChar: 'Next char:',
    completed: 'Completed!',
    placeholder: 'Start typing Khmer here...',
    resetTitle: 'Try Again',
  },
};

const HeroSection = ({ onStartChallenge, onStartPractice, lang = 'KH' }) => {
  const t = COPY[lang] || COPY.KH;

  const [phraseIndex, setPhraseIndex] = useState(0);
  const currentPhrase = SAMPLE_PHRASES[phraseIndex] || SAMPLE_PHRASES[0];
  const sampleChars = useMemo(() => Array.from(currentPhrase.text), [currentPhrase.text]);

  const [typedText, setTypedText] = useState(currentPhrase.defaultTyped);
  const [wpm, setWpm] = useState(68);
  const [startTime, setStartTime] = useState(null);
  const [botProgress, setBotProgress] = useState(62);
  const [bgIndex, setBgIndex] = useState(0);
  const [failedImages, setFailedImages] = useState({});

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % BACKGROUND_IMAGES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const typedChars = useMemo(() => Array.from(typedText), [typedText]);

  const accuracy = useMemo(() => {
    if (!typedChars.length) return 100;
    let correctCount = 0;
    for (let i = 0; i < typedChars.length; i += 1) {
      if (typedChars[i] === sampleChars[i]) {
        correctCount += 1;
      }
    }
    return Math.max(0, Math.round((correctCount / typedChars.length) * 100));
  }, [typedChars, sampleChars]);

  const progressPercent = Math.min(
    100,
    Math.round((typedChars.length / Math.max(sampleChars.length, 1)) * 100)
  );

  const nextExpectedChar = sampleChars[typedChars.length] || null;

  useEffect(() => {
    if (!startTime || progressPercent >= 100) return undefined;
    const timer = setInterval(() => {
      setBotProgress((prev) => (prev >= 100 ? 100 : Math.min(100, prev + 2)));
    }, 900);
    return () => clearInterval(timer);
  }, [startTime, progressPercent]);

  const handleSelectPhrase = (idx) => {
    const selected = SAMPLE_PHRASES[idx];
    setPhraseIndex(idx);
    setTypedText(selected.defaultTyped);
    setStartTime(null);
    setWpm(selected.defaultTyped ? 68 : 0);
    setBotProgress(45);
  };

  const handleTyping = (e) => {
    const val = e.target.value;
    const valChars = Array.from(val);
    const now = Date.now();

    let effectiveStart = startTime;
    if (!effectiveStart && valChars.length > 0) {
      effectiveStart = now;
      setStartTime(now);
    }

    setTypedText(val);

    if (valChars.length === 0) {
      setStartTime(null);
      setWpm(0);
      return;
    }

    if (effectiveStart && valChars.length > 1) {
      const minutes = Math.max((now - effectiveStart) / 60000, 0.02);
      const calculatedWpm = Math.min(180, Math.max(15, Math.round(valChars.length / 5 / minutes)));
      setWpm(calculatedWpm);
    }
  };

  const resetDemo = () => {
    setTypedText('');
    setStartTime(null);
    setWpm(0);
    setBotProgress(35);
  };

  const handleImageError = (src) => {
    setFailedImages((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#180403] via-[#260805] to-[#120302] pt-16 pb-24 font-khmer text-amber-50 lg:pt-24 lg:pb-32">
      {/* Auto-sliding Background Images */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {BACKGROUND_IMAGES.map((item, idx) => {
          if (failedImages[item.src]) return null;
          const isActive = idx === bgIndex;
          return (
            <img
              key={item.src}
              src={item.src}
              alt={item.alt}
              loading="eager"
              onError={() => handleImageError(item.src)}
              className={`absolute inset-0 h-full w-full object-cover object-center mix-blend-luminosity transition-all duration-1000 ease-in-out ${
                isActive ? 'scale-105 opacity-30' : 'scale-100 opacity-0'
              }`}
            />
          );
        })}
        <div className="absolute inset-0 bg-gradient-to-b from-[#180403]/80 via-[#260805]/70 to-[#120302]/95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.18),transparent_65%)]" />
      </div>

      {/* Ambient Gold & Crimson Glow + Subtle Arena Grid */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-[32rem] w-[32rem] rounded-full bg-rose-900/25 blur-3xl" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(251,191,36,0.8) 1px, transparent 1px), linear-gradient(to bottom, rgba(251,191,36,0.8) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Headline, CTA & Stats */}
          <div className="space-y-7 text-center lg:col-span-6 lg:text-left">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-amber-400/35 bg-amber-500/10 px-4 py-1.5 text-xs font-bold tracking-wide text-amber-300 shadow-[0_0_24px_rgba(245,158,11,0.18)] sm:text-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-400" />
              </span>
              <span className={lang === 'EN' ? 'font-sans' : 'font-moul leading-relaxed'}>
                {t.badge}
              </span>
            </div>

            <h1
              className={`text-3xl leading-[1.45] tracking-tight sm:text-5xl lg:text-[50px] ${
                lang === 'EN' ? 'font-sans font-black' : 'font-ancient'
              }`}
            >
              <span className="block text-amber-50">{t.titleLine1}</span>
              <span className="mt-2 block bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 bg-clip-text text-transparent drop-shadow-[0_0_28px_rgba(251,191,36,0.35)]">
                {t.titleLine2}
              </span>
            </h1>

            <p
              className={`mx-auto max-w-xl text-base leading-relaxed text-amber-100/75 sm:text-lg lg:mx-0 ${
                lang === 'EN' ? 'font-sans' : 'font-khmer'
              }`}
            >
              {t.subtitle}
            </p>

            <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row lg:justify-start">
              <button
                type="button"
                onClick={onStartChallenge}
                className="group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 px-8 py-4 text-base font-black text-[#1b0503] shadow-[0_10px_30px_rgba(251,191,36,0.38)] transition-all duration-300 hover:-translate-y-0.5 hover:from-amber-200 hover:to-amber-400 hover:shadow-[0_14px_38px_rgba(251,191,36,0.6)] active:translate-y-0 active:scale-[0.98] sm:w-auto"
              >
                <svg className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className={lang === 'EN' ? 'font-sans' : 'font-khmer'}>{t.startChallenge}</span>
              </button>

              <button
                type="button"
                onClick={onStartPractice}
                className="group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl border border-amber-400/30 bg-white/[0.04] px-7 py-4 text-base font-bold text-amber-200 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-300/60 hover:bg-amber-500/15 sm:w-auto"
              >
                <svg className="h-5 w-5 text-amber-400 transition-transform duration-300 group-hover:scale-105" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <rect x="2" y="6" width="20" height="12" rx="2.5" strokeWidth={2} />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8" />
                </svg>
                <span className={lang === 'EN' ? 'font-sans' : 'font-khmer'}>{t.startPractice}</span>
              </button>
            </div>

            <div className="mx-auto grid max-w-lg grid-cols-3 gap-4 border-t border-amber-500/15 pt-7 lg:mx-0">
              <div className="rounded-2xl border border-amber-500/10 bg-white/[0.02] p-3 text-center lg:text-left">
                <div className="font-sans text-2xl font-black text-amber-400 sm:text-3xl">12.5K+</div>
                <div className="mt-1 text-xs text-amber-100/65 sm:text-sm">{t.stat1Label}</div>
              </div>
              <div className="rounded-2xl border border-amber-500/10 bg-white/[0.02] p-3 text-center lg:text-left">
                <div className="font-sans text-2xl font-black text-amber-400 sm:text-3xl">142 WPM</div>
                <div className="mt-1 text-xs text-amber-100/65 sm:text-sm">{t.stat2Label}</div>
              </div>
              <div className="rounded-2xl border border-amber-500/10 bg-white/[0.02] p-3 text-center lg:text-left">
                <div className="font-sans text-2xl font-black text-amber-400 sm:text-3xl">50+</div>
                <div className="mt-1 text-xs text-amber-100/65 sm:text-sm">{t.stat3Label}</div>
              </div>
            </div>

            {/* Slide Indicators */}
            <div className="flex items-center justify-center gap-2 pt-1 lg:justify-start">
              {BACKGROUND_IMAGES.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setBgIndex(idx)}
                  aria-label={`Slide ${idx + 1}: ${item.alt}`}
                  className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                    idx === bgIndex
                      ? 'w-7 bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.7)]'
                      : 'w-2 bg-amber-100/25 hover:bg-amber-100/50'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Live Arena Preview Card */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[2rem] border border-amber-400/25 bg-gradient-to-b from-[#2b0a07]/95 to-[#1b0504]/95 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.85),0_0_45px_rgba(245,158,11,0.12)] backdrop-blur-xl sm:p-8">
              {/* Top Window Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-500/20 pb-5">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/85" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/85" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/85" />
                  <span className="ml-2 font-sans text-xs font-bold uppercase tracking-widest text-amber-300/80">
                    Live Arena Preview
                  </span>
                </div>

                <div className="flex items-center gap-2.5 font-sans">
                  <div className="rounded-full border border-amber-400/35 bg-amber-500/15 px-3.5 py-1 text-xs font-black text-amber-300">
                    ⚡ {wpm} WPM
                  </div>
                  <div className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1 text-xs font-black text-emerald-300">
                    🎯 {accuracy}%
                  </div>
                </div>
              </div>

              {/* Sample Phrase Switcher + Next Key Hint */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {SAMPLE_PHRASES.map((phrase, idx) => {
                    const active = idx === phraseIndex;
                    return (
                      <button
                        key={phrase.id}
                        type="button"
                        onClick={() => handleSelectPhrase(idx)}
                        className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-bold transition ${
                          active
                            ? 'border-amber-300/60 bg-amber-400/20 text-amber-200'
                            : 'border-amber-500/15 bg-black/30 text-amber-100/55 hover:border-amber-400/30 hover:text-amber-200'
                        }`}
                      >
                        {lang === 'EN' ? phrase.labelEn : phrase.labelKh}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1.5 rounded-lg border border-amber-500/20 bg-black/35 px-2.5 py-1 text-xs text-amber-200/80">
                  <span>{t.nextChar}</span>
                  <span className="font-bold text-amber-300">
                    {nextExpectedChar
                      ? nextExpectedChar === ' '
                        ? 'SPACE'
                        : nextExpectedChar
                      : t.completed}
                  </span>
                </div>
              </div>

              {/* Mini Race Track */}
              <div className="my-4 space-y-3.5 rounded-2xl border border-amber-500/15 bg-black/35 p-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-amber-300">{t.you}</span>
                    <span className="font-sans text-amber-400">{progressPercent}%</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-400 shadow-[0_0_14px_rgba(251,191,36,0.75)] transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-amber-100/60">
                    <span className={lang === 'EN' ? 'font-sans' : 'font-moul'}>{t.bot}</span>
                    <span className="font-sans">{botProgress}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-amber-100/30 transition-all duration-500"
                      style={{ width: `${botProgress}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Target Khmer Prompt */}
              <div className="mb-4 rounded-2xl border border-amber-400/20 bg-[#140302]/90 p-5 shadow-inner">
                <p className="mb-2 text-xs font-semibold tracking-wide text-amber-400/75">
                  {t.promptHint}
                </p>
                <p className="font-khmer text-xl font-bold leading-relaxed tracking-wide sm:text-2xl">
                  {sampleChars.map((char, index) => {
                    let stateClass = 'text-amber-100/40';
                    if (index < typedChars.length) {
                      stateClass =
                        typedChars[index] === char
                          ? 'text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]'
                          : 'rounded bg-rose-500/25 text-rose-300 underline decoration-rose-400';
                    } else if (index === typedChars.length) {
                      stateClass = 'border-b-2 border-amber-400 text-amber-50';
                    }
                    return (
                      <span key={`${char}-${index}`} className={stateClass}>
                        {char}
                      </span>
                    );
                  })}
                </p>
              </div>

              {/* Typing Input + Reset Button */}
              <div className="flex items-center gap-2.5">
                <input
                  type="text"
                  value={typedText}
                  onChange={handleTyping}
                  placeholder={t.placeholder}
                  className="w-full rounded-xl border border-amber-400/35 bg-black/50 px-4 py-3.5 font-khmer text-base font-medium text-amber-100 placeholder-amber-100/35 transition focus:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-400/30 sm:text-lg"
                />
                <button
                  type="button"
                  onClick={resetDemo}
                  title={t.resetTitle}
                  aria-label={t.resetTitle}
                  className="shrink-0 cursor-pointer rounded-xl border border-amber-400/30 bg-amber-500/15 p-3.5 text-amber-300 transition hover:border-amber-300/60 hover:bg-amber-500/25 active:scale-95"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                </button>
              </div>

              {/* Decorative Khmer Keycaps */}
              <div className="mt-5 flex flex-wrap justify-center gap-2 border-t border-amber-500/15 pt-4">
                {['ក', 'ខ', 'គ', 'ឃ', 'ង', 'ច', 'ឆ', 'ជ', 'ឈ', 'ញ'].map((keyChar) => {
                  const isActive = typedText.includes(keyChar);
                  return (
                    <span
                      key={keyChar}
                      className={`flex h-9 w-9 select-none items-center justify-center rounded-lg border font-khmer text-sm font-bold transition ${
                        isActive
                          ? 'border-amber-300/70 border-b-2 border-b-amber-300 bg-amber-400/20 text-amber-200 shadow-[0_0_12px_rgba(251,191,36,0.25)]'
                          : 'border-amber-500/25 border-b-2 border-b-amber-500/50 bg-[#330d08] text-amber-300/90'
                      }`}
                    >
                      {keyChar}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;