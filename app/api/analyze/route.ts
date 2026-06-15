import { NextResponse } from "next/server";
import { createSkillGapAnalysis, extractJobDescription, extractResume } from "@/lib/ai/skillbridge";
import { getOrCreateCurrentUser } from "@/lib/auth/current-user";
import { prisma } from "@/lib/db/prisma";
import { extractPdfText } from "@/lib/pdf";
import { analyzeRequestSchema } from "@/lib/validators/analysis";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const user = await getOrCreateCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const contentType = request.headers.get("content-type") ?? "";
    let resumeText = "";
    let resumeFileName = "Pasted resume";
    let jobDescriptions: string[] = [];

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const resumeFile = formData.get("resumeFile");
      const pastedResume = formData.get("resumeText");
      const jobs = formData.get("jobDescriptions");

      if (resumeFile instanceof File && resumeFile.size > 0) {
        if (resumeFile.type !== "application/pdf") {
          return NextResponse.json({ error: "Resume upload must be a PDF." }, { status: 400 });
        }
        resumeFileName = resumeFile.name;
        resumeText = await extractPdfText(resumeFile);
      } else if (typeof pastedResume === "string") {
        resumeText = pastedResume;
      }

      jobDescriptions = typeof jobs === "string" ? JSON.parse(jobs) : [];
    } else {
      const body = analyzeRequestSchema.parse(await request.json());
      resumeText = body.resumeText;
      jobDescriptions = body.jobDescriptions;
    }

    const validated = analyzeRequestSchema.parse({ resumeText, jobDescriptions });
    const parsedResume = await extractResume(validated.resumeText);

    const resume = await prisma.resume.create({
      data: {
        userId: user.id,
        fileName: resumeFileName,
        rawText: validated.resumeText,
        parsedData: parsedResume
      }
    });

    const analyses = [];

    for (const jobText of validated.jobDescriptions) {
      const parsedJob = await extractJobDescription(jobText);
      const gap = await createSkillGapAnalysis(parsedResume, parsedJob);

      const job = await prisma.jobDescription.create({
        data: {
          userId: user.id,
          title: parsedJob.title,
          company: parsedJob.company,
          rawText: jobText,
          parsedData: parsedJob
        }
      });

      const analysis = await prisma.skillAnalysis.create({
        data: {
          userId: user.id,
          resumeId: resume.id,
          jobDescriptionId: job.id,
          alreadyHave: gap.alreadyHave,
          missing: gap.missing,
          partiallyCovered: gap.partiallyCovered,
          matchScore: gap.matchScore,
          confidenceScore: gap.confidenceScore,
          summary: gap.summary,
          projects: {
            create: gap.projects.map((project) => ({
              userId: user.id,
              title: project.title,
              description: project.description,
              whyItHelps: project.whyItHelps,
              skillsLearned: project.skillsLearned,
              difficulty: project.difficulty,
              estimatedDuration: project.estimatedDuration,
              resumeImpactScore: project.resumeImpactScore,
              marketRelevanceScore: project.marketRelevanceScore,
              suggestedTechStack: project.suggestedTechStack,
              architectureOverview: project.architectureOverview,
              portfolioSummary: project.portfolioSummary
            }))
          }
        },
        include: {
          jobDescription: true,
          projects: true
        }
      });

      analyses.push(analysis);
    }

    return NextResponse.json({ resume, analyses });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Analysis failed.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
