import { ProjectBoard, type ProjectBoardItem } from "@/components/analysis/project-board";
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

  const projectItems: ProjectBoardItem[] = projects.map((project) => ({
    id: project.id,
    title: project.title,
    description: project.description,
    whyItHelps: project.whyItHelps,
    difficulty: project.difficulty,
    estimatedDuration: project.estimatedDuration,
    resumeImpactScore: project.resumeImpactScore,
    marketRelevanceScore: project.marketRelevanceScore,
    suggestedTechStack: project.suggestedTechStack as string[],
    architectureOverview: project.architectureOverview,
    skillAnalysisId: project.skillAnalysisId,
    targetRole: project.skillAnalysis.jobDescription.title
  }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-semibold">Generated projects</h1>
      <p className="mt-2 text-sm text-muted-foreground">Filter, sort, and expand recommendations before choosing a roadmap.</p>
      <div className="mt-6">
        <ProjectBoard projects={projectItems} />
      </div>
    </div>
  );
}
