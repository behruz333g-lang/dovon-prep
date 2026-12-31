"use client";

import * as React from "react";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { toast } from "sonner";
import { submitLessonQuizAction } from "@/app/lessons/actions";
import { LessonInline } from "@/components/lessons/lesson-inline";
import { Button } from "@/components/ui/button";
import { QUIZ_PASS_SCORE, type LessonQuizQuestion, type QuizResult } from "@/lib/lessons/types";
import { cn } from "@/lib/utils";

export function MasteryCheck({
  id,
  lessonId,
  questions,
  bestScore,
  completed,
  onCompleted,
}: {
  id: string;
  lessonId: string;
  questions: LessonQuizQuestion[];
  bestScore: number | null;
  completed: boolean;
  onCompleted: () => void;
}) {
  const [answers, setAnswers] = React.useState<(number | null)[]>(() => questions.map(() => null));
  const [result, setResult] = React.useState<QuizResult | null>(null);
  const [pending, startTransition] = React.useTransition();
  const answered = answers.filter((answer) => answer !== null).length;

  function submit() {
    const complete = answers.filter((answer): answer is number => answer !== null);
    if (complete.length !== questions.length) return;
    startTransition(async () => {
      const response = await submitLessonQuizAction(lessonId, complete);
      if (!response.ok) {
        toast.error(response.error);
        return;
      }
      setResult(response.result);
      if (response.result.completed) onCompleted();
      if (response.result.xp_awarded > 0) toast.success(`Lesson completed. +${response.result.xp_awarded} XP`);
    });
  }

  function retry() {
    setAnswers(questions.map(() => null));
    setResult(null);
  }

  return (
    <section id={id} className="mt-12 scroll-mt-20 rounded-xl border border-[#CBD5E1] bg-white p-5 sm:p-7">
      <h2 className="orbis-serif text-2xl font-semibold text-[#0B1B34]">Mastery Check</h2>
      <p className="mt-1 text-sm text-[#475569]">
        Answer {QUIZ_PASS_SCORE} of {questions.length} correctly to complete the lesson.
        {completed && !result && bestScore !== null && ` Your best score is ${bestScore}/${questions.length}.`}
      </p>

      <div className="mt-6 space-y-8">
        {questions.map((question, index) => {
          const outcome = result?.results[index];
          return (
            <fieldset key={index} disabled={pending || result !== null}>
              <legend className="text-[15px] leading-7 text-[#0A1220]">
                <span className="mr-2 font-semibold text-[#735C36]">{index + 1}.</span>
                <LessonInline text={question.prompt} />
              </legend>
              <div className="mt-3 space-y-2">
                {question.options.map((option, optionIndex) => {
                  const chosen = answers[index] === optionIndex;
                  const isKey = outcome?.answer === optionIndex;
                  const isWrongChoice = Boolean(outcome && chosen && !outcome.is_correct);
                  return (
                    <label
                      key={optionIndex}
                      className={cn(
                        "flex items-start gap-3 rounded-lg border px-3.5 py-2.5 text-sm leading-6 transition-colors has-focus-visible:ring-2 has-focus-visible:ring-[#8F7448]",
                        isKey
                          ? "border-[#15623B] bg-[#F0F9F4]"
                          : isWrongChoice
                            ? "border-[#B42318] bg-[#FEF3F2]"
                            : chosen
                              ? "border-[#0B1B34] bg-[#EEF2F7]"
                              : "border-[#E2E8F0]",
                        !result && "cursor-pointer hover:border-[#64748B]",
                      )}
                    >
                      <input
                        type="radio"
                        name={`${lessonId}-${index}`}
                        checked={chosen}
                        onChange={() =>
                          setAnswers((current) => current.map((value, i) => (i === index ? optionIndex : value)))
                        }
                        className="mt-1.5 accent-[#0B1B34]"
                      />
                      <span className="min-w-0 flex-1"><LessonInline text={option} /></span>
                      {isKey && <CheckCircle2 aria-label="Correct answer" className="mt-1 size-4 shrink-0 text-[#15623B]" />}
                      {isWrongChoice && (
                        <XCircle aria-label="Your answer is incorrect" className="mt-1 size-4 shrink-0 text-[#B42318]" />
                      )}
                    </label>
                  );
                })}
              </div>
              {outcome?.explanation && (
                <div className="mt-3 border-l-2 border-[#8F7448] pl-4 text-sm leading-7 text-[#475569]">
                  <LessonInline text={outcome.explanation} />
                </div>
              )}
            </fieldset>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-5" aria-live="polite">
        {result ? (
          <>
            <p className="text-sm text-[#0A1220]">
              <strong className="font-semibold">
                {result.score}/{questions.length}.
              </strong>{" "}
              {result.passed
                ? "Lesson mastered."
                : result.results.some((item) => item.answer === null)
                  ? "Review the sections behind the missed questions, then try again. Answers appear once you pass or after three attempts."
                  : "Read the explanations, then try again."}
            </p>
            <Button variant="outline" onClick={retry}>
              {result.passed ? "Practice again" : "Try again"}
            </Button>
          </>
        ) : (
          <>
            <p className="text-sm text-[#64748B]">
              {answered} of {questions.length} answered
            </p>
            <Button onClick={submit} disabled={pending || answered !== questions.length}>
              {pending && <Loader2 className="size-4 animate-spin" />}
              Check answers
            </Button>
          </>
        )}
      </div>
    </section>
  );
}
