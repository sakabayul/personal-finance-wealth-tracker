import { z } from "zod";

export const accountSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  type: z.enum(["bank", "cash", "ewallet", "credit-card", "investment"]),
  balance: z.coerce.number(),
  currency: z.string().min(1, "Currency is required"),
});

export const transactionSchema = z.object({
  accountId: z.string().min(1, "Account is required"),
  categoryId: z.string().min(1, "Category is required"),
  type: z.enum(["income", "expense", "transfer"]),
  amount: z.coerce.number().positive("Amount must be positive"),
  date: z.string().min(1, "Date is required"),
  description: z.string().min(2, "Description must be at least 2 characters"),
});

export type AccountFormValues = z.infer<typeof accountSchema>;
export type TransactionFormValues = z.infer<typeof transactionSchema>;
