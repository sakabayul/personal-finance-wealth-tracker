import { GoalManager } from "@/components/goals/goal-manager";
import { appDataService } from "@/services/app-data-service";

export default async function GoalsPage() {
  const goals = await appDataService.getGoals();
  return <main className="mx-auto w-full max-w-7xl px-6 py-8 lg:px-10"><GoalManager initialGoals={goals} /></main>;
}
