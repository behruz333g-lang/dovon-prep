import "server-only";
import { cache } from "react";
import { DEFAULT_LOCALE, type Locale } from "./config";
import { en, type Dictionary } from "./en";

export const getLocale = cache(async (): Promise<Locale> => DEFAULT_LOCALE);

/** For Server Components and Server Actions: `const { t } = await getI18n()`. */
export async function getI18n(): Promise<{ locale: Locale; t: Dictionary }> {
  return { locale: DEFAULT_LOCALE, t: en };
}
