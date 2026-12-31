import "server-only";
import { z } from "zod";

export interface GeminiPart {
  text?: string;
  inline_data?: { mime_type: string; data: string };
}

export interface GeminiMessage {
  role: "user" | "model";
  parts: GeminiPart[];
}

/**
 * fast: standard chat, hints, Feynman turns, idea banks, examiner follow-ups.
 * strong: Deep/Socratic tutor, images, Max plan.
 */
export type AiTier = "fast" | "strong";

// Checked with real requests on 2026-12-31. gemini-4-hydrogen is not used: on the
// live site it needed more than 110 s for one essay. Gemini counts quota per model,
// so every retry goes to another model.
const MODELS: Record<AiTier, { primary: string; backup: string }> = {
  fast: { primary: "gemini-3.5-flash-lite", backup: "gemini-3.5-flash" },
  strong: { primary: "gemini-3.8-flash", backup: "gemini-3.5-flash-lite" },
};

const API = "https://generativelanguage.googleapis.com/v1beta/models";

function modelsFor(tier: AiTier): string[] {
  const custom = process.env[tier === "fast" ? "GEMINI_MODEL_FAST" : "GEMINI_MODEL_STRONG"]?.trim();
  const { primary, backup } = MODELS[tier];
  const first = custom || primary;
  return [first, first === backup ? primary : backup];
}

function apiKey(): string | null {
  return process.env.GEMINI_API_KEY?.trim() || null;
}

export function getAiStatus() {
  return {
    ai_configured: apiKey() !== null,
    ai_fast_model: modelsFor("fast")[0],
    ai_strong_model: modelsFor("strong")[0],
  };
}

export interface AiRequest {
  tier: AiTier;
  system: string;
  contents: GeminiMessage[];
  temperature?: number;
  maxOutputTokens?: number;
}

type Thinking = "low" | "medium" | "high";

function requestBody(req: AiRequest, thinking: Thinking, json?: z.ZodType): string {
  return JSON.stringify({
    system_instruction: { parts: [{ text: req.system }] },
    contents: req.contents,
    generationConfig: {
      temperature: req.temperature ?? 0.3,
      // Thinking tokens count towards this limit.
      maxOutputTokens: req.maxOutputTokens ?? 8192,
      thinkingConfig: { thinkingLevel: thinking },
      ...(json
        ? { responseMimeType: "application/json", responseJsonSchema: z.toJSONSchema(json) }
        : {}),
    },
  });
}

/** The key travels in a header, so it never appears in a URL or an error message. */
async function post(
  model: string,
  method: string,
  key: string,
  body: string,
  signal: AbortSignal,
): Promise<Response> {
  const send = () =>
    fetch(`${API}/${encodeURIComponent(model)}:${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body,
      signal,
      cache: "no-store",
    });
  const res = await send();
  if (res.status !== 500 && res.status !== 503) return res;
  // "High demand" errors come back at once and usually clear within seconds.
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return send();
}

interface GeminiChunk {
  candidates?: {
    content?: { parts?: { text?: string; thought?: boolean }[] };
    finishReason?: string;
  }[];
}

function chunkText(chunk: GeminiChunk): string {
  return (chunk.candidates?.[0]?.content?.parts ?? [])
    .map((p) => (p.thought ? "" : (p.text ?? "")))
    .join("");
}

function logFailure(model: string, why: unknown): void {
  console.warn(`[gemini] ${model}: ${why instanceof Error ? why.message : String(why)}`);
}

/**
 * One JSON answer that matches `schema`, or null after the primary model and one
 * retry both failed. `check` rejects answers that are valid JSON but unusable;
 * on the retry it is told so and may be more lenient.
 */
export async function generateJson<T>(
  req: AiRequest & {
    schema: z.ZodType<T>;
    check?: (value: T, isRetry: boolean) => boolean;
    attemptMs?: number;
    /** Called when the fast model answered in place of the strong one. */
    onFastModel?: () => void;
  },
): Promise<T | null> {
  const key = apiKey();
  if (!key) return null;
  for (const [attempt, model] of modelsFor(req.tier).entries()) {
    try {
      // The fast model thinks longer when it stands in for the strong one.
      const res = await post(
        model,
        "generateContent",
        key,
        requestBody(
          req,
          req.tier === "fast" ? "low" : attempt === 0 ? "medium" : "high",
          req.schema,
        ),
        AbortSignal.timeout(req.attemptMs ?? 50_000),
      );
      if (!res.ok) {
        logFailure(model, `HTTP ${res.status}`);
        continue;
      }
      const parsed = req.schema.safeParse(JSON.parse(chunkText((await res.json()) as GeminiChunk)));
      if (!parsed.success) {
        logFailure(model, `answer does not match the schema (${parsed.error.issues[0]?.path.join(".")})`);
        continue;
      }
      if (req.check && !req.check(parsed.data, attempt > 0)) {
        logFailure(model, "answer failed the content check");
        continue;
      }
      if (req.tier === "strong" && attempt > 0) req.onFastModel?.();
      return parsed.data;
    } catch (err) {
      logFailure(model, err);
    }
  }
  return null;
}

/**
 * Yields the answer text. Throws when Gemini ends the stream without finishing the answer,
 * which it sometimes does with HTTP 200, so that nobody is charged for half an answer.
 */
async function* readSse(body: ReadableStream<Uint8Array>): AsyncGenerator<string> {
  let finishReason = "none";
  let answer = "";
  const decoder = new TextDecoder();
  let buffer = "";
  const reader = body.getReader();
  try {
    for (;;) {
      const { done, value } = await reader.read();
      buffer += done ? decoder.decode() : decoder.decode(value, { stream: true });
      const lines = buffer.split(/\r?\n/);
      buffer = done ? "" : (lines.pop() ?? "");
      for (const line of lines) {
        if (!line.startsWith("data:")) continue;
        const chunk = JSON.parse(line.slice(5)) as GeminiChunk;
        finishReason = chunk.candidates?.[0]?.finishReason ?? finishReason;
        const text = chunkText(chunk);
        answer += text;
        if (text) yield text;
      }
      if (done) {
        const lastLine = answer.trimEnd().split("\n").pop() ?? "";
        // A long answer cut at the token limit is still useful; one that ends on a heading is not.
        const complete = finishReason === "STOP" || finishReason === "MAX_TOKENS";
        if (answer && (!complete || /^#{1,6}\s/.test(lastLine))) {
          throw new Error(`answer stopped early (${finishReason}, ${answer.length} characters)`);
        }
        return;
      }
    }
  } finally {
    await reader.cancel().catch(() => undefined);
  }
}

export interface AiStream {
  /** False when the strong models were busy and the fast one is answering. */
  requestedTier: boolean;
  /** Throws when the connection breaks midway. */
  text: AsyncGenerator<string>;
}

const OPENING_CHARS = 60;

/**
 * Resolves once the first words have arrived, so a caller can still answer 503
 * (and charge nothing) when no model responds.
 */
export async function streamAnswer(
  req: AiRequest & { signal: AbortSignal; firstTokenMs?: number },
): Promise<AiStream | null> {
  const key = apiKey();
  if (!key) return null;
  const [primary, backup] = modelsFor(req.tier);
  // Two full waits for a strong model would outlast the request, and in a chat a
  // quick answer from the fast model beats none. The student is told about it.
  const plan: { model: string; tier: AiTier }[] =
    req.tier === "strong"
      ? [{ model: primary, tier: "strong" }, { model: modelsFor("fast")[0], tier: "fast" }]
      : [{ model: primary, tier: "fast" }, { model: backup, tier: "fast" }];

  for (const { model, tier } of plan) {
    if (req.signal.aborted) return null;
    const abort = new AbortController();
    const signal = AbortSignal.any([req.signal, abort.signal]);
    let timer = setTimeout(() => abort.abort(), req.firstTokenMs ?? 25_000);
    try {
      const res = await post(
        model,
        "streamGenerateContent?alt=sse",
        key,
        requestBody(req, tier === "fast" ? "low" : "medium"),
        signal,
      );
      if (!res.ok || !res.body) {
        clearTimeout(timer);
        logFailure(model, `HTTP ${res.status}`);
        continue;
      }
      const source = readSse(res.body);
      // Hold the first line back: an answer that dies there goes to the next model instead.
      let opening = "";
      let ended = false;
      while (opening.length < OPENING_CHARS && !ended) {
        const next = await source.next();
        if (next.done) ended = true;
        else opening += next.value;
      }
      if (!opening) {
        clearTimeout(timer);
        logFailure(model, "empty answer");
        continue;
      }
      const text = (async function* () {
        try {
          yield opening;
          while (!ended) {
            clearTimeout(timer);
            timer = setTimeout(() => abort.abort(), 30_000);
            const next = await source.next();
            if (next.done) return;
            yield next.value;
          }
        } finally {
          clearTimeout(timer);
          abort.abort();
        }
      })();
      return { requestedTier: tier === req.tier, text };
    } catch (err) {
      clearTimeout(timer);
      logFailure(model, err);
    }
  }
  return null;
}
