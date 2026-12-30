"use client";

import * as React from "react";
import { Bot, Loader2, Send, Sparkles, X } from "lucide-react";
import { toast } from "sonner";
import { MathText } from "@/components/math/math-text";
import { StructuredMarkdown } from "@/components/shared/structured-markdown";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

interface DrawerMessage {
  role: "user" | "assistant";
  content: string;
}

interface AskAiDrawerProps {
  examType: "sat" | "ielts" | "multilevel";
  contextType: "sat_question" | "exam_question";
  contextId: string;
  questionPreview: string;
  isMathOrDesmos?: boolean;
  selectedAnswer?: string | null;
  knownExplanation?: string | null;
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
  knownExplanation = null,
  buttonVariant = "outline",
  buttonSize = "sm",
}: AskAiDrawerProps) {
  const { locale, t } = useI18n();
  const aiCopy = t.portal.ecosystem.askAi;

  const [open, setOpen] = React.useState(false);
  const [replyLang, setReplyLang] = React.useState<"uz" | "en">(
    locale === "uz" ? "uz" : "en",
  );
  const [messages, setMessages] = React.useState<DrawerMessage[]>([]);
  const [threadId, setThreadId] = React.useState<string | null>(null);
  const [input, setInput] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [remaining, setRemaining] = React.useState<number | null>(null);

  React.useEffect(() => {
    setMessages([]);
    setThreadId(null);
  }, [contextId]);

  async function sendPrompt(promptText: string, overrideLang?: "uz" | "en") {
    const trimmed = promptText.trim();
    if (!trimmed || loading) return;

    const lang = overrideLang ?? replyLang;
    if (overrideLang) setReplyLang(overrideLang);

    setMessages((prev) => [...prev, { role: "user", content: trimmed }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai/ask-tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          examType,
          message: trimmed,
          language: lang,
          mode: "standard",
          contextType,
          contextId,
          selectedAnswer,
          knownExplanation,
          threadId,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        threadId?: string | null;
        reply?: string;
        remainingQuota?: number;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.reply) {
        toast.error(data.error ?? "Ask AI request failed.");
        return;
      }

      if (data.threadId) {
        setThreadId(data.threadId);
      }
      if (typeof data.remainingQuota === "number") {
        setRemaining(data.remainingQuota);
      }
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply! }]);
    } catch {
      toast.error("Network error calling Ask AI.");
    } finally {
      setLoading(false);
    }
  }

  const chips = [
    {
      label: aiCopy.chipExplainUz,
      prompt: "Shu savolni o‘zbek tilida juda sodda va tushunarli qilib tushuntirib ber.",
      lang: "uz" as const,
    },
    {
      label: aiCopy.chipWhyWrong,
      prompt: selectedAnswer
        ? `Nega mening tanlagan javobim (${selectedAnswer}) xato (yoki tekshirishda nimaga e'tibor berish kerak)?`
        : "Bu savoldagi asosiy chalg‘ituvchi (trap) variantlar nega xato?",
      lang: replyLang,
    },
    {
      label: isMathOrDesmos ? aiCopy.chipShortcut : aiCopy.chipEvidence,
      prompt: isMathOrDesmos
        ? "Buni Desmos kalkulyatori yoki eng tez usul bilan qanday yechish mumkin?"
        : "Matndan to‘g‘ri javobni tasdiqlovchi aniq dalil jumlani ko‘rsatib ber.",
      lang: replyLang,
    },
    {
      label: aiCopy.chipSimilar,
      prompt: "Shu mavzuda shunga o‘xshash 1 ta mashq savol (A-D variantlari va yechimi bilan) tuzib ber.",
      lang: replyLang,
    },
  ];

  return (
    <>
      <Button
        type="button"
        variant={buttonVariant}
        size={buttonSize}
        onClick={() => setOpen(true)}
        className="gap-1.5 border-[#CBD5E1] bg-[#EEF2F7]/60 text-[#0B1B34] hover:bg-[#EEF2F7]"
      >
        <Sparkles className="size-3.5 text-[#8F7448]" />
        <span>{aiCopy.drawerOpen}</span>
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-[#0B1B34]/35 backdrop-blur-xs"
            onClick={() => setOpen(false)}
          />
          <div className="relative z-10 flex h-dvh w-full max-w-lg flex-col border-l border-[#E2E8F0] bg-[#FFFFFF] text-[#0A1220] shadow-2xl">
            <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#F7F8FA] px-4 py-3">
              <div className="flex items-center gap-2">
                <Bot className="size-5 text-[#0B1B34]" />
                <div>
                  <p className="text-sm font-semibold text-[#0B1B34]">{aiCopy.drawerTitle}</p>
                  {remaining !== null && (
                    <p className="text-[11px] text-[#475569]">
                      Remaining today: <strong className="font-mono">{remaining}</strong> · Synced to AI Tutor
                    </p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="flex rounded-lg border border-[#CBD5E1] bg-white p-0.5 text-xs">
                  {(["uz", "en"] as const).map((langOpt) => (
                    <button
                      key={langOpt}
                      type="button"
                      onClick={() => setReplyLang(langOpt)}
                      className={cn(
                        "rounded px-2 py-0.5 font-semibold uppercase transition-colors",
                        replyLang === langOpt
                          ? "bg-[#0B1B34] text-[#FFFFFF]"
                          : "text-[#475569]",
                      )}
                    >
                      {langOpt}
                    </button>
                  ))}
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
            </div>

            <div className="space-y-3 border-b border-[#E2E8F0] bg-[#F7F8FA]/50 px-4 py-3">
              <div className="line-clamp-3 rounded-xl border border-[#E2E8F0] bg-white p-2.5 text-xs text-[#475569]">
                <MathText text={questionPreview} />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {chips.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    disabled={loading}
                    onClick={() => void sendPrompt(chip.prompt, chip.lang)}
                    className="rounded-full border border-[#CBD5E1] bg-white px-2.5 py-1 text-xs font-medium text-[#0B1B34] transition hover:border-[#0B1B34] hover:bg-[#EEF2F7] disabled:opacity-50"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.length === 0 ? (
                <div className="py-10 text-center text-xs text-[#64748B]">
                  <Sparkles className="mx-auto mb-2 size-7 text-[#8F7448]" />
                  <p>{aiCopy.subtitle}</p>
                </div>
              ) : (
                messages.map((m, idx) => (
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
                      <StructuredMarkdown content={m.content} className="text-sm leading-relaxed" />
                    ) : (
                      <p className="whitespace-pre-wrap">{m.content}</p>
                    )}
                  </div>
                ))
              )}
              {loading && (
                <div className="mr-8 flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F7F8FA]/60 px-3.5 py-2.5 text-xs text-[#475569]">
                  <Loader2 className="size-3.5 animate-spin text-[#0B1B34]" />
                  <span>{aiCopy.thinking}</span>
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendPrompt(input);
              }}
              className="flex items-center gap-2 border-t border-[#E2E8F0] bg-[#FFFFFF] p-3"
            >
              <Input
                value={input}
                disabled={loading}
                onChange={(e) => setInput(e.target.value)}
                placeholder={aiCopy.inputPlaceholder}
                className="border-[#CBD5E1] bg-white"
              />
              <Button
                type="submit"
                size="sm"
                disabled={loading || !input.trim()}
                className="bg-[#0B1B34] text-[#FFFFFF]"
              >
                <Send className="size-4" />
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
