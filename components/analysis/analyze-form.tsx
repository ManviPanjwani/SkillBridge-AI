"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Plus, Trash2, Upload } from "lucide-react";
import { z } from "zod";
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
        <CardHeader>
          <CardTitle>Resume</CardTitle>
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
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Target job descriptions</CardTitle>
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
              Analyze
            </Button>
          </div>
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
        </CardContent>
      </Card>
    </form>
  );
}
