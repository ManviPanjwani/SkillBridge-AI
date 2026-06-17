import Link from "next/link";
import { BarChart3, BriefcaseBusiness, CheckCircle2, FileSearch, LayoutDashboard, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/analyze", label: "Analyze", icon: FileSearch },
  { href: "/demo", label: "Demo", icon: CheckCircle2 },
  { href: "/results", label: "Results", icon: BarChart3 },
  { href: "/projects", label: "Projects", icon: BriefcaseBusiness },
  { href: "/profile", label: "Profile", icon: UserRound }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="text-base font-semibold tracking-normal">
            SkillBridge AI
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Button asChild variant="ghost" size="sm" key={item.href}>
                <Link href={item.href}>
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              </Button>
            ))}
          </nav>
          <Button asChild size="sm">
            <Link href="/analyze">Start</Link>
          </Button>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
