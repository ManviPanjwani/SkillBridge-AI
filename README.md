# SkillBridge AI

SkillBridge AI helps students and graduates understand which projects to build for specific jobs. Users upload a resume, paste one or more job descriptions, and receive skill-gap analysis, project recommendations, four-week roadmaps, and resume-ready bullet points.

## Architecture

- Next.js 15 App Router with server-rendered authenticated pages.
- Clerk protects the dashboard, analysis, project, roadmap, and profile routes.
- PostgreSQL stores users, resumes, job descriptions, skill analyses, projects, and roadmaps through Prisma.
- OpenAI is isolated behind `lib/ai/*`, which returns Zod-validated structured JSON.
- PDF parsing happens server-side in the analysis API route.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env
```

3. Fill in `DATABASE_URL`, Clerk keys, and `OPENAI_API_KEY`.

4. Run Prisma:

```bash
npm run db:generate
npm run db:migrate
npm run db:seed
```

5. Start the app:

```bash
npm run dev
```

## Key Routes

- `/` landing page
- `/dashboard` saved analysis overview
- `/analyze` resume and job description intake
- `/results` latest or selected skill-gap result
- `/projects` generated project recommendations
- `/roadmap/[id]` roadmap and resume bullet generation
- `/profile` resume and job history

## API Routes

- `POST /api/analyze` accepts multipart form data with `resumeFile`, `resumeText`, and JSON-encoded `jobDescriptions`.
- `GET /api/projects` returns generated projects for the authenticated user.
- `POST /api/roadmaps` generates or returns a saved roadmap for a project.
- `POST /api/webhooks/clerk` syncs Clerk users into the local database.

## Deployment

Deploy to Vercel with a managed PostgreSQL database. Set all variables from `.env.example`, run `prisma migrate deploy` during release, and configure the Clerk webhook URL as:

```text
https://your-domain.com/api/webhooks/clerk
```

## Notes

`OPENAI_MODEL` defaults to `gpt-5.5` to match the product requirement. Keep it configurable so deployments can switch models without code changes.
