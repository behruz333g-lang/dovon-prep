export const LOCALES = ["en"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_COOKIE = "locale";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export const LOCALE_NATIVE_NAMES: Record<Locale, string> = {
  en: "English",
};

export const LOCALE_SHORT_LABELS: Record<Locale, string> = {
  en: "EN",
};

export function isLocale(value: unknown): value is Locale {
  return value === "en";
}
