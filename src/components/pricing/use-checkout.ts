"use client";

import * as React from "react";
import { toast } from "sonner";
import type { BillingInterval, BillingPlanId } from "@/lib/billing/plans";

async function post(path: string, body?: unknown) {
  const res = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body ?? {}),
  });
  const json = (await res.json().catch(() => ({}))) as {
    url?: string;
    code?: string;
    error?: string;
  };
  return { ok: res.ok, ...json };
}

/** Opens the hosted checkout. `onSetupNeeded` runs when online payment is not configured yet. */
export function useCheckout(onSetupNeeded: (plan: BillingPlanId) => void) {
  const [busy, setBusy] = React.useState(false);

  async function openPortal() {
    setBusy(true);
    try {
      const res = await post("/api/billing/portal");
      if (res.ok && res.url) {
        window.location.assign(res.url);
        return;
      }
      toast.error(res.error ?? "Could not open billing.");
    } catch {
      toast.error("Connection problem. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function startCheckout(plan: BillingPlanId, interval: BillingInterval) {
    setBusy(true);
    try {
      const res = await post("/api/billing/checkout", { plan, interval });
      if (res.ok && res.url) {
        window.location.assign(res.url);
        return;
      }
      if (res.code === "billing_not_configured") {
        onSetupNeeded(plan);
      } else if (res.code === "already_subscribed") {
        toast.info("You already have a subscription. Change it on the billing page.");
        await openPortal();
      } else {
        toast.error(res.error ?? "Could not open checkout.");
      }
    } catch {
      toast.error("Connection problem. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return { busy, startCheckout, openPortal };
}
