import Link from "next/link";
import { ArrowRight, Check, FileSearch, Route, Sparkles } from "lucide-react";
import { FitSimulator } from "@/components/analysis/fit-simulator";
import { Button } from "@/components/ui/button";

const workflow = [
  { icon: FileSearch, step: "01", title: "Map your evidence", text: "Resume skills and project signals" },
  { icon: Sparkles, step: "02", title: "Find the gaps", text: "Role-specific strengths and misses" },
  { icon: Route, step: "03", title: "Build your proof", text: "Projects, roadmaps, and bullets" }
];

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      <section className="relative border-b bg-white">
        <div className="workspace-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-16 sm:px-6 sm:pt-20 lg:pb-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-5 flex w-fit items-center gap-2 rounded-full border bg-white px-3 py-1.5 text-xs font-medium shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Career intelligence for early talent
            </div>
            <h1 className="text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl">
              Build the projects that make you <span className="text-primary">hireable.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              SkillBridge turns your resume and target job descriptions into a focused portfolio plan, so every project closes a real hiring gap.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="default" className="h-11 px-5">
                <Link href="/analyze">Analyze my fit <ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="outline" size="default" className="h-11 bg-white px-5">
                <Link href="/demo">Explore sample analysis</Link>
              </Button>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
              {["No account required", "PDF resume support", "Personalized roadmaps"].map((item) => (
                <span key={item} className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" />{item}</span>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-12 max-w-5xl">
            <FitSimulator />
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">One focused workflow</p>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">From job description to portfolio proof</h2>
            </div>
            <Link href="/dashboard" className="flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
              View workspace <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid border-y md:grid-cols-3">
            {workflow.map((item, index) => (
              <div key={item.step} className={`py-6 md:px-7 ${index > 0 ? "border-t md:border-l md:border-t-0" : ""}`}>
                <div className="flex items-center justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-md bg-primary/10 text-primary"><item.icon className="h-4 w-4" /></span>
                  <span className="text-xs font-semibold text-muted-foreground">{item.step}</span>
                </div>
                <h3 className="mt-5 font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
