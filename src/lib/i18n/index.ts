import { en, type Dictionary } from "./en";
import { uz } from "./uz";
import type { Locale } from "./config";

export type { Dictionary } from "./en";
export * from "./config";

export const dictionaries: Record<Locale, Dictionary> = { en, uz };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Fills `{name}` placeholders: format("© {year}", { year: 2026 }). */
export function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
