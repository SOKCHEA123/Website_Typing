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