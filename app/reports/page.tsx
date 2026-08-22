import dynamic from "next/dynamic";
import { appDataService } from "@/services/app-data-service";

const ReportsView = dynamic(() => import("@/components/reports/reports-view").then((module) => module.ReportsView), { loading: () => <div className="mx-auto min-h-[70vh] w-full max-w-7xl animate-pulse bg-muted/30" /> });

export default async function ReportsPage() {
  const [summary, transactions, categories, budgets, netWorth] = await Promise.all([appDataService.getDashboard(), appDataService.getTransactions(), appDataService.getCategories(), appDataService.getBudgets(), appDataService.getNetWorth()]);
  return <ReportsView summary={summary} transactions={transactions} categories={categories} budgets={budgets} netWorth={netWorth} />;
}
