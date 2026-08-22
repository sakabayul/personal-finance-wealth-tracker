import { InsightsView } from "@/components/insights/insights-view";
import { insights } from "@/data/mock";

export default function InsightsPage() {
  return <InsightsView insights={insights} />;
}
