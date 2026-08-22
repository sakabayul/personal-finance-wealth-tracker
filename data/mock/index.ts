import type {
  Account, Budget, Category, DashboardSummary, Debt, FinancialGoal, Investment,
  FinancialInsight, InvestmentAllocation, NetWorthSnapshot, RecurringTransaction, Transaction,
} from "@/models/finance";

const date = "2026-08-22T00:00:00.000Z";

const accountSeeds: Array<[string, Account["type"], number]> = [
  ["BCA Primary", "bank", 12500000], ["Mandiri Savings", "bank", 6000000], ["Cash Wallet", "cash", 2000000],
  ["GoPay", "ewallet", 1250000], ["Visa Card", "credit-card", -1500000], ["Investment Account", "investment", 4000000],
];
export const accounts: Account[] = accountSeeds.map(([name, type, balance], index) => ({ id: `account-${index + 1}`, name, type, balance, currency: "IDR", institution: type === "cash" ? undefined : name, isActive: true, createdAt: date, updatedAt: date }));

export const categories: Category[] = [
  ["Salary", "income"], ["Freelance", "income"], ["Bonus", "income"], ["Investment Return", "income"], ["Other Income", "income"],
  ["Food", "expense"], ["Transportation", "expense"], ["Bills", "expense"], ["Entertainment", "expense"], ["Shopping", "expense"], ["Health", "expense"], ["Education", "expense"], ["Subscription", "expense"], ["Other", "expense"],
].map(([name, type], index) => ({ id: `category-${index + 1}`, name: name as string, type: type as Category["type"], isActive: true }));

const expenseCategoryIds = categories.filter((category) => category.type === "expense").map((category) => category.id);
export const transactions: Transaction[] = Array.from({ length: 50 }, (_, index) => {
  const isIncome = index % 10 === 0;
  const isTransfer = index % 17 === 0 && !isIncome;
  return { id: `transaction-${index + 1}`, accountId: accounts[index % accounts.length].id, categoryId: isIncome ? categories[0].id : expenseCategoryIds[index % expenseCategoryIds.length], type: isTransfer ? "transfer" : isIncome ? "income" : "expense", amount: isIncome ? 10000000 + index * 25000 : 125000 + index * 17500, currency: "IDR", date: `2026-08-${String((index % 22) + 1).padStart(2, "0")}T00:00:00.000Z`, description: isIncome ? "Monthly salary" : isTransfer ? "Account transfer" : ["Groceries", "Transport", "Utilities", "Dining out"][index % 4], createdAt: date };
});
export const recurringTransactions: RecurringTransaction[] = [
  { id: "recurring-1", name: "Salary", amount: 10000000, type: "income", frequency: "monthly", nextDate: "2026-08-25", categoryId: categories[0].id, accountId: accounts[0].id, isActive: true },
  { id: "recurring-2", name: "Internet", amount: 350000, type: "expense", frequency: "monthly", nextDate: "2026-08-28", categoryId: categories[7].id, accountId: accounts[0].id, isActive: true },
  { id: "recurring-3", name: "Netflix", amount: 186000, type: "expense", frequency: "monthly", nextDate: "2026-08-30", categoryId: categories[12].id, accountId: accounts[3].id, isActive: true },
  { id: "recurring-4", name: "Freelance retainer", amount: 2500000, type: "income", frequency: "monthly", nextDate: "2026-09-05", categoryId: categories[1].id, accountId: accounts[1].id, isActive: true },
];
export const insights: FinancialInsight[] = [
  { id: "insight-1", type: "positive", title: "Saving rate is on track", description: "You saved 44.7% of your income this month, above your 40% target.", metric: 44.7, createdAt: date },
  { id: "insight-2", type: "warning", title: "Entertainment budget needs attention", description: "Your entertainment spending is Rp 200.000 above the monthly plan.", metric: 200000, createdAt: date },
  { id: "insight-3", type: "milestone", title: "Net worth milestone reached", description: "Your net worth crossed Rp 95.000.000 this month.", metric: 8.4, createdAt: date },
  { id: "insight-4", type: "neutral", title: "Food spending is stable", description: "Food spending stayed within 5% of last month's level.", metric: 5, createdAt: date },
];

export const budgets: Budget[] = Array.from({ length: 8 }, (_, index) => ({ id: `budget-${index + 1}`, categoryId: expenseCategoryIds[index % expenseCategoryIds.length], amount: 500000 + index * 125000, period: "monthly", startDate: "2026-08-01", endDate: "2026-08-31" }));
export const investments: Investment[] = Array.from({ length: 8 }, (_, index) => ({ id: `investment-${index + 1}`, name: ["IDX Blue Chip", "Global Equity Fund", "Government Bond", "Bitcoin"][index % 4], type: (["stock", "mutual-fund", "bond", "crypto"] as Investment["type"][])[index % 4], quantity: index + 1, averagePrice: 1000000, investedAmount: 5000000 + index * 2500000, currentValue: 5500000 + index * 2600000, returnAmount: 500000 + index * 100000, returnPercentage: 10 + index, accountId: accounts[5].id, updatedAt: date }));
export const goals: FinancialGoal[] = Array.from({ length: 5 }, (_, index) => ({ id: `goal-${index + 1}`, name: ["Emergency Fund", "Vacation", "New Laptop", "Home Deposit", "Education"][index], targetAmount: 10000000 + index * 10000000, currentAmount: (10000000 + index * 10000000) * ([0.75, 0.55, 0.4, 0.3, 0.2][index]), deadline: ["2026-09-30", "2026-10-30", "2026-11-30", "2026-12-30", "2027-01-30"][index], monthlyContribution: 1000000 + index * 250000, category: (["emergency-fund", "vacation", "other", "home", "education"] as FinancialGoal["category"][])[index] }));
export const debts: Debt[] = [
  { id: "debt-1", name: "Home loan", type: "mortgage", originalAmount: 150000000, remainingBalance: 70000000, interestRate: 6.5, monthlyPayment: 3000000, dueDate: "2026-08-25" },
  { id: "debt-2", name: "Credit card", type: "credit-card", originalAmount: 10000000, remainingBalance: 3500000, interestRate: 18, minimumPayment: 500000, dueDate: "2026-08-28" },
  { id: "debt-3", name: "Education loan", type: "loan", originalAmount: 25000000, remainingBalance: 15000000, interestRate: 5, monthlyPayment: 750000, dueDate: "2026-08-30" },
];
export const netWorth: NetWorthSnapshot[] = Array.from({ length: 12 }, (_, index) => ({ date: `2026-${String(index + 1).padStart(2, "0")}-28`, assets: 150000000 + index * 3200000, liabilities: 30000000 - index * 500000, netWorth: 120000000 + index * 3700000 }));
export const investmentAllocation: InvestmentAllocation[] = [{ type: "Stocks", value: 30000000, percentage: 40 }, { type: "Mutual Funds", value: 22500000, percentage: 30 }, { type: "Bonds", value: 15000000, percentage: 20 }, { type: "Cash", value: 7500000, percentage: 10 }];
export const dashboard: DashboardSummary = { totalBalance: 42800000, totalAssets: 185200000, totalLiabilities: 88500000, netWorth: 96700000, monthlyIncome: 15200000, monthlyExpenses: 8400000, savingRate: 44.7, savingsGoalProgress: 72 };
