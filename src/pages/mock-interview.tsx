import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Mic,
  MicOff,
  Play,
  RefreshCw,
  Sparkles,
  Volume2,
} from 'lucide-react'
import {
  EXPERIENCE_LEVELS,
  INTERVIEWERS,
  INTERVIEW_ROLES,
  questionsFor,
  scoreAnswer,
  scoreAnswerWithAI,
  type AnswerScore,
  type ExperienceLevel,
  type InterviewQuestion,
  type Interviewer,
  type InterviewRole,
  type InterviewRoleId,
} from '../lib/ai/interview'
import { useSpeechRecognition, useSpeechSynthesis } from '../hooks/use-speech'
import { loadSettings } from '../lib/settings'
import { useToast } from '../providers/toast'
import { Badge } from '../components/ui/badge'
import { Button } from '../components/ui/button'
import { Card, CardBody, CardHeader } from '../components/ui/card'
import { Field, Select, Textarea } from '../components/ui/input'
import { ScoreRing } from '../components/ui/score-ring'
import { cn } from '../lib/utils'

interface AnswerRecord {
  question: InterviewQuestion
  answer: string
  score: AnswerScore
}

const TOTAL_QUESTIONS = 6

function scoreTone(score: number) {
  if (score >= 8) return 'bg-emerald-500/10 text-emerald-600 ring-emerald-500/25 dark:text-emerald-400'
  if (score >= 5.5) return 'bg-amber-500/10 text-amber-600 ring-amber-500/25 dark:text-amber-400'
  return 'bg-rose-500/10 text-rose-600 ring-rose-500/25 dark:text-rose-400'
}

function overallVerdict(avg: number) {
  if (avg >= 8) return "You're interview-ready — keep this energy."
  if (avg >= 6.5) return 'Strong performance — polish the weaker answers.'
  if (avg >= 5) return 'Promising — more structure and evidence will lift you.'
  return 'Keep practising — focus on complete, example-driven answers.'
}

function VoiceWave({ tone }: { tone: 'speaking' | 'listening' }) {
  return (
    <div className="flex h-6 items-center gap-1" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className={cn(
            'voice-bar w-1 rounded-full',
            tone === 'speaking' ? 'bg-white/90' : 'bg-rose-400',
          )}
          style={{ height: `${8 + (i % 3) * 6}px`, animationDelay: `${i * 0.12}s` }}
        />
      ))}
    </div>
  )
}

function InterviewerFrame({
  interviewer,
  speaking,
  listening,
  questionNumber,
  category,
}: {
  interviewer: Interviewer
  speaking: boolean
  listening: boolean
  questionNumber: number
  category: string
}) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#0b0e16]">
      <img
        src={interviewer.image}
        alt={interviewer.name}
        className={cn(
          'h-full w-full object-cover object-top transition-transform duration-700',
          speaking && 'interviewer-speaking',
        )}
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-black/35" />

      <div className="absolute left-3 top-3 flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur">
          <span className="size-1.5 animate-pulse rounded-full bg-rose-500" />
          Mock interview
        </span>
      </div>
      <div className="absolute right-3 top-3">
        <span className="rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-medium text-white/90 backdrop-blur tnum">
          Q{questionNumber} of {TOTAL_QUESTIONS}
        </span>
      </div>

      <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold text-white">{interviewer.name}</p>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-emerald-300">
              <span className="size-1 rounded-full bg-emerald-400" /> Online
            </span>
          </div>
          <p className="text-[11px] text-white/60">{interviewer.title}</p>
          <p className="mt-1 text-[11px] font-medium text-white/80">
            {speaking ? 'Speaking…' : listening ? 'Listening to you…' : category}
          </p>
        </div>
        {(speaking || listening) && <VoiceWave tone={speaking ? 'speaking' : 'listening'} />}
      </div>
    </div>
  )
}

export default function MockInterviewPage() {
  const { toast } = useToast()
  const synth = useSpeechSynthesis()
  const rec = useSpeechRecognition()
  const apiKey = loadSettings().openaiKey

  const [phase, setPhase] = useState<'setup' | 'active' | 'summary'>('setup')
  const [interviewerId, setInterviewerId] = useState<Interviewer['id']>('priya')
  const [roleId, setRoleId] = useState<InterviewRoleId>('frontend')
  const [level, setLevel] = useState<ExperienceLevel>('1–3 years')
  const [questions, setQuestions] = useState<InterviewQuestion[]>([])
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState('')
  const [records, setRecords] = useState<AnswerRecord[]>([])
  const [scoring, setScoring] = useState(false)
  const [current, setCurrent] = useState<AnswerScore | null>(null)

  const interviewer = useMemo(
    () => INTERVIEWERS.find((i) => i.id === interviewerId) ?? INTERVIEWERS[0],
    [interviewerId],
  )
  const role: InterviewRole = useMemo(
    () => INTERVIEW_ROLES.find((r) => r.id === roleId) ?? INTERVIEW_ROLES[0],
    [roleId],
  )
  const question = questions[index]
  const answerText = [typed.trim(), rec.transcript.trim()].filter(Boolean).join(' ').trim()
  const average = records.length
    ? Math.round((records.reduce((sum, r) => sum + r.score.score, 0) / records.length) * 10) / 10
    : 0

  function ask(text: string) {
    synth.speak(text, interviewer.gender)
  }

  function start() {
    if (rec.listening) rec.stop()
    rec.reset()
    const picked = questionsFor(roleId).slice(0, TOTAL_QUESTIONS)
    setQuestions(picked)
    setIndex(0)
    setRecords([])
    setCurrent(null)
    setTyped('')
    setPhase('active')
    synth.speak(interviewer.greeting, interviewer.gender, () => {
      synth.speak(picked[0].prompt, interviewer.gender)
    })
  }

  function toggleMic() {
    if (rec.listening) {
      rec.stop()
      return
    }
    synth.cancel()
    rec.start()
  }

  async function submit() {
    if (!question) return
    if (answerText.trim().length < 20) {
      toast('Give a little more detail — aim for a full sentence or two.', 'error')
      return
    }
    if (rec.listening) rec.stop()
    setScoring(true)
    try {
      const scored = apiKey
        ? await scoreAnswerWithAI(question, answerText, role.label, level, apiKey)
        : scoreAnswer(question, answerText)
      setCurrent(scored)
      setRecords((prev) => [...prev, { question, answer: answerText, score: scored }])
      synth.speak(
        `You scored ${scored.score} out of 10. ${scored.improvements[0] ?? scored.verdict}`,
        interviewer.gender,
      )
    } finally {
      setScoring(false)
    }
  }

  function next() {
    if (index + 1 >= questions.length) {
      finish()
      return
    }
    const nextIndex = index + 1
    rec.stop()
    rec.reset()
    setIndex(nextIndex)
    setTyped('')
    setCurrent(null)
    synth.speak(questions[nextIndex].prompt, interviewer.gender)
  }

  function finish() {
    if (rec.listening) rec.stop()
    synth.cancel()
    if (records.length === 0) {
      setPhase('setup')
      toast('Answer at least one question to see your scorecard.', 'info')
      return
    }
    setPhase('summary')
  }

  function restart() {
    synth.cancel()
    rec.stop()
    rec.reset()
    setPhase('setup')
    setTyped('')
    setCurrent(null)
    setRecords([])
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink">Mock interview</h1>
          <p className="mt-0.5 max-w-2xl text-sm text-muted">
            Practise with a virtual interviewer who speaks each question, listens to your answer and
            scores you on clarity, structure and evidence.
          </p>
        </div>
        <Badge className="bg-indigo-500/10 text-indigo-600 ring-indigo-500/20 dark:text-indigo-300">
          <Sparkles className="size-3" />
          {apiKey ? 'OpenAI scoring enabled' : 'Built-in scoring rubric'}
        </Badge>
      </div>

      {phase === 'setup' && (
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <Card>
            <CardHeader
              title="Choose your interviewer"
              subtitle="A realistic AI persona — pick the style that suits your practice"
            />
            <CardBody className="grid gap-4 sm:grid-cols-2">
              {INTERVIEWERS.map((person) => {
                const selected = person.id === interviewerId
                return (
                  <button
                    key={person.id}
                    type="button"
                    onClick={() => setInterviewerId(person.id)}
                    className={cn(
                      'group relative overflow-hidden rounded-xl border text-left transition-all',
                      selected
                        ? 'border-accent ring-2 ring-accent/25'
                        : 'border-line hover:border-muted/40',
                    )}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-2">
                      <img
                        src={person.image}
                        alt={person.name}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/5 to-transparent" />
                      {selected && (
                        <span className="absolute right-2.5 top-2.5 grid size-6 place-items-center rounded-full bg-accent text-accent-ink">
                          <CheckCircle2 className="size-3.5" />
                        </span>
                      )}
                      <div className="absolute inset-x-3 bottom-2.5">
                        <p className="text-sm font-semibold text-white">{person.name}</p>
                        <p className="text-[11px] text-white/65">{person.title}</p>
                      </div>
                    </div>
                    <div className="p-3">
                      <p className="text-xs leading-relaxed text-muted">
                        {person.gender === 'female'
                          ? 'Warm, structured feedback with a focus on communication.'
                          : 'Direct, evidence-first feedback with a focus on depth.'}
                      </p>
                    </div>
                  </button>
                )
              })}
            </CardBody>
          </Card>

          <div className="space-y-5">
            <Card>
              <CardHeader title="Set up the session" subtitle="Role and experience change the questions" />
              <CardBody className="space-y-4">
                <Field label="Role" htmlFor="role">
                  <Select
                    id="role"
                    value={roleId}
                    onChange={(e) => setRoleId(e.target.value as InterviewRoleId)}
                  >
                    {INTERVIEW_ROLES.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.label} — {r.blurb}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field label="Experience level" htmlFor="level">
                  <Select
                    id="level"
                    value={level}
                    onChange={(e) => setLevel(e.target.value as ExperienceLevel)}
                  >
                    {EXPERIENCE_LEVELS.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </Select>
                </Field>

                <div className="rounded-lg border border-line bg-surface-2/60 p-3.5">
                  <div className="flex items-start gap-3">
                    <img
                      src={interviewer.image}
                      alt={interviewer.name}
                      className="size-10 shrink-0 rounded-full object-cover object-top"
                    />
                    <div>
                      <p className="text-xs font-semibold text-ink">{interviewer.name}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        &ldquo;{interviewer.greeting}&rdquo;
                      </p>
                    </div>
                  </div>
                </div>

                <Button className="h-11 w-full" onClick={start}>
                  <Play className="size-4" />
                  Start mock interview
                </Button>
                <p className="text-[11px] leading-relaxed text-muted/80">
                  Questions are spoken aloud by your browser. Live answers use mic speech
                  recognition (Chrome/Edge); you can always type instead.
                  {apiKey
                    ? ' Answers are graded by OpenAI with your saved key.'
                    : ' Answers are graded by the built-in rubric — add an OpenAI key in Settings for deeper feedback.'}
                </p>
              </CardBody>
            </Card>
          </div>
        </div>
      )}

      {phase === 'active' && question && (
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div className="space-y-5">
            <InterviewerFrame
              interviewer={interviewer}
              speaking={synth.speaking}
              listening={rec.listening}
              questionNumber={index + 1}
              category={question.category}
            />

            <Card>
              <CardHeader
                title={`Question ${index + 1}`}
                subtitle={question.category}
                right={
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => ask(question.prompt)}
                    title="Hear the question again"
                  >
                    <Volume2 className="size-3.5" />
                    Hear again
                  </Button>
                }
              />
              <CardBody className="space-y-4">
                <p className="text-base font-medium leading-relaxed text-ink">{question.prompt}</p>

                {!current && (
                  <>
                    <div className="flex flex-wrap items-center gap-3">
                      {rec.supported ? (
                        <button
                          type="button"
                          onClick={toggleMic}
                          className={cn(
                            'grid size-11 place-items-center rounded-full text-white shadow-sm transition-transform hover:scale-105',
                            rec.listening ? 'bg-rose-600' : 'bg-accent',
                          )}
                          aria-label={rec.listening ? 'Stop recording' : 'Start answering with mic'}
                        >
                          {rec.listening ? <MicOff className="size-5" /> : <Mic className="size-5" />}
                        </button>
                      ) : (
                        <div className="grid size-11 place-items-center rounded-full bg-surface-2 text-muted">
                          <MicOff className="size-5" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-ink">
                          {rec.listening ? 'Listening — speak naturally' : 'Answer out loud or type'}
                        </p>
                        <p className="text-[11px] text-muted">
                          {rec.supported
                            ? rec.listening
                              ? 'Tap the mic to stop recording.'
                              : 'Tap the mic, or type below. You can combine both.'
                            : 'Live mic is not supported in this browser — type your answer.'}
                        </p>
                      </div>
                      {rec.listening && (
                        <div className="ml-auto flex items-center gap-2 text-[11px] font-medium text-rose-500">
                          <span className="size-2 animate-pulse rounded-full bg-rose-500" />
                          Recording
                        </div>
                      )}
                    </div>

                    {rec.error && (
                      <p className="rounded-lg bg-rose-500/10 px-3 py-2 text-xs text-rose-600 dark:text-rose-400">
                        {rec.error}
                      </p>
                    )}

                    {rec.transcript && (
                      <div className="rounded-lg border border-indigo-500/20 bg-indigo-500/5 px-3 py-2.5">
                        <p className="text-[10px] font-semibold uppercase tracking-wide text-indigo-500">
                          Live transcript
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-ink">{rec.transcript}</p>
                      </div>
                    )}

                    <Textarea
                      rows={5}
                      value={typed}
                      onChange={(e) => setTyped(e.target.value)}
                      placeholder="Type your answer here, or speak it with the mic…"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs text-muted tnum">{answerText.length} characters</p>
                      <Button onClick={submit} loading={scoring} disabled={scoring}>
                        Submit answer
                        <ArrowRight className="size-4" />
                      </Button>
                    </div>
                  </>
                )}

                {current && (
                  <div className="space-y-4 animate-fade-in">
                    <div className="flex flex-wrap items-center gap-3 rounded-lg border border-line bg-surface-2/50 p-3">
                      <span
                        className={cn(
                          'rounded-full px-2.5 py-1 text-xs font-semibold ring-1 tnum',
                          scoreTone(current.score),
                        )}
                      >
                        {current.score} / 10
                      </span>
                      <p className="text-sm font-medium text-ink">{current.verdict}</p>
                      <span className="ml-auto text-[10px] font-medium uppercase tracking-wide text-muted">
                        {current.source === 'openai' ? 'AI graded' : 'Rubric graded'} ·{' '}
                        {current.wordCount} words
                      </span>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3">
                        <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="size-3.5" /> What worked
                        </p>
                        <ul className="mt-2 space-y-1.5">
                          {current.strengths.map((s) => (
                            <li key={s} className="text-xs leading-relaxed text-muted">
                              • {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3">
                        <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
                          <Lightbulb className="size-3.5" /> Make it stronger
                        </p>
                        <ul className="mt-2 space-y-1.5">
                          {current.improvements.map((s) => (
                            <li key={s} className="text-xs leading-relaxed text-muted">
                              • {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <Button onClick={next}>
                        {index + 1 >= questions.length ? 'See my scorecard' : 'Next question'}
                        <ArrowRight className="size-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </CardBody>
            </Card>
          </div>

          <div className="space-y-5">
            <Card>
              <CardHeader
                title="Live scorecard"
                subtitle={`${records.length} of ${questions.length} answers scored`}
                right={
                  <Button size="sm" variant="ghost" onClick={finish}>
                    End
                  </Button>
                }
              />
              <CardBody className="space-y-4">
                <div className="flex items-center gap-4">
                  <ScoreRing score={Math.round(average * 10)} size={92} label="score" />
                  <div>
                    <p className="text-sm font-medium text-ink">
                      {records.length ? `${average.toFixed(1)} / 10 average` : 'No answers yet'}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">
                      {overallVerdict(average)}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 border-t border-line pt-4">
                  {questions.map((q, i) => {
                    const record = records.find((r) => r.question.id === q.id)
                    const active = i === index && !record
                    return (
                      <div
                        key={q.id}
                        className={cn(
                          'flex items-center gap-2.5 rounded-lg px-2 py-1.5',
                          active && 'bg-accent/5 ring-1 ring-accent/20',
                        )}
                      >
                        <span
                          className={cn(
                            'grid size-5 shrink-0 place-items-center rounded-full text-[10px] font-bold tnum',
                            record
                              ? 'bg-surface-2 text-ink'
                              : active
                                ? 'bg-accent text-accent-ink'
                                : 'bg-surface-2 text-muted',
                          )}
                        >
                          {i + 1}
                        </span>
                        <p className="line-clamp-1 min-w-0 flex-1 text-xs text-muted">
                          {q.prompt}
                        </p>
                        {record ? (
                          <span
                            className={cn(
                              'rounded-full px-1.5 py-0.5 text-[10px] font-semibold tnum',
                              scoreTone(record.score.score),
                            )}
                          >
                            {record.score.score}
                          </span>
                        ) : (
                          <span className="text-[10px] text-muted/60">{active ? 'Now' : '—'}</span>
                        )}
                      </div>
                    )
                  })}
                </div>
              </CardBody>
            </Card>

            <Card className="p-4">
              <div className="flex items-start gap-2.5">
                <Sparkles className="mt-0.5 size-4 shrink-0 text-accent" />
                <div>
                  <p className="text-sm font-medium text-ink">Answer like this</p>
                  <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-muted">
                    <li>• Open with your conclusion, then give the example.</li>
                    <li>• Use Situation → Task → Action → Result.</li>
                    <li>• Add one number: %, users, time saved, team size.</li>
                    <li>• Aim for 80–180 words per answer.</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}

      {phase === 'summary' && (
        <div className="space-y-5">
          <Card>
            <CardBody className="flex flex-col items-center gap-5 py-8 text-center sm:flex-row sm:text-left">
              <div className="relative shrink-0">
                <img
                  src={interviewer.image}
                  alt={interviewer.name}
                  className="size-24 rounded-2xl object-cover object-top ring-2 ring-line"
                />
                <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
                  Complete
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-500">
                  {role.label} · {level}
                </p>
                <h2 className="mt-1 text-xl font-semibold tracking-tight text-ink">
                  Interview complete — here is your scorecard
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {interviewer.name} scored {records.length} answers. {overallVerdict(average)}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <Button onClick={start}>
                    <RefreshCw className="size-4" />
                    Practise again
                  </Button>
                  <Button variant="outline" onClick={restart}>
                    Change setup
                  </Button>
                  <Link to="/">
                    <Button variant="ghost">Back to dashboard</Button>
                  </Link>
                </div>
              </div>
              <div className="shrink-0">
                <ScoreRing score={Math.round(average * 10)} size={120} label="avg score" />
                <p className="mt-2 text-center text-sm font-semibold text-ink tnum">
                  {average.toFixed(1)} / 10
                </p>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Answer breakdown" subtitle="Per-question score and feedback" />
            <CardBody className="space-y-4">
              {records.map((record, i) => (
                <div key={record.question.id} className="rounded-xl border border-line p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-muted tnum">
                        Question {i + 1} · {record.question.category}
                      </p>
                      <p className="mt-1 text-sm font-medium leading-relaxed text-ink">
                        {record.question.prompt}
                      </p>
                    </div>
                    <span
                      className={cn(
                        'shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 tnum',
                        scoreTone(record.score.score),
                      )}
                    >
                      {record.score.score} / 10
                    </span>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-2">
                    <div
                      className={cn(
                        'h-full rounded-full',
                        record.score.score >= 8
                          ? 'bg-emerald-500'
                          : record.score.score >= 5.5
                            ? 'bg-amber-500'
                            : 'bg-rose-500',
                      )}
                      style={{ width: `${record.score.score * 10}%` }}
                    />
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted">
                    <span className="font-medium text-ink">Coach note:</span>{' '}
                    {record.score.improvements[0] ?? record.score.verdict}
                  </p>
                </div>
              ))}
            </CardBody>
          </Card>
        </div>
      )}
    </div>
  )
}
