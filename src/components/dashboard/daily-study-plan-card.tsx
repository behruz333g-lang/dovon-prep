"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Circle, ListChecks, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { completeDailyStudyTaskAction } from "@/app/actions/study-ecosystem";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useI18n } from "@/lib/i18n/provider";
import type { ExamTrack } from "@/lib/questions";
import type { DailyStudyPlanRecord } from "@/lib/study-plan/daily-plan";
import { cn } from "@/lib/utils";

export function DailyStudyPlanCard({
  examType,
  initialPlan,
}: {
  examType: ExamTrack;
  initialPlan: DailyStudyPlanRecord;
}) {
  const { locale, t } = useI18n();
  const sp = t.portal.ecosystem.studyPlan;

  const [tasks, setTasks] = React.useState(initialPlan.tasks);
  const [bonusClaimed, setBonusClaimed] = React.useState(initialPlan.bonusXpClaimed);
  const [busyTaskId, setBusyTaskId] = React.useState<string | null>(null);

  React.useEffect(() => {
    setTasks(initialPlan.tasks);
    setBonusClaimed(initialPlan.bonusXpClaimed);
  }, [initialPlan]);

  const completedCount = tasks.filter((x) => x.completed).length;
  const totalCount = tasks.length;
  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  async function handleCompleteTask(taskId: string) {
    setBusyTaskId(taskId);
    const res = await completeDailyStudyTaskAction(examType, taskId);
    setBusyTaskId(null);

    if (!res.ok) {
      toast.error(res.error);
      return;
    }

    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: true } : task,
      ),
    );
    if (res.bonusXpClaimed) {
      setBonusClaimed(true);
    }
    if (res.xpAwarded > 0) {
      toast.success(`+${res.xpAwarded} XP! ${sp.bonusClaimed}`);
    } else {
      toast.success(sp.completed);
    }
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg">
              <ListChecks className="size-5 text-primary" />
              <span>{sp.title}</span>
            </CardTitle>
            <CardDescription className="mt-0.5">{sp.subtitle}</CardDescription>
          </div>
          <Badge
            variant={bonusClaimed ? "default" : "outline"}
            className={cn(
              "gap-1",
              bonusClaimed && "bg-emerald-600 text-white hover:bg-emerald-600",
            )}
          >
            <Sparkles className="size-3" />
            <span>{bonusClaimed ? sp.bonusClaimed : sp.bonusBadge}</span>
          </Badge>
        </div>

        <div className="space-y-1.5 pt-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              {sp.progressLabel
                .replace("{done}", String(completedCount))
                .replace("{total}", String(totalCount))}
            </span>
            <span className="font-mono font-semibold">{pct}%</span>
          </div>
          <Progress value={pct} className="h-2" />
        </div>
      </CardHeader>

      <CardContent className="space-y-2.5">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={cn(
              "flex items-center justify-between gap-3 rounded-xl border p-3 transition-colors",
              task.completed ? "border-emerald-500/30 bg-emerald-500/5" : "bg-background",
            )}
          >
            <div className="flex min-w-0 items-start gap-2.5">
              {task.completed ? (
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Circle className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              )}
              <span
                className={cn(
                  "text-sm leading-snug",
                  task.completed && "line-through text-muted-foreground",
                )}
              >
                {locale === "uz" ? task.titleUz : task.titleEn}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <Button type="button" size="xs" variant="outline" asChild>
                <Link href={task.href} className="gap-1">
                  <span>{sp.openTask}</span>
                  <ArrowRight className="size-3" />
                </Link>
              </Button>
              {!task.completed && (
                <Button
                  type="button"
                  size="xs"
                  variant="secondary"
                  disabled={busyTaskId === task.id}
                  onClick={() => void handleCompleteTask(task.id)}
                >
                  {sp.markDone}
                </Button>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
