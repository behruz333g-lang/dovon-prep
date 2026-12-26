export type MultilevelCefr = "Below B1" | "B1" | "B2" | "C1";

/**
 * Converts raw correct count into Uzbekistan Multilevel (CEFR) 0-75 scale.
 */
export function rawToMultilevelScore(correctCount: number, totalCount: number): number {
  if (totalCount <= 0) return 0;
  const ratio = Math.min(1, Math.max(0, correctCount / totalCount));
  return Math.round(ratio * 75);
}

/**
 * Averages available Multilevel skill scores on the 0-75 scale.
 */
export function calculateMultilevelOverall(scores: number[]): number {
  const valid = scores.filter((s) => Number.isFinite(s) && s >= 0);
  if (valid.length === 0) return 0;
  return Math.min(
    75,
    Math.max(0, Math.round(valid.reduce((sum, s) => sum + s, 0) / valid.length)),
  );
}

/**
 * Official Uzbekistan Multilevel (CEFR) level thresholds:
 * <38 Below B1 | 38-50 B1 | 51-64 B2 | 65-75 C1
 */
export function multilevelScoreToCefr(score: number): MultilevelCefr {
  if (score >= 65) return "C1";
  if (score >= 51) return "B2";
  if (score >= 38) return "B1";
  return "Below B1";
}
