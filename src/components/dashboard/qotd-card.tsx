"use client";

import * as React from "react";
import { CheckCircle2, Sparkles, XCircle } from "lucide-react";
import { toast } from "sonner";
import { AskAiDrawer } from "@/components/ai/ask-ai-drawer";
import { MathText } from "@/components/math/math-text";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/lib/i18n/provider";
import type { ExamTrack } from "@/lib/questions";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

export interface QotdQuestion {
  slot: "slot_1" | "slot_2";
  source: "sat_questions" | "exam_questions";
  id: string;
  section?: string;
  skill?: string;
  domain?: string;
  part_number?: number;
  question_type?: string;
  difficulty?: string;
  passage?: string | null;
  passage_or_transcript?: string | null;
  question_text: string;
  options_json: Record<string, string> | string[] | null;
}

export interface QotdAttemptSummary {
  selected_answer: string;
  is_correct: boolean;
  xp_awarded: number;
  correct_answer?: string;
  explanation?: string;
}

export interface QotdData {
  qotd_date: string;
  slot_1: QotdQuestion | null;
  slot_2: QotdQuestion | null;
  attempt_1: QotdAttemptSummary | null;
  attempt_2: QotdAttemptSummary | null;
}

function getSlotTitle(examType: ExamTrack, slot: "slot_1" | "slot_2"): string {
  if (examType === "sat") return slot === "slot_1" ? "Reading & Writing" : "Math";
  return slot === "slot_1" ? "Reading" : "Listening";
}

function normalizeOptions(raw: QotdQuestion["options_json"]): { key: string; label: string }[] {
  if (!raw) return [];
  if (Array.isArray(raw)) {
    return raw.filter((v): v is string => typeof v === "string").map((v) => ({ key: v, label: v }));
  }
  return Object.entries(raw)
    .filter(([, v]) => typeof v === "string")
    .map(([key, label]) => ({ key, label }));
}

export function QotdCard({
  examType,
  initialData,
}: {
  examType: ExamTrack;
  initialData: QotdData | null;
}) {
  const { locale } = useI18n();
  const [data, setData] = React.useState<QotdData | null>(initialData);
  const [activeSlot, setActiveSlot] = React.useState<"slot_1" | "slot_2" | null>(null);
  const [answer, setAnswer] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);

  const activeQuestion =
    activeSlot === "slot_1" ? data?.slot_1 ?? null : activeSlot === "slot_2" ? data?.slot_2 ?? null : null;
  const activeAttempt =
    activeSlot === "slot_1" ? data?.attempt_1 ?? null : activeSlot === "slot_2" ? data?.attempt_2 ?? null : null;

  function openSlot(slot: "slot_1" | "slot_2") {
    setActiveSlot(slot);
    setAnswer("");
  }

  async function handleSubmit() {
    if (!activeSlot || !activeQuestion || !answer.trim()) return;
    setSubmitting(true);
    const supabase = createClient();
    const { data: res, error } = await supabase.rpc("submit_qotd_answer", {
      p_exam_type: examType,
      p_slot: activeSlot,
      p_question_id: activeQuestion.id,
      p_answer: answer.trim(),
    });
    setSubmitting(false);

    if (error || !res) {
      toast.error(error?.message ?? "Failed to submit answer");
      return;
    }

    const parsed = res as unknown as {
      is_correct: boolean;
      correct_answer: string;
      explanation: string;
      xp_awarded: number;
    };

    const summary: QotdAttemptSummary = {
      selected_answer: answer.trim(),
      is_correct: parsed.is_correct,
      xp_awarded: parsed.xp_awarded,
      correct_answer: parsed.correct_answer,
      explanation: parsed.explanation,
    };

    setData((prev) =>
      prev
        ? {
            ...prev,
            attempt_1: activeSlot === "slot_1" ? summary : prev.attempt_1,
            attempt_2: activeSlot === "slot_2" ? summary : prev.attempt_2,
          }
        : prev,
    );

    if (parsed.xp_awarded > 0) {
      toast.success(
        parsed.is_correct
          ? `Correct! +${parsed.xp_awarded} XP earned.`
          : `Saved! +${parsed.xp_awarded} XP participation.`,
      );
    }
  }

  const slots: { slot: "slot_1" | "slot_2"; q: QotdQuestion | null; att: QotdAttemptSummary | null }[] = [
    { slot: "slot_1", q: data?.slot_1 ?? null, att: data?.attempt_1 ?? null },
    { slot: "slot_2", q: data?.slot_2 ?? null, att: data?.attempt_2 ?? null },
  ];

  const options = activeQuestion ? normalizeOptions(activeQuestion.options_json) : [];
  const passageText = activeQuestion?.passage ?? activeQuestion?.passage_or_transcript ?? null;

  return (
    <>
      <Card className="orbis-card flex h-full flex-col">
        <CardHeader className="border-b border-[#E5DEC9]/70 pb-3.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <CardTitle className="orbis-serif flex items-center gap-2 text-lg font-semibold uppercase tracking-[0.04em] text-[#0F213B]">
                <Sparkles className="size-4 text-[#B89352]" />
                {locale === "uz" ? "Kun savollari" : "Question of the Day"}
              </CardTitle>
              <CardDescription className="mt-0.5 text-xs text-[#4C5768]">
                {locale === "uz"
                  ? "Har kuni 2 ta savol yeching va +15 XP oling"
                  : "Solve today's 2 daily challenges for +15 XP each"}
              </CardDescription>
            </div>
            <Badge
              variant="outline"
              className="border-[#DFC99B] bg-[#F6EFE0] font-mono text-[11px] font-semibold text-[#0F213B]"
            >
              {data?.qotd_date ?? ""}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="grid flex-1 grid-cols-1 divide-y divide-[#E5DEC9] pt-5 md:grid-cols-2 md:divide-x md:divide-y-0">
          {slots.map(({ slot, q, att }, idx) => (
            <div
              key={slot}
              className={cn(
                "flex h-full flex-col justify-between py-4 first:pt-0 last:pb-0 md:py-0",
                idx === 0 ? "md:pr-6" : "md:pl-6",
              )}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#0F213B]">
                    {getSlotTitle(examType, slot)}
                  </span>
                  {att ? (
                    <Badge
                      className={cn(
                        "gap-1 text-[11px] font-medium",
                        att.is_correct
                          ? "border border-[#1E6049]/30 bg-[#E9F4EF] text-[#1E6049] hover:bg-[#E9F4EF]"
                          : "border border-[#A66D1F]/30 bg-[#FBF3E4] text-[#A66D1F] hover:bg-[#FBF3E4]",
                      )}
                    >
                      <CheckCircle2 className="size-3" />
                      {att.is_correct ? "Solved ✓" : "Attempted"}
                    </Badge>
                  ) : (
                    <Badge
                      variant="outline"
                      className="border-[#E5DEC9] bg-[#F5F1E8]/60 text-[10px] capitalize text-[#4C5768]"
                    >
                      {q?.difficulty ?? "medium"}
                    </Badge>
                  )}
                </div>

                {q ? (
                  <div className="line-clamp-4 text-sm leading-relaxed text-[#141D2B]">
                    <MathText text={q.question_text} />
                  </div>
                ) : (
                  <p className="text-sm text-[#7C8492]">No question available today.</p>
                )}
              </div>

              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={!q}
                onClick={() => openSlot(slot)}
                className={cn(
                  "mt-5 w-fit rounded-lg px-5 text-xs font-semibold transition-colors",
                  att
                    ? "border-[#D4C9AF] bg-[#F5F1E8] text-[#0F213B] hover:bg-[#EBE4D6]"
                    : "border-[#0F213B] bg-transparent text-[#0F213B] hover:bg-[#0F213B] hover:text-[#FFFDF9]",
                )}
              >
                {att ? (locale === "uz" ? "Yechimni ko‘rish" : "View Solution") : locale === "uz" ? "Javob berish" : "Answer"}
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      <Dialog open={activeSlot !== null} onOpenChange={(open) => !open && setActiveSlot(null)}>
        <DialogContent className="max-h-[88vh] max-w-2xl overflow-y-auto">
          {activeQuestion && activeSlot && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{getSlotTitle(examType, activeSlot)}</Badge>
                  {activeQuestion.domain && <Badge variant="outline">{activeQuestion.domain}</Badge>}
                </div>
                <DialogTitle className="pt-1 text-lg">
                  {locale === "uz" ? "Kun savoli" : "Question of the Day"}
                </DialogTitle>
                <DialogDescription>
                  {activeAttempt
                    ? "Your daily challenge result & explanation"
                    : "Select or type your answer below"}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                {passageText && (
                  <div className="max-h-52 overflow-y-auto rounded-lg border bg-muted/40 p-3 text-sm leading-relaxed whitespace-pre-line">
                    <MathText text={passageText} />
                  </div>
                )}

                <div className="text-base font-medium leading-relaxed">
                  <MathText text={activeQuestion.question_text} />
                </div>

                {options.length > 0 ? (
                  <div className="space-y-2">
                    {options.map((opt) => {
                      const picked = (activeAttempt?.selected_answer ?? answer) === opt.key;
                      const isCorrectOpt =
                        activeAttempt?.correct_answer &&
                        activeAttempt.correct_answer.trim().toLowerCase() === opt.key.trim().toLowerCase();
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          disabled={Boolean(activeAttempt)}
                          onClick={() => setAnswer(opt.key)}
                          className={cn(
                            "flex w-full items-start gap-2.5 rounded-xl border p-3 text-left text-sm transition",
                            !activeAttempt && picked && "border-[#0F213B] bg-[#E8EDF4]/70",
                            !activeAttempt && !picked && "border-[#E5DEC9] bg-[#FFFDF9] hover:bg-[#F5F1E8]",
                            activeAttempt && isCorrectOpt && "border-[#1E6049] bg-[#E9F4EF]",
                            activeAttempt && picked && !activeAttempt.is_correct && "border-[#9E2F36] bg-[#FBECEE]",
                          )}
                        >
                          {opt.key !== opt.label && (
                            <span className="font-mono font-semibold">{opt.key}.</span>
                          )}
                          <span className="flex-1">
                            <MathText text={opt.label} />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <Input
                    value={activeAttempt ? activeAttempt.selected_answer : answer}
                    disabled={Boolean(activeAttempt)}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder="Type your exact answer..."
                  />
                )}

                {!activeAttempt ? (
                  <Button
                    type="button"
                    disabled={!answer.trim() || submitting}
                    onClick={() => void handleSubmit()}
                    className="w-full"
                  >
                    {submitting ? "Checking..." : "Submit Answer"}
                  </Button>
                ) : (
                  <div className="space-y-3 rounded-xl border bg-muted/40 p-4 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-semibold">
                        {activeAttempt.is_correct ? (
                          <>
                            <CheckCircle2 className="size-4 text-[#1E6049]" />
                            <span className="text-[#1E6049]">Correct!</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="size-4 text-[#9E2F36]" />
                            <span className="text-[#9E2F36]">
                              Incorrect {activeAttempt.correct_answer ? `— Answer: ${activeAttempt.correct_answer}` : ""}
                            </span>
                          </>
                        )}
                      </div>
                      <AskAiDrawer
                        examType={examType}
                        contextType={activeQuestion.source === "sat_questions" ? "sat_question" : "exam_question"}
                        contextId={activeQuestion.id}
                        questionPreview={activeQuestion.question_text}
                        selectedAnswer={activeAttempt.selected_answer}
                        knownExplanation={activeAttempt.explanation ?? ""}
                        buttonSize="xs"
                      />
                    </div>
                    {activeAttempt.explanation && (
                      <div className="leading-relaxed text-muted-foreground">
                        <MathText text={activeAttempt.explanation} />
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
