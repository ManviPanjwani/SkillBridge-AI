export const demoResume = {
  skills: ["React", "TypeScript", "Node.js", "PostgreSQL", "Python", "Vercel"],
  projects: ["Campus Events App", "ML Coursework Portfolio", "Student Budget Tracker"],
  domains: ["web apps", "student productivity", "data visualization"]
};

export const demoJob = {
  title: "Junior AI Full-Stack Engineer",
  requiredSkills: ["Next.js", "TypeScript", "PostgreSQL", "OpenAI API", "Prisma", "LLM evaluation"],
  responsibilities: [
    "Build AI product workflows",
    "Validate structured model outputs",
    "Ship polished App Router experiences",
    "Instrument reliability and quality checks"
  ]
};

export const demoAnalysis = {
  matchScore: 72,
  confidenceScore: 88,
  alreadyHave: ["TypeScript", "PostgreSQL", "React", "Node.js", "Vercel"],
  missing: ["OpenAI structured outputs", "LLM evaluation", "AI observability", "background workflows"],
  partiallyCovered: ["Next.js App Router", "Prisma ORM", "production deployment"],
  summary:
    "The candidate has a strong full-stack base. The fastest way to become more competitive is to build a production-style AI workflow with structured outputs, persistence, evaluation, and a polished project narrative."
};

export const demoProjects = [
  {
    id: "demo-ai-gap-analyzer",
    title: "AI Resume Gap Analyzer",
    description:
      "A full-stack app that extracts resume and job-description signals, compares gaps, and generates targeted project plans.",
    whyItHelps:
      "It proves the exact product engineering skills the role asks for: AI extraction, structured JSON, database persistence, and candidate-facing UX.",
    skillsLearned: ["OpenAI structured outputs", "Next.js", "Prisma", "PostgreSQL", "LLM evaluation"],
    difficulty: "INTERMEDIATE" as const,
    estimatedDuration: "4 weeks",
    resumeImpactScore: 94,
    marketRelevanceScore: 96,
    suggestedTechStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "OpenAI"],
    architectureOverview:
      "App Router UI, API routes for extraction and scoring, Prisma persistence, JSON-schema validation, and evaluation fixtures for output quality."
  },
  {
    id: "demo-ai-support-triage",
    title: "AI Support Ticket Triage",
    description:
      "A support operations tool that classifies tickets, detects urgency, recommends replies, and tracks model quality over time.",
    whyItHelps:
      "It shows practical AI automation, human review UX, confidence handling, and measurable workflow improvements.",
    skillsLearned: ["classification", "human-in-the-loop UX", "analytics", "prompt testing"],
    difficulty: "INTERMEDIATE" as const,
    estimatedDuration: "3 weeks",
    resumeImpactScore: 88,
    marketRelevanceScore: 91,
    suggestedTechStack: ["Next.js", "PostgreSQL", "OpenAI", "Tailwind", "Prisma"],
    architectureOverview:
      "Ticket intake API, AI classification service, review dashboard, quality metrics, and exportable audit history."
  },
  {
    id: "demo-portfolio-observability",
    title: "LLM Output Quality Dashboard",
    description:
      "A dashboard that compares model outputs against rubrics, tracks failures, and highlights prompt regressions.",
    whyItHelps:
      "It directly addresses a common gap for junior AI engineers: evaluating whether AI features are reliable enough to ship.",
    skillsLearned: ["LLM evaluation", "rubrics", "observability", "data visualization"],
    difficulty: "ADVANCED" as const,
    estimatedDuration: "4 weeks",
    resumeImpactScore: 90,
    marketRelevanceScore: 94,
    suggestedTechStack: ["Next.js", "PostgreSQL", "Recharts", "OpenAI", "Zod"],
    architectureOverview:
      "Evaluation runner, saved test cases, rubric scoring, regression charts, and drill-down traces for failed outputs."
  }
];

export const demoRoadmap = [
  {
    week: 1,
    objective: "Build the intake and parsing foundation",
    tasks: [
      "Create resume and job-description forms with validation",
      "Design JSON schemas for extracted skills, projects, and role requirements",
      "Implement API route contracts and mocked AI responses",
      "Create database models for resumes, jobs, analyses, and projects"
    ],
    deliverables: ["Working intake flow", "Typed schemas", "Persisted demo analysis"]
  },
  {
    week: 2,
    objective: "Implement gap scoring and project generation",
    tasks: [
      "Compare resume skills against required and preferred job skills",
      "Group gaps by frontend, backend, AI, data, and deployment",
      "Generate 3 project recommendations with scoring",
      "Add result cards and skill-gap visual summaries"
    ],
    deliverables: ["Gap engine", "Project recommendation UI", "Match score explanation"]
  },
  {
    week: 3,
    objective: "Add roadmap and resume content",
    tasks: [
      "Generate four-week implementation plans",
      "Add task checklist progress tracking",
      "Generate resume bullets and LinkedIn summaries",
      "Create portfolio descriptions for each project"
    ],
    deliverables: ["Interactive roadmap", "Resume bullet generator", "Portfolio copy"]
  },
  {
    week: 4,
    objective: "Polish production quality",
    tasks: [
      "Add loading, empty, and error states",
      "Create a demo mode for recruiters and reviewers",
      "Run accessibility and responsive layout checks",
      "Write setup and deployment documentation"
    ],
    deliverables: ["Production-ready demo", "Deployment notes", "Final project walkthrough"]
  }
];

export const demoBullets = [
  "Built a full-stack AI resume gap analyzer using Next.js, TypeScript, Prisma, PostgreSQL, and OpenAI structured outputs.",
  "Designed a skill-gap engine that compared parsed resume signals against job requirements and generated scored project recommendations.",
  "Implemented interactive project roadmaps, resume-ready bullet generation, and validation-first API contracts with Zod."
];
