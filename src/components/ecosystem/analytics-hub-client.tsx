"use client";

import * as React from "react";
import Link from "next/link";
import {
  Activity,
  Clock,
  Flame,
  Printer,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { ExamTrack } from "@/lib/questions";
import { ORBIS_CHART_COLORS } from "@/lib/theme/chart-colors";
import { formatDate } from "@/lib/format-date";

export interface DeepAnalyticsPayload {
  total_answered: number;
  total_correct: number;
  overall_accuracy: number;
  avg_time_sec: number;
  total_study_sec: number;
  streak_days: number;
  domains: { domain: string; total: number; correct: number; accuracy_pct: number }[];
  difficulties: { difficulty: string; total: number; correct: number; accuracy_pct: number }[];
  mocks: {
    id: string;
    title: string;
    section_1_score: number | null;
    section_2_score: number | null;
    overall_score: number | null;
    cefr_level?: string | null;
    completed_at: string;
  }[];
  study_30d: { date: string; minutes: number }[];
}

function formatHours(secs: number): string {
  const mins = Math.round(secs / 60);
  if (mins < 60) return `${mins}m`;
  return `${(mins / 60).toFixed(1)}h`;
}

export function AnalyticsHubClient({
  initialExam,
  dataByExam,
  predictorByExam,
  targetsByExam,
}: {
  initialExam: ExamTrack;
  dataByExam: Record<ExamTrack, DeepAnalyticsPayload>;
  predictorByExam: Record<ExamTrack, React.ReactNode>;
  targetsByExam: Record<ExamTrack, number>;
}) {
  const [exam, setExam] = React.useState<ExamTrack>(initialExam);
  const data = dataByExam[exam];
  const target = targetsByExam[exam];
  const latestMock = data.mocks.length > 0 ? data.mocks[data.mocks.length - 1] : null;
  const bestScore =
    data.mocks.length > 0
      ? Math.max(...data.mocks.map((m) => Number(m.overall_score ?? 0)))
      : null;

  const mockChartData = data.mocks.map((m, idx) => ({
    name: `Mock ${idx + 1}`,
    score: Number(m.overall_score ?? 0),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="outline" className="mb-2 uppercase">
            Performance Analytics
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight">Results &amp; Deep Analytics Hub</h1>
          <p className="mt-1 text-muted-foreground">
            Track score progression, domain accuracy, pacing speed, and 30-day study consistency.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(["sat", "ielts"] as ExamTrack[]).map((ex) => (
            <Button
              key={ex}
              type="button"
              size="sm"
              variant={exam === ex ? "default" : "outline"}
              onClick={() => setExam(ex)}
              className="uppercase"
            >
              {ex}
            </Button>
          ))}
          <Button asChild variant="outline" size="sm" className="gap-1.5">
            <Link href="/reports/progress">
              <Printer className="size-3.5" />
              Export PDF
            </Link>
          </Button>
        </div>
      </div>

      {predictorByExam[exam]}

      {/* KPI Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="pb-1">
            <CardDescription className="flex items-center gap-1.5">
              <Target className="size-3.5 text-[#0B1B34]" />
              Best / Latest Score
            </CardDescription>
            <CardTitle className="font-mono text-2xl">
              {bestScore ?? "—"} <span className="text-xs font-normal text-muted-foreground">/ {target}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            {latestMock ? `Latest: ${latestMock.overall_score ?? "—"}` : "No completed mocks yet"}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-1">
            <CardDescription className="flex items-center gap-1.5">
              <Activity className="size-3.5 text-[#15623B]" />
              Overall Accuracy
            </CardDescription>
            <CardTitle className="font-mono text-2xl">{data.overall_accuracy}%</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            {data.total_correct} / {data.total_answered} questions correct
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-1">
            <CardDescription className="flex items-center gap-1.5">
              <Clock className="size-3.5 text-[#8F7448]" />
              Total Study Time
            </CardDescription>
            <CardTitle className="font-mono text-2xl">{formatHours(data.total_study_sec)}</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">Active tracked focus</CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-1">
            <CardDescription className="flex items-center gap-1.5">
              <Zap className="size-3.5 text-amber-500" />
              Avg Pace
            </CardDescription>
            <CardTitle className="font-mono text-2xl">{data.avg_time_sec}s</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">Seconds per question</CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-1">
            <CardDescription className="flex items-center gap-1.5">
              <Flame className="size-3.5 text-orange-500" />
              Current Streak
            </CardDescription>
            <CardTitle className="font-mono text-2xl">{data.streak_days}d</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">Consecutive active days</CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <TrendingUp className="size-4 text-[#8F7448]" />
              Score Progression
            </CardTitle>
            <CardDescription>Completed mocks vs. target ({target})</CardDescription>
          </CardHeader>
          <CardContent className="h-[280px] w-full min-w-0 sm:h-[300px]">
            {mockChartData.length === 0 ? (
              <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                Complete a mock exam to see your score curve.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={ORBIS_CHART_COLORS.grid} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: ORBIS_CHART_COLORS.axis }} />
                  <YAxis tick={{ fontSize: 11, fill: ORBIS_CHART_COLORS.axis }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: ORBIS_CHART_COLORS.tooltipBg,
                      borderColor: ORBIS_CHART_COLORS.tooltipBorder,
                      borderRadius: "0.75rem",
                    }}
                  />
                  <ReferenceLine y={target} stroke={ORBIS_CHART_COLORS.gold} strokeDasharray="4 4" />
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke={ORBIS_CHART_COLORS.navy}
                    fill={ORBIS_CHART_COLORS.navy}
                    fillOpacity={0.14}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <CardTitle className="text-lg">30-Day Study Consistency</CardTitle>
            <CardDescription>Daily active minutes studied</CardDescription>
          </CardHeader>
          <CardContent className="h-[280px] w-full min-w-0 sm:h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.study_30d}>
                <CartesianGrid strokeDasharray="3 3" stroke={ORBIS_CHART_COLORS.grid} />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: ORBIS_CHART_COLORS.axis }} interval={4} />
                <YAxis tick={{ fontSize: 11, fill: ORBIS_CHART_COLORS.axis }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: ORBIS_CHART_COLORS.tooltipBg,
                    borderColor: ORBIS_CHART_COLORS.tooltipBorder,
                    borderRadius: "0.75rem",
                  }}
                />
                <Bar dataKey="minutes" fill={ORBIS_CHART_COLORS.navy} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <CardTitle className="text-lg">Domain &amp; Skill Mastery</CardTitle>
            <CardDescription>Click any domain to launch a targeted weakness drill</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.domains.length === 0 ? (
              <p className="py-12 text-center text-sm text-muted-foreground">
                Answer practice questions to unlock domain mastery breakdown.
              </p>
            ) : (
              data.domains.map((d) => {
                const color =
                  d.accuracy_pct >= 80
                    ? "bg-[#15623B]"
                    : d.accuracy_pct >= 55
                      ? "bg-[#92560E]"
                      : "bg-[#9B2226]";
                return (
                  <div key={d.domain} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium">{d.domain}</span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-muted-foreground">
                          {d.correct}/{d.total} ({d.accuracy_pct}%)
                        </span>
                        <Link
                          href="/practice/weakness-drill"
                          className="font-medium text-primary hover:underline"
                        >
                          Drill →
                        </Link>
                      </div>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                      <div className={`h-full ${color}`} style={{ width: `${d.accuracy_pct}%` }} />
                    </div>
                  </div>
                );
              })
            )}
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <CardTitle className="text-lg">Difficulty Breakdown</CardTitle>
            <CardDescription>Accuracy across Easy, Medium, and Hard items</CardDescription>
          </CardHeader>
          <CardContent className="h-[280px] w-full min-w-0 sm:h-[300px]">
            {data.difficulties.length === 0 ? (
              <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                No question attempts recorded yet.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.difficulties}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="difficulty" tick={{ fontSize: 12 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="accuracy_pct" radius={[6, 6, 0, 0]}>
                    {data.difficulties.map((entry) => (
                      <Cell
                        key={entry.difficulty}
                        fill={
                          entry.accuracy_pct >= 80
                            ? ORBIS_CHART_COLORS.emerald
                            : entry.accuracy_pct >= 55
                              ? ORBIS_CHART_COLORS.ochre
                              : ORBIS_CHART_COLORS.crimson
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Exam Results Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Completed Mock Exam History</CardTitle>
        </CardHeader>
        <CardContent>
          {data.mocks.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No completed mocks for {exam.toUpperCase()} yet.
            </p>
          ) : (
            <div className="w-full overflow-x-auto rounded-xl border border-[#E2E8F0]">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F1F4F8]/50 text-xs uppercase text-muted-foreground">
                    <th className="px-4 py-3">Exam</th>
                    <th className="px-4 py-3 whitespace-nowrap">Date</th>
                    <th className="px-4 py-3 whitespace-nowrap">{exam === "sat" ? "R&W" : "Listening"}</th>
                    <th className="px-4 py-3 whitespace-nowrap">{exam === "sat" ? "Math" : "Reading"}</th>
                    <th className="px-4 py-3 whitespace-nowrap">Overall</th>
                    <th className="px-4 py-3 text-right whitespace-nowrap">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {[...data.mocks].reverse().map((m) => (
                    <tr key={m.id} className="border-b border-[#E2E8F0]/70 last:border-0">
                      <td className="px-4 py-3 font-medium">{m.title}</td>
                      <td className="px-4 py-3 text-xs whitespace-nowrap text-muted-foreground">
                        {formatDate(m.completed_at)}
                      </td>
                      <td className="px-4 py-3 font-mono whitespace-nowrap">{m.section_1_score ?? "—"}</td>
                      <td className="px-4 py-3 font-mono whitespace-nowrap">{m.section_2_score ?? "—"}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <Badge variant="secondary" className="font-mono">
                          {m.overall_score ?? "—"}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <Button asChild size="xs" variant="outline">
                          <Link href={exam === "sat" ? `/mock-tests/${m.id}` : `/${exam}/mock-tests/${m.id}`}>
                            Review
                          </Link>
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
