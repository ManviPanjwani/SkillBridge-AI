import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="mt-2 text-sm text-muted-foreground">Saved analyses and generated portfolio work.</p>
        </div>
        <Button asChild>
          <Link href="/analyze">New analysis</Link>
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Card><CardHeader><CardTitle>Analyses</CardTitle></CardHeader><CardContent className="text-3xl font-semibold">{analysisCount}</CardContent></Card>
        <Card><CardHeader><CardTitle>Projects</CardTitle></CardHeader><CardContent className="text-3xl font-semibold">{projectCount}</CardContent></Card>
        <Card><CardHeader><CardTitle>Average match</CardTitle></CardHeader><CardContent className="text-3xl font-semibold">{latestAnalyses.length ? Math.round(latestAnalyses.reduce((sum, item) => sum + item.matchScore, 0) / latestAnalyses.length) : 0}</CardContent></Card>
      </div>
      <div className="mt-6">
        <ProjectProgress projectIds={projects.map((project) => project.id)} />
      </div>
      <div className="mb-3 mt-7 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Recent target roles</h2>
        {latestAnalyses.length ? <Button asChild size="sm" variant="ghost"><Link href="/profile">View history</Link></Button> : null}
      </div>
      <div className="mt-6 grid gap-3">
        {latestAnalyses.map((analysis) => (
          <Link href={`/results?analysisId=${analysis.id}`} className="rounded-lg border bg-card p-4 hover:bg-muted/40" key={analysis.id}>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-medium">{analysis.jobDescription.title}</p>
                <p className="text-sm text-muted-foreground">{analysis.summary}</p>
              </div>
              <span className="text-lg font-semibold text-primary">{analysis.matchScore}</span>
            </div>
          </Link>
        ))}
        {!latestAnalyses.length ? (
          <div className="rounded-lg border border-dashed p-6 text-center">
            <p className="font-medium">No role analyses yet</p>
            <p className="mt-1 text-sm text-muted-foreground">Analyze a resume and job description to create your first project plan.</p>
            <Button asChild className="mt-4" size="sm"><Link href="/analyze">Start analysis</Link></Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
