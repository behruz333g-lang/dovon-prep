import Link from "next/link";
import { ArrowRight, BookOpen, Minus, TrendingDown, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { nextDrill, predictScore, weakestTypes } from "@/lib/analytics/score-predictor";
import { getLessonLinks } from "@/lib/lessons/links";
import { matchLessonSlug } from "@/lib/lessons/match";
import type { ExamTrack } from "@/lib/questions";
import { fetchWeaknessProfile } from "@/lib/study-plan/daily-plan";
import { createClient } from "@/lib/supabase/server";

const RECENT_MOCKS = 10;

async function recentScores(exam: ExamTrack, userId: string): Promise<number[]> {
  const supabase = await createClient();
  const { data } =
    exam === "sat"
      ? await supabase
          .from("mock_attempts")
          .select("score:total_score")
          .eq("user_id", userId)
          .eq("status", "completed")
          .order("completed_at", { ascending: false })
          .limit(RECENT_MOCKS)
      : await supabase
          .from("multi_exam_attempts")
          .select("score:overall_score")
          .eq("user_id", userId)
          .eq("exam_type", "ielts")
          .eq("status", "completed")
          .order("completed_at", { ascending: false })
          .limit(RECENT_MOCKS);
  return (data ?? [])
    .map((m) => Number(m.score ?? 0))
    .filter((score) => score > 0)
    .reverse();
}

/** Forecast from the student's own mocks, plus the drill worth the most questions. */
export async function ScorePredictorCard({ exam, userId }: { exam: ExamTrack; userId: string }) {
  const [scores, weakness, lessons] = await Promise.all([
    recentScores(exam, userId),
    fetchWeaknessProfile(exam, userId),
    getLessonLinks(exam),
  ]);
  const prediction = predictScore(exam, scores);
  const drill = nextDrill(exam, weakness.topics);
  const weakest = weakestTypes(weakness.topics);
  const slug = drill && matchLessonSlug(exam, drill.skill, drill.domain);
  const lesson = lessons.find((l) => l.slug === slug);
  const show = (v: number) => (exam === "sat" ? String(Math.round(v)) : v.toFixed(1));
  const change = prediction?.perMock ?? null;
  const Trend =
    prediction?.direction === "up"
      ? TrendingUp
      : prediction?.direction === "down"
        ? TrendingDown
        : Minus;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{exam === "sat" ? "Score Predictor" : "Band Predictor"}</CardTitle>
        <CardDescription>
          {exam === "sat" ? "Digital SAT, 400–1600" : "IELTS Academic, 4.0–9.0"}
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6 md:grid-cols-3">
        <section className="space-y-1">
          <h3 className="text-xs font-semibold text-muted-foreground">Next full mock</h3>
          {prediction ? (
            <>
              <p className="font-mono text-4xl font-bold text-primary">{show(prediction.expected)}</p>
              <p className="text-sm">
                Likely range {show(prediction.low)}–{show(prediction.high)}
              </p>
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                {change === null ? (
                  `Based on ${prediction.mocks} mock${prediction.mocks === 1 ? "" : "s"}. Finish ${3 - prediction.mocks} more to see a trend.`
                ) : (
                  <>
                    <Trend className="size-3.5 shrink-0" />
                    {prediction.direction === "flat"
                      ? "Steady"
                      : `${change > 0 ? "Up" : "Down"} about ${exam === "sat" ? Math.round(Math.abs(change)) : Math.abs(change).toFixed(1)} per mock`}
                    , last {prediction.mocks} mocks
                  </>
                )}
              </p>
            </>
          ) : (
            <>
              <p className="text-sm">Finish one full mock to get a forecast.</p>
              <Button asChild size="sm" variant="outline" className="mt-2">
                <Link href={exam === "sat" ? "/mock-tests" : "/ielts/mock-tests"}>Choose a Mock</Link>
              </Button>
            </>
          )}
        </section>

        <section className="space-y-2">
          <h3 className="text-xs font-semibold text-muted-foreground">Weakest question types</h3>
          {weakest.length > 0 ? (
            <ul className="space-y-2 text-sm">
              {weakest.map((t) => (
                <li key={`${t.domain}-${t.skill}`} className="flex items-start justify-between gap-3">
                  <span className="min-w-0">
                    {t.skill.replaceAll("_", " ")}
                    {t.skill !== t.domain && (
                      <span className="block text-xs text-muted-foreground">{t.domain}</span>
                    )}
                  </span>
                  <span className="shrink-0 font-mono text-xs">
                    {t.correct_count}/{t.total_attempts}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">
              Answer a few more practice questions and your weak spots will show here.
            </p>
          )}
        </section>

        <section className="space-y-2">
          <h3 className="text-xs font-semibold text-muted-foreground">Best next drill</h3>
          {drill ? (
            <>
              <p className="text-sm font-medium">{drill.domain}</p>
              <p className="text-xs text-muted-foreground">
                You got {drill.correct} of {drill.attempts} right here. A full test has about{" "}
                {drill.inTest} of these questions, and at this level you would lose around{" "}
                {Math.max(1, Math.round(drill.expectedLost))}.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <Button asChild size="sm" className="gap-1.5">
                  <Link href={`/practice/weakness-drill?exam=${exam}`}>
                    Start Drill <ArrowRight className="size-3.5" />
                  </Link>
                </Button>
                {lesson && (
                  <Button asChild size="sm" variant="outline" className="gap-1.5">
                    <Link href={lesson.href}>
                      <BookOpen className="size-3.5" /> Open Lesson
                    </Link>
                  </Button>
                )}
              </div>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              No clear gap yet. A full mock will show where you lose the most.
            </p>
          )}
        </section>
      </CardContent>
    </Card>
  );
}
