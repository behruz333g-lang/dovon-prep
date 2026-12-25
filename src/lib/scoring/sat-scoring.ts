export type ModuleRoute = "easy" | "hard";

export function determineModule2Route(m1Correct: number, m1Total: number): ModuleRoute {
  if (m1Total <= 0) return "easy";
  return m1Correct / m1Total >= 0.65 ? "hard" : "easy";
}

export function calculateSectionScore(
  route: ModuleRoute,
  combinedCorrect: number,
  combinedTotal: number,
): number {
  const accuracy = combinedTotal > 0 ? combinedCorrect / combinedTotal : 0;
  if (route === "easy") {
    const raw = Math.round((200 + accuracy * 420) / 10) * 10;
    return Math.min(620, Math.max(200, raw));
  }
  const raw = Math.round((450 + accuracy * 350) / 10) * 10;
  return Math.min(800, Math.max(450, raw));
}

export function calculateTotalSatScore(rwScore: number, mathScore: number): number {
  return rwScore + mathScore;
}

export function calculateModuleDurationSeconds(
  section: "reading_writing" | "math",
  questionCount: number,
): number {
  const baseSeconds = section === "reading_writing" ? 1920 : 2100;
  const baseCount = section === "reading_writing" ? 27 : 22;
  return Math.ceil((baseSeconds * Math.max(1, questionCount)) / baseCount);
}
