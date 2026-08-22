import type { Account, Budget, Category, Debt, FinancialGoal, FinancialInsight, Investment, InvestmentAllocation, NetWorthSnapshot, RecurringTransaction, Transaction } from "@/models/finance";

export interface ReadRepository<T> { getAll(): Promise<T[]>; getById?(id: string): Promise<T | null>; }
export type AccountRepositoryContract = ReadRepository<Account>;
export type CategoryRepositoryContract = ReadRepository<Category>;
export type BudgetRepositoryContract = ReadRepository<Budget>;
export type DebtRepositoryContract = ReadRepository<Debt>;
export type GoalRepositoryContract = ReadRepository<FinancialGoal>;
export type InsightRepositoryContract = ReadRepository<FinancialInsight>;
export type InvestmentRepositoryContract = ReadRepository<Investment>;
export type InvestmentAllocationRepositoryContract = ReadRepository<InvestmentAllocation>;
export type NetWorthRepositoryContract = ReadRepository<NetWorthSnapshot>;
export type RecurringTransactionRepositoryContract = ReadRepository<RecurringTransaction>;
export type TransactionRepositoryContract = ReadRepository<Transaction>;
