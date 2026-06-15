import Link from "next/link";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import { BarChart3, BriefcaseBusiness, FileSearch, LayoutDashboard, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/analyze", label: "Analyze", icon: FileSearch },
  { href: "/results", label: "Results", icon: BarChart3 },
  { href: "/projects", label: "Projects", icon: BriefcaseBusiness },
  { href: "/profile", label: "Profile", icon: UserRound }
];

export function AppShell({ children, hasClerk }: { children: React.ReactNode; hasClerk: boolean }) {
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
          <div className="flex items-center gap-3">
            {hasClerk ? (
              <>
                <SignedOut>
                  <SignInButton mode="modal">
                    <Button size="sm">Sign in</Button>
                  </SignInButton>
                </SignedOut>
                <SignedIn>
                  <UserButton />
                </SignedIn>
              </>
            ) : (
              <Button size="sm" disabled>Sign in</Button>
            )}
          </div>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
