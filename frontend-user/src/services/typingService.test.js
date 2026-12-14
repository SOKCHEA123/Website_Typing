import {
  calculateTypingStats,
  getLeaderboard,
  saveTypingResult,
} from './typingService';

beforeEach(() => {
  window.localStorage.clear();
});

test('calculates speed and accuracy from typed characters', () => {
  expect(calculateTypingStats('abxd', 'abcd', 60000)).toEqual({
    wpm: 1,
    accuracy: 75,
    correctCharacters: 3,
    typedCharacters: 4,
    elapsedSeconds: 60,
  });
});

test('adds saved practice results to the ranked leaderboard', () => {
  saveTypingResult({
    wpm: 160,
    accuracy: 98,
    mode: 'practice',
  });

  const leaderboard = getLeaderboard();

  expect(leaderboard[0]).toMatchObject({
    rank: 1,
    name: 'អ្នកលេង',
    wpm: 160,
    accuracy: 98,
  });
});
