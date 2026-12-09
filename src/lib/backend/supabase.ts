import type { Application, ApplicationInput } from '../types'
import { seedApplications } from '../seed-data'
import { getSupabase } from '../supabase'
import type { Backend } from './types'

function sbc() {
  const client = getSupabase()
  if (!client) throw new Error('Supabase is not configured.')
  return client
}

async function requireUserId(): Promise<string> {
  const { data, error } = await sbc().auth.getUser()
  if (error || !data.user) throw new Error('You must be signed in to do that.')
  return data.user.id
}

interface AppRow {
  id: string
  company: string
  role_title: string
  location: string | null
  work_mode: string | null
  source: string | null
  status: string
  priority: string
  salary_min: number | null
  salary_max: number | null
  job_url: string | null
  jd_text: string | null
  notes: string | null
  applied_at: string | null
  next_action_at: string | null
  next_action_note: string | null
  tags: string[] | null
  created_at: string
  updated_at: string
}

function toApp(row: AppRow): Application {
  return {
    id: row.id,
    company: row.company,
    roleTitle: row.role_title,
    location: row.location ?? '',
    workMode: (row.work_mode as Application['workMode']) ?? 'Remote',
    source: row.source ?? 'Other',
    status: row.status as Application['status'],
    priority: row.priority as Application['priority'],
    salaryMin: row.salary_min,
    salaryMax: row.salary_max,
    jobUrl: row.job_url ?? '',
    jdText: row.jd_text ?? '',
    notes: row.notes ?? '',
    appliedAt: row.applied_at,
    nextActionAt: row.next_action_at,
    nextActionNote: row.next_action_note ?? '',
    tags: row.tags ?? [],
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

const FIELD_MAP: [keyof ApplicationInput, string][] = [
  ['company', 'company'],
  ['roleTitle', 'role_title'],
  ['location', 'location'],
  ['workMode', 'work_mode'],
  ['source', 'source'],
  ['status', 'status'],
  ['priority', 'priority'],
  ['salaryMin', 'salary_min'],
  ['salaryMax', 'salary_max'],
  ['jobUrl', 'job_url'],
  ['jdText', 'jd_text'],
  ['notes', 'notes'],
  ['appliedAt', 'applied_at'],
  ['nextActionAt', 'next_action_at'],
  ['nextActionNote', 'next_action_note'],
  ['tags', 'tags'],
]

function toRow(input: Partial<ApplicationInput>): Record<string, unknown> {
  const row: Record<string, unknown> = {}
  for (const [key, col] of FIELD_MAP) {
    if (key in input) {
      const value = input[key]
      row[col] = value === '' ? null : value
    }
  }
  return row
}

export const supabaseBackend: Backend = {
  kind: 'supabase',

  applications: {
    async list() {
      const { data, error } = await sbc()
        .from('applications')
        .select('*')
        .order('created_at', { ascending: false })
      if (error) throw new Error(error.message)
      return ((data ?? []) as AppRow[]).map(toApp)
    },

    async create(input) {
      const userId = await requireUserId()
      const { data, error } = await sbc()
        .from('applications')
        .insert({ ...toRow(input), user_id: userId })
        .select('*')
        .single()
      if (error) throw new Error(error.message)
      return toApp(data as AppRow)
    },

    async update(id, patch) {
      const { data, error } = await sbc()
        .from('applications')
        .update(toRow(patch))
        .eq('id', id)
        .select('*')
        .single()
      if (error) throw new Error(error.message)
      return toApp(data as AppRow)
    },

    async remove(id) {
      const { error } = await sbc().from('applications').delete().eq('id', id)
      if (error) throw new Error(error.message)
    },

    async removeAll() {
      const userId = await requireUserId()
      const { error } = await sbc().from('applications').delete().eq('user_id', userId)
      if (error) throw new Error(error.message)
    },

    async seed() {
      const userId = await requireUserId()
      const rows = seedApplications().map((input) => ({ ...toRow(input), user_id: userId }))
      const { error } = await sbc().from('applications').insert(rows)
      if (error) throw new Error(error.message)
    },
  },

  async getProfile() {
    const userId = await requireUserId()
    const { data, error } = await sbc().from('profiles').select('*').eq('id', userId).maybeSingle()
    if (error) throw new Error(error.message)
    const row = data as
      | { full_name: string | null; headline: string | null; skills: string[] | null; resume_text: string | null }
      | null
    return {
      fullName: row?.full_name ?? '',
      headline: row?.headline ?? '',
      skills: row?.skills ?? [],
      resumeText: row?.resume_text ?? '',
    }
  },

  async saveProfile(profile) {
    const userId = await requireUserId()
    const { error } = await sbc().from('profiles').upsert({
      id: userId,
      full_name: profile.fullName,
      headline: profile.headline,
      skills: profile.skills,
      resume_text: profile.resumeText,
      updated_at: new Date().toISOString(),
    })
    if (error) throw new Error(error.message)
    return profile
  },
}
