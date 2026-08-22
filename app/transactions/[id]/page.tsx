import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { appDataService } from "@/services/app-data-service";
import { formatCurrency, formatDate } from "@/lib/formatters";
import { transactionService } from "@/services/transaction-service";

export default async function TransactionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [transaction, accounts, categories] = await Promise.all([transactionService.getById(id), appDataService.getAccounts(), appDataService.getCategories()]);
  if (!transaction) notFound();
  const account = accounts.find((item) => item.id === transaction.accountId);
  const category = categories.find((item) => item.id === transaction.categoryId);
  return <main className="mx-auto w-full max-w-3xl px-6 py-8 lg:px-10"><Button asChild variant="ghost" className="mb-6"><Link href="/transactions"><ArrowLeft /> Back to transactions</Link></Button><Card><CardHeader><div className="flex items-start justify-between gap-4"><div><CardTitle>{transaction.description}</CardTitle><CardDescription>{formatDate(transaction.date)}</CardDescription></div><Badge>{transaction.type}</Badge></div></CardHeader><CardContent className="grid gap-5 sm:grid-cols-2"><div><p className="text-sm text-muted-foreground">Amount</p><p className="text-2xl font-semibold">{formatCurrency(transaction.amount, transaction.currency)}</p></div><div><p className="text-sm text-muted-foreground">Account</p><p className="font-medium">{account?.name ?? "Unknown account"}</p></div><div><p className="text-sm text-muted-foreground">Category</p><p className="font-medium">{category?.name ?? "Uncategorized"}</p></div><div><p className="text-sm text-muted-foreground">Created</p><p className="font-medium">{formatDate(transaction.createdAt)}</p></div></CardContent></Card></main>;
}
