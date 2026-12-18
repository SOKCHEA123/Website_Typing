import React, { useEffect, useMemo, useState } from 'react';
import { arenaService } from '../../services/arenaService';

const MEDALS = ['🥇', '🥈', '🥉'];

/* ------------------------------------------------------------------ */
/*  Khmer Fonts — ស្អាត ទំនើប និងច្បាស់ (Kantumruy Pro + Battambang)   */
/* ------------------------------------------------------------------ */

const FONT_STYLE = `
  /* Fallback @font-face ពី jsDelivr */
  @font-face {
    font-family: 'Kantumruy Pro';
    font-style: normal;
    font-weight: 100 700;
    font-display: swap;
    src: url('https://cdn.jsdelivr.net/gh/google/fonts@main/ofl/kantumruypro/KantumruyPro%5Bwght%5D.ttf') format('truetype');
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

  /* ចំណងជើងស្អាត ទំនើប ស្ត្រូកស្មើគ្នា */
  .font-khmer-display {
    font-family: 'Kantumruy Pro', 'Battambang', system-ui, sans-serif;
    font-weight: 700;
    line-height: 1.85;
    letter-spacing: 0;
    padding-top: 0.08em;
    padding-bottom: 0.14em;
    font-synthesis: none;
    text-rendering: auto;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* Badge / Accent មូលៗ ទាក់ទាញ */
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

  /* Subtitle / Description អានងាយ មិនជាប់ជើងអក្សរ */
  .font-khmer-body {
    font-family: 'Battambang', 'Kantumruy Pro', 'Noto Sans Khmer', system-ui, sans-serif;
    font-weight: 400;
    line-height: 2.05;
    letter-spacing: 0;
    font-synthesis: none;
    text-rendering: auto;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  @keyframes pulseSlow {
    0%, 100% { opacity: 0.45; }
    50% { opacity: 0.85; }
  }
  .animate-pulse-slow {
    animation: pulseSlow 5s ease-in-out infinite;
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
        'https://fonts.bunny.net/css?family=battambang:400,700|dangrek:400|kantumruy-pro:300,400,500,600,700&display=swap';
      document.head.appendChild(bunny);
    }

    if (!document.getElementById(LINK_ID)) {
      const link = document.createElement('link');
      link.id = LINK_ID;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Battambang:wght@400;700&family=Dangrek&family=Kantumruy+Pro:wght@300;400;500;600;700&display=swap';
      document.head.appendChild(link);
    }

    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = FONT_STYLE;
      document.head.appendChild(style);
    }
  }, []);
};

/* ------------------------------------------------------------------ */
/*  Copy                                                               */
/* ------------------------------------------------------------------ */

const COPY = {
  KH: {
    badge: 'Arena Hub',
    heading: 'ជ្រើសរើសផ្លូវហ្វឹកហាត់របស់អ្នក',
    headingSub: 'ចាប់ផ្តើមពីមូលដ្ឋាន ឬលោតចូលសង្វៀនប្រកួតល្បឿនភ្លាមៗ',
    viewLeaderboard: 'មើលតារាងពិន្ទុ →',
    shortcuts: [
      {
        tab: 'Practice',
        title: 'ហ្វឹកហាត់តាមមេរៀន',
        description: 'រៀនពីមូលដ្ឋាន និងតាមដានការរីកចម្រើនរបស់អ្នក។',
        action: 'ចាប់ផ្តើមហ្វឹកហាត់',
      },
      {
        tab: 'Challenge',
        title: 'សាកល្បងសមត្ថភាព',
        description: 'ប្រកួតជាមួយម៉ោងកំណត់ និងបំបែកកំណត់ត្រាផ្ទាល់ខ្លួន។',
        action: 'ចូលសង្វៀន',
      },
    ],
    topBadge: 'កំពូលអ្នកវាយ',
    leaderboardTitle: 'តារាងពិន្ទុ',
    viewAllRanks: 'មើលចំណាត់ថ្នាក់ទាំងអស់ →',
    noPlayers: 'មិនទាន់មានទិន្នន័យចំណាត់ថ្នាក់ទេ។',
    defaultPlayer: 'អ្នកលេង',
  },
  EN: {
    badge: 'Arena Hub',
    heading: 'Choose Your Training Path',
    headingSub: 'Start from the fundamentals or jump straight into speed racing',
    viewLeaderboard: 'View Leaderboard →',
    shortcuts: [
      {
        tab: 'Practice',
        title: 'Guided Lessons',
        description: 'Build fundamentals step by step and track your steady progress.',
        action: 'Start Practice',
      },
      {
        tab: 'Challenge',
        title: 'Speed Challenge',
        description: 'Race against the clock and beat your personal WPM record.',
        action: 'Enter Arena',
      },
    ],
    topBadge: 'Top Typists',
    leaderboardTitle: 'Leaderboard',
    viewAllRanks: 'View Full Standings →',
    noPlayers: 'No rankings available yet.',
    defaultPlayer: 'Player',
  },
};

/* ------------------------------------------------------------------ */
/*  Icons                                                              */
/* ------------------------------------------------------------------ */

const KeyboardIcon = () => (
  <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="2" y="5" width="20" height="14" rx="3" strokeWidth={1.8} />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M18 13h.01M9 13h6M8 16h8"
    />
  </svg>
);

const BoltIcon = () => (
  <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      d="M13 10V3L4 14h7v7l9-11h-7z"
    />
  </svg>
);

const TrophyIcon = () => (
  <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      d="M8 21h8M12 17v4M7 4h10v4a5 5 0 01-10 0V4zM7 6H4v1a3 3 0 003 3M17 6h3v1a3 3 0 01-3 3"
    />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Main Component                                                     */
/* ------------------------------------------------------------------ */

function ArenaShowcase({ onNavigate = () => {}, lang = 'KH' }) {
  useKhmerFonts();
  const t = COPY[lang] || COPY.KH;
  const isEnglish = lang === 'EN';
  const [leaderboard, setLeaderboard] = useState([]);
  const [leaderboardError, setLeaderboardError] = useState('');

  useEffect(() => {
    let active = true;
    arenaService.getLeaderboard()
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error('Invalid leaderboard response.');
        }
        if (active) {
          setLeaderboard(data);
          setLeaderboardError('');
        }
      })
      .catch((error) => {
        if (active) {
          setLeaderboardError(error instanceof Error ? error.message : 'មិនអាចទាញយកតារាងពិន្ទុបានទេ។');
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const topThree = useMemo(() => {
    return leaderboard.slice(0, 3).map((player, idx) => ({
      ...player,
      rank: player.rank ?? idx + 1,
      name: player.name || t.defaultPlayer,
      wpm: Number(player.wpm) || 0,
    }));
  }, [leaderboard, t.defaultPlayer]);

  return (
    <section
      className={`relative overflow-hidden bg-[#0d0201] py-20 text-amber-50 antialiased sm:py-28 ${
        isEnglish ? 'font-sans' : 'font-khmer'
      }`}
    >
      {/* ---------------- Ambient Heritage Background ---------------- */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#240a04] via-[#140402] to-[#080101]" />
        <div className="animate-pulse-slow absolute -top-32 left-1/4 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.12)_0%,transparent_68%)] blur-3xl" />
        <div className="absolute -bottom-32 right-10 h-[30rem] w-[30rem] rounded-full bg-rose-900/20 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(251,191,36,0.9) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#090101]/85 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#070101] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* ---------------- Header ---------------- */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-amber-400/15 pb-8">
          <div className="max-w-2xl">
            <span
              className={`inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-500/10 px-4 py-1.5 text-xs font-bold text-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.12)] backdrop-blur-md sm:text-sm ${
                isEnglish
                  ? 'font-sans uppercase tracking-[0.2em]'
                  : 'font-khmer-accent'
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
              {t.badge}
            </span>

            <h2
              className={`mt-4 text-amber-50 drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)] ${
                isEnglish
                  ? 'text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-[44px]'
                  : 'font-khmer-display text-[28px] sm:text-[34px] lg:text-[40px]'
              }`}
            >
              {t.heading}
            </h2>

            <p
              className={`mt-2 text-amber-100/80 ${
                isEnglish
                  ? 'font-sans text-sm sm:text-base'
                  : 'font-khmer-body text-[15px] sm:text-[17px]'
              }`}
            >
              {t.headingSub}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('Leaderboard')}
            className={`group inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-amber-400/25 bg-black/45 px-6 py-3.5 text-base font-semibold text-amber-200 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-400/50 hover:bg-black/65 hover:text-amber-50 active:scale-95 ${
              isEnglish ? 'font-sans' : 'font-khmer'
            }`}
          >
            {t.viewLeaderboard}
          </button>
        </div>

        {/* ---------------- Grid Cards ---------------- */}
        <div className="grid gap-6 lg:grid-cols-3 lg:gap-7">
          {t.shortcuts.map((shortcut) => {
            const isPractice = shortcut.tab === 'Practice';
            return (
              <article
                key={shortcut.tab}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-amber-400/15 bg-[#150403]/78 p-7 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-400/40 hover:shadow-[0_24px_60px_rgba(251,191,36,0.12)] sm:p-9"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/45 to-transparent" />
                <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-amber-400/10 blur-3xl transition-opacity duration-500 group-hover:bg-amber-400/20" />

                <div>
                  <div
                    className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${
                      isPractice
                        ? 'border-amber-400/25 bg-amber-500/15 text-amber-300 shadow-[0_0_24px_rgba(251,191,36,0.15)]'
                        : 'border-orange-400/25 bg-orange-500/15 text-orange-300 shadow-[0_0_24px_rgba(249,115,22,0.15)]'
                    }`}
                  >
                    {isPractice ? <KeyboardIcon /> : <BoltIcon />}
                  </div>

                  <h3
                    className={`text-amber-50 ${
                      isEnglish
                        ? 'text-2xl font-black leading-snug sm:text-[26px]'
                        : 'font-khmer-display text-[22px] sm:text-[26px]'
                    }`}
                  >
                    {shortcut.title}
                  </h3>

                  <p
                    className={`mt-3 min-h-[4.5rem] text-amber-100/75 ${
                      isEnglish
                        ? 'font-sans text-[15px] leading-relaxed sm:text-base'
                        : 'font-khmer-body text-[15px] sm:text-base'
                    }`}
                  >
                    {shortcut.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(shortcut.tab)}
                  className={`mt-8 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 px-6 py-3.5 text-base font-semibold text-[#1b0503] shadow-[0_6px_24px_rgba(251,191,36,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(251,191,36,0.42)] active:translate-y-0 active:scale-[0.98] sm:w-auto sm:px-8 ${
                    isEnglish ? 'font-sans' : 'font-khmer'
                  }`}
                >
                  <span>{shortcut.action}</span>
                  <svg
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M5 12h14M13 6l6 6-6 6"
                    />
                  </svg>
                </button>
              </article>
            );
          })}

          {/* ---------------- Leaderboard Card ---------------- */}
          <article className="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-amber-400/15 bg-[#150403]/78 p-7 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-400/40 hover:shadow-[0_24px_60px_rgba(251,191,36,0.12)] sm:p-9">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/45 to-transparent" />
            <div className="pointer-events-none absolute -left-16 -top-16 h-52 w-52 rounded-full bg-amber-400/10 blur-3xl" />

            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className={`text-xs font-bold text-amber-400/85 ${
                      isEnglish
                        ? 'font-sans uppercase tracking-wider'
                        : 'font-khmer-accent'
                    }`}
                  >
                    {t.topBadge}
                  </span>
                  <h3
                    className={`mt-1 text-amber-50 ${
                      isEnglish
                        ? 'text-2xl font-black leading-snug sm:text-[26px]'
                        : 'font-khmer-display text-[22px] sm:text-[26px]'
                    }`}
                  >
                    {t.leaderboardTitle}
                  </h3>
                </div>

                <span
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-amber-400/25 bg-amber-500/15 text-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.15)]"
                  aria-hidden="true"
                >
                  <TrophyIcon />
                </span>
              </div>

              {topThree.length > 0 ? (
                <ol className="mt-6 space-y-3">
                  {topThree.map((player, idx) => (
                    <li
                      key={`${player.rank}-${player.name}-${idx}`}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.06] bg-black/40 px-3.5 py-3 text-sm transition-colors hover:border-amber-400/25 hover:bg-black/55 sm:text-base"
                    >
                      <span className="flex min-w-0 items-center gap-3 text-amber-100/90">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-sans text-sm font-black ${
                            idx === 0
                              ? 'bg-amber-400/25 text-amber-300 shadow-[0_0_10px_rgba(251,191,36,0.25)]'
                              : idx === 1
                              ? 'bg-slate-300/20 text-slate-200'
                              : 'bg-orange-700/30 text-orange-300'
                          }`}
                        >
                          {MEDALS[idx] || player.rank}
                        </span>
                        <span
                          className={`truncate font-medium ${
                            isEnglish ? 'font-sans' : 'font-khmer'
                          }`}
                        >
                          {player.name}
                        </span>
                      </span>

                      <span className="shrink-0 rounded-xl border border-amber-400/20 bg-amber-500/15 px-2.5 py-1 font-sans text-xs font-black text-amber-300 sm:text-sm">
                        {player.wpm} WPM
                      </span>
                    </li>
                  ))}
                </ol>
              ) : leaderboardError ? (
                <p role="alert" className={`mt-6 rounded-2xl border border-red-400/20 bg-red-950/35 p-4 text-sm text-red-200/80 ${isEnglish ? 'font-sans' : 'font-khmer-body'}`}>
                  {leaderboardError}
                </p>
              ) : (
                <p
                  className={`mt-6 rounded-2xl border border-amber-400/10 bg-black/35 p-4 text-sm text-amber-100/60 ${
                    isEnglish ? 'font-sans' : 'font-khmer-body'
                  }`}
                >
                  {t.noPlayers}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('Leaderboard')}
              className={`mt-8 inline-flex cursor-pointer items-center gap-2 text-base font-semibold text-amber-300 transition hover:translate-x-1 hover:text-amber-100 ${
                isEnglish ? 'font-sans' : 'font-khmer'
              }`}
            >
              {t.viewAllRanks}
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}

export default ArenaShowcase;