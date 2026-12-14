import React, { useCallback, useEffect, useMemo, useState } from 'react';

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */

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

const KEYCAP_CHARS = ['ក', 'ខ', 'គ', 'ឃ', 'ង', 'ច', 'ឆ', 'ជ', 'ឈ', 'ញ'];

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
    livePreview: 'Live Arena Preview',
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
    livePreview: 'Live Arena Preview',
  },
};

const STATS = [
  { value: '12.5K+', key: 'stat1Label' },
  { value: '142 WPM', key: 'stat2Label' },
  { value: '50+', key: 'stat3Label' },
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const calcAccuracy = (typedChars, targetChars) => {
  if (!typedChars.length) return 100;
  const correct = typedChars.reduce(
    (acc, ch, i) => (ch === targetChars[i] ? acc + 1 : acc),
    0
  );
  return Math.max(0, Math.round((correct / typedChars.length) * 100));
};

const calcWpm = (charCount, startTime, now) => {
  const minutes = Math.max((now - startTime) / 60000, 0.02);
  return Math.min(180, Math.max(15, Math.round(charCount / 5 / minutes)));
};

/* ------------------------------------------------------------------ */
/*  Sub-components                                                     */
/* ------------------------------------------------------------------ */

const BackgroundSlideshow = ({ bgIndex, onSelect }) => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    {BACKGROUND_IMAGES.map((item, idx) => (
      <img
        key={item.src}
        src={item.src}
        alt={item.alt}
        loading="eager"
        className={`absolute inset-0 h-full w-full object-cover object-center mix-blend-luminosity transition-all duration-1000 ease-in-out ${
          idx === bgIndex ? 'scale-105 opacity-15' : 'scale-100 opacity-0'
        }`}
      />
    ))}
    <div className="absolute inset-0 bg-gradient-to-b from-[#120302]/95 via-[#1a0402]/90 to-[#0a0201]/98" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.08),transparent_65%)]" />

    <div className="pointer-events-auto absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2 lg:left-auto lg:right-8 lg:translate-x-0">
      {BACKGROUND_IMAGES.map((item, idx) => (
        <button
          key={item.src}
          type="button"
          onClick={() => onSelect(idx)}
          aria-label={`Slide ${idx + 1}: ${item.alt}`}
          className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
            idx === bgIndex
              ? 'w-6 bg-amber-400/60 shadow-[0_0_8px_rgba(251,191,36,0.3)]'
              : 'w-1.5 bg-white/10 hover:bg-white/30'
          }`}
        />
      ))}
    </div>
  </div>
);

const StatCard = ({ value, label }) => (
  <div className="rounded-2xl bg-white/[0.03] p-4 text-center transition-colors hover:bg-white/[0.05] lg:text-left">
    <div className="font-sans text-2xl font-black text-amber-400/90 sm:text-3xl">{value}</div>
    <div className="mt-1 text-xs text-amber-100/60 sm:text-sm">{label}</div>
  </div>
);

const PhraseSwitcher = ({ phrases, activeIndex, lang, onSelect }) => (
  <div className="flex flex-wrap items-center gap-1.5">
    {phrases.map((phrase, idx) => {
      const active = idx === activeIndex;
      return (
        <button
          key={phrase.id}
          type="button"
          onClick={() => onSelect(idx)}
          className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-all duration-200 ${
            active
              ? 'bg-amber-400/20 text-amber-300' 
              : 'bg-transparent text-amber-100/60 hover:bg-white/5 hover:text-amber-200'
          }`}
        >
          {lang === 'EN' ? phrase.labelEn : phrase.labelKh}
        </button>
      );
    })}
  </div>
);

const NextCharHint = ({ char, completedLabel, nextCharLabel }) => {
  const display = char ? (char === ' ' ? 'SPACE' : char) : completedLabel;
  return (
    <div className="flex items-center gap-1.5 rounded-lg bg-black/30 px-3 py-1.5 text-xs text-amber-100/80">
      <span>{nextCharLabel}</span>
      <span className="font-bold text-amber-300">{display}</span>
    </div>
  );
};

const RaceTrack = ({ youLabel, botLabel, progressPercent, botProgress, lang }) => (
  <div className="my-5 space-y-5 rounded-2xl bg-black/20 p-5">
    <div className="space-y-2">
      <div className="flex justify-between text-xs font-bold">
        <span className="text-amber-300">{youLabel}</span>
        <span className="font-sans text-amber-400/90">{progressPercent}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>

    <div className="space-y-2">
      <div className="flex justify-between text-xs font-semibold text-amber-100/70">
        <span className={lang === 'EN' ? 'font-sans' : 'font-moul'}>{botLabel}</span>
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
);

const TargetPrompt = ({ sampleChars, typedChars, promptHint }) => (
  <div className="mb-4 rounded-2xl bg-[#0a0201]/60 p-5 shadow-[inset_0_2px_15px_rgba(0,0,0,0.6)]">
    <p className="mb-2 text-xs font-semibold tracking-wide text-amber-400/80">
      {promptHint}
    </p>
    <p className="font-khmer text-xl font-bold leading-relaxed tracking-wide sm:text-2xl">
      {sampleChars.map((char, index) => {
        let stateClass = 'text-amber-100/50';
        if (index < typedChars.length) {
          stateClass =
            typedChars[index] === char
              ? 'text-amber-300'
              : 'rounded bg-rose-500/20 text-rose-300';
        } else if (index === typedChars.length) {
          stateClass = 'text-amber-50 border-b-2 border-amber-400';
        }
        return (
          <span key={`${char}-${index}`} className={stateClass}>
            {char}
          </span>
        );
      })}
    </p>
  </div>
);

const KeycapRow = ({ typedText }) => (
  <div className="mt-6 flex flex-wrap justify-center gap-2">
    {KEYCAP_CHARS.map((keyChar) => {
      const isActive = typedText.includes(keyChar);
      return (
        <span
          key={keyChar}
          className={`flex h-9 w-9 select-none items-center justify-center rounded-xl font-khmer text-sm font-bold transition-all duration-200 ${
            isActive
              ? 'bg-amber-400/20 text-amber-300'
              : 'bg-[#240a06] text-amber-200/60'
          }`}
        >
          {keyChar}
        </span>
      );
    })}
  </div>
);

/* ------------------------------------------------------------------ */
/*  Main Component                                                     */
/* ------------------------------------------------------------------ */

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

  const typedChars = useMemo(() => Array.from(typedText), [typedText]);

  const accuracy = useMemo(
    () => calcAccuracy(typedChars, sampleChars),
    [typedChars, sampleChars]
  );

  const progressPercent = Math.min(
    100,
    Math.round((typedChars.length / Math.max(sampleChars.length, 1)) * 100)
  );

  const nextExpectedChar = sampleChars[typedChars.length] || null;

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % BACKGROUND_IMAGES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!startTime || progressPercent >= 100) return undefined;
    const timer = setInterval(() => {
      setBotProgress((prev) => Math.min(100, prev + 2));
    }, 900);
    return () => clearInterval(timer);
  }, [startTime, progressPercent]);

  const handleSelectPhrase = useCallback((idx) => {
    const selected = SAMPLE_PHRASES[idx];
    setPhraseIndex(idx);
    setTypedText(selected.defaultTyped);
    setStartTime(null);
    setWpm(selected.defaultTyped ? 68 : 0);
    setBotProgress(45);
  }, []);

  const handleTyping = useCallback(
    (e) => {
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
        setWpm(calcWpm(valChars.length, effectiveStart, now));
      }
    },
    [startTime]
  );

  const resetDemo = useCallback(() => {
    setTypedText('');
    setStartTime(null);
    setWpm(0);
    setBotProgress(35);
  }, []);

  const handleImageSelect = useCallback((idx) => setBgIndex(idx), []);

  const isEnglish = lang === 'EN';

  return (
    <section className="relative overflow-hidden bg-[#0d0201] pt-16 pb-24 font-khmer text-amber-50 lg:pt-24 lg:pb-32">
      <BackgroundSlideshow bgIndex={bgIndex} onSelect={handleImageSelect} />

      <div className="pointer-events-none absolute -top-32 left-1/4 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-amber-500/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-[32rem] w-[32rem] rounded-full bg-rose-900/10 blur-3xl" />
      
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(251,191,36,1) 1px, transparent 1px), linear-gradient(to bottom, rgba(251,191,36,1) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          
          {/* Left Column */}
          <div className="space-y-8 text-center lg:col-span-6 lg:text-left">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-amber-500/10 px-4 py-2 text-xs font-bold tracking-wide text-amber-300 sm:text-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-50" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              </span>
              <span className={isEnglish ? 'font-sans' : 'font-moul leading-relaxed'}>
                {t.badge}
              </span>
            </div>

            <h1
              className={`text-3xl leading-[1.45] tracking-tight sm:text-5xl lg:text-[50px] ${
                isEnglish ? 'font-sans font-black' : 'font-ancient'
              }`}
            >
              <span className="block text-amber-50">{t.titleLine1}</span>
              <span className="mt-2 block bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
                {t.titleLine2}
              </span>
            </h1>

            <p
              className={`mx-auto max-w-xl text-base leading-relaxed text-amber-100/70 sm:text-lg lg:mx-0 ${
                isEnglish ? 'font-sans' : 'font-khmer'
              }`}
            >
              {t.subtitle}
            </p>

            <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row lg:justify-start">
              <button
                type="button"
                onClick={onStartChallenge}
                className="group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-400/90 to-amber-500/90 px-8 py-4 text-base font-black text-[#1b0503] shadow-[0_5px_20px_rgba(251,191,36,0.15)] transition-all duration-300 hover:-translate-y-0.5 hover:from-amber-300 hover:to-amber-400 hover:shadow-[0_8px_25px_rgba(251,191,36,0.25)] active:translate-y-0 active:scale-[0.98] sm:w-auto"
              >
                <svg className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className={isEnglish ? 'font-sans' : 'font-khmer'}>{t.startChallenge}</span>
              </button>

              <button
                type="button"
                onClick={onStartPractice}
                className="group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl bg-white/[0.04] px-7 py-4 text-base font-bold text-amber-200/80 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.08] sm:w-auto"
              >
                <svg className="h-5 w-5 text-amber-400/80 transition-transform duration-300 group-hover:scale-105" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <rect x="2" y="6" width="20" height="12" rx="2.5" strokeWidth={2} />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8" />
                </svg>
                <span className={isEnglish ? 'font-sans' : 'font-khmer'}>{t.startPractice}</span>
              </button>
            </div>

            <div className="mx-auto grid max-w-lg grid-cols-3 gap-3 pt-6 lg:mx-0">
              {STATS.map((stat) => (
                <StatCard key={stat.key} value={stat.value} label={t[stat.key]} />
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[2rem] bg-[#1a0503]/80 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:p-8 border border-white/[0.04]">
              
              <div className="flex flex-wrap items-center justify-between gap-3 pb-6">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/60" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/60" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/60" />
                  <span className="ml-2 font-sans text-xs font-bold uppercase tracking-widest text-amber-300/70">
                    {t.livePreview}
                  </span>
                </div>

                <div className="flex items-center gap-2.5 font-sans">
                  <div className="rounded-full bg-amber-500/10 px-3.5 py-1 text-xs font-black text-amber-300">
                    ⚡ {wpm} WPM
                  </div>
                  <div className="rounded-full bg-emerald-500/10 px-3.5 py-1 text-xs font-black text-emerald-300">
                    🎯 {accuracy}%
                  </div>
                </div>
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <PhraseSwitcher
                  phrases={SAMPLE_PHRASES}
                  activeIndex={phraseIndex}
                  lang={lang}
                  onSelect={handleSelectPhrase}
                />
                <NextCharHint
                  char={nextExpectedChar}
                  completedLabel={t.completed}
                  nextCharLabel={t.nextChar}
                />
              </div>

              <RaceTrack
                youLabel={t.you}
                botLabel={t.bot}
                progressPercent={progressPercent}
                botProgress={botProgress}
                lang={lang}
              />

              <TargetPrompt
                sampleChars={sampleChars}
                typedChars={typedChars}
                promptHint={t.promptHint}
              />

              <div className="flex items-center gap-2.5">
                <input
                  type="text"
                  value={typedText}
                  onChange={handleTyping}
                  placeholder={t.placeholder}
                  className="w-full rounded-xl bg-black/30 px-4 py-3.5 font-khmer text-base font-medium text-amber-50 placeholder-amber-100/40 transition-all focus:bg-black/40 focus:outline-none focus:ring-1 focus:ring-amber-400/40 sm:text-lg"
                />
                <button
                  type="button"
                  onClick={resetDemo}
                  title={t.resetTitle}
                  aria-label={t.resetTitle}
                  className="shrink-0 cursor-pointer rounded-xl bg-amber-500/10 p-3.5 text-amber-300 transition hover:bg-amber-500/20 active:scale-95"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </button>
              </div>

              <KeycapRow typedText={typedText} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;