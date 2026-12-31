"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowUp,
  Bookmark,
  BookOpen,
  ChevronDown,
  Copy,
  History,
  ImagePlus,
  Languages,
  Loader2,
  Plus,
  Square,
  SquarePen,
  Trash2,
  TrendingUp,
  X,
} from "lucide-react";
import { toast } from "sonner";
import {
  AnswerNote,
  FollowUpChips,
  StreamingAnswer,
  TutorFailure,
} from "@/components/ai/tutor-answer";
import { useTutorChat, type TutorMessage, type TutorMode } from "@/components/ai/use-tutor-chat";
import { UpgradeModal } from "@/components/paywall/upgrade-modal";
import { StructuredMarkdown } from "@/components/shared/structured-markdown";
import { formatQuota } from "@/lib/access/types";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { isExamTrack, type ExamTrack } from "@/lib/questions";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import type { Tables } from "@/types/database";

type QuickAction = "how_am_i_doing" | "marked_questions" | "teach_skill" | "vocab_check";

export interface MarkedQuestionRef {
  id: string;
  examType: ExamTrack;
  contextType: "sat_question" | "exam_question";
  label: string;
  preview: string;
}

function getDateBucket(iso: string): "Today" | "Yesterday" | "Older" {
  const d = new Date(iso);
  const now = new Date();
  const diffDays = Math.floor(
    (new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() -
      new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()) /
      86_400_000,
  );
  if (diffDays <= 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  return "Older";
}

function QuotaRing({ pct }: { pct: number }) {
  const clamped = Math.min(100, Math.max(0, pct));
  const r = 7;
  const circ = 2 * Math.PI * r;
  const offset = circ - (clamped / 100) * circ;
  const strokeColor =
    clamped > 40 ? "#0B1B34" : clamped > 15 ? "#8F7448" : "#9B2226";

  return (
    <svg viewBox="0 0 20 20" className="size-4 -rotate-90">
      <circle cx="10" cy="10" r={r} fill="none" stroke="#E2E8F0" strokeWidth="2.4" />
      <circle
        cx="10"
        cy="10"
        r={r}
        fill="none"
        stroke={strokeColor}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={offset}
      />
    </svg>
  );
}

export function AskAiChatClient({
  activeExam,
  initialRemaining,
  initialLimit,
  initialThreads,
  markedQuestions,
}: {
  activeExam: string | null | undefined;
  initialRemaining: number;
  initialLimit: number;
  initialThreads: Tables<"ai_tutor_threads">[];
  markedQuestions: MarkedQuestionRef[];
}) {
  const [examType, setExamType] = React.useState<ExamTrack>(
    isExamTrack(activeExam) ? activeExam : "sat",
  );
  const [threads, setThreads] = React.useState<Tables<"ai_tutor_threads">[]>(initialThreads);
  const [activeThreadId, setActiveThreadId] = React.useState<string | null>(null);
  const [activeTitle, setActiveTitle] = React.useState<string>("New chat");
  const [loadingThread, setLoadingThread] = React.useState(false);

  const [input, setInput] = React.useState("");
  const [mode, setMode] = React.useState<TutorMode>("standard");
  const [upgradeOpen, setUpgradeOpen] = React.useState(false);
  const [mobileHistoryOpen, setMobileHistoryOpen] = React.useState(false);
  const [attachOpen, setAttachOpen] = React.useState(false);

  // Attachments
  const [attachedImage, setAttachedImage] = React.useState<{
    base64: string;
    mimeType: "image/png" | "image/jpeg" | "image/webp";
    previewUrl: string;
  } | null>(null);
  const [attachedMarked, setAttachedMarked] = React.useState<MarkedQuestionRef | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Quota
  const chat = useTutorChat({
    meta: (meta) => {
      setActiveThreadId(meta.threadId);
      if (meta.threadTitle) setActiveTitle(meta.threadTitle);
      const nowIso = new Date().toISOString();
      setThreads((prev) => {
        const known = prev.find((t) => t.id === meta.threadId);
        const row: Tables<"ai_tutor_threads"> = known ?? {
          id: meta.threadId,
          user_id: "",
          exam_type: sentContext.current.examType,
          title: meta.threadTitle ?? "New chat",
          preview_text: "",
          source_question_id: sentContext.current.questionId,
          source_label: meta.sourceLabel,
          created_at: nowIso,
          updated_at: nowIso,
        };
        return [{ ...row, updated_at: nowIso }, ...prev.filter((t) => t.id !== meta.threadId)];
      });
    },
    answer: (id, text) =>
      setThreads((prev) =>
        prev.map((t) =>
          t.id === id ? { ...t, preview_text: text.replace(/[#*_`$]/g, "").slice(0, 120) } : t,
        ),
      ),
    failed: (id) => {
      // A new chat whose first answer broke off is removed by the server.
      setActiveThreadId(null);
      setActiveTitle("New chat");
      setThreads((prev) => prev.filter((t) => t.id !== id));
    },
    upgradeRequired: () => setUpgradeOpen(true),
  });
  const { messages, busy: sending } = chat;
  /** What the running request is about, for the new row in the history list. */
  const sentContext = React.useRef<{ examType: ExamTrack; questionId: string | null }>({
    examType,
    questionId: null,
  });
  const remainingQuota = chat.remaining ?? initialRemaining;
  const maxQuota = Math.max(1, chat.limit ?? initialLimit);
  const quotaPct = Math.round((Math.max(0, remainingQuota) / Math.max(1, maxQuota)) * 100);

  const scrollEndRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, sending]);

  function startNewChat() {
    setActiveThreadId(null);
    setActiveTitle("New chat");
    chat.open(null);
    setAttachedImage(null);
    setAttachedMarked(null);
    setMobileHistoryOpen(false);
  }

  async function selectThread(th: Tables<"ai_tutor_threads">) {
    setActiveThreadId(th.id);
    setActiveTitle(th.title);
    chat.open(th.id);
    if (isExamTrack(th.exam_type)) setExamType(th.exam_type);
    setMobileHistoryOpen(false);
    setLoadingThread(true);
    try {
      const res = await fetch(`/api/ai/ask-tutor?threadId=${encodeURIComponent(th.id)}`);
      const data = (await res.json()) as {
        ok?: boolean;
        messages?: TutorMessage[];
      };
      // Skipped when the student has already moved to another chat.
      if (chat.threadId.current !== th.id) return;
      if (res.ok && data.ok && Array.isArray(data.messages)) {
        chat.open(th.id, data.messages);
      } else {
        toast.error("This chat could not be loaded.");
      }
    } catch {
      toast.error("This chat could not be loaded.");
    } finally {
      setLoadingThread(false);
    }
  }

  async function deleteThread(id: string) {
    const supabase = createClient();
    const { error } = await supabase.from("ai_tutor_threads").delete().eq("id", id);
    if (error) {
      toast.error(error.message);
      return;
    }
    setThreads((prev) => prev.filter((t) => t.id !== id));
    if (activeThreadId === id) {
      startNewChat();
    }
    toast.success("Thread deleted");
  }

  async function handleImageSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      toast.error("Image must be 3 MB or smaller.");
      return;
    }
    if (
      file.type !== "image/png" &&
      file.type !== "image/jpeg" &&
      file.type !== "image/webp"
    ) {
      toast.error("Supported image formats: PNG, JPEG, WebP.");
      return;
    }
    const mimeType = file.type;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result ?? "");
      const base64 = dataUrl.split(",")[1] ?? "";
      if (!base64) return;
      setAttachedImage({ base64, mimeType, previewUrl: dataUrl });
      setAttachOpen(false);
    };
    reader.readAsDataURL(file);
  }

  function sendPrompt(opts: { text?: string; quickAction?: QuickAction }) {
    if (sending) return;
    const text = (opts.text ?? input).trim();
    if (!text && !opts.quickAction && !attachedImage && !attachedMarked) return;

    const displayUserText =
      text ||
      (opts.quickAction === "how_am_i_doing"
        ? "How am I doing?"
        : opts.quickAction === "marked_questions"
          ? "My marked questions"
          : opts.quickAction === "teach_skill"
            ? "Teach me a skill"
            : opts.quickAction === "vocab_check"
              ? "Vocabulary check"
              : attachedMarked
                ? "Help me review this question"
                : "Explain this question screenshot");

    // A chat that began on a question keeps that question in later turns.
    const thread = threads.find((t) => t.id === activeThreadId);
    const threadExam = thread && isExamTrack(thread.exam_type) ? thread.exam_type : examType;
    const question = attachedMarked
      ? { id: attachedMarked.id, type: attachedMarked.contextType, exam: attachedMarked.examType }
      : thread?.source_question_id && !attachedImage && !opts.quickAction
        ? {
            id: thread.source_question_id,
            type: threadExam === "sat" ? "sat_question" : "exam_question",
            exam: threadExam,
          }
        : null;
    const exam = question?.exam ?? examType;
    sentContext.current = { examType: exam, questionId: question?.id ?? null };

    chat.send(
      {
        examType: exam,
        message: text,
        mode,
        quickAction: opts.quickAction ?? null,
        contextType: question?.type ?? "general",
        contextId: question?.id ?? null,
        imageBase64: attachedImage?.base64 ?? null,
        imageMimeType: attachedImage?.mimeType ?? null,
      },
      {
        content: displayUserText,
        mode,
        has_image: Boolean(attachedImage),
        imagePreview: attachedImage?.previewUrl,
      },
    );
    if (!opts.text) setInput("");
    setAttachedImage(null);
    setAttachedMarked(null);
  }

  const groupedThreads = React.useMemo(() => {
    const groups: Record<"Today" | "Yesterday" | "Older", Tables<"ai_tutor_threads">[]> = {
      Today: [],
      Yesterday: [],
      Older: [],
    };
    for (const th of threads) {
      groups[getDateBucket(th.updated_at)].push(th);
    }
    return groups;
  }, [threads]);

  function renderHistorySidebar() {
    return (
      <div className="flex h-full flex-col gap-3 p-3">
        <Button
          type="button"
          variant="secondary"
          onClick={startNewChat}
          className="w-full justify-start gap-2 rounded-xl border border-[#CBD5E1] bg-[#E2E8F0]/75 font-medium text-[#0B1B34] hover:bg-[#E2E8F0]"
        >
          <SquarePen className="size-4" />
          <span>New chat</span>
        </Button>

        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto pr-1">
          {(["Today", "Yesterday", "Older"] as const).map((bucket) => {
            const list = groupedThreads[bucket];
            if (list.length === 0) return null;
            return (
              <div key={bucket} className="space-y-1">
                <p className="px-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#64748B]">
                  {bucket}
                </p>
                {list.map((th) => {
                  const active = activeThreadId === th.id;
                  return (
                    <div
                      key={th.id}
                      className={cn(
                        "group flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 transition",
                        active
                          ? "border border-[#E2E8F0] bg-[#FFFFFF] shadow-xs"
                          : "hover:bg-[#E2E8F0]/45",
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => void selectThread(th)}
                        className="min-w-0 flex-1 text-left"
                      >
                        <p className="truncate text-xs font-semibold text-[#0B1B34]">
                          {th.title}
                        </p>
                        {th.preview_text && (
                          <p className="truncate text-[11px] text-[#64748B]">
                            {th.preview_text}
                          </p>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => void deleteThread(th.id)}
                        aria-label="Delete chat"
                        className="shrink-0 rounded p-1 text-[#64748B] opacity-0 transition group-hover:opacity-100 hover:bg-[#FDF0F0] hover:text-[#9B2226]"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  function renderPillComposer(centered: boolean) {
    return (
      <div className={cn("w-full space-y-2.5", centered ? "mx-auto max-w-2xl" : "mx-auto max-w-3xl")}>
        {(attachedImage || attachedMarked) && (
          <div className="flex flex-wrap items-center gap-2 px-2">
            {attachedImage && (
              <div className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-[#EEF2F7] px-2.5 py-1 text-xs text-[#0B1B34]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={attachedImage.previewUrl}
                  alt="Attached question"
                  className="size-6 rounded object-cover"
                />
                <span>Screenshot attached</span>
                <button
                  type="button"
                  onClick={() => setAttachedImage(null)}
                  className="text-[#475569] hover:text-[#9B2226]"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            )}
            {attachedMarked && (
              <div className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-[#EEF2F7] px-2.5 py-1 text-xs text-[#0B1B34]">
                <Bookmark className="size-3 text-[#8F7448]" />
                <span className="max-w-52 truncate">{attachedMarked.label}</span>
                <button
                  type="button"
                  onClick={() => setAttachedMarked(null)}
                  className="text-[#475569] hover:text-[#9B2226]"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            )}
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendPrompt({});
          }}
          className="flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 shadow-[0_1px_2px_rgba(11,27,52,0.04)] transition-colors focus-within:border-[#0B1B34]"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={(e) => void handleImageSelected(e)}
          />

          <Popover open={attachOpen} onOpenChange={setAttachOpen}>
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="shrink-0 rounded-full text-[#475569] hover:bg-[#F1F4F8] hover:text-[#0B1B34]"
                aria-label="Attach photo or marked question"
              >
                <Plus className="size-4" />
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="w-72 space-y-2 border-[#E2E8F0] bg-[#FFFFFF] p-2.5 text-xs">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left font-medium text-[#0B1B34] hover:bg-[#F7F8FA]"
              >
                <ImagePlus className="size-4 text-[#8F7448]" />
                <div>
                  <p>Upload Question Photo</p>
                  <p className="text-[10px] text-[#64748B]">PNG, JPEG, WebP up to 3 MB</p>
                </div>
              </button>

              {markedQuestions.length > 0 && (
                <div className="border-t border-[#E2E8F0] pt-2">
                  <p className="mb-1 px-2 text-[10px] font-bold uppercase text-[#64748B]">
                    Attach from Marked Questions
                  </p>
                  <div className="max-h-40 space-y-1 overflow-y-auto">
                    {markedQuestions.map((mq) => (
                      <button
                        key={mq.id}
                        type="button"
                        onClick={() => {
                          setAttachedMarked(mq);
                          setAttachOpen(false);
                        }}
                        className="flex w-full flex-col rounded-lg px-2 py-1.5 text-left hover:bg-[#F7F8FA]"
                      >
                        <span className="font-semibold text-[#0B1B34]">{mq.label}</span>
                        <span className="line-clamp-1 text-[11px] text-[#64748B]">
                          {mq.preview}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </PopoverContent>
          </Popover>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me anything"
            className="min-w-0 flex-1 bg-transparent text-sm text-[#0A1220] outline-none placeholder:text-[#64748B]"
          />

          <Popover>
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="xs"
                className="gap-1 rounded-full px-2.5 text-xs font-medium capitalize text-[#475569] hover:bg-[#F1F4F8]"
              >
                <span>{mode}</span>
                <ChevronDown className="size-3" />
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-52 space-y-1 border-[#E2E8F0] bg-[#FFFFFF] p-1.5 text-xs">
              {(
                [
                  { id: "standard", label: "Standard", desc: "Clear direct steps" },
                  { id: "deep", label: "Deep", desc: "Trap analysis + shortcuts" },
                  { id: "socratic", label: "Socratic", desc: "Guided hints first" },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={cn(
                    "flex w-full flex-col rounded-lg px-2.5 py-1.5 text-left transition",
                    mode === m.id ? "bg-[#0B1B34] text-[#FFFFFF]" : "hover:bg-[#F7F8FA]",
                  )}
                >
                  <span className="font-semibold">{m.label}</span>
                  <span className={cn("text-[10px]", mode === m.id ? "text-[#CBD5E1]" : "text-[#64748B]")}>
                    {m.desc}
                  </span>
                </button>
              ))}
            </PopoverContent>
          </Popover>

          {sending ? (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={chat.stop}
              className="h-8 shrink-0 gap-1.5 rounded-lg text-xs"
            >
              <Square className="size-3 fill-current" /> Stop generating
            </Button>
          ) : (
            <Button
              type="submit"
              size="icon-sm"
              disabled={!input.trim() && !attachedImage && !attachedMarked}
              aria-label="Send message"
              className="size-8 shrink-0 rounded-lg bg-[#0B1B34] text-white hover:bg-[#13294B] disabled:opacity-40"
            >
              <ArrowUp className="size-4" />
            </Button>
          )}
        </form>
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100dvh-5.5rem)] min-h-[540px] gap-4 lg:h-[calc(100dvh-3rem)]">
      {/* Left Panel: Thread History Sidebar */}
      <aside className="hidden w-[270px] shrink-0 flex-col rounded-xl border border-[#E2E8F0] bg-[#F7F8FA] md:flex">
        {renderHistorySidebar()}
      </aside>

      {/* Mobile History Slide-Over */}
      {mobileHistoryOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-[#0B1B34]/30 backdrop-blur-xs"
            onClick={() => setMobileHistoryOpen(false)}
          />
          <aside className="relative z-10 w-72 border-r border-[#E2E8F0] bg-[#F7F8FA] shadow-xl">
            {renderHistorySidebar()}
          </aside>
        </div>
      )}

      {/* Right Panel: Main Chat Canvas */}
      <section className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
        {/* Minimal Top Header */}
        <header className="flex shrink-0 items-center justify-between gap-2 border-b border-[#E2E8F0]/70 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon-xs"
              onClick={() => setMobileHistoryOpen(true)}
              className="border-[#CBD5E1] md:hidden"
              aria-label="Chat history"
            >
              <History className="size-3.5" />
            </Button>
            <span className="truncate rounded-full border border-[#E2E8F0] bg-[#F7F8FA] px-3 py-1 text-xs font-semibold text-[#0B1B34]">
              {activeTitle}
            </span>
            <div className="hidden items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#F1F4F8] p-0.5 text-[11px] sm:flex">
              {(["sat", "ielts"] as const).map((tr) => (
                <button
                  key={tr}
                  type="button"
                  onClick={() => setExamType(tr)}
                  className={cn(
                    "rounded-full px-2.5 py-0.5 font-semibold uppercase transition",
                    examType === tr ? "bg-[#0B1B34] text-[#FFFFFF]" : "text-[#475569]",
                  )}
                >
                  {tr}
                </button>
              ))}
            </div>
          </div>

          <Popover>
            <PopoverTrigger asChild>
              <button
                type="button"
                title={`${formatQuota(remainingQuota, maxQuota)} daily AI turns`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F7F8FA]/70 px-3 py-1 font-mono text-xs font-semibold text-[#0B1B34] hover:border-[#8F7448]"
              >
                <QuotaRing pct={quotaPct} />
                <span>{quotaPct}%</span>
              </button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-60 border-[#E2E8F0] bg-[#FFFFFF] p-3 text-xs">
              <p className="font-semibold text-[#0B1B34]">Daily Orbis AI Quota</p>
              <p className="mt-1 text-[#475569]">
                <strong className="font-mono">{formatQuota(remainingQuota, maxQuota)}</strong> turns today.
              </p>
              {remainingQuota <= 2 && (
                <Button asChild size="xs" className="mt-2.5 w-full bg-[#0B1B34] text-[#FFFFFF]">
                  <Link href="/pricing">See plans</Link>
                </Button>
              )}
            </PopoverContent>
          </Popover>
        </header>

        {/* Empty State vs Active Thread Stream */}
        {loadingThread ? (
          <div className="flex flex-1 items-center justify-center text-sm text-[#64748B]">
            <Loader2 className="mr-2 size-4 animate-spin" /> Loading conversation...
          </div>
        ) : messages.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-6 py-8 text-center">
            <h1 className="text-2xl font-semibold tracking-tight text-[#0A1220] md:text-3xl">
              What should we work on today?
            </h1>
            <p className="mt-2 max-w-xl text-sm text-[#475569]">
              Review your practice tests, get any SAT or IELTS question explained, upload a screenshot, or study vocabulary.
            </p>

            <div className="mt-7 w-full">
              {renderPillComposer(true)}
              <p className="mt-2 text-[11px] text-[#64748B]">
                Don&apos;t share any sensitive information.
              </p>
            </div>

            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {(
                [
                  { id: "how_am_i_doing", label: "How am I doing?", icon: TrendingUp },
                  { id: "marked_questions", label: "My marked questions", icon: Bookmark },
                  { id: "teach_skill", label: "Teach me a skill", icon: BookOpen },
                  { id: "vocab_check", label: "Vocabulary check", icon: Languages },
                ] as const
              ).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  disabled={sending}
                  onClick={() => sendPrompt({ quickAction: id })}
                  className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3.5 text-xs font-medium text-[#0B1B34] transition-colors duration-150 hover:border-[#CBD5E1] hover:bg-[#F7F8FA]"
                >
                  <Icon className="size-3.5 text-[#475569]" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-6">
              <div className="mx-auto max-w-3xl space-y-6">
                {messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "flex flex-col",
                      m.role === "user" ? "items-end" : "items-start",
                    )}
                  >
                    {m.role === "user" ? (
                      <div className="max-w-[85%] space-y-2 rounded-2xl bg-[#F1F4F8] px-4 py-3 text-sm text-[#0A1220]">
                        {m.imagePreview && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={m.imagePreview}
                            alt="Uploaded question"
                            className="max-h-48 rounded-lg border border-[#CBD5E1] object-contain"
                          />
                        )}
                        <p className="whitespace-pre-wrap">{m.content}</p>
                      </div>
                    ) : (
                      <div className="group relative w-full rounded-2xl border border-[#E2E8F0]/80 bg-white px-5 py-4">
                        <StructuredMarkdown content={m.content} />
                        <AnswerNote stopped={m.stopped} usedFastModel={m.usedFastModel} />
                        {idx === messages.length - 1 && (
                          <FollowUpChips
                            chips={m.chips}
                            disabled={sending}
                            onPick={(chip) => sendPrompt({ text: chip })}
                          />
                        )}
                        <button
                          type="button"
                          onClick={async () => {
                            await navigator.clipboard.writeText(m.content);
                            toast.success("Copied response");
                          }}
                          className="mt-2 inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium text-[#64748B] opacity-0 transition group-hover:opacity-100 hover:bg-[#F7F8FA] hover:text-[#0B1B34]"
                        >
                          <Copy className="size-3" /> Copy
                        </button>
                      </div>
                    )}
                  </div>
                ))}
                {chat.partial !== null && (
                  <div className="w-full rounded-2xl border border-[#E2E8F0]/80 bg-white px-5 py-4">
                    <StreamingAnswer text={chat.partial} />
                  </div>
                )}
                <TutorFailure failure={chat.failure} onRetry={chat.retry} />
                <div ref={scrollEndRef} />
              </div>
            </div>

            <div className="shrink-0 border-t border-[#E2E8F0]/60 bg-[#FFFFFF] p-4">
              {renderPillComposer(false)}
            </div>
          </>
        )}
      </section>
      <UpgradeModal open={upgradeOpen} onOpenChange={setUpgradeOpen} />
    </div>
  );
}
