"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, GitCompare, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export type ProjectBoardItem = {
  id: string;
  title: string;
  description: string;
  whyItHelps: string;
  difficulty: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
  estimatedDuration: string;
  resumeImpactScore: number;
  marketRelevanceScore: number;
  suggestedTechStack: string[];
  architectureOverview: string;
  skillAnalysisId: string;
  targetRole: string;
};

type DifficultyFilter = "ALL" | ProjectBoardItem["difficulty"];
type SortMode = "market" | "resume" | "duration";

export function ProjectBoard({ projects }: { projects: ProjectBoardItem[] }) {
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState<DifficultyFilter>("ALL");
  const [sortMode, setSortMode] = useState<SortMode>("market");
  const [expandedId, setExpandedId] = useState<string | null>(projects[0]?.id ?? null);
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const filteredProjects = useMemo(() => {
    return projects
      .filter((project) => {
        const haystack = [
          project.title,
          project.description,
          project.whyItHelps,
          project.targetRole,
          project.suggestedTechStack.join(" ")
        ].join(" ").toLowerCase();
        return haystack.includes(query.toLowerCase());
      })
      .filter((project) => difficulty === "ALL" || project.difficulty === difficulty)
      .sort((a, b) => {
        if (sortMode === "resume") return b.resumeImpactScore - a.resumeImpactScore;
        if (sortMode === "duration") return a.estimatedDuration.localeCompare(b.estimatedDuration);
        return b.marketRelevanceScore - a.marketRelevanceScore;
      });
  }, [difficulty, projects, query, sortMode]);

  const comparedProjects = useMemo(
    () => projects.filter((project) => compareIds.includes(project.id)),
    [compareIds, projects]
  );

  function toggleCompare(projectId: string) {
    setCompareIds((current) => {
      if (current.includes(projectId)) return current.filter((id) => id !== projectId);
      if (current.length >= 3) return [...current.slice(1), projectId];
      return [...current, projectId];
    });
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-3 rounded-lg border bg-card p-4 md:grid-cols-[1fr_auto_auto]">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search skills, roles, or technologies"
            className="pl-9"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {(["ALL", "BEGINNER", "INTERMEDIATE", "ADVANCED"] as DifficultyFilter[]).map((item) => (
            <Button
              key={item}
              type="button"
              size="sm"
              variant={difficulty === item ? "default" : "outline"}
              onClick={() => setDifficulty(item)}
            >
              {item === "ALL" ? "All" : item.toLowerCase()}
            </Button>
          ))}
        </div>
        <select
          value={sortMode}
          onChange={(event) => setSortMode(event.target.value as SortMode)}
          className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <option value="market">Market relevance</option>
          <option value="resume">Resume impact</option>
          <option value="duration">Duration</option>
        </select>
      </div>

      {comparedProjects.length ? (
        <div className="rounded-lg border bg-card p-4">
          <div className="mb-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <GitCompare className="h-4 w-4 text-primary" />
              <p className="font-medium">Project comparison</p>
            </div>
            <Button type="button" size="sm" variant="ghost" onClick={() => setCompareIds([])}>Clear</Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-sm">
              <thead>
                <tr className="border-b text-left">
                  <th className="py-2 pr-3 font-medium">Project</th>
                  <th className="py-2 pr-3 font-medium">Impact</th>
                  <th className="py-2 pr-3 font-medium">Market</th>
                  <th className="py-2 pr-3 font-medium">Difficulty</th>
                  <th className="py-2 pr-3 font-medium">Stack</th>
                </tr>
              </thead>
              <tbody>
                {comparedProjects.map((project) => (
                  <tr key={project.id} className="border-b last:border-0">
                    <td className="py-3 pr-3 font-medium">{project.title}</td>
                    <td className="py-3 pr-3 text-primary">{project.resumeImpactScore}</td>
                    <td className="py-3 pr-3 text-primary">{project.marketRelevanceScore}</td>
                    <td className="py-3 pr-3">{project.difficulty.toLowerCase()}</td>
                    <td className="py-3 pr-3 text-muted-foreground">{project.suggestedTechStack.slice(0, 4).join(", ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-2">
        {filteredProjects.map((project) => {
          const isExpanded = expandedId === project.id;
          const isCompared = compareIds.includes(project.id);
          return (
            <Card key={project.id} className={cn(isExpanded && "border-primary")}>
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <CardTitle>{project.title}</CardTitle>
                    <p className="mt-2 text-sm text-muted-foreground">For {project.targetRole}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : project.id)}
                    className="rounded-md border p-2 hover:bg-muted"
                    aria-label={isExpanded ? "Collapse project details" : "Expand project details"}
                  >
                    <ChevronDown className={cn("h-4 w-4 transition-transform", isExpanded && "rotate-180")} />
                  </button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm leading-6 text-muted-foreground">{project.whyItHelps}</p>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div className="rounded-md border p-2">
                    <p className="text-xs text-muted-foreground">Impact</p>
                    <p className="font-semibold text-primary">{project.resumeImpactScore}</p>
                  </div>
                  <div className="rounded-md border p-2">
                    <p className="text-xs text-muted-foreground">Market</p>
                    <p className="font-semibold text-primary">{project.marketRelevanceScore}</p>
                  </div>
                  <div className="rounded-md border p-2">
                    <p className="text-xs text-muted-foreground">Level</p>
                    <p className="font-semibold">{project.difficulty.toLowerCase()}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.suggestedTechStack.map((tech) => <Badge key={tech}>{tech}</Badge>)}
                </div>
                {isExpanded ? (
                  <div className="rounded-md border bg-background p-3">
                    <p className="text-sm font-medium">Architecture overview</p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{project.architectureOverview}</p>
                  </div>
                ) : null}
                <div className="flex flex-wrap gap-3">
                  <Button type="button" variant={isCompared ? "default" : "outline"} onClick={() => toggleCompare(project.id)}>
                    <GitCompare className="h-4 w-4" />
                    {isCompared ? "Comparing" : "Compare"}
                  </Button>
                  <Button asChild>
                    <Link href={`/roadmap/${project.id}`}>Open roadmap</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href={`/results?analysisId=${project.skillAnalysisId}`}>Gap analysis</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      {!filteredProjects.length ? (
        <div className="rounded-lg border bg-card p-6 text-sm text-muted-foreground">No projects match the current filters.</div>
      ) : null}
    </div>
  );
}
