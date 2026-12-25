export const LOCALES = ["en", "uz"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

/** Cookie (read on the server) and localStorage key (kept in sync on the client). */
export const LOCALE_COOKIE = "locale";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/** Each language is named in itself, whatever the current UI language. */
export const LOCALE_NATIVE_NAMES: Record<Locale, string> = {
  en: "English",
  uz: "O‘zbekcha",
};

export const LOCALE_SHORT_LABELS: Record<Locale, string> = {
  en: "EN",
  uz: "UZ",
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}
