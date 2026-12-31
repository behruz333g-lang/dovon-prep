import type { Json } from "@/types/database";

/** One sentence of a recording. Times are null when the recording was not made by our generator. */
export interface TranscriptSegment {
  speaker: string | null;
  text: string;
  startSec: number | null;
  endSec: number | null;
}

export function parseTranscriptSegments(value: Json | null | undefined): TranscriptSegment[] {
  if (!Array.isArray(value)) return [];
  const out: TranscriptSegment[] = [];
  for (const row of value) {
    if (!row || typeof row !== "object" || Array.isArray(row)) continue;
    if (typeof row.text !== "string" || !row.text.trim()) continue;
    const timed = typeof row.start_sec === "number" && typeof row.end_sec === "number";
    out.push({
      speaker: typeof row.speaker === "string" ? row.speaker : null,
      text: row.text,
      startSec: timed ? (row.start_sec as number) : null,
      endSec: timed ? (row.end_sec as number) : null,
    });
  }
  return out;
}

const flat = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

/** First and last segment that contain the quote (it may run over several sentences). */
export function findInTranscript(
  segments: TranscriptSegment[],
  quote: string | null,
): { first: number; last: number } | null {
  const wanted = quote ? flat(quote) : "";
  if (!wanted) return null;
  let text = " ";
  const ends = segments.map((s) => {
    text += `${flat(s.text)} `;
    return text.length;
  });
  const at = text.indexOf(` ${wanted} `);
  if (at < 0) return null;
  const last = at + wanted.length;
  return {
    first: ends.findIndex((end) => end > at + 1),
    last: ends.findIndex((end) => end > last),
  };
}
