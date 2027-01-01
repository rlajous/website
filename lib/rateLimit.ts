const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MAX_KEYS = 5000;

const hits = new Map<string, number[]>();

/**
 * Best-effort limit of five messages per key every ten minutes. It lives in the memory of one
 * server instance, so it slows down a flood but is not a hard guarantee.
 *
 * @param key - Caller identifier, normally the IP address.
 * @returns True when the caller is over the limit and the request should be refused.
 */
export function isRateLimited(key: string, now: number = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;

  if (hits.size >= MAX_KEYS) hits.clear();
  hits.set(key, [...recent, now]);
  return false;
}
