"use client";

import * as React from "react";
import Image from "next/image";
import { BookOpen, ImagePlus, MessageSquare, Send, X } from "lucide-react";
import { toast } from "sonner";
import { MathText } from "@/components/math/math-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { OptionKey, SafeExamQuestion, SafeQuestion } from "@/lib/questions";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

export interface ChatParticipant {
  id: string;
  full_name: string;
  username: string | null;
  avatar_url: string | null;
  role: "teacher" | "student";
}

export interface ChatMessageItem {
  id: string;
  class_id: string;
  sender_id: string;
  recipient_id: string | null;
  content: string;
  image_url: string | null;
  shared_question_id: string | null;
  shared_exam_question_id?: string | null;
  created_at: string;
}

type PreviewTarget =
  | { kind: "sat"; q: SafeQuestion }
  | { kind: "exam"; q: SafeExamQuestion };

export function ClassChatClient({
  classId,
  teacherId,
  currentUserId,
  currentUserRole,
  participants,
  questions,
  examQuestions = [],
  initialMessages,
}: {
  classId: string;
  teacherId: string;
  currentUserId: string;
  currentUserRole: "teacher" | "student";
  participants: ChatParticipant[];
  questions: SafeQuestion[];
  examQuestions?: SafeExamQuestion[];
  initialMessages: ChatMessageItem[];
}) {
  const [messages, setMessages] = React.useState<ChatMessageItem[]>(initialMessages);
  const [channelTarget, setChannelTarget] = React.useState<"group" | string>("group");
  const [draft, setDraft] = React.useState("");
  const [sharedRef, setSharedRef] = React.useState<string>("");
  const [imageFile, setImageFile] = React.useState<File | null>(null);
  const [sending, setSending] = React.useState(false);
  const [signedUrls, setSignedUrls] = React.useState<Record<string, string>>({});
  const [previewTarget, setPreviewTarget] = React.useState<PreviewTarget | null>(null);

  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const bottomRef = React.useRef<HTMLDivElement>(null);

  const participantMap = React.useMemo(
    () => new Map(participants.map((p) => [p.id, p])),
    [participants],
  );
  const questionMap = React.useMemo(
    () => new Map(questions.map((q) => [q.id, q])),
    [questions],
  );
  const examQuestionMap = React.useMemo(
    () => new Map(examQuestions.map((q) => [q.id, q])),
    [examQuestions],
  );

  const dmTargets = React.useMemo(() => {
    if (currentUserRole === "teacher") {
      return participants.filter((p) => p.role === "student");
    }
    return participants.filter((p) => p.id === teacherId);
  }, [currentUserRole, participants, teacherId]);

  const visibleMessages = React.useMemo(() => {
    return messages.filter((m) => {
      if (channelTarget === "group") {
        return m.recipient_id === null;
      }
      return (
        (m.sender_id === currentUserId && m.recipient_id === channelTarget) ||
        (m.sender_id === channelTarget && m.recipient_id === currentUserId)
      );
    });
  }, [messages, channelTarget, currentUserId]);

  React.useEffect(() => {
    const missing = visibleMessages
      .map((m) => m.image_url)
      .filter((path): path is string => Boolean(path && !signedUrls[path]));

    if (missing.length === 0) return;

    const supabase = createClient();
    void Promise.all(
      missing.map(async (path) => {
        const { data } = await supabase.storage.from("chat-media").createSignedUrl(path, 3600);
        if (data?.signedUrl) {
          setSignedUrls((prev) => ({ ...prev, [path]: data.signedUrl }));
        }
      }),
    );
  }, [visibleMessages, signedUrls]);

  React.useEffect(() => {
    const supabase = createClient();

    const topic =
      channelTarget === "group"
        ? `class:${classId}`
        : currentUserRole === "teacher"
          ? `class:${classId}:dm:${teacherId}:${channelTarget}`
          : `class:${classId}:dm:${teacherId}:${currentUserId}`;

    const privateChannel = supabase.channel(topic, { config: { private: true } }).subscribe();

    const dbChannel = supabase
      .channel(`db-class-messages-${classId}-${channelTarget}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "class_messages",
          filter: `class_id=eq.${classId}`,
        },
        (payload) => {
          const incoming = payload.new as ChatMessageItem;
          setMessages((prev) =>
            prev.some((m) => m.id === incoming.id) ? prev : [...prev, incoming],
          );
        },
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(privateChannel);
      void supabase.removeChannel(dbChannel);
    };
  }, [classId, channelTarget, currentUserRole, teacherId, currentUserId]);

  React.useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [visibleMessages.length, channelTarget]);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const content = draft.trim();
    if (!content && !imageFile && !sharedRef) return;
    if (sending) return;

    setSending(true);
    try {
      const supabase = createClient();
      const recipientId = channelTarget === "group" ? null : channelTarget;
      let imagePath: string | null = null;

      if (imageFile) {
        const ext = imageFile.name.split(".").pop()?.toLowerCase() || "png";
        const path = `${classId}/${currentUserId}/${recipientId ?? "group"}/${crypto.randomUUID()}.${ext}`;
        const { error: uploadErr } = await supabase.storage
          .from("chat-media")
          .upload(path, imageFile, { upsert: false, contentType: imageFile.type });
        if (uploadErr) {
          toast.error(uploadErr.message);
          return;
        }
        imagePath = path;
      }

      const satQId = sharedRef.startsWith("sat:") ? sharedRef.slice(4) : null;
      const examQId = sharedRef.startsWith("exam:") ? sharedRef.slice(5) : null;

      const { data: inserted, error } = await supabase
        .from("class_messages")
        .insert({
          class_id: classId,
          sender_id: currentUserId,
          recipient_id: recipientId,
          content,
          image_url: imagePath,
          shared_question_id: satQId,
          shared_exam_question_id: examQId,
        })
        .select("*")
        .single();

      if (error || !inserted) {
        toast.error(error?.message ?? "Failed to send message");
        return;
      }

      setMessages((prev) =>
        prev.some((m) => m.id === inserted.id) ? prev : [...prev, inserted],
      );
      setDraft("");
      setImageFile(null);
      setSharedRef("");
    } finally {
      setSending(false);
    }
  }

  return (
    <Card className="flex h-[620px] flex-col">
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 border-b py-3.5">
        <div className="flex items-center gap-2">
          <MessageSquare className="size-4 text-primary" />
          <CardTitle className="text-base">Class Chat</CardTitle>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant={channelTarget === "group" ? "default" : "outline"}
            size="xs"
            onClick={() => setChannelTarget("group")}
          >
            Group Chat
          </Button>
          {dmTargets.map((peer) => (
            <Button
              key={peer.id}
              type="button"
              variant={channelTarget === peer.id ? "default" : "outline"}
              size="xs"
              onClick={() => setChannelTarget(peer.id)}
            >
              DM: {peer.full_name || peer.username}
            </Button>
          ))}
        </div>
      </CardHeader>

      <CardContent className="flex-1 space-y-3 overflow-y-auto p-4">
        {visibleMessages.length === 0 ? (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
            No messages in this channel yet. Start the discussion!
          </div>
        ) : (
          visibleMessages.map((msg) => {
            const sender = participantMap.get(msg.sender_id);
            const isSelf = msg.sender_id === currentUserId;
            const sharedSat = msg.shared_question_id
              ? questionMap.get(msg.shared_question_id)
              : undefined;
            const sharedExam = msg.shared_exam_question_id
              ? examQuestionMap.get(msg.shared_exam_question_id)
              : undefined;
            const signedImg = msg.image_url ? signedUrls[msg.image_url] : undefined;

            return (
              <div
                key={msg.id}
                className={cn("flex gap-2.5", isSelf ? "flex-row-reverse" : "flex-row")}
              >
                <Avatar className="size-8 shrink-0">
                  {sender?.avatar_url ? (
                    <AvatarImage src={sender.avatar_url} alt={sender.full_name} />
                  ) : null}
                  <AvatarFallback>
                    {(sender?.full_name || "U").slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                <div
                  className={cn(
                    "max-w-[78%] space-y-2 rounded-2xl border px-3.5 py-2.5 text-sm",
                    isSelf ? "border-primary/30 bg-secondary/70" : "bg-background",
                  )}
                >
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">
                      {sender?.full_name || sender?.username || "Member"}
                    </span>
                    {sender?.role === "teacher" && (
                      <Badge variant="secondary" className="text-[10px]">
                        Tutor
                      </Badge>
                    )}
                    <span>
                      {new Date(msg.created_at).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>

                  {msg.content && (
                    <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                  )}

                  {signedImg && (
                    <Image
                      src={signedImg}
                      alt="Chat attachment"
                      width={480}
                      height={320}
                      unoptimized
                      className="max-h-60 w-auto rounded-lg border object-contain"
                    />
                  )}

                  {sharedSat && (
                    <button
                      type="button"
                      onClick={() => setPreviewTarget({ kind: "sat", q: sharedSat })}
                      className="flex w-full flex-col gap-1 rounded-xl border bg-card p-3 text-left transition-colors hover:border-primary"
                    >
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                        <BookOpen className="size-3.5" />
                        <span>Shared SAT Question · {sharedSat.domain}</span>
                      </div>
                      <p className="line-clamp-2 text-xs text-muted-foreground">
                        {sharedSat.question_text}
                      </p>
                    </button>
                  )}

                  {sharedExam && (
                    <button
                      type="button"
                      onClick={() => setPreviewTarget({ kind: "exam", q: sharedExam })}
                      className="flex w-full flex-col gap-1 rounded-xl border bg-card p-3 text-left transition-colors hover:border-primary"
                    >
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                        <BookOpen className="size-3.5" />
                        <span className="uppercase">
                          Shared {sharedExam.exam_type} · {sharedExam.skill} Part {sharedExam.part_number}
                        </span>
                      </div>
                      <p className="line-clamp-2 text-xs text-muted-foreground">
                        {sharedExam.question_text}
                      </p>
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
        <div ref={bottomRef} />
      </CardContent>

      <form onSubmit={handleSend} className="space-y-2 border-t bg-muted/30 p-3">
        {(imageFile || sharedRef) && (
          <div className="flex flex-wrap items-center gap-2">
            {imageFile && (
              <Badge variant="secondary" className="gap-1">
                <span>{imageFile.name}</span>
                <button type="button" onClick={() => setImageFile(null)}>
                  <X className="size-3" />
                </button>
              </Badge>
            )}
            {sharedRef && (
              <Badge variant="secondary" className="gap-1">
                <span>Question attached</span>
                <button type="button" onClick={() => setSharedRef("")}>
                  <X className="size-3" />
                </button>
              </Badge>
            )}
          </div>
        )}

        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f && f.size <= 5 * 1024 * 1024) {
                setImageFile(f);
              } else if (f) {
                toast.error("Image must be under 5 MB");
              }
            }}
          />
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => fileInputRef.current?.click()}
            title="Attach image"
          >
            <ImagePlus className="size-4" />
          </Button>

          <Select value={sharedRef || "none"} onValueChange={(v) => setSharedRef(v === "none" ? "" : v)}>
            <SelectTrigger className="w-44 shrink-0">
              <SelectValue placeholder="Share Q" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">No question</SelectItem>
              {questions.slice(0, 20).map((q, idx) => (
                <SelectItem key={`sat:${q.id}`} value={`sat:${q.id}`}>
                  SAT Q{idx + 1}: {q.domain}
                </SelectItem>
              ))}
              {examQuestions.slice(0, 20).map((q, idx) => (
                <SelectItem key={`exam:${q.id}`} value={`exam:${q.id}`}>
                  {q.exam_type.toUpperCase()} Q{idx + 1}: {q.skill} P{q.part_number}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Input
            placeholder="Write a message..."
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            className="flex-1"
          />

          <Button type="submit" disabled={sending} size="icon" aria-label="Send message">
            <Send className="size-4" />
          </Button>
        </div>
      </form>

      <Dialog open={Boolean(previewTarget)} onOpenChange={(open) => !open && setPreviewTarget(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {previewTarget?.kind === "sat"
                ? `${previewTarget.q.domain} (${previewTarget.q.difficulty})`
                : previewTarget?.kind === "exam"
                  ? `${previewTarget.q.exam_type.toUpperCase()} · ${previewTarget.q.skill} Part ${previewTarget.q.part_number}`
                  : ""}
            </DialogTitle>
          </DialogHeader>
          {previewTarget?.kind === "sat" && (
            <div className="space-y-4">
              {previewTarget.q.passage && (
                <div className="rounded-lg border bg-muted/40 p-3 text-sm leading-relaxed">
                  <MathText text={previewTarget.q.passage} />
                </div>
              )}
              <div className="text-sm font-medium leading-relaxed">
                <MathText text={previewTarget.q.question_text} />
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {(["A", "B", "C", "D"] as OptionKey[]).map((opt) => (
                  <div key={opt} className="rounded-lg border p-2.5 text-xs">
                    <span className="mr-1.5 font-mono font-semibold">{opt}.</span>
                    <MathText text={previewTarget.q.options_json[opt]} />
                  </div>
                ))}
              </div>
            </div>
          )}
          {previewTarget?.kind === "exam" && (
            <div className="space-y-4">
              <div className="max-h-56 overflow-y-auto rounded-lg border bg-muted/40 p-3 text-sm leading-relaxed whitespace-pre-line">
                {previewTarget.q.passage_or_transcript}
              </div>
              <p className="text-sm font-medium leading-relaxed">
                {previewTarget.q.question_text}
              </p>
              {previewTarget.q.options_json && (
                <div className="grid gap-2 sm:grid-cols-2">
                  {Object.entries(previewTarget.q.options_json).map(([opt, label]) => (
                    <div key={opt} className="rounded-lg border p-2.5 text-xs">
                      <span className="mr-1.5 font-mono font-semibold">{opt}.</span>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Card>
  );
}
