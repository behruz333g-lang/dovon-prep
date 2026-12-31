"use client";

import * as React from "react";
import { Square, Volume2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { playClip, stopClip } from "@/lib/audio/clip-player";
import { findInTranscript, type TranscriptSegment } from "@/lib/audio/transcript";

/** Plays exactly the part of a recording where `text` is said. Renders nothing if that part is unknown. */
export function PlayClipButton({
  src,
  segments,
  text,
  label,
  fromStart = false,
}: {
  src: string | null;
  segments: TranscriptSegment[];
  text: string | null;
  label: string;
  fromStart?: boolean;
}) {
  const [playing, setPlaying] = React.useState(false);
  const playingRef = React.useRef(false);

  React.useEffect(
    () => () => {
      if (playingRef.current) stopClip();
    },
    [],
  );

  const range = React.useMemo(() => findInTranscript(segments, text), [segments, text]);
  const start = range ? segments[range.first].startSec : null;
  const end = range ? segments[range.last].endSec : null;
  if (!src || start === null || end === null) return null;

  function toggle() {
    if (playing) {
      stopClip();
      return;
    }
    playClip(src!, fromStart ? 0 : Math.max(0, start! - 0.3), end! + 0.3, (failed) => {
      playingRef.current = false;
      setPlaying(false);
      if (failed) toast.error("The recording could not be played. Check your connection.");
    });
    playingRef.current = true;
    setPlaying(true);
  }

  return (
    <Button type="button" size="xs" variant="outline" onClick={toggle} className="gap-1.5">
      {playing ? <Square className="size-3" /> : <Volume2 className="size-3" />}
      <span>{playing ? "Stop" : label}</span>
    </Button>
  );
}
