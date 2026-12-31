"use client";

import * as React from "react";
import { Lightbulb, Loader2 } from "lucide-react";
import { TutorFailure } from "@/components/ai/tutor-answer";
import type { IdeaBank as Ideas } from "@/lib/ai/reports";

/** Raw ideas and collocations for a student who is stuck. It never writes the essay. */
export function IdeaBank({ promptId }: { promptId: string }) {
  const [ideas, setIdeas] = React.useState<Ideas | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [failure, setFailure] = React.useState<{ error: string; retryable: boolean } | null>(null);

  async function load() {
    if (ideas || loading) return;
    setLoading(true);
    setFailure(null);
    try {
      const res = await fetch("/api/ai/idea-bank", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ promptId }),
      });
      const data = (await res.json()) as { ideas?: Ideas; error?: string };
      if (res.ok && data.ideas) setIdeas(data.ideas);
      else {
        setFailure({
          error: data.error ?? "The Idea Bank could not be opened.",
          retryable: res.status >= 500 || res.status === 429,
        });
      }
    } catch {
      setFailure({ error: "Network error. Check your connection.", retryable: true });
    } finally {
      setLoading(false);
    }
  }

  return (
    <details
      className="rounded-xl border bg-card p-4 text-sm"
      onToggle={(e) => {
        if (e.currentTarget.open) void load();
      }}
    >
      <summary className="cursor-pointer font-semibold">
        <Lightbulb className="mr-1.5 inline size-4 text-[#8F7448]" />
        Stuck? Open Idea Bank
      </summary>
      <div className="mt-3 space-y-4">
        {loading && (
          <p role="status" className="flex items-center gap-2 text-xs text-muted-foreground">
            <Loader2 className="size-3.5 animate-spin" /> Collecting ideas for this task...
          </p>
        )}
        <TutorFailure failure={failure} onRetry={() => void load()} />
        {ideas && (
          <>
            <ul className="space-y-2">
              {ideas.arguments.map((a, i) => (
                <li key={i} className="rounded-lg border bg-background p-3 text-xs">
                  <p>
                    <span className="font-semibold">{a.side}: </span>
                    {a.point}
                  </p>
                  <p className="mt-1 text-muted-foreground">Example: {a.example}</p>
                </li>
              ))}
            </ul>
            <div>
              <p className="mb-1.5 text-xs font-semibold">C1 collocations</p>
              <ul className="grid gap-1.5 text-xs sm:grid-cols-2">
                {ideas.collocations.map((c, i) => (
                  <li key={i}>
                    <span className="font-medium">{c.phrase}</span>{" "}
                    <span className="text-muted-foreground">({c.meaning})</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-xs text-muted-foreground">
              Check any fact before you rely on it. The essay itself is yours to write.
            </p>
          </>
        )}
      </div>
    </details>
  );
}
