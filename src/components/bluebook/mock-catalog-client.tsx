"use client";

import * as React from "react";
import Link from "next/link";
import { Award, FileCheck2 } from "lucide-react";
import { StartMockButton } from "@/components/bluebook/start-mock-button";
import { latestAttempts, MockCatalog, type CatalogItem } from "@/components/mocks/mock-catalog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { StudentAccessStatus } from "@/lib/access/types";
import { useI18n } from "@/lib/i18n/provider";
import { formatDateTime } from "@/lib/format-date";

export interface CatalogMockExam {
  id: string;
  title: string;
  description: string | null;
  sort_order: number;
  required_plan: string;
  difficulty_tier: string;
  rwCount: number;
  mathCount: number;
}

export interface CatalogMockAttempt {
  id: string;
  mock_exam_id: string;
  status: string;
  current_module: string;
  rw_score: number | null;
  math_score: number | null;
  total_score: number | null;
  started_at: string;
  completed_at: string | null;
  examTitle: string | null;
}

/** Every full mock is scored on the whole Digital SAT scale. */
const SCORE_SCALE = "400–1600";
const MODULE_STEP: Record<string, number> = { rw_m1: 1, rw_m2: 2, math_m1: 3, math_m2: 4 };

export function MockCatalogClient({
  exams,
  attempts,
  access,
}: {
  exams: CatalogMockExam[];
  attempts: CatalogMockAttempt[];
  access: StudentAccessStatus;
}) {
  const { t } = useI18n();
  const c = t.portal.mockCatalog;
  const { inProgress, completed } = latestAttempts(attempts, (a) => a.mock_exam_id);
  const moduleLabel = (a: CatalogMockAttempt) =>
    c.moduleProgress.replace("{current}", String(MODULE_STEP[a.current_module] ?? 1));

  const items: CatalogItem[] = exams.map((exam) => {
    const active = inProgress.get(exam.id);
    const done = completed.get(exam.id);
    const start = { mockExamId: exam.id, mockTitle: exam.title, requiredPlan: exam.required_plan, tier: access.tier };
    return {
      id: exam.id,
      number: exam.sort_order,
      title: exam.title,
      description: exam.description,
      requiredPlan: exam.required_plan,
      difficultyTier: exam.difficulty_tier,
      scaleLabel: SCORE_SCALE,
      facts: c.questionsAdministered
        .replace("{rw}", String(exam.rwCount))
        .replace("{math}", String(exam.mathCount))
        .replace("{total}", String(exam.rwCount + exam.mathCount)),
      status: active ? "in_progress" : done ? "completed" : "new",
      statusLabel: active
        ? moduleLabel(active)
        : done?.total_score != null
          ? c.scoreLabel.replace("{score}", String(done.total_score))
          : null,
      actions: (
        <div className="flex gap-2">
          {done && !active && (
            <Button variant="outline" className="flex-1 gap-1.5" asChild>
              <Link href={`/mock-tests/${done.id}`}>
                <FileCheck2 className="size-4" />
                {c.review}
              </Link>
            </Button>
          )}
          <StartMockButton
            {...start}
            resumeAttemptId={active?.id}
            forceNew={Boolean(done && !active)}
            unlockedLabel={active ? c.continue : done ? c.retake : c.start}
            className="flex-1"
          />
        </div>
      ),
    };
  });

  return (
    <MockCatalog
      title={c.title}
      subtitle={c.subtitle}
      items={items}
      access={access}
    >
      {attempts.length > 0 ? (
        <section className="space-y-3 pt-2">
          <h2 className="text-xl font-semibold tracking-tight">{c.attemptHistory}</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {attempts.slice(0, 8).map((attempt) => (
              <Card key={attempt.id} className="transition-colors hover:border-primary/30">
                <CardContent className="flex flex-wrap items-center justify-between gap-4 p-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold">{attempt.examTitle ?? "Digital SAT Mock"}</p>
                      <Badge
                        variant={attempt.status === "completed" ? "default" : "secondary"}
                      >
                        {attempt.status === "completed"
                          ? c.completed
                          : moduleLabel(attempt)}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {formatDateTime(attempt.started_at)}
                      {attempt.status === "completed" &&
                      attempt.rw_score !== null &&
                      attempt.math_score !== null
                        ? ` · R&W ${attempt.rw_score} · Math ${attempt.math_score}`
                        : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    {attempt.total_score !== null ? (
                      <div className="flex items-center gap-1.5 rounded-lg bg-primary/10 px-3 py-1.5 text-primary">
                        <Award className="size-4" />
                        <span className="text-lg font-bold tabular-nums">{attempt.total_score}</span>
                      </div>
                    ) : null}
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/mock-tests/${attempt.id}`}>
                        <FileCheck2 className="mr-1.5 size-3.5" />
                        {attempt.status === "completed" ? c.review : c.continue}
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      ) : null}
    </MockCatalog>
  );
}
