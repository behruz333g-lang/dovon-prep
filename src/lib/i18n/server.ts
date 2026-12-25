import "server-only";
import { cache } from "react";
import { cookies, headers } from "next/headers";
import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocale, type Locale } from "./config";
import { getDictionary, type Dictionary } from "./index";

/** Cookie first; otherwise Uzbek when the browser asks for it; otherwise English. */
export const getLocale = cache(async (): Promise<Locale> => {
  const fromCookie = (await cookies()).get(LOCALE_COOKIE)?.value;
  if (isLocale(fromCookie)) return fromCookie;

  const acceptLanguage = (await headers()).get("accept-language") ?? "";
  const prefersUzbek = acceptLanguage
    .split(",")
    .some((part) => part.trim().toLowerCase().startsWith("uz"));
  return prefersUzbek ? "uz" : DEFAULT_LOCALE;
});

/** For Server Components and Server Actions: `const { t } = await getI18n()`. */
export async function getI18n(): Promise<{ locale: Locale; t: Dictionary }> {
  const locale = await getLocale();
  return { locale, t: getDictionary(locale) };
}
