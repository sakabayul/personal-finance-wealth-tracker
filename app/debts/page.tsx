import { DebtView } from "@/components/debts/debt-view";
import { appDataService } from "@/services/app-data-service";

export default async function DebtsPage() {
  const [debts, dashboard] = await Promise.all([appDataService.getDebts(), appDataService.getDashboard()]);
  return <DebtView debts={debts} monthlyIncome={dashboard.monthlyIncome} />;
}
