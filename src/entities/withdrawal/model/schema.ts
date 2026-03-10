import { z } from "zod";

export const createWithdrawalBodySchema = z.object({
  amount: z
    .number({ error: "Amount must be a valid number" })
    .positive("Amount must be greater than 0"),
  destination: z.string().min(1, "Destination is required"),
});

export const withdrawFormSchema = createWithdrawalBodySchema.extend({
  confirm: z
    .boolean()
    .refine((v) => v === true, "You must confirm the withdrawal"),
});

export type WithdrawFormValues = z.infer<typeof withdrawFormSchema>;
