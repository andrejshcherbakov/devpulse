export const THROTTLER_NAMES = {
  burst: 'burst',
  sustained: 'sustained',
} as const;

export const THROTTLER_TTL_MS = {
  burst: 1000,
  sustained: 60_000,
} as const;
