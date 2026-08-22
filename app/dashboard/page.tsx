import dynamic from "next/dynamic";
import { appDataService } from "@/services/app-data-service";

const DashboardView = dynamic(() => import("@/components/dashboard/dashboard-view").then((module) => module.DashboardView), { loading: () => <div className="mx-auto min-h-[70vh] w-full max-w-7xl animate-pulse bg-muted/30" /> });

export default async function DashboardPage() {
  const [summary, netWorth, budgets, categories, transactions, goals, allocation, investments] = await Promise.all([appDataService.getDashboard(), appDataService.getNetWorth(), appDataService.getBudgets(), appDataService.getCategories(), appDataService.getTransactions(), appDataService.getGoals(), appDataService.getInvestmentAllocation(), appDataService.getInvestments()]);
  return <DashboardView summary={summary} netWorth={netWorth} budgets={budgets} categories={categories} transactions={transactions} goals={goals} allocation={allocation} investments={investments} />;
}
