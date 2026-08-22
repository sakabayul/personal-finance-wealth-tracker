import { RecurringManager } from "@/components/transactions/recurring-manager";
import { appDataService } from "@/services/app-data-service";

export default async function RecurringTransactionsPage() {
  const [recurringTransactions, accounts, categories] = await Promise.all([appDataService.getRecurringTransactions(), appDataService.getAccounts(), appDataService.getCategories()]);
  return <RecurringManager initialItems={recurringTransactions} accounts={accounts} categories={categories} />;
}
