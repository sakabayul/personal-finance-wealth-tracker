import { RecurringManager } from "@/components/transactions/recurring-manager";
import { accounts, categories, recurringTransactions } from "@/data/mock";

export default function RecurringTransactionsPage() {
  return <RecurringManager initialItems={recurringTransactions} accounts={accounts} categories={categories} />;
}
