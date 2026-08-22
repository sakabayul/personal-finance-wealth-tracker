import { BudgetManager } from "@/components/budgets/budget-manager";
import { appDataService } from "@/services/app-data-service";

export default async function BudgetsPage() {
  const [budgets, categories, transactions] = await Promise.all([appDataService.getBudgets(), appDataService.getCategories(), appDataService.getTransactions()]);
  return <main className="mx-auto w-full max-w-7xl px-6 py-8 lg:px-10"><BudgetManager initialBudgets={budgets} categories={categories} transactions={transactions} /></main>;
}
