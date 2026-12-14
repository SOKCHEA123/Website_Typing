import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getLeaderboard } from '../services/typingService';

const MEDALS = ['🥇', '🥈', '🥉'];
const KHMER_FALLBACK_GLYPHS = ['ក', 'ខ', 'គ', 'ឃ', 'ង', 'ច', 'ឆ', 'ជ', 'ញ', 'ដ', 'ត', 'ស', 'អ'];

const COPY = {
  KH: {
    badge: 'សមិទ្ធផលអ្នកលេង · Season 1',
    title: 'តារាងពិន្ទុ',
    subtitle: 'ចំណាត់ថ្នាក់តាមល្បឿនវាយអក្សរ (WPM) · ធ្វើបច្ចុប្បន្នភាពរាល់ពេលចុច',
    refresh: 'ធ្វើបច្ចុប្បន្នភាព',
    searchPlaceholder: 'ស្វែងរកឈ្មោះអ្នកលេង ឬវាយអក្សរ...',
    sortWpm: 'តម្រៀបតាម WPM',
    sortAcc: 'តម្រៀបតាម Accuracy',
    rankPrefix: 'ចំណាត់ថ្នាក់',
    wpmLabel: 'WPM',
    colRank: 'ចំណាត់ថ្នាក់',
    colPlayer: 'អ្នកលេង',
    colWpm: 'WPM',
    colAccuracy: 'ភាពត្រឹមត្រូវ',
    colTitle: 'ប្រភេទ',
    emptyTitle: 'មិនទាន់មានលទ្ធផលទេ',
    emptyDesc: 'សូមចូលហ្វឹកហាត់ជាមុនសិន ដើម្បីបង្ហាញឈ្មោះរបស់អ្នកនៅទីនេះ។',
    noMatch: 'រកមិនឃើញអ្នកលេងដែលត្រូវនឹងពាក្យស្វែងរកទេ។',
    loadError: 'មិនអាចទាញយកតារាងពិន្ទុបានទេ។',
    defaultPlayer: 'អ្នកលេង',
    defaultTitle: 'អ្នកហ្វឹកហាត់',
  },
  EN: {
    badge: 'Player Standings · Season 1',
    title: 'Leaderboard',
    subtitle: 'Ranked by typing speed (WPM) · Updated on every refresh',
    refresh: 'Refresh',
    searchPlaceholder: 'Search player name or type glyphs...',
    sortWpm: 'Sort: WPM',
    sortAcc: 'Sort: Accuracy',
    rankPrefix: 'Rank',
    wpmLabel: 'WPM',
    colRank: 'Rank',
    colPlayer: 'Player',
    colWpm: 'WPM',
    colAccuracy: 'Accuracy',
    colTitle: 'Title',
    emptyTitle: 'No results yet',
    emptyDesc: 'Complete a practice or challenge session first to appear on the leaderboard.',
    noMatch: 'No players matched your search.',
    loadError: 'Unable to load leaderboard.',
    defaultPlayer: 'Player',
    defaultTitle: 'Learner',
  },
};

function LeaderboardPage({ lang = 'KH' }) {
  const t = COPY[lang] || COPY.KH;

  const [players, setPlayers] = useState([]);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('wpm');
  const [typedTrails, setTypedTrails] = useState([]);
  const trailCounterRef = useRef(0);

  const spawnGlyphTrail = useCallback((rawChar, matchedPlayer = false) => {
    const trimmed = (rawChar || '').trim();
    const glyph =
      trimmed ||
      KHMER_FALLBACK_GLYPHS[trailCounterRef.current % KHMER_FALLBACK_GLYPHS.length];

    const id = `${Date.now()}-${trailCounterRef.current++}`;
    const leftPercent = 12 + ((trailCounterRef.current * 19) % 76);
    const driftX = ((trailCounterRef.current % 5) - 2) * 28;
    const rotateDeg = ((trailCounterRef.current % 7) - 3) * 14;

    const item = {
      id,
      glyph,
      left: `${leftPercent}%`,
      driftX,
      rotateDeg,
      matched: matchedPlayer,
    };

    setTypedTrails((prev) => [...prev.slice(-14), item]);

    window.setTimeout(() => {
      setTypedTrails((prev) => prev.filter((entry) => entry.id !== id));
    }, 1500);
  }, []);

  const loadLeaderboard = useCallback(() => {
    try {
      const data = getLeaderboard();
      setPlayers(Array.isArray(data) ? data : []);
      setError('');
      spawnGlyphTrail('🏆', true);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : t.loadError);
    }
  }, [t.loadError, spawnGlyphTrail]);

  useEffect(() => {
    loadLeaderboard();
  }, [loadLeaderboard]);

  const rankedPlayers = useMemo(() => {
    const withRanks = players.map((player, index) => ({
      ...player,
      id: player.id ?? `player-${index}`,
      name: player.name || t.defaultPlayer,
      wpm: Number(player.wpm) || 0,
      accuracy: Number(player.accuracy) || 0,
      title: player.title || t.defaultTitle,
      rank: player.rank ?? index + 1,
    }));

    const query = searchQuery.trim().toLowerCase();
    const filtered = query
      ? withRanks.filter(
          (p) =>
            p.name.toLowerCase().includes(query) ||
            p.title.toLowerCase().includes(query)
        )
      : withRanks;

    return [...filtered].sort((a, b) =>
      sortBy === 'accuracy'
        ? b.accuracy - a.accuracy || b.wpm - a.wpm
        : b.wpm - a.wpm || b.accuracy - a.accuracy
    );
  }, [players, searchQuery, sortBy, t.defaultPlayer, t.defaultTitle]);

  const podium = useMemo(() => {
    return [...players]
      .map((player, index) => ({
        ...player,
        id: player.id ?? `podium-${index}`,
        name: player.name || t.defaultPlayer,
        wpm: Number(player.wpm) || 0,
        accuracy: Number(player.accuracy) || 0,
        title: player.title || t.defaultTitle,
        rank: player.rank ?? index + 1,
      }))
      .slice(0, 3);
  }, [players, t.defaultPlayer, t.defaultTitle]);

  const handleSearchChange = (e) => {
    const nextValue = e.target.value;
    const prevChars = Array.from(searchQuery);
    const nextChars = Array.from(nextValue);

    setSearchQuery(nextValue);

    if (nextChars.length > prevChars.length) {
      const latestChar = nextChars[nextChars.length - 1];
      const normalized = nextValue.trim().toLowerCase();
      const hasMatch =
        normalized.length > 0 &&
        players.some(
          (p) =>
            String(p.name || '').toLowerCase().includes(normalized) ||
            String(p.title || '').toLowerCase().includes(normalized)
        );
      spawnGlyphTrail(latestChar, hasMatch);
    }
  };

  return (
    <section
      className={`relative min-h-[70vh] overflow-hidden bg-gradient-to-b from-crimson-950 via-crimson-900 to-crimson-950 py-12 text-primary-50 sm:py-16 ${
        lang === 'EN' ? 'font-sans' : 'font-khmer'
      }`}
    >
      {/* Warm amber & crimson glow decorations */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-primary-500/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-crimson-800/70 blur-3xl" />
      <div className="pointer-events-none absolute left-0 top-1/3 h-64 w-64 rounded-full bg-primary-600/10 blur-3xl" />

      {/* Animated Glyphs / Motion Trail spawned by typing */}
      <div
        className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
        aria-hidden="true"
      >
        {typedTrails.map((item) => (
          <span
            key={item.id}
            style={{
              left: item.left,
              bottom: '18%',
              '--drift-x': `${item.driftX}px`,
              '--rotate-deg': `${item.rotateDeg}deg`,
              animation: 'typedGlyphFloat 1.5s cubic-bezier(0.22, 1, 0.36, 1) forwards',
            }}
            className={`absolute select-none font-khmer text-4xl font-black sm:text-5xl ${
              item.matched
                ? 'text-primary-300 drop-shadow-[0_0_18px_rgba(251,191,36,0.85)]'
                : 'text-primary-200/75 drop-shadow-[0_0_10px_rgba(251,191,36,0.35)]'
            }`}
          >
            {item.glyph}
          </span>
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        {/* Header */}
        <header className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border border-primary-400/35 bg-primary-500/10 px-3.5 py-1.5 text-xs font-bold text-primary-300 shadow-sm shadow-primary-500/10 ${
                lang === 'EN' ? '' : 'font-moul leading-relaxed'
              }`}
            >
              🏆 {t.badge}
            </span>
            <h1
              className={`mt-4 bg-gradient-to-r from-primary-50 via-primary-200 to-primary-400 bg-clip-text text-3xl tracking-tight text-transparent sm:text-4xl ${
                lang === 'EN' ? 'font-extrabold' : 'font-ancient leading-[1.45]'
              }`}
            >
              {t.title}
            </h1>
            <p className="mt-2 text-sm text-primary-100/65">{t.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={loadLeaderboard}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-xl border border-primary-400/35 bg-crimson-800/70 px-4 py-2.5 text-sm font-bold text-primary-200 shadow-md shadow-crimson-950/50 transition hover:border-primary-300 hover:bg-primary-500/15 hover:text-primary-50 active:scale-95"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4 text-primary-300 transition duration-300 group-hover:rotate-180"
            >
              <path d="M21 12a9 9 0 1 1-3-6.7" strokeLinecap="round" />
              <path d="M21 3v6h-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{t.refresh}</span>
          </button>
        </header>

        {/* Error */}
        {error && (
          <div
            role="alert"
            className="mb-8 flex items-center gap-3 rounded-2xl border border-primary-600/40 bg-crimson-800/80 p-4 text-primary-100"
          >
            <span className="text-xl">⚠️</span>
            <p className="text-sm">{error}</p>
          </div>
        )}

        {/* Podium Top 3 */}
        {!error && podium.length > 0 && (
          <div className="mb-8 grid gap-4 sm:grid-cols-3">
            {podium.map((player, idx) => {
              const isFirst = idx === 0;
              return (
                <div
                  key={player.id}
                  className={`relative overflow-hidden rounded-2xl border p-5 transition duration-200 hover:-translate-y-1 ${
                    isFirst
                      ? 'border-primary-400/50 bg-gradient-to-br from-primary-500/20 via-crimson-800/80 to-crimson-900/90 shadow-lg shadow-primary-500/10 sm:-mt-2'
                      : 'border-primary-500/25 bg-gradient-to-br from-crimson-800/75 via-crimson-900/80 to-crimson-950/90 hover:border-primary-400/40'
                  }`}
                >
                  <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary-400/10 blur-2xl" />
                  <div className="absolute right-3.5 top-3.5 text-2xl">{MEDALS[idx]}</div>
                  <p className="text-xs font-bold uppercase tracking-wider text-primary-300/80">
                    {t.rankPrefix} <span className="font-sans">#{player.rank}</span>
                  </p>
                  <p className="mt-2 truncate text-lg font-extrabold text-primary-50">
                    {player.name}
                  </p>
                  <div className="mt-4 flex items-end justify-between border-t border-primary-500/15 pt-3">
                    <div>
                      <p className="font-sans text-[10px] font-semibold uppercase tracking-wider text-primary-200/50">
                        {t.wpmLabel}
                      </p>
                      <p className="font-sans text-3xl font-black text-primary-300">
                        {player.wpm}
                      </p>
                    </div>
                    <p className="text-xs font-medium text-primary-100/70">
                      <span className="font-sans text-primary-200">{player.accuracy}%</span> ·{' '}
                      {player.title}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Filter & Sort Bar */}
        {!error && players.length > 0 && (
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs">
              <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-primary-300/60">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                  />
                </svg>
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder={t.searchPlaceholder}
                className="w-full rounded-xl border border-primary-500/25 bg-black/40 py-2 pl-9 pr-3.5 text-sm text-primary-50 placeholder-primary-100/40 transition focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-400/25"
              />
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-xl border border-primary-500/25 bg-black/35 p-1">
              <button
                type="button"
                onClick={() => {
                  setSortBy('wpm');
                  spawnGlyphTrail('⚡', true);
                }}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  sortBy === 'wpm'
                    ? 'bg-primary-400 text-crimson-950'
                    : 'text-primary-200/75 hover:bg-white/5 hover:text-primary-100'
                }`}
              >
                {t.sortWpm}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSortBy('accuracy');
                  spawnGlyphTrail('🎯', true);
                }}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  sortBy === 'accuracy'
                    ? 'bg-primary-400 text-crimson-950'
                    : 'text-primary-200/75 hover:bg-white/5 hover:text-primary-100'
                }`}
              >
                {t.sortAcc}
              </button>
            </div>
          </div>
        )}

        {/* Main Table */}
        {!error && rankedPlayers.length > 0 && (
          <div className="overflow-hidden rounded-3xl border border-primary-500/25 bg-crimson-900/75 shadow-2xl shadow-crimson-950/70 backdrop-blur-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left">
                <thead className="border-b border-primary-500/20 bg-crimson-800/60 text-xs font-bold uppercase tracking-wide text-primary-200/70">
                  <tr>
                    <th scope="col" className="px-5 py-4">{t.colRank}</th>
                    <th scope="col" className="px-5 py-4">{t.colPlayer}</th>
                    <th scope="col" className="px-5 py-4">{t.colWpm}</th>
                    <th scope="col" className="px-5 py-4">{t.colAccuracy}</th>
                    <th scope="col" className="px-5 py-4">{t.colTitle}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary-500/10">
                  {rankedPlayers.map((player) => {
                    const isTop3 = player.rank <= 3;
                    return (
                      <tr
                        key={player.id}
                        className="group transition hover:bg-primary-500/[0.08]"
                      >
                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex h-8 min-w-8 items-center justify-center rounded-lg px-2 font-sans text-sm font-bold ${
                              isTop3
                                ? 'border border-primary-400/30 bg-primary-500/15 text-primary-300'
                                : 'border border-primary-500/15 bg-crimson-800/50 text-primary-200/80'
                            }`}
                          >
                            {isTop3 ? MEDALS[player.rank - 1] || `#${player.rank}` : `#${player.rank}`}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <span className="font-bold text-primary-100 transition group-hover:text-primary-50">
                            {player.name}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <span className="font-sans text-base font-extrabold text-primary-300">
                            {player.wpm}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2.5">
                            <div className="h-1.5 w-16 overflow-hidden rounded-full bg-crimson-950/90 ring-1 ring-primary-500/20">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-primary-500 via-primary-400 to-primary-300"
                                style={{
                                  width: `${Math.min(Math.max(player.accuracy, 0), 100)}%`,
                                }}
                              />
                            </div>
                            <span className="font-sans text-sm text-primary-100/80">
                              {player.accuracy}%
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <span className="rounded-full border border-primary-400/25 bg-primary-500/10 px-3 py-1 text-xs font-semibold text-primary-200">
                            {player.title}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* No search match */}
        {!error && players.length > 0 && rankedPlayers.length === 0 && (
          <div className="rounded-3xl border border-dashed border-primary-400/30 bg-crimson-800/35 p-10 text-center">
            <p className="text-base font-bold text-primary-100">{t.noMatch}</p>
          </div>
        )}

        {/* Empty state */}
        {!error && players.length === 0 && (
          <div className="rounded-3xl border border-dashed border-primary-400/30 bg-crimson-800/35 p-12 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-primary-400/25 bg-primary-500/10 text-3xl">
              ⌨️
            </div>
            <p className="text-lg font-bold text-primary-50">{t.emptyTitle}</p>
            <p className="mt-1 text-sm text-primary-100/65">{t.emptyDesc}</p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes typedGlyphFloat {
          0% {
            opacity: 0;
            transform: translate3d(0, 12px, 0) scale(0.75) rotate(0deg);
          }
          20% {
            opacity: 1;
            transform: translate3d(calc(var(--drift-x) * 0.25), -18px, 0) scale(1.12) rotate(calc(var(--rotate-deg) * 0.4));
          }
          100% {
            opacity: 0;
            transform: translate3d(var(--drift-x), -140px, 0) scale(0.95) rotate(var(--rotate-deg));
          }
        }

        @media (prefers-reduced-motion: reduce) {
          [style*="typedGlyphFloat"] {
            animation: none !important;
            opacity: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}

export default LeaderboardPage;