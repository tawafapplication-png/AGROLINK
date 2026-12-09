/** Parses a route/form id. Returns null for anything that is not a positive integer (e.g. "abc", "1.5", "-3"). */
export function toId(raw: unknown): number | null {
  const n = typeof raw === "number" ? raw : typeof raw === "string" && /^\d+$/.test(raw) ? Number(raw) : NaN;
  return Number.isSafeInteger(n) && n > 0 ? n : null;
}
