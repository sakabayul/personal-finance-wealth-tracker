import { AccountManager } from "@/components/accounts/account-manager";
import { accountService } from "@/services/account-service";

export default async function AccountsPage() {
  const accounts = await accountService.getAll();
  return <main className="mx-auto w-full max-w-7xl px-6 py-8 lg:px-10"><AccountManager initialAccounts={accounts} /></main>;
}
