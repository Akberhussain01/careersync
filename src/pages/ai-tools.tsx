import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  ChevronRight,
  FileText,
  KeyRound,
  Lightbulb,
  ScanSearch,
  Sparkles,
  UserRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import type { AIAnalysis } from '../lib/types'
import { emptyProfile } from '../lib/types'
import { runAnalysis } from '../lib/ai/openai'
import { verdictFor } from '../lib/ai/heuristics'
import { loadSettings } from '../lib/settings'
import { errMessage } from '../lib/utils'
import { useProfile } from '../hooks/use-profile'
import { useApplicationDrawer } from '../providers/application-drawer'
import { useToast } from '../providers/toast'
import { Button } from '../components/ui/button'
import { Card, CardHeader } from '../components/ui/card'
import { ScoreRing } from '../components/ui/score-ring'
import { ResumeBuilder } from '../components/resume-builder'
import { cn } from '../lib/utils'

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] font-medium uppercase tracking-wider text-muted">{label}</p>
      <p className="mt-0.5 text-sm font-medium text-ink">{value || '—'}</p>
    </div>
  )
}

function SkillGroup({
  title,
  skills,
  tone,
}: {
  title: string
  skills: string[]
  tone: 'matched' | 'missing'
}) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-medium text-muted">
        {title} <span className="tnum">({skills.length})</span>
      </p>
      {skills.length === 0 ? (
        <p className="text-xs text-muted/70">None</p>
      ) : (
        <div className="flex flex-wrap gap-1.5">
          {skills.map((s) => (
            <span
              key={s}
              className={cn(
                'rounded-md px-2 py-0.5 text-[11px] font-medium',
                tone === 'matched'
                  ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                  : 'bg-rose-500/10 text-rose-700 dark:text-rose-400',
              )}
            >
              {s}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export default function AIToolsPage() {
  const { data: profile } = useProfile()
  const { openNew } = useApplicationDrawer()
  const { toast } = useToast()

  const [tab, setTab] = useState<'match' | 'resume'>('match')
  const [jd, setJd] = useState('')
  const [result, setResult] = useState<AIAnalysis | null>(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [usedKey, setUsedKey] = useState(false)

  const apiKey = loadSettings().openaiKey

  useEffect(() => {
    const draft = sessionStorage.getItem('careersync.jd-draft')
    if (draft) {
      setJd(draft)
      sessionStorage.removeItem('careersync.jd-draft')
    }
  }, [])

  async function analyze() {
    if (jd.trim().length < 40) {
      toast('Paste a fuller job description (at least a few sentences)', 'error')
      return
    }
    setAnalyzing(true)
    setUsedKey(Boolean(apiKey))
    try {
      const { analysis } = await runAnalysis(jd, profile ?? emptyProfile, apiKey || undefined)
      setResult(analysis)
      if (analysis.note) toast(analysis.note, 'info')
    } catch (e) {
      toast(errMessage(e), 'error')
    } finally {
      setAnalyzing(false)
    }
  }

  function saveAsApplication() {
    if (!result) return
    const workMode =
      result.workMode === 'Remote' || result.workMode === 'Hybrid' || result.workMode === 'On-site'
        ? result.workMode
        : 'Remote'
    openNew({
      jdText: jd,
      roleTitle: result.roleTitle,
      workMode,
      source: 'Company site',
      tags: result.matchedSkills.slice(0, 3),
    })
  }

  const profileSkillCount = profile?.skills.length ?? 0

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">AI Tools</h1>
        <p className="mt-0.5 text-sm text-muted">
          Score your fit against a job description, or build a recruiter-ready resume.
        </p>
      </div>

      <div className="flex w-fit items-center gap-1 rounded-lg border border-line bg-surface p-1">
        <button
          type="button"
          onClick={() => setTab('match')}
          aria-pressed={tab === 'match'}
          className={cn(
            'inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium transition-colors',
            tab === 'match'
              ? 'bg-surface-2 text-ink shadow-sm'
              : 'text-muted hover:text-ink',
          )}
        >
          <Sparkles className="size-4" />
          Job match
        </button>
        <button
          type="button"
          onClick={() => setTab('resume')}
          aria-pressed={tab === 'resume'}
          className={cn(
            'inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium transition-colors',
            tab === 'resume'
              ? 'bg-surface-2 text-ink shadow-sm'
              : 'text-muted hover:text-ink',
          )}
        >
          <FileText className="size-4" />
          Resume builder
        </button>
      </div>

      {tab === 'resume' ? (
        <ResumeBuilder profile={profile ?? emptyProfile} />
      ) : (
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        {/* Input */}
        <div className="space-y-4">
          <Card>
            <CardHeader
              title="Job description"
              subtitle="Paste the full JD for the sharpest results"
              right={
                <span
                  className={cn(
                    'rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ring-1',
                    apiKey
                      ? 'bg-emerald-500/10 text-emerald-600 ring-emerald-500/25 dark:text-emerald-400'
                      : 'bg-surface-2 text-muted ring-line',
                  )}
                >
                  {apiKey ? 'OpenAI enhanced' : 'Built-in engine'}
                </span>
              }
            />
            <div className="p-5 pt-4">
              <textarea
                value={jd}
                onChange={(e) => setJd(e.target.value)}
                placeholder="Paste the job description here — responsibilities, requirements, nice-to-haves…"
                className="min-h-[300px] w-full resize-y rounded-lg border border-line bg-surface px-3.5 py-3 text-sm leading-relaxed text-ink outline-none transition placeholder:text-muted/60 focus:border-accent focus:ring-2 focus:ring-accent/15"
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-muted tnum">{jd.trim().length} characters</p>
                <Button onClick={analyze} loading={analyzing} disabled={jd.trim().length < 40}>
                  <ScanSearch className="size-4" />
                  Analyze match
                </Button>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-start gap-3">
              <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent">
                <UserRound className="size-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-ink">
                  {profile?.fullName ? `Matching against ${profile.fullName}` : 'Your profile'}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted">
                  {profileSkillCount > 0
                    ? `${profileSkillCount} skills and ${profile?.resumeText ? 'your resume text' : 'no resume text'} are used for matching.`
                    : 'Add your skills and resume in Settings to get accurate match scores.'}
                </p>
              </div>
              <Link
                to="/settings"
                className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-accent hover:underline"
              >
                Edit <ArrowUpRight className="size-3" />
              </Link>
            </div>
            {!apiKey && (
              <div className="mt-3 flex items-start gap-2.5 rounded-lg bg-surface-2 px-3 py-2.5 text-xs leading-relaxed text-muted">
                <KeyRound className="mt-0.5 size-3.5 shrink-0" />
                <span>
                  Using the offline heuristic engine. Add an OpenAI key in{' '}
                  <Link to="/settings" className="text-accent hover:underline">
                    Settings → AI
                  </Link>{' '}
                  for deeper analysis.
                </span>
              </div>
            )}
          </Card>
        </div>

        {/* Results */}
        <div className="space-y-4">
          {!result ? (
            <Card className="grid min-h-full place-items-center border-dashed">
              <div className="px-8 py-16 text-center">
                <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-accent/10 text-accent">
                  <BrainCircuit className="size-7" />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-ink">Your analysis appears here</h3>
                <p className="mx-auto mt-1 max-w-xs text-sm leading-relaxed text-muted">
                  Match score, skill gaps, ATS keywords, tailored suggestions and likely
                  interview questions.
                </p>
                <div className="mx-auto mt-6 grid max-w-xs grid-cols-2 gap-2 text-left text-xs text-muted">
                  {[
                    ['Match score', ScanSearch],
                    ['Skill gaps', FileText],
                    ['Suggestions', Lightbulb],
                    ['Interview prep', Sparkles],
                  ].map(([label, Icon]) => {
                    const I = Icon as typeof ScanSearch
                    return (
                      <div key={label as string} className="flex items-center gap-2 rounded-lg bg-surface-2 px-2.5 py-2">
                        <I className="size-3.5 text-accent" />
                        {label as string}
                      </div>
                    )
                  })}
                </div>
              </div>
            </Card>
          ) : (
            <>
              {/* Score */}
              <Card className="p-5">
                <div className="flex items-center gap-5">
                  <ScoreRing score={result.score} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-lg font-semibold text-ink">{verdictFor(result.score)}</p>
                      <span
                        className={cn(
                          'rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ring-1',
                          result.source === 'openai'
                            ? 'bg-emerald-500/10 text-emerald-600 ring-emerald-500/25 dark:text-emerald-400'
                            : 'bg-surface-2 text-muted ring-line',
                        )}
                      >
                        {result.source === 'openai' ? 'OpenAI' : 'Heuristic'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {result.matchedSkills.length} of{' '}
                      {result.matchedSkills.length + result.missingSkills.length} requested skills
                      matched against your profile.
                    </p>
                    <Button size="sm" className="mt-3" onClick={saveAsApplication}>
                      Save as application
                      <ArrowRight className="size-3.5" />
                    </Button>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-4 border-t border-line pt-4 sm:grid-cols-4">
                  <MetaItem label="Seniority" value={result.seniority} />
                  <MetaItem label="Work mode" value={result.workMode} />
                  <MetaItem label="Salary" value={result.salaryHint} />
                  <MetaItem label="Team" value={result.roleFamily} />
                </div>
              </Card>

              {/* Skills */}
              <Card>
                <CardHeader title="Skill fit" subtitle="Based on your profile and resume" />
                <div className="space-y-4 p-5 pt-4">
                  <SkillGroup title="Matched" skills={result.matchedSkills} tone="matched" />
                  <SkillGroup title="Gaps to address" skills={result.missingSkills} tone="missing" />
                  {result.keywords.length > 0 && (
                    <div>
                      <p className="mb-1.5 text-xs font-medium text-muted">ATS keywords to mirror</p>
                      <div className="flex flex-wrap gap-1.5">
                        {result.keywords.map((k) => (
                          <span
                            key={k}
                            className="rounded-md bg-surface-2 px-2 py-0.5 text-[11px] text-muted"
                          >
                            {k}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </Card>

              {/* Suggestions */}
              <Card>
                <CardHeader title="Tailoring suggestions" subtitle="Actionable next steps" />
                <ol className="p-5 pt-3">
                  {result.suggestions.map((s, i) => (
                    <li key={i} className="flex gap-3 py-2 text-sm leading-relaxed text-ink">
                      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-accent/10 text-[10px] font-bold text-accent tnum">
                        {i + 1}
                      </span>
                      {s}
                    </li>
                  ))}
                </ol>
              </Card>

              {/* Interview questions */}
              <Card>
                <CardHeader
                  title="Likely interview questions"
                  subtitle="Generated from this JD and your level"
                />
                <div className="divide-y divide-line px-5 pb-4 pt-1">
                  {result.interviewQuestions.map((group) => (
                    <details key={group.category} className="group py-3" open={group.category === 'Technical'}>
                      <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-medium text-ink">
                        <ChevronRight className="size-4 text-muted transition-transform group-open:rotate-90" />
                        {group.category}
                        <span className="ml-auto text-[11px] font-normal text-muted tnum">
                          {group.questions.length}
                        </span>
                      </summary>
                      <ul className="mt-2 space-y-2 pl-6">
                        {group.questions.map((q) => (
                          <li key={q} className="text-sm leading-relaxed text-muted">
                            {q}
                          </li>
                        ))}
                      </ul>
                    </details>
                  ))}
                </div>
              </Card>

              {usedKey && (
                <p className="text-center text-[11px] text-muted">
                  Deep analysis via OpenAI · key stored locally in your browser
                </p>
              )}
            </>
          )}
        </div>
      </div>
      )}
    </div>
  )
}
