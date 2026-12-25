"use client";

import { useEffect } from "react";
import { BRAND } from "@/lib/brand";
import { dictionaries } from "@/lib/i18n";
import "./globals.css";

/**
 * Last-resort boundary when the root layout itself fails. It replaces the
 * layout (no i18n provider here), so it shows English and Uzbek together.
 */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const { en, uz } = dictionaries;
  return (
    <html lang="en">
      <body className="flex min-h-dvh items-center justify-center bg-background px-6 font-sans text-foreground">
        <main className="flex max-w-md flex-col gap-4">
          <p className="text-sm font-semibold text-primary">{BRAND.name}</p>
          <h1 className="text-2xl font-semibold">{en.error.title}</h1>
          <p className="text-muted-foreground">{en.error.body}</p>
          <h2 lang="uz" className="text-2xl font-semibold">{uz.error.title}</h2>
          <p lang="uz" className="text-muted-foreground">{uz.error.body}</p>
          <button
            type="button"
            onClick={reset}
            className="mt-2 w-fit rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            {en.error.retry} · <span lang="uz">{uz.error.retry}</span>
          </button>
        </main>
      </body>
    </html>
  );
}
