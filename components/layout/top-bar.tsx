"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";


const routeNames: Record<string, string> = {
  "/dashboard": "Overview",
};

export function TopBar() {
  const pathname = usePathname();

  // Ambil nama halaman dari mapping, atau buat otomatis dari segment URL terakhir jika tidak terdaftar
  const getPageTitle = (path: string) => {
    if (routeNames[path]) return routeNames[path];
    
    const segment = path.split("/").filter(Boolean).pop();
    if (!segment) return "Overview";
    
    // Format "user-profile" menjadi "User Profile"
    return segment
      .replace(/-/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  const currentTitle = getPageTitle(pathname);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/90 px-4 backdrop-blur">
      <div className="flex items-center gap-3">
        <div className="w-auto items-center gap-2 text-sm text-muted-foreground flex">
          <Link href="/" className="hover:text-foreground">
            Workspace
          </Link>
          <ChevronRight className="size-4" aria-hidden="true" />
          <span className="text-foreground">{currentTitle}</span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Separator orientation="vertical" className="h-6" />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="h-9 gap-2 px-2"
              aria-label="Open profile menu"
            >
              <Avatar className="size-7">
                <AvatarFallback>AL</AvatarFallback>
              </Avatar>
              <span className="hidden text-sm font-medium sm:inline">
                Alex Morgan
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>My account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/settings">Settings</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>Sign out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
