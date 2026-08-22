import { ReportsView } from "@/components/reports/reports-view";
import { budgets, categories, dashboard, netWorth, transactions } from "@/data/mock";

export default function ReportsPage() {
  return <ReportsView summary={dashboard} transactions={transactions} categories={categories} budgets={budgets} netWorth={netWorth} />;
}
