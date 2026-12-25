export function calculateKahootPoints(input: {
  isCorrect: boolean;
  elapsedSec: number;
  durationSec: number;
  currentStreak: number;
}): { points: number; nextStreak: number } {
  if (!input.isCorrect) {
    return { points: 0, nextStreak: 0 };
  }
  const duration = Math.max(1, input.durationSec);
  const elapsed = Math.min(duration, Math.max(0, input.elapsedSec));
  const remainingRatio = (duration - elapsed) / duration;
  const basePoints = 1000;
  const speedBonus = Math.round(500 * remainingRatio);
  const streakBonus = Math.min(Math.max(0, input.currentStreak) * 100, 500);
  return {
    points: basePoints + speedBonus + streakBonus,
    nextStreak: input.currentStreak + 1,
  };
}
