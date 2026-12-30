/**
 * Small fixed-window rate limiter kept in memory.
 *
 * On Vercel each function instance has its own memory, so this is a
 * best-effort brake against one visitor hammering the chat, not a hard
 * global quota. Pair it with a Vercel Firewall rate-limit rule for that.
 */
export type RateLimitResult = {
  ok: boolean
  remaining: number
  resetMs: number
}

export function createRateLimiter({
  limit,
  windowMs,
  now = () => Date.now(),
}: {
  limit: number
  windowMs: number
  now?: () => number
}) {
  const hits = new Map<string, { count: number; start: number }>()

  return function check(key: string): RateLimitResult {
    const t = now()
    // drop stale entries so the map can't grow forever
    if (hits.size > 5000) {
      for (const [k, v] of hits) if (t - v.start >= windowMs) hits.delete(k)
    }
    const entry = hits.get(key)
    if (!entry || t - entry.start >= windowMs) {
      hits.set(key, { count: 1, start: t })
      return { ok: true, remaining: limit - 1, resetMs: windowMs }
    }
    const resetMs = windowMs - (t - entry.start)
    if (entry.count >= limit) return { ok: false, remaining: 0, resetMs }
    entry.count++
    return { ok: true, remaining: limit - entry.count, resetMs }
  }
}

/** Best guess at the visitor's IP from Vercel / proxy headers. */
export function clientKey(headers: Headers) {
  return (
    headers.get('x-real-ip') ??
    headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'anon'
  )
}
