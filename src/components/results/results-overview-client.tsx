"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ExamTrack } from "@/lib/questions";
import { cn } from "@/lib/utils";

export interface DomainStatBar {
  label: string;
  pct: number;
  correct: number;
  total: number;
}

export interface TrackOverviewData {
  examType: ExamTrack;
  estimatedScoreLabel: string;
  row1: {
    sectionLabel: string;
    scoreDisplay: string;
    ringPct: number;
    color: string;
    domains: DomainStatBar[];
  };
  row2: {
    sectionLabel: string;
    scoreDisplay: string;
    ringPct: number;
    color: string;
    domains: DomainStatBar[];
  };
}

export interface CompletedMockReviewCard {
  attemptId: string;
  examType: ExamTrack;
  title: string;
  completedAt: string | null;
  scoreBadge: string;
  reviewHref: string;
  modules: {
    label: string;
    missedNumbers: number[];
  }[];
}

function formatRelativeCompleted(iso: string | null): string {
  if (!iso) return "COMPLETED";
  const diffMs = Date.now() - new Date(iso).getTime();
  const days = Math.max(0, Math.floor(diffMs / 86_400_000));
  if (days === 0) return "COMPLETED: TODAY";
  if (days === 1) return "COMPLETED: 1D AGO";
  return `COMPLETED: ${days}D AGO`;
}

function DonutRing({
  pct,
  color,
  centerText,
}: {
  pct: number;
  color: string;
  centerText: string;
}) {
  const clamped = Math.min(100, Math.max(0, pct));
  const radius = 38;
  const circ = 2 * Math.PI * radius;
  const dashOffset = circ - (clamped / 100) * circ;

  return (
    <div className="relative flex size-24 shrink-0 items-center justify-center">
      <svg viewBox="0 0 96 96" className="size-24 -rotate-90">
        <circle
          cx="48"
          cy="48"
          r={radius}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="8"
        />
        <circle
          cx="48"
          cy="48"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <span className=" absolute text-lg font-bold text-[#0B1B34]">
        {centerText}
      </span>
    </div>
  );
}

export function ResultsOverviewClient({
  activeExam,
  overviews,
  mocks,
}: {
  activeExam: ExamTrack;
  overviews: Record<ExamTrack, TrackOverviewData>;
  mocks: CompletedMockReviewCard[];
}) {
  const [selectedTrack, setSelectedTrack] = React.useState<ExamTrack>(activeExam);
  const [reviewFilter, setReviewFilter] = React.useState<"all" | ExamTrack>("all");

  const currentOverview = overviews[selectedTrack];
  const filteredMocks =
    reviewFilter === "all" ? mocks : mocks.filter((m) => m.examType === reviewFilter);

  const firstMockHref =
    selectedTrack === "sat"
      ? "/mock-tests"
      : selectedTrack === "ielts"
        ? "/ielts/mock-tests"
        : "/multilevel/mock-tests";

  return (
    <div className="space-y-8">
      {/* Top Score Overview Card */}
      <Card className="orbis-card p-2 sm:p-4">
        <CardHeader className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-5">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-3">
              <CardTitle className=" text-2xl font-semibold text-[#0B1B34] sm:text-3xl">
                Score Overview
              </CardTitle>
              <div className="inline-flex rounded-full border border-[#E2E8F0] bg-[#F1F4F8] p-0.5 text-xs">
                {(["sat", "ielts", "multilevel"] as const).map((tr) => (
                  <button
                    key={tr}
                    type="button"
                    onClick={() => setSelectedTrack(tr)}
                    className={cn(
                      "rounded-full px-3 py-1 font-semibold uppercase transition",
                      selectedTrack === tr
                        ? "bg-[#0B1B34] text-[#FFFFFF]"
                        : "text-[#475569] hover:text-[#0B1B34]",
                    )}
                  >
                    {tr}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-sm text-[#475569]">
              Total Estimated Score:{" "}
              <strong className=" text-2xl font-bold text-[#0B1B34]">
                {currentOverview.estimatedScoreLabel}
              </strong>
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            asChild
            className="gap-1.5 rounded-full border-[#0B1B34] px-4 text-xs font-semibold text-[#0B1B34] hover:bg-[#0B1B34] hover:text-[#FFFFFF]"
          >
            <Link href="/reports/progress">
              <Download className="size-3.5" />
              <span>Export Score Report</span>
            </Link>
          </Button>
        </CardHeader>

        <CardContent className="space-y-8 pt-6">
          {[currentOverview.row1, currentOverview.row2].map((row, rIdx) => (
            <div
              key={row.sectionLabel}
              className={cn(
                "grid grid-cols-1 items-center gap-6 lg:grid-cols-[200px_1fr]",
                rIdx === 1 && "border-t border-[#E2E8F0]/70 pt-6",
              )}
            >
              <div className="flex items-center gap-4">
                <DonutRing
                  pct={row.ringPct}
                  color={row.color}
                  centerText={row.scoreDisplay}
                />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#64748B]">
                    {row.sectionLabel}
                  </p>
                  <p className=" text-xl font-bold text-[#0B1B34]">
                    {row.scoreDisplay}
                  </p>
                </div>
              </div>

              <div className="grid min-w-0 grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
                {row.domains.map((dom) => (
                  <div key={dom.label} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="truncate font-medium text-[#0A1220]">{dom.label}</span>
                      <span className="font-mono font-semibold text-[#0B1B34]">
                        {dom.pct}%
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#F1F4F8]">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${dom.pct}%`, backgroundColor: row.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Bottom PRACTICE REVIEW Grid */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[#475569]">
            PRACTICE REVIEW
          </h2>
          <div className="inline-flex rounded-full border border-[#E2E8F0] bg-[#F1F4F8] p-0.5 text-xs">
            {(["all", "sat", "ielts", "multilevel"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setReviewFilter(f)}
                className={cn(
                  "rounded-full px-3 py-1 font-semibold uppercase transition",
                  reviewFilter === f
                    ? "bg-[#0B1B34] text-[#FFFFFF]"
                    : "text-[#475569] hover:text-[#0B1B34]",
                )}
              >
                {f === "all" ? "All" : f}
              </button>
            ))}
          </div>
        </div>

        {filteredMocks.length === 0 ? (
          <Card className="orbis-card">
            <CardContent className="flex flex-col items-center justify-center gap-3 py-14 text-center">
              <p className=" text-xl font-semibold text-[#0B1B34]">
                No completed mock exams yet
              </p>
              <p className="max-w-md text-sm text-[#475569]">
                Complete a full-length mock exam to unlock missed-question badges per module and track your estimated score.
              </p>
              <Button asChild className="mt-2 gap-1.5 rounded-full bg-[#0B1B34] text-[#FFFFFF]">
                <Link href={firstMockHref}>
                  <span>Take Your First Free Mock</span>
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredMocks.map((card) => (
              <Card key={card.attemptId} className="orbis-card flex h-full flex-col justify-between">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#64748B]">
                      {formatRelativeCompleted(card.completedAt)}
                    </span>
                    <Badge
                      variant="outline"
                      className="border-[#CBD5E1] bg-[#EEF2F7] font-mono text-[11px] font-semibold text-[#0B1B34]"
                    >
                      {card.scoreBadge}
                    </Badge>
                  </div>
                  <CardTitle className=" mt-1 text-lg font-semibold text-[#0B1B34]">
                    {card.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    {card.modules.map((mod) => {
                      const shown = mod.missedNumbers.slice(0, 4);
                      const overflow = mod.missedNumbers.length - shown.length;
                      return (
                        <div
                          key={mod.label}
                          className="flex items-center justify-between gap-2 text-xs"
                        >
                          <span className="truncate font-medium text-[#475569]">
                            {mod.label}
                          </span>
                          <div className="flex shrink-0 items-center gap-1">
                            {mod.missedNumbers.length === 0 ? (
                              <span className="rounded-full border border-[#15623B]/30 bg-[#EDF7F1] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#15623B]">
                                100%
                              </span>
                            ) : (
                              <>
                                {shown.map((num) => (
                                  <Link
                                    key={num}
                                    href={card.reviewHref}
                                    className="inline-flex size-6 items-center justify-center rounded-full border border-[#9B2226]/30 bg-[#FDF0F0] font-mono text-[10px] font-bold text-[#9B2226] transition hover:bg-[#9B2226] hover:text-white"
                                  >
                                    {num}
                                  </Link>
                                ))}
                                {overflow > 0 && (
                                  <span className="inline-flex h-6 items-center rounded-full bg-[#F1F4F8] px-1.5 font-mono text-[10px] font-semibold text-[#475569]">
                                    +{overflow}
                                  </span>
                                )}
                              </>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <Button
                    asChild
                    className="w-full rounded-xl bg-[#0B1B34] text-xs font-semibold text-[#FFFFFF] hover:bg-[#13294B]"
                  >
                    <Link href={card.reviewHref}>Review</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
