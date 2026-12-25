"use client";

import * as React from "react";
import Image from "next/image";
import { ImagePlus, MessageSquare, Send, BookOpen, X } from "lucide-react";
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
import type { OptionKey, SafeQuestion } from "@/lib/questions";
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
  created_at: string;
}

export function ClassChatClient({
  classId,
  teacherId,
  currentUserId,
  currentUserRole,
  participants,
  questions,
  initialMessages,
}: {
  classId: string;
  teacherId: string;
  currentUserId: string;
  currentUserRole: "teacher" | "student";
  participants: ChatParticipant[];
  questions: SafeQuestion[];
  initialMessages: ChatMessageItem[];
}) {
  const [messages, setMessages] = React.useState<ChatMessageItem[]>(initialMessages);
  const [channelTarget, setChannelTarget] = React.useState<"group" | string>("group");
  const [draft, setDraft] = React.useState("");
  const [sharedQuestionId, setSharedQuestionId] = React.useState<string>("");
  const [imageFile, setImageFile] = React.useState<File | null>(null);
  const [sending, setSending] = React.useState(false);
  const [signedUrls, setSignedUrls] = React.useState<Record<string, string>>({});
  const [previewQuestion, setPreviewQuestion] = React.useState<SafeQuestion | null>(null);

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

  // DM peer options: teacher can DM any student; student can DM the teacher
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

  // Sign private chat-media URLs on demand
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

  // Realtime subscription: Postgres changes on class_messages + private Realtime channel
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
    if (!content && !imageFile && !sharedQuestionId) return;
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

      const { data: inserted, error } = await supabase
        .from("class_messages")
        .insert({
          class_id: classId,
          sender_id: currentUserId,
          recipient_id: recipientId,
          content,
          image_url: imagePath,
          shared_question_id: sharedQuestionId || null,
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
      setSharedQuestionId("");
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

        <div className="flex items-center gap-2">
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
            const sharedQ = msg.shared_question_id
              ? questionMap.get(msg.shared_question_id)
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

                  {sharedQ && (
                    <button
                      type="button"
                      onClick={() => setPreviewQuestion(sharedQ)}
                      className="flex w-full flex-col gap-1 rounded-xl border bg-card p-3 text-left transition-colors hover:border-primary"
                    >
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                        <BookOpen className="size-3.5" />
                        <span>Shared Question · {sharedQ.domain}</span>
                      </div>
                      <p className="line-clamp-2 text-xs text-muted-foreground">
                        {sharedQ.question_text}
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

      {/* Composer */}
      <form onSubmit={handleSend} className="space-y-2 border-t bg-muted/30 p-3">
        {(imageFile || sharedQuestionId) && (
          <div className="flex flex-wrap items-center gap-2">
            {imageFile && (
              <Badge variant="secondary" className="gap-1">
                <span>{imageFile.name}</span>
                <button type="button" onClick={() => setImageFile(null)}>
                  <X className="size-3" />
                </button>
              </Badge>
            )}
            {sharedQuestionId && (
              <Badge variant="secondary" className="gap-1">
                <span>Question attached</span>
                <button type="button" onClick={() => setSharedQuestionId("")}>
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

          <Select value={sharedQuestionId || "none"} onValueChange={(v) => setSharedQuestionId(v === "none" ? "" : v)}>
            <SelectTrigger className="w-40 shrink-0">
              <SelectValue placeholder="Share Q" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">No question</SelectItem>
              {questions.slice(0, 30).map((q, idx) => (
                <SelectItem key={q.id} value={q.id}>
                  Q{idx + 1}: {q.domain}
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

      <Dialog open={Boolean(previewQuestion)} onOpenChange={(open) => !open && setPreviewQuestion(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {previewQuestion?.domain} ({previewQuestion?.difficulty})
            </DialogTitle>
          </DialogHeader>
          {previewQuestion && (
            <div className="space-y-4">
              {previewQuestion.passage && (
                <div className="rounded-lg border bg-muted/40 p-3 text-sm leading-relaxed">
                  <MathText text={previewQuestion.passage} />
                </div>
              )}
              <div className="text-sm font-medium leading-relaxed">
                <MathText text={previewQuestion.question_text} />
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {(["A", "B", "C", "D"] as OptionKey[]).map((opt) => (
                  <div key={opt} className="rounded-lg border p-2.5 text-xs">
                    <span className="mr-1.5 font-mono font-semibold">{opt}.</span>
                    <MathText text={previewQuestion.options_json[opt]} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Card>
  );
}
