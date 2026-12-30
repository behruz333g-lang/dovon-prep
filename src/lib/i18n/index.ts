import { en, type Dictionary } from "./en";
import type { Locale } from "./config";

export type { Dictionary } from "./en";
export * from "./config";

export const dictionaries: Record<Locale, Dictionary> = { en };

export function getDictionary(locale: Locale = "en"): Dictionary {
  void locale;
  return en;
}

/** Fills `{name}` placeholders: format("© {year}", { year: 2026 }). */
export function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
