export type AccountType = "bank" | "cash" | "ewallet" | "credit-card" | "investment";
export type TransactionType = "income" | "expense" | "transfer";
export type BudgetPeriod = "monthly" | "weekly" | "yearly";
export type InvestmentType = "stock" | "mutual-fund" | "bond" | "crypto" | "cash";
export type GoalCategory = "emergency-fund" | "vacation" | "vehicle" | "home" | "education" | "other";
export type DebtType = "credit-card" | "loan" | "mortgage" | "other";
export type RecurringFrequency = "weekly" | "monthly" | "yearly";

export interface Account {
  id: string; name: string; type: AccountType; balance: number; currency: string;
  institution?: string; isActive: boolean; createdAt: string; updatedAt: string;
}
export interface Category { id: string; name: string; type: "income" | "expense"; icon?: string; color?: string; isActive: boolean; }
export interface Transaction {
  id: string; accountId: string; categoryId: string; type: TransactionType; amount: number;
  currency: string; date: string; description: string; note?: string; tags?: string[]; createdAt: string;
}
export interface RecurringTransaction {
  id: string; name: string; amount: number; type: "income" | "expense"; frequency: RecurringFrequency;
  nextDate: string; categoryId: string; accountId: string; isActive: boolean;
}
export type TransactionInput = Omit<Transaction, "id" | "createdAt">;
export interface Budget { id: string; categoryId: string; amount: number; period: BudgetPeriod; startDate: string; endDate: string; }
export interface BudgetPerformance { categoryId: string; budget: number; spent: number; remaining: number; percentage: number; status: "safe" | "warning" | "over-budget"; }
export interface Investment {
  id: string; name: string; type: InvestmentType; quantity?: number; averagePrice?: number;
  investedAmount: number; currentValue: number; returnAmount: number; returnPercentage: number;
  accountId: string; updatedAt: string;
}
export interface InvestmentAllocation { type: string; value: number; percentage: number; }
export interface FinancialGoal {
  id: string; name: string; description?: string; targetAmount: number; currentAmount: number;
  deadline?: string; monthlyContribution: number; category: GoalCategory;
}
export interface Debt {
  id: string; name: string; type: DebtType; originalAmount: number; remainingBalance: number;
  interestRate?: number; minimumPayment?: number; monthlyPayment?: number; dueDate?: string;
}
export interface NetWorthSnapshot { date: string; assets: number; liabilities: number; netWorth: number; }
export interface DashboardSummary {
  totalBalance: number; totalAssets: number; totalLiabilities: number; netWorth: number;
  monthlyIncome: number; monthlyExpenses: number; savingRate: number; savingsGoalProgress: number;
}
export interface TimeSeriesPoint { label: string; value: number; }
export interface ComparisonMetric { label: string; budget: number; actual: number; }
export interface CategoryMetric { label: string; value: number; }
export type InsightType = "positive" | "warning" | "neutral" | "milestone";
export interface FinancialInsight { id: string; type: InsightType; title: string; description: string; metric?: number; createdAt: string; }
