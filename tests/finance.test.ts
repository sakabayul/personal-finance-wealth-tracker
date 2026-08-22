import { describe, expect, it } from "vitest";
import { accountSchema, transactionSchema } from "@/lib/validators/finance";
import { calculateBudgetUsage, calculateFinancialHealthScore, calculateGoalProgress, calculateInvestmentRoi, calculateMonthlySavings, calculateNetWorth, calculateSavingRate, financialHealthLabel } from "@/lib/calculations";
import { formatCurrency, formatPercentage } from "@/lib/formatters";

 describe("financial calculations", () => {
  it("calculates core finance metrics", () => {
    expect(calculateNetWorth(200, 75)).toBe(125);
    expect(calculateMonthlySavings(100, 40)).toBe(60);
    expect(calculateSavingRate(60, 100)).toBe(60);
    expect(calculateBudgetUsage(80, 100)).toBe(80);
    expect(calculateGoalProgress(75, 100)).toBe(75);
    expect(calculateInvestmentRoi(120, 100)).toBe(20);
  });

  it("guards zero denominators and caps goal progress", () => {
    expect(calculateSavingRate(10, 0)).toBe(0);
    expect(calculateBudgetUsage(10, 0)).toBe(0);
    expect(calculateGoalProgress(120, 100)).toBe(100);
    expect(calculateInvestmentRoi(120, 0)).toBe(0);
  });

  it("applies weighted health score labels", () => {
    expect(calculateFinancialHealthScore({ savingRate: 100, budgetAdherence: 100, emergencyFund: 100, debtRatio: 100, netWorthGrowth: 100, investmentAllocation: 100 })).toBe(100);
    expect(financialHealthLabel(82)).toBe("Good");
  });
});

describe("formatters", () => {
  it("formats Indonesian currency and percentages", () => {
    expect(formatCurrency(12500000)).toContain("12.500.000");
    expect(formatPercentage(44.7)).toContain("44,7");
  });
});

describe("finance schemas", () => {
  it("accepts valid account and transaction input", () => {
    expect(accountSchema.safeParse({ name: "BCA", type: "bank", balance: 100, currency: "IDR" }).success).toBe(true);
    expect(transactionSchema.safeParse({ accountId: "a", categoryId: "c", type: "expense", amount: 100, date: "2026-08-22", description: "Lunch" }).success).toBe(true);
  });

  it("rejects invalid amounts and short descriptions", () => {
    expect(transactionSchema.safeParse({ accountId: "a", categoryId: "c", type: "expense", amount: 0, date: "2026-08-22", description: "x" }).success).toBe(false);
  });
});
