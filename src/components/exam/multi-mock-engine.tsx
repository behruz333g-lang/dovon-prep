"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  Headphones,
  Lock,
  Play,
  Square,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import {
  completeMultiExamAttemptAction,
  saveMultiExamProgressAction,
  startMultiExamAttemptAction,
} from "@/app/actions/multi-exam";
import { AskAiDrawer } from "@/components/ai/ask-ai-drawer";
import { EvidencePassage } from "@/components/exam/evidence-passage";
import { ExamAudioPlayer } from "@/components/exam/exam-audio-player";
import { PlayClipButton } from "@/components/exam/play-clip-button";
import { VisualMapCard } from "@/components/exam/visual-map-card";
import { UpgradeModal } from "@/components/paywall/upgrade-modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { canAccessPlan, isAccessRequiredError, type PlanTier } from "@/lib/access/types";
import { WHY_LABEL, whyPrompt } from "@/lib/ai/why-prompt";
import type { TranscriptSegment } from "@/lib/audio/transcript";
import { speakEnglish } from "@/lib/audio/tts-voice";
import { classifyListeningMistake } from "@/lib/exam/listening-mistake";
import type { FullExamQuestion, SafeExamQuestion } from "@/lib/questions";
import { cn } from "@/lib/utils";

export function StartMultiMockButton({
  mockId,
  mockTitle,
  examType,
  requiredPlan,
  tier,
  hasInProgress,
}: {
  mockId: string;
  mockTitle: string;
  examType: "ielts";
  requiredPlan: string;
  tier: PlanTier;
  hasInProgress: boolean;
}) {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);
  const [upgradeOpen, setUpgradeOpen] = React.useState(false);

  const isLocked = !canAccessPlan(tier, requiredPlan);

  async function handleStart() {
    if (isLocked) {
      setUpgradeOpen(true);
      return;
    }
    setLoading(true);
    const res = await startMultiExamAttemptAction(mockId, examType);
    setLoading(false);
    if (!res.ok) {
      if (isAccessRequiredError(res.error)) {
        setUpgradeOpen(true);
        return;
      }
      toast.error(res.error);
      return;
    }
    router.push(`/${examType}/mock-tests/${res.attemptId}`);
  }

  return (
    <>
      <Button
        onClick={() => void handleStart()}
        disabled={loading}
        variant={isLocked ? "outline" : "default"}
        className="flex-1 gap-1.5"
      >
        {isLocked ? <Lock className="size-4 text-amber-500" /> : <Play className="size-4" />}
        <span>
          {isLocked
            ? requiredPlan === "max" ? "Unlock with Max" : "Unlock with Pro"
            : loading
              ? "Starting..."
              : hasInProgress
                ? "Resume Exam"
                : "Start Exam"}
        </span>
      </Button>
      <UpgradeModal
        open={upgradeOpen}
        onOpenChange={setUpgradeOpen}
        mockTitle={mockTitle}
      />
    </>
  );
}

export function MultiMockEngine({
  attemptId,
  examType,
  title,
  listeningQuestions,
  readingQuestions,
  initialAnswers,
}: {
  attemptId: string;
  examType: "ielts";
  title: string;
  listeningQuestions: SafeExamQuestion[];
  readingQuestions: SafeExamQuestion[];
  initialAnswers: Record<string, string>;
}) {
  const router = useRouter();
  const [section, setSection] = React.useState<"listening" | "reading">(
    listeningQuestions.length > 0 ? "listening" : "reading",
  );
  const [answers, setAnswers] = React.useState<Record<string, string>>(initialAnswers);
  const [secondsLeft, setSecondsLeft] = React.useState(3600);
  const [submitting, setSubmitting] = React.useState(false);
  const [playingAudioId, setPlayingAudioId] = React.useState<string | null>(null);
  const [speechRate, setSpeechRate] = React.useState(1.0);

  const activeList = section === "listening" ? listeningQuestions : readingQuestions;

  React.useEffect(() => {
    const t = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  React.useEffect(() => {
    const saveTimer = setTimeout(() => {
      void saveMultiExamProgressAction(attemptId, { answers });
    }, 800);
    return () => clearTimeout(saveTimer);
  }, [attemptId, answers]);

  function handlePlayTts(q: SafeExamQuestion) {
    const spoken = speakEnglish(q.passage_or_transcript, {
      rate: speechRate,
      onEnd: () => setPlayingAudioId(null),
    });
    if (spoken) setPlayingAudioId(q.id);
  }

  function handleStopTts() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setPlayingAudioId(null);
  }

  async function handleSubmitExam() {
    setSubmitting(true);
    handleStopTts();
    const res = await completeMultiExamAttemptAction({
      attemptId,
      examType,
      progress: { answers },
    });
    setSubmitting(false);

    if (!res.ok) {
      toast.error(res.error || "Could not submit exam");
      return;
    }
    toast.success("Mock Exam graded!");
    router.refresh();
  }

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-4">
        <div>
          <Badge variant="outline" className="mb-1 uppercase">
            IELTS Computer-Delivered Mock
          </Badge>
          <h1 className="text-xl font-semibold">{title}</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-sm font-semibold">
            <Clock className="size-4 text-primary" />
            <span>
              {mm}:{ss}
            </span>
          </div>
          {listeningQuestions.length > 0 && (
            <Button
              type="button"
              size="sm"
              variant={section === "listening" ? "default" : "outline"}
              onClick={() => setSection("listening")}
            >
              Listening ({listeningQuestions.length})
            </Button>
          )}
          {readingQuestions.length > 0 && (
            <Button
              type="button"
              size="sm"
              variant={section === "reading" ? "default" : "outline"}
              onClick={() => setSection("reading")}
            >
              Reading ({readingQuestions.length})
            </Button>
          )}
          <Button
            type="button"
            size="sm"
            disabled={submitting}
            onClick={() => void handleSubmitExam()}
            className="bg-success text-white hover:bg-success/90"
          >
            {submitting ? "Grading..." : "Submit Mock Exam"}
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {activeList.map((q, idx) => (
          <Card key={q.id}>
            <CardHeader className="pb-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">
                    Q{idx + 1} · Part {q.part_number}
                  </Badge>
                  <Badge variant="secondary" className="uppercase">
                    {q.question_type.replace("_", " ")}
                  </Badge>
                </div>
                {section === "listening" && (
                  <div className="flex items-center gap-2">
                    <select
                      aria-label="Audio speed"
                      value={speechRate}
                      onChange={(e) => setSpeechRate(Number(e.target.value))}
                      className="h-7 rounded border bg-background px-1.5 font-mono text-xs"
                    >
                      <option value={0.85}>0.85x</option>
                      <option value={1}>1.0x</option>
                      <option value={1.15}>1.15x</option>
                      <option value={1.25}>1.25x</option>
                    </select>
                    {playingAudioId === q.id ? (
                      <Button type="button" size="xs" variant="destructive" onClick={handleStopTts}>
                        <Square className="mr-1 size-3" /> Stop Audio
                      </Button>
                    ) : (
                      <Button type="button" size="xs" variant="outline" onClick={() => handlePlayTts(q)}>
                        <Headphones className="mr-1 size-3" /> Play Audio
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {section === "reading" && (
                <div className="max-h-56 overflow-y-auto rounded-lg border bg-muted/40 p-3 text-sm leading-relaxed whitespace-pre-line">
                  {q.passage_or_transcript}
                </div>
              )}
              {section === "listening" && q.visual_map_json && (
                <VisualMapCard map={q.visual_map_json} />
              )}
              <p className="font-medium">{q.question_text}</p>
              {q.question_type === "gap_fill" || !q.options_json ? (
                <Input
                  value={answers[q.id] ?? ""}
                  onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                  placeholder="Enter your answer..."
                />
              ) : (
                <div className="grid gap-2 sm:grid-cols-2">
                  {Object.entries(q.options_json).map(([k, label]) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: k }))}
                      className={cn(
                        "flex items-start gap-2 rounded-lg border p-2.5 text-left text-sm transition-colors",
                        answers[q.id] === k
                          ? "border-primary bg-secondary/70"
                          : "hover:bg-muted/50",
                      )}
                    >
                      {k !== label && <span className="font-mono font-semibold">{k}.</span>}
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

/** "B" becomes "B. the full option text"; typed answers and TRUE/FALSE stay as they are. */
function answerText(q: FullExamQuestion, answer: string): string {
  const label = q.options_json?.[answer];
  return label && label !== answer ? `${answer}. ${label}` : answer;
}

const groupOf = (q: FullExamQuestion) => q.passage_group_id ?? `part-${q.part_number}`;

type ReviewItem = { question: FullExamQuestion; submittedAnswer: string; isCorrect: boolean };

function ReviewCard({
  item,
  number,
  transcript,
  active = false,
  onSelect,
}: {
  item: ReviewItem;
  number: number;
  transcript: TranscriptSegment[];
  active?: boolean;
  /** Reading only: shows this question's evidence in the passage beside the list. */
  onSelect?: () => void;
}) {
  const { question: q, submittedAnswer, isCorrect } = item;
  const mistake =
    q.skill === "listening" && !isCorrect
      ? classifyListeningMistake({
          submitted: submittedAnswer,
          correct: q.correct_answer,
          accepted: q.accepted_answers,
          questionType: q.question_type,
          questionText: q.question_text,
          submittedLabel: q.options_json?.[submittedAnswer],
          transcript: q.passage_or_transcript || transcript.map((s) => s.text).join(" "),
          evidence: q.evidence_quote,
          trap: q.mistake_trap_type,
        })
      : null;

  return (
    <Card onClick={onSelect} className={cn(onSelect && "cursor-pointer", active && "border-primary ring-2 ring-primary/20")}>
      <CardContent className="space-y-2 pt-4 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono font-semibold">
            Q{number} · {q.skill.toUpperCase()} Part {q.part_number}
          </span>
          {isCorrect ? (
            <Badge className="gap-1 bg-success text-white">
              <CheckCircle2 className="size-3" /> Correct
            </Badge>
          ) : (
            <Badge variant="destructive" className="gap-1">
              <XCircle className="size-3" /> Missed
            </Badge>
          )}
        </div>
        <p className="font-medium">{q.question_text}</p>
        <p className="text-xs text-muted-foreground">
          Your answer:{" "}
          <span className="font-mono">{answerText(q, submittedAnswer) || "(blank)"}</span> · Correct
          answer:{" "}
          <span className="font-mono font-semibold text-foreground">
            {answerText(q, q.correct_answer)}
          </span>
        </p>
        <p className="rounded-lg bg-muted/40 p-2.5 text-xs text-muted-foreground">{q.explanation}</p>
        {(q.evidence_quote || q.mistake_trap_type || mistake) && (
          <div className="space-y-2 rounded-lg border-l-4 border-[#8F7448] bg-[#8F7448]/5 p-3 text-xs">
            {q.evidence_quote && (
              <p>
                <span className="font-semibold">Evidence: </span>“{q.evidence_quote}”
              </p>
            )}
            {q.skill === "listening" && (
              <PlayClipButton
                src={q.audio_url}
                segments={transcript}
                text={q.evidence_quote}
                label="Hear this moment"
              />
            )}
            {mistake ? (
              <p>
                <span className="font-semibold">Likely mistake: {mistake.name}.</span> {mistake.advice}
              </p>
            ) : (
              q.mistake_trap_type && (
                <p>
                  <span className="font-semibold">{isCorrect ? "Trap to know: " : "Trap: "}</span>
                  {q.mistake_trap_type}
                </p>
              )
            )}
          </div>
        )}
        <div className="flex flex-wrap justify-end gap-2" onClick={(e) => e.stopPropagation()}>
          {onSelect && q.evidence_quote && (
            <Button type="button" size="xs" variant="ghost" aria-pressed={active} onClick={onSelect}>
              Show in passage
            </Button>
          )}
          <AskAiDrawer
            examType="ielts"
            contextType="exam_question"
            contextId={q.id}
            questionPreview={q.question_text}
            selectedAnswer={submittedAnswer}
            label={WHY_LABEL}
            openingQuestion={whyPrompt(submittedAnswer, isCorrect)}
            buttonSize="xs"
          />
        </div>
      </CardContent>
    </Card>
  );
}

/** One passage beside its questions; clicking a question marks the sentence that proves it. */
function ReadingReview({ items }: { items: { item: ReviewItem; number: number }[] }) {
  const [activeId, setActiveId] = React.useState(items[0].item.question.id);
  const active = items.find((i) => i.item.question.id === activeId) ?? items[0];
  const first = items[0].item.question;
  return (
    <div className="grid items-start gap-4 lg:grid-cols-2">
      <Card className="lg:sticky lg:top-6">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">
            Passage {first.part_number}
            {first.passage_title && ` · ${first.passage_title}`}
          </CardTitle>
          <CardDescription>Evidence for Q{active.number} is highlighted.</CardDescription>
        </CardHeader>
        <CardContent>
          <EvidencePassage
            text={active.item.question.passage_or_transcript}
            quote={active.item.question.evidence_quote}
            className="max-h-[45vh] pr-2 lg:max-h-[70vh]"
          />
        </CardContent>
      </Card>
      <div className="space-y-3">
        {items.map(({ item, number }) => (
          <ReviewCard
            key={item.question.id}
            item={item}
            number={number}
            transcript={[]}
            active={item.question.id === active.item.question.id}
            onSelect={() => setActiveId(item.question.id)}
          />
        ))}
      </div>
    </div>
  );
}

export function MultiMockResultsView({
  title,
  listeningScore,
  readingScore,
  writingScore,
  speakingScore,
  overallScore,
  items,
}: {
  examType?: "ielts";
  title: string;
  listeningScore: number | null;
  readingScore: number | null;
  writingScore: number | null;
  speakingScore: number | null;
  overallScore: number | null;
  items: ReviewItem[];
}) {
  const correctCount = items.filter((i) => i.isCorrect).length;
  const fourSkills = writingScore !== null && speakingScore !== null;

  // One recording per listening part, with the questions it answers.
  const recordings = React.useMemo(() => {
    const byGroup = new Map<
      string,
      {
        part: number;
        title: string;
        src: string | null;
        segments: TranscriptSegment[];
        evidence: { label: string; quote: string | null }[];
      }
    >();
    items.forEach(({ question: q }, idx) => {
      if (q.skill !== "listening") return;
      const id = groupOf(q);
      const rec = byGroup.get(id) ?? {
        part: q.part_number,
        title: q.passage_title ?? "",
        src: q.audio_url,
        segments: [],
        evidence: [],
      };
      if (q.transcript.length > 0) rec.segments = q.transcript;
      rec.evidence.push({ label: `Q${idx + 1}`, quote: q.evidence_quote });
      byGroup.set(id, rec);
    });
    return byGroup;
  }, [items]);
  const passages = React.useMemo(() => {
    const byPassage = new Map<string, { item: ReviewItem; number: number }[]>();
    items.forEach((item, idx) => {
      if (item.question.skill !== "reading") return;
      const id = groupOf(item.question);
      byPassage.set(id, [...(byPassage.get(id) ?? []), { item, number: idx + 1 }]);
    });
    return [...byPassage];
  }, [items]);
  const playable = [...recordings].filter(([, r]) => r.src || r.segments.length > 0);
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <Badge variant="outline" className="w-fit uppercase">
            IELTS Mock Score Report
          </Badge>
          <CardTitle className="mt-2 text-2xl">{title}</CardTitle>
          <CardDescription>
            {correctCount}/{items.length} objective questions answered correctly
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
          <div className="rounded-xl border bg-muted/40 p-4">
            <p className="text-xs text-muted-foreground">
              {fourSkills ? "Overall" : "Listening + Reading"}
            </p>
            <p className="mt-1 font-mono text-3xl font-bold text-primary">
              {overallScore ?? "—"}
            </p>
          </div>
          <div className="rounded-xl border bg-muted/40 p-4">
            <p className="text-xs text-muted-foreground">Listening</p>
            <p className="mt-1 font-mono text-2xl font-bold">{listeningScore ?? "—"}</p>
          </div>
          <div className="rounded-xl border bg-muted/40 p-4">
            <p className="text-xs text-muted-foreground">Reading</p>
            <p className="mt-1 font-mono text-2xl font-bold">{readingScore ?? "—"}</p>
          </div>
          <div className="rounded-xl border bg-muted/40 p-4">
            <p className="text-xs text-muted-foreground">Writing</p>
            <p className="mt-1 font-mono text-2xl font-bold">{writingScore ?? "—"}</p>
          </div>
          <div className="rounded-xl border bg-muted/40 p-4">
            <p className="text-xs text-muted-foreground">Speaking</p>
            <p className="mt-1 font-mono text-2xl font-bold">{speakingScore ?? "—"}</p>
          </div>
          {!fourSkills && (
            <p className="col-span-full text-xs text-muted-foreground">
              Writing and Speaking were not fully graded, so this band covers Listening and Reading
              only.
            </p>
          )}
        </CardContent>
      </Card>

      {playable.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Listening Recordings and Transcripts</h2>
          <p className="text-sm text-muted-foreground">
            Click any line to hear it. Highlighted lines contain an answer.
          </p>
          {playable.map(([id, rec]) => (
            <details key={id} className="rounded-xl border bg-card p-4">
              <summary className="cursor-pointer font-medium">
                Part {rec.part}
                {rec.title && ` · ${rec.title}`}
              </summary>
              <div className="mt-3">
                <ExamAudioPlayer src={rec.src} segments={rec.segments} evidence={rec.evidence} />
              </div>
            </details>
          ))}
        </div>
      )}

      <div className="space-y-3">
        <h2 className="text-lg font-semibold">Listening Answers</h2>
        {items.map(
          (item, idx) =>
            item.question.skill === "listening" && (
              <ReviewCard
                key={item.question.id}
                item={item}
                number={idx + 1}
                transcript={recordings.get(groupOf(item.question))?.segments ?? []}
              />
            ),
        )}
      </div>

      <div className="space-y-6">
        <h2 className="text-lg font-semibold">Reading Answers</h2>
        {passages.map(([id, group]) => (
          <ReadingReview key={id} items={group} />
        ))}
      </div>
    </div>
  );
}
