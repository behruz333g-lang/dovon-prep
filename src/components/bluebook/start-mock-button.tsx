"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Play, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { startMockAttemptAction } from "@/app/mock-tests/actions";
import { Button } from "@/components/ui/button";

export function StartMockButton({
  mockExamId,
  resumeAttemptId,
}: {
  mockExamId: string;
  resumeAttemptId?: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);

  async function handleClick() {
    if (resumeAttemptId) {
      router.push(`/mock-tests/${resumeAttemptId}`);
      return;
    }
    setLoading(true);
    try {
      const res = await startMockAttemptAction(mockExamId);
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      router.push(`/mock-tests/${res.attemptId}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button onClick={handleClick} disabled={loading} className="gap-2">
      {resumeAttemptId ? <RotateCcw className="size-4" /> : <Play className="size-4" />}
      <span>{loading ? "Starting…" : resumeAttemptId ? "Resume Test" : "Start Digital Test"}</span>
    </Button>
  );
}
