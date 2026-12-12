/** Largest request body the contact endpoint will parse (a valid message is well under 3 KB). */
export const MAX_BODY_BYTES = 10_000;

export function isBodyTooLarge(raw: string): boolean {
  return new TextEncoder().encode(raw).length > MAX_BODY_BYTES;
}

interface RateLimiterOptions {
  max: number;
  windowMs: number;
  now?: () => number;
}

/**
 * Fixed-window, in-memory limiter. On serverless each instance keeps its own counts, so this slows a
 * simple flood but is not a hard guarantee; pair it with a Vercel Firewall rate-limit rule.
 */
export function createRateLimiter({ max, windowMs, now = Date.now }: RateLimiterOptions) {
  const hits = new Map<string, { count: number; resetAt: number }>();

  function sweep(current: number): void {
    for (const [key, entry] of hits) {
      if (entry.resetAt <= current) hits.delete(key);
    }
  }

  return {
    allow(key: string): boolean {
      const current = now();
      sweep(current);
      const entry = hits.get(key);
      if (!entry) {
        hits.set(key, { count: 1, resetAt: current + windowMs });
        return true;
      }
      if (entry.count >= max) return false;
      entry.count += 1;
      return true;
    },
    size(): number {
      return hits.size;
    },
  };
}
