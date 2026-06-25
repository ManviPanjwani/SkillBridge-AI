"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

type ExportProject = {
  title: string;
  description: string;
  whyItHelps: string;
  suggestedTechStack: string[];
  architectureOverview: string;
  resumeImpactScore: number;
  marketRelevanceScore: number;
};

type PortfolioExportProps = {
  title: string;
  summary: string;
  projects: ExportProject[];
  bullets: string[];
};

export function PortfolioExport({ title, summary, projects, bullets }: PortfolioExportProps) {
  function downloadMarkdown() {
    const markdown = [
      `# ${title}`,
      "",
      "## Summary",
      summary,
      "",
      "## Recommended Projects",
      ...projects.flatMap((project) => [
        "",
        `### ${project.title}`,
        project.description,
        "",
        `**Why it helps:** ${project.whyItHelps}`,
        "",
        `**Tech stack:** ${project.suggestedTechStack.join(", ")}`,
        "",
        `**Architecture:** ${project.architectureOverview}`,
        "",
        `**Scores:** Resume impact ${project.resumeImpactScore}/100, market relevance ${project.marketRelevanceScore}/100`
      ]),
      "",
      "## Resume Bullets",
      ...bullets.map((bullet) => `- ${bullet}`),
      ""
    ].join("\n");

    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "skillbridge-portfolio-brief.md";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Button type="button" variant="outline" onClick={downloadMarkdown}>
      <Download className="h-4 w-4" />
      Export portfolio brief
    </Button>
  );
}
