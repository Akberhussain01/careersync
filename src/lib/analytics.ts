import {
  addDays,
  addWeeks,
  format,
  isAfter,
  parseISO,
  startOfMonth,
  startOfWeek,
  subWeeks,
} from 'date-fns'
import { STATUS_META, STATUS_ORDER } from './constants'
import { extractSkills } from './ai/heuristics'
import { actionLabel, type ActionLabel } from './utils'
import type { Application, Status } from './types'

export interface Kpis {
  total: number
  active: number
  interviews: number
  offers: number
  responseRate: number
  thisMonth: number
  applied: number
}

const ACTIVE: Status[] = ['saved', 'applied', 'screening', 'interview']
const RESPONDED: Status[] = ['screening', 'interview', 'offer', 'rejected']

function appDate(app: Application): Date | null {
  const iso = app.appliedAt ?? app.createdAt
  try {
    const d = parseISO(iso)
    return Number.isNaN(d.getTime()) ? null : d
  } catch {
    return null
  }
}

export function computeKpis(apps: Application[]): Kpis {
  const total = apps.length
  const active = apps.filter((a) => ACTIVE.includes(a.status)).length
  const interviews = apps.filter((a) => a.status === 'interview' || a.status === 'offer').length
  const offers = apps.filter((a) => a.status === 'offer').length
  const applied = apps.filter((a) => a.status !== 'saved')
  const responded = applied.filter((a) => RESPONDED.includes(a.status))
  const responseRate = applied.length ? Math.round((responded.length / applied.length) * 100) : 0
  const monthStart = startOfMonth(new Date())
  const thisMonth = apps.filter((a) => {
    const d = appDate(a)
    return d ? isAfter(d, monthStart) : false
  }).length
  return { total, active, interviews, offers, responseRate, thisMonth, applied: applied.length }
}

export interface WeekPoint {
  label: string
  count: number
  cumulative: number
}

export function weeklySeries(apps: Application[], weeks = 8): WeekPoint[] {
  const now = new Date()
  const firstWeek = startOfWeek(subWeeks(now, weeks - 1), { weekStartsOn: 1 })
  const buckets = Array.from({ length: weeks }, (_, i) => {
    const start = addWeeks(firstWeek, i)
    return { start, end: addDays(start, 7), label: format(start, 'MMM d'), count: 0 }
  })
  for (const app of apps) {
    const d = appDate(app)
    if (!d) continue
    for (const b of buckets) {
      if (d >= b.start && d < b.end) {
        b.count += 1
        break
      }
    }
  }
  let running = 0
  return buckets.map((b) => {
    running += b.count
    return { label: b.label, count: b.count, cumulative: running }
  })
}

export function stageCounts(apps: Application[]) {
  return STATUS_ORDER.map((status) => ({
    status,
    label: STATUS_META[status].label,
    count: apps.filter((a) => a.status === status).length,
    color: STATUS_META[status].color,
  }))
}

export interface SourceRow {
  source: string
  total: number
  advanced: number
  rate: number
}

export function sourceBreakdown(apps: Application[]): SourceRow[] {
  const map = new Map<string, { total: number; advanced: number }>()
  for (const a of apps) {
    const key = a.source || 'Other'
    const row = map.get(key) ?? { total: 0, advanced: 0 }
    row.total += 1
    if (['screening', 'interview', 'offer'].includes(a.status)) row.advanced += 1
    map.set(key, row)
  }
  return [...map.entries()]
    .map(([source, row]) => ({
      source,
      total: row.total,
      advanced: row.advanced,
      rate: row.total ? Math.round((row.advanced / row.total) * 100) : 0,
    }))
    .sort((a, b) => b.total - a.total)
}

export function workModeBreakdown(apps: Application[]) {
  const modes: { name: string; value: number; color: string }[] = []
  const colors: Record<string, string> = {
    Remote: '#6366f1',
    Hybrid: '#10b981',
    'On-site': '#f59e0b',
  }
  for (const mode of ['Remote', 'Hybrid', 'On-site']) {
    const value = apps.filter((a) => a.workMode === mode).length
    if (value > 0) modes.push({ name: mode, value, color: colors[mode] })
  }
  return modes
}

export interface UpcomingAction {
  app: Application
  label: ActionLabel
}

export function upcomingActions(apps: Application[]): UpcomingAction[] {
  return apps
    .filter((a) => a.nextActionAt && !['rejected', 'withdrawn'].includes(a.status))
    .map((app) => ({ app, label: actionLabel(app.nextActionAt) }))
    .filter((x): x is UpcomingAction => x.label !== null)
    .sort((a, b) => (a.app.nextActionAt ?? '').localeCompare(b.app.nextActionAt ?? ''))
}

export function skillsDemand(apps: Application[]) {
  const counts = new Map<string, number>()
  for (const app of apps) {
    for (const { skill } of extractSkills(app.jdText)) {
      counts.set(skill, (counts.get(skill) ?? 0) + 1)
    }
  }
  return [...counts.entries()]
    .map(([skill, count]) => ({ skill, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8)
}

export function recentApplications(apps: Application[], limit = 6) {
  return [...apps]
    .sort((a, b) => (b.updatedAt ?? '').localeCompare(a.updatedAt ?? ''))
    .slice(0, limit)
}
