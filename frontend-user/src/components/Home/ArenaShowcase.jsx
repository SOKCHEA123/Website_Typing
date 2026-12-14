import React from 'react';
import { leaderboardList } from '../../data/typingData';

const shortcuts = [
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
];

function ArenaShowcase({ onNavigate = () => {} }) {
  return (
    <section className="arena-page-background py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b border-primary-500/20 pb-8">
          <div>
            <span className="inline-block rounded-full bg-primary-500/15 px-4 py-1.5 text-sm font-extrabold uppercase tracking-[0.22em] text-primary-300">
              Arena Hub
            </span>
            <h2 className="mt-4 text-4xl font-black leading-tight text-primary-50 sm:text-5xl lg:text-6xl">
              ជ្រើសរើសផ្លូវហ្វឹកហាត់របស់អ្នក
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('Leaderboard')}
            className="rounded-2xl border border-primary-400/30 bg-crimson-900/80 px-6 py-3.5 text-base font-extrabold text-primary-200 transition duration-200 hover:-translate-y-0.5 hover:border-primary-300 hover:bg-crimson-800 hover:text-primary-50"
          >
            មើលតារាងពិន្ទុ →
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {shortcuts.map((shortcut) => (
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
                className="mt-8 w-full rounded-2xl bg-primary-500 px-6 py-4 text-base font-black text-crimson-950 shadow-lg transition duration-200 hover:scale-[1.01] hover:bg-primary-400 sm:w-auto sm:text-lg"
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
                    កំពូលអ្នកវាយ
                  </span>
                  <h3 className="mt-1.5 text-2xl font-black text-primary-50 sm:text-3xl">
                    តារាងពិន្ទុ
                  </h3>
                </div>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-500/15 text-4xl" aria-hidden="true">
                  🏆
                </span>
              </div>

              <ol className="mt-6 space-y-4">
                {leaderboardList.slice(0, 3).map((player) => (
                  <li
                    key={player.rank}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-primary-500/15 bg-crimson-950/50 px-4 py-3.5 text-base"
                  >
                    <span className="flex min-w-0 items-center gap-3 text-primary-100/90">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary-500/20 font-sans text-sm font-black text-primary-300">
                        {player.rank}
                      </span>
                      <span className="truncate font-semibold">{player.name}</span>
                    </span>
                    <span className="shrink-0 rounded-xl bg-primary-500/15 px-3 py-1 font-sans text-base font-black text-primary-300">
                      {player.wpm} WPM
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('Leaderboard')}
              className="mt-8 inline-flex items-center gap-2 text-base font-extrabold text-primary-300 transition hover:translate-x-1 hover:text-primary-100 sm:text-lg"
            >
              មើលចំណាត់ថ្នាក់ទាំងអស់ →
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}

export default ArenaShowcase;