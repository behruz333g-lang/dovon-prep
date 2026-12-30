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
    <Card className="orbis-card">
      <CardContent className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className="rounded-md border-[#E2E8F0] bg-[#F1F4F8] font-mono text-[10px] font-medium tracking-[0.08em] text-[#475569] uppercase"
            >
              Personalized Curriculum
            </Badge>
            {hasRoadmap && typeof progressPct === "number" && (
              <Badge
                variant="secondary"
                className="rounded-md border border-[#E2E8F0] bg-[#EEF2F7] font-mono text-[10px] text-[#0B1B34]"
              >
                {progressPct}% Completed
              </Badge>
            )}
          </div>
          <h2 className="flex items-center gap-2 text-base font-semibold text-[#0B1B34] sm:text-lg">
            <Compass className="size-4 text-[#0B1B34]" />
            {hasRoadmap
              ? `Your Adaptive ${examLabel} Study Roadmap`
              : `Build Your Adaptive ${examLabel} Study Plan`}
          </h2>
          <p className="text-sm text-[#475569]">
            {hasRoadmap
              ? "Stay on schedule with your personalized day-by-day weak-domain & mock roadmap."
              : "Generate a tailored week-by-week roadmap based on your exam date, target score, and weakest domains."}
          </p>
        </div>

        <Button
          asChild
          className="h-9 shrink-0 gap-1.5 rounded-lg bg-[#0B1B34] px-4 text-sm font-medium text-white hover:bg-[#13294B]"
        >
          <Link href="/study-plan">
            <span>{hasRoadmap ? "Continue My Plan" : "Build My Plan"}</span>
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
