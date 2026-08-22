import { TransactionManager } from "@/components/transactions/transaction-manager";
import { appDataService } from "@/services/app-data-service";

export default async function NewTransactionPage() {
  const [transactions, accounts, categories] = await Promise.all([
    appDataService.getTransactions(),
    appDataService.getAccounts(),
    appDataService.getCategories(),
  ]);
  
  const type = [
    {
      name: "Income",
      value: "income"
    },
    {
      name: "Expense",
      value: "expense"
    },
    {
      name: "Transfer",
      value: "transfer"
    }
  ];

  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-8 lg:px-10">
      <TransactionManager
        initialTransactions={transactions}
        accounts={accounts}
        categories={categories}
        typeTransaction={type}
        startOpen
      />
    </main>
  );
}
