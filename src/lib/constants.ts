import type { Priority, Status, WorkMode } from './types'

export interface StatusMeta {
  label: string
  dot: string
  badge: string
  color: string
}

export const STATUS_META: Record<Status, StatusMeta> = {
  saved: {
    label: 'Saved',
    dot: 'bg-slate-400',
    badge: 'bg-slate-500/10 text-slate-600 ring-slate-500/25 dark:text-slate-300',
    color: '#94a3b8',
  },
  applied: {
    label: 'Applied',
    dot: 'bg-sky-500',
    badge: 'bg-sky-500/10 text-sky-700 ring-sky-500/25 dark:text-sky-400',
    color: '#0ea5e9',
  },
  screening: {
    label: 'Screening',
    dot: 'bg-violet-500',
    badge: 'bg-violet-500/10 text-violet-700 ring-violet-500/25 dark:text-violet-400',
    color: '#8b5cf6',
  },
  interview: {
    label: 'Interview',
    dot: 'bg-amber-500',
    badge: 'bg-amber-500/10 text-amber-700 ring-amber-500/25 dark:text-amber-400',
    color: '#f59e0b',
  },
  offer: {
    label: 'Offer',
    dot: 'bg-emerald-500',
    badge: 'bg-emerald-500/10 text-emerald-700 ring-emerald-500/25 dark:text-emerald-400',
    color: '#10b981',
  },
  rejected: {
    label: 'Rejected',
    dot: 'bg-rose-500',
    badge: 'bg-rose-500/10 text-rose-700 ring-rose-500/25 dark:text-rose-400',
    color: '#f43f5e',
  },
  withdrawn: {
    label: 'Withdrawn',
    dot: 'bg-zinc-400',
    badge: 'bg-zinc-500/10 text-zinc-600 ring-zinc-500/25 dark:text-zinc-300',
    color: '#a1a1aa',
  },
}

export const STATUS_ORDER: Status[] = [
  'saved',
  'applied',
  'screening',
  'interview',
  'offer',
  'rejected',
  'withdrawn',
]

export const BOARD_STATUSES: Status[] = [
  'saved',
  'applied',
  'screening',
  'interview',
  'offer',
  'rejected',
]

export const SOURCE_OPTIONS = [
  'LinkedIn',
  'Naukri',
  'Referral',
  'Company site',
  'Recruiter',
  'Job board',
  'Networking',
  'Other',
]

export const WORK_MODE_OPTIONS: WorkMode[] = ['Remote', 'Hybrid', 'On-site']

export const PRIORITY_OPTIONS: Priority[] = ['High', 'Medium', 'Low']

export const PRIORITY_META: Record<Priority, { badge: string; dot: string }> = {
  High: { badge: 'bg-rose-500/10 text-rose-700 ring-rose-500/25 dark:text-rose-400', dot: 'bg-rose-500' },
  Medium: { badge: 'bg-amber-500/10 text-amber-700 ring-amber-500/25 dark:text-amber-400', dot: 'bg-amber-500' },
  Low: { badge: 'bg-slate-500/10 text-slate-600 ring-slate-500/25 dark:text-slate-300', dot: 'bg-slate-400' },
}

export const CHART_COLORS = [
  '#6366f1',
  '#10b981',
  '#f59e0b',
  '#0ea5e9',
  '#f43f5e',
  '#8b5cf6',
  '#14b8a6',
]
