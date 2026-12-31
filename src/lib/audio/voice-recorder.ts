// Safari records MP4, everyone else WebM. A low bitrate keeps a whole exam small enough to grade.
const FORMATS = [
  { mime: "audio/webm;codecs=opus", extension: "webm" },
  { mime: "audio/webm", extension: "webm" },
  { mime: "audio/mp4", extension: "mp4" },
  { mime: "audio/ogg", extension: "ogg" },
];

export interface VoiceRecording {
  blob: Blob;
  /** Without codec parameters, as the storage bucket expects. */
  mimeType: string;
  extension: string;
  seconds: number;
}

export interface VoiceRecorder {
  /** Ends the recording and releases the microphone. */
  stop: () => Promise<VoiceRecording>;
  /** Drops the recording and releases the microphone. */
  cancel: () => void;
}

/** Throws when the browser has no recorder or the student refuses the microphone. */
export async function startVoiceRecording(): Promise<VoiceRecorder> {
  if (typeof MediaRecorder === "undefined" || !navigator.mediaDevices?.getUserMedia) {
    throw new Error("Voice recording is not supported in this browser.");
  }
  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch {
    throw new Error("The microphone is blocked. Allow it in your browser and try again.");
  }
  const release = () => stream.getTracks().forEach((track) => track.stop());
  const format = FORMATS.find((f) => MediaRecorder.isTypeSupported(f.mime));
  if (!format) {
    release();
    throw new Error("Voice recording is not supported in this browser.");
  }
  const recorder = new MediaRecorder(stream, { mimeType: format.mime, audioBitsPerSecond: 32_000 });
  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (e) => {
    if (e.data.size > 0) chunks.push(e.data);
  };
  const mimeType = format.mime.split(";")[0];
  const startedAt = performance.now();
  let endedAt: number | null = null;
  const stopped = new Promise<void>((resolve) => {
    recorder.onstop = () => {
      endedAt ??= performance.now();
      release();
      resolve();
    };
  });
  recorder.start();

  return {
    async stop() {
      endedAt ??= performance.now();
      if (recorder.state !== "inactive") recorder.stop();
      await stopped;
      return {
        blob: new Blob(chunks, { type: mimeType }),
        mimeType,
        extension: format.extension,
        seconds: Math.max(1, Math.round((endedAt - startedAt) / 1000)),
      };
    },
    cancel() {
      if (recorder.state !== "inactive") recorder.stop();
      else release();
    },
  };
}
