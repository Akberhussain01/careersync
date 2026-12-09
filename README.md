# CareerSync — AI Job Tracker & Interview Coach

A professional, India-first job-search workspace built with **React 19, TypeScript, Vite, Tailwind CSS v4, Supabase and Recharts**. Track applications on a kanban board, practise with a realistic virtual AI interviewer, visualize momentum with charts, score job descriptions against your profile and build a recruiter-ready resume PDF.

**Live app:** [https://careersync-six.vercel.app](https://careersync-six.vercel.app)

## Features

- **Public landing page**: explains the product and how it works before sign-in, with a one-click demo
- **Accounts for everyone**: email/password sign-up works out of the box with no backend setup — each account gets its own private pipeline, stored in the browser. Connect Supabase for server-side auth and cross-device sync
- **Auth**: email/password + Google OAuth via Supabase when configured, protected routes, persistent sessions
- **Dashboard**: KPI cards with sparklines, applications-over-time chart, pipeline breakdown, source mix, response rate, upcoming actions
- **Applications**: searchable/sortable table, drag-and-drop kanban board, full CRUD in a slide-over form, status/priority/source/work-mode filters, INR salaries
- **Virtual AI mock interview** (`/mock-interview`): pick a photorealistic AI interviewer (Priya or Arjun), a role and experience level. The interviewer **speaks each question aloud** in a natural en-IN voice; answer by **microphone** (live speech-to-text) or by typing. Every answer is **scored out of 10** with strengths and improvements, and the session ends with a full scorecard
- **AI Tools**: paste a JD to get a match score, matched/missing skills, ATS keywords, tailoring suggestions and likely interview questions — plus a **resume builder** with live A4 preview and PDF download (jsPDF)
- **Analytics**: weekly bars, cumulative pipeline, source effectiveness, work-mode mix, skill demand across saved JDs
- **Demo mode**: zero-config sample workspace with Indian companies, cities and salaries — explore everything instantly

## Quick start (demo mode, no setup)

```bash
npm install
npm run dev
```

Open the app and click **"Explore the demo workspace"** — it comes preloaded with 16 realistic Indian applications and a sample profile. Or click **Get started** to create a real account and start with a clean pipeline.

## Accounts and data

- **Without any configuration** (the default, including the Vercel deployment): accounts are local. Sign up with an email and password — the password is salted and SHA-256 hashed before being stored, and each account's applications and profile are namespaced in `localStorage`. Everything works offline; data does not leave the device, and clearing browser storage deletes the account.
- **With Supabase configured**: use the same sign-in screen, but accounts and data are stored server-side and synced across devices (Google sign-in also becomes available). See [Connect Supabase](#connect-supabase-real-auth--storage).

## Deploy to Vercel

The app is a static Vite SPA, so it deploys as-is:

```bash
npx vercel          # preview deployment
npx vercel --prod   # production deployment
```

Or import the repo at [vercel.com/new](https://vercel.com/new) and accept the detected settings (build `npm run build`, output `dist`). Since this repo contains no Vercel-specific files, add a rewrite in the Vercel project (Settings → Rewrites) sending all paths to `/index.html` so client-side routes like `/mock-interview` work on refresh. No environment variables are required; add `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` in the Vercel project settings if you want server-side auth.

## AI mock interviewer

Open **Mock interview** in the sidebar (or `/mock-interview`). Choose an interviewer, role and experience level, and the session runs automatically:

- **Speaking**: questions are read with the browser's Speech Synthesis API, preferring an Indian-English voice. You can replay any question.
- **Listening**: use the mic button to answer; answers are transcribed live with the Web Speech API. Typing works everywhere, so unsupported browsers still work fully.
- **Scoring**: each answer is graded 1–10 on length, keyword coverage, quantified evidence, structure and filler words. If you've saved an OpenAI key in **Settings → AI**, answers are additionally graded by `gpt-4o-mini` and merged with the rubric score.
- **Scorecard**: after 6 questions you get an overall average, per-question breakdown and coach notes, plus a one-click restart.

Mic input needs a Chromium-based browser (Chrome/Edge) and microphone permission. Speaking works in all modern browsers.

## Connect Supabase (real auth + storage)

1. Create a free project at [supabase.com](https://supabase.com).
2. In the **SQL Editor**, run [`supabase/schema.sql`](./supabase/schema.sql) (tables, RLS policies, profile auto-creation trigger).
3. Copy `.env.example` to `.env.local` and fill in **Project Settings → API** values:

   ```env
   VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-public-key
   ```

4. Restart `npm run dev`. Sign up with email — for local testing, disable **Authentication → Sign In / Up → Confirm email** so you land straight in the app.
5. Optional Google sign-in: **Authentication → Providers → Google** and add your OAuth credentials.

The app normalizes snake_case DB rows ↔ camelCase models, and writes are protected by per-user RLS policies.

## AI engine

- **Built-in heuristics** (always on, offline): skill extraction against a 95-entry dictionary, weighted match score, seniority/work-mode/salary parsing (INR LPA and USD), ATS keywords, suggestion templates, interview question banks, and the mock-interview answer rubric.
- **Optional OpenAI** (`gpt-4o-mini`): add a key in **Settings → AI**. The key is stored in your browser's localStorage only and requests go directly from the browser to OpenAI — fine for personal use, not for shared deployments. On failure both JD analysis and interview grading silently fall back to heuristics.
- **Resume builder**: fill in your details in **AI Tools → Resume builder** (auto-saved locally, prefilled from your profile) and download a clean A4 PDF via jsPDF.

## Scripts

| Command           | Description                        |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Start the Vite dev server          |
| `npm run build`   | Type-check (`tsc`) + production build |
| `npm run preview` | Preview the production build       |

## Project structure

```
src/
  components/      UI primitives, charts, app shell, application views, resume builder
  pages/           Landing, Login, Dashboard, Applications, Mock interview, AI Tools, Analytics, Settings
  providers/       Auth, theme, toasts, application form drawer
  hooks/           TanStack Query data hooks, speech hooks
  lib/
    backend/       Backend interface + Supabase and demo implementations
    ai/            Heuristic analyzer, OpenAI enhancement, interview engine + scoring
    analytics.ts   Aggregations for KPIs and charts
    resume.ts      Resume model + jsPDF export
    seed-data.ts   Indian demo dataset and profile
public/interviewers/  AI interviewer portraits
supabase/schema.sql
```

## Notes

- The demo backend persists to `localStorage`; **Settings → Data** can reseed or clear it.
- Charts use Recharts (area, bar, donut) with theme-aware CSS variables.
- Salaries are displayed in INR (₹ lakh notation) throughout the app, matching the India-first focus.
