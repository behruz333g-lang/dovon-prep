"use client";

import * as React from "react";
import Link from "next/link";
import { Award, CheckCircle2, Clock, FileCheck2, Headphones, BookOpen, Lock, Sparkles } from "lucide-react";
import { StartMultiMockButton } from "@/components/exam/multi-mock-engine";
import { AccessStatusBanner, MockTierBadge, UpgradeModal } from "@/components/paywall/upgrade-modal";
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
import { Progress } from "@/components/ui/progress";
import type { StudentAccessStatus } from "@/lib/access/types";

export interface CatalogMultiMock {
  id: string;
  title: string;
  description: string;
  sort_order: number;
  is_free: boolean;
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
  cefr_level: string | null;
  started_at: string;
  completed_at: string | null;
}

type FilterTab = "all" | "free" | "pro" | "new" | "in_progress" | "completed";

export function MultiMockCatalog({
  examType,
  mocks,
  attempts,
  access,
}: {
  examType: "ielts" | "multilevel";
  mocks: CatalogMultiMock[];
  attempts: CatalogMultiAttempt[];
  access: StudentAccessStatus;
}) {
  const [filter, setFilter] = React.useState<FilterTab>("all");
  const [upgradeOpen, setUpgradeOpen] = React.useState(false);

  const isIelts = examType === "ielts";

  const { inProgressByMock, completedByMock } = React.useMemo(() => {
    const inProg = new Map<string, CatalogMultiAttempt>();
    const comp = new Map<string, CatalogMultiAttempt>();
    for (const a of attempts) {
      if (a.status === "in_progress" && !inProg.has(a.mock_id)) {
        inProg.set(a.mock_id, a);
      } else if (a.status === "completed" && !comp.has(a.mock_id)) {
        comp.set(a.mock_id, a);
      }
    }
    return { inProgressByMock: inProg, completedByMock: comp };
  }, [attempts]);

  const counts = React.useMemo(() => {
    let freeCount = 0;
    let proCount = 0;
    let newCount = 0;
    let inProgCount = 0;
    let compCount = 0;
    for (const m of mocks) {
      if (m.is_free) freeCount++;
      else proCount++;
      const hasInProg = inProgressByMock.has(m.id);
      const hasComp = completedByMock.has(m.id);
      if (hasInProg) inProgCount++;
      if (hasComp) compCount++;
      if (!hasInProg && !hasComp) newCount++;
    }
    return {
      all: mocks.length,
      free: freeCount,
      pro: proCount,
      new: newCount,
      in_progress: inProgCount,
      completed: compCount,
    };
  }, [mocks, inProgressByMock, completedByMock]);

  const filtered = React.useMemo(() => {
    return mocks.filter((m) => {
      if (filter === "free") return m.is_free;
      if (filter === "pro") return !m.is_free;
      if (filter === "in_progress") return inProgressByMock.has(m.id);
      if (filter === "completed") return completedByMock.has(m.id);
      if (filter === "new") return !inProgressByMock.has(m.id) && !completedByMock.has(m.id);
      return true;
    });
  }, [mocks, filter, inProgressByMock, completedByMock]);

  const completedPct =
    mocks.length > 0 ? Math.round((counts.completed / mocks.length) * 100) : 0;

  const tabs: { key: FilterTab; label: string; count: number }[] = [
    { key: "all", label: "All Papers", count: counts.all },
    { key: "free", label: "Free (#1–#10)", count: counts.free },
    { key: "pro", label: "Pro (#11–#30)", count: counts.pro },
    { key: "new", label: "New Tests", count: counts.new },
    { key: "in_progress", label: "In Progress", count: counts.in_progress },
    { key: "completed", label: "Completed", count: counts.completed },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Badge variant="outline" className="mb-2 uppercase">
            {isIelts ? "IELTS Academic Mock Exams" : "Multilevel CEFR Mock Exams"}
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight">
            {isIelts ? "30 Full-Length IELTS Academic Mocks" : "30 Full-Length Multilevel (CEFR) Mocks"}
          </h1>
          <p className="mt-1 max-w-2xl text-muted-foreground">
            {isIelts
              ? "30 computer-delivered IELTS Academic papers (#1–#10 Free, #11–#30 Pro) with 40 Listening + 40 Reading questions, Writing Task 1 & 2, Speaking Parts 1–3, and instant Band 1.0–9.0 scoring."
              : "30 official BBA/DTM Multilevel CEFR papers (#1–#10 Free, #11–#30 Pro) with 35 Listening (Parts 1–6) + 35 Reading (Parts 1–5), Writing (1.1, 1.2 & 2), Speaking (4 Parts), and 0–75 B1–C1 scoring."}
          </p>
        </div>

        <Card className="w-full lg:w-72">
          <CardContent className="space-y-2 py-4">
            <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
              <span>Completion Progress</span>
              <span className="font-mono font-semibold text-foreground">
                {counts.completed} / {counts.all}
              </span>
            </div>
            <Progress value={completedPct} className="h-2" />
          </CardContent>
        </Card>
      </div>

      <AccessStatusBanner access={access} />

      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <Button
            key={tab.key}
            type="button"
            size="sm"
            variant={filter === tab.key ? "default" : "outline"}
            onClick={() => setFilter(tab.key)}
            className="gap-1.5"
          >
            <span>{tab.label}</span>
            <Badge
              variant={filter === tab.key ? "secondary" : "outline"}
              className="px-1.5 py-0 text-[11px]"
            >
              {tab.count}
            </Badge>
          </Button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="font-medium">No mock tests match this filter</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Switch filter tabs above to view all available mock tests.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((mk) => {
            const inProg = inProgressByMock.get(mk.id);
            const comp = completedByMock.get(mk.id);
            const locked = !mk.is_free && !access.has_full_access;

            return (
              <Card key={mk.id} className="flex h-full flex-col justify-between">
                <CardHeader className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <MockTierBadge isFree={mk.is_free} hasFullAccess={access.has_full_access} />
                    {comp ? (
                      <Badge className="gap-1 bg-emerald-600 text-white hover:bg-emerald-600">
                        <Award className="size-3" />
                        {isIelts
                          ? `Band ${comp.overall_score ?? "—"}`
                          : `${comp.overall_score ?? "—"} (${comp.cefr_level ?? "—"})`}
                      </Badge>
                    ) : inProg ? (
                      <Badge variant="secondary" className="gap-1">
                        <Clock className="size-3" />
                        In Progress
                      </Badge>
                    ) : null}
                  </div>
                  <CardTitle className="text-lg">{mk.title}</CardTitle>
                  <CardDescription className="line-clamp-2 text-xs">
                    {mk.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-1.5 text-xs">
                    <Badge variant="outline" className="gap-1">
                      <Headphones className="size-3" />
                      L: {mk.listeningCount} Qs
                    </Badge>
                    <Badge variant="outline" className="gap-1">
                      <BookOpen className="size-3" />
                      R: {mk.readingCount} Qs
                    </Badge>
                    {mk.writingCount > 0 && (
                      <Badge variant="outline">W: {mk.writingCount}</Badge>
                    )}
                    {mk.speakingCount > 0 && (
                      <Badge variant="outline">S: {mk.speakingCount}</Badge>
                    )}
                  </div>
                </CardContent>

                <CardFooter className="flex flex-wrap items-center justify-between gap-2 border-t pt-4">
                  {locked ? (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="w-full gap-1.5"
                      onClick={() => setUpgradeOpen(true)}
                    >
                      <Lock className="size-3.5" />
                      <span>Unlock Pro Mock</span>
                    </Button>
                  ) : (
                    <div className="flex w-full flex-wrap items-center justify-end gap-2">
                      {comp && (
                        <Button asChild variant="outline" size="sm">
                          <Link href={`/${examType}/mock-tests/${comp.id}`}>
                            <FileCheck2 className="mr-1.5 size-3.5" />
                            Review
                          </Link>
                        </Button>
                      )}
                      <StartMultiMockButton
                        mockId={mk.id}
                        mockTitle={mk.title}
                        examType={examType}
                        isFree={mk.is_free}
                        hasFullAccess={access.has_full_access}
                        hasInProgress={Boolean(inProg)}
                      />
                    </div>
                  )}
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}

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
                    Completed {att.completed_at ? new Date(att.completed_at).toLocaleString() : ""}
                  </span>
                  <Badge className="gap-1">
                    <Sparkles className="size-3" />
                    {isIelts
                      ? `Band ${att.overall_score ?? "—"} (${att.cefr_level ?? "—"})`
                      : `Overall ${att.overall_score ?? "—"} (${att.cefr_level ?? "—"})`}
                  </Badge>
                </Link>
              ))}
          </CardContent>
        </Card>
      )}

      <UpgradeModal
        open={upgradeOpen}
        onOpenChange={setUpgradeOpen}
      />
    </div>
  );
}
