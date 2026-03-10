import { getWithdrawalById, createWithdrawalInDb } from "@/entities/withdrawal";
import { IdempotencyConflictError } from "@/shared/lib/errors/idempotencyConflict";
import type { CreateWithdrawalBody, Withdrawal } from "@/entities/withdrawal";

export async function createWithdrawalForUser(
  userId: string,
  body: CreateWithdrawalBody,
  idempotencyKey: string
): Promise<Withdrawal> {
  const result = await createWithdrawalInDb(userId, body, idempotencyKey);

  if (!result.success) {
    throw new IdempotencyConflictError();
  }

  return result.withdrawal;
}

export async function getWithdrawalForUser(
  userId: string,
  id: string
): Promise<Withdrawal | null> {
  return getWithdrawalById(id, userId);
}
