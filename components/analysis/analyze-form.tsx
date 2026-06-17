"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, FileText, Loader2, Plus, Sparkles, Trash2, Upload } from "lucide-react";
import { z } from "zod";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const formSchema = z.object({
  resumeText: z.string().optional(),
  jobDescriptions: z.array(z.object({ value: z.string().min(100, "Add a full job description.") })).min(1).max(5)
});

type AnalyzeFormValues = z.infer<typeof formSchema>;

const sampleResume = `Computer science graduate with experience building React and TypeScript applications. Built a campus events app with Node.js, PostgreSQL, Prisma, and REST APIs. Completed machine learning coursework in Python, model evaluation, and data visualization. Led a capstone project that deployed a full-stack web app on Vercel with authentication, database migrations, and automated tests.`;

const sampleJob = `Junior AI Full-Stack Engineer. Build product features with Next.js, TypeScript, PostgreSQL, Prisma, and OpenAI APIs. Responsibilities include designing structured AI workflows, validating JSON outputs, improving observability, writing clean API routes, and shipping polished user experiences. Preferred: LLM evaluation, prompt engineering, background jobs, and Vercel deployment experience.`;

export function AnalyzeForm() {
  const router = useRouter();
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const form = useForm<AnalyzeFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      resumeText: "",
      jobDescriptions: [{ value: "" }]
    }
  });
  const fields = useFieldArray({ control: form.control, name: "jobDescriptions" });
  const isSubmitting = form.formState.isSubmitting;
  const resumeText = form.watch("resumeText") ?? "";
  const jobDescriptions = form.watch("jobDescriptions");
  const longestJobLength = Math.max(...jobDescriptions.map((job) => job.value.length), 0);
  const readiness = useMemo(() => {
    const resumeReady = resumeFile || resumeText.length >= 100;
    const jobsReady = jobDescriptions.every((job) => job.value.length >= 100);
    if (resumeReady && jobsReady) return 100;
    if (resumeReady || longestJobLength >= 100) return 60;
    if (resumeText.length > 0 || longestJobLength > 0 || resumeFile) return 30;
    return 0;
  }, [jobDescriptions, longestJobLength, resumeFile, resumeText.length]);

  function loadSample() {
    form.setValue("resumeText", sampleResume, { shouldValidate: true });
    form.setValue("jobDescriptions", [{ value: sampleJob }], { shouldValidate: true });
    setResumeFile(null);
    setError(null);
  }

  async function onSubmit(values: AnalyzeFormValues) {
    setError(null);
    if (!resumeFile && (!values.resumeText || values.resumeText.length < 100)) {
      setError("Upload a PDF resume or paste at least 100 characters of resume text.");
      return;
    }

    const formData = new FormData();
    if (resumeFile) {
      formData.append("resumeFile", resumeFile);
    }
    formData.append("resumeText", values.resumeText ?? "");
    formData.append("jobDescriptions", JSON.stringify(values.jobDescriptions.map((job) => job.value)));

    const response = await fetch("/api/analyze", {
      method: "POST",
      body: formData
    });
    const payload = await response.json();

    if (!response.ok) {
      setError(payload.error ?? "Analysis failed.");
      return;
    }

    router.push(`/results?analysisId=${payload.analyses[0]?.id ?? ""}`);
    router.refresh();
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-5">
      <Card>
        <CardContent className="grid gap-4 p-5 md:grid-cols-[1fr_220px] md:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge>Step 1 Resume</Badge>
              <Badge>Step 2 Jobs</Badge>
              <Badge>Step 3 AI plan</Badge>
            </div>
            <h2 className="mt-3 text-lg font-semibold">Analysis readiness</h2>
            <div className="mt-3 h-2 rounded-full bg-muted">
              <div className="h-2 rounded-full bg-primary transition-all" style={{ width: `${readiness}%` }} />
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Resume: {resumeFile ? resumeFile.name : `${resumeText.length} characters`} · Job descriptions: {fields.fields.length}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 md:justify-end">
            <Button type="button" variant="outline" onClick={loadSample}>
              <Sparkles className="h-4 w-4" />
              Try sample
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            Resume
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="resumeFile">PDF upload</Label>
            <Input
              id="resumeFile"
              type="file"
              accept="application/pdf"
              onChange={(event) => setResumeFile(event.target.files?.[0] ?? null)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="resumeText">Or paste resume text</Label>
            <Textarea id="resumeText" rows={8} {...form.register("resumeText")} />
            <p className="text-xs text-muted-foreground">{Math.max(0, 100 - resumeText.length)} more characters needed if no PDF is uploaded.</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-primary" />
            Target job descriptions
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          {fields.fields.map((field, index) => (
            <div className="grid gap-2" key={field.id}>
              <div className="flex items-center justify-between">
                <Label htmlFor={`job-${index}`}>Job description {index + 1}</Label>
                {fields.fields.length > 1 ? (
                  <Button type="button" variant="ghost" size="icon" onClick={() => fields.remove(index)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                ) : null}
              </div>
              <Textarea id={`job-${index}`} rows={7} {...form.register(`jobDescriptions.${index}.value`)} />
              <p className="text-xs text-muted-foreground">
                {Math.max(0, 100 - (jobDescriptions[index]?.value.length ?? 0))} more characters needed.
              </p>
              {form.formState.errors.jobDescriptions?.[index]?.value ? (
                <p className="text-sm text-destructive">{form.formState.errors.jobDescriptions[index]?.value?.message}</p>
              ) : null}
            </div>
          ))}
          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => fields.append({ value: "" })}
              disabled={fields.fields.length >= 5}
            >
              <Plus className="h-4 w-4" />
              Add job
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
              {isSubmitting ? "Generating plan" : "Analyze"}
            </Button>
          </div>
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
        </CardContent>
      </Card>
    </form>
  );
}
