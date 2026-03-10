import type { Withdrawal } from "@/entities/withdrawal";
import type { WithdrawState } from "./store";
import { LAST_WITHDRAWAL_TTL_MS } from "../constants";

/** Returns lastWithdrawal only if within TTL; otherwise null. Use this for display. */
export function getValidLastWithdrawal(state: WithdrawState): Withdrawal | null {
  const { lastWithdrawal, savedAt } = state;
  if (!lastWithdrawal || !savedAt) return null;
  if (Date.now() - savedAt > LAST_WITHDRAWAL_TTL_MS) return null;
  return lastWithdrawal;
}
