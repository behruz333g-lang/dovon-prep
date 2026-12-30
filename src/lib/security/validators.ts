import "server-only";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isValidUuid(value: unknown): value is string {
  return typeof value === "string" && UUID_REGEX.test(value.trim());
}

/**
 * Prevents open-redirect attacks by permitting only relative single-slash paths.
 */
export function safeRedirectPath(value: string | null | undefined, fallback = "/dashboard"): string {
  if (!value) return fallback;
  const trimmed = value.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.includes("\\") || trimmed.includes("://")) {
    return fallback;
  }
  return trimmed;
}

/**
 * Verifies mutating API requests come from the same host/origin when Origin or Referer is present.
 */
export function verifySameOrigin(request: Request): boolean {
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!host) return false;

  const allowedHosts = new Set<string>([host.toLowerCase()]);
  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (configuredSiteUrl) {
    try {
      allowedHosts.add(new URL(configuredSiteUrl).host.toLowerCase());
    } catch {
      // Ignore malformed env var
    }
  }

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      return allowedHosts.has(new URL(origin).host.toLowerCase());
    } catch {
      return false;
    }
  }

  const referer = request.headers.get("referer");
  if (referer) {
    try {
      return allowedHosts.has(new URL(referer).host.toLowerCase());
    } catch {
      return false;
    }
  }

  // Non-browser or same-site fetches without Origin/Referer must still pass auth/cookies.
  return true;
}

export type BinaryKind = "pdf" | "image" | "audio";

function startsWithBytes(bytes: Uint8Array, signature: number[], offset = 0): boolean {
  if (bytes.length < offset + signature.length) return false;
  for (let i = 0; i < signature.length; i++) {
    if (bytes[offset + i] !== signature[i]) return false;
  }
  return true;
}

export function validateMagicBytes(bytes: Uint8Array, kind: BinaryKind): boolean {
  if (bytes.length < 4) return false;

  if (kind === "pdf") {
    // %PDF-
    return startsWithBytes(bytes, [0x25, 0x50, 0x44, 0x46, 0x2d]);
  }

  if (kind === "image") {
    const isPng = startsWithBytes(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const isJpeg = startsWithBytes(bytes, [0xff, 0xd8, 0xff]);
    const isWebp =
      startsWithBytes(bytes, [0x52, 0x49, 0x46, 0x46]) &&
      startsWithBytes(bytes, [0x57, 0x45, 0x42, 0x50], 8);
    return isPng || isJpeg || isWebp;
  }

  // audio: WebM/EBML, Ogg, WAV (RIFF..WAVE), MP4/M4A (ftyp), MP3 (ID3 or frame sync), FLAC
  const isWebm = startsWithBytes(bytes, [0x1a, 0x45, 0xdf, 0xa3]);
  const isOgg = startsWithBytes(bytes, [0x4f, 0x67, 0x67, 0x53]);
  const isWav =
    startsWithBytes(bytes, [0x52, 0x49, 0x46, 0x46]) &&
    startsWithBytes(bytes, [0x57, 0x41, 0x56, 0x45], 8);
  const isMp4 = startsWithBytes(bytes, [0x66, 0x74, 0x79, 0x70], 4);
  const isId3Mp3 = startsWithBytes(bytes, [0x49, 0x44, 0x33]);
  const isRawMp3 = bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0;
  const isFlac = startsWithBytes(bytes, [0x66, 0x4c, 0x61, 0x43]);
  return isWebm || isOgg || isWav || isMp4 || isId3Mp3 || isRawMp3 || isFlac;
}
