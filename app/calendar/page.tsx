import { CalendarView } from "@/components/calendar/calendar-view";
import { debts, goals, recurringTransactions, transactions } from "@/data/mock";

export default function CalendarPage() {
  return <CalendarView recurring={recurringTransactions} debts={debts} goals={goals} transactions={transactions} />;
}
