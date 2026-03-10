/**
 * Centralized env config. Use this instead of process.env in app code.
 */
const raw = (name: string): string => process.env[name] ?? "";

const _apiBase = raw("NEXT_PUBLIC_API_BASE_URL").replace(/\/$/, "");
const _retryCount = parseInt(raw("NEXT_PUBLIC_API_RETRY_COUNT"), 10);
const _retryDelay = parseInt(raw("NEXT_PUBLIC_API_RETRY_DELAY_MS"), 10);

export const env = {
  /** Base URL for client API calls; empty = same-origin. */
  apiBaseUrl:
    _apiBase || (typeof window !== "undefined" ? window.location.origin : ""),
  apiRetryCount: Number.isNaN(_retryCount) ? 2 : Math.max(0, _retryCount),
  apiRetryDelayMs: Number.isNaN(_retryDelay) ? 500 : Math.max(0, _retryDelay),
} as const;
