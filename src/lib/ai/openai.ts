import type { AIAnalysis, Profile } from '../types'
import { analyzeJD } from './heuristics'

const MODEL = 'gpt-4o-mini'

function coerceAnalysis(raw: unknown, fallback: AIAnalysis): AIAnalysis {
  const obj = raw as Record<string, unknown>
  const strArr = (v: unknown, fb: string[]) =>
    Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : fb
  const score = typeof obj?.score === 'number' ? Math.max(0, Math.min(100, Math.round(obj.score))) : fallback.score
  const groups = Array.isArray(obj?.interviewQuestions)
    ? (obj.interviewQuestions as unknown[])
        .map((g) => {
          const group = g as Record<string, unknown>
          const questions = strArr(group?.questions, [])
          return typeof group?.category === 'string' && questions.length
            ? { category: group.category, questions }
            : null
        })
        .filter((g): g is { category: string; questions: string[] } => g !== null)
    : []

  return {
    score,
    matchedSkills: strArr(obj?.matchedSkills, fallback.matchedSkills),
    missingSkills: strArr(obj?.missingSkills, fallback.missingSkills),
    keywords: strArr(obj?.keywords, fallback.keywords),
    seniority: typeof obj?.seniority === 'string' ? obj.seniority : fallback.seniority,
    workMode: typeof obj?.workMode === 'string' ? obj.workMode : fallback.workMode,
    salaryHint: typeof obj?.salaryHint === 'string' ? obj.salaryHint : fallback.salaryHint,
    roleFamily: typeof obj?.roleFamily === 'string' ? obj.roleFamily : fallback.roleFamily,
    roleTitle: typeof obj?.roleTitle === 'string' && obj.roleTitle ? obj.roleTitle : fallback.roleTitle,
    interviewQuestions: groups.length ? groups : fallback.interviewQuestions,
    suggestions: strArr(obj?.suggestions, fallback.suggestions),
    source: 'openai',
  }
}

async function analyzeWithOpenAI(apiKey: string, jd: string, profile: Profile): Promise<AIAnalysis> {
  const fallback = analyzeJD(jd, profile)
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0.2,
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content:
            'You are an expert technical recruiter and resume coach. Analyze the job description against the candidate profile. Return ONLY a JSON object with keys: score (number 0-100), matchedSkills (string[]), missingSkills (string[]), keywords (string[] - ATS keywords from the JD), seniority (string), workMode (string), salaryHint (string), roleFamily (string), roleTitle (string), interviewQuestions (array of {category, questions: string[]} covering technical, role-specific and behavioral), suggestions (string[] - actionable resume advice). Be direct and specific.',
        },
        {
          role: 'user',
          content: JSON.stringify({ jobDescription: jd, candidate: profile }),
        },
      ],
    }),
  })

  if (!res.ok) {
    const body = await res.text().catch(() => '')
    throw new Error(`OpenAI request failed (${res.status})${body ? `: ${body.slice(0, 160)}` : ''}`)
  }

  const data = await res.json()
  const content = data?.choices?.[0]?.message?.content
  if (typeof content !== 'string') throw new Error('OpenAI returned an empty response.')
  return coerceAnalysis(JSON.parse(content), fallback)
}

export async function runAnalysis(
  jd: string,
  profile: Profile,
  apiKey?: string,
): Promise<{ analysis: AIAnalysis; fellBack: boolean }> {
  const heuristic = analyzeJD(jd, profile)
  if (!apiKey) return { analysis: heuristic, fellBack: false }
  try {
    const analysis = await analyzeWithOpenAI(apiKey, jd, profile)
    return { analysis, fellBack: false }
  } catch {
    return {
      analysis: {
        ...heuristic,
        note: 'OpenAI request failed — showing the built-in analysis instead.',
      },
      fellBack: true,
    }
  }
}
