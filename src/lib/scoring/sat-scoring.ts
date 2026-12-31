export type ModuleRoute = "easy" | "hard";
export type SatSection = "reading_writing" | "math";

export function determineModule2Route(m1Correct: number, m1Total: number): ModuleRoute {
  if (m1Total <= 0) return "easy";
  return m1Correct / m1Total >= 0.65 ? "hard" : "easy";
}

/**
 * [share correct, score] points joined by straight lines. An estimate, because College Board does
 * not publish its conversion. Keep in step with private.sat_section_score (migration 037).
 */
const CURVES: Record<ModuleRoute, Record<SatSection, readonly (readonly [number, number])[]>> = {
  hard: {
    reading_writing: [[0, 400], [0.32, 440], [0.5, 520], [0.62, 580], [0.73, 630], [0.83, 680], [0.92, 730], [0.96, 770], [1, 800]],
    math: [[0, 400], [0.32, 430], [0.5, 520], [0.62, 570], [0.73, 630], [0.83, 690], [0.92, 740], [0.96, 770], [1, 800]],
  },
  easy: {
    reading_writing: [[0, 200], [0.15, 270], [0.3, 360], [0.5, 470], [0.65, 540], [0.81, 610], [1, 630]],
    math: [[0, 200], [0.15, 260], [0.3, 350], [0.5, 460], [0.65, 530], [0.81, 590], [1, 620]],
  },
};

export function calculateSectionScore(
  section: SatSection,
  route: ModuleRoute,
  combinedCorrect: number,
  combinedTotal: number,
): number {
  const share = combinedTotal > 0 ? Math.min(1, Math.max(0, combinedCorrect / combinedTotal)) : 0;
  const curve = CURVES[route][section];
  const i = Math.max(1, curve.findIndex(([x]) => share <= x));
  const [x0, y0] = curve[i - 1];
  const [x1, y1] = curve[i];
  // The tiny addend rounds exact halves up, as the database does.
  return Math.round((y0 + ((y1 - y0) * (share - x0)) / (x1 - x0)) / 10 + 1e-9) * 10;
}

export function calculateTotalSatScore(rwScore: number, mathScore: number): number {
  return rwScore + mathScore;
}

export function calculateModuleDurationSeconds(section: SatSection, questionCount: number): number {
  const baseSeconds = section === "reading_writing" ? 1920 : 2100;
  const baseCount = section === "reading_writing" ? 27 : 22;
  return Math.ceil((baseSeconds * Math.max(1, questionCount)) / baseCount);
}
