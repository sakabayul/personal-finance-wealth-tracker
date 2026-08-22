import { InsightsView } from "@/components/insights/insights-view";
import { appDataService } from "@/services/app-data-service";

export default async function InsightsPage() {
  return <InsightsView insights={await appDataService.getInsights()} />;
}
