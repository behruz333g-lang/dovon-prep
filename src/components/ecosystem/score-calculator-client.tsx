"use client";

import * as React from "react";
import { Calculator, Gauge } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { useI18n } from "@/lib/i18n/provider";
import {
  calculateSectionScore,
  calculateTotalSatScore,
  determineModule2Route,
  type ModuleRoute,
} from "@/lib/scoring/sat-scoring";

function estimateSatPercentile(score: number): number {
  if (score >= 1560) return 99;
  if (score >= 1500) return 98;
  if (score >= 1450) return 96;
  if (score >= 1400) return 93;
  if (score >= 1350) return 90;
  if (score >= 1300) return 86;
  if (score >= 1250) return 81;
  if (score >= 1200) return 76;
  if (score >= 1150) return 69;
  if (score >= 1100) return 61;
  if (score >= 1050) return 53;
  if (score >= 1000) return 44;
  if (score >= 900) return 28;
  if (score >= 800) return 15;
  return 7;
}

function clampInt(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.min(max, Math.max(min, Math.round(val)));
}

interface ScoreCalculatorClientProps {
  satTarget: number;
}

export function ScoreCalculatorClient({
  satTarget,
}: ScoreCalculatorClientProps) {
  const { t } = useI18n();
  const c = t.portal.ecosystem.calculator;

  // SAT state
  const [rwM1, setRwM1] = React.useState(20);
  const [rwM2, setRwM2] = React.useState(20);
  const [rwRouteOverride, setRwRouteOverride] = React.useState<"auto" | ModuleRoute>("auto");
  const [mathM1, setMathM1] = React.useState(17);
  const [mathM2, setMathM2] = React.useState(17);
  const [mathRouteOverride, setMathRouteOverride] = React.useState<"auto" | ModuleRoute>("auto");

  const rwAutoRoute = determineModule2Route(rwM1, 27);
  const mathAutoRoute = determineModule2Route(mathM1, 22);
  const rwRoute = rwRouteOverride === "auto" ? rwAutoRoute : rwRouteOverride;
  const mathRoute = mathRouteOverride === "auto" ? mathAutoRoute : mathRouteOverride;

  const rwScore = calculateSectionScore("reading_writing", rwRoute, rwM1 + rwM2, 54);
  const mathScore = calculateSectionScore("math", mathRoute, mathM1 + mathM2, 44);
  const satTotal = calculateTotalSatScore(rwScore, mathScore);
  const satPercentile = estimateSatPercentile(satTotal);
  const satDelta = satTotal - satTarget;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2.5 text-3xl font-semibold tracking-tight">
          <Calculator className="size-7 text-primary" />
          <span>{c.title}</span>
        </h1>
        <p className="mt-1 max-w-3xl text-muted-foreground">{c.subtitle}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          {/* Reading & Writing Card */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle className="text-lg">{c.rwScore}</CardTitle>
                <div className="flex items-center gap-1 rounded-lg border bg-muted/40 p-0.5 text-xs">
                  {(["auto", "easy", "hard"] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRwRouteOverride(r)}
                      className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                            rwRouteOverride === r
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                        }`}
                    >
                      {r === "auto"
                        ? `${c.routingAuto} (${rwAutoRoute === "hard" ? c.routeHard : c.routeEasy})`
                        : r === "hard"
                          ? c.routeHard
                          : c.routeEasy}
                    </button>
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <Label htmlFor="rw-m1">{c.rwM1Label}</Label>
                  <Input
                    id="rw-m1"
                    type="number"
                    min={0}
                    max={27}
                    value={rwM1}
                    onChange={(e) => setRwM1(clampInt(Number(e.target.value), 0, 27))}
                    className="h-8 w-20 text-right font-mono"
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={27}
                  value={rwM1}
                  onChange={(e) => setRwM1(Number(e.target.value))}
                  className="w-full accent-primary"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <Label htmlFor="rw-m2">{c.rwM2Label}</Label>
                  <Input
                    id="rw-m2"
                    type="number"
                    min={0}
                    max={27}
                    value={rwM2}
                    onChange={(e) => setRwM2(clampInt(Number(e.target.value), 0, 27))}
                    className="h-8 w-20 text-right font-mono"
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={27}
                  value={rwM2}
                  onChange={(e) => setRwM2(Number(e.target.value))}
                  className="w-full accent-primary"
                />
              </div>
            </CardContent>
          </Card>

          {/* Math Card */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle className="text-lg">{c.mathScore}</CardTitle>
                <div className="flex items-center gap-1 rounded-lg border bg-muted/40 p-0.5 text-xs">
                  {(["auto", "easy", "hard"] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setMathRouteOverride(r)}
                      className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                            mathRouteOverride === r
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                        }`}
                    >
                      {r === "auto"
                        ? `${c.routingAuto} (${mathAutoRoute === "hard" ? c.routeHard : c.routeEasy})`
                        : r === "hard"
                          ? c.routeHard
                          : c.routeEasy}
                    </button>
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <Label htmlFor="math-m1">{c.mathM1Label}</Label>
                  <Input
                    id="math-m1"
                    type="number"
                    min={0}
                    max={22}
                    value={mathM1}
                    onChange={(e) => setMathM1(clampInt(Number(e.target.value), 0, 22))}
                    className="h-8 w-20 text-right font-mono"
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={22}
                  value={mathM1}
                  onChange={(e) => setMathM1(Number(e.target.value))}
                  className="w-full accent-primary"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <Label htmlFor="math-m2">{c.mathM2Label}</Label>
                  <Input
                    id="math-m2"
                    type="number"
                    min={0}
                    max={22}
                    value={mathM2}
                    onChange={(e) => setMathM2(clampInt(Number(e.target.value), 0, 22))}
                    className="h-8 w-20 text-right font-mono"
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={22}
                  value={mathM2}
                  onChange={(e) => setMathM2(Number(e.target.value))}
                  className="w-full accent-primary"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* SAT Result Card */}
        <Card className="h-fit border-primary/25 bg-card">
          <CardHeader>
            <CardDescription>{c.totalScore}</CardDescription>
            <CardTitle className="font-mono text-5xl font-bold tracking-tight text-primary">
              {satTotal}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border bg-muted/30 p-3">
                <p className="text-xs text-muted-foreground">{c.rwScore}</p>
                <p className="mt-1 font-mono text-2xl font-bold">{rwScore}</p>
                <Badge variant="outline" className="mt-1.5 text-[10px]">
                  {rwRoute === "hard" ? c.routeHard : c.routeEasy}
                </Badge>
              </div>
              <div className="rounded-xl border bg-muted/30 p-3">
                <p className="text-xs text-muted-foreground">{c.mathScore}</p>
                <p className="mt-1 font-mono text-2xl font-bold">{mathScore}</p>
                <Badge variant="outline" className="mt-1.5 text-[10px]">
                  {mathRoute === "hard" ? c.routeHard : c.routeEasy}
                </Badge>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border bg-muted/20 px-4 py-3 text-sm">
              <span className="flex items-center gap-2 text-muted-foreground">
                <Gauge className="size-4 text-primary" />
                <span>{c.percentileLabel}</span>
              </span>
              <span className="font-mono font-semibold">{satPercentile}th</span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">
                  {c.targetCompare.replace("{target}", String(satTarget))}
                </span>
                <span
                  className={`font-mono font-semibold ${
                        satDelta >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"
                    }`}
                >
                  {satDelta >= 0 ? `+${satDelta}` : satDelta}
                </span>
              </div>
              <Progress value={Math.min(100, Math.round((satTotal / 1600) * 100))} />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
