import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { differenceInCalendarDays, format, isToday, isTomorrow, parseISO } from 'date-fns'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('')
}

export function money(n: number | null | undefined) {
  if (n == null || Number.isNaN(n)) return '—'
  if (n >= 100000) {
    const lakhs = n / 100000
    return `₹${Number.isInteger(lakhs) ? lakhs : lakhs.toFixed(1)}L`
  }
  return `₹${Math.round(n / 1000)}k`
}

export function salaryRange(min: number | null, max: number | null) {
  if (min != null && max != null) return `${money(min)} – ${money(max)}`
  if (min != null) return `From ${money(min)}`
  if (max != null) return `Up to ${money(max)}`
  return '—'
}

export function fmtDate(iso?: string | null) {
  if (!iso) return '—'
  try {
    return format(parseISO(iso), 'MMM d, yyyy')
  } catch {
    return '—'
  }
}

export interface ActionLabel {
  text: string
  tone: 'overdue' | 'today' | 'soon' | 'later'
}

export function actionLabel(iso?: string | null): ActionLabel | null {
  if (!iso) return null
  let d: Date
  try {
    d = parseISO(iso)
  } catch {
    return null
  }
  if (Number.isNaN(d.getTime())) return null
  if (isToday(d)) return { text: 'Today', tone: 'today' }
  if (isTomorrow(d)) return { text: 'Tomorrow', tone: 'today' }
  const diff = differenceInCalendarDays(d, new Date())
  if (diff < 0) return { text: `${Math.abs(diff)}d overdue`, tone: 'overdue' }
  if (diff <= 7) return { text: `In ${diff}d`, tone: 'soon' }
  return { text: `In ${diff}d`, tone: 'later' }
}

export function errMessage(e: unknown): string {
  if (e instanceof Error) return e.message
  if (typeof e === 'string') return e
  return 'Something went wrong. Please try again.'
}

export function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}

export function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
