import { z } from "zod";

export const extractedResumeSchema = z.object({
  skills: z.array(z.string()).default([]),
  workExperience: z.array(z.object({
    company: z.string(),
    role: z.string(),
    highlights: z.array(z.string())
  })).default([]),
  projects: z.array(z.object({
    title: z.string(),
    description: z.string(),
    technologies: z.array(z.string())
  })).default([]),
  education: z.array(z.string()).default([]),
  certifications: z.array(z.string()).default([]),
  domains: z.array(z.string()).default([])
});

export const extractedJobSchema = z.object({
  title: z.string(),
  company: z.string().nullable().default(null),
  requiredSkills: z.array(z.string()).default([]),
  preferredSkills: z.array(z.string()).default([]),
  responsibilities: z.array(z.string()).default([]),
  domainKeywords: z.array(z.string()).default([]),
  emergingTechnologies: z.array(z.string()).default([]),
  senioritySignals: z.array(z.string()).default([])
});

export const projectRecommendationSchema = z.object({
  title: z.string(),
  description: z.string(),
  whyItHelps: z.string(),
  skillsLearned: z.array(z.string()),
  difficulty: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]),
  estimatedDuration: z.string(),
  resumeImpactScore: z.number().int().min(0).max(100),
  marketRelevanceScore: z.number().int().min(0).max(100),
  suggestedTechStack: z.array(z.string()),
  architectureOverview: z.string(),
  portfolioSummary: z.string()
});

export const skillGapSchema = z.object({
  alreadyHave: z.array(z.string()),
  missing: z.array(z.string()),
  partiallyCovered: z.array(z.string()),
  matchScore: z.number().int().min(0).max(100),
  confidenceScore: z.number().int().min(0).max(100),
  summary: z.string(),
  projects: z.array(projectRecommendationSchema).min(3).max(5)
});

export const roadmapSchema = z.object({
  weeks: z.array(z.object({
    week: z.number().int().min(1).max(4),
    objective: z.string(),
    tasks: z.array(z.string()),
    deliverables: z.array(z.string())
  })).length(4),
  bullets: z.object({
    internshipStyle: z.array(z.string()),
    resumeReady: z.array(z.string()),
    portfolioDescriptions: z.array(z.string()),
    linkedInSummaries: z.array(z.string())
  })
});

export const analyzeRequestSchema = z.object({
  resumeText: z.string().min(100, "Resume text must be at least 100 characters."),
  jobDescriptions: z.array(z.string().min(100)).min(1).max(5)
});

export type ExtractedResume = z.infer<typeof extractedResumeSchema>;
export type ExtractedJob = z.infer<typeof extractedJobSchema>;
export type SkillGap = z.infer<typeof skillGapSchema>;
export type RoadmapOutput = z.infer<typeof roadmapSchema>;
