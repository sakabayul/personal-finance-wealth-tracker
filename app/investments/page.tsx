import dynamic from "next/dynamic";
import { appDataService } from "@/services/app-data-service";

const InvestmentDashboard = dynamic(() => import("@/components/investments/investment-dashboard").then((module) => module.InvestmentDashboard), { loading: () => <div className="mx-auto min-h-[70vh] w-full max-w-7xl animate-pulse bg-muted/30" /> });

export default async function InvestmentsPage() {
  const [investments, allocation, netWorth] = await Promise.all([appDataService.getInvestments(), appDataService.getInvestmentAllocation(), appDataService.getNetWorth()]);
  return <main className="mx-auto w-full max-w-7xl px-6 py-8 lg:px-10"><InvestmentDashboard investments={investments} allocation={allocation} snapshots={netWorth} /></main>;
}
