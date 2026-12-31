import { playClip, stopClip } from "@/lib/audio/clip-player";
import { findInTranscript, parseTranscriptSegments } from "@/lib/audio/transcript";
import { speakEnglish } from "@/lib/audio/tts-voice";
import type { Tables } from "@/types/database";

export function silenceExaminer(): void {
  stopClip();
  if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
}

/**
 * Says one line and resolves when it is finished: the recorded examiner when that
 * line is in the recording, otherwise the browser's own voice.
 */
export function sayAsExaminer(
  text: string,
  prompt: Pick<Tables<"speaking_prompts">, "audio_url" | "transcript_segments"> | null,
  fromStart = false,
): Promise<void> {
  return new Promise((resolve) => {
    const browserVoice = () => {
      // Some browsers never report the end of speech, so the exam must not wait forever.
      const limit = setTimeout(resolve, 3000 + text.length * 95);
      const speaking = speakEnglish(text, {
        onEnd: () => {
          clearTimeout(limit);
          resolve();
        },
      });
      if (!speaking) {
        clearTimeout(limit);
        resolve();
      }
    };
    const segments = parseTranscriptSegments(prompt?.transcript_segments);
    const range = findInTranscript(segments, text);
    const start = range ? segments[range.first].startSec : null;
    const end = range ? segments[range.last].endSec : null;
    if (!prompt?.audio_url || start === null || end === null) {
      browserVoice();
      return;
    }
    playClip(prompt.audio_url, fromStart ? 0 : Math.max(0, start - 0.2), end + 0.3, (failed) =>
      failed ? browserVoice() : resolve(),
    );
  });
}
