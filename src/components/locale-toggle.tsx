"use client";

import { toast } from "sonner";
import { useI18n } from "@/lib/i18n/provider";
import { LOCALES, LOCALE_NATIVE_NAMES, LOCALE_SHORT_LABELS, dictionaries, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** EN / UZ switch. The choice is saved in a cookie (and localStorage) and applied without a full reload. */
export function LocaleToggle({ className }: { className?: string }) {
  const { locale, setLocale, isPending, t } = useI18n();

  function choose(next: Locale) {
    if (next === locale) return;
    setLocale(next);
    toast.success(dictionaries[next].localeToggle.changed);
  }

  return (
    <div
      role="group"
      aria-label={t.localeToggle.label}
      aria-busy={isPending}
      className={cn("inline-flex items-center rounded-full bg-muted p-1 text-xs font-semibold", className)}
    >
      {LOCALES.map((code) => {
        const active = code === locale;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={active}
            title={LOCALE_NATIVE_NAMES[code]}
            onClick={() => choose(code)}
            className={cn(
              "rounded-full px-3 py-1.5 tracking-wide transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
              active ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <span aria-hidden="true">{LOCALE_SHORT_LABELS[code]}</span>
            <span className="sr-only">{LOCALE_NATIVE_NAMES[code]}</span>
          </button>
        );
      })}
    </div>
  );
}
