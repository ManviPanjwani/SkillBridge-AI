import {
  extractedJobSchema,
  extractedResumeSchema,
  roadmapSchema,
  skillGapSchema,
  type ExtractedJob,
  type ExtractedResume,
  type RoadmapOutput,
  type SkillGap
} from "@/lib/validators/analysis";
import { AI_MODEL, getOpenAIClient } from "@/lib/ai/client";
import {
  gapAnalysisPrompt,
  jobExtractionPrompt,
  resumeExtractionPrompt,
  roadmapPrompt
} from "@/lib/ai/prompts";

async function generateJson<T>(system: string, user: string, parse: (value: unknown) => T): Promise<T> {
  const response = await getOpenAIClient().chat.completions.create({
    model: AI_MODEL,
    messages: [
      { role: "system", content: system },
      { role: "user", content: user }
    ],
    response_format: { type: "json_object" },
    temperature: 0.2
  });

  const content = response.choices[0]?.message.content;
  if (!content) {
    throw new Error("AI response did not include content.");
  }

  return parse(JSON.parse(content));
}

export function extractResume(resumeText: string): Promise<ExtractedResume> {
  return generateJson(
    resumeExtractionPrompt,
    `Resume text:\n${resumeText}`,
    (value) => extractedResumeSchema.parse(value)
  );
}

export function extractJobDescription(jobText: string): Promise<ExtractedJob> {
  return generateJson(
    jobExtractionPrompt,
    `Job description:\n${jobText}`,
    (value) => extractedJobSchema.parse(value)
  );
}

export function createSkillGapAnalysis(resume: ExtractedResume, job: ExtractedJob): Promise<SkillGap> {
  return generateJson(
    gapAnalysisPrompt,
    `Parsed resume:\n${JSON.stringify(resume)}\n\nParsed job description:\n${JSON.stringify(job)}`,
    (value) => skillGapSchema.parse(value)
  );
}

export function createRoadmap(project: unknown, analysisSummary: string): Promise<RoadmapOutput> {
  return generateJson(
    roadmapPrompt,
    `Project:\n${JSON.stringify(project)}\n\nSkill-gap analysis summary:\n${analysisSummary}`,
    (value) => roadmapSchema.parse(value)
  );
}
