import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getOrCreateCurrentUser } from "@/lib/auth/current-user";
import { prisma } from "@/lib/db/prisma";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const user = await getOrCreateCurrentUser();
  const projects = user
    ? await prisma.project.findMany({
        where: { userId: user.id },
        orderBy: [{ marketRelevanceScore: "desc" }, { resumeImpactScore: "desc" }],
        include: { roadmaps: true, skillAnalysis: { include: { jobDescription: true } } }
      })
    : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-semibold">Generated projects</h1>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {projects.map((project) => (
          <Card key={project.id}>
            <CardHeader>
              <CardTitle>{project.title}</CardTitle>
              <p className="text-sm text-muted-foreground">For {project.skillAnalysis.jobDescription.title}</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm leading-6 text-muted-foreground">{project.whyItHelps}</p>
              <div className="flex flex-wrap gap-2">
                {(project.suggestedTechStack as string[]).map((tech) => <Badge key={tech}>{tech}</Badge>)}
              </div>
              <div className="flex flex-wrap gap-3">
                <Button asChild>
                  <Link href={`/roadmap/${project.id}`}>Open roadmap</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href={`/results?analysisId=${project.skillAnalysisId}`}>Gap analysis</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
