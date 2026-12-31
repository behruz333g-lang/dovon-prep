"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Logo } from "@/components/brand/logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useI18n } from "@/lib/i18n/provider";
import type { StudentProgressReportData } from "@/lib/reports/progress-report-data";
import { ORBIS_CHART_COLORS } from "@/lib/theme/chart-colors";
import { formatDate } from "@/lib/format-date";

export function ProgressReportClient({
  report,
  backHref,
}: {
  report: StudentProgressReportData;
  backHref: string;
}) {
  const { t } = useI18n();
  const rp = t.portal.ecosystem.report;
  const generatedDate = formatDate(new Date());

  return (
    <div className="space-y-6">
      {/* Screen-only action bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <Button type="button" variant="outline" size="sm" asChild className="gap-1.5">
          <Link href={backHref}>
            <ArrowLeft className="size-4" />
            <span>{t.portal.common.back}</span>
          </Link>
        </Button>

        <Button type="button" onClick={() => window.print()} className="gap-2">
          <Printer className="size-4" />
          <span>{rp.downloadPdf}</span>
        </Button>
      </div>

      {/* Report Header */}
      <Card className="print-card overflow-hidden border-[#E2E8F0]">
        <div className="h-2 w-full bg-[#0B1B34]" />
        <div className="h-0.5 w-full bg-[#8F7448]" />
        <CardContent className="flex flex-wrap items-center justify-between gap-4 pt-6">
          <div className="space-y-2">
            <Logo />
            <h1 className="orbis-serif text-2xl font-bold tracking-wide text-[#0B1B34] uppercase">
              {rp.title}
            </h1>
            <p className="text-xs text-muted-foreground">
              {rp.generatedOn.replace("{date}", generatedDate)}
              {report.className ? ` · ${report.className}` : ""}
            </p>
          </div>
          <div className="space-y-1 text-right">
            <p className="text-sm font-semibold text-[#0B1B34]">
              {rp.studentLabel}: {report.studentName}
            </p>
            {report.username && (
              <p className="text-xs text-muted-foreground">@{report.username}</p>
            )}
            <Badge
              variant="outline"
              className="border-[#CBD5E1] bg-[#EEF2F7] font-semibold uppercase text-[#0B1B34]"
            >
              {rp.examTrackLabel}: {report.examType}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="print-card">
          <CardHeader className="pb-2">
            <CardDescription>{rp.targetVsBest}</CardDescription>
            <CardTitle className="font-mono text-2xl">{report.bestScoreDisplay}</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Target: {report.targetDisplay}
          </CardContent>
        </Card>

        <Card className="print-card">
          <CardHeader className="pb-2">
            <CardDescription>{rp.streakXp}</CardDescription>
            <CardTitle className="font-mono text-2xl">
              {report.streakDays}d · {report.xp} XP
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Daily activity
          </CardContent>
        </Card>

        <Card className="print-card">
          <CardHeader className="pb-2">
            <CardDescription>{rp.homeworkSummary}</CardDescription>
            <CardTitle className="font-mono text-2xl">
              {report.completedHomeworkCount} / {report.totalHomeworkCount}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            {report.avgHomeworkPercent !== null
              ? `Avg score: ${report.avgHomeworkPercent}%`
              : "No graded homework yet"}
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="print-card min-w-0">
          <CardHeader>
            <CardTitle className="text-base">{rp.scoreTrend}</CardTitle>
          </CardHeader>
          <CardContent className="h-[260px] w-full min-w-0">
            {report.scoreTrend.length === 0 ? (
              <p className="py-12 text-center text-sm text-muted-foreground">
                {t.portal.common.noData}
              </p>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={report.scoreTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke={ORBIS_CHART_COLORS.grid} />
                  <XAxis dataKey="label" tick={{ fontSize: 11, fill: ORBIS_CHART_COLORS.axis }} />
                  <YAxis tick={{ fontSize: 11, fill: ORBIS_CHART_COLORS.axis }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: ORBIS_CHART_COLORS.tooltipBg,
                      borderColor: ORBIS_CHART_COLORS.tooltipBorder,
                      borderRadius: "0.75rem",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke={ORBIS_CHART_COLORS.navy}
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: ORBIS_CHART_COLORS.gold }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card className="print-card min-w-0">
          <CardHeader>
            <CardTitle className="text-base">{rp.domainAccuracy}</CardTitle>
          </CardHeader>
          <CardContent className="h-[260px] w-full min-w-0">
            {report.domainAccuracy.length === 0 ? (
              <p className="py-12 text-center text-sm text-muted-foreground">
                {t.portal.common.noData}
              </p>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={report.domainAccuracy}>
                  <CartesianGrid strokeDasharray="3 3" stroke={ORBIS_CHART_COLORS.grid} />
                  <XAxis dataKey="name" tick={{ fontSize: 10, fill: ORBIS_CHART_COLORS.axis }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: ORBIS_CHART_COLORS.axis }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: ORBIS_CHART_COLORS.tooltipBg,
                      borderColor: ORBIS_CHART_COLORS.tooltipBorder,
                      borderRadius: "0.75rem",
                    }}
                  />
                  <Bar dataKey="accuracy" fill={ORBIS_CHART_COLORS.navy} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Top 3 Focus Areas */}
      <Card className="print-card">
        <CardHeader>
          <CardTitle className="text-base">{rp.focusAreas}</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3">
          {report.focusAreas.map((topic, idx) => (
            <div key={idx} className="rounded-xl border bg-muted/25 p-3.5 text-sm">
              <p className="text-xs uppercase text-muted-foreground">{topic.domain}</p>
              <p className="mt-0.5 font-semibold">{topic.skill}</p>
              <p className="mt-2 font-mono text-sm">
                {topic.accuracy_pct !== null
                  ? `${topic.accuracy_pct}% (${topic.correct_count}/${topic.total_attempts})`
                  : "Unattempted"}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Recent Mock Tests Table */}
      <Card className="print-card">
        <CardHeader>
          <CardTitle className="text-base">{rp.recentMocks}</CardTitle>
        </CardHeader>
        <CardContent>
          {report.recentMocks.length === 0 ? (
            <p className="py-4 text-sm text-muted-foreground">{t.portal.common.noData}</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mock Exam</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>Breakdown</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {report.recentMocks.map((m) => (
                  <TableRow key={m.id}>
                    <TableCell className="font-medium">{m.title}</TableCell>
                    <TableCell className="font-mono font-semibold">{m.scoreDisplay}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{m.subScores}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {m.completedAt ? formatDate(m.completedAt) : "—"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
