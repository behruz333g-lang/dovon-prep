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
}: {
  mockExamId: string;
  mockTitle: string;
  isFree: boolean;
  hasFullAccess: boolean;
  resumeAttemptId?: string;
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
    if (resumeAttemptId) {
      router.push(`/mock-tests/${resumeAttemptId}`);
      return;
    }
    setLoading(true);
    try {
      const res = await startMockAttemptAction(mockExamId);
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
        variant={isLocked ? "outline" : "default"}
        className="gap-2"
      >
        {isLocked ? (
          <Lock className="size-4 text-amber-500" />
        ) : resumeAttemptId ? (
          <RotateCcw className="size-4" />
        ) : (
          <Play className="size-4" />
        )}
        <span>
          {isLocked
            ? "Unlock with Pro"
            : loading
              ? "Starting…"
              : resumeAttemptId
                ? "Resume Test"
                : "Start Digital Test"}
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
