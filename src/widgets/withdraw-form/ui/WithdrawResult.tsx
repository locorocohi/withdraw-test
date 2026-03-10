"use client";

import { memo, useMemo } from "react";
import {
  useWithdrawStore,
  getValidLastWithdrawal,
} from "@/features/withdrawal";
import { formatWithdrawalDate } from "@/shared/lib/formatDate";

function WithdrawResultComponent() {
  const lastWithdrawal = useWithdrawStore((state) =>
    getValidLastWithdrawal(state)
  );

  const createdAt = useMemo(
    () => (lastWithdrawal ? formatWithdrawalDate(lastWithdrawal.createdAt) : null),
    [lastWithdrawal]
  );

  if (!lastWithdrawal) return null;

  return (
    <div
      className="border rounded-lg p-4 max-w-md bg-gray-50 dark:bg-gray-900"
      role="status"
      aria-live="polite"
    >
      <h3 className="font-semibold mb-2">Last withdrawal</h3>
      <dl className="grid grid-cols-[auto_1fr] gap-x-2 gap-y-1 text-sm">
        <dt>ID:</dt>
        <dd className="font-mono">{lastWithdrawal.id}</dd>
        <dt>Amount:</dt>
        <dd>{lastWithdrawal.amount} USDT</dd>
        <dt>Destination:</dt>
        <dd>{lastWithdrawal.destination}</dd>
        <dt>Status:</dt>
        <dd>{lastWithdrawal.status}</dd>
        <dt>Created:</dt>
        <dd>{createdAt ?? ""}</dd>
      </dl>
    </div>
  );
}

export const WithdrawResult = memo(WithdrawResultComponent);
