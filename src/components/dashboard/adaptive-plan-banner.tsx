import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { ExamTrack } from "@/lib/questions";

export function AdaptivePlanBanner({
  examType,
  hasRoadmap,
  progressPct,
}: {
  examType: ExamTrack;
  hasRoadmap: boolean;
  progressPct?: number;
}) {
  const examLabel =
    examType === "sat" ? "Digital SAT" : examType === "ielts" ? "IELTS Academic" : "Multilevel CEFR";

  return (
    <Card className="border-blue-500/30 bg-gradient-to-r from-blue-500/10 via-indigo-500/5 to-transparent">
      <CardContent className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="border-blue-500/40 text-[10px] uppercase text-blue-600 dark:text-blue-400">
              Personalized Curriculum
            </Badge>
            {hasRoadmap && typeof progressPct === "number" && (
              <Badge variant="secondary" className="font-mono text-[10px]">
                {progressPct}% Completed
              </Badge>
            )}
          </div>
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <Compass className="size-4 text-blue-600" />
            {hasRoadmap
              ? `Your Adaptive ${examLabel} Study Roadmap`
              : `Build Your Adaptive ${examLabel} Study Plan`}
          </h2>
          <p className="text-sm text-muted-foreground">
            {hasRoadmap
              ? "Stay on schedule with your personalized day-by-day weak-domain & mock roadmap."
              : "Generate a tailored week-by-week roadmap based on your exam date, target score, and weakest domains."}
          </p>
        </div>

        <Button asChild className="shrink-0 gap-1.5">
          <Link href="/study-plan">
            <span>{hasRoadmap ? "Continue My Plan" : "Build My Plan"}</span>
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
