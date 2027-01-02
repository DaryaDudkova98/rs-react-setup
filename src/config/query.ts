const DEFAULT_TTL_SECONDS = 86400;

function getCacheTtlSeconds(): number {
  const raw = import.meta.env.VITE_CACHE_TTL;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_TTL_SECONDS;
}

export const CACHE_TTL_MS = getCacheTtlSeconds() * 1000;
