"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Eye, Pencil, Plus, Search, Trash2 } from "lucide-react";
import type {
  Account,
  Category,
  Transaction,
  TransactionType,
} from "@/models/finance";
import {
  transactionSchema,
  type TransactionFormValues,
} from "@/lib/validators/finance";
import { formatCurrency, formatDate } from "@/lib/formatters";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";

const emptyForm = {
  accountId: "",
  categoryId: "",
  type: "expense" as TransactionType,
  amount: 0,
  date: "2026-08-22",
  description: "",
};

export function TransactionManager({
  initialTransactions,
  accounts,
  categories,
  typeTransaction,
  startOpen = false,
}: {
  initialTransactions: Transaction[];
  accounts: Account[];
  categories: Category[];
  typeTransaction: { name: string; value: string; }[];
  startOpen?: boolean;
}) {
  const [items, setItems] = useState(initialTransactions);
  const [query, setQuery] = useState("");
  const [type, setType] = useState<"all" | TransactionType>("all");
  const [editing, setEditing] = useState<Transaction | null>(null);
  const [form, setForm] = useState<TransactionFormValues>({
    ...emptyForm,
    accountId: accounts[0]?.id ?? "",
    categoryId: categories[0]?.id ?? "",
  });
  const [open, setOpen] = useState(startOpen);
  const accountName = (id: string) =>
    accounts.find((account) => account.id === id)?.name ?? "Unknown account";
  const categoryName = (id: string) =>
    categories.find((category) => category.id === id)?.name ?? "Uncategorized";
  const filtered = items.filter(
    (item) =>
      (type === "all" || item.type === type) &&
      `${item.description} ${categoryName(item.categoryId)} ${accountName(item.accountId)}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const summary = items.reduce(
    (result, item) => {
      if (item.type === "income") result.income += item.amount;
      if (item.type === "expense") result.expenses += item.amount;
      return result;
    },
    { income: 0, expenses: 0 },
  );

  useEffect(() => {
    const params = new URLSearchParams();
    if (query) params.set("search", query);
    if (type !== "all") params.set("type", type);
    window.history.replaceState(
      null,
      "",
      params.toString() ? `/transactions?${params}` : "/transactions",
    );
  }, [query, type]);
  function openCreate() {
    setEditing(null);
    setForm({
      ...emptyForm,
      accountId: accounts[0]?.id ?? "",
      categoryId: categories.find((item) => item.type === "expense")?.id ?? "",
    });
    setOpen(true);
  }
  function openEdit(item: Transaction) {
    setEditing(item);
    setForm({
      accountId: item.accountId,
      categoryId: item.categoryId,
      type: item.type,
      amount: item.amount,
      date: item.date.slice(0, 10),
      description: item.description,
    });
    setOpen(true);
  }
  function submit() {
    const result = transactionSchema.safeParse(form);
    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Check the form");
      return;
    }
    if (editing)
      setItems((current) =>
        current.map((item) =>
          item.id === editing.id ? { ...item, ...result.data } : item,
        ),
      );
    else
      setItems((current) => [
        {
          ...result.data,
          id: crypto.randomUUID(),
          currency: "IDR",
          createdAt: new Date().toISOString(),
        },
        ...current,
      ]);
    toast.success(
      editing
        ? "Transaction updated successfully."
        : "Transaction added successfully.",
    );
    setOpen(false);
  }
  function remove(id: string) {
    setItems((current) => current.filter((item) => item.id !== id));
    toast.success("Transaction deleted successfully.");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">
            Transactions
          </h1>
          <p className="mt-1 text-muted-foreground">
            Track income, expenses, and transfers in one place.
          </p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={openCreate}>
              <Plus /> Add transaction
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editing ? "Edit transaction" : "Add transaction"}
              </DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4 sm:grid-cols-2">
              <div className="grid gap-2 sm:col-span-2">
                <Label htmlFor="transaction-description">Description</Label>
                <Input
                  id="transaction-description"
                  value={form.description}
                  onChange={(event) =>
                    setForm({ ...form, description: event.target.value })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label>Type</Label>
                <Select
                  value={form.type}
                  onValueChange={(value) =>
                    setForm({ ...form, type: value as TransactionType })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {typeTransaction.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="transaction-amount">Amount</Label>
                <Input
                  id="transaction-amount"
                  type="number"
                  value={form.amount}
                  onChange={(event) =>
                    setForm({ ...form, amount: Number(event.target.value) })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label>Account</Label>
                <Select
                  value={form.accountId}
                  onValueChange={(value) =>
                    setForm({ ...form, accountId: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {accounts.map((account) => (
                      <SelectItem key={account.id} value={account.id}>
                        {account.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Category</Label>
                <Select
                  value={form.categoryId}
                  onValueChange={(value) =>
                    setForm({ ...form, categoryId: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2 sm:col-span-2">
                <Label htmlFor="transaction-date">Date</Label>
                <Input
                  id="transaction-date"
                  type="date"
                  value={form.date}
                  onChange={(event) =>
                    setForm({ ...form, date: event.target.value })
                  }
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button onClick={submit}>
                {editing ? "Save changes" : "Save transaction"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Summary title="Income" value={formatCurrency(summary.income)} />
        <Summary title="Expenses" value={formatCurrency(summary.expenses)} />
        <Summary
          title="Net cash flow"
          value={formatCurrency(summary.income - summary.expenses)}
        />
      </div>
      <Card>
        <CardHeader>
          <CardTitle>All transactions</CardTitle>
          <CardDescription>{filtered.length} results</CardDescription>
          <div className="flex flex-col gap-3 pt-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                className="absolute left-3 top-2.5 size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                className="pl-9"
                placeholder="Search transactions"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Search transactions"
              />
            </div>
            <Select
              value={type}
              onValueChange={(value) =>
                setType(value as "all" | TransactionType)
              }
            >
              <SelectTrigger
                className="w-full sm:w-40"
                aria-label="Filter transaction type"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All types</SelectItem>
                <SelectItem value="income">Income</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
                <SelectItem value="transfer">Transfer</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Account</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="w-28">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{formatDate(item.date)}</TableCell>
                    <TableCell className="font-medium">
                      {item.description}
                    </TableCell>
                    <TableCell>{categoryName(item.categoryId)}</TableCell>
                    <TableCell>{accountName(item.accountId)}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          item.type === "income" ? "default" : "secondary"
                        }
                      >
                        {item.type}
                      </Badge>
                    </TableCell>
                    <TableCell
                      className={
                        item.type === "income"
                          ? "text-right font-medium text-emerald-600"
                          : "text-right font-medium"
                      }
                    >
                      {item.type === "income" ? "+" : "-"}{" "}
                      {formatCurrency(item.amount)}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button
                          asChild
                          variant="ghost"
                          size="icon"
                          aria-label="View transaction"
                        >
                          <Link href={`/transactions/${item.id}`}>
                            <Eye />
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openEdit(item)}
                          aria-label="Edit transaction"
                        >
                          <Pencil />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive"
                          onClick={() => remove(item.id)}
                          aria-label="Delete transaction"
                        >
                          <Trash2 />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="space-y-3 md:hidden">
            {filtered.map((item) => (
              <div key={item.id} className="rounded-lg border p-4">
                <div className="flex justify-between gap-4">
                  <div>
                    <p className="font-medium">{item.description}</p>
                    <p className="text-sm text-muted-foreground">
                      {categoryName(item.categoryId)} · {formatDate(item.date)}
                    </p>
                  </div>
                  <p
                    className={
                      item.type === "income"
                        ? "font-medium text-emerald-600"
                        : "font-medium"
                    }
                  >
                    {item.type === "income" ? "+" : "-"}
                    {formatCurrency(item.amount)}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <Badge variant="secondary">{item.type}</Badge>
                  <div className="flex gap-1">
                    <Button
                      asChild
                      variant="ghost"
                      size="icon"
                      aria-label="View transaction"
                    >
                      <Link href={`/transactions/${item.id}`}>
                        <Eye />
                      </Link>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => openEdit(item)}
                      aria-label="Edit transaction"
                    >
                      <Pencil />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => remove(item.id)}
                      aria-label="Delete transaction"
                    >
                      <Trash2 />
                    </Button>
                  </div>
                </div>
              </div>
            ))}{" "}
          </div>
          {filtered.length === 0 && (
            <div className="py-12 text-center text-muted-foreground">
              No transactions match your filters.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
function Summary({ title, value }: { title: string; value: string }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardDescription>{title}</CardDescription>
        <CardTitle className="text-xl">{value}</CardTitle>
      </CardHeader>
    </Card>
  );
}
