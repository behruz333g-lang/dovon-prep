import "server-only";

export interface GeminiPart {
  text?: string;
  inline_data?: {
    mime_type: string;
    data: string;
  };
}

export interface GeminiContentMessage {
  role: "user" | "model";
  parts: GeminiPart[];
}

const DEFAULT_MODEL_CHAIN = [
  "gemini-3.5-flash",
  "gemini-3.5-flash-lite",
  "gemini-flash-lite-latest",
  "gemini-3-flash-preview",
];

function getModelCandidates(): string[] {
  const custom = process.env.GEMINI_MODEL?.trim();
  const list = custom ? [custom, ...DEFAULT_MODEL_CHAIN] : DEFAULT_MODEL_CHAIN;
  return Array.from(new Set(list.filter(Boolean)));
}

export async function generateGeminiContent(input: {
  systemPrompt: string;
  contents: GeminiContentMessage[];
  temperature?: number;
  maxOutputTokens?: number;
  jsonMode?: boolean;
}): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  const models = getModelCandidates();
  for (const model of models) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: AbortSignal.timeout(30_000),
          body: JSON.stringify({
            system_instruction: { parts: [{ text: input.systemPrompt }] },
            contents: input.contents,
            generationConfig: {
              temperature: input.temperature ?? 0.3,
              ...(input.maxOutputTokens ? { maxOutputTokens: input.maxOutputTokens } : {}),
              ...(input.jsonMode ? { responseMimeType: "application/json" } : {}),
            },
          }),
        },
      );

      if (!res.ok) {
        console.warn(`[gemini] Model ${model} returned HTTP ${res.status}`);
        continue;
      }

      const data = (await res.json()) as {
        candidates?: { content?: { parts?: { text?: string }[] } }[];
      };
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (text) return text;
    } catch (err) {
      console.warn(
        `[gemini] Model ${model} request error:`,
        err instanceof Error ? err.message : "unknown",
      );
    }
  }

  return null;
}

export function extractJsonObject(rawText: string | null): Record<string, unknown> | null {
  if (!rawText) return null;
  const cleaned = rawText
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  const match = /\{[\s\S]*\}/.exec(cleaned);
  if (!match) return null;
  try {
    return JSON.parse(match[0]) as Record<string, unknown>;
  } catch {
    return null;
  }
}
