"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, BriefcaseBusiness, FileSearch, LayoutDashboard, Sparkles, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/analyze", label: "Analyze", icon: FileSearch },
  { href: "/projects", label: "Projects", icon: BriefcaseBusiness },
  { href: "/profile", label: "Profile", icon: UserRound }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background pb-16 md:pb-0">
      <header className="sticky top-0 z-40 border-b bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5" aria-label="SkillBridge AI home">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-foreground text-white">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="text-sm font-bold">SkillBridge <span className="text-primary">AI</span></span>
          </Link>
          <nav className="hidden items-center rounded-md bg-muted/70 p-1 md:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <Link
                href={item.href}
                key={item.href}
                className={cn(
                  "flex h-8 items-center gap-2 rounded px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                  pathname.startsWith(item.href) && "bg-white text-foreground shadow-sm"
                )}
              >
                  <item.icon className="h-3.5 w-3.5" />
                  {item.label}
              </Link>
            ))}
          </nav>
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/analyze">New analysis <ArrowUpRight className="h-3.5 w-3.5" /></Link>
          </Button>
        </div>
      </header>
      <main>{children}</main>
      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden" aria-label="Mobile navigation">
        {navItems.map((item) => (
          <Link
            href={item.href}
            key={item.href}
            className={cn(
              "flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium text-muted-foreground",
              pathname.startsWith(item.href) && "text-primary"
            )}
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
