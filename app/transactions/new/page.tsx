import { TransactionManager } from "@/components/transactions/transaction-manager";
import { accounts, categories } from "@/data/mock";
import { transactionService } from "@/services/transaction-service";

export default async function NewTransactionPage() {
  const transactions = await transactionService.getAll();
  return <main className="mx-auto w-full max-w-7xl px-6 py-8 lg:px-10"><TransactionManager initialTransactions={transactions} accounts={accounts} categories={categories} startOpen /></main>;
}
