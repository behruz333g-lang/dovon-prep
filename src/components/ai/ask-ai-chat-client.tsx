"use client";

import * as React from "react";
import { Bot, Loader2, MessageSquarePlus, Send, Sparkles, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { MathText } from "@/components/math/math-text";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/lib/i18n/provider";
import { isExamTrack, type ExamTrack } from "@/lib/questions";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import type { Json } from "@/types/database";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  createdAt?: string;
}

export interface ConversationRow {
  id: string;
  exam_type: string;
  title: string;
  messages_json: Json;
  updated_at: string;
}

const STARTER_PROMPTS: Record<ExamTrack, string[]> = {
  sat: [
    "Explain Digital SAT transition traps (However vs. Moreover vs. Consequently).",
    "How do I solve systems with parameter k having no solution in Desmos?",
    "Give me a 1500+ strategy for SAT Command of Evidence quantitative tables.",
  ],
  ielts: [
    "Explain IELTS True / False / Not Given strategy with clear examples.",
    "Give me a Band 8.0+ structure for IELTS Writing Task 1 Overview.",
    "How can I boost IELTS Speaking Part 3 Fluency & Coherence?",
  ],
  multilevel: [
    "Multilevel Writing Task 1.2 formal letter strukturasini tushuntirib ber.",
    "Multilevel Reading Part 4 va Part 5 da vaqtni qanday tejash mumkin?",
    "Speaking Part 1.2 ikkita rasmni solishtirish uchun eng yaxshi frazalar bering.",
  ],
};

function parseChatMessages(raw: Json): ChatMessage[] {
  if (!Array.isArray(raw)) return [];
  const result: ChatMessage[] = [];
  for (const m of raw) {
    if (!m || typeof m !== "object") continue;
    const rec = m as Record<string, unknown>;
    if (
      (rec.role === "user" || rec.role === "assistant") &&
      typeof rec.content === "string"
    ) {
      result.push({
        role: rec.role,
        content: rec.content,
        createdAt: typeof rec.createdAt === "string" ? rec.createdAt : undefined,
      });
    }
  }
  return result;
}

interface AskAiChatClientProps {
  activeExam: string | null | undefined;
  initialRemaining: number;
  initialLimit: number;
  initialConversations: ConversationRow[];
}

export function AskAiChatClient({
  activeExam,
  initialRemaining,
  initialLimit,
  initialConversations,
}: AskAiChatClientProps) {
  const { locale, t } = useI18n();
  const aiCopy = t.portal.ecosystem.askAi;

  const [examType, setExamType] = React.useState<ExamTrack>(
    isExamTrack(activeExam) ? activeExam : "sat",
  );
  const [replyLang, setReplyLang] = React.useState<"uz" | "en">(
    locale === "uz" ? "uz" : "en",
  );
  const [conversations, setConversations] = React.useState(initialConversations);
  const [activeConvId, setActiveConvId] = React.useState<string | null>(null);
  const [messages, setMessages] = React.useState<ChatMessage[]>([]);
  const [input, setInput] = React.useState("");
  const [sending, setSending] = React.useState(false);
  const [remaining, setRemaining] = React.useState(initialRemaining);

  function startNewChat() {
    setActiveConvId(null);
    setMessages([]);
  }

  function loadConversation(conv: ConversationRow) {
    setActiveConvId(conv.id);
    if (isExamTrack(conv.exam_type)) {
      setExamType(conv.exam_type);
    }
    setMessages(parseChatMessages(conv.messages_json));
  }

  async function deleteConversation(id: string) {
    const supabase = createClient();
    const { error } = await supabase
      .from("ai_tutor_conversations")
      .delete()
      .eq("id", id);
    if (error) {
      toast.error(error.message);
      return;
    }
    setConversations((prev) => prev.filter((c) => c.id !== id));
    if (activeConvId === id) {
      startNewChat();
    }
  }

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || sending) return;

    setMessages((prev) => [...prev, { role: "user", content: trimmed }]);
    setInput("");
    setSending(true);

    try {
      const res = await fetch("/api/ai/ask-tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          examType,
          message: trimmed,
          language: replyLang,
          contextType: "general",
          conversationId: activeConvId,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        conversationId?: string | null;
        reply?: string;
        messages?: ChatMessage[];
        remaining?: number;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.reply) {
        toast.error(data.error ?? "Unable to get AI response.");
        return;
      }

      if (typeof data.remaining === "number") {
        setRemaining(data.remaining);
      }

      const nextMessages = data.messages ?? [
        ...messages,
        { role: "user" as const, content: trimmed },
        { role: "assistant" as const, content: data.reply },
      ];
      setMessages(nextMessages);

      if (data.conversationId) {
        setActiveConvId(data.conversationId);
        const nowIso = new Date().toISOString();
        setConversations((prev) => {
          const exists = prev.some((c) => c.id === data.conversationId);
          if (exists) {
            return prev.map((c) =>
              c.id === data.conversationId
                ? { ...c, messages_json: nextMessages as unknown as Json, updated_at: nowIso }
                : c,
            );
          }
          return [
            {
              id: data.conversationId!,
              exam_type: examType,
              title: trimmed.length > 56 ? `${trimmed.slice(0, 56)}…` : trimmed,
              messages_json: nextMessages as unknown as Json,
              updated_at: nowIso,
            },
            ...prev,
          ];
        });
      }
    } catch {
      toast.error("Network error calling Ask AI.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2.5 text-3xl font-semibold tracking-tight">
            <Bot className="size-7 text-primary" />
            <span>{aiCopy.title}</span>
          </h1>
          <p className="mt-1 text-muted-foreground">{aiCopy.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="font-mono">
            {aiCopy.remainingQuota
              .replace("{remaining}", String(remaining))
              .replace("{limit}", String(initialLimit))}
          </Badge>

          <div className="flex rounded-lg border bg-muted/40 p-0.5 text-xs">
            {(["sat", "ielts", "multilevel"] as const).map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => setExamType(ex)}
                className={cn(
                  "rounded-md px-2.5 py-1 font-semibold uppercase transition-colors",
                  examType === ex
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {ex}
              </button>
            ))}
          </div>

          <div className="flex rounded-lg border bg-muted/40 p-0.5 text-xs">
            {(["uz", "en"] as const).map((langOpt) => (
              <button
                key={langOpt}
                type="button"
                onClick={() => setReplyLang(langOpt)}
                className={cn(
                  "rounded-md px-2.5 py-1 font-semibold uppercase transition-colors",
                  replyLang === langOpt
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {langOpt}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Saved Recent Conversations Sidebar */}
        <Card className="lg:col-span-4">
          <CardHeader className="flex flex-row items-center justify-between gap-2 pb-3">
            <CardTitle className="text-sm font-semibold">{aiCopy.recentChats}</CardTitle>
            <Button type="button" size="xs" variant="outline" onClick={startNewChat} className="gap-1">
              <MessageSquarePlus className="size-3.5" />
              <span>{aiCopy.newChat}</span>
            </Button>
          </CardHeader>
          <CardContent className="max-h-[60vh] space-y-2 overflow-y-auto">
            {conversations.length === 0 ? (
              <p className="py-6 text-center text-xs text-muted-foreground">{aiCopy.noChats}</p>
            ) : (
              conversations.map((conv) => (
                <div
                  key={conv.id}
                  className={cn(
                    "flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs transition-colors",
                    activeConvId === conv.id
                      ? "border-primary bg-primary/5"
                      : "hover:bg-muted/40",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => loadConversation(conv)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <p className="truncate font-medium">{conv.title || "Chat"}</p>
                    <p className="mt-0.5 text-[10px] uppercase text-muted-foreground">
                      {conv.exam_type}
                    </p>
                  </button>
                  <Button
                    type="button"
                    size="icon-xs"
                    variant="ghost"
                    onClick={() => void deleteConversation(conv.id)}
                    aria-label="Delete conversation"
                  >
                    <Trash2 className="size-3.5 text-muted-foreground" />
                  </Button>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Main Chat Area */}
        <Card className="flex h-[68vh] flex-col lg:col-span-8">
          <CardContent className="flex flex-1 flex-col overflow-hidden pt-5">
            <div className="flex-1 space-y-4 overflow-y-auto pr-1">
              {messages.length === 0 ? (
                <div className="space-y-4 py-8 text-center">
                  <Sparkles className="mx-auto size-10 text-primary/70" />
                  <p className="mx-auto max-w-md text-sm text-muted-foreground">
                    {aiCopy.subtitle}
                  </p>
                  <div className="mx-auto grid max-w-xl gap-2 pt-2 text-left">
                    {STARTER_PROMPTS[examType].map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void sendMessage(prompt)}
                        className="rounded-xl border bg-muted/30 p-3 text-xs font-medium transition-colors hover:border-primary hover:bg-primary/5"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "rounded-xl px-4 py-3 text-sm leading-relaxed",
                      m.role === "user"
                        ? "ml-12 bg-primary text-primary-foreground"
                        : "mr-6 border bg-muted/40 text-foreground",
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

              {sending && (
                <div className="mr-12 flex items-center gap-2 rounded-xl border bg-muted/40 px-4 py-3 text-xs text-muted-foreground">
                  <Loader2 className="size-4 animate-spin text-primary" />
                  <span>{aiCopy.thinking}</span>
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage(input);
              }}
              className="mt-4 flex items-center gap-2 border-t pt-4"
            >
              <Input
                value={input}
                disabled={sending}
                onChange={(e) => setInput(e.target.value)}
                placeholder={aiCopy.inputPlaceholder}
              />
              <Button type="submit" disabled={sending || !input.trim()} className="gap-1.5">
                <Send className="size-4" />
                <span>{aiCopy.send}</span>
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
