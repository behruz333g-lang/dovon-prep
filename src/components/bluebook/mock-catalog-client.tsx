"use client";

import * as React from "react";
import Link from "next/link";
import { Award, CheckCircle2, Clock, FileCheck2, Layers, Sparkles } from "lucide-react";
import { StartMockButton } from "@/components/bluebook/start-mock-button";
import { AccessStatusBanner, MockTierBadge } from "@/components/paywall/upgrade-modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { StudentAccessStatus } from "@/lib/access/types";
import { useI18n } from "@/lib/i18n/provider";

export interface CatalogMockExam {
  id: string;
  title: string;
  description: string | null;
  sort_order: number;
  is_free: boolean;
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

type FilterTab = "all" | "new" | "in_progress" | "completed";

function getModuleStepNumber(currentModule: string): number {
  switch (currentModule) {
    case "rw_m1":
      return 1;
    case "rw_m2":
      return 2;
    case "math_m1":
      return 3;
    case "math_m2":
      return 4;
    default:
      return 1;
  }
}

function parseMockHeadline(
  title: string,
  fullMockEyebrow: string,
  miniMockEyebrow: string,
): { eyebrow: string; displayTitle: string } {
  const fullMatch = title.match(/^Full Mock (#\d+(?:\s*\(Pro\))?)$/i);
  if (fullMatch?.[1]) {
    return { eyebrow: fullMockEyebrow, displayTitle: fullMatch[1] };
  }
  return { eyebrow: miniMockEyebrow, displayTitle: title };
}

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

  const [filter, setFilter] = React.useState<FilterTab>("all");

  const { inProgressByExam, completedByExam } = React.useMemo(() => {
    const inProg = new Map<string, CatalogMockAttempt>();
    const comp = new Map<string, CatalogMockAttempt>();
    for (const a of attempts) {
      if (a.status === "in_progress" && !inProg.has(a.mock_exam_id)) {
        inProg.set(a.mock_exam_id, a);
      } else if (a.status === "completed" && !comp.has(a.mock_exam_id)) {
        comp.set(a.mock_exam_id, a);
      }
    }
    return { inProgressByExam: inProg, completedByExam: comp };
  }, [attempts]);

  const counts = React.useMemo(() => {
    let newCount = 0;
    let inProgCount = 0;
    let compCount = 0;
    for (const exam of exams) {
      const hasInProg = inProgressByExam.has(exam.id);
      const hasComp = completedByExam.has(exam.id);
      if (hasInProg) inProgCount++;
      if (hasComp) compCount++;
      if (!hasInProg && !hasComp) newCount++;
    }
    return {
      all: exams.length,
      new: newCount,
      in_progress: inProgCount,
      completed: compCount,
    };
  }, [exams, inProgressByExam, completedByExam]);

  const filteredExams = React.useMemo(() => {
    return exams.filter((exam) => {
      const hasInProg = inProgressByExam.has(exam.id);
      const hasComp = completedByExam.has(exam.id);
      if (filter === "new") return !hasInProg && !hasComp;
      if (filter === "in_progress") return hasInProg;
      if (filter === "completed") return hasComp;
      return true;
    });
  }, [exams, filter, inProgressByExam, completedByExam]);

  const filterTabs: { id: FilterTab; label: string; count: number }[] = [
    { id: "all", label: c.allPapers, count: counts.all },
    { id: "new", label: c.newTests, count: counts.new },
    { id: "in_progress", label: c.inProgress, count: counts.in_progress },
    { id: "completed", label: c.completed, count: counts.completed },
  ];

  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">{c.title}</h1>
        <p className="mt-1 text-muted-foreground">{c.subtitle}</p>
      </div>

      <AccessStatusBanner access={access} />

      {/* Top Filter Pills */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Mock test status filters"
      >
        {filterTabs.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(tab.id)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                  active
                    ? "bg-primary-foreground/20 text-primary-foreground"
                    : "bg-muted text-foreground"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Responsive Card Grid */}
      {filteredExams.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <Sparkles className="mb-3 size-8 text-muted-foreground/70" />
            <p className="font-medium">{c.noTestsTitle}</p>
            <p className="mt-1 text-sm text-muted-foreground">{c.noTestsHint}</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredExams.map((exam) => {
            const inProg = inProgressByExam.get(exam.id);
            const comp = completedByExam.get(exam.id);
            const isLocked = !exam.is_free && !access.has_full_access;
            const { eyebrow, displayTitle } = parseMockHeadline(
              exam.title,
              c.fullMockEyebrow,
              c.miniMockEyebrow,
            );
            const moduleStep = inProg ? getModuleStepNumber(inProg.current_module) : null;

            return (
              <Card
                key={exam.id}
                className={`flex flex-col justify-between transition-all hover:border-primary/40 hover:shadow-md ${
                  inProg
                    ? "border-blue-500/40 bg-card"
                    : comp
                      ? "border-emerald-500/30 bg-card"
                      : ""
                }`}
              >
                <CardHeader className="space-y-3 pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                        {eyebrow}
                      </p>
                      <CardTitle className="text-2xl font-bold tracking-tight">
                        {displayTitle}
                      </CardTitle>
                    </div>
                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      <MockTierBadge isFree={exam.is_free} hasFullAccess={access.has_full_access} />
                    </div>
                  </div>

                  {/* Dynamic Status Pill Row */}
                  <div className="flex flex-wrap items-center gap-2">
                    {inProg && moduleStep !== null ? (
                      <Badge
                        variant="secondary"
                        className="gap-1 border border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300"
                      >
                        <Clock className="size-3" />
                        <span>{c.moduleProgress.replace("{current}", String(moduleStep))}</span>
                      </Badge>
                    ) : null}
                    {comp && comp.total_score !== null ? (
                      <Badge
                        variant="secondary"
                        className="gap-1 border border-emerald-500/30 bg-emerald-500/10 font-semibold text-emerald-700 dark:text-emerald-300"
                      >
                        <CheckCircle2 className="size-3" />
                        <span>{c.scoreLabel.replace("{score}", String(comp.total_score))}</span>
                      </Badge>
                    ) : null}
                  </div>

                  {exam.description ? (
                    <CardDescription className="line-clamp-2 text-xs leading-relaxed">
                      {exam.description}
                    </CardDescription>
                  ) : null}
                </CardHeader>

                <CardContent className="pb-3 pt-0">
                  <div className="flex items-center justify-between rounded-lg bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 font-medium text-foreground/85">
                      <Layers className="size-3.5 text-primary" />
                      {c.questionsAdministered
                        .replace("{rw}", String(exam.rwCount))
                        .replace("{math}", String(exam.mathCount))}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Award className="size-3.5 text-primary" />
                      400–1600
                    </span>
                  </div>
                </CardContent>

                <CardFooter className="border-t bg-muted/15 px-5 py-3.5">
                  {isLocked ? (
                    <StartMockButton
                      mockExamId={exam.id}
                      mockTitle={exam.title}
                      isFree={exam.is_free}
                      hasFullAccess={access.has_full_access}
                      label={c.unlockPro}
                      className="w-full"
                    />
                  ) : inProg ? (
                    <StartMockButton
                      mockExamId={exam.id}
                      mockTitle={exam.title}
                      isFree={exam.is_free}
                      hasFullAccess={access.has_full_access}
                      resumeAttemptId={inProg.id}
                      label={c.continue}
                      className="w-full"
                    />
                  ) : comp ? (
                    <div className="grid w-full grid-cols-2 gap-2">
                      <Button variant="outline" className="w-full gap-1.5" asChild>
                        <Link href={`/mock-tests/${comp.id}`}>
                          <FileCheck2 className="size-4" />
                          <span>{c.review}</span>
                        </Link>
                      </Button>
                      <StartMockButton
                        mockExamId={exam.id}
                        mockTitle={exam.title}
                        isFree={exam.is_free}
                        hasFullAccess={access.has_full_access}
                        forceNew
                        label={c.retake}
                        className="w-full"
                      />
                    </div>
                  ) : (
                    <StartMockButton
                      mockExamId={exam.id}
                      mockTitle={exam.title}
                      isFree={exam.is_free}
                      hasFullAccess={access.has_full_access}
                      label={c.start}
                      className="w-full"
                    />
                  )}
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}

      {/* Attempt History */}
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
                          : c.moduleProgress.replace(
                              "{current}",
                              String(getModuleStepNumber(attempt.current_module)),
                            )}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {new Date(attempt.started_at).toLocaleString()}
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
    </div>
  );
}
