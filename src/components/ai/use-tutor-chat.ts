"use client";

import * as React from "react";
import { askTutor, type TutorEvent } from "@/lib/ai/tutor-stream";

export type TutorMode = "standard" | "deep" | "socratic";

export interface TutorMessage {
  id?: string;
  role: "user" | "assistant";
  content: string;
  mode?: TutorMode;
  has_image?: boolean;
  imagePreview?: string;
  created_at: string;
  /** 2-3 next steps, shown under the newest answer. */
  chips?: string[];
  stopped?: boolean;
  /** The strong model was busy, so the fast one answered. */
  usedFastModel?: boolean;
}

interface Failure {
  error: string;
  retryable: boolean;
  body: Record<string, unknown>;
}

/** One streaming conversation with Orbis AI: send, stop, retry and quota. */
export function useTutorChat(on: {
  meta?: (meta: Extract<TutorEvent, { type: "meta" }>) => void;
  answer?: (threadId: string, text: string) => void;
  /** A new chat was removed because its first answer broke off. */
  failed?: (threadId: string) => void;
  upgradeRequired?: () => void;
} = {}) {
  const [messages, setMessages] = React.useState<TutorMessage[]>([]);
  /** Text of the answer being written; "" while waiting for the first words. */
  const [partial, setPartial] = React.useState<string | null>(null);
  const [failure, setFailure] = React.useState<Failure | null>(null);
  const [remaining, setRemaining] = React.useState<number | null>(null);
  const [limit, setLimit] = React.useState<number | null>(null);
  const threadId = React.useRef<string | null>(null);
  const abort = React.useRef<AbortController | null>(null);

  React.useEffect(() => () => abort.current?.abort(), []);

  async function run(body: Record<string, unknown>) {
    const controller = new AbortController();
    abort.current?.abort();
    abort.current = controller;
    const isCurrent = () => abort.current === controller;
    const threadBefore = threadId.current;
    let text = "";
    let usedFastModel = false;
    setFailure(null);
    setPartial("");

    const outcome = await askTutor({ ...body, threadId: threadBefore }, controller.signal, {
      meta: (meta) => {
        if (!isCurrent()) return;
        threadId.current = meta.threadId;
        usedFastModel = meta.usedFastModel;
        setLimit(meta.limit);
        on.meta?.(meta);
      },
      text: (full) => {
        text = full;
        if (isCurrent()) setPartial(full);
      },
      remaining: (value) => {
        if (isCurrent()) setRemaining(value);
      },
    });
    // The student opened another chat meanwhile.
    if (!isCurrent()) return;
    abort.current = null;
    setPartial(null);

    if (outcome.status === "failed") {
      // The server removes a new chat whose first answer broke off.
      if (threadId.current && !threadBefore) on.failed?.(threadId.current);
      threadId.current = threadBefore;
      setFailure({ error: outcome.error, retryable: outcome.retryable, body });
      if (outcome.upgradeRequired) on.upgradeRequired?.();
      return;
    }
    if (outcome.status === "stopped" && !text.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content: text,
        created_at: new Date().toISOString(),
        chips: outcome.status === "done" ? outcome.chips : undefined,
        stopped: outcome.status === "stopped",
        usedFastModel,
      },
    ]);
    if (threadId.current) on.answer?.(threadId.current, text);
  }

  return {
    messages,
    partial,
    busy: partial !== null,
    failure,
    remaining,
    limit,
    threadId,
    send(body: Record<string, unknown>, shown: Omit<TutorMessage, "role" | "created_at">) {
      if (abort.current) return;
      setMessages((prev) => [
        ...prev,
        { ...shown, role: "user", created_at: new Date().toISOString() },
      ]);
      void run(body);
    },
    retry() {
      if (failure && !abort.current) void run(failure.body);
    },
    stop() {
      abort.current?.abort();
    },
    /** Opens another conversation, or an empty one. */
    open(id: string | null, history: TutorMessage[] = []) {
      const running = abort.current;
      abort.current = null;
      running?.abort();
      threadId.current = id;
      setPartial(null);
      setFailure(null);
      setMessages(history);
    },
  };
}
