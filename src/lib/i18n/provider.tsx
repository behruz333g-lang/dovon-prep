"use client";

import { createContext, useContext, useMemo } from "react";
import { DEFAULT_LOCALE, type Locale } from "./config";
import { en, type Dictionary } from "./en";

type I18nContextValue = {
  locale: Locale;
  t: Dictionary;
  setLocale: (next: Locale) => void;
  isPending: boolean;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({
  children,
}: {
  locale?: Locale;
  children: React.ReactNode;
}) {
  const value = useMemo<I18nContextValue>(
    () => ({
      locale: DEFAULT_LOCALE,
      t: en,
      setLocale: () => undefined,
      isPending: false,
    }),
    [],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/** For Client Components: `const { t } = useI18n()`. */
export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used inside <I18nProvider> (mounted in the root layout).");
  return context;
}
