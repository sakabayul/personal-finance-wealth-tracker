"use client";

import { useState } from "react";
import { Building2, CreditCard, Landmark, Pencil, Plus, Trash2, Wallet } from "lucide-react";
import type { Account, AccountType } from "@/models/finance";
import { accountSchema, type AccountFormValues } from "@/lib/validators/finance";
import { formatCurrency } from "@/lib/formatters";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

const typeLabels: Record<AccountType, string> = { bank: "Bank", cash: "Cash", ewallet: "E-Wallet", "credit-card": "Credit Card", investment: "Investment" };
const typeIcons: Record<AccountType, typeof Landmark> = { bank: Landmark, cash: Wallet, ewallet: Wallet, "credit-card": CreditCard, investment: Building2 };
const emptyForm: AccountFormValues = { name: "", type: "bank", balance: 0, currency: "IDR" };

export function AccountManager({ initialAccounts }: { initialAccounts: Account[] }) {
  const [items, setItems] = useState(initialAccounts);
  const [filter, setFilter] = useState<"all" | AccountType>("all");
  const [editing, setEditing] = useState<Account | null>(null);
  const [form, setForm] = useState<AccountFormValues>(emptyForm);
  const [open, setOpen] = useState(false);
  const visibleItems = filter === "all" ? items : items.filter((item) => item.type === filter);
  const totals = items.reduce<Record<string, number>>((result, item) => { result[item.type] = (result[item.type] ?? 0) + item.balance; return result; }, {});

  function openCreate() { setEditing(null); setForm(emptyForm); setOpen(true); }
  function openEdit(account: Account) { setEditing(account); setForm({ name: account.name, type: account.type, balance: account.balance, currency: account.currency }); setOpen(true); }
  function submit() {
    const result = accountSchema.safeParse(form);
    if (!result.success) { toast.error(result.error.issues[0]?.message ?? "Check the form"); return; }
    if (editing) setItems((current) => current.map((item) => item.id === editing.id ? { ...item, ...result.data } : item));
    else setItems((current) => [{ ...result.data, id: crypto.randomUUID(), isActive: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }, ...current]);
    toast.success(editing ? "Account updated successfully." : "Account added successfully."); setOpen(false);
  }
  function remove(id: string) { setItems((current) => current.filter((item) => item.id !== id)); toast.success("Account deleted successfully."); }

  return <div className="space-y-6"><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><h1 className="text-3xl font-semibold tracking-tight">Accounts</h1><p className="mt-1 text-muted-foreground">Manage every place your money lives.</p></div><Dialog open={open} onOpenChange={setOpen}><DialogTrigger asChild><Button onClick={openCreate}><Plus /> Add account</Button></DialogTrigger><DialogContent><DialogHeader><DialogTitle>{editing ? "Edit account" : "Add account"}</DialogTitle></DialogHeader><div className="grid gap-4 py-4"><div className="grid gap-2"><Label htmlFor="account-name">Name</Label><Input id="account-name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></div><div className="grid gap-2"><Label>Account type</Label><Select value={form.type} onValueChange={(value) => setForm({ ...form, type: value as AccountType })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{Object.entries(typeLabels).map(([value, label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectContent></Select></div><div className="grid gap-2"><Label htmlFor="account-balance">Balance</Label><Input id="account-balance" type="number" value={form.balance} onChange={(event) => setForm({ ...form, balance: Number(event.target.value) })} /></div></div><DialogFooter><Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={submit}>{editing ? "Save changes" : "Add account"}</Button></DialogFooter></DialogContent></Dialog></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"><Summary title="Total balance" value={formatCurrency(items.reduce((sum, item) => sum + item.balance, 0))} /><Summary title="Bank" value={formatCurrency(totals.bank ?? 0)} /><Summary title="Cash" value={formatCurrency(totals.cash ?? 0)} /><Summary title="E-Wallet" value={formatCurrency(totals.ewallet ?? 0)} /><Summary title="Investment" value={formatCurrency(totals.investment ?? 0)} /></div><div className="flex items-center gap-3"><Label htmlFor="account-filter">Filter</Label><Select value={filter} onValueChange={(value) => setFilter(value as "all" | AccountType)}><SelectTrigger id="account-filter" className="w-48"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All accounts</SelectItem>{Object.entries(typeLabels).map(([value, label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectContent></Select></div><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{visibleItems.map((account) => { const Icon = typeIcons[account.type]; return <Card key={account.id}><CardHeader className="flex flex-row items-start justify-between"><div className="flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-lg bg-muted"><Icon className="size-5" aria-hidden="true" /></span><div><CardTitle className="text-base">{account.name}</CardTitle><CardDescription>{typeLabels[account.type]}</CardDescription></div></div><Badge variant="secondary">{account.currency}</Badge></CardHeader><CardContent><p className="text-2xl font-semibold">{formatCurrency(account.balance, account.currency)}</p><p className="mt-1 text-xs text-muted-foreground">Updated today</p><div className="mt-5 flex gap-2"><Button variant="outline" size="sm" onClick={() => openEdit(account)}><Pencil /> Edit</Button><Button variant="ghost" size="sm" className="text-destructive" onClick={() => remove(account.id)}><Trash2 /> Delete</Button></div></CardContent></Card>; })}</div>{visibleItems.length === 0 && <Card><CardContent className="py-12 text-center text-muted-foreground">No accounts match this filter.</CardContent></Card>}</div>;
}
function Summary({ title, value }: { title: string; value: string }) { return <Card><CardHeader className="pb-2"><CardDescription>{title}</CardDescription><CardTitle className="text-lg">{value}</CardTitle></CardHeader></Card>; }
