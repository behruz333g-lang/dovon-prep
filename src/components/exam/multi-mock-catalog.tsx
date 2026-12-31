"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, FileCheck2, Sparkles } from "lucide-react";
import { StartMultiMockButton } from "@/components/exam/multi-mock-engine";
import { latestAttempts, MockCatalog, type CatalogItem } from "@/components/mocks/mock-catalog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { StudentAccessStatus } from "@/lib/access/types";
import { formatDateTime } from "@/lib/format-date";

export interface CatalogMultiMock {
  id: string;
  title: string;
  description: string;
  sort_order: number;
  required_plan: string;
  difficulty_tier: string;
  target_score_label: string;
  listeningCount: number;
  readingCount: number;
  writingCount: number;
  speakingCount: number;
}

export interface CatalogMultiAttempt {
  id: string;
  mock_id: string;
  status: string;
  listening_score: number | null;
  reading_score: number | null;
  overall_score: number | null;
  started_at: string;
  completed_at: string | null;
}

export function MultiMockCatalog({
  examType,
  mocks,
  attempts,
  access,
}: {
  examType: "ielts";
  mocks: CatalogMultiMock[];
  attempts: CatalogMultiAttempt[];
  access: StudentAccessStatus;
}) {
  const { inProgress, completed } = latestAttempts(attempts, (a) => a.mock_id);

  const items: CatalogItem[] = mocks.map((mk) => {
    const active = inProgress.get(mk.id);
    const done = completed.get(mk.id);
    return {
      id: mk.id,
      number: mk.sort_order,
      title: mk.title,
      description: mk.description,
      requiredPlan: mk.required_plan,
      difficultyTier: mk.difficulty_tier,
      targetLabel: mk.target_score_label,
      facts: [
        `${mk.listeningCount} Listening`,
        `${mk.readingCount} Reading`,
        mk.writingCount > 0 && "Writing",
        mk.speakingCount > 0 && "Speaking",
      ]
        .filter(Boolean)
        .join(" · "),
      status: active ? "in_progress" : done ? "completed" : "new",
      statusLabel: active
        ? "In progress"
        : done
          ? `Band ${done.overall_score?.toFixed(1) ?? "—"}`
          : null,
      actions: (
        <div className="flex gap-2">
          {done && (
            <Button asChild variant="outline" className="flex-1 gap-1.5">
              <Link href={`/${examType}/mock-tests/${done.id}`}>
                <FileCheck2 className="size-4" />
                Review
              </Link>
            </Button>
          )}
          <StartMultiMockButton
            mockId={mk.id}
            mockTitle={mk.title}
            examType={examType}
            requiredPlan={mk.required_plan}
            tier={access.tier}
            hasInProgress={Boolean(active)}
          />
        </div>
      ),
    };
  });

  return (
    <MockCatalog
      title="IELTS Academic Mock Exams"
      subtitle="Computer-delivered papers with 40 Listening and 40 Reading questions, Writing Tasks 1 and 2, Speaking Parts 1–3, and Band 1.0–9.0 scoring. Mocks #1–#3 are free."
      eliteLabel="Elite Band 8.5+"
      items={items}
      access={access}
    >
      {attempts.filter((a) => a.status === "completed").length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <CheckCircle2 className="size-4 text-emerald-600" />
              Recent Completed Attempts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {attempts
              .filter((a) => a.status === "completed")
              .slice(0, 8)
              .map((att) => (
                <Link
                  key={att.id}
                  href={`/${examType}/mock-tests/${att.id}`}
                  className="flex items-center justify-between rounded-lg border p-3 text-sm transition hover:bg-muted/50"
                >
                  <span className="text-muted-foreground">
                    Completed {att.completed_at ? formatDateTime(att.completed_at) : ""}
                  </span>
                  <Badge className="gap-1">
                    <Sparkles className="size-3" />
                    Band {att.overall_score ?? "—"}
                  </Badge>
                </Link>
              ))}
          </CardContent>
        </Card>
      )}
    </MockCatalog>
  );
}
