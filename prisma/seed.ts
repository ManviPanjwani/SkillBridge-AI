import { PrismaClient, ProjectDifficulty } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.upsert({
    where: { clerkUserId: "seed_user" },
    update: {},
    create: {
      clerkUserId: "seed_user",
      email: "demo@skillbridge.ai",
      name: "Demo Student"
    }
  });

  const resume = await prisma.resume.create({
    data: {
      userId: user.id,
      fileName: "demo-resume.pdf",
      rawText: "Computer science graduate with React, TypeScript, Node.js, PostgreSQL, and machine learning coursework.",
      parsedData: {
        skills: ["React", "TypeScript", "Node.js", "PostgreSQL", "Python"],
        projects: [{ title: "Campus Events App", description: "Built a full-stack events app.", technologies: ["React", "Node.js"] }],
        workExperience: [],
        education: ["B.S. Computer Science"],
        certifications: [],
        domains: ["web applications"]
      }
    }
  });

  const job = await prisma.jobDescription.create({
    data: {
      userId: user.id,
      title: "Junior AI Full-Stack Engineer",
      company: "Northstar Labs",
      rawText: "Build AI product features with Next.js, PostgreSQL, OpenAI APIs, queue workers, evaluations, and observability.",
      parsedData: {
        title: "Junior AI Full-Stack Engineer",
        company: "Northstar Labs",
        requiredSkills: ["Next.js", "PostgreSQL", "OpenAI API", "TypeScript"],
        preferredSkills: ["LLM evaluation", "observability", "queue workers"],
        responsibilities: ["Build production AI workflows", "Instrument and evaluate model outputs"],
        domainKeywords: ["AI products", "developer tools"],
        emergingTechnologies: ["structured outputs", "LLM evaluation"],
        senioritySignals: ["junior", "ships independently"]
      }
    }
  });

  const analysis = await prisma.skillAnalysis.create({
    data: {
      userId: user.id,
      resumeId: resume.id,
      jobDescriptionId: job.id,
      alreadyHave: ["TypeScript", "PostgreSQL", "React"],
      missing: ["LLM evaluation", "OpenAI structured outputs", "observability"],
      partiallyCovered: ["Next.js", "production deployment"],
      matchScore: 68,
      confidenceScore: 84,
      summary: "Strong web foundation with gaps in production AI workflow design and evaluation.",
      projects: {
        create: [{
          userId: user.id,
          title: "AI Resume Gap Analyzer",
          description: "A Next.js application that extracts structured candidate and job data, compares gaps, and recommends projects.",
          whyItHelps: "Demonstrates the exact AI workflow, structured output, and full-stack skills required by the role.",
          skillsLearned: ["OpenAI structured JSON outputs", "Prisma", "Next.js App Router", "LLM evaluation"],
          difficulty: ProjectDifficulty.INTERMEDIATE,
          estimatedDuration: "4 weeks",
          resumeImpactScore: 91,
          marketRelevanceScore: 93,
          suggestedTechStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "OpenAI"],
          architectureOverview: "App Router UI, API routes for extraction and analysis, Prisma persistence, and evaluation fixtures.",
          portfolioSummary: "Built an AI career intelligence app that maps resumes to target roles and generates project roadmaps."
        }]
      }
    }
  });

  console.log(`Seeded demo user ${user.email} with analysis ${analysis.id}`);
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
