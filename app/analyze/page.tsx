import { AnalyzeForm } from "@/components/analysis/analyze-form";

export default function AnalyzePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Resume and job analysis</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Upload a PDF resume or paste resume text, then add one to five target job descriptions.
        </p>
      </div>
      <AnalyzeForm />
    </div>
  );
}
