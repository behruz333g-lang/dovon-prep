"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { StatusScreen } from "@/components/status-screen";
import { format } from "@/lib/i18n";
import { useI18n } from "@/lib/i18n/provider";

export function ErrorFallback({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useI18n();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusScreen title={t.error.title} body={t.error.body}>
      <Button size="lg" onClick={reset}>
        {t.error.retry}
      </Button>
      <Button asChild size="lg" variant="outline">
        <Link href="/">{t.error.home}</Link>
      </Button>
      {error.digest ? (
        <p className="w-full font-mono text-xs text-muted-foreground">
          {format(t.error.reference, { digest: error.digest })}
        </p>
      ) : null}
    </StatusScreen>
  );
}
