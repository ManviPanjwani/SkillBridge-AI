"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export type ChecklistWeek = {
  week: number;
  objective: string;
  tasks: string[];
  deliverables: string[];
};

export function RoadmapChecklist({ storageKey, weeks }: { storageKey: string; weeks: ChecklistWeek[] }) {
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    const saved = window.localStorage.getItem(storageKey);
    if (saved) {
      setCompleted(JSON.parse(saved) as string[]);
    }
  }, [storageKey]);

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(completed));
  }, [completed, storageKey]);

  const allTaskIds = useMemo(
    () => weeks.flatMap((week) => week.tasks.map((task) => `${week.week}:${task}`)),
    [weeks]
  );
  const progress = allTaskIds.length ? Math.round((completed.length / allTaskIds.length) * 100) : 0;

  function toggleTask(taskId: string) {
    setCompleted((current) =>
      current.includes(taskId) ? current.filter((item) => item !== taskId) : [...current, taskId]
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-lg border bg-card p-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium">Roadmap progress</p>
            <p className="text-sm text-muted-foreground">{completed.length} of {allTaskIds.length} tasks completed</p>
          </div>
          <p className="text-2xl font-semibold text-primary">{progress}%</p>
        </div>
        <div className="mt-3 h-2 rounded-full bg-muted">
          <div className="h-2 rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {weeks.map((week) => (
          <Card key={week.week}>
            <CardHeader>
              <CardTitle>Week {week.week}: {week.objective}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="mb-2 text-sm font-medium">Tasks</p>
                <div className="space-y-2">
                  {week.tasks.map((task) => {
                    const taskId = `${week.week}:${task}`;
                    const isDone = completed.includes(taskId);
                    return (
                      <button
                        type="button"
                        key={taskId}
                        onClick={() => toggleTask(taskId)}
                        className="flex w-full items-start gap-2 rounded-md border bg-background p-2 text-left text-sm hover:bg-muted"
                      >
                        {isDone ? <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary" /> : <Circle className="mt-0.5 h-4 w-4 text-muted-foreground" />}
                        <span className={isDone ? "text-muted-foreground line-through" : ""}>{task}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <p className="mb-2 text-sm font-medium">Deliverables</p>
                <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                  {week.deliverables.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
