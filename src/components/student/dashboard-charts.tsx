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
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Score Trend</CardTitle>
          <CardDescription>Digital test total scores over time (400–1600)</CardDescription>
        </CardHeader>
        <CardContent className="h-64">
          {scoreTrend.length === 0 ? (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              Complete a digital test to view your score trend.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={scoreTrend} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                <YAxis domain={[400, 1600]} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="total"
                  name="Total"
                  stroke="var(--chart-1)"
                  strokeWidth={2.5}
                  dot={{ r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="rw"
                  name="R&W"
                  stroke="var(--chart-2)"
                  strokeWidth={1.5}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="math"
                  name="Math"
                  stroke="var(--chart-3)"
                  strokeWidth={1.5}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Domain Accuracy</CardTitle>
          <CardDescription>Percentage correct across answered SAT domains</CardDescription>
        </CardHeader>
        <CardContent className="h-64">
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
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12 }} unit="%" />
                <YAxis
                  dataKey="domain"
                  type="category"
                  width={135}
                  tick={{ fontSize: 11 }}
                />
                <Tooltip formatter={(v) => [`${v}%`, "Accuracy"]} />
                <Bar dataKey="accuracy" fill="var(--chart-1)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
