import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { AppShell } from "@/components/layout/app-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: "SkillBridge AI",
  description: "Project recommendations and skill-gap analysis for students and graduates."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  const content = <AppShell hasClerk={Boolean(publishableKey)}>{children}</AppShell>;

  return (
    <html lang="en">
      <body>{publishableKey ? <ClerkProvider publishableKey={publishableKey}>{content}</ClerkProvider> : content}</body>
    </html>
  );
}
