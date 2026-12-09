import { Search, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { SOURCE_OPTIONS, WORK_MODE_OPTIONS } from '../../lib/constants'
import type { Application } from '../../lib/types'
import { cn } from '../../lib/utils'
import { Select } from '../ui/input'

export type SortKey = 'newest' | 'oldest' | 'company' | 'salary' | 'next'

export interface AppFilters {
  q: string
  status: string
  source: string
  workMode: string
  sort: SortKey
}

export const defaultFilters: AppFilters = {
  q: '',
  status: 'all',
  source: 'all',
  workMode: 'all',
  sort: 'newest',
}

export const STATUS_FILTER_OPTIONS = [
  { value: 'all', label: 'All statuses' },
  { value: 'active', label: 'In progress' },
  { value: 'saved', label: 'Saved' },
  { value: 'applied', label: 'Applied' },
  { value: 'screening', label: 'Screening' },
  { value: 'interview', label: 'Interview' },
  { value: 'offer', label: 'Offer' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'withdrawn', label: 'Withdrawn' },
]

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'company', label: 'Company A–Z' },
  { value: 'salary', label: 'Highest salary' },
  { value: 'next', label: 'Next action' },
]

export function filterAndSort(apps: Application[], f: AppFilters): Application[] {
  const q = f.q.trim().toLowerCase()
  const result = apps.filter((a) => {
    if (f.status === 'active') {
      if (!['saved', 'applied', 'screening', 'interview'].includes(a.status)) return false
    } else if (f.status !== 'all' && a.status !== f.status) return false

    if (f.source !== 'all' && a.source !== f.source) return false
    if (f.workMode !== 'all' && a.workMode !== f.workMode) return false

    if (q) {
      const haystack = [a.company, a.roleTitle, a.location, a.source, a.notes, a.tags.join(' ')]
        .join(' ')
        .toLowerCase()
      if (!haystack.includes(q)) return false
    }
    return true
  })

  const dateOf = (a: Application) => a.appliedAt ?? a.createdAt.slice(0, 10)
  switch (f.sort) {
    case 'oldest':
      return result.sort((a, b) => dateOf(a).localeCompare(dateOf(b)))
    case 'company':
      return result.sort((a, b) => a.company.localeCompare(b.company))
    case 'salary':
      return result.sort(
        (a, b) =>
          (b.salaryMax ?? b.salaryMin ?? 0) - (a.salaryMax ?? a.salaryMin ?? 0),
      )
    case 'next':
      return result.sort((a, b) => {
        if (!a.nextActionAt && !b.nextActionAt) return 0
        if (!a.nextActionAt) return 1
        if (!b.nextActionAt) return -1
        return a.nextActionAt.localeCompare(b.nextActionAt)
      })
    default:
      return result.sort((a, b) => dateOf(b).localeCompare(dateOf(a)))
  }
}

interface FiltersBarProps {
  filters: AppFilters
  onChange: (f: AppFilters) => void
  count: number
  right?: ReactNode
}

export function FiltersBar({ filters, onChange, count, right }: FiltersBarProps) {
  const dirty =
    filters.q !== '' ||
    filters.status !== 'all' ||
    filters.source !== 'all' ||
    filters.workMode !== 'all' ||
    filters.sort !== 'newest'

  const set = (patch: Partial<AppFilters>) => onChange({ ...filters, ...patch })

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
      <div className="relative flex-1 lg:max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
        <input
          value={filters.q}
          onChange={(e) => set({ q: e.target.value })}
          placeholder="Search company, role, tag…"
          className="h-10 w-full rounded-lg border border-line bg-surface pl-9 pr-3 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-accent focus:ring-2 focus:ring-accent/15"
          aria-label="Search applications"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Select
          value={filters.status}
          onChange={(e) => set({ status: e.target.value })}
          className="w-[150px]"
          aria-label="Filter by status"
        >
          {STATUS_FILTER_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </Select>

        <Select
          value={filters.source}
          onChange={(e) => set({ source: e.target.value })}
          className="w-[150px]"
          aria-label="Filter by source"
        >
          <option value="all">All sources</option>
          {SOURCE_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </Select>

        <Select
          value={filters.workMode}
          onChange={(e) => set({ workMode: e.target.value })}
          className="w-[138px]"
          aria-label="Filter by work mode"
        >
          <option value="all">All modes</option>
          {WORK_MODE_OPTIONS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </Select>

        <Select
          value={filters.sort}
          onChange={(e) => set({ sort: e.target.value as SortKey })}
          className="w-[150px]"
          aria-label="Sort applications"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </Select>

        {dirty && (
          <button
            type="button"
            onClick={() => onChange(defaultFilters)}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-muted transition-colors hover:bg-surface-2 hover:text-ink"
          >
            <X className="size-3.5" />
            Clear
          </button>
        )}
      </div>

      <div className={cn('ml-auto flex items-center gap-3')}>
        <span className="hidden text-xs text-muted sm:block tnum">
          {count} {count === 1 ? 'result' : 'results'}
        </span>
        {right}
      </div>
    </div>
  )
}
