import Link from "next/link";
import { ArrowRight, BarChart3, BriefcaseBusiness, FileSearch, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectProgress } from "@/components/dashboard/project-progress";
import { getOrCreateCurrentUser } from "@/lib/auth/current-user";
import { prisma } from "@/lib/db/prisma";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await getOrCreateCurrentUser();
  const [analysisCount, projects, latestAnalyses] = user
    ? await Promise.all([
        prisma.skillAnalysis.count({ where: { userId: user.id } }),
        prisma.project.findMany({ where: { userId: user.id }, select: { id: true } }),
        prisma.skillAnalysis.findMany({
          where: { userId: user.id },
          orderBy: { createdAt: "desc" },
          take: 5,
          include: { jobDescription: true }
        })
      ])
    : [0, [], []];

  const projectCount = projects.length;
  const averageMatch = latestAnalyses.length
    ? Math.round(latestAnalyses.reduce((sum, item) => sum + item.matchScore, 0) / latestAnalyses.length)
    : 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Career workspace</p>
          <h1 className="mt-2 text-3xl font-bold">Your candidate edge</h1>
          <p className="mt-2 text-sm text-muted-foreground">Track target roles, close skill gaps, and ship portfolio proof.</p>
        </div>
        <Button asChild className="h-10">
          <Link href="/analyze"><Plus className="h-4 w-4" />New analysis</Link>
        </Button>
      </div>

      <div className="grid overflow-hidden rounded-lg border bg-white sm:grid-cols-3">
        {[
          { label: "Target roles", value: analysisCount, detail: "analyzed", icon: FileSearch },
          { label: "Project plans", value: projectCount, detail: "generated", icon: BriefcaseBusiness },
          { label: "Average match", value: `${averageMatch}%`, detail: latestAnalyses.length ? "across recent roles" : "awaiting analysis", icon: BarChart3 }
        ].map((metric, index) => (
          <div key={metric.label} className={`flex items-start gap-4 p-5 ${index > 0 ? "border-t sm:border-l sm:border-t-0" : ""}`}>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary/10 text-primary"><metric.icon className="h-4 w-4" /></span>
            <div>
              <p className="text-xs font-medium text-muted-foreground">{metric.label}</p>
              <p className="mt-1 text-2xl font-bold">{metric.value}</p>
              <p className="text-xs text-muted-foreground">{metric.detail}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6">
        <ProjectProgress projectIds={projects.map((project) => project.id)} />
      </div>
      <div className="mb-3 mt-8 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Recent target roles</h2>
          <p className="mt-1 text-xs text-muted-foreground">Your latest job-fit analyses</p>
        </div>
        {latestAnalyses.length ? <Button asChild size="sm" variant="ghost"><Link href="/profile">View history <ArrowRight className="h-4 w-4" /></Link></Button> : null}
      </div>
      <div className="overflow-hidden rounded-lg border bg-white">
        {latestAnalyses.map((analysis) => (
          <Link href={`/results?analysisId=${analysis.id}`} className="group block border-b p-4 transition-colors last:border-0 hover:bg-muted/40" key={analysis.id}>
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-medium">{analysis.jobDescription.title}</p>
                <p className="mt-1 truncate text-sm text-muted-foreground">{analysis.summary}</p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="rounded-md bg-primary/10 px-2.5 py-1 text-sm font-bold text-primary">{analysis.matchScore}%</span>
                <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </div>
            </div>
          </Link>
        ))}
        {!latestAnalyses.length ? (
          <div className="p-8 text-center">
            <span className="mx-auto grid h-10 w-10 place-items-center rounded-md bg-muted text-muted-foreground"><FileSearch className="h-5 w-5" /></span>
            <p className="font-medium">No role analyses yet</p>
            <p className="mt-1 text-sm text-muted-foreground">Analyze a resume and job description to create your first project plan.</p>
            <Button asChild className="mt-4" size="sm"><Link href="/analyze">Start analysis</Link></Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
