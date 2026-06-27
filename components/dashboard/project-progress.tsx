"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CircleCheck, Hammer } from "lucide-react";
import { Button } from "@/components/ui/button";

type ProjectStatus = "PLANNED" | "BUILDING" | "COMPLETED";

const PROJECT_STATUS_KEY = "skillbridge-project-statuses";

export function ProjectProgress({ projectIds }: { projectIds: string[] }) {
  const [statuses, setStatuses] = useState<Record<string, ProjectStatus>>({});

  useEffect(() => {
    function readStatuses() {
      try {
        const saved = window.localStorage.getItem(PROJECT_STATUS_KEY);
        setStatuses(saved ? JSON.parse(saved) as Record<string, ProjectStatus> : {});
      } catch {
        setStatuses({});
      }
    }

    readStatuses();
    window.addEventListener("storage", readStatuses);
    window.addEventListener("skillbridge-project-status-change", readStatuses);
    return () => {
      window.removeEventListener("storage", readStatuses);
      window.removeEventListener("skillbridge-project-status-change", readStatuses);
    };
  }, []);

  const counts = useMemo(() => {
    return projectIds.reduce(
      (total, id) => {
        const status = statuses[id] ?? "PLANNED";
        total[status] += 1;
        return total;
      },
      { PLANNED: 0, BUILDING: 0, COMPLETED: 0 }
    );
  }, [projectIds, statuses]);

  const completion = projectIds.length ? Math.round((counts.COMPLETED / projectIds.length) * 100) : 0;

  return (
    <section className="rounded-lg border bg-card p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium">Portfolio execution</p>
          <p className="mt-1 text-sm text-muted-foreground">Turn recommendations into evidence employers can review.</p>
        </div>
        <Button asChild size="sm">
          <Link href="/projects">
            Manage projects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <div className="flex items-center justify-between gap-3 text-sm">
            <span>{completion}% complete</span>
            <span className="text-muted-foreground">{counts.COMPLETED}/{projectIds.length} projects</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
            <div className="h-full bg-primary transition-all" style={{ width: `${completion}%` }} />
          </div>
        </div>
        <div className="flex gap-4 text-sm">
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Hammer className="h-4 w-4 text-primary" />
            {counts.BUILDING} building
          </span>
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <CircleCheck className="h-4 w-4 text-emerald-600" />
            {counts.COMPLETED} done
          </span>
        </div>
      </div>
    </section>
  );
}
