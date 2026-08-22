import { InvestmentDashboard } from "@/components/investments/investment-dashboard";
import { investments, investmentAllocation, netWorth } from "@/data/mock";

export default function InvestmentsPage() {
  return <main className="mx-auto w-full max-w-7xl px-6 py-8 lg:px-10"><InvestmentDashboard investments={investments} allocation={investmentAllocation} snapshots={netWorth} /></main>;
}
