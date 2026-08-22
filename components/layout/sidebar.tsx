import Link from "next/link";
import { BarChart3, CalendarDays, CircleDollarSign, Gauge, Goal, Landmark, LineChart, ListChecks, Lightbulb, Settings2, WalletCards } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const navigation = [
  { label: "Dashboard", href: "/dashboard", icon: Gauge },
  { label: "Transactions", href: "/transactions", icon: ListChecks },
  { label: "Accounts", href: "/accounts", icon: Landmark },
  { label: "Budgets", href: "/budgets", icon: WalletCards },
  { label: "Investments", href: "/investments", icon: LineChart },
  { label: "Goals", href: "/goals", icon: Goal },
  { label: "Debts", href: "/debts", icon: CircleDollarSign },
  { label: "Calendar", href: "/calendar", icon: CalendarDays },
  { label: "Insights", href: "/insights", icon: Lightbulb },
  { label: "Reports", href: "/reports", icon: BarChart3 },
];

export function Sidebar() {
  return (
    <aside className="hidden min-h-screen w-64 shrink-0 border-r bg-card lg:block">
      <div className="sticky top-0 flex min-h-screen flex-col p-5">
        <Link href="/dashboard" className="flex items-center gap-3 px-2 py-3">
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">PF</span>
          <span><span className="block font-semibold">Wealth Tracker</span><span className="block text-xs text-muted-foreground">Personal finance</span></span>
        </Link>
        <Separator className="my-5" />
        <nav aria-label="Primary navigation" className="flex flex-1 flex-col gap-1">
          {navigation.map(({ label, href, icon: Icon }) => <Link key={href} href={href} className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"><Icon className="size-4" aria-hidden="true" />{label}</Link>)}
        </nav>
        <Link href="/settings" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"><Settings2 className="size-4" aria-hidden="true" />Settings</Link>
      </div>
    </aside>
  );
}
