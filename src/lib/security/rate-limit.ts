import "server-only";

interface RateLimitBucket {
  timestamps: number[];
}

const MAX_BUCKETS = 10_000;
const store = new Map<string, RateLimitBucket>();

function pruneBuckets(now: number, maxWindowMs: number): void {
  if (store.size <= MAX_BUCKETS) return;
  for (const [key, bucket] of store) {
    const active = bucket.timestamps.filter((ts) => now - ts < maxWindowMs);
    if (active.length === 0) {
      store.delete(key);
    } else {
      bucket.timestamps = active;
    }
    if (store.size <= MAX_BUCKETS * 0.8) break;
  }
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSec: number;
}

/**
 * Sliding-window in-memory rate limiter for server routes and actions.
 * Key should combine route/action name and actor identity (userId or IP).
 */
export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  pruneBuckets(now, windowMs);

  const existing = store.get(key);
  const recent = existing
    ? existing.timestamps.filter((ts) => now - ts < windowMs)
    : [];

  if (recent.length >= limit) {
    const oldest = recent[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    store.set(key, { timestamps: recent });
    return { allowed: false, remaining: 0, retryAfterSec };
  }

  recent.push(now);
  store.set(key, { timestamps: recent });
  return {
    allowed: true,
    remaining: Math.max(0, limit - recent.length),
    retryAfterSec: 0,
  };
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}
