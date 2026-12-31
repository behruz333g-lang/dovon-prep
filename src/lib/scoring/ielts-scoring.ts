export type IeltsSection = "listening" | "reading" | "writing" | "speaking";

export const IELTS_SECTIONS: readonly IeltsSection[] = [
  "listening",
  "reading",
  "writing",
  "speaking",
];

/** Display lengths; the server enforces them in private.ielts_section_seconds (migration 025). */
export const IELTS_SECTION_SECONDS: Record<IeltsSection, number> = {
  listening: 1920, // 30 min audio + 2 min answer check
  reading: 3600,
  writing: 3600,
  speaking: 900,
};

/** Seconds left per started section; sections that have not been started are omitted. */
export function ieltsSectionSecondsLeft(
  startedJson: unknown,
  nowMs: number,
): Partial<Record<IeltsSection, number>> {
  const started = (startedJson ?? {}) as Partial<Record<IeltsSection, string>>;
  const out: Partial<Record<IeltsSection, number>> = {};
  for (const section of IELTS_SECTIONS) {
    const startMs = Date.parse(started[section] ?? "");
    if (Number.isNaN(startMs)) continue;
    const left = IELTS_SECTION_SECONDS[section] - (nowMs - startMs) / 1000;
    out[section] = Math.max(0, Math.floor(left));
  }
  return out;
}

export type CefrLevel = "A2" | "B1" | "B2" | "C1" | "C2";

/**
 * Converts a raw Listening or Reading correct count (0..totalCount, scaled to 40)
 * into an official IELTS Academic Band (1.0 - 9.0 in 0.5 increments).
 */
export function rawToIeltsBand(correctCount: number, totalCount: number): number {
  if (totalCount <= 0) return 1.0;
  const scaled40 = Math.round((Math.max(0, correctCount) / totalCount) * 40);

  let band = 1.0;
  if (scaled40 >= 39) band = 9.0;
  else if (scaled40 >= 37) band = 8.5;
  else if (scaled40 >= 35) band = 8.0;
  else if (scaled40 >= 32) band = 7.5;
  else if (scaled40 >= 30) band = 7.0;
  else if (scaled40 >= 26) band = 6.5;
  else if (scaled40 >= 23) band = 6.0;
  else if (scaled40 >= 18) band = 5.5;
  else if (scaled40 >= 16) band = 5.0;
  else if (scaled40 >= 13) band = 4.5;
  else if (scaled40 >= 10) band = 4.0;
  else if (scaled40 >= 7) band = 3.5;
  else if (scaled40 >= 5) band = 3.0;
  else if (scaled40 >= 3) band = 2.5;
  else if (scaled40 >= 1) band = 2.0;

  return Math.min(9.0, Math.max(1.0, band));
}

/**
 * Rounds an average of IELTS skill bands to the nearest 0.5 (e.g., 6.25 -> 6.5, 6.75 -> 7.0).
 */
export function calculateIeltsOverallBand(scores: number[]): number {
  const valid = scores.filter((s) => Number.isFinite(s) && s > 0);
  if (valid.length === 0) return 0;
  const avg = valid.reduce((sum, s) => sum + s, 0) / valid.length;
  return Math.min(9.0, Math.max(1.0, Math.round(avg * 2) / 2));
}

export function ieltsBandToCefr(band: number): CefrLevel {
  if (band >= 8.5) return "C2";
  if (band >= 7.0) return "C1";
  if (band >= 5.5) return "B2";
  if (band >= 4.0) return "B1";
  return "A2";
}

export function formatIeltsBand(band: number | null | undefined): string {
  if (band === null || band === undefined || band <= 0) return "—";
  return band.toFixed(1);
}
