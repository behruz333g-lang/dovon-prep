"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BILLING_CONFIG } from "@/lib/config/billing";

const CHECK_EVERY_MS = 3_000;
const GIVE_UP_AFTER_MS = 90_000;

export function BillingSuccess({ active, homeHref }: { active: boolean; homeHref: string }) {
  const router = useRouter();
  const [slow, setSlow] = React.useState(false);

  React.useEffect(() => {
    if (active || slow) return;
    const check = setInterval(() => router.refresh(), CHECK_EVERY_MS);
    const stop = setTimeout(() => setSlow(true), GIVE_UP_AFTER_MS);
    return () => {
      clearInterval(check);
      clearTimeout(stop);
    };
  }, [active, slow, router]);

  return (
    <Card className="w-full rounded-xl border-[#E2E8F0] bg-white text-center" role="status">
      <CardHeader className="items-center gap-3">
        {active ? (
          <CheckCircle2 className="mx-auto size-10 text-[#8F7448]" />
        ) : (
          !slow && <Loader2 className="mx-auto size-10 animate-spin text-[#0B1B34]" />
        )}
        <CardTitle className="orbis-serif text-2xl text-[#0B1B34]">
          {active ? "Your plan is active" : slow ? "Still waiting for confirmation" : "Confirming your payment"}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5 text-sm text-[#475569]">
        <p>
          {active
            ? "Everything in your plan is unlocked. You can manage or cancel it in Settings."
            : slow
              ? "The payment company has not confirmed the payment yet. Your plan turns on by itself as soon as it does."
              : "This usually takes a few seconds. You can keep this page open."}
        </p>
        <div className="flex flex-col justify-center gap-2 sm:flex-row">
          <Button asChild className="min-h-11 bg-[#0B1B34] text-white hover:bg-[#13294B]">
            <Link href={homeHref}>{active ? "Start studying" : "Go to my dashboard"}</Link>
          </Button>
          {slow && (
            <Button asChild variant="outline" className="min-h-11">
              <a href={BILLING_CONFIG.supportTelegramUrl} target="_blank" rel="noopener noreferrer">
                Contact support
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
