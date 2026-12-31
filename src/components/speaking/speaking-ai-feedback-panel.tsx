import { Mic, Sparkles, Volume2 } from "lucide-react";
import { BandBox, BulletBox, CriteriaGrid, RewriteTable } from "@/components/ai/criteria-grid";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { AiSpeakingFeedback } from "@/lib/ai/reports";

const FILLER = /\b(u+m+|u+h+|e+r+m*)\b/gi;

/** Verbatim words with um / uh marked. */
function Transcript({ text }: { text: string }) {
  if (!text) return <em>No speech in this recording.</em>;
  return text.split(FILLER).map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="rounded bg-[#FEF3C7] px-0.5 text-[#0A1220]">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

export function SpeakingAiFeedbackPanel({ feedback }: { feedback: AiSpeakingFeedback }) {
  const { criteria, justifications: why, fluency } = feedback;
  const fillers = fluency
    ? [
        ["um", fluency.fillers.um],
        ["uh", fluency.fillers.uh],
        ["like", fluency.fillers.like],
        ["you know", fluency.fillers.you_know],
      ]
    : [];

  return (
    <Card className="border-primary/30 bg-secondary/20">
      <CardHeader className="border-b pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Sparkles className="size-4 text-primary" />
              <CardTitle className="text-lg">Speaking Report</CardTitle>
              {feedback.evaluator_mode === "rubric" && (
                <Badge variant="outline" className="text-[10px] uppercase">
                  Automatic estimate, not AI graded
                </Badge>
              )}
            </div>
            <CardDescription className="mt-1">
              AI estimate from your recording, based on the public IELTS band descriptors.
              {feedback.fast_model && " Graded by our fast model because the strong one was busy."}
            </CardDescription>
          </div>
          <BandBox band={feedback.overall_band} />
        </div>
      </CardHeader>
      <CardContent className="space-y-5 pt-5">
        <CriteriaGrid
          criteria={[
            {
              label: "Fluency & Coherence",
              band: criteria.fluency_coherence,
              reason: why?.fluency_coherence,
            },
            { label: "Lexical Resource", band: criteria.lexical_resource, reason: why?.lexical_resource },
            {
              label: "Grammatical Range & Accuracy",
              band: criteria.grammatical_range,
              reason: why?.grammatical_range,
            },
            { label: "Pronunciation", band: criteria.pronunciation, reason: why?.pronunciation },
          ]}
        />

        {fluency && (
          <section className="space-y-3 rounded-xl border bg-background p-3.5 text-xs">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {fluency.wpm !== null && (
                <p>
                  <span className="font-mono text-lg font-bold">{fluency.wpm}</span> words per minute
                </p>
              )}
              <p>
                <span className="font-mono text-lg font-bold">{fluency.word_count}</span> words
              </p>
              {fillers.map(([word, count]) => (
                <p key={word}>
                  <span className="font-mono text-lg font-bold">{count}</span> “{word}”
                </p>
              ))}
            </div>
            {fluency.pacing_notes.length > 0 && (
              <ul className="list-disc space-y-1 pl-4 text-muted-foreground">
                {fluency.pacing_notes.map((n, i) => (
                  <li key={i}>{n}</li>
                ))}
              </ul>
            )}
          </section>
        )}

        {feedback.upgrades && feedback.upgrades.length > 0 && (
          <section className="space-y-2">
            <h3 className="text-sm font-semibold">Your own sentences at Band 8.5</h3>
            <RewriteTable
              rows={feedback.upgrades.map((u) => ({ ...u, note: u.why }))}
              noteLabel="Why it scores higher"
            />
          </section>
        )}

        {feedback.pronunciation_notes && feedback.pronunciation_notes.length > 0 && (
          <section className="space-y-2">
            <h3 className="flex items-center gap-1.5 text-sm font-semibold">
              <Volume2 className="size-4" /> Pronunciation in your recording
            </h3>
            <ul className="space-y-2">
              {feedback.pronunciation_notes.map((n, i) => (
                <li key={i} className="rounded-lg border bg-background p-3 text-xs">
                  <span className="font-semibold">“{n.word}”</span>: {n.issue}{" "}
                  <span className="text-muted-foreground">Fix: {n.fix}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
        <BulletBox title="Pronunciation tips" items={feedback.pronunciation_tips} />

        <div className="grid gap-4 sm:grid-cols-2">
          <BulletBox title="Strengths" items={feedback.strengths} />
          <BulletBox title="Priority improvements" items={feedback.weaknesses} />
        </div>

        <details className="rounded-xl border bg-background p-4 text-sm" open={!feedback.answers}>
          <summary className="cursor-pointer font-semibold">
            <Mic className="mr-1.5 inline size-3.5" />
            Verbatim transcript
          </summary>
          <div className="mt-3 space-y-3 text-xs leading-relaxed">
            {feedback.answers ? (
              feedback.answers.map((a, i) => (
                <div key={i}>
                  <p className="font-semibold">
                    {a.label} · {a.question}
                  </p>
                  <p className="mt-0.5 text-muted-foreground">
                    <Transcript text={a.transcript} />
                  </p>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground">
                <Transcript text={feedback.transcript} />
              </p>
            )}
          </div>
        </details>

        {feedback.improved_response && (
          <details className="rounded-xl border bg-background p-4 text-sm">
            <summary className="cursor-pointer font-semibold">Band 8.5 model response</summary>
            <p className="mt-3 leading-relaxed">{feedback.improved_response}</p>
          </details>
        )}
      </CardContent>
    </Card>
  );
}
