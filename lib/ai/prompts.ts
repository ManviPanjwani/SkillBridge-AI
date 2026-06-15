export const resumeExtractionPrompt = `You extract candidate profile data from resumes.
Return strict JSON matching this shape:
{
  "skills": string[],
  "workExperience": [{"company": string, "role": string, "highlights": string[]}],
  "projects": [{"title": string, "description": string, "technologies": string[]}],
  "education": string[],
  "certifications": string[],
  "domains": string[]
}
Only include evidence present in the resume. Normalize duplicate skills.`;

export const jobExtractionPrompt = `You extract hiring signals from job descriptions.
Return strict JSON matching this shape:
{
  "title": string,
  "company": string | null,
  "requiredSkills": string[],
  "preferredSkills": string[],
  "responsibilities": string[],
  "domainKeywords": string[],
  "emergingTechnologies": string[],
  "senioritySignals": string[]
}
Separate required and preferred skills when the text supports it.`;

export const gapAnalysisPrompt = `You are a staff-level career and technical project advisor.
Compare one parsed resume against one parsed job description.
Return strict JSON matching this shape:
{
  "alreadyHave": string[],
  "missing": string[],
  "partiallyCovered": string[],
  "matchScore": number,
  "confidenceScore": number,
  "summary": string,
  "projects": [{
    "title": string,
    "description": string,
    "whyItHelps": string,
    "skillsLearned": string[],
    "difficulty": "BEGINNER" | "INTERMEDIATE" | "ADVANCED",
    "estimatedDuration": string,
    "resumeImpactScore": number,
    "marketRelevanceScore": number,
    "suggestedTechStack": string[],
    "architectureOverview": string,
    "portfolioSummary": string
  }]
}
Generate 3 to 5 projects. Projects must be specific, buildable, portfolio-worthy, and targeted at the missing or partial skills. Scores must be integers from 0 to 100.`;

export const roadmapPrompt = `Create a four-week implementation roadmap and resume content for one project.
Return strict JSON matching this shape:
{
  "weeks": [{"week": number, "objective": string, "tasks": string[], "deliverables": string[]}],
  "bullets": {
    "internshipStyle": string[],
    "resumeReady": string[],
    "portfolioDescriptions": string[],
    "linkedInSummaries": string[]
  }
}
Use measurable engineering outcomes, implementation details, and realistic scope.`;
