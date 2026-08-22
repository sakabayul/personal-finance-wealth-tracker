"use client";

import Link from "next/link";
import { Menu, Target, Wallet, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const links = [
  { label: "Home", href: "/dashboard", icon: LayoutDashboard },
  { label: "Transactions", href: "/transactions", icon: Wallet },
  { label: "Goals", href: "/goals", icon: Target },
];

export function MobileNav() {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-6 border-t bg-card/95 p-2 backdrop-blur md:hidden">
        {links.map(({ label, href, icon: Icon }) => (
          <Button
            key={href}
            asChild
            variant="ghost"
            className="h-14 flex-col gap-1"
          >
            <Link href={href}>
              <Icon className="size-4" />
              <span className="text-[11px]">{label}</span>
            </Link>
          </Button>
        ))}
      </div>
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="lg:hidden"
            aria-label="Open navigation"
          >
            <Menu />
          </Button>
        </SheetTrigger>
        <SheetContent side="left">
          <SheetHeader>
            <SheetTitle>Wealth Tracker</SheetTitle>
          </SheetHeader>
          <nav className="mt-6 flex flex-col gap-2">
            {links.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="rounded-md px-3 py-2 text-sm hover:bg-muted"
              >
                {label}
              </Link>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </>
  );
}
