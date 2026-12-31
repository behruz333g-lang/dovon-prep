import type { ExamTrack } from "@/lib/questions";

export interface TopicRow {
  domain: string;
  skill: string;
  total_attempts: number;
  correct_count: number;
}

const SCALE = {
  sat: { min: 400, max: 1600, step: 10, margin: 40, singleMargin: 80, flat: 10, maxTrend: 40 },
  ielts: { min: 4, max: 9, step: 0.5, margin: 0.5, singleMargin: 1, flat: 0.1, maxTrend: 0.5 },
} as const;

export interface ScorePrediction {
  expected: number;
  low: number;
  high: number;
  mocks: number;
  /** Average change per mock; null with fewer than 3 mocks. */
  perMock: number | null;
  direction: "up" | "down" | "flat" | null;
}

/**
 * Expected score of the next full mock, from completed mocks in date order.
 * Recent mocks weigh more. With 3 or more, a weighted straight line adds half of the
 * usual change per mock, because short streaks rarely continue at full speed.
 */
export function predictScore(exam: ExamTrack, scores: number[]): ScorePrediction | null {
  const n = scores.length;
  if (n === 0) return null;
  const s = SCALE[exam];
  const clamp = (v: number) => Math.min(s.max, Math.max(s.min, v));
  const round = (v: number) => clamp(Math.round(v / s.step) * s.step);

  const weights = scores.map((_, i) => 0.75 ** (n - 1 - i));
  const sum = weights.reduce((a, w) => a + w, 0);
  const meanY = scores.reduce((a, y, i) => a + weights[i] * y, 0) / sum;
  let level = meanY;
  let slope: number | null = null;
  if (n >= 3) {
    const meanX = weights.reduce((a, w, i) => a + w * i, 0) / sum;
    const varX = weights.reduce((a, w, i) => a + w * (i - meanX) ** 2, 0);
    slope = scores.reduce((a, y, i) => a + weights[i] * (i - meanX) * (y - meanY), 0) / varX;
    level = meanY + slope * (n - 1 - meanX) + Math.max(-s.maxTrend, Math.min(s.maxTrend, slope / 2));
  }
  const spread = Math.sqrt(
    scores.reduce((a, y, i) => {
      const fitted = slope === null ? meanY : level - slope / 2 + slope * (i - (n - 1));
      return a + weights[i] * (y - fitted) ** 2;
    }, 0) / sum,
  );
  const margin = n === 1 ? s.singleMargin : Math.max(s.margin, 1.3 * spread * Math.sqrt(1 + 1 / n));
  const expected = round(level);
  return {
    expected,
    low: Math.min(expected, round(level - margin)),
    high: Math.max(expected, round(level + margin)),
    mocks: n,
    perMock: slope,
    direction: slope === null ? null : slope > s.flat ? "up" : slope < -s.flat ? "down" : "flat",
  };
}

/** Questions per topic area in one full test: 54 + 44 for SAT, 40 + 40 for IELTS. */
function questionsInTest(exam: ExamTrack, domain: string): number {
  const rules: [RegExp, number][] =
    exam === "sat"
      ? [
          [/craft/i, 15],
          [/information/i, 14],
          [/standard english/i, 14],
          [/expression/i, 11],
          [/advanced math/i, 15],
          [/algebra/i, 15],
          [/problem-solving/i, 7],
          [/geometry/i, 7],
        ]
      : [
          [/listening/i, 10],
          [/reading/i, 13],
        ];
  return rules.find(([re]) => re.test(domain))?.[1] ?? 0;
}

export interface NextDrill {
  domain: string;
  skill: string;
  correct: number;
  attempts: number;
  inTest: number;
  /** Questions of this area the student would lose in one full test. */
  expectedLost: number;
}

const MIN_ATTEMPTS = 3;
const accuracy = (t: { correct_count: number; total_attempts: number }) =>
  t.correct_count / t.total_attempts;

/** The area that costs the most questions in a full test, not simply the lowest percentage. */
export function nextDrill(exam: ExamTrack, topics: TopicRow[]): NextDrill | null {
  const areas = new Map<string, { correct_count: number; total_attempts: number }>();
  for (const t of topics) {
    const a = areas.get(t.domain) ?? { correct_count: 0, total_attempts: 0 };
    a.correct_count += t.correct_count;
    a.total_attempts += t.total_attempts;
    areas.set(t.domain, a);
  }
  let best: NextDrill | null = null;
  for (const [domain, a] of areas) {
    const inTest = questionsInTest(exam, domain);
    if (a.total_attempts < MIN_ATTEMPTS || inTest === 0) continue;
    // Four assumed answers at 60% keep a tiny sample from looking extreme.
    const miss = 1 - (a.correct_count + 2.4) / (a.total_attempts + 4);
    const expectedLost = miss * inTest;
    if (a.correct_count === a.total_attempts || (best && best.expectedLost >= expectedLost)) continue;
    const weakest = topics
      .filter((t) => t.domain === domain && t.total_attempts > 0)
      .sort((x, y) => accuracy(x) - accuracy(y) || y.total_attempts - x.total_attempts)[0];
    best = {
      domain,
      skill: weakest.skill,
      correct: a.correct_count,
      attempts: a.total_attempts,
      inTest,
      expectedLost,
    };
  }
  return best;
}

/** Lowest accuracy first, only where there are enough answers to judge. */
export function weakestTypes(topics: TopicRow[], count = 3): TopicRow[] {
  return topics
    .filter((t) => t.total_attempts >= MIN_ATTEMPTS && t.correct_count < t.total_attempts)
    .sort((a, b) => accuracy(a) - accuracy(b) || b.total_attempts - a.total_attempts)
    .slice(0, count);
}
