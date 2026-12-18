import { calculateTypingStats } from './typingService';

test('calculates speed and accuracy from typed characters', () => {
  expect(calculateTypingStats('abxd', 'abcd', 60000)).toEqual({
    wpm: 1,
    accuracy: 75,
    correctCharacters: 3,
    typedCharacters: 4,
    elapsedSeconds: 60,
  });
});
