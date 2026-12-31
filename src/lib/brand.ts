/**
 * The product's public identity. Every screen, title, PDF report, and AI prompt
 * pulls from here.
 */
export const BRAND = {
  name: "Orbis",
  fullTitle: "Orbis — Digital SAT® Institutional Prep & Classroom Platform",
  /** Used where space is tight (browser tab of the test screen, small badges). */
  shortName: "Orbis",
  /** Required on every public page (contract rule 9). Kept in English on purpose. */
  trademarkNotice:
    "SAT® is a trademark of the College Board, which is not affiliated with and does not endorse this product.",
} as const;
