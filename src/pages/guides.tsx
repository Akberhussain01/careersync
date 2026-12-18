import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, FileText, Mic, ShieldCheck } from 'lucide-react'
import { PublicShell } from '../components/layout/public-shell'
import { Button } from '../components/ui/button'

const GUIDES = [
  {
    id: 'tailor-resume',
    icon: FileText,
    title: 'How to tailor your resume for Indian tech roles',
    readTime: '4 min read',
    intro:
      'Most rejections happen before a human ever sees your resume. Recruiters and applicant tracking systems (ATS) scan for a small set of role-specific keywords, and a generic resume rarely clears that bar. Tailoring does not mean rewriting everything — it means aligning your existing experience with the language of the job description.',
    sections: [
      {
        heading: 'Mirror the job description in plain language',
        body: 'Read the job description twice and underline the skills, tools and outcomes it repeats. If the posting asks for "React, TypeScript and design systems", your resume should say exactly that where it is true — not "modern frontend frameworks". Use the same job titles and skill names the company uses so both the ATS parser and the recruiter can match them quickly.',
      },
      {
        heading: 'Lead every bullet with an action and a result',
        body: 'Replace "Responsible for the company website" with "Rebuilt the marketing site in React, cutting page load time by 40% for 200,000 monthly visitors". A simple formula works well: action verb + what you built + tool used + measurable outcome. Aim for two to four bullets per role and keep each bullet to one or two lines.',
      },
      {
        heading: 'Keep the format simple and ATS-friendly',
        body: 'Use a single-column layout, standard section headings (Experience, Education, Skills, Projects) and a common font. Avoid tables, images, icons and text boxes for important details, because parsers often drop them. Freshers should aim for one page; experienced candidates can use up to two. Save and send as PDF unless the application asks for a .docx file.',
      },
      {
        heading: 'Show proof beyond the job title',
        body: 'Indian tech recruiters look closely at outcomes and verifiable work. Add links to a GitHub profile, a portfolio, a published app or a short case study. For each project, mention the problem, the stack you used and what changed — such as lower response times, higher conversion or reduced manual work.',
      },
    ],
  },
  {
    id: 'virtual-interviews',
    icon: Mic,
    title: 'Preparing for virtual and AI mock interviews',
    readTime: '4 min read',
    intro:
      'Virtual interviews — with a human on a video call or with an AI interviewer that speaks and scores your answers — test the same fundamentals as in-person interviews: clarity, structure and evidence. Practising out loud is the fastest way to improve, especially when you record or score your sessions and review what you missed.',
    sections: [
      {
        heading: 'Use the STAR structure without sounding robotic',
        body: 'For behavioural questions, describe the Situation briefly, the Task you owned, the Actions you took and the Result you achieved. Spend most of your time on actions and results. For example: "Our checkout page loaded slowly (situation). I owned the performance work (task). I added code splitting and lazy-loaded images (action). Load time dropped 42% and conversion rose 1.8% (result)."',
      },
      {
        heading: 'Quantify the impact',
        body: 'Numbers make answers memorable and credible. Percentages, user counts, time saved, team sizes and revenue impact all work. If you do not track exact figures, use honest estimates: "roughly 30% faster" or "about 20 support tickets per week". Practice saying your numbers naturally so they do not sound rehearsed.',
      },
      {
        heading: 'Aim for 80 to 180 words per answer',
        body: 'Very short answers sound unprepared and very long answers lose the interviewer. In a virtual interview, pause briefly before answering, speak a little slower than usual and avoid filler words such as "basically", "actually" and "you know". If you use a microphone for speech-to-text, sit in a quiet room and check that your device allows microphone access.',
      },
      {
        heading: 'Review your weak spots between practice sessions',
        body: 'After each mock interview, note which questions scored lowest and why. Common patterns are missing examples, no measurable result, or rambling introductions. Rehearse the two weakest answers again, then try a fresh set of questions a day later — spaced practice beats cramming the same script.',
      },
    ],
  },
  {
    id: 'track-applications',
    icon: BookOpen,
    title: 'How to track job applications without losing momentum',
    readTime: '3 min read',
    intro:
      'A job search quickly turns into dozens of open tabs, emails and spreadsheets. Tracking your applications in one place does two things: it stops you from missing follow-ups, and it shows you which sources and approaches actually lead to interviews so you can spend your time where it counts.',
    sections: [
      {
        heading: 'Record the essentials on the day you apply',
        body: 'For every application, log the company, role, location, source (referral, LinkedIn, job board, company site), date applied and a follow-up date about one week later. Paste the job description if you can — later it helps you prepare for the interview and compare what the company asked for against your resume.',
      },
      {
        heading: 'Move each application through clear stages',
        body: 'Use stages such as Saved, Applied, Screening, Interview, Offer and Rejected. Seeing the whole pipeline at a glance tells you whether you are spending too much time applying and not enough on follow-ups or interview prep. Set a next action with a date for anything that is still active.',
      },
      {
        heading: 'Measure your funnel every week',
        body: 'Once a week, check three numbers: how many applications you submitted, your response rate and how many interviews you converted. A low response rate usually points to resume matching or targeting; interviews that do not convert point to interview preparation. Small adjustments — tailoring your resume more carefully or practising mock interviews — compound quickly over a month.',
      },
      {
        heading: 'Follow up politely and once',
        body: 'If you have not heard back a week after applying, send a short, polite follow-up to the recruiter or hiring manager. Mention the role, restate one line about why you fit and ask about the timeline. If there is still no reply, move on and keep your pipeline moving.',
      },
    ],
  },
  {
    id: 'ai-responsibly',
    icon: ShieldCheck,
    title: 'Using AI responsibly in your job search',
    readTime: '3 min read',
    intro:
      'AI tools can speed up resume tailoring, interview practice and application tracking, but they work best as a coach rather than a ghost-writer. Recruiters interview you, not your AI — so every claim on your resume and every answer in an interview must be something you can genuinely explain and defend.',
    sections: [
      {
        heading: 'Use AI to find gaps, not to invent experience',
        body: 'Paste a job description into an analyzer to see which required skills are missing from your resume and which keywords you should add — but only add skills and achievements that are genuinely yours. Fabricating projects or numbers is easy to catch in a technical interview and damages trust.',
      },
      {
        heading: 'Treat scores as feedback, not verdicts',
        body: 'Match scores and mock-interview ratings are heuristics that highlight patterns: too few measurable results, missing keywords or filler-heavy answers. Use them to decide what to improve next, and always sanity-check suggested edits in your own voice before sending an application.',
      },
      {
        heading: 'Protect your data',
        body: 'On CareerSync, your account, applications and profile stay in your browser by default. If you add an optional OpenAI key, it is stored locally and requests go directly from your browser to OpenAI. Never paste confidential information from a current employer, passwords, bank details or identity numbers into any AI tool.',
      },
      {
        heading: 'Keep human follow-ups human',
        body: 'Use AI for structure and practice, then write your outreach messages yourself. A short, specific note about why you want to work at that company — referencing a product, team or problem — stands out far more than a long, generic message.',
      },
    ],
  },
]

export default function GuidesPage() {
  return (
    <PublicShell>
      <p className="text-xs font-semibold uppercase tracking-wider text-indigo-500">Resources</p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink">Career guides</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        Practical, free advice for job seekers in India: how to tailor your resume, prepare for
        virtual and AI mock interviews, organise your applications and use AI tools responsibly.
      </p>

      <nav className="mt-6 flex flex-wrap gap-2" aria-label="Guides">
        {GUIDES.map((g) => (
          <a
            key={g.id}
            href={`#${g.id}`}
            className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-indigo-500/40 hover:text-ink"
          >
            {g.title.split(':')[0].split(' ').slice(0, 4).join(' ')}
          </a>
        ))}
      </nav>

      <div className="mt-10 space-y-8">
        {GUIDES.map((g) => {
          const Icon = g.icon
          return (
            <article
              key={g.id}
              id={g.id}
              className="scroll-mt-24 rounded-2xl border border-line bg-surface p-6 sm:p-8"
            >
              <div className="flex items-center gap-2 text-xs text-muted">
                <span className="grid size-8 place-items-center rounded-lg bg-indigo-500/10 text-indigo-500">
                  <Icon className="size-4" />
                </span>
                <span>{g.readTime}</span>
              </div>
              <h2 className="mt-3 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                {g.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{g.intro}</p>
              {g.sections.map((s) => (
                <section key={s.heading} className="mt-5">
                  <h3 className="text-sm font-semibold text-ink">{s.heading}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.body}</p>
                </section>
              ))}
            </article>
          )
        })}
      </div>

      <div className="mt-10 rounded-2xl border border-line bg-linear-to-br from-indigo-600 to-violet-600 p-7 text-center">
        <h2 className="text-xl font-bold tracking-tight text-white">Put the advice into practice</h2>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-indigo-100">
          Track your applications, analyse job descriptions, build a resume PDF and practise with a
          virtual AI interviewer — free and private by default.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <Link to="/login?mode=signup">
            <Button className="h-10 bg-white px-5 text-indigo-600 hover:bg-indigo-50">
              Create a free account
              <ArrowRight className="size-4" />
            </Button>
          </Link>
          <Link to="/mock-interview">
            <Button variant="ghost" className="h-10 px-5 text-white hover:bg-white/10 hover:text-white">
              Try a mock interview
            </Button>
          </Link>
        </div>
      </div>
    </PublicShell>
  )
}
