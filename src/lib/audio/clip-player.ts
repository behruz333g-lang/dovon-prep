/** Plays one stretch of a recording. A single shared element, so two clips never overlap. */
let element: HTMLAudioElement | null = null;
let finish: (() => void) | null = null;

export function stopClip(): void {
  element?.pause();
  const done = finish;
  finish = null;
  done?.();
}

export function playClip(
  src: string,
  fromSec: number,
  toSec: number,
  onStop: (failed: boolean) => void,
): void {
  stopClip();
  document.querySelectorAll("audio").forEach((other) => other.pause());
  const audio = (element ??= new Audio());
  const done = (failed: boolean) => {
    if (finish !== stop) return;
    finish = null;
    audio.pause();
    onStop(failed);
  };
  const stop = () => onStop(false);
  finish = stop;
  if (audio.src !== src) audio.src = src;
  audio.currentTime = fromSec;
  audio.ontimeupdate = () => {
    if (audio.currentTime >= toSec) done(false);
  };
  audio.onended = () => done(false);
  audio.onerror = () => done(true);
  audio.play().catch(() => done(true));
}
