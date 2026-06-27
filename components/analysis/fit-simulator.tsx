"use client";

import { useMemo, useState } from "react";
import { ArrowRight, BriefcaseBusiness, Check, CircleDashed, RotateCcw } from "lucide-react";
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
    <div className="overflow-hidden rounded-lg border bg-white shadow-[0_20px_60px_-30px_rgba(15,23,42,0.35)]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b bg-muted/40 px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-md border bg-white text-primary">
            <BriefcaseBusiness className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs text-muted-foreground">Target role</p>
            <h2 className="text-sm font-semibold">AI Full-Stack Engineer</h2>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-xs text-muted-foreground">Role match</p>
            <p className="text-sm font-semibold">{score}%</p>
          </div>
          <div className="grid h-12 w-12 place-items-center rounded-full border-4 border-primary bg-white text-sm font-bold text-primary">
            {score}
          </div>
        </div>
      </div>

      <div className="grid gap-6 p-5 md:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold">Resume evidence</p>
            <button
              type="button"
              onClick={() => setSelected(["TypeScript", "PostgreSQL"])}
              className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">Select the skills demonstrated in your resume.</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {targetSkills.map((skill) => (
            <button
              type="button"
              key={skill}
              onClick={() => toggleSkill(skill)}
              className={`flex min-h-10 items-center justify-between rounded-md border px-3 text-sm font-medium transition-colors ${
                selected.includes(skill)
                  ? "border-primary/30 bg-primary/5 text-primary"
                  : "bg-white text-muted-foreground hover:border-foreground/20 hover:text-foreground"
              }`}
            >
              {skill}
              {selected.includes(skill) ? <Check className="h-4 w-4" /> : <CircleDashed className="h-4 w-4 opacity-50" />}
            </button>
          ))}
          </div>
        </div>

        <div className="rounded-md bg-foreground p-4 text-white">
          <p className="text-xs font-medium text-white/60">Recommended next project</p>
          <p className="mt-2 font-semibold">AI Support Intelligence Hub</p>
          <p className="mt-2 text-xs leading-5 text-white/65">Close your strongest gaps with a production RAG workflow and evaluated AI outputs.</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {missing.slice(0, 3).map((skill) => <Badge key={skill} className="border-white/15 bg-white/10 text-white">{skill}</Badge>)}
          </div>
          <Button asChild size="sm" className="mt-5 w-full bg-white text-foreground hover:bg-white/90">
            <Link href="/analyze">
              Build my plan
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <div className="mt-4 border-t border-white/10 pt-3">
            <p className="text-[11px] text-white/50">{selected.length} strengths · {missing.length} gaps identified</p>
          </div>
        </div>
      </div>
    </div>
  );
}
