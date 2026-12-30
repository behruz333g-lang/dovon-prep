"use client";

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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ORBIS_CHART_COLORS } from "@/lib/theme/chart-colors";

export interface ScoreTrendPoint {
  label: string;
  total: number;
  rw: number;
  math: number;
}

export interface DomainAccuracyPoint {
  domain: string;
  accuracy: number;
  total: number;
}

export function DashboardCharts({
  scoreTrend,
  domainAccuracy,
}: {
  scoreTrend: ScoreTrendPoint[];
  domainAccuracy: DomainAccuracyPoint[];
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="min-w-0">
        <CardHeader>
          <CardTitle className="text-lg">Score Trend</CardTitle>
          <CardDescription>Digital test total scores over time (400–1600)</CardDescription>
        </CardHeader>
        <CardContent className="h-[280px] w-full min-w-0">
          {scoreTrend.length === 0 ? (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              Complete a digital test to view your score trend.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={scoreTrend} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={ORBIS_CHART_COLORS.grid} />
                <XAxis dataKey="label" tick={{ fontSize: 12, fill: ORBIS_CHART_COLORS.axis }} />
                <YAxis domain={[400, 1600]} tick={{ fontSize: 12, fill: ORBIS_CHART_COLORS.axis }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: ORBIS_CHART_COLORS.tooltipBg,
                    borderColor: ORBIS_CHART_COLORS.tooltipBorder,
                    borderRadius: "0.75rem",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="total"
                  name="Total"
                  stroke={ORBIS_CHART_COLORS.navy}
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: ORBIS_CHART_COLORS.navy }}
                />
                <Line
                  type="monotone"
                  dataKey="rw"
                  name="R&W"
                  stroke={ORBIS_CHART_COLORS.gold}
                  strokeWidth={1.75}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="math"
                  name="Math"
                  stroke={ORBIS_CHART_COLORS.slateBlue}
                  strokeWidth={1.75}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      <Card className="min-w-0">
        <CardHeader>
          <CardTitle className="text-lg">Domain Accuracy</CardTitle>
          <CardDescription>Percentage correct across answered SAT domains</CardDescription>
        </CardHeader>
        <CardContent className="h-[280px] w-full min-w-0">
          {domainAccuracy.length === 0 ? (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              Answer practice questions to see domain accuracy.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={domainAccuracy}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 8, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke={ORBIS_CHART_COLORS.grid} />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12, fill: ORBIS_CHART_COLORS.axis }} unit="%" />
                <YAxis
                  dataKey="domain"
                  type="category"
                  width={135}
                  tick={{ fontSize: 11, fill: ORBIS_CHART_COLORS.axis }}
                />
                <Tooltip
                  formatter={(v) => [`${v}%`, "Accuracy"]}
                  contentStyle={{
                    backgroundColor: ORBIS_CHART_COLORS.tooltipBg,
                    borderColor: ORBIS_CHART_COLORS.tooltipBorder,
                    borderRadius: "0.75rem",
                  }}
                />
                <Bar dataKey="accuracy" fill={ORBIS_CHART_COLORS.navy} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
