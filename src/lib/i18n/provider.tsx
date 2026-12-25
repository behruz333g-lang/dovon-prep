"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE, isLocale, type Locale } from "./config";
import { dictionaries, type Dictionary } from "./index";

type I18nContextValue = {
  locale: Locale;
  t: Dictionary;
  setLocale: (next: Locale) => void;
  isPending: boolean;
};

const I18nContext = createContext<I18nContextValue | null>(null);

function writeLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
  try {
    window.localStorage.setItem(LOCALE_COOKIE, locale);
  } catch {
    // Private mode or blocked storage: the cookie alone is enough.
  }
}

function hasLocaleCookie(): boolean {
  return document.cookie.split("; ").some((c) => c.startsWith(`${LOCALE_COOKIE}=`));
}

export function I18nProvider({ locale: serverLocale, children }: { locale: Locale; children: React.ReactNode }) {
  const router = useRouter();
  const [locale, setLocaleState] = useState<Locale>(serverLocale);
  const [isPending, startTransition] = useTransition();

  // The server decides on each render (cookie, then Accept-Language); follow it.
  useEffect(() => {
    setLocaleState(serverLocale);
  }, [serverLocale]);

  const setLocale = useCallback(
    (next: Locale) => {
      writeLocale(next);
      setLocaleState(next);
      document.documentElement.lang = next;
      // Server Components read the cookie, so re-render them in the new language.
      startTransition(() => router.refresh());
    },
    [router],
  );

  // Cookie cleared but localStorage remembers a choice: restore it once.
  useEffect(() => {
    if (hasLocaleCookie()) return;
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(LOCALE_COOKIE);
    } catch {
      stored = null;
    }
    if (isLocale(stored) && stored !== serverLocale) setLocale(stored);
    else writeLocale(serverLocale);
  }, [serverLocale, setLocale]);

  const value = useMemo<I18nContextValue>(
    () => ({ locale, t: dictionaries[locale], setLocale, isPending }),
    [locale, setLocale, isPending],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/** For Client Components: `const { t, locale, setLocale } = useI18n()`. */
export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used inside <I18nProvider> (mounted in the root layout).");
  return context;
}
