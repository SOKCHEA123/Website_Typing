import React, { useCallback, useEffect, useState } from 'react';
import { getLeaderboard } from '../services/typingService';

const MEDALS = ['🥇', '🥈', '🥉'];

function LeaderboardPage() {
  const [players, setPlayers] = useState([]);
  const [error, setError] = useState('');

  const loadLeaderboard = useCallback(() => {
    try {
      setPlayers(getLeaderboard());
      setError('');
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : 'មិនអាចទាញយកតារាងពិន្ទុបានទេ។'
      );
    }
  }, []);

  useEffect(() => {
    loadLeaderboard();
  }, [loadLeaderboard]);

  const podium = players.slice(0, 3);
  const rest = players.slice(3);

  return (
    <section className="relative min-h-[70vh] overflow-hidden bg-gradient-to-b from-crimson-950 via-crimson-900 to-black py-12 sm:py-16">
      {/* Glow decorations */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-primary-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-primary-400/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        {/* Header */}
        <header className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-400/30 bg-primary-500/10 px-3 py-1 text-xs font-bold text-primary-300">
              🏆 សមិទ្ធផលអ្នកលេង
            </span>
            <h1 className="mt-4 bg-gradient-to-r from-primary-50 via-primary-200 to-primary-400 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
              តារាងពិន្ទុ
            </h1>
            <p className="mt-2 text-sm text-primary-100/60">
              ចំណាត់ថ្នាក់តាមល្បឿនវាយអក្សរ (WPM) · ធ្វើបច្ចុប្បន្នភាពរាល់ពេលចុច
            </p>
          </div>

          <button
            type="button"
            onClick={loadLeaderboard}
            className="group inline-flex items-center gap-2 rounded-xl border border-primary-400/30 bg-white/[0.02] px-4 py-2.5 text-sm font-bold text-primary-200 transition hover:border-primary-300 hover:bg-primary-500/10 hover:text-primary-100 active:scale-95"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4 transition group-hover:rotate-180"
            >
              <path d="M21 12a9 9 0 1 1-3-6.7" strokeLinecap="round" />
              <path d="M21 3v6h-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            ធ្វើបច្ចុប្បន្នភាព
          </button>
        </header>

        {/* Error */}
        {error && (
          <div
            role="alert"
            className="flex items-center gap-3 rounded-2xl border border-red-400/30 bg-red-950/40 p-4 text-red-200"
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
                  className={`relative overflow-hidden rounded-2xl border p-5 transition hover:-translate-y-1 ${
                    isFirst
                      ? 'border-yellow-400/40 bg-gradient-to-br from-yellow-500/10 via-yellow-400/5 to-transparent sm:-mt-2'
                      : 'border-primary-500/20 bg-gradient-to-br from-primary-500/10 via-white/[0.02] to-transparent'
                  }`}
                >
                  <div className="absolute right-3 top-3 text-2xl">
                    {MEDALS[idx]}
                  </div>
                  <p className="text-xs font-bold uppercase tracking-wider text-primary-300/70">
                    ចំណាត់ថ្នាក់ #{player.rank}
                  </p>
                  <p className="mt-2 truncate text-lg font-extrabold text-primary-50">
                    {player.name}
                  </p>
                  <div className="mt-4 flex items-end justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-primary-100/40">
                        WPM
                      </p>
                      <p className="font-sans text-3xl font-black text-primary-300">
                        {player.wpm}
                      </p>
                    </div>
                    <p className="text-xs text-primary-100/60">
                      {player.accuracy}% · {player.title}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Main Table */}
        {!error && players.length > 0 && (
          <div className="overflow-hidden rounded-3xl border border-primary-500/20 bg-crimson-900/60 shadow-2xl shadow-black/40 backdrop-blur-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left">
                <thead className="border-b border-primary-500/15 bg-white/[0.03] text-xs uppercase tracking-wide text-primary-100/55">
                  <tr>
                    <th scope="col" className="px-5 py-4">ចំណាត់ថ្នាក់</th>
                    <th scope="col" className="px-5 py-4">អ្នកលេង</th>
                    <th scope="col" className="px-5 py-4">WPM</th>
                    <th scope="col" className="px-5 py-4">ភាពត្រឹមត្រូវ</th>
                    <th scope="col" className="px-5 py-4">ប្រភេទ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary-500/10">
                  {players.map((player, idx) => {
                    const isTop3 = idx < 3;
                    return (
                      <tr
                        key={player.id}
                        className="group transition hover:bg-primary-500/[0.06]"
                      >
                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex h-8 min-w-8 items-center justify-center rounded-lg px-2 font-sans text-sm font-bold ${
                              isTop3
                                ? 'bg-primary-500/15 text-primary-300'
                                : 'bg-white/[0.03] text-primary-400/80'
                            }`}
                          >
                            {isTop3 ? MEDALS[idx] : `#${player.rank}`}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <span className="font-bold text-primary-100 group-hover:text-primary-50">
                            {player.name}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <span className="font-sans font-extrabold text-primary-300">
                            {player.wpm}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-16 overflow-hidden rounded-full bg-white/10">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-primary-500 to-primary-300"
                                style={{ width: `${Math.min(player.accuracy, 100)}%` }}
                              />
                            </div>
                            <span className="font-sans text-sm text-primary-100/75">
                              {player.accuracy}%
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <span className="rounded-full border border-primary-500/20 bg-primary-500/5 px-2.5 py-0.5 text-xs text-primary-200/80">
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

        {/* Empty state */}
        {!error && players.length === 0 && (
          <div className="rounded-3xl border border-dashed border-primary-500/20 bg-white/[0.02] p-12 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-500/10 text-3xl">
              ⌨️
            </div>
            <p className="text-lg font-bold text-primary-100">
              មិនទាន់មានលទ្ធផលទេ
            </p>
            <p className="mt-1 text-sm text-primary-100/60">
              សូមចូលហ្វឹកហាត់ជាមុនសិន ដើម្បីបង្ហាញឈ្មោះរបស់អ្នកនៅទីនេះ។
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default LeaderboardPage;