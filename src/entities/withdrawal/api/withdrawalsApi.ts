import { env } from "@/shared/config/env";
import { fetchWithRetry } from "@/shared/lib/fetchWithRetry";
import type { Withdrawal, CreateWithdrawalBody } from "../model/types";

export class WithdrawalApi {
  private readonly basePath = "/api/v1/withdrawals";

  private buildUrl(path: string): string {
    return `${env.apiBaseUrl}${this.basePath}${path}`;
  }

  async create(
    body: CreateWithdrawalBody,
    idempotencyKey: string
  ): Promise<Withdrawal> {
    const res = await fetchWithRetry(
      this.buildUrl(""),
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": idempotencyKey,
        },
        body: JSON.stringify(body),
      },
      env.apiRetryCount,
      env.apiRetryDelayMs
    );
    const data: Withdrawal = await res.json();
    return data;
  }
}

export const withdrawalsApi = new WithdrawalApi();
