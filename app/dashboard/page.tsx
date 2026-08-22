import { DashboardView } from "@/components/dashboard/dashboard-view";
import { budgets, categories, dashboard, goals, investmentAllocation, investments, netWorth, transactions } from "@/data/mock";

export default function DashboardPage() {
  return <DashboardView summary={dashboard} netWorth={netWorth} budgets={budgets} categories={categories} transactions={transactions} goals={goals} allocation={investmentAllocation} investments={investments} />;
}
