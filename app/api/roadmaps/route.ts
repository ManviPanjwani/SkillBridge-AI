import { NextResponse } from "next/server";
import { z } from "zod";
import { createRoadmap } from "@/lib/ai/skillbridge";
import { getOrCreateCurrentUser } from "@/lib/auth/current-user";
import { prisma } from "@/lib/db/prisma";

const requestSchema = z.object({
  projectId: z.string().min(1)
});

export async function POST(request: Request) {
  try {
    const user = await getOrCreateCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { projectId } = requestSchema.parse(await request.json());
    const project = await prisma.project.findFirst({
      where: { id: projectId, userId: user.id },
      include: { skillAnalysis: true, roadmaps: true }
    });

    if (!project) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    if (project.roadmaps[0]) {
      return NextResponse.json({ roadmap: project.roadmaps[0] });
    }

    const roadmapOutput = await createRoadmap(project, project.skillAnalysis.summary);
    const roadmap = await prisma.roadmap.create({
      data: {
        projectId: project.id,
        weeks: roadmapOutput.weeks,
        bullets: roadmapOutput.bullets
      }
    });

    return NextResponse.json({ roadmap });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Roadmap generation failed.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
