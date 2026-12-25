/**
 * The product's public identity. The name may still change: every screen,
 * title and email takes it from here, never from a literal.
 */
export const BRAND = {
  name: "Dovon Prep",
  /** Used where space is tight (browser tab of the test screen, small badges). */
  shortName: "Dovon",
  /** Required on every public page (contract rule 9). Kept in English on purpose. */
  trademarkNotice:
    "SAT® is a trademark of the College Board, which is not affiliated with and does not endorse this product.",
} as const;
