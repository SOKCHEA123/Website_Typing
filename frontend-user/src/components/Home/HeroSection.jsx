import React, { useCallback, useEffect, useMemo, useState } from 'react';

/* ------------------------------------------------------------------ */
/*  Fonts & Global Animations                                         */
/* ------------------------------------------------------------------ */

const FONT_AND_ANIM_STYLE = `
  /* Fallback @font-face ផ្ទាល់ពី jsDelivr កុំឱ្យពឹងតែ Google */
  @font-face {
    font-family: 'Kantumruy Pro';
    font-style: normal;
    font-weight: 100 700;
    font-display: swap;
    src: url('https://cdn.jsdelivr.net/gh/google/fonts@main/ofl/kantumruypro/KantumruyPro%5Bwght%5D.ttf') format('truetype');
  }
  @font-face {
    font-family: 'Koulen';
    font-style: normal;
    font-weight: 400;
    font-display: swap;
    src: url('https://cdn.jsdelivr.net/gh/google/fonts@main/ofl/koulen/Koulen-Regular.ttf') format('truetype');
  }
  @font-face {
    font-family: 'Dangrek';
    font-style: normal;
    font-weight: 400;
    font-display: swap;
    src: url('https://cdn.jsdelivr.net/gh/google/fonts@main/ofl/dangrek/Dangrek-Regular.ttf') format('truetype');
  }
  @font-face {
    font-family: 'Battambang';
    font-style: normal;
    font-weight: 400;
    font-display: swap;
    src: url('https://cdn.jsdelivr.net/gh/google/fonts@main/ofl/battambang/Battambang-Regular.ttf') format('truetype');
  }
  @font-face {
    font-family: 'Battambang';
    font-style: normal;
    font-weight: 700;
    font-display: swap;
    src: url('https://cdn.jsdelivr.net/gh/google/fonts@main/ofl/battambang/Battambang-Bold.ttf') format('truetype');
  }

  .font-khmer {
    font-family: 'Kantumruy Pro', 'Battambang', 'Noto Sans Khmer', 'Khmer OS Siemreap', system-ui, sans-serif;
    font-feature-settings: normal;
    font-kerning: normal;
    font-synthesis: none;
    text-rendering: auto;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* ចំណងជើង Hero បែប Gaming/Poster ទាក់ទាញ */
  .font-khmer-hero {
    font-family: 'Koulen', 'Battambang', 'Kantumruy Pro', system-ui, sans-serif;
    font-weight: 400;
    line-height: 1.75;
    letter-spacing: 0.015em;
    font-synthesis: none;
    text-rendering: auto;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* Badge / Accent បែបខ្មែរទំនើប */
  .font-khmer-accent {
    font-family: 'Dangrek', 'Kantumruy Pro', system-ui, sans-serif;
    font-weight: 400;
    line-height: 1.65;
    letter-spacing: 0.02em;
    font-synthesis: none;
    text-rendering: auto;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* អក្សរវាយ / Prompt ច្បាស់ ទាក់ទាញ */
  .font-khmer-typing {
    font-family: 'Battambang', 'Kantumruy Pro', 'Noto Sans Khmer', system-ui, sans-serif;
    font-weight: 400;
    line-height: 2.15;
    letter-spacing: 0.01em;
    font-synthesis: none;
    text-rendering: auto;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  .font-khmer-body {
    font-family: 'Kantumruy Pro', 'Noto Sans Khmer', system-ui, sans-serif;
    font-weight: 400;
    line-height: 2.05;
    letter-spacing: 0;
    font-synthesis: none;
    text-rendering: auto;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  @keyframes kenburns {
    0% { transform: scale(1.03) translate3d(0, 0, 0); }
    50% { transform: scale(1.12) translate3d(-1%, -1%, 0); }
    100% { transform: scale(1.03) translate3d(0, 0, 0); }
  }
  .animate-kenburns {
    animation: kenburns 18s ease-in-out infinite;
  }

  @keyframes floatGlyph {
    0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.14; }
    50% { transform: translateY(-22px) rotate(5deg); opacity: 0.32; }
  }

  @keyframes shimmerGold {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  .animate-shimmer-gold {
    background-size: 200% 200%;
    animation: shimmerGold 5s ease infinite;
  }

  @keyframes caretBlink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.25; }
  }
  .animate-caret {
    animation: caretBlink 1s step-end infinite;
  }

  @keyframes glowPulse {
    0%, 100% { opacity: 0.35; }
    50% { opacity: 0.65; }
  }
  .animate-glow-pulse {
    animation: glowPulse 5s ease-in-out infinite;
  }
`;

const useKhmerFonts = () => {
  useEffect(() => {
    const LINK_ID = 'khmer-fonts-link';
    const STYLE_ID = 'khmer-fonts-style';
    const PRECONNECT_GOOGLE_ID = 'khmer-fonts-preconnect-google';
    const PRECONNECT_GSTATIC_ID = 'khmer-fonts-preconnect-gstatic';
    const BUNNY_LINK_ID = 'khmer-fonts-bunny-link';

    if (!document.getElementById(PRECONNECT_GOOGLE_ID)) {
      const preconnect = document.createElement('link');
      preconnect.id = PRECONNECT_GOOGLE_ID;
      preconnect.rel = 'preconnect';
      preconnect.href = 'https://fonts.googleapis.com';
      document.head.appendChild(preconnect);
    }

    if (!document.getElementById(PRECONNECT_GSTATIC_ID)) {
      const preconnect = document.createElement('link');
      preconnect.id = PRECONNECT_GSTATIC_ID;
      preconnect.rel = 'preconnect';
      preconnect.href = 'https://fonts.gstatic.com';
      preconnect.crossOrigin = 'anonymous';
      document.head.appendChild(preconnect);
    }

    if (!document.getElementById(BUNNY_LINK_ID)) {
      const bunny = document.createElement('link');
      bunny.id = BUNNY_LINK_ID;
      bunny.rel = 'stylesheet';
      bunny.href =
        'https://fonts.bunny.net/css?family=battambang:400,700|dangrek:400|kantumruy-pro:300,400,500,600,700|koulen:400&display=swap';
      document.head.appendChild(bunny);
    }

    if (!document.getElementById(LINK_ID)) {
      const link = document.createElement('link');
      link.id = LINK_ID;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Battambang:wght@400;700&family=Dangrek&family=Kantumruy+Pro:wght@300;400;500;600;700&family=Koulen&display=swap';
      document.head.appendChild(link);
    }

    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = FONT_AND_ANIM_STYLE;
      document.head.appendChild(style);
    }
  }, []);
};

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1920&q=80';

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

const FLOATING_GLYPHS = [
  { char: 'ក', top: '14%', left: '7%', size: 'text-5xl', delay: '0s' },
  { char: 'ខ', top: '72%', left: '12%', size: 'text-4xl', delay: '1.8s' },
  { char: 'គ', top: '22%', left: '90%', size: 'text-5xl', delay: '0.9s' },
  { char: 'ឃ', top: '82%', left: '86%', size: 'text-4xl', delay: '2.6s' },
  { char: 'ង', top: '48%', left: '47%', size: 'text-6xl', delay: '1.2s' },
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
/*  Helpers — Khmer Grapheme Safe Splitting                            */
/* ------------------------------------------------------------------ */

const segmenter =
  typeof Intl !== 'undefined' && Intl.Segmenter
    ? new Intl.Segmenter('km', { granularity: 'grapheme' })
    : null;

const splitGraphemes = (str) => {
  if (!str) return [];
  if (segmenter) {
    return Array.from(segmenter.segment(str), (s) => s.segment);
  }
  return Array.from(str);
};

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
  return Math.min(180, Math.max(0, Math.round(charCount / 5 / minutes)));
};

/* ------------------------------------------------------------------ */
/*  Background Scene — Visible Images + Angkor Silhouette              */
/* ------------------------------------------------------------------ */

const AngkorSilhouette = () => (
  <svg
    viewBox="0 0 1440 220"
    preserveAspectRatio="none"
    className="pointer-events-none absolute bottom-0 left-0 h-28 w-full opacity-45 sm:h-36"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="angkorFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2a0c04" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#080101" stopOpacity="1" />
      </linearGradient>
      <linearGradient id="angkorRim" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0" />
        <stop offset="50%" stopColor="#fbbf24" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
      </linearGradient>
    </defs>

    <path
      d="M0 220 L0 175 L120 175 L150 150 L175 160 L210 120 L235 135 L275 85 L300 100 L325 55 L360 20 L395 55 L420 100 L445 85 L485 135 L510 120 L545 160 L570 150 L600 175 L840 175 L870 150 L895 160 L930 120 L955 135 L995 85 L1020 100 L1045 55 L1080 20 L1115 55 L1140 100 L1165 85 L1205 135 L1230 120 L1265 160 L1290 150 L1320 175 L1440 175 L1440 220 Z"
      fill="url(#angkorRim)"
      opacity="0.3"
    />
    <path
      d="M0 220 L0 182 L110 182 L140 162 L165 170 L195 138 L220 150 L255 108 L280 120 L305 82 L335 58 L358 34 L380 58 L410 82 L435 120 L460 108 L495 150 L520 138 L550 170 L575 162 L605 182 L835 182 L865 162 L890 170 L920 138 L945 150 L980 108 L1005 120 L1030 82 L1060 58 L1083 34 L1105 58 L1135 82 L1160 120 L1185 108 L1220 150 L1245 138 L1275 170 L1300 162 L1330 182 L1440 182 L1440 220 Z"
      fill="url(#angkorFill)"
    />
  </svg>
);

const BackgroundScene = ({ bgIndex, onSelect, lang }) => {
  const handleImgError = (e) => {
    if (e.currentTarget.src !== FALLBACK_IMAGE) {
      e.currentTarget.src = FALLBACK_IMAGE;
    }
  };

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#240a04] via-[#140402] to-[#090101]" />

      {BACKGROUND_IMAGES.map((item, idx) => (
        <img
          key={item.src}
          src={item.src}
          alt={item.alt}
          loading="eager"
          onError={handleImgError}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-[1400ms] ease-in-out ${
            idx === bgIndex
              ? 'animate-kenburns opacity-85 saturate-[1.05]'
              : 'scale-105 opacity-0'
          }`}
          style={{
            filter: 'contrast(1.05) brightness(0.88)',
          }}
        />
      ))}

      <div className="absolute inset-0 bg-[#120302]/35" />

      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0201]/80 via-[#0a0201]/25 to-[#0a0201]/45" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#080101]/95 via-[#080101]/45 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0a0201]/75 to-transparent" />

      <div className="animate-glow-pulse absolute -right-24 top-1/2 h-[36rem] w-[36rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.12)_0%,transparent_65%)] blur-2xl" />

      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(251,191,36,0.9) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {FLOATING_GLYPHS.map((g) => (
        <span
          key={`${g.char}-${g.top}-${g.left}`}
          className={`absolute select-none font-khmer-hero text-amber-200/20 ${g.size}`}
          style={{
            top: g.top,
            left: g.left,
            animation: 'floatGlyph 10s ease-in-out infinite',
            animationDelay: g.delay,
            textShadow: '0 0 22px rgba(251,191,36,0.25)',
          }}
          aria-hidden="true"
        >
          {g.char}
        </span>
      ))}

      <AngkorSilhouette />

      <div className="absolute inset-0 shadow-[inset_0_0_160px_40px_rgba(0,0,0,0.65)]" />

      <div className="pointer-events-auto absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full border border-amber-400/15 bg-black/55 px-4 py-2 backdrop-blur-md lg:left-auto lg:right-8 lg:translate-x-0">
        <span className="font-khmer text-[11px] font-medium text-amber-200/80">
          {BACKGROUND_IMAGES[bgIndex]?.alt || ''}
        </span>
        <div className="flex items-center gap-1.5">
          {BACKGROUND_IMAGES.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => onSelect(idx)}
              aria-label={`${
                lang === 'EN' ? 'Slide' : 'រូបភាព'
              } ${idx + 1}: ${item.alt}`}
              className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                idx === bgIndex
                  ? 'w-7 bg-gradient-to-r from-amber-300 to-amber-500 shadow-[0_0_10px_rgba(251,191,36,0.55)]'
                  : 'w-1.5 bg-white/25 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Sub-components                                                     */
/* ------------------------------------------------------------------ */

const StatCard = ({ value, label }) => (
  <div className="group relative overflow-hidden rounded-2xl border border-amber-400/15 bg-black/40 p-3.5 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-400/35 hover:bg-black/55 sm:p-4 lg:text-left">
    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
    <div className="whitespace-nowrap font-sans text-xl font-black tracking-tight text-amber-400 sm:text-2xl lg:text-[26px]">
      {value}
    </div>
    <div className="mt-1 font-khmer-body text-[11px] text-amber-100/70 sm:text-xs">
      {label}
    </div>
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
          className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
            active
              ? 'bg-gradient-to-r from-amber-400/25 to-amber-500/15 text-amber-300 shadow-[inset_0_0_0_1px_rgba(251,191,36,0.35)]'
              : 'bg-white/[0.03] text-amber-100/55 hover:bg-white/[0.08] hover:text-amber-200'
          } ${lang === 'EN' ? 'font-sans' : 'font-khmer'}`}
        >
          {lang === 'EN' ? phrase.labelEn : phrase.labelKh}
        </button>
      );
    })}
  </div>
);

const NextCharHint = ({ char, completedLabel, nextCharLabel, isCompleted }) => {
  const display = isCompleted
    ? completedLabel
    : char === ' '
    ? 'SPACE'
    : char || completedLabel;

  return (
    <div className="flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-black/45 px-3 py-1.5 text-xs text-amber-100/75 backdrop-blur-sm">
      <span className="font-khmer">{isCompleted ? '' : nextCharLabel}</span>
      <span
        className={`inline-flex min-w-[1.5rem] items-center justify-center rounded px-1.5 py-0.5 font-semibold ${
          isCompleted
            ? 'bg-emerald-500/20 text-emerald-300'
            : 'bg-amber-400/15 text-amber-300'
        } ${char && char !== ' ' ? 'font-khmer-typing' : 'font-sans'}`}
      >
        {display}
      </span>
    </div>
  );
};

const RaceTrack = ({ youLabel, botLabel, progressPercent, botProgress, lang }) => (
  <div className="my-5 space-y-4 rounded-2xl border border-white/[0.07] bg-black/40 p-4 backdrop-blur-md sm:p-5">
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs font-semibold">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-amber-500 text-[10px] font-black text-[#1b0503] shadow-[0_0_10px_rgba(251,191,36,0.5)]">
            Y
          </span>
          <span
            className={`text-amber-200 ${
              lang === 'EN' ? 'font-sans' : 'font-khmer'
            }`}
          >
            {youLabel}
          </span>
        </div>
        <span className="font-sans text-amber-400">{progressPercent}%</span>
      </div>
      <div className="relative h-2.5 w-full overflow-visible rounded-full bg-white/[0.08]">
        <div
          className="relative h-full rounded-full bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 shadow-[0_0_14px_rgba(251,191,36,0.55)] transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        >
          <span className="absolute -right-1 top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-[#1a0503] bg-amber-300 shadow-[0_0_10px_rgba(251,191,36,0.9)]" />
        </div>
      </div>
    </div>

    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs font-medium text-amber-100/65">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-[10px] font-black text-amber-100/80">
            B
          </span>
          <span className={lang === 'EN' ? 'font-sans' : 'font-khmer'}>
            {botLabel}
          </span>
        </div>
        <span className="font-sans">{botProgress}%</span>
      </div>
      <div className="relative h-2.5 w-full overflow-visible rounded-full bg-white/[0.08]">
        <div
          className="relative h-full rounded-full bg-gradient-to-r from-amber-100/25 to-amber-100/45 transition-all duration-500 ease-out"
          style={{ width: `${botProgress}%` }}
        >
          <span className="absolute -right-1 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-[#1a0503] bg-amber-100/80" />
        </div>
      </div>
    </div>
  </div>
);

const TargetPrompt = ({ sampleChars, typedChars, promptHint, isCompleted }) => (
  <div className="relative mb-4 overflow-hidden rounded-2xl border border-amber-400/15 bg-black/55 p-4 shadow-[inset_0_2px_20px_rgba(0,0,0,0.75)] sm:p-5">
    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/35 to-transparent" />
    <p className="mb-2.5 flex items-center gap-2 font-khmer text-[11px] font-medium text-amber-400/85">
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-400" />
      {promptHint}
    </p>
    <p className="whitespace-pre-wrap break-words font-khmer-typing text-xl sm:text-2xl">
      {sampleChars.map((char, index) => {
        let stateClass = 'text-amber-100/45';
        if (index < typedChars.length) {
          stateClass =
            typedChars[index] === char
              ? 'text-amber-300'
              : 'rounded bg-rose-500/25 text-rose-300';
        } else if (index === typedChars.length && !isCompleted) {
          stateClass =
            'animate-caret rounded-sm bg-amber-400/15 text-amber-50 shadow-[inset_0_-2px_0_0_rgba(251,191,36,1)]';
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
          className={`flex h-10 w-10 select-none items-center justify-center rounded-xl border-b-[3px] font-khmer-hero text-lg transition-all duration-200 ${
            isActive
              ? '-translate-y-0.5 border-amber-500/50 bg-gradient-to-b from-amber-400/35 to-amber-500/10 text-amber-100 shadow-[0_0_14px_rgba(251,191,36,0.35),inset_0_1px_0_rgba(255,255,255,0.15)]'
              : 'border-black/50 bg-gradient-to-b from-[#2a0d08] to-[#170402] text-amber-200/45'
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
  useKhmerFonts();
  const t = COPY[lang] || COPY.KH;

  const [phraseIndex, setPhraseIndex] = useState(0);
  const currentPhrase = SAMPLE_PHRASES[phraseIndex] || SAMPLE_PHRASES[0];
  const sampleChars = useMemo(
    () => splitGraphemes(currentPhrase.text),
    [currentPhrase.text]
  );

  const [typedText, setTypedText] = useState(currentPhrase.defaultTyped);
  const [wpm, setWpm] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const [botProgress, setBotProgress] = useState(45);
  const [bgIndex, setBgIndex] = useState(0);

  const typedChars = useMemo(() => splitGraphemes(typedText), [typedText]);

  const accuracy = useMemo(
    () => calcAccuracy(typedChars, sampleChars),
    [typedChars, sampleChars]
  );

  const progressPercent = Math.min(
    100,
    Math.round((typedChars.length / Math.max(sampleChars.length, 1)) * 100)
  );

  const isCompleted =
    typedChars.length === sampleChars.length && typedText === currentPhrase.text;

  const hasError = useMemo(
    () =>
      typedChars.some(
        (ch, i) => i < sampleChars.length && ch !== sampleChars[i]
      ),
    [typedChars, sampleChars]
  );

  const nextExpectedChar =
    !isCompleted ? sampleChars[typedChars.length] || null : null;

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % BACKGROUND_IMAGES.length);
    }, 5500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!startTime || progressPercent >= 100 || isCompleted) return undefined;
    const timer = setInterval(() => {
      setBotProgress((prev) => Math.min(100, prev + 3));
    }, 700);
    return () => clearInterval(timer);
  }, [startTime, progressPercent, isCompleted]);

  const handleSelectPhrase = useCallback((idx) => {
    const selected = SAMPLE_PHRASES[idx];
    setPhraseIndex(idx);
    setTypedText(selected.defaultTyped);
    setStartTime(null);
    setWpm(0);
    setBotProgress(35);
  }, []);

  const handleTyping = useCallback(
    (e) => {
      const val = e.target.value;
      const valChars = splitGraphemes(val);
      const clampedVal = valChars.slice(0, sampleChars.length).join('');
      const clampedChars = splitGraphemes(clampedVal);
      const now = Date.now();

      let effectiveStart = startTime;
      if (!effectiveStart && clampedChars.length > 0) {
        effectiveStart = now;
        setStartTime(now);
      }

      setTypedText(clampedVal);

      if (clampedChars.length === 0) {
        setStartTime(null);
        setWpm(0);
        return;
      }

      if (effectiveStart) {
        setWpm(calcWpm(clampedChars.length, effectiveStart, now));
      }
    },
    [startTime, sampleChars.length]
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
    <section className="relative overflow-hidden bg-[#0d0201] pt-16 pb-24 font-khmer text-amber-50 antialiased lg:pt-24 lg:pb-32">
      <BackgroundScene
        bgIndex={bgIndex}
        onSelect={handleImageSelect}
        lang={lang}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* ---------------- Left Column ---------------- */}
          <div className="space-y-8 text-center lg:col-span-6 lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-amber-400/25 bg-black/45 px-4 py-2 text-xs font-medium text-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.12)] backdrop-blur-md sm:text-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-400" />
              </span>
              <span className={isEnglish ? 'font-sans' : 'font-khmer-accent'}>
                {t.badge}
              </span>
            </div>

            {/* Title — Koulen Display */}
            <h1
              className={
                isEnglish
                  ? 'font-sans text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-[50px]'
                  : 'font-khmer-hero text-[34px] sm:text-[44px] lg:text-[54px]'
              }
            >
              <span className="block py-1 text-amber-50 drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)]">
                {t.titleLine1}
              </span>
              <span className="mt-1 inline-block py-2 drop-shadow-[0_5px_24px_rgba(251,191,36,0.32)]">
                <span className="animate-shimmer-gold inline-block bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-500 bg-clip-text pb-2 pt-1 text-transparent">
                  {t.titleLine2}
                </span>
              </span>
            </h1>

            {/* Subtitle */}
            <p
              className={`mx-auto max-w-xl break-words text-[15px] text-amber-100/80 sm:text-base lg:mx-0 ${
                isEnglish
                  ? 'font-sans leading-relaxed'
                  : 'font-khmer-body font-normal leading-[2.05]'
              }`}
            >
              {t.subtitle}
            </p>

            {/* Buttons */}
            <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row lg:justify-start">
              <button
                type="button"
                onClick={onStartChallenge}
                className="group relative inline-flex w-full cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 px-8 py-4 text-base font-semibold text-[#1b0503] shadow-[0_6px_28px_rgba(251,191,36,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_36px_rgba(251,191,36,0.5)] active:translate-y-0 active:scale-[0.98] sm:w-auto"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <svg
                  className="h-5 w-5 transition-transform duration-300 group-hover:scale-110"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                <span className={isEnglish ? 'font-sans' : 'font-khmer'}>
                  {t.startChallenge}
                </span>
              </button>

              <button
                type="button"
                onClick={onStartPractice}
                className="group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl border border-amber-400/25 bg-black/45 px-7 py-4 text-base font-medium text-amber-200/90 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-400/45 hover:bg-black/60 sm:w-auto"
              >
                <svg
                  className="h-5 w-5 text-amber-400 transition-transform duration-300 group-hover:scale-105"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <rect x="2" y="6" width="20" height="12" rx="2.5" strokeWidth={2} />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"
                  />
                </svg>
                <span className={isEnglish ? 'font-sans' : 'font-khmer'}>
                  {t.startPractice}
                </span>
              </button>
            </div>

            {/* Stats */}
            <div className="mx-auto grid max-w-lg grid-cols-3 gap-3 pt-6 lg:mx-0">
              {STATS.map((stat) => (
                <StatCard key={stat.key} value={stat.value} label={t[stat.key]} />
              ))}
            </div>
          </div>

          {/* ---------------- Right Column ---------------- */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="pointer-events-none absolute -inset-0.5 rounded-[2.1rem] bg-gradient-to-r from-amber-400/25 via-amber-500/5 to-amber-300/20 opacity-70 blur-md" />

              <div
                className={`relative rounded-[2rem] border p-5 shadow-[0_24px_60px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-all duration-500 sm:p-8 ${
                  isCompleted
                    ? 'border-emerald-400/40 bg-[#07150d]/82 shadow-[0_24px_60px_rgba(16,185,129,0.2)]'
                    : 'border-amber-400/20 bg-[#0f0302]/72'
                }`}
              >
                {/* Top bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-6">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-rose-500/70" />
                    <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                    <span className="ml-2 font-sans text-[11px] font-bold uppercase tracking-widest text-amber-300/80">
                      {t.livePreview}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 font-sans">
                    <div className="rounded-full border border-amber-400/25 bg-amber-500/15 px-3.5 py-1 text-xs font-black text-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.15)]">
                      ⚡ {wpm} WPM
                    </div>
                    <div
                      className={`rounded-full border px-3.5 py-1 text-xs font-black ${
                        accuracy >= 90
                          ? 'border-emerald-400/25 bg-emerald-500/15 text-emerald-300'
                          : accuracy >= 70
                          ? 'border-amber-400/25 bg-amber-500/15 text-amber-300'
                          : 'border-rose-400/25 bg-rose-500/15 text-rose-300'
                      }`}
                    >
                      🎯 {accuracy}%
                    </div>
                  </div>
                </div>

                {/* Phrase switcher + next char */}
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
                    isCompleted={isCompleted}
                  />
                </div>

                {/* Race track */}
                <RaceTrack
                  youLabel={t.you}
                  botLabel={t.bot}
                  progressPercent={progressPercent}
                  botProgress={botProgress}
                  lang={lang}
                />

                {/* Target prompt */}
                <TargetPrompt
                  sampleChars={sampleChars}
                  typedChars={typedChars}
                  promptHint={t.promptHint}
                  isCompleted={isCompleted}
                />

                {/* Input + reset */}
                <div className="flex items-center gap-2.5">
                  <input
                    type="text"
                    value={typedText}
                    onChange={handleTyping}
                    placeholder={t.placeholder}
                    spellCheck={false}
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                    inputMode="text"
                    className={`w-full rounded-xl border border-white/10 bg-black/55 px-4 py-3.5 font-khmer-typing text-base text-amber-50 placeholder-amber-100/35 transition-all focus:bg-black/70 focus:outline-none focus:ring-2 sm:text-lg ${
                      isCompleted
                        ? 'ring-2 ring-emerald-400/50'
                        : hasError
                        ? 'ring-1 ring-rose-500/50 focus:ring-rose-400/70'
                        : 'focus:ring-amber-400/50'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={resetDemo}
                    title={t.resetTitle}
                    aria-label={t.resetTitle}
                    className="shrink-0 cursor-pointer rounded-xl border border-amber-400/25 bg-amber-500/15 p-3.5 text-amber-300 transition hover:bg-amber-500/25 active:scale-95"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.2}
                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                      />
                    </svg>
                  </button>
                </div>

                {/* Keycaps */}
                <KeycapRow typedText={typedText} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;