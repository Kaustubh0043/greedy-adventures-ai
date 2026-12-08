type Bucket = { count: number; reset: number };

const buckets = new Map<string, Bucket>();

/**
 * Small in-process sliding-window limiter for this assignment build.
 * It protects a single Node process only. A public deployment should also set
 * an edge/hosting rate-limit rule for the same routes (see README).
 */
export function rateLimit(key: string, limit = 5, windowMs = 60_000) {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || bucket.reset <= now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return { allowed: true, retryAfter: 0 };
  }
  if (bucket.count >= limit)
    return {
      allowed: false,
      retryAfter: Math.max(1, Math.ceil((bucket.reset - now) / 1000)),
    };
  bucket.count += 1;
  return { allowed: true, retryAfter: 0 };
}

export function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return (
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local"
  );
}

/** Test helper. Not used by the running application. */
export function resetRateLimit() {
  buckets.clear();
}
