/** Server-sent events of POST /api/ai/ask-tutor. */
export type TutorEvent =
  | {
      type: "meta";
      threadId: string;
      /** Null when the thread already existed. */
      threadTitle: string | null;
      sourceLabel: string | null;
      remaining: number;
      limit: number;
      /** The strong model was busy, so the fast one is answering. */
      usedFastModel: boolean;
    }
  | { type: "delta"; text: string }
  | { type: "done"; chips: string[] }
  | { type: "error"; message: string; remaining: number };

export type AskOutcome =
  | { status: "done"; chips: string[] }
  | { status: "stopped" }
  | { status: "failed"; error: string; upgradeRequired: boolean; retryable: boolean };

/** Sends one question and reports the answer as it arrives. Never throws. */
export async function askTutor(
  body: Record<string, unknown>,
  signal: AbortSignal,
  on: {
    meta: (meta: Extract<TutorEvent, { type: "meta" }>) => void;
    text: (fullText: string) => void;
    remaining: (value: number) => void;
  },
): Promise<AskOutcome> {
  const failed = (error: string, retryable = true, upgradeRequired = false): AskOutcome => ({
    status: "failed",
    error,
    retryable,
    upgradeRequired,
  });
  try {
    const res = await fetch("/api/ai/ask-tutor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal,
    });
    if (!res.ok || !res.body || !res.headers.get("content-type")?.includes("event-stream")) {
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        upgradeRequired?: boolean;
        reason?: string;
      };
      if (data.reason) on.remaining(0);
      return failed(
        data.error ?? "Orbis AI could not answer.",
        res.status >= 500,
        data.upgradeRequired ?? false,
      );
    }

    const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
    let buffer = "";
    let text = "";
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return failed("The connection was lost. Please try again.");
      buffer += value;
      const events = buffer.split("\n\n");
      buffer = events.pop() ?? "";
      for (const raw of events) {
        const event = JSON.parse(raw.replace(/^data: /, "")) as TutorEvent;
        if (event.type === "meta") {
          on.meta(event);
          on.remaining(event.remaining);
        } else if (event.type === "delta") {
          text += event.text;
          on.text(text);
        } else if (event.type === "done") {
          return { status: "done", chips: event.chips };
        } else {
          on.remaining(event.remaining);
          return failed(event.message);
        }
      }
    }
  } catch {
    return signal.aborted
      ? { status: "stopped" }
      : failed("Network error. Check your connection and try again.");
  }
}

/**
 * Makes half-written Markdown safe to render: closes an open code block and holds
 * back a formula whose end has not arrived, so KaTeX never shows a red error.
 */
export function stabilizeStreaming(text: string): string {
  if ((text.match(/```/g) ?? []).length % 2 === 1) return `${text}\n\`\`\``;
  const outsideCode = text.replace(/```[\s\S]*?```|\\\$/g, (m) => " ".repeat(m.length));
  const display = [...outsideCode.matchAll(/\$\$/g)];
  if (display.length % 2 === 1) return text.slice(0, display[display.length - 1].index);
  const lastLine = outsideCode.lastIndexOf("\n") + 1;
  const inline = [...outsideCode.slice(lastLine).replace(/\$\$/g, "  ").matchAll(/\$/g)];
  if (inline.length % 2 === 1) {
    return text.slice(0, lastLine + (inline[inline.length - 1].index ?? 0));
  }
  return text;
}
