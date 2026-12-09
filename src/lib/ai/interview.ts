export type InterviewRoleId = 'frontend' | 'backend' | 'data' | 'product'

export interface InterviewRole {
  id: InterviewRoleId
  label: string
  blurb: string
}

export interface Interviewer {
  id: 'priya' | 'arjun'
  name: string
  title: string
  image: string
  gender: 'female' | 'male'
  greeting: string
}

export type QuestionCategory = 'Warm-up' | 'Behavioral' | 'Technical' | 'Situational'

export interface InterviewQuestion {
  id: string
  category: QuestionCategory
  prompt: string
  keywords: string[]
}

export interface AnswerScore {
  score: number
  verdict: string
  strengths: string[]
  improvements: string[]
  wordCount: number
  source: 'rubric' | 'openai'
}

export const INTERVIEWERS: Interviewer[] = [
  {
    id: 'priya',
    name: 'Priya Sharma',
    title: 'Senior Engineering Manager',
    image: '/interviewers/priya.jpg',
    gender: 'female',
    greeting:
      "Hi, I'm Priya. Thanks for making the time today — I'll ask six questions and score each answer on clarity, structure and relevance. Speak or type your answers, and take a breath before you start.",
  },
  {
    id: 'arjun',
    name: 'Arjun Mehta',
    title: 'Principal Engineer',
    image: '/interviewers/arjun.jpg',
    gender: 'male',
    greeting:
      "Hello, Arjun here. We'll run through six questions at a natural pace — I score on substance, evidence and how you think, so concrete examples with numbers will help. Ready when you are.",
  },
]

export const INTERVIEW_ROLES: InterviewRole[] = [
  { id: 'frontend', label: 'Frontend Engineer', blurb: 'React, UI performance, design systems' },
  { id: 'backend', label: 'Backend Engineer', blurb: 'APIs, databases, distributed systems' },
  { id: 'data', label: 'Data Analyst', blurb: 'SQL, metrics, experiments, storytelling' },
  { id: 'product', label: 'Product Manager', blurb: 'Prioritisation, metrics, execution' },
]

export const EXPERIENCE_LEVELS = ['Fresher', '1–3 years', '3–6 years', '6+ years'] as const
export type ExperienceLevel = (typeof EXPERIENCE_LEVELS)[number]

const ROLE_QUESTIONS: Record<InterviewRoleId, InterviewQuestion[]> = {
  frontend: [
    {
      id: 'fe-intro',
      category: 'Warm-up',
      prompt: 'Tell me about yourself and the frontend work you are most proud of.',
      keywords: ['react', 'typescript', 'javascript', 'css', 'performance', 'accessibility', 'team'],
    },
    {
      id: 'fe-debug',
      category: 'Technical',
      prompt:
        'A production React page suddenly became slow for users on low-end Android phones. How would you debug and fix it?',
      keywords: ['performance', 'profiling', 'bundle', 'lazy', 'memo', 'network', 'rendering', 'devtools'],
    },
    {
      id: 'fe-system',
      category: 'Technical',
      prompt:
        'How would you design a reusable component library for five product teams with different design requirements?',
      keywords: ['design system', 'tokens', 'storybook', 'accessibility', 'versioning', 'api', 'documentation'],
    },
    {
      id: 'fe-conflict',
      category: 'Behavioral',
      prompt:
        'Tell me about a disagreement with a designer or product manager. How did you resolve it?',
      keywords: ['listened', 'trade-off', 'compromise', 'data', 'user', 'outcome', 'feedback'],
    },
    {
      id: 'fe-state',
      category: 'Technical',
      prompt:
        'When would you reach for Redux or a global store versus local component state? Give a real example.',
      keywords: ['state', 'server state', 'cache', 'context', 'complexity', 'props', 'query'],
    },
    {
      id: 'fe-quality',
      category: 'Situational',
      prompt:
        'Your team keeps shipping regressions in the UI. What would you change in the engineering process?',
      keywords: ['testing', 'ci', 'review', 'monitoring', 'ownership', 'playwright', 'coverage'],
    },
    {
      id: 'fe-why',
      category: 'Warm-up',
      prompt: 'Why do you want this frontend role, and what would you want to learn in the first six months?',
      keywords: ['product', 'craft', 'learn', 'impact', 'users', 'growth', 'team'],
    },
  ],
  backend: [
    {
      id: 'be-intro',
      category: 'Warm-up',
      prompt: 'Walk me through your backend experience and the system you are most proud of building.',
      keywords: ['api', 'database', 'scale', 'latency', 'team', 'production', 'service'],
    },
    {
      id: 'be-design',
      category: 'Technical',
      prompt:
        'Design a URL shortener that handles 10,000 redirects per second. What are the key components?',
      keywords: ['cache', 'database', 'hash', 'load balancer', 'latency', 'partition', 'cdn'],
    },
    {
      id: 'be-scale',
      category: 'Technical',
      prompt:
        'An API that was fast in staging is slow in production. How do you diagnose and improve it?',
      keywords: ['profiling', 'query', 'index', 'n+1', 'cache', 'metrics', 'logs', 'tracing'],
    },
    {
      id: 'be-incident',
      category: 'Behavioral',
      prompt:
        'Describe a production incident you handled. What was your role and what did you learn?',
      keywords: ['on-call', 'rollback', 'monitoring', 'communication', 'postmortem', 'root cause'],
    },
    {
      id: 'be-db',
      category: 'Technical',
      prompt:
        'How would you decide between a relational database and a NoSQL store for a new feature?',
      keywords: ['schema', 'transactions', 'consistency', 'query', 'scale', 'relational', 'trade-off'],
    },
    {
      id: 'be-review',
      category: 'Situational',
      prompt:
        'A teammate keeps merging code that breaks reliability. How would you handle it without damaging the relationship?',
      keywords: ['feedback', 'review', 'tests', 'ownership', 'standards', 'mentoring', 'private'],
    },
    {
      id: 'be-why',
      category: 'Warm-up',
      prompt: 'Why this backend role, and which part of our stack would you deepen first?',
      keywords: ['scale', 'reliability', 'learn', 'impact', 'growth', 'ownership'],
    },
  ],
  data: [
    {
      id: 'da-intro',
      category: 'Warm-up',
      prompt: 'Tell me about your data experience and an analysis that changed a business decision.',
      keywords: ['sql', 'dashboard', 'insight', 'stakeholder', 'metric', 'decision', 'python'],
    },
    {
      id: 'da-drop',
      category: 'Technical',
      prompt:
        'Weekly active users dropped 12% overnight. How would you investigate the cause?',
      keywords: ['segment', 'funnel', 'instrumentation', 'cohort', 'anomaly', 'dashboard', 'hypothesis'],
    },
    {
      id: 'da-sql',
      category: 'Technical',
      prompt:
        'Write the logic for finding the second-highest salary per department. Which SQL concepts would you use?',
      keywords: ['sql', 'window', 'dense_rank', 'partition', 'group by', 'cte', 'join'],
    },
    {
      id: 'da-experiment',
      category: 'Situational',
      prompt:
        'An A/B test shows a 2% lift but is not statistically significant after two weeks. What do you recommend?',
      keywords: ['significance', 'sample', 'power', 'segment', 'guardrail', 'decision', 'risk'],
    },
    {
      id: 'da-stakeholder',
      category: 'Behavioral',
      prompt:
        'Tell me about a time a stakeholder rejected your analysis. How did you respond?',
      keywords: ['listened', 'assumption', 'data quality', 'frame', 'alignment', 'outcome'],
    },
    {
      id: 'da-metric',
      category: 'Technical',
      prompt:
        'How would you define and measure the success of a new onboarding flow?',
      keywords: ['activation', 'funnel', 'retention', 'north star', 'guardrail', 'cohort', 'instrumentation'],
    },
    {
      id: 'da-why',
      category: 'Warm-up',
      prompt: 'Why this data role, and how do you like to work with product and engineering teams?',
      keywords: ['curiosity', 'impact', 'communication', 'collaboration', 'storytelling'],
    },
  ],
  product: [
    {
      id: 'pm-intro',
      category: 'Warm-up',
      prompt: 'Tell me about yourself and a product decision you led end to end.',
      keywords: ['user', 'metric', 'launch', 'team', 'trade-off', 'impact', 'roadmap'],
    },
    {
      id: 'pm-priority',
      category: 'Technical',
      prompt:
        'You have five feature requests and room for one this quarter. How do you prioritise?',
      keywords: ['impact', 'effort', 'reach', 'confidence', 'metric', 'user', 'roadmap', 'rice'],
    },
    {
      id: 'pm-adoption',
      category: 'Technical',
      prompt:
        'A feature launched two months ago has 8% adoption. What would you investigate and do next?',
      keywords: ['funnel', 'research', 'segment', 'onboarding', 'feedback', 'activation', 'retention'],
    },
    {
      id: 'pm-conflict',
      category: 'Behavioral',
      prompt:
        'Tell me about a time engineering disagreed with your product direction. How did you resolve it?',
      keywords: ['trade-off', 'data', 'listen', 'alignment', 'scope', 'outcome', 'trust'],
    },
    {
      id: 'pm-spec',
      category: 'Situational',
      prompt:
        'How would you write a one-page PRD for reducing checkout drop-off? What would it contain?',
      keywords: ['problem', 'metric', 'hypothesis', 'scope', 'success', 'experiment', 'risks'],
    },
    {
      id: 'pm-metric',
      category: 'Technical',
      prompt:
        'Our app ratings slipped from 4.5 to 4.2 in India. How would you approach the problem?',
      keywords: ['segments', 'reviews', 'funnel', 'root cause', 'experiment', 'priority', 'impact'],
    },
    {
      id: 'pm-why',
      category: 'Warm-up',
      prompt: 'Why this product role, and what product bet would you want to own first?',
      keywords: ['users', 'market', 'impact', 'learn', 'vision', 'execution'],
    },
  ],
}

export function questionsFor(roleId: InterviewRoleId): InterviewQuestion[] {
  return ROLE_QUESTIONS[roleId]
}

const FILLERS = /\b(um+|uh+|erm+|basically|actually|you know|sort of|kind of)\b/gi
const STRUCTURE = /\b(led|built|shipped|owned|decided|measured|result|impact|learned|challenge|first|then|finally)\b/gi
const METRICS = /(\d+(\.\d+)?%|\d+\s*(users|ms|seconds|minutes|hours|days|weeks|clients|projects|people|engineers|orders|requests))|₹\s*\d/i

function countWords(text: string) {
  return text.trim() ? text.trim().split(/\s+/).length : 0
}

function lengthBase(words: number) {
  if (words < 12) return 2
  if (words < 30) return 3.5
  if (words < 55) return 5
  if (words < 85) return 6
  if (words <= 180) return 7
  if (words <= 260) return 6.2
  return 5.5
}

export function scoreAnswer(question: InterviewQuestion, answer: string): AnswerScore {
  const text = answer.trim()
  const lower = text.toLowerCase()
  const words = countWords(text)
  const hits = question.keywords.filter((k) => lower.includes(k.toLowerCase()))
  const missing = question.keywords.filter((k) => !hits.includes(k))
  const metrics = METRICS.test(text)
  const structure = (text.match(STRUCTURE) ?? []).length
  const fillers = (text.match(FILLERS) ?? []).length
  const behavioral = question.category === 'Behavioral' || question.category === 'Situational'

  let score = lengthBase(words)
  score += Math.min(hits.length, 3) * 0.75
  if (metrics) score += 0.8
  if (structure >= 2) score += 0.6
  if (behavioral && /star|situation|task|action|result/i.test(lower)) score += 0.3
  score -= Math.min(fillers * 0.12, 0.9)
  score = Math.max(1, Math.min(10, Math.round(score * 10) / 10))

  const verdict =
    score >= 8
      ? 'Strong, interview-ready answer'
      : score >= 6.5
        ? 'Good answer with a little polish needed'
        : score >= 5
          ? 'Solid start — needs more evidence'
          : score >= 3.5
            ? 'Needs more depth and structure'
            : 'Too brief to assess — expand your answer'

  const strengths: string[] = []
  if (hits.length >= 2) strengths.push(`Covered relevant topics: ${hits.slice(0, 4).join(', ')}`)
  if (metrics) strengths.push('Backed your point with concrete numbers or outcomes')
  if (structure >= 2) strengths.push('Clear narrative with actions and results')
  if (words >= 70 && words <= 200) strengths.push('Good answer length — detailed without rambling')
  if (!strengths.length) strengths.push('You engaged directly with the question')

  const improvements: string[] = []
  if (words < 40) improvements.push('Expand to 80–180 words with a specific example')
  if (words > 240) improvements.push('Tighten to the most relevant 2–3 points')
  if (!metrics) improvements.push('Quantify the impact — numbers make answers memorable')
  if (missing.length >= 2 && hits.length < 2)
    improvements.push(`Mention concepts like ${missing.slice(0, 3).join(', ')}`)
  if (behavioral && structure < 2)
    improvements.push('Use a Situation → Task → Action → Result structure')
  if (fillers >= 3) improvements.push('Trim filler words ("um", "basically", "you know") for confidence')

  return {
    score,
    verdict,
    strengths: strengths.slice(0, 3),
    improvements: improvements.slice(0, 3),
    wordCount: words,
    source: 'rubric',
  }
}

interface AIScore {
  score?: unknown
  verdict?: unknown
  strengths?: unknown
  improvements?: unknown
}

export async function scoreAnswerWithAI(
  question: InterviewQuestion,
  answer: string,
  role: string,
  level: string,
  apiKey: string,
): Promise<AnswerScore> {
  const fallback = scoreAnswer(question, answer)
  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        temperature: 0.2,
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content:
              'You are a strict but encouraging technical interview coach. Score the candidate answer from 1 to 10 for clarity, structure, relevance and evidence. Return ONLY JSON: { "score": number, "verdict": string (one sentence), "strengths": string[] (max 3), "improvements": string[] (max 3, specific and actionable) }.',
          },
          {
            role: 'user',
            content: JSON.stringify({ role, level, question: question.prompt, answer }),
          },
        ],
      }),
    })
    if (!res.ok) throw new Error(`OpenAI request failed (${res.status})`)
    const data = await res.json()
    const content = data?.choices?.[0]?.message?.content
    if (typeof content !== 'string') throw new Error('Empty response')
    const parsed = JSON.parse(content) as AIScore
    const score =
      typeof parsed.score === 'number' ? Math.max(1, Math.min(10, Math.round(parsed.score * 10) / 10)) : fallback.score
    const strings = (v: unknown, fb: string[]) =>
      Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string').slice(0, 3) : fb
    return {
      score,
      verdict: typeof parsed.verdict === 'string' && parsed.verdict ? parsed.verdict : fallback.verdict,
      strengths: strings(parsed.strengths, fallback.strengths),
      improvements: strings(parsed.improvements, fallback.improvements),
      wordCount: fallback.wordCount,
      source: 'openai',
    }
  } catch {
    return fallback
  }
}
