"use client";

import { WithdrawForm, WithdrawResult } from "@/widgets/withdraw-form";

export function WithdrawPage() {
  return (
    <div className="flex flex-col gap-8 p-8 w-96">
      <h1 className="text-2xl font-bold">Withdraw</h1>
      <WithdrawResult />
      <WithdrawForm />
    </div>
  );
}
