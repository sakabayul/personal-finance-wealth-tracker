import { DebtView } from "@/components/debts/debt-view";
import { debts, dashboard } from "@/data/mock";

export default function DebtsPage() {
  return <DebtView debts={debts} monthlyIncome={dashboard.monthlyIncome} />;
}
