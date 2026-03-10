import { delay } from "./delay";
import { getMessageFromErrorBody } from "./errorMessage";

/** Thrown when the request failed and should not be retried (e.g. 409 Conflict). */
export class NoRetryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NoRetryError";
  }
}

export async function fetchWithRetry(
  url: string,
  options: RequestInit,
  retries: number,
  retryDelayMs: number
): Promise<Response> {
  let lastError: Error | null = null;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, options);
      if (res.ok) return res;
      const text = await res.text();
      let message = res.statusText;
      try {
        const data = JSON.parse(text);
        const msg = getMessageFromErrorBody(data);
        if (msg) message = msg;
      } catch {
        // use statusText
      }
      if (res.status === 409) throw new NoRetryError(message);
      throw new Error(message);
    } catch (e) {
      lastError = e instanceof Error ? e : new Error(String(e));
      if (lastError instanceof NoRetryError) throw lastError;
      if (attempt < retries) {
        await delay(retryDelayMs * (attempt + 1));
      }
    }
  }
  throw lastError;
}
