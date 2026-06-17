import { AnalyzeForm } from "@/components/analysis/analyze-form";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AnalyzePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Resume and job analysis</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Upload a PDF resume or paste resume text, then add one to five target job descriptions.
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href="/demo">Open demo walkthrough</Link>
        </Button>
      </div>
      <AnalyzeForm />
    </div>
  );
}
