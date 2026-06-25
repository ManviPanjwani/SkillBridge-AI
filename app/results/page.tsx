import Link from "next/link";
import { ScoreCard } from "@/components/analysis/score-card";
import { SkillMatrix } from "@/components/analysis/skill-matrix";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getOrCreateCurrentUser } from "@/lib/auth/current-user";
import { prisma } from "@/lib/db/prisma";

export const dynamic = "force-dynamic";

export default async function ResultsPage({ searchParams }: { searchParams: Promise<{ analysisId?: string }> }) {
  const user = await getOrCreateCurrentUser();
  const params = await searchParams;
  const analysis = user
    ? await prisma.skillAnalysis.findFirst({
        where: { userId: user.id, ...(params.analysisId ? { id: params.analysisId } : {}) },
        orderBy: { createdAt: "desc" },
        include: { jobDescription: true, projects: true }
      })
    : null;

  if (!analysis) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <h1 className="text-2xl font-semibold">No analysis found</h1>
        <Button asChild className="mt-4"><Link href="/analyze">Run an analysis</Link></Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">{analysis.jobDescription.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{analysis.summary}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <ScoreCard title="Match" score={analysis.matchScore} />
        <ScoreCard title="Confidence" score={analysis.confidenceScore} />
        <div className="lg:col-span-3"><ScoreCard title="Already have" items={analysis.alreadyHave as string[]} /></div>
        <div className="lg:col-span-2"><ScoreCard title="Missing" items={analysis.missing as string[]} /></div>
        <div className="lg:col-span-3"><ScoreCard title="Partially covered" items={analysis.partiallyCovered as string[]} /></div>
      </div>
      <div className="mt-6">
        <SkillMatrix
          alreadyHave={analysis.alreadyHave as string[]}
          partiallyCovered={analysis.partiallyCovered as string[]}
          missing={analysis.missing as string[]}
        />
      </div>
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {analysis.projects.map((project) => (
          <Card key={project.id}>
            <CardHeader>
              <CardTitle>{project.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm leading-6 text-muted-foreground">{project.description}</p>
              <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                <span>Impact {project.resumeImpactScore}</span>
                <span>Relevance {project.marketRelevanceScore}</span>
                <span>{project.estimatedDuration}</span>
              </div>
              <Button asChild variant="outline"><Link href="/projects">View projects</Link></Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
