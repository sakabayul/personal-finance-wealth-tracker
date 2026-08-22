"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  CalendarDays,
  CircleDollarSign,
  Goal,
  LayoutDashboard,
  Lightbulb,
  LineChart,
  Menu,
  Target,
  Wallet,
  WalletCards,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

const primaryLinks = [
  { label: "Home", href: "/dashboard", icon: LayoutDashboard },
  { label: "Transactions", href: "/transactions", icon: Wallet },
  { label: "Goals", href: "/goals", icon: Target },
];

const moreLinks = [
  { label: "Accounts", href: "/accounts", icon: Wallet },
  { label: "Budgets", href: "/budgets", icon: WalletCards },
  { label: "Investments", href: "/investments", icon: LineChart },
  { label: "Debts", href: "/debts", icon: CircleDollarSign },
  { label: "Calendar", href: "/calendar", icon: CalendarDays },
  { label: "Insights", href: "/insights", icon: Lightbulb },
  { label: "Reports", href: "/reports", icon: BarChart3 },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t bg-card/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-8px_24px_-18px_hsl(var(--foreground)/0.45)] backdrop-blur lg:hidden">
      {primaryLinks.slice(0, 2).map(({ label, href, icon: Icon }) => (
        <Button
          key={href}
          asChild
          variant="ghost"
          className={`h-14 flex-col gap-1 ${pathname === href ? "bg-muted text-foreground" : "text-muted-foreground"}`}
        >
          <Link
            href={href}
            aria-current={pathname === href ? "page" : undefined}
          >
            <Icon className="size-4" />
            <span className="text-[11px]">{label}</span>
          </Link>
        </Button>
      ))}
      <Button
        asChild
        variant="ghost"
        className={`h-14 flex-col gap-1 ${pathname === "/goals" ? "bg-muted text-foreground" : "text-muted-foreground"}`}
      >
        <Link
          href="/goals"
          aria-current={pathname === "/goals" ? "page" : undefined}
        >
          <Goal className="size-4" />
          <span className="text-[11px]">Goals</span>
        </Link>
      </Button>
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            className="h-14 flex-col gap-1 text-muted-foreground"
            aria-label="Open more navigation"
          >
            <Menu className="size-4" />
            <span className="text-[11px]">More</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="bottom" className="rounded-t-2xl px-5 pb-8">
          <SheetHeader className="text-left">
            <SheetTitle>All finance tools</SheetTitle>
          </SheetHeader>
          <nav
            aria-label="More navigation"
            className="mt-5 grid grid-cols-2 gap-2"
          >
            {moreLinks.map(({ label, href, icon: Icon }) => (
              <SheetClose key={href} asChild>
                <Button
                  key={href}
                  asChild
                  variant={pathname === href ? "secondary" : "ghost"}
                  className="justify-start gap-3"
                >
                  <Link
                    href={href}
                    aria-current={pathname === href ? "page" : undefined}
                  >
                    <Icon className="size-4" />
                    {label}
                  </Link>
                </Button>
              </SheetClose>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}
