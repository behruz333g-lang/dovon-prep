"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  RefreshCw,
  Sparkles,
  Target,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import type { ExamTrack } from "@/lib/questions";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

interface RoadmapTask {
  id: string;
  title: string;
  href: string;
  minutes: number;
}

interface RoadmapDay {
  dayLabel: string;
  tasks: RoadmapTask[];
}

interface RoadmapWeek {
  weekNumber: number;
  phaseName: string;
  days: RoadmapDay[];
}

export interface RoadmapData {
  total_tasks: number;
  weeks: RoadmapWeek[];
}

export interface ExistingRoadmap {
  id: string;
  exam_type: ExamTrack;
  exam_date: string;
  target_score: number;
  minutes_per_day: number;
  study_days_per_week: number;
  focus_areas: string[];
  roadmap_json: RoadmapData;
  completed_item_ids: string[];
}

const DEFAULT_FOCUS_BY_EXAM: Record<ExamTrack, string[]> = {
  sat: ["Algebra", "Advanced Math", "Information and Ideas", "Standard English Conventions"],
  ielts: ["Reading TFNG", "Listening Part 3 & 4", "Writing Task 1 & 2", "Speaking Fluency"],
  multilevel: ["Reading Part 1 & 4 (TFNI)", "Listening Map & Lecture", "Writing 1.1 & 1.2", "Speaking Part 1.2 & 3"],
};

const UPCOMING_SAT_DATES = ["2027-03-13", "2027-05-01", "2027-06-05"];

function generateRoadmap(
  examType: ExamTrack,
  examDate: string,
  minutesPerDay: number,
  daysPerWeek: number,
  focusAreas: string[],
): RoadmapData {
  const msLeft = new Date(`${examDate}T00:00:00Z`).getTime() - Date.now();
  const weeksCount = Math.min(8, Math.max(2, Math.ceil(msLeft / (7 * 86400_000))));
  const areas = focusAreas.length > 0 ? focusAreas : DEFAULT_FOCUS_BY_EXAM[examType];

  const baseMockHref = examType === "sat" ? "/mock-tests" : `/${examType}/mock-tests`;
  const baseVocabHref = examType === "sat" ? "/saved-words" : `/${examType}/vocabulary`;
  const basePracticeHref = examType === "sat" ? "/practice" : `/${examType}/reading`;

  const weeks: RoadmapWeek[] = [];
  let totalTasks = 0;

  for (let w = 1; w <= weeksCount; w++) {
    const ratio = w / weeksCount;
    const phaseName =
      ratio <= 0.35
        ? "Phase 1: Foundations & Core Skills"
        : ratio <= 0.7
          ? "Phase 2: Targeted Weakness Repair"
          : ratio < 1
            ? "Phase 3: Full Mock Simulation & Review"
            : "Phase 4: Final Exam Taper";

    const days: RoadmapDay[] = [];
    for (let d = 1; d <= daysPerWeek; d++) {
      const area = areas[(w + d) % areas.length];
      const tasks: RoadmapTask[] = [];
      const halfMins = Math.max(15, Math.round(minutesPerDay * 0.55));
      const remMins = Math.max(10, minutesPerDay - halfMins);

      if (d === daysPerWeek && w >= 2) {
        tasks.push({
          id: `w${w}-d${d}-mock`,
          title: `Complete Full ${examType.toUpperCase()} Mock & Review Mistakes`,
          href: baseMockHref,
          minutes: minutesPerDay,
        });
      } else if (ratio <= 0.35) {
        tasks.push({
          id: `w${w}-d${d}-core`,
          title: `Core Practice: ${area}`,
          href: basePracticeHref,
          minutes: halfMins,
        });
        tasks.push({
          id: `w${w}-d${d}-vocab`,
          title: "20-Word Vocabulary Flashcards & Quiz",
          href: baseVocabHref,
          minutes: remMins,
        });
      } else if (ratio <= 0.7) {
        tasks.push({
          id: `w${w}-d${d}-drill`,
          title: `Targeted Weakness Drill: ${area}`,
          href: "/practice/weakness-drill",
          minutes: halfMins,
        });
        tasks.push({
          id: `w${w}-d${d}-feynman`,
          title: `Teach "${area}" in Feynman AI Studio`,
          href: "/learn-by-teaching",
          minutes: remMins,
        });
      } else {
        tasks.push({
          id: `w${w}-d${d}-cheat`,
          title: "Review High-Yield Cheat-Sheets & Mistake Bank",
          href: "/cheat-sheets",
          minutes: halfMins,
        });
        tasks.push({
          id: `w${w}-d${d}-sprint`,
          title: examType === "ielts" || examType === "multilevel" ? "Timed Writing / Speaking Practice" : "Timed Speed Drill",
          href: examType === "sat" ? "/practice" : `/${examType}/writing`,
          minutes: remMins,
        });
      }

      totalTasks += tasks.length;
      days.push({ dayLabel: `Day ${d}`, tasks });
    }
    weeks.push({ weekNumber: w, phaseName, days });
  }

  return { total_tasks: totalTasks, weeks };
}

export function StudyPlanClient({
  userId,
  initialExam,
  initialRoadmaps,
  weakDomainsByExam,
}: {
  userId: string;
  initialExam: ExamTrack;
  initialRoadmaps: Partial<Record<ExamTrack, ExistingRoadmap>>;
  weakDomainsByExam: Partial<Record<ExamTrack, string[]>>;
}) {
  const [examType, setExamType] = React.useState<ExamTrack>(initialExam);
  const [roadmaps, setRoadmaps] = React.useState(initialRoadmaps);
  const activeRoadmap = roadmaps[examType] ?? null;

  const [showWizard, setShowWizard] = React.useState(!activeRoadmap);
  const [step, setStep] = React.useState(1);

  const defaultTarget = examType === "sat" ? 1450 : examType === "ielts" ? 7.5 : 65;
  const defaultDate = new Date(Date.now() + 42 * 86400_000).toISOString().slice(0, 10);

  const [targetScore, setTargetScore] = React.useState<number>(
    activeRoadmap?.target_score ?? defaultTarget,
  );
  const [examDate, setExamDate] = React.useState<string>(
    activeRoadmap?.exam_date ?? defaultDate,
  );
  const [minutesPerDay, setMinutesPerDay] = React.useState<number>(
    activeRoadmap?.minutes_per_day ?? 60,
  );
  const [daysPerWeek, setDaysPerWeek] = React.useState<number>(
    activeRoadmap?.study_days_per_week ?? 5,
  );

  const availableAreas = React.useMemo(() => {
    const weak = weakDomainsByExam[examType] ?? [];
    return Array.from(new Set([...weak, ...DEFAULT_FOCUS_BY_EXAM[examType]]));
  }, [examType, weakDomainsByExam]);

  const [selectedAreas, setSelectedAreas] = React.useState<string[]>(
    activeRoadmap?.focus_areas ?? availableAreas.slice(0, 3),
  );
  const [saving, setSaving] = React.useState(false);

  React.useEffect(() => {
    const rm = roadmaps[examType];
    setShowWizard(!rm);
    setStep(1);
    setTargetScore(rm?.target_score ?? (examType === "sat" ? 1450 : examType === "ielts" ? 7.5 : 65));
    setExamDate(rm?.exam_date ?? defaultDate);
    setMinutesPerDay(rm?.minutes_per_day ?? 60);
    setDaysPerWeek(rm?.study_days_per_week ?? 5);
    setSelectedAreas(rm?.focus_areas ?? availableAreas.slice(0, 3));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [examType]);

  async function handleGenerate() {
    setSaving(true);
    const roadmapJson = generateRoadmap(
      examType,
      examDate,
      minutesPerDay,
      daysPerWeek,
      selectedAreas,
    );
    const supabase = createClient();
    const { data, error } = await supabase
      .from("adaptive_study_roadmaps")
      .upsert(
        {
          user_id: userId,
          exam_type: examType,
          exam_date: examDate,
          target_score: targetScore,
          minutes_per_day: minutesPerDay,
          study_days_per_week: daysPerWeek,
          focus_areas: selectedAreas,
          roadmap_json: roadmapJson as unknown as never,
          completed_item_ids: [],
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id,exam_type" },
      )
      .select("*")
      .single();

    setSaving(false);
    if (error || !data) {
      toast.error(error?.message ?? "Could not save study roadmap");
      return;
    }
    setRoadmaps((prev) => ({
      ...prev,
      [examType]: data as unknown as ExistingRoadmap,
    }));
    setShowWizard(false);
    toast.success("Adaptive Study Roadmap generated!");
  }

  async function handleToggleTask(taskId: string) {
    if (!activeRoadmap) return;
    const current = new Set(activeRoadmap.completed_item_ids ?? []);
    if (current.has(taskId)) current.delete(taskId);
    else current.add(taskId);
    const nextIds = Array.from(current);

    setRoadmaps((prev) => ({
      ...prev,
      [examType]: { ...activeRoadmap, completed_item_ids: nextIds },
    }));

    const supabase = createClient();
    const { error } = await supabase
      .from("adaptive_study_roadmaps")
      .update({ completed_item_ids: nextIds, updated_at: new Date().toISOString() })
      .eq("id", activeRoadmap.id);

    if (error) {
      toast.error(error.message);
    }
  }

  const completedCount = activeRoadmap?.completed_item_ids?.length ?? 0;
  const totalCount = activeRoadmap?.roadmap_json?.total_tasks ?? 0;
  const pct = totalCount > 0 ? Math.min(100, Math.round((completedCount / totalCount) * 100)) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge variant="outline" className="mb-2 uppercase">
            Personalized Curriculum
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight">Adaptive Study Plan Builder</h1>
          <p className="mt-1 text-muted-foreground">
            Build a day-by-day multi-week roadmap tailored to your exam date, target score, and weakest domains.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["sat", "ielts", "multilevel"] as ExamTrack[]).map((ex) => (
            <Button
              key={ex}
              type="button"
              size="sm"
              variant={examType === ex ? "default" : "outline"}
              onClick={() => setExamType(ex)}
              className="uppercase"
            >
              {ex}
            </Button>
          ))}
        </div>
      </div>

      {showWizard || !activeRoadmap ? (
        <Card className="mx-auto max-w-2xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <Badge variant="secondary">Step {step} of 4</Badge>
              {activeRoadmap && (
                <Button type="button" size="xs" variant="ghost" onClick={() => setShowWizard(false)}>
                  Cancel
                </Button>
              )}
            </div>
            <CardTitle className="mt-2">
              {step === 1 && "1. Confirm Exam & Target Score"}
              {step === 2 && "2. Pick Your Target Exam Date"}
              {step === 3 && "3. Set Weekly Study Commitment"}
              {step === 4 && "4. Prioritize Focus Areas"}
            </CardTitle>
            <CardDescription>
              {step === 1 && `Set your goal for ${examType.toUpperCase()}.`}
              {step === 2 && "We automatically pace your phases up to exam day."}
              {step === 3 && "Realistic daily habits beat last-minute cramming."}
              {step === 4 && "Auto-imported from your weakness profile — adjust as needed."}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {step === 1 && (
              <div className="space-y-3">
                <Label htmlFor="target-score">Target Score</Label>
                <Input
                  id="target-score"
                  type="number"
                  step={examType === "ielts" ? "0.5" : "1"}
                  value={targetScore}
                  onChange={(e) => setTargetScore(Number(e.target.value))}
                />
              </div>
            )}

            {step === 2 && (
              <div className="space-y-3">
                <Label htmlFor="exam-date">Exam Date</Label>
                <Input
                  id="exam-date"
                  type="date"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                />
                {examType === "sat" && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {UPCOMING_SAT_DATES.map((d) => (
                      <Button
                        key={d}
                        type="button"
                        size="xs"
                        variant={examDate === d ? "default" : "outline"}
                        onClick={() => setExamDate(d)}
                      >
                        SAT {d}
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div>
                  <Label>Minutes per Study Day</Label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {[30, 60, 90, 120].map((m) => (
                      <Button
                        key={m}
                        type="button"
                        size="sm"
                        variant={minutesPerDay === m ? "default" : "outline"}
                        onClick={() => setMinutesPerDay(m)}
                      >
                        {m} min/day
                      </Button>
                    ))}
                  </div>
                </div>
                <div>
                  <Label>Study Days per Week</Label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {[3, 4, 5, 6, 7].map((d) => (
                      <Button
                        key={d}
                        type="button"
                        size="sm"
                        variant={daysPerWeek === d ? "default" : "outline"}
                        onClick={() => setDaysPerWeek(d)}
                      >
                        {d} days/wk
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-2">
                {availableAreas.map((area) => {
                  const checked = selectedAreas.includes(area);
                  return (
                    <label
                      key={area}
                      className="flex cursor-pointer items-center gap-3 rounded-lg border p-3 text-sm hover:bg-muted/50"
                    >
                      <Checkbox
                        checked={checked}
                        onCheckedChange={() =>
                          setSelectedAreas((prev) =>
                            prev.includes(area) ? prev.filter((x) => x !== area) : [...prev, area],
                          )
                        }
                      />
                      <span>{area}</span>
                    </label>
                  );
                })}
              </div>
            )}

            <div className="flex justify-between pt-2">
              <Button
                type="button"
                variant="outline"
                disabled={step === 1}
                onClick={() => setStep((s) => Math.max(1, s - 1))}
              >
                Back
              </Button>
              {step < 4 ? (
                <Button type="button" onClick={() => setStep((s) => Math.min(4, s + 1))}>
                  Next
                </Button>
              ) : (
                <Button type="button" disabled={saving} onClick={() => void handleGenerate()} className="gap-1.5">
                  <Sparkles className="size-4" />
                  <span>{saving ? "Generating..." : "Generate Roadmap"}</span>
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          <Card>
            <CardContent className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Target className="size-3.5 text-primary" />
                    Target: <strong>{activeRoadmap.target_score}</strong>
                  </span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="size-3.5 text-primary" />
                    Exam: <strong>{activeRoadmap.exam_date}</strong>
                  </span>
                  <span>·</span>
                  <span>
                    {activeRoadmap.minutes_per_day}m × {activeRoadmap.study_days_per_week}d/wk
                  </span>
                </div>
                <div className="flex items-center gap-3 pt-1">
                  <Progress value={pct} className="h-2.5 w-48 sm:w-64" />
                  <span className="font-mono text-xs font-semibold">
                    {completedCount} / {totalCount} tasks ({pct}%)
                  </span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setStep(1);
                  setShowWizard(true);
                }}
                className="gap-1.5"
              >
                <RefreshCw className="size-3.5" />
                <span>Regenerate Plan</span>
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-5">
            {(activeRoadmap.roadmap_json?.weeks ?? []).map((wk) => (
              <Card key={wk.weekNumber}>
                <CardHeader className="pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Compass className="size-4 text-blue-600" />
                      Week {wk.weekNumber}
                    </CardTitle>
                    <Badge variant="secondary">{wk.phaseName}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {wk.days.map((day) => (
                    <div key={day.dayLabel} className="space-y-2.5 rounded-xl border bg-muted/30 p-3.5">
                      <p className="text-xs font-semibold uppercase text-muted-foreground">
                        {day.dayLabel}
                      </p>
                      <div className="space-y-2">
                        {day.tasks.map((task) => {
                          const done = activeRoadmap.completed_item_ids.includes(task.id);
                          return (
                            <div
                              key={task.id}
                              className={cn(
                                "flex items-start justify-between gap-2 rounded-lg border bg-background p-2.5 text-xs transition",
                                done && "border-emerald-500/40 bg-emerald-500/5",
                              )}
                            >
                              <div className="flex items-start gap-2">
                                <Checkbox
                                  checked={done}
                                  onCheckedChange={() => void handleToggleTask(task.id)}
                                  className="mt-0.5"
                                />
                                <div>
                                  <p className={cn("font-medium", done && "line-through text-muted-foreground")}>
                                    {task.title}
                                  </p>
                                  <p className="text-[11px] text-muted-foreground">{task.minutes} min</p>
                                </div>
                              </div>
                              <Link
                                href={task.href}
                                className="shrink-0 text-primary hover:underline"
                                title="Open activity"
                              >
                                {done ? <CheckCircle2 className="size-4 text-emerald-600" /> : <ArrowRight className="size-4" />}
                              </Link>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
