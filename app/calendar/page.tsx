import { CalendarView } from "@/components/calendar/calendar-view";
import { appDataService } from "@/services/app-data-service";

export default async function CalendarPage() {
  const [recurring, debts, goals, transactions] = await Promise.all([appDataService.getRecurringTransactions(), appDataService.getDebts(), appDataService.getGoals(), appDataService.getTransactions()]);
  return <CalendarView recurring={recurring} debts={debts} goals={goals} transactions={transactions} />;
}
