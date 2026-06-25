import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, CheckCircle2, FileText } from "lucide-react";
import { PortfolioExport } from "@/components/analysis/portfolio-export";
import { RoadmapChecklist } from "@/components/analysis/roadmap-checklist";
import { SkillMatrix } from "@/components/analysis/skill-matrix";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { demoAnalysis, demoBullets, demoJob, demoProjects, demoResume, demoRoadmap } from "@/lib/demo-data";

export default function DemoPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">No setup demo</p>
          <h1 className="mt-2 text-3xl font-semibold">SkillBridge AI walkthrough</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
            Explore a complete resume-to-project workflow without Clerk, OpenAI, or a database connection.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <PortfolioExport
            title="SkillBridge AI Portfolio Brief"
            summary={demoAnalysis.summary}
            projects={demoProjects}
            bullets={demoBullets}
          />
          <Button asChild>
            <Link href="/analyze">
              Use my own data
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Parsed resume
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="mb-2 text-sm font-medium">Skills</p>
              <div className="flex flex-wrap gap-2">{demoResume.skills.map((skill) => <Badge key={skill}>{skill}</Badge>)}</div>
            </div>
            <div>
              <p className="mb-2 text-sm font-medium">Projects</p>
              <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                {demoResume.projects.map((project) => <li key={project}>{project}</li>)}
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BriefcaseBusiness className="h-5 w-5 text-primary" />
              Target role
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="font-medium">{demoJob.title}</p>
            <div className="flex flex-wrap gap-2">{demoJob.requiredSkills.map((skill) => <Badge key={skill}>{skill}</Badge>)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              Match summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-md border p-3">
                <p className="text-xs text-muted-foreground">Match</p>
                <p className="text-3xl font-semibold text-primary">{demoAnalysis.matchScore}</p>
              </div>
              <div className="rounded-md border p-3">
                <p className="text-xs text-muted-foreground">Confidence</p>
                <p className="text-3xl font-semibold text-primary">{demoAnalysis.confidenceScore}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">{demoAnalysis.summary}</p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {[
          ["Already have", demoAnalysis.alreadyHave],
          ["Partially covered", demoAnalysis.partiallyCovered],
          ["Missing", demoAnalysis.missing]
        ].map(([title, items]) => (
          <Card key={title as string}>
            <CardHeader><CardTitle>{title}</CardTitle></CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">{(items as string[]).map((item) => <Badge key={item}>{item}</Badge>)}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-6">
        <SkillMatrix
          alreadyHave={demoAnalysis.alreadyHave}
          partiallyCovered={demoAnalysis.partiallyCovered}
          missing={demoAnalysis.missing}
        />
      </div>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold">Recommended projects</h2>
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {demoProjects.map((project) => (
            <Card key={project.id}>
              <CardHeader><CardTitle>{project.title}</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm leading-6 text-muted-foreground">{project.whyItHelps}</p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="rounded-md border p-2"><p className="text-xs text-muted-foreground">Impact</p><p className="font-semibold text-primary">{project.resumeImpactScore}</p></div>
                  <div className="rounded-md border p-2"><p className="text-xs text-muted-foreground">Market</p><p className="font-semibold text-primary">{project.marketRelevanceScore}</p></div>
                </div>
                <div className="flex flex-wrap gap-2">{project.suggestedTechStack.map((tech) => <Badge key={tech}>{tech}</Badge>)}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold">Interactive roadmap</h2>
        <div className="mt-4">
          <RoadmapChecklist storageKey="skillbridge-demo-roadmap" weeks={demoRoadmap} />
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold">Resume-ready bullets</h2>
        <Card className="mt-4">
          <CardContent className="p-5">
            <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              {demoBullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
            </ul>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
