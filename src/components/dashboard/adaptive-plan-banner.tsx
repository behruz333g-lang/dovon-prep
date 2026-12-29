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
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className="border-[#DFC99B] bg-[#F6EFE0] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7C5F2A]"
            >
              Personalized Curriculum
            </Badge>
            {hasRoadmap && typeof progressPct === "number" && (
              <Badge
                variant="secondary"
                className="border border-[#E5DEC9] bg-[#EFE9DC] font-mono text-[10px] text-[#0F213B]"
              >
                {progressPct}% Completed
              </Badge>
            )}
          </div>
          <h2 className="orbis-serif flex items-center gap-2 text-lg font-semibold text-[#0F213B]">
            <Compass className="size-4 text-[#B89352]" />
            {hasRoadmap
              ? `Your Adaptive ${examLabel} Study Roadmap`
              : `Build Your Adaptive ${examLabel} Study Plan`}
          </h2>
          <p className="text-sm text-[#4C5768]">
            {hasRoadmap
              ? "Stay on schedule with your personalized day-by-day weak-domain & mock roadmap."
              : "Generate a tailored week-by-week roadmap based on your exam date, target score, and weakest domains."}
          </p>
        </div>

        <Button
          asChild
          className="shrink-0 gap-1.5 rounded-xl bg-[#0F213B] px-5 text-[#FFFDF9] hover:bg-[#183052]"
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
