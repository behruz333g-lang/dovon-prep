"use client";

import * as React from "react";
import { Award, Calculator, CheckCircle2, Gauge, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useI18n } from "@/lib/i18n/provider";
import { isExamTrack, type ExamTrack } from "@/lib/questions";
import {
  calculateIeltsOverallBand,
  formatIeltsBand,
  ieltsBandToCefr,
  rawToIeltsBand,
} from "@/lib/scoring/ielts-scoring";
import {
  calculateMultilevelOverall,
  multilevelScoreToCefr,
} from "@/lib/scoring/multilevel-scoring";
import {
  calculateSectionScore,
  calculateTotalSatScore,
  determineModule2Route,
  type ModuleRoute,
} from "@/lib/scoring/sat-scoring";

const IELTS_BAND_OPTIONS = [
  1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0,
];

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
  defaultExam: string | null | undefined;
  satTarget: number;
  ieltsTarget: number;
  multilevelTarget: number;
}

export function ScoreCalculatorClient({
  defaultExam,
  satTarget,
  ieltsTarget,
  multilevelTarget,
}: ScoreCalculatorClientProps) {
  const { t } = useI18n();
  const c = t.portal.ecosystem.calculator;
  const initialTab: ExamTrack = isExamTrack(defaultExam) ? defaultExam : "sat";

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

  const rwScore = calculateSectionScore(rwRoute, rwM1 + rwM2, 54);
  const mathScore = calculateSectionScore(mathRoute, mathM1 + mathM2, 44);
  const satTotal = calculateTotalSatScore(rwScore, mathScore);
  const satPercentile = estimateSatPercentile(satTotal);
  const satDelta = satTotal - satTarget;

  // IELTS state
  const [ieltsListeningRaw, setIeltsListeningRaw] = React.useState(32);
  const [ieltsReadingRaw, setIeltsReadingRaw] = React.useState(30);
  const [ieltsWriting, setIeltsWriting] = React.useState(7.0);
  const [ieltsSpeaking, setIeltsSpeaking] = React.useState(7.0);

  const ieltsLBand = rawToIeltsBand(ieltsListeningRaw, 40);
  const ieltsRBand = rawToIeltsBand(ieltsReadingRaw, 40);
  const ieltsOverall = calculateIeltsOverallBand([
    ieltsLBand,
    ieltsRBand,
    ieltsWriting,
    ieltsSpeaking,
  ]);
  const ieltsCefr = ieltsBandToCefr(ieltsOverall);
  const ieltsDelta = Number((ieltsOverall - ieltsTarget).toFixed(1));

  // Multilevel state
  const [mlListening, setMlListening] = React.useState(56);
  const [mlReading, setMlReading] = React.useState(54);
  const [mlWriting, setMlWriting] = React.useState(52);
  const [mlSpeaking, setMlSpeaking] = React.useState(58);

  const mlOverall = calculateMultilevelOverall([
    mlListening,
    mlReading,
    mlWriting,
    mlSpeaking,
  ]);
  const mlCefr = multilevelScoreToCefr(mlOverall);
  const mlDelta = mlOverall - multilevelTarget;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2.5 text-3xl font-semibold tracking-tight">
          <Calculator className="size-7 text-primary" />
          <span>{c.title}</span>
        </h1>
        <p className="mt-1 max-w-3xl text-muted-foreground">{c.subtitle}</p>
      </div>

      <Tabs defaultValue={initialTab} className="space-y-5">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="sat">{c.satTab}</TabsTrigger>
          <TabsTrigger value="ielts">{c.ieltsTab}</TabsTrigger>
          <TabsTrigger value="multilevel">{c.multilevelTab}</TabsTrigger>
        </TabsList>

        {/* TAB 1: DIGITAL SAT */}
        <TabsContent value="sat" className="space-y-5">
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
        </TabsContent>

        {/* TAB 2: IELTS ACADEMIC */}
        <TabsContent value="ielts" className="space-y-5">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">{c.ieltsTab}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <Label htmlFor="ielts-l">{c.listeningRaw}</Label>
                    <Badge variant="secondary" className="font-mono">
                      {ieltsListeningRaw}/40 → Band {formatIeltsBand(ieltsLBand)}
                    </Badge>
                  </div>
                  <input
                    id="ielts-l"
                    type="range"
                    min={0}
                    max={40}
                    value={ieltsListeningRaw}
                    onChange={(e) => setIeltsListeningRaw(Number(e.target.value))}
                    className="w-full accent-primary"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <Label htmlFor="ielts-r">{c.readingRaw}</Label>
                    <Badge variant="secondary" className="font-mono">
                      {ieltsReadingRaw}/40 → Band {formatIeltsBand(ieltsRBand)}
                    </Badge>
                  </div>
                  <input
                    id="ielts-r"
                    type="range"
                    min={0}
                    max={40}
                    value={ieltsReadingRaw}
                    onChange={(e) => setIeltsReadingRaw(Number(e.target.value))}
                    className="w-full accent-primary"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="ielts-w">{c.writingBand}</Label>
                    <select
                      id="ielts-w"
                      value={ieltsWriting}
                      onChange={(e) => setIeltsWriting(Number(e.target.value))}
                      className="flex h-10 w-full rounded-md border bg-background px-3 text-sm"
                    >
                      {IELTS_BAND_OPTIONS.map((b) => (
                        <option key={b} value={b}>
                          Band {b.toFixed(1)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="ielts-s">{c.speakingBand}</Label>
                    <select
                      id="ielts-s"
                      value={ieltsSpeaking}
                      onChange={(e) => setIeltsSpeaking(Number(e.target.value))}
                      className="flex h-10 w-full rounded-md border bg-background px-3 text-sm"
                    >
                      {IELTS_BAND_OPTIONS.map((b) => (
                        <option key={b} value={b}>
                          Band {b.toFixed(1)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="h-fit border-primary/25">
              <CardHeader>
                <CardDescription>{c.overallBand}</CardDescription>
                <CardTitle className="font-mono text-5xl font-bold text-primary">
                  {formatIeltsBand(ieltsOverall)}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between rounded-xl border bg-muted/30 px-4 py-3 text-sm">
                  <span className="text-muted-foreground">{c.cefrLevel}</span>
                  <Badge className="font-mono text-sm">{ieltsCefr}</Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">
                      {c.targetCompare.replace("{target}", ieltsTarget.toFixed(1))}
                    </span>
                    <span
                      className={`font-mono font-semibold ${
                        ieltsDelta >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"
                      }`}
                    >
                      {ieltsDelta >= 0 ? `+${ieltsDelta.toFixed(1)}` : ieltsDelta.toFixed(1)}
                    </span>
                  </div>
                  <Progress value={Math.min(100, Math.round((ieltsOverall / 9) * 100))} />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* TAB 3: MULTILEVEL (CEFR) */}
        <TabsContent value="multilevel" className="space-y-5">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">{c.multilevelTab}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {(
                  [
                    { id: "ml-l", label: c.mlListening, value: mlListening, setter: setMlListening },
                    { id: "ml-r", label: c.mlReading, value: mlReading, setter: setMlReading },
                    { id: "ml-w", label: c.mlWriting, value: mlWriting, setter: setMlWriting },
                    { id: "ml-s", label: c.mlSpeaking, value: mlSpeaking, setter: setMlSpeaking },
                  ] as const
                ).map((item) => (
                  <div key={item.id} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <Label htmlFor={item.id}>{item.label}</Label>
                      <Input
                        id={item.id}
                        type="number"
                        min={0}
                        max={75}
                        value={item.value}
                        onChange={(e) => item.setter(clampInt(Number(e.target.value), 0, 75))}
                        className="h-8 w-20 text-right font-mono"
                      />
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={75}
                      value={item.value}
                      onChange={(e) => item.setter(Number(e.target.value))}
                      className="w-full accent-primary"
                    />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="h-fit border-primary/25">
              <CardHeader>
                <CardDescription>{c.mlOverall}</CardDescription>
                <CardTitle className="font-mono text-5xl font-bold text-primary">
                  {mlOverall} <span className="text-xl font-normal text-muted-foreground">/ 75</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between rounded-xl border bg-muted/30 px-4 py-3 text-sm">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <Award className="size-4 text-primary" />
                    <span>{c.mlCertBadge}</span>
                  </span>
                  <Badge className="font-mono text-sm">{mlCefr}</Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">
                      {c.targetCompare.replace("{target}", String(multilevelTarget))}
                    </span>
                    <span
                      className={`font-mono font-semibold ${
                        mlDelta >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"
                      }`}
                    >
                      {mlDelta >= 0 ? `+${mlDelta}` : mlDelta}
                    </span>
                  </div>
                  <Progress value={Math.min(100, Math.round((mlOverall / 75) * 100))} />
                </div>

                <div
                  className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
                    mlOverall >= 51
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
                      : "border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-200"
                  }`}
                >
                  <p className="mb-1 flex items-center gap-1.5 font-semibold">
                    {mlOverall >= 51 ? (
                      <CheckCircle2 className="size-4 shrink-0" />
                    ) : (
                      <Sparkles className="size-4 shrink-0" />
                    )}
                    <span>{c.mlUniNoteTitle}</span>
                  </p>
                  <p>{mlOverall >= 51 ? c.mlUniNoteB2 : c.mlUniNoteBelow}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
