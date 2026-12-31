import { AlertTriangle, Sparkles, Target } from "lucide-react";
import { BandBox, BulletBox, CriteriaGrid, RewriteTable } from "@/components/ai/criteria-grid";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { AiWritingFeedback } from "@/lib/ai/reports";

export function AiFeedbackPanel({ feedback }: { feedback: AiWritingFeedback }) {
  const { criteria, justifications: why, compliance } = feedback;
  const problems = compliance
    ? [
        compliance.under_length &&
          `Too short: ${compliance.word_count} words, and the minimum is ${compliance.min_words}. This lowers Task Achievement.`,
        compliance.missing_overview &&
          "No overview: Task 1 needs one sentence that sums up the main trends.",
        ...compliance.unaddressed_parts.map((p) => `Not answered: ${p}`),
      ].filter((p): p is string => Boolean(p))
    : [];
  // Reports saved before the current format list corrections instead of rewrites.
  const rewrites =
    feedback.inline_rewrites?.map((r) => ({ ...r, note: r.rule, tag: r.type })) ??
    feedback.grammar_corrections?.map((c) => ({
      original: c.original,
      upgrade: c.corrected,
      note: c.explanation,
      tag: undefined,
    })) ??
    [];

  return (
    <Card className="border-primary/30 bg-secondary/20">
      <CardHeader className="border-b pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Sparkles className="size-4 text-primary" />
              <CardTitle className="text-lg">Writing Report</CardTitle>
              {feedback.evaluator_mode === "rubric" && (
                <Badge variant="outline" className="text-[10px] uppercase">
                  Automatic estimate, not AI graded
                </Badge>
              )}
            </div>
            <CardDescription className="mt-1">
              AI estimate based on the public IELTS band descriptors, not an official score.
              {feedback.fast_model && " Graded by our fast model because the strong one was busy."}
            </CardDescription>
          </div>
          <BandBox band={feedback.overall_band} />
        </div>
      </CardHeader>
      <CardContent className="space-y-5 pt-5">
        {feedback.next_band_action && (
          <div className="flex gap-3 rounded-xl border border-[#8F7448]/40 bg-[#8F7448]/10 p-3.5 text-sm">
            <Target className="mt-0.5 size-4 shrink-0 text-[#8F7448]" />
            <p>
              <span className="font-semibold">Your next +1.0 band: </span>
              {feedback.next_band_action}
            </p>
          </div>
        )}

        {problems.length > 0 && (
          <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs">
            <p className="mb-1.5 flex items-center gap-1.5 font-semibold">
              <AlertTriangle className="size-3.5 text-amber-600" /> Task requirements
            </p>
            <ul className="list-disc space-y-1 pl-4">
              {problems.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        )}
        {compliance && problems.length === 0 && (
          <p className="text-xs text-muted-foreground">
            {compliance.word_count} words. All parts of the task are covered.
          </p>
        )}

        <CriteriaGrid
          criteria={[
            {
              label: "Task Achievement / Response",
              band: criteria.task_achievement,
              reason: why?.task_achievement,
            },
            {
              label: "Coherence & Cohesion",
              band: criteria.coherence_cohesion,
              reason: why?.coherence_cohesion,
            },
            { label: "Lexical Resource", band: criteria.lexical_resource, reason: why?.lexical_resource },
            {
              label: "Grammatical Range & Accuracy",
              band: criteria.grammatical_range,
              reason: why?.grammatical_range,
            },
          ]}
        />

        {rewrites.length > 0 && (
          <section className="space-y-2">
            <h3 className="text-sm font-semibold">Your weakest sentences, upgraded</h3>
            <RewriteTable rows={rewrites} noteLabel="Rule" />
          </section>
        )}

        {feedback.vocabulary_bank && feedback.vocabulary_bank.length > 0 && (
          <section className="space-y-2">
            <h3 className="text-sm font-semibold">C1/C2 vocabulary for this topic</h3>
            <ul className="grid gap-2 sm:grid-cols-2">
              {feedback.vocabulary_bank.map((v, i) => (
                <li key={i} className="rounded-lg border bg-background p-3 text-xs">
                  <p>
                    <span className="text-muted-foreground">{v.basic}</span> →{" "}
                    <span className="font-semibold">{v.upgrade}</span>
                  </p>
                  <p className="mt-1 text-muted-foreground">{v.example}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {feedback.improved_paragraph && (
          <details className="rounded-xl border bg-background p-4 text-sm">
            <summary className="cursor-pointer font-semibold">
              Your weakest paragraph, rewritten at Band 8.5
            </summary>
            <p className="mt-3 leading-relaxed whitespace-pre-line">{feedback.improved_paragraph}</p>
            {feedback.paragraph_note && (
              <p className="mt-3 border-l-4 border-[#8F7448] pl-3 text-xs text-muted-foreground">
                {feedback.paragraph_note}
              </p>
            )}
          </details>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <BulletBox title="Strengths" items={feedback.strengths} />
          <BulletBox title="Priority improvements" items={feedback.weaknesses} />
        </div>
      </CardContent>
    </Card>
  );
}
