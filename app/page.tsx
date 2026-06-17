import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText, GitBranch, Sparkles } from "lucide-react";
import { FitSimulator } from "@/components/analysis/fit-simulator";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <section className="noise border-b">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-primary">Candidate project intelligence</p>
          <h1 className="text-4xl font-semibold tracking-normal sm:text-5xl">
            SkillBridge AI
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            Turn resumes and job descriptions into a concrete portfolio plan: skill gaps, targeted projects, roadmaps, and resume-ready impact statements.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/analyze">
                Start analysis
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/dashboard">View dashboard</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/demo">Try demo</Link>
            </Button>
          </div>
        </div>
        <div className="grid gap-3">
          <FitSimulator />
          {[
            { icon: FileText, title: "Resume parsing", text: "Extracts skills, experience, projects, education, and certifications." },
            { icon: CheckCircle2, title: "Job matching", text: "Compares required skills, responsibilities, seniority, and domain signals." },
            { icon: Sparkles, title: "Project generation", text: "Recommends portfolio projects ranked by market relevance and resume impact." },
            { icon: GitBranch, title: "Four-week roadmaps", text: "Breaks each project into buildable implementation milestones." }
          ].map((item) => (
            <div key={item.title} className="rounded-lg border bg-card p-5 shadow-sm">
              <item.icon className="h-5 w-5 text-primary" />
              <h2 className="mt-4 font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
