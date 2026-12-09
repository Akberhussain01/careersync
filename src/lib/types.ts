export type Status =
  | 'saved'
  | 'applied'
  | 'screening'
  | 'interview'
  | 'offer'
  | 'rejected'
  | 'withdrawn'

export type WorkMode = 'Remote' | 'Hybrid' | 'On-site'

export type Priority = 'High' | 'Medium' | 'Low'

export interface Application {
  id: string
  company: string
  roleTitle: string
  location: string
  workMode: WorkMode
  source: string
  status: Status
  priority: Priority
  salaryMin: number | null
  salaryMax: number | null
  jobUrl: string
  jdText: string
  notes: string
  appliedAt: string | null
  nextActionAt: string | null
  nextActionNote: string
  tags: string[]
  createdAt: string
  updatedAt: string
}

export type ApplicationInput = Omit<Application, 'id' | 'createdAt' | 'updatedAt'>

export interface Profile {
  fullName: string
  headline: string
  skills: string[]
  resumeText: string
}

export interface AuthUser {
  id: string
  email: string
  name?: string
}

export interface InterviewGroup {
  category: string
  questions: string[]
}

export interface AIAnalysis {
  score: number
  matchedSkills: string[]
  missingSkills: string[]
  keywords: string[]
  seniority: string
  workMode: string
  salaryHint: string
  roleFamily: string
  roleTitle: string
  interviewQuestions: InterviewGroup[]
  suggestions: string[]
  source: 'heuristic' | 'openai'
  note?: string
}

export const emptyProfile: Profile = {
  fullName: '',
  headline: '',
  skills: [],
  resumeText: '',
}

export function blankApplication(): ApplicationInput {
  return {
    company: '',
    roleTitle: '',
    location: '',
    workMode: 'Remote',
    source: 'LinkedIn',
    status: 'applied',
    priority: 'Medium',
    salaryMin: null,
    salaryMax: null,
    jobUrl: '',
    jdText: '',
    notes: '',
    appliedAt: new Date().toISOString().slice(0, 10),
    nextActionAt: null,
    nextActionNote: '',
    tags: [],
  }
}

export function inputFromApplication(app: Application): ApplicationInput {
  const { id: _id, createdAt: _c, updatedAt: _u, ...input } = app
  return input
}
