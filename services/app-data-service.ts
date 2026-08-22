import { accounts, budgets, categories, dashboard, debts, goals, insights, investmentAllocation, investments, netWorth, recurringTransactions } from "@/data/mock";
import { transactionService } from "@/services/transaction-service";
import type { Account, Budget, Category, DashboardSummary, Debt, FinancialGoal, FinancialInsight, Investment, InvestmentAllocation, NetWorthSnapshot, RecurringTransaction, Transaction } from "@/models/finance";

export type DataSource = "mock" | "api";
export const dataSource: DataSource = "mock";

export const appDataService = {
  getAccounts: async (): Promise<Account[]> => [...accounts],
  getBudgets: async (): Promise<Budget[]> => [...budgets],
  getCategories: async (): Promise<Category[]> => [...categories],
  getDashboard: async (): Promise<DashboardSummary> => ({ ...dashboard }),
  getDebts: async (): Promise<Debt[]> => [...debts],
  getGoals: async (): Promise<FinancialGoal[]> => [...goals],
  getInsights: async (): Promise<FinancialInsight[]> => [...insights],
  getInvestments: async (): Promise<Investment[]> => [...investments],
  getInvestmentAllocation: async (): Promise<InvestmentAllocation[]> => [...investmentAllocation],
  getNetWorth: async (): Promise<NetWorthSnapshot[]> => [...netWorth],
  getRecurringTransactions: async (): Promise<RecurringTransaction[]> => [...recurringTransactions],
  getTransactions: (): Promise<Transaction[]> => transactionService.getAll(),
};
