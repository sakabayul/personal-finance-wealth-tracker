import { BudgetManager } from "@/components/budgets/budget-manager";
import { budgets, categories, transactions } from "@/data/mock";

export default function BudgetsPage() {
  return <main className="mx-auto w-full max-w-7xl px-6 py-8 lg:px-10"><BudgetManager initialBudgets={budgets} categories={categories} transactions={transactions} /></main>;
}
