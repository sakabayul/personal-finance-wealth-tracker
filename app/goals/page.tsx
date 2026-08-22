import { GoalManager } from "@/components/goals/goal-manager";
import { goals } from "@/data/mock";

export default function GoalsPage() {
  return <main className="mx-auto w-full max-w-7xl px-6 py-8 lg:px-10"><GoalManager initialGoals={goals} /></main>;
}
