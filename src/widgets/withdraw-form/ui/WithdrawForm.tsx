"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  withdrawFormSchema,
  type WithdrawFormValues,
} from "@/entities/withdrawal";
import { FormField } from "@/shared/ui/form/FormField";
import { createWithdrawal, useWithdrawStore } from "@/features/withdrawal";

export function WithdrawForm() {
  const setLastWithdrawal = useWithdrawStore((s) => s.setLastWithdrawal);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<WithdrawFormValues>({
    resolver: zodResolver(withdrawFormSchema),
    defaultValues: {
      amount: 0,
      destination: "",
      confirm: false,
    },
  });

  const onSubmit = async (data: WithdrawFormValues) => {
    try {
      const withdrawal = await createWithdrawal({
        amount: data.amount,
        destination: data.destination,
      });
      setLastWithdrawal(withdrawal);
    } catch (e) {
      const message = e instanceof Error ? e.message : "Request failed";
      toast.error(message);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 max-w-md"
    >
      <FormField error={errors.amount?.message}>
        <label htmlFor="amount" className="block text-sm font-medium mb-1">
          Amount (USDT)
        </label>
        <input
          id="amount"
          type="number"
          step="any"
          {...register("amount", { valueAsNumber: true })}
          className="w-full border rounded px-3 py-2"
          aria-invalid={!!errors.amount}
        />
      </FormField>
      <FormField error={errors.destination?.message}>
        <label htmlFor="destination" className="block text-sm font-medium mb-1">
          Destination
        </label>
        <input
          id="destination"
          type="text"
          {...register("destination")}
          className="w-full border rounded px-3 py-2"
          aria-invalid={!!errors.destination}
        />
      </FormField>
      <FormField error={errors.confirm?.message}>
        <div className="flex items-start gap-2">
          <input
            id="confirm"
            type="checkbox"
            {...register("confirm")}
            className="mt-0.5"
            aria-invalid={!!errors.confirm}
          />
          <label htmlFor="confirm" className="text-sm block">
            I confirm this withdrawal
          </label>
        </div>
      </FormField>
      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {isSubmitting ? "Submitting…" : "Withdraw"}
      </button>
    </form>
  );
}
