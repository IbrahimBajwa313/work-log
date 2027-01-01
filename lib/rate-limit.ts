/**
 * In-memory rate limiter, keyed by any string, e.g. `reminders:ip:1.2.3.4`.
 */
const buckets: Map<string, { count: number; resetAt: number }> = new Map();

export function rateLimit(
  key: string,
  limit: number,
  windowMs: number
): { ok: true } | { ok: false; retryAfterMs: number } {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true };
  }
  if (bucket.count >= limit) {
    return { ok: false, retryAfterMs: bucket.resetAt - now };
  }
  bucket.count += 1;
  buckets.set(key, bucket);
  return { ok: true };
}
