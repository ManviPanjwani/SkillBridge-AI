import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getOrCreateCurrentUser } from "@/lib/auth/current-user";
import { prisma } from "@/lib/db/prisma";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await getOrCreateCurrentUser();
  const resumes = user
    ? await prisma.resume.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 10 })
    : [];
  const jobs = user
    ? await prisma.jobDescription.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 10 })
    : [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-semibold">Profile history</h1>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Resumes</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {resumes.map((resume) => (
              <div className="rounded-md border p-3" key={resume.id}>
                <p className="font-medium">{resume.fileName}</p>
                <p className="text-sm text-muted-foreground">{resume.createdAt.toLocaleDateString()}</p>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Job descriptions</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {jobs.map((job) => (
              <div className="rounded-md border p-3" key={job.id}>
                <p className="font-medium">{job.title}</p>
                <p className="text-sm text-muted-foreground">{job.company ?? "Company not detected"}</p>
              </div>
            ))}
            <Button asChild variant="outline"><Link href="/analyze">Analyze another role</Link></Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
