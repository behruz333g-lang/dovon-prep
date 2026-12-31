"use client";

import * as React from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { formatMmSs } from "@/components/exam/shared-cbt-helpers";
import { Button } from "@/components/ui/button";
import { stopClip } from "@/lib/audio/clip-player";
import { findInTranscript, type TranscriptSegment } from "@/lib/audio/transcript";
import { cn } from "@/lib/utils";

/**
 * Replayable recording for practice and review. With `segments` it also shows the
 * transcript, follows the audio, and jumps when a line is clicked.
 * The strict one-play exam mode lives in the CBT simulator.
 */
export function ExamAudioPlayer({
  src,
  segments = [],
  evidence = [],
}: {
  src: string | null;
  segments?: TranscriptSegment[];
  evidence?: { label: string; quote: string | null }[];
}) {
  const audioRef = React.useRef<HTMLAudioElement>(null);
  const listRef = React.useRef<HTMLOListElement>(null);
  const [playing, setPlaying] = React.useState(false);
  const [time, setTime] = React.useState(0);
  const [duration, setDuration] = React.useState(0);
  const [rate, setRate] = React.useState(1);
  const [failed, setFailed] = React.useState(false);

  React.useEffect(() => {
    setTime(0);
    setFailed(false);
    // Metadata can arrive before React attaches its listener.
    const audio = audioRef.current;
    if (audio && Number.isFinite(audio.duration)) setDuration(audio.duration);
  }, [src]);

  const started = playing || time > 0;
  let active = -1;
  if (src && started) {
    segments.forEach((s, i) => {
      if (s.startSec !== null && s.startSec <= time + 0.05) active = i;
    });
  }

  // Keep the current line in view inside the transcript box, without moving the page.
  React.useEffect(() => {
    const list = listRef.current;
    const line = list?.children[active] as HTMLElement | undefined;
    if (!list || !line || !playing) return;
    list.scrollTo({ top: line.offsetTop - list.clientHeight / 3, behavior: "smooth" });
  }, [active, playing]);

  const tags = React.useMemo(() => {
    const out = new Map<number, string[]>();
    for (const e of evidence) {
      const range = findInTranscript(segments, e.quote);
      if (!range) continue;
      for (let i = range.first; i <= range.last; i++) {
        out.set(i, [...(out.get(i) ?? []), e.label]);
      }
    }
    return out;
  }, [evidence, segments]);

  function start(audio: HTMLAudioElement) {
    audio.play().catch((e: unknown) => {
      // Pausing right after pressing Play is not a failure.
      if (!(e instanceof DOMException && e.name === "AbortError")) setFailed(true);
    });
  }

  function seek(sec: number, play = false) {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = sec;
    setTime(sec);
    if (play) start(audio);
  }

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    if (failed) audio.load();
    setFailed(false);
    start(audio);
  }

  return (
    <div className="space-y-3">
      {src && (
        <div className="rounded-xl border border-[#E2E8F0] bg-[#F7F8FA] p-3 text-[#0B1B34]">
          <audio
            ref={audioRef}
            src={src}
            preload="metadata"
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            onPlay={(e) => {
              stopClip();
              e.currentTarget.playbackRate = rate;
              setPlaying(true);
            }}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onError={() => setFailed(true)}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              size="sm"
              onClick={toggle}
              className="gap-1.5 bg-[#0B1B34] text-[#FFFFFF] hover:bg-[#13294B]"
            >
              {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
              <span>{playing ? "Pause" : "Play"}</span>
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => seek(Math.max(0, time - 5))}
              className="gap-1.5"
            >
              <RotateCcw className="size-3.5" />
              <span>5s</span>
            </Button>
            <input
              type="range"
              min={0}
              max={duration || 1}
              step={0.1}
              value={Math.min(time, duration || 1)}
              onChange={(e) => seek(Number(e.target.value))}
              aria-label="Position in the recording"
              aria-valuetext={`${formatMmSs(Math.floor(time))} of ${formatMmSs(Math.floor(duration))}`}
              className="h-8 min-w-32 flex-1 accent-[#0B1B34]"
            />
            <span className="font-mono text-xs">
              {formatMmSs(Math.floor(time))} / {formatMmSs(Math.floor(duration))}
            </span>
            <select
              aria-label="Playback speed"
              value={rate}
              onChange={(e) => {
                const next = Number(e.target.value);
                setRate(next);
                if (audioRef.current) audioRef.current.playbackRate = next;
              }}
              className="h-8 rounded-md border border-[#CBD5E1] bg-[#FFFFFF] px-2 font-mono text-xs"
            >
              <option value={0.75}>0.75x</option>
              <option value={0.85}>0.85x</option>
              <option value={1}>1.0x</option>
              <option value={1.25}>1.25x</option>
              <option value={1.5}>1.5x</option>
            </select>
          </div>
          {failed && (
            <p role="alert" className="mt-2 text-xs font-medium text-[#9B1C1C]">
              The recording could not be loaded. Check your connection and press Play again.
            </p>
          )}
        </div>
      )}

      {segments.length > 0 && (
        <ol
          ref={listRef}
          aria-label="Transcript"
          className="relative max-h-80 overflow-y-auto rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-2 text-sm leading-relaxed text-[#0A1220]"
        >
          {segments.map((s, i) => {
            const newSpeaker = s.speaker !== null && s.speaker !== segments[i - 1]?.speaker;
            const labels = tags.get(i);
            const start = s.startSec;
            const body = (
              <>
                {s.text}
                {labels && (
                  <span className="ml-1.5 rounded bg-[#8F7448] px-1.5 py-0.5 text-[10px] font-semibold text-[#FFFFFF]">
                    {labels.join(", ")}
                  </span>
                )}
              </>
            );
            const look = cn(
              "block w-full rounded-md px-2 py-1 text-left",
              labels && "bg-[#FEF3C7]",
              i === active && "bg-[#0B1B34]/10 font-medium ring-1 ring-[#0B1B34]/30",
            );
            return (
              <li key={i}>
                {newSpeaker && (
                  <p className="px-2 pt-2 text-xs font-semibold text-[#475569]">{s.speaker}</p>
                )}
                {src && start !== null ? (
                  <button
                    type="button"
                    aria-current={i === active}
                    onClick={() => seek(Math.max(0, start - 0.1), true)}
                    className={cn(look, "hover:bg-[#0B1B34]/5")}
                  >
                    {body}
                  </button>
                ) : (
                  <p className={look}>{body}</p>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
