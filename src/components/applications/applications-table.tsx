import { ExternalLink, MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
import type { Application } from '../../lib/types'
import { actionLabel, cn, fmtDate, salaryRange } from '../../lib/utils'
import { Avatar } from '../ui/avatar'
import { Chip } from '../ui/badge'
import { Menu } from '../ui/menu'
import { StatusBadge } from './status-badge'
import type { SortKey } from './filters'

const TONE: Record<string, string> = {
  overdue: 'text-rose-500',
  today: 'text-amber-600 dark:text-amber-400',
  soon: 'text-sky-600 dark:text-sky-400',
  later: 'text-muted',
}

interface ApplicationsTableProps {
  apps: Application[]
  sort: SortKey
  onSort: (s: SortKey) => void
  onEdit: (app: Application) => void
  onDelete: (app: Application) => void
}

function SortHeader({
  label,
  active,
  onClick,
  className,
}: {
  label: string
  active?: boolean
  onClick?: () => void
  className?: string
}) {
  return (
    <th className={cn('px-4 py-3 text-left', className)}>
      {onClick ? (
        <button
          type="button"
          onClick={onClick}
          className={cn(
            'inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider transition-colors',
            active ? 'text-ink' : 'text-muted hover:text-ink',
          )}
        >
          {label}
          <span className={cn('text-[9px]', active ? 'opacity-100' : 'opacity-0')}>▼</span>
        </button>
      ) : (
        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
          {label}
        </span>
      )}
    </th>
  )
}

export function ApplicationsTable({ apps, sort, onSort, onEdit, onDelete }: ApplicationsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[860px] border-collapse">
        <thead>
          <tr className="border-b border-line">
            <SortHeader
              label="Company"
              active={sort === 'company'}
              onClick={() => onSort(sort === 'company' ? 'newest' : 'company')}
            />
            <SortHeader label="Role" />
            <SortHeader label="Status" />
            <SortHeader label="Source" />
            <SortHeader
              label="Salary"
              active={sort === 'salary'}
              onClick={() => onSort(sort === 'salary' ? 'newest' : 'salary')}
            />
            <SortHeader
              label="Applied"
              active={sort === 'newest' || sort === 'oldest'}
              onClick={() => onSort(sort === 'newest' ? 'oldest' : 'newest')}
            />
            <SortHeader label="Next action" />
            <th className="w-12 px-2 py-3" />
          </tr>
        </thead>
        <tbody>
          {apps.map((app) => {
            const action = actionLabel(app.nextActionAt)
            return (
              <tr
                key={app.id}
                onClick={() => onEdit(app)}
                className="group cursor-pointer border-b border-line last:border-0 transition-colors hover:bg-surface-2/50"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <Avatar name={app.company} size="sm" square />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-ink">{app.company}</p>
                      <p className="truncate text-xs text-muted">
                        {app.location || app.workMode}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="max-w-[240px] px-4 py-3">
                  <p className="truncate text-sm text-ink">{app.roleTitle}</p>
                  {app.tags.length > 0 && (
                    <div className="mt-1 flex flex-wrap gap-1">
                      {app.tags.slice(0, 2).map((t) => (
                        <Chip key={t}>{t}</Chip>
                      ))}
                    </div>
                  )}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={app.status} />
                </td>
                <td className="px-4 py-3 text-sm text-muted">{app.source}</td>
                <td className="whitespace-nowrap px-4 py-3 text-sm text-ink tnum">
                  {salaryRange(app.salaryMin, app.salaryMax)}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-sm text-muted tnum">
                  {app.appliedAt ? fmtDate(app.appliedAt) : '—'}
                </td>
                <td className="whitespace-nowrap px-4 py-3">
                  {action ? (
                    <span className={cn('text-xs font-medium', TONE[action.tone])}>
                      {action.text}
                      {app.nextActionNote && (
                        <span className="ml-1.5 hidden font-normal text-muted xl:inline">
                          · {app.nextActionNote}
                        </span>
                      )}
                    </span>
                  ) : (
                    <span className="text-xs text-muted/60">—</span>
                  )}
                </td>
                <td className="px-2 py-3" onClick={(e) => e.stopPropagation()}>
                  <Menu
                    trigger={
                      <button
                        type="button"
                        className="rounded-md p-1.5 text-muted opacity-0 transition hover:bg-surface-2 hover:text-ink group-hover:opacity-100"
                        aria-label="Row actions"
                      >
                        <MoreHorizontal className="size-4" />
                      </button>
                    }
                    items={[
                      {
                        label: 'Edit application',
                        icon: Pencil,
                        onClick: () => onEdit(app),
                      },
                      {
                        label: 'Open job posting',
                        icon: ExternalLink,
                        disabled: !app.jobUrl,
                        onClick: () => app.jobUrl && window.open(app.jobUrl, '_blank', 'noopener'),
                      },
                      {
                        label: 'Delete',
                        icon: Trash2,
                        danger: true,
                        onClick: () => onDelete(app),
                      },
                    ]}
                  />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
