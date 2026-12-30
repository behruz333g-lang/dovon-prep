"use client";

import * as React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ORBIS_CHART_COLORS } from "@/lib/theme/chart-colors";

export function ExamDashboardCharts({
  examType,
  skillPoints,
}: {
  examType: "ielts" | "multilevel";
  skillPoints: { skill: string; score: number; accuracy: number }[];
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="min-w-0">
        <CardHeader>
          <CardTitle className="text-base">
            {examType === "ielts" ? "4-Skill Band Profile" : "4-Skill CEFR Radar (0–75)"}
          </CardTitle>
          <CardDescription>
            {examType === "ielts"
              ? "Estimated band across Listening, Reading, Writing, and Speaking"
              : "Estimated points across Listening, Reading, Writing, and Speaking"}
          </CardDescription>
        </CardHeader>
        <CardContent className="h-[280px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={skillPoints}>
              <PolarGrid stroke={ORBIS_CHART_COLORS.grid} />
              <PolarAngleAxis dataKey="skill" tick={{ fontSize: 12, fill: ORBIS_CHART_COLORS.axis }} />
              <Radar
                name={examType === "ielts" ? "Band" : "Score"}
                dataKey="score"
                stroke={ORBIS_CHART_COLORS.navy}
                fill={ORBIS_CHART_COLORS.gold}
                fillOpacity={0.35}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: ORBIS_CHART_COLORS.tooltipBg,
                  borderColor: ORBIS_CHART_COLORS.tooltipBorder,
                  borderRadius: "0.75rem",
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="min-w-0">
        <CardHeader>
          <CardTitle className="text-base">Objective Skill Accuracy (%)</CardTitle>
          <CardDescription>Listening and Reading accuracy from completed practice</CardDescription>
        </CardHeader>
        <CardContent className="h-[280px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={skillPoints.filter((s) => s.skill === "Listening" || s.skill === "Reading")}>
              <CartesianGrid strokeDasharray="3 3" stroke={ORBIS_CHART_COLORS.grid} />
              <XAxis dataKey="skill" tick={{ fontSize: 12, fill: ORBIS_CHART_COLORS.axis }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: ORBIS_CHART_COLORS.axis }} />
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
        </CardContent>
      </Card>
    </div>
  );
}
