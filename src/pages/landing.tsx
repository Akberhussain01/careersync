import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FileText,
  KanbanSquare,
  Mic,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  Volume2,
  Wand2,
} from 'lucide-react'
import { Logo } from '../components/brand'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { useAuth } from '../providers/auth'
import { useTheme } from '../providers/theme'

const FEATURES = [
  {
    icon: Mic,
    title: 'Virtual AI mock interviews',
    body: 'Meet Priya or Arjun — realistic AI interviewers who speak each question, listen to your answers and score clarity, structure and evidence.',
  },
  {
    icon: KanbanSquare,
    title: 'Visual application tracker',
    body: 'Drag applications across Saved, Applied, Screening, Interview and Offer. Never lose track of a follow-up again.',
  },
  {
    icon: Wand2,
    title: 'AI job-match analysis',
    body: 'Paste a JD and get a match score, matched and missing skills, ATS keywords, and tailored interview questions.',
  },
  {
    icon: FileText,
    title: 'Resume builder',
    body: 'Fill in your details and export a clean, ATS-friendly PDF resume in seconds — formatted for Indian recruiters.',
  },
  {
    icon: BarChart3,
    title: 'Pipeline analytics',
    body: 'Response rate, interview conversion, source effectiveness and weekly momentum — all in INR-aware dashboards.',
  },
  {
    icon: ShieldCheck,
    title: 'Private by design',
    body: 'Your account and pipeline live in your browser — no tracking, no resale, no server to trust.',
  },
]

const STEPS = [
  {
    title: 'Practise with a virtual interviewer',
    body: 'Pick your role and level, then answer six spoken questions by voice or text — your interviewer listens and scores every response.',
  },
  {
    title: 'Track and tailor every application',
    body: 'Log each role you apply to, paste the JD into the AI analyzer, and get a skills-gap report before the real interview.',
  },
  {
    title: 'Build your resume and land it',
    body: 'Generate a recruiter-ready PDF resume, then move applications across your board as interviews come in.',
  },
]

export default function LandingPage() {
  const { enterDemo } = useAuth()
  const { theme, toggle } = useTheme()
  const navigate = useNavigate()

  const start = () => {
    enterDemo()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-canvas">
      <header className="sticky top-0 z-40 border-b border-line bg-surface/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-6 text-sm text-muted md:flex" aria-label="Main">
            <a href="#features" className="transition-colors hover:text-ink">
              Features
            </a>
            <a href="#how-it-works" className="transition-colors hover:text-ink">
              How it works
            </a>
            <Link to="/mock-interview" className="transition-colors hover:text-ink">
              Mock interview
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme">
              {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </Button>
            <Link to="/login">
              <Button variant="ghost" size="sm" className="h-9">
                Sign in
              </Button>
            </Link>
            <Link to="/login?mode=signup">
              <Button size="sm" className="h-9">
                Get started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="pointer-events-none absolute -top-40 left-1/2 size-[560px] -translate-x-1/2 rounded-full bg-indigo-500/15 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-2 lg:pb-28 lg:pt-24">
            <div>
              <Badge className="bg-indigo-500/10 text-indigo-600 ring-indigo-500/20 dark:text-indigo-300">
                <Sparkles className="size-3" />
                Built for Indian job seekers
              </Badge>
              <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl">
                Your job hunt, organised —{' '}
                <span className="bg-linear-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">
                  from first practice to signed offer.
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                CareerSync brings AI mock interviews, application tracking, AI resume matching and
                resume building into one clean workspace — designed for students and professionals
                across India.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link to="/login?mode=signup">
                  <Button size="md" className="h-11 px-6">
                    Create your free account
                    <ArrowRight className="size-4" />
                  </Button>
                </Link>
                <Button variant="outline" size="md" className="h-11 px-6" onClick={start}>
                  Explore the demo workspace
                </Button>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-emerald-500" />
                  No sign-up needed for demo
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-emerald-500" />
                  AI interviewer that speaks and scores
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-emerald-500" />
                  Free resume PDF export
                </span>
              </div>
            </div>

            <div className="relative hidden lg:block" aria-hidden="true">
              <div className="absolute -inset-6 rounded-3xl bg-linear-to-br from-indigo-500/20 to-violet-500/10 blur-2xl" />
              <div className="relative rounded-2xl border border-line bg-surface p-5 shadow-2xl shadow-indigo-500/10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
                      Application pipeline
                    </p>
                    <p className="mt-1 text-2xl font-semibold tracking-tight text-ink">
                      24 active roles
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                    57% response rate
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  {[
                    { label: 'Interview', value: '5', tone: 'bg-indigo-500' },
                    { label: 'Offer', value: '1', tone: 'bg-emerald-500' },
                    { label: 'Screening', value: '3', tone: 'bg-amber-500' },
                  ].map((k) => (
                    <div key={k.label} className="rounded-xl border border-line bg-surface-2/60 p-3">
                      <span className={`inline-block size-1.5 rounded-full ${k.tone}`} />
                      <p className="mt-2 text-lg font-semibold text-ink">{k.value}</p>
                      <p className="text-[11px] text-muted">{k.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 space-y-2">
                  {[
                    { company: 'Razorpay', role: 'Senior Frontend Engineer', city: 'Bengaluru', status: 'Interview', tone: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300' },
                    { company: 'Zomato', role: 'Product Engineer', city: 'Gurugram', status: 'Screening', tone: 'bg-amber-500/10 text-amber-600 dark:text-amber-300' },
                    { company: 'CRED', role: 'Frontend Developer', city: 'Bengaluru', status: 'Applied', tone: 'bg-sky-500/10 text-sky-600 dark:text-sky-300' },
                  ].map((row) => (
                    <div
                      key={row.company}
                      className="flex items-center justify-between rounded-lg border border-line bg-surface px-3 py-2.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="grid size-8 place-items-center rounded-lg bg-linear-to-br from-indigo-500 to-violet-500 text-[10px] font-bold text-white">
                          {row.company.slice(0, 2).toUpperCase()}
                        </span>
                        <div>
                          <p className="text-xs font-medium text-ink">{row.role}</p>
                          <p className="text-[11px] text-muted">
                            {row.company} · {row.city}
                          </p>
                        </div>
                      </div>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${row.tone}`}>
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-dashed border-indigo-500/30 bg-indigo-500/5 px-3 py-2.5">
                  <Wand2 className="size-4 text-indigo-500" />
                  <p className="text-[11px] text-muted">
                    AI match: <span className="font-semibold text-ink">86%</span> for
                    &ldquo;Senior Frontend Engineer&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-surface">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-4 py-5 text-xs font-medium uppercase tracking-wider text-muted sm:px-6">
            <span className="inline-flex items-center gap-1.5">
              <Mic className="size-3.5" /> 6 spoken questions
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Volume2 className="size-3.5" /> Natural AI voice
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="size-3.5" /> Voice or typed answers
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="size-3.5" /> Instant per-answer score
            </span>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-500">
              Everything in one place
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink">
              A complete job-search workspace
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Stop juggling spreadsheets, bookmarks and notes. CareerSync keeps your entire
              job hunt — interview practice, applications, analytics and resumes — in a single
              dashboard.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="rounded-xl border border-line bg-surface p-5 transition-shadow hover:shadow-md"
              >
                <div className="grid size-10 place-items-center rounded-lg bg-indigo-500/10 text-indigo-500">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-ink">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="border-y border-line bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-500">
                How it works
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink">
                From first practice to signed offer
              </h2>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {STEPS.map((step, i) => (
                <div key={step.title} className="relative rounded-xl border border-line bg-canvas p-6">
                  <span className="grid size-9 place-items-center rounded-full bg-linear-to-br from-indigo-500 to-violet-500 text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="guides" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-500">
                Career guides
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink">
                Practical advice for your job hunt
              </h2>
            </div>
            <Link
              to="/guides"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-500 hover:underline"
            >
              Read all guides
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <Link
              to="/guides#tailor-resume"
              className="group rounded-xl border border-line bg-surface p-6 transition-colors hover:border-indigo-500/40"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">Resume</p>
              <h3 className="mt-2 text-base font-semibold text-ink">
                How to tailor your resume for Indian tech roles
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Mirror the job description, lead bullets with results and keep the format
                ATS-friendly.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-indigo-500">
                Read guide <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
            <Link
              to="/guides#virtual-interviews"
              className="group rounded-xl border border-line bg-surface p-6 transition-colors hover:border-indigo-500/40"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">Interviews</p>
              <h3 className="mt-2 text-base font-semibold text-ink">
                Preparing for virtual and AI mock interviews
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Use STAR, quantify impact and turn mock scores into a focused practice plan.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-indigo-500">
                Read guide <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
            <Link
              to="/guides#track-applications"
              className="group rounded-xl border border-line bg-surface p-6 transition-colors hover:border-indigo-500/40"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">Organisation</p>
              <h3 className="mt-2 text-base font-semibold text-ink">
                How to track job applications
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Log every role, set follow-up dates and review your funnel every week.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-indigo-500">
                Read guide <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-linear-to-br from-indigo-600 to-violet-600 px-6 py-14 text-center sm:px-12">
            <div className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-white/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 size-64 rounded-full bg-white/10 blur-2xl" />
            <h2 className="relative text-3xl font-bold tracking-tight text-white">
              Start your job hunt in under a minute
            </h2>
            <p className="relative mx-auto mt-3 max-w-xl text-sm leading-relaxed text-indigo-100 sm:text-base">
              Explore the demo workspace with sample Indian applications, an AI mock interviewer
              and the AI toolkit — no account required.
            </p>
            <div className="relative mt-7 flex flex-wrap items-center justify-center gap-3">
              <Button
                className="h-11 bg-white px-6 text-indigo-600 hover:bg-indigo-50"
                onClick={start}
              >
                Explore the demo
                <ArrowRight className="size-4" />
              </Button>
              <Link to="/mock-interview">
                <Button
                  variant="ghost"
                  className="h-11 px-6 text-white hover:bg-white/10 hover:text-white"
                >
                  Try a mock interview
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
          <div className="flex flex-col items-center gap-1.5 sm:items-start">
            <Logo />
            <p className="text-xs text-muted">Built for job seekers across India.</p>
          </div>
          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted" aria-label="Footer">
            <Link to="/mock-interview" className="transition-colors hover:text-ink">
              Mock interview
            </Link>
            <Link to="/ai-tools" className="transition-colors hover:text-ink">
              AI tools
            </Link>
            <Link to="/guides" className="transition-colors hover:text-ink">
              Guides
            </Link>
            <Link to="/privacy" className="transition-colors hover:text-ink">
              Privacy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-ink">
              Terms
            </Link>
            <Link to="/login" className="transition-colors hover:text-ink">
              Sign in
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}
