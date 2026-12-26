"use client";

import * as React from "react";
import { Bot, Loader2, Send, Sparkles, X } from "lucide-react";
import { toast } from "sonner";
import { MathText } from "@/components/math/math-text";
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
  const [conversationId, setConversationId] = React.useState<string | null>(null);
  const [input, setInput] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [remaining, setRemaining] = React.useState<number | null>(null);

  // Reset conversation when switching to a different question
  React.useEffect(() => {
    setMessages([]);
    setConversationId(null);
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
          contextType,
          contextId,
          selectedAnswer,
          knownExplanation,
          conversationId,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        conversationId?: string | null;
        reply?: string;
        remaining?: number;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.reply) {
        toast.error(data.error ?? "Ask AI request failed.");
        return;
      }

      if (data.conversationId) {
        setConversationId(data.conversationId);
      }
      if (typeof data.remaining === "number") {
        setRemaining(data.remaining);
      }
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply! },
      ]);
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
        className="gap-1.5 border-primary/30 text-primary hover:bg-primary/10"
      >
        <Sparkles className="size-3.5" />
        <span>{aiCopy.drawerOpen}</span>
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-foreground/30 backdrop-blur-xs"
            onClick={() => setOpen(false)}
          />
          <div className="relative z-10 flex h-dvh w-full max-w-lg flex-col border-l bg-card shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between gap-2 border-b px-4 py-3">
              <div className="flex items-center gap-2">
                <Bot className="size-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold">{aiCopy.drawerTitle}</p>
                  {remaining !== null && (
                    <p className="text-[11px] text-muted-foreground">
                      {aiCopy.remainingQuota
                        .replace("{remaining}", String(remaining))
                        .replace("{limit}", "25 / 5")}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="flex rounded-lg border bg-muted/40 p-0.5 text-xs">
                  {(["uz", "en"] as const).map((langOpt) => (
                    <button
                      key={langOpt}
                      type="button"
                      onClick={() => setReplyLang(langOpt)}
                      className={cn(
                        "rounded px-2 py-0.5 font-semibold uppercase transition-colors",
                        replyLang === langOpt
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground",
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

            {/* Question context snippet + smart chips */}
            <div className="space-y-3 border-b bg-muted/25 px-4 py-3">
              <div className="line-clamp-3 rounded-lg border bg-background p-2.5 text-xs text-muted-foreground">
                <MathText text={questionPreview} />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {chips.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    disabled={loading}
                    onClick={() => void sendPrompt(chip.prompt, chip.lang)}
                    className="rounded-full border bg-background px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary hover:bg-primary/5 disabled:opacity-50"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat body */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.length === 0 ? (
                <div className="py-10 text-center text-xs text-muted-foreground">
                  <Sparkles className="mx-auto mb-2 size-7 text-primary/60" />
                  <p>{aiCopy.subtitle}</p>
                </div>
              ) : (
                messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "rounded-xl px-3.5 py-2.5 text-sm leading-relaxed",
                      m.role === "user"
                        ? "ml-8 bg-primary text-primary-foreground"
                        : "mr-4 border bg-muted/40 text-foreground",
                    )}
                  >
                    {m.role === "assistant" ? (
                      <div className="space-y-1 whitespace-pre-wrap">
                        <MathText text={m.content} />
                      </div>
                    ) : (
                      <p className="whitespace-pre-wrap">{m.content}</p>
                    )}
                  </div>
                ))
              )}
              {loading && (
                <div className="mr-8 flex items-center gap-2 rounded-xl border bg-muted/40 px-3.5 py-2.5 text-xs text-muted-foreground">
                  <Loader2 className="size-3.5 animate-spin text-primary" />
                  <span>{aiCopy.thinking}</span>
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendPrompt(input);
              }}
              className="flex items-center gap-2 border-t p-3"
            >
              <Input
                value={input}
                disabled={loading}
                onChange={(e) => setInput(e.target.value)}
                placeholder={aiCopy.inputPlaceholder}
              />
              <Button type="submit" size="sm" disabled={loading || !input.trim()}>
                <Send className="size-4" />
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
