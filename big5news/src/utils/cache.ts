// localStorage cache for API responses. Completed seasons never change,
// so we use a long TTL to avoid exhausting the 100 req/day free plan limit.
const TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

export function readCache<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const { data, ts } = JSON.parse(raw) as { data: T; ts: number };
    if (Date.now() - ts > TTL_MS) {
      localStorage.removeItem(key);
      return null;
    }
    return data;
  } catch {
    return null;
  }
}

export function writeCache<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify({ data, ts: Date.now() }));
  } catch {
    // quota exceeded or unavailable — ignore
  }
}
