"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Lock, Play, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { startMockAttemptAction } from "@/app/mock-tests/actions";
import { UpgradeModal } from "@/components/paywall/upgrade-modal";
import { Button } from "@/components/ui/button";

export function StartMockButton({
  mockExamId,
  mockTitle,
  isFree,
  hasFullAccess,
  resumeAttemptId,
  forceNew,
  label,
  variant,
  size = "default",
  className,
}: {
  mockExamId: string;
  mockTitle: string;
  isFree: boolean;
  hasFullAccess: boolean;
  resumeAttemptId?: string;
  forceNew?: boolean;
  label?: string;
  variant?: "default" | "outline" | "secondary" | "ghost" | "destructive" | "link";
  size?: "default" | "sm" | "lg" | "icon";
  className?: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);
  const [upgradeOpen, setUpgradeOpen] = React.useState(false);

  const isLocked = !isFree && !hasFullAccess;

  async function handleClick() {
    if (isLocked) {
      setUpgradeOpen(true);
      return;
    }
    if (resumeAttemptId && !forceNew) {
      router.push(`/mock-tests/${resumeAttemptId}`);
      return;
    }
    setLoading(true);
    try {
      const res = await startMockAttemptAction(
        mockExamId,
        forceNew ? { forceNew: true } : undefined,
      );
      if (!res.ok) {
        if (res.error === "PRO_ACCESS_REQUIRED") {
          setUpgradeOpen(true);
          return;
        }
        toast.error(res.error);
        return;
      }
      router.push(`/mock-tests/${res.attemptId}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Button
        onClick={handleClick}
        disabled={loading}
        variant={variant ?? (isLocked ? "outline" : "default")}
        size={size}
        className={className ? `gap-2 ${className}` : "gap-2"}
      >
        {isLocked ? (
          <Lock className="size-4 text-amber-500" />
        ) : resumeAttemptId && !forceNew ? (
          <Play className="size-4" />
        ) : forceNew ? (
          <RotateCcw className="size-4" />
        ) : (
          <Play className="size-4" />
        )}
        <span>
          {isLocked
            ? (label ?? "Unlock with Pro")
            : loading
              ? "Starting…"
              : (label ?? (resumeAttemptId && !forceNew ? "Resume Test" : "Start Digital Test"))}
        </span>
      </Button>
      <UpgradeModal
        open={upgradeOpen}
        onOpenChange={setUpgradeOpen}
        mockTitle={mockTitle}
      />
    </>
  );
}
