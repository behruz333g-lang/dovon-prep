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
 * strong: Deep/Socratic tutor, images, writing and speaking grading, Max plan.
 */
export type AiTier = "fast" | "strong";

// Checked against the live /models list and with real requests on 2026-12-31.
// `backup` is used for the single retry: Gemini counts quota per model, so asking
// the same model again after a 429 cannot succeed.
const MODELS: Record<AiTier, { primary: string; backup: string }> = {
  fast: { primary: "gemini-3.5-flash-lite", backup: "gemini-3.5-flash" },
  strong: { primary: "gemini-4-hydrogen", backup: "gemini-3.8-flash" },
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

function requestBody(req: AiRequest, json?: z.ZodType, isRetry = false): string {
  return JSON.stringify({
    system_instruction: { parts: [{ text: req.system }] },
    contents: req.contents,
    generationConfig: {
      temperature: req.temperature ?? 0.3,
      // Thinking tokens count towards this limit.
      maxOutputTokens: req.maxOutputTokens ?? 8192,
      thinkingConfig: { thinkingLevel: req.tier === "fast" || isRetry ? "low" : "medium" },
      ...(json
        ? { responseMimeType: "application/json", responseJsonSchema: z.toJSONSchema(json) }
        : {}),
    },
  });
}

/** The key travels in a header, so it never appears in a URL or an error message. */
function post(model: string, method: string, key: string, body: string, signal: AbortSignal) {
  return fetch(`${API}/${encodeURIComponent(model)}:${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body,
    signal,
    cache: "no-store",
  });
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
  },
): Promise<T | null> {
  const key = apiKey();
  if (!key) return null;
  for (const [attempt, model] of modelsFor(req.tier).entries()) {
    try {
      // The retry thinks less, so a slow first try is not followed by a second slow one.
      const res = await post(
        model,
        "generateContent",
        key,
        requestBody(req, req.schema, attempt > 0),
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
      return parsed.data;
    } catch (err) {
      logFailure(model, err);
    }
  }
  return null;
}

async function* readSse(body: ReadableStream<Uint8Array>): AsyncGenerator<string> {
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
        const text = chunkText(JSON.parse(line.slice(5)) as GeminiChunk);
        if (text) yield text;
      }
      if (done) return;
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
    let timer = setTimeout(() => abort.abort(), req.firstTokenMs ?? 45_000);
    try {
      const res = await post(
        model,
        "streamGenerateContent?alt=sse",
        key,
        requestBody({ ...req, tier }),
        signal,
      );
      if (!res.ok || !res.body) {
        clearTimeout(timer);
        logFailure(model, `HTTP ${res.status}`);
        continue;
      }
      const source = readSse(res.body);
      const first = await source.next();
      if (first.done) {
        clearTimeout(timer);
        logFailure(model, "empty answer");
        continue;
      }
      const text = (async function* () {
        try {
          let next: IteratorResult<string> = first;
          while (!next.done) {
            yield next.value;
            clearTimeout(timer);
            timer = setTimeout(() => abort.abort(), 30_000);
            next = await source.next();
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
