"use client";

import { useEffect } from "react";
import { BRAND } from "@/lib/brand";
import { en } from "@/lib/i18n/en";
import "./globals.css";

/**
 * Last-resort boundary when the root layout itself fails.
 */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="flex min-h-dvh items-center justify-center bg-background px-6 font-sans text-foreground">
        <main className="flex max-w-md flex-col gap-4">
          <p className="text-sm font-semibold text-primary">{BRAND.name}</p>
          <h1 className="text-2xl font-semibold">{en.error.title}</h1>
          <p className="text-muted-foreground">{en.error.body}</p>
          <button
            type="button"
            onClick={reset}
            className="mt-2 w-fit rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            {en.error.retry}
          </button>
        </main>
      </body>
    </html>
  );
}
