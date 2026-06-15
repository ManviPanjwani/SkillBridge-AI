import { RoadmapGenerator } from "@/components/analysis/roadmap-generator";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getOrCreateCurrentUser } from "@/lib/auth/current-user";
import { prisma } from "@/lib/db/prisma";

export const dynamic = "force-dynamic";

type RoadmapWeek = {
  week: number;
  objective: string;
  tasks: string[];
  deliverables: string[];
};

type RoadmapBullets = {
  internshipStyle: string[];
  resumeReady: string[];
  portfolioDescriptions: string[];
  linkedInSummaries: string[];
};

export default async function RoadmapPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await getOrCreateCurrentUser();
  const { id } = await params;
  const project = user
    ? await prisma.project.findFirst({
        where: { id, userId: user.id },
        include: { roadmaps: true, skillAnalysis: { include: { jobDescription: true } } }
      })
    : null;

  if (!project) {
    return <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">Project not found.</div>;
  }

  const roadmap = project.roadmaps[0];
  const weeks = (roadmap?.weeks ?? []) as RoadmapWeek[];
  const bullets = roadmap?.bullets as RoadmapBullets | undefined;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">{project.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{project.architectureOverview}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {(project.skillsLearned as string[]).map((skill) => <Badge key={skill}>{skill}</Badge>)}
        </div>
      </div>

      {!roadmap ? <RoadmapGenerator projectId={project.id} /> : null}

      {weeks.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {weeks.map((week) => (
            <Card key={week.week}>
              <CardHeader><CardTitle>Week {week.week}: {week.objective}</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="mb-2 text-sm font-medium">Tasks</p>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                    {week.tasks.map((task) => <li key={task}>{task}</li>)}
                  </ul>
                </div>
                <div>
                  <p className="mb-2 text-sm font-medium">Deliverables</p>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                    {week.deliverables.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : null}

      {bullets ? (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {Object.entries(bullets).map(([label, items]) => (
            <Card key={label}>
              <CardHeader><CardTitle>{label}</CardTitle></CardHeader>
              <CardContent>
                <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : null}
    </div>
  );
}
