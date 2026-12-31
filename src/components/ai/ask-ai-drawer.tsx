"use client";

import * as React from "react";
import { Bot, Send, Sparkles, Square, X } from "lucide-react";
import {
  AnswerNote,
  FollowUpChips,
  StreamingAnswer,
  TutorFailure,
} from "@/components/ai/tutor-answer";
import { useTutorChat } from "@/components/ai/use-tutor-chat";
import { MathText } from "@/components/math/math-text";
import { UpgradeModal } from "@/components/paywall/upgrade-modal";
import { StructuredMarkdown } from "@/components/shared/structured-markdown";
import { isUnlimited } from "@/lib/access/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

interface AskAiDrawerProps {
  examType: "sat" | "ielts";
  contextType: "sat_question" | "exam_question";
  contextId: string;
  questionPreview: string;
  isMathOrDesmos?: boolean;
  selectedAnswer?: string | null;
  /** Button text; the default comes from the dictionary. */
  label?: string;
  /** Sent as soon as the drawer opens for the first time. */
  openingQuestion?: string;
  buttonVariant?: "default" | "outline" | "secondary" | "ghost";
  buttonSize?: "default" | "sm" | "xs";
}

export function AskAiDrawer({
  examType,
  contextType,
  contextId,
  questionPreview,
  isMathOrDesmos = false,
  selectedAnswer = null,
  label,
  openingQuestion,
  buttonVariant = "outline",
  buttonSize = "sm",
}: AskAiDrawerProps) {
  const { t } = useI18n();
  const aiCopy = t.portal.ecosystem.askAi;

  const [open, setOpen] = React.useState(false);
  const [upgradeOpen, setUpgradeOpen] = React.useState(false);
  const [input, setInput] = React.useState("");
  const chat = useTutorChat({ upgradeRequired: () => setUpgradeOpen(true) });
  const endRef = React.useRef<HTMLDivElement>(null);
  const { busy, messages, remaining } = chat;

  // A different question on the same screen starts a new conversation.
  const openChat = React.useRef(chat.open);
  React.useEffect(() => {
    openChat.current(null);
  }, [contextId]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  React.useEffect(() => {
    endRef.current?.scrollIntoView({ block: "nearest" });
  }, [messages.length, busy]);

  function sendPrompt(promptText: string) {
    const text = promptText.trim();
    if (!text || busy) return;
    setInput("");
    chat.send(
      { examType, message: text, mode: "standard", contextType, contextId, selectedAnswer },
      { content: text },
    );
  }

  function openDrawer() {
    setOpen(true);
    if (openingQuestion && messages.length === 0) sendPrompt(openingQuestion);
  }

  const chips = [
    {
      label: aiCopy.chipExplainSimple,
      prompt: "Explain this question clearly step by step in plain English.",
    },
    {
      label: aiCopy.chipWhyWrong,
      prompt: selectedAnswer
        ? `I chose "${selectedAnswer}". What key detail decides whether that is right?`
        : "Why are the main distractor options in this question incorrect?",
    },
    {
      label: isMathOrDesmos ? aiCopy.chipShortcut : aiCopy.chipEvidence,
      prompt: isMathOrDesmos
        ? "How can I solve this faster using Desmos or an algebraic shortcut?"
        : "Point me to the exact textual evidence that decides this question.",
    },
    {
      label: aiCopy.chipSimilar,
      prompt: "Create one similar practice question on this same concept. Wait for my answer before you solve it.",
    },
  ];

  return (
    <>
      <Button
        type="button"
        variant={buttonVariant}
        size={buttonSize}
        onClick={openDrawer}
        className="gap-1.5 border-[#CBD5E1] bg-[#EEF2F7]/60 text-[#0B1B34] hover:bg-[#EEF2F7]"
      >
        <Sparkles className="size-3.5 text-[#8F7448]" />
        <span>{label ?? aiCopy.drawerOpen}</span>
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-[#0B1B34]/35 backdrop-blur-xs"
            onClick={() => setOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label={aiCopy.drawerTitle}
            className="relative z-10 flex h-dvh w-full max-w-lg flex-col border-l border-[#E2E8F0] bg-[#FFFFFF] text-left text-[#0A1220] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#F7F8FA] px-4 py-3">
              <div className="flex items-center gap-2">
                <Bot className="size-5 text-[#0B1B34]" />
                <div>
                  <p className="text-sm font-semibold text-[#0B1B34]">{aiCopy.drawerTitle}</p>
                  {remaining !== null && (
                    <p className="text-[11px] text-[#475569]">
                      Remaining today:{" "}
                      <strong className="font-mono">
                        {isUnlimited(remaining) ? "Unlimited" : remaining}
                      </strong>{" "}
                      · Synced to AI Tutor
                    </p>
                  )}
                </div>
              </div>
              <Button
                type="button"
                size="icon-xs"
                variant="ghost"
                onClick={() => setOpen(false)}
                aria-label="Close"
              >
                <X className="size-4" />
              </Button>
            </div>

            <div className="space-y-3 border-b border-[#E2E8F0] bg-[#F7F8FA]/50 px-4 py-3">
              <div className="line-clamp-3 rounded-xl border border-[#E2E8F0] bg-white p-2.5 text-xs text-[#475569]">
                <MathText text={questionPreview} />
              </div>
              {messages.length === 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {chips.map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      disabled={busy}
                      onClick={() => sendPrompt(chip.prompt)}
                      className="rounded-full border border-[#CBD5E1] bg-white px-2.5 py-1 text-xs font-medium text-[#0B1B34] transition hover:border-[#0B1B34] hover:bg-[#EEF2F7] disabled:opacity-50"
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.length === 0 && !busy && (
                <div className="py-10 text-center text-xs text-[#64748B]">
                  <Sparkles className="mx-auto mb-2 size-7 text-[#8F7448]" />
                  <p>{aiCopy.subtitle}</p>
                </div>
              )}
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={cn(
                    "rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                    m.role === "user"
                      ? "ml-8 bg-[#F1F4F8] text-[#0A1220]"
                      : "mr-2 border border-[#E2E8F0] bg-white text-[#0A1220]",
                  )}
                >
                  {m.role === "assistant" ? (
                    <>
                      <StructuredMarkdown content={m.content} className="text-sm leading-relaxed" />
                      <AnswerNote stopped={m.stopped} usedFastModel={m.usedFastModel} />
                      {idx === messages.length - 1 && (
                        <FollowUpChips chips={m.chips} disabled={busy} onPick={sendPrompt} />
                      )}
                    </>
                  ) : (
                    <p className="whitespace-pre-wrap">{m.content}</p>
                  )}
                </div>
              ))}
              {chat.partial !== null && (
                <div className="mr-2 rounded-2xl border border-[#E2E8F0] bg-white px-3.5 py-2.5">
                  <StreamingAnswer text={chat.partial} className="text-sm leading-relaxed" />
                </div>
              )}
              <TutorFailure failure={chat.failure} onRetry={chat.retry} />
              <div ref={endRef} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendPrompt(input);
              }}
              className="flex items-center gap-2 border-t border-[#E2E8F0] bg-[#FFFFFF] p-3"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={aiCopy.inputPlaceholder}
                aria-label={aiCopy.inputPlaceholder}
                className="border-[#CBD5E1] bg-white"
              />
              {busy ? (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={chat.stop}
                  className="shrink-0 gap-1.5"
                >
                  <Square className="size-3 fill-current" /> Stop
                </Button>
              ) : (
                <Button
                  type="submit"
                  size="sm"
                  disabled={!input.trim()}
                  aria-label="Send"
                  className="bg-[#0B1B34] text-[#FFFFFF]"
                >
                  <Send className="size-4" />
                </Button>
              )}
            </form>
          </div>
        </div>
      )}
      <UpgradeModal open={upgradeOpen} onOpenChange={setUpgradeOpen} />
    </>
  );
}
