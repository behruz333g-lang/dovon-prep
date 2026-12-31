"use client";

import * as React from "react";
import { Loader2, RotateCcw } from "lucide-react";
import { StructuredMarkdown } from "@/components/shared/structured-markdown";
import { Button } from "@/components/ui/button";
import { stabilizeStreaming } from "@/lib/ai/tutor-stream";

/** The answer while it is being written, or a waiting line before its first words. */
export function StreamingAnswer({ text, className }: { text: string; className?: string }) {
  if (!text) {
    return (
      <div role="status" className="flex items-center gap-2 text-xs text-[#475569]">
        <Loader2 className="size-4 animate-spin text-[#0B1B34]" />
        <span>Orbis AI is thinking...</span>
      </div>
    );
  }
  return (
    <div aria-busy="true">
      <StructuredMarkdown content={stabilizeStreaming(text)} className={className} />
      <span className="mt-1 inline-block h-4 w-1.5 animate-pulse rounded-sm bg-[#8F7448]" />
    </div>
  );
}

export function FollowUpChips({
  chips,
  disabled,
  onPick,
}: {
  chips: string[] | undefined;
  disabled: boolean;
  onPick: (chip: string) => void;
}) {
  if (!chips?.length) return null;
  return (
    <div className="mt-3 flex flex-wrap gap-1.5">
      {chips.map((chip) => (
        <button
          key={chip}
          type="button"
          disabled={disabled}
          onClick={() => onPick(chip)}
          className="rounded-full border border-[#CBD5E1] bg-white px-3 py-1 text-left text-xs font-medium text-[#0B1B34] transition-colors hover:border-[#0B1B34] hover:bg-[#EEF2F7] disabled:opacity-50"
        >
          {chip}
        </button>
      ))}
    </div>
  );
}

export function AnswerNote({ stopped, usedFastModel }: { stopped?: boolean; usedFastModel?: boolean }) {
  const note = stopped
    ? "You stopped this answer."
    : usedFastModel
      ? "The advanced model was busy, so the fast model answered."
      : null;
  return note ? <p className="mt-2 text-[11px] text-[#64748B]">{note}</p> : null;
}

export function TutorFailure({
  failure,
  onRetry,
}: {
  failure: { error: string; retryable: boolean } | null;
  onRetry: () => void;
}) {
  if (!failure) return null;
  return (
    <div
      role="alert"
      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#9B2226]/25 bg-[#FDF0F0] px-4 py-3 text-xs text-[#7A1B1F]"
    >
      <span className="min-w-0 flex-1">{failure.error}</span>
      {failure.retryable && (
        <Button type="button" size="xs" variant="outline" onClick={onRetry} className="gap-1.5 bg-white">
          <RotateCcw className="size-3" /> Retry
        </Button>
      )}
    </div>
  );
}
