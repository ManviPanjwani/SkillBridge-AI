"use client";

import { useMemo, useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const targetSkills = ["Next.js", "TypeScript", "PostgreSQL", "OpenAI", "Prisma", "System design"];

export function FitSimulator() {
  const [selected, setSelected] = useState<string[]>(["TypeScript", "PostgreSQL"]);

  const missing = useMemo(() => targetSkills.filter((skill) => !selected.includes(skill)), [selected]);
  const score = Math.round((selected.length / targetSkills.length) * 100);

  function toggleSkill(skill: string) {
    setSelected((current) =>
      current.includes(skill) ? current.filter((item) => item !== skill) : [...current, skill]
    );
  }

  return (
    <div className="rounded-lg border bg-card p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-primary">Interactive preview</p>
          <h2 className="mt-2 text-xl font-semibold">AI full-stack role fit</h2>
        </div>
        <div className="rounded-md border px-3 py-2 text-right">
          <p className="text-xs text-muted-foreground">Match</p>
          <p className="text-2xl font-semibold text-primary">{score}</p>
        </div>
      </div>

      <div className="mt-5">
        <p className="mb-2 text-sm font-medium">Click skills your resume already shows</p>
        <div className="flex flex-wrap gap-2">
          {targetSkills.map((skill) => (
            <button
              type="button"
              key={skill}
              onClick={() => toggleSkill(skill)}
              className={`rounded-sm border px-2.5 py-1 text-sm transition-colors ${
                selected.includes(skill)
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-background text-muted-foreground hover:bg-muted"
              }`}
            >
              {skill}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-sm font-medium">Already covered</p>
          <div className="flex flex-wrap gap-2">
            {selected.map((skill) => <Badge key={skill}>{skill}</Badge>)}
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-medium">Project gaps</p>
          <div className="flex flex-wrap gap-2">
            {missing.map((skill) => <Badge key={skill}>{skill}</Badge>)}
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <Button asChild size="sm">
          <Link href="/analyze">
            Build my plan
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
        <Button type="button" size="sm" variant="outline" onClick={() => setSelected(["TypeScript", "PostgreSQL"])}>
          <RotateCcw className="h-4 w-4" />
          Reset
        </Button>
      </div>
    </div>
  );
}
