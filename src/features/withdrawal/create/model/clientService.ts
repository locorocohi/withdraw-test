import { generateIdempotencyKey } from "@/shared/lib/idempotency";
import { withdrawalsApi } from "@/entities/withdrawal";
import type { CreateWithdrawalBody, Withdrawal } from "@/entities/withdrawal";

export async function createWithdrawal(
  body: CreateWithdrawalBody,
  idempotencyKey?: string
): Promise<Withdrawal> {
  const key = idempotencyKey ?? generateIdempotencyKey();
  return withdrawalsApi.create(body, key);
}
