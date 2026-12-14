import { leaderboardList } from '../data/typingData';

const RESULTS_KEY = 'khmerTypingArena.results';

export function calculateTypingStats(typedText, targetText, elapsedMs) {
  const typedChars = Array.from(typedText);
  const targetChars = Array.from(targetText);
  const correctCharacters = typedChars.reduce(
    (total, character, index) => total + (character === targetChars[index] ? 1 : 0),
    0,
  );
  const accuracy = typedChars.length
    ? Math.round((correctCharacters / typedChars.length) * 1000) / 10
    : 0;
  const wpm = elapsedMs > 0
    ? Math.round((correctCharacters / 5) / (elapsedMs / 60000))
    : 0;

  return {
    wpm,
    accuracy,
    correctCharacters,
    typedCharacters: typedChars.length,
    elapsedSeconds: Math.round(elapsedMs / 1000),
  };
}

export function getSavedResults() {
  const rawResults = window.localStorage.getItem(RESULTS_KEY);
  if (!rawResults) {
    return [];
  }

  let results;
  try {
    results = JSON.parse(rawResults);
  } catch {
    throw new Error('ទិន្នន័យលទ្ធផលដែលបានរក្សាទុកមិនត្រឹមត្រូវទេ។');
  }

  if (!Array.isArray(results)) {
    throw new Error('ទម្រង់ទិន្នន័យលទ្ធផលមិនត្រឹមត្រូវទេ។');
  }

  return results;
}

export function saveTypingResult(result) {
  if (!result || !Number.isFinite(result.wpm) || !Number.isFinite(result.accuracy)) {
    throw new TypeError('លទ្ធផលវាយអក្សរមិនត្រឹមត្រូវទេ។');
  }

  const savedResults = getSavedResults();
  const nextResult = {
    ...result,
    id: `${Date.now()}-${savedResults.length}`,
    name: 'អ្នកលេង',
    title: result.mode === 'challenge' ? 'ការប្រកួត' : 'ការហ្វឹកហាត់',
    createdAt: new Date().toISOString(),
  };

  window.localStorage.setItem(RESULTS_KEY, JSON.stringify([nextResult, ...savedResults]));
  return nextResult;
}

export function getLeaderboard() {
  const savedEntries = getSavedResults();
  const entries = [
    ...leaderboardList.map((player) => ({ ...player, id: `seed-${player.rank}` })),
    ...savedEntries,
  ];

  return entries
    .sort((first, second) => second.wpm - first.wpm || second.accuracy - first.accuracy)
    .slice(0, 20)
    .map((player, index) => ({ ...player, rank: index + 1 }));
}