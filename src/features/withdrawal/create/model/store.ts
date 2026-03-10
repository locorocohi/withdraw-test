import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Withdrawal } from "@/entities/withdrawal";
import { WITHDRAWAL_STORAGE_KEY } from "../constants";

export interface WithdrawState {
  lastWithdrawal: Withdrawal | null;
  savedAt: number;
  setLastWithdrawal: (w: Withdrawal | null) => void;
}

export const useWithdrawStore = create<WithdrawState>()(
  persist(
    (set) => ({
      lastWithdrawal: null,
      savedAt: 0,
      setLastWithdrawal: (w) =>
        set({
          lastWithdrawal: w,
          savedAt: w ? Date.now() : 0,
        }),
    }),
    {
      name: WITHDRAWAL_STORAGE_KEY,
      partialize: (state) => ({
        lastWithdrawal: state.lastWithdrawal,
        savedAt: state.savedAt,
      }),
    }
  )
);
