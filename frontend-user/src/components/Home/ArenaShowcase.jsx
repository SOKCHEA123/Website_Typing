import React, { useMemo } from 'react';
import { leaderboardList } from '../../data/typingData';

const MEDALS = ['🥇', '🥈', '🥉'];

const COPY = {
  KH: {
    badge: 'Arena Hub',
    heading: 'ជ្រើសរើសផ្លូវហ្វឹកហាត់របស់អ្នក',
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

function ArenaShowcase({ onNavigate = () => {}, lang = 'KH' }) {
  const t = COPY[lang] || COPY.KH;

  const topThree = useMemo(() => {
    const list = Array.isArray(leaderboardList) ? leaderboardList : [];
    return list.slice(0, 3).map((player, idx) => ({
      ...player,
      rank: player.rank ?? idx + 1,
      name: player.name || t.defaultPlayer,
      wpm: Number(player.wpm) || 0,
    }));
  }, [t.defaultPlayer]);

  return (
    <section
      className={`arena-page-background py-24 text-primary-50 sm:py-32 ${
        lang === 'EN' ? 'font-sans' : 'font-khmer'
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b border-primary-500/20 pb-8">
          <div>
            <span
              className={`inline-block rounded-full border border-primary-400/30 bg-primary-500/15 px-4 py-1.5 text-sm font-extrabold tracking-[0.22em] text-primary-300 ${
                lang === 'EN' ? 'uppercase' : 'font-moul leading-relaxed'
              }`}
            >
              {t.badge}
            </span>
            <h2
              className={`mt-4 text-4xl text-primary-50 sm:text-5xl lg:text-6xl ${
                lang === 'EN' ? 'font-black leading-tight' : 'font-ancient leading-[1.4]'
              }`}
            >
              {t.heading}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('Leaderboard')}
            className="cursor-pointer rounded-2xl border border-primary-400/30 bg-crimson-900/80 px-6 py-3.5 text-base font-extrabold text-primary-200 transition duration-200 hover:-translate-y-0.5 hover:border-primary-300 hover:bg-crimson-800 hover:text-primary-50 active:scale-95"
          >
            {t.viewLeaderboard}
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {t.shortcuts.map((shortcut) => (
            <article
              key={shortcut.tab}
              className="flex flex-col justify-between rounded-[2rem] border border-primary-500/25 bg-crimson-900/75 p-8 shadow-2xl transition duration-300 hover:-translate-y-1.5 hover:border-primary-400/50 hover:bg-crimson-900/95 sm:p-10"
            >
              <div>
                <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-3xl bg-primary-500/15 text-4xl text-primary-300 shadow-inner">
                  {shortcut.tab === 'Practice' ? '⌨' : '⚡'}
                </div>
                <h3 className="text-2xl font-black text-primary-50 sm:text-3xl">
                  {shortcut.title}
                </h3>
                <p className="mt-4 min-h-16 text-base leading-7 text-primary-100/75 sm:text-lg">
                  {shortcut.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate(shortcut.tab)}
                className="mt-8 w-full cursor-pointer rounded-2xl bg-primary-500 px-6 py-4 text-base font-black text-crimson-950 shadow-lg transition duration-200 hover:scale-[1.01] hover:bg-primary-400 active:scale-[0.98] sm:w-auto sm:text-lg"
              >
                {shortcut.action}
              </button>
            </article>
          ))}

          <article className="flex flex-col justify-between rounded-[2rem] border border-primary-500/25 bg-crimson-900/75 p-8 shadow-2xl transition duration-300 hover:-translate-y-1.5 hover:border-primary-400/50 hover:bg-crimson-900/95 sm:p-10">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-sm font-extrabold uppercase tracking-wider text-primary-300">
                    {t.topBadge}
                  </span>
                  <h3 className="mt-1.5 text-2xl font-black text-primary-50 sm:text-3xl">
                    {t.leaderboardTitle}
                  </h3>
                </div>
                <span
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-500/15 text-4xl"
                  aria-hidden="true"
                >
                  🏆
                </span>
              </div>

              {topThree.length > 0 ? (
                <ol className="mt-6 space-y-4">
                  {topThree.map((player, idx) => (
                    <li
                      key={`${player.rank}-${player.name}-${idx}`}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-primary-500/15 bg-crimson-950/50 px-4 py-3.5 text-base"
                    >
                      <span className="flex min-w-0 items-center gap-3 text-primary-100/90">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary-500/20 font-sans text-sm font-black text-primary-300">
                          {MEDALS[idx] || player.rank}
                        </span>
                        <span className="truncate font-semibold">{player.name}</span>
                      </span>
                      <span className="shrink-0 rounded-xl bg-primary-500/15 px-3 py-1 font-sans text-base font-black text-primary-300">
                        {player.wpm} WPM
                      </span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-6 rounded-2xl border border-primary-500/15 bg-crimson-950/40 p-4 text-sm text-primary-100/65">
                  {t.noPlayers}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('Leaderboard')}
              className="mt-8 inline-flex cursor-pointer items-center gap-2 text-base font-extrabold text-primary-300 transition hover:translate-x-1 hover:text-primary-100 sm:text-lg"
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