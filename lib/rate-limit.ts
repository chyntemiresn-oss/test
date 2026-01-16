type RateLimitEntry = { count: number; expiresAt: number };

const store = new Map<string, RateLimitEntry>();

export const rateLimit = (key: string, limit = 5, windowMs = 60_000) => {
  const now = Date.now();
  const entry = store.get(key);
  if (!entry || entry.expiresAt < now) {
    store.set(key, { count: 1, expiresAt: now + windowMs });
    return { ok: true, remaining: limit - 1 };
  }
  if (entry.count >= limit) {
    return { ok: false, remaining: 0 };
  }
  entry.count += 1;
  store.set(key, entry);
  return { ok: true, remaining: limit - entry.count };
};
