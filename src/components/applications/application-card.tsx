import { CalendarClock, GripVertical, MapPin } from 'lucide-react'
import type { Application } from '../../lib/types'
import { actionLabel, cn, salaryRange } from '../../lib/utils'
import { Avatar } from '../ui/avatar'
import { Chip } from '../ui/badge'
import { StatusBadge } from './status-badge'

const TONE: Record<string, string> = {
  overdue: 'text-rose-500',
  today: 'text-amber-600 dark:text-amber-400',
  soon: 'text-sky-600 dark:text-sky-400',
  later: 'text-muted',
}

interface ApplicationCardProps {
  app: Application
  onClick?: () => void
  dragHandleProps?: Record<string, unknown>
  dragging?: boolean
  className?: string
}

export function ApplicationCard({
  app,
  onClick,
  dragHandleProps,
  dragging = false,
  className,
}: ApplicationCardProps) {
  const action = actionLabel(app.nextActionAt)
  return (
    <div
      onClick={onClick}
      className={cn(
        'group relative cursor-pointer rounded-xl border border-line bg-surface p-3.5 shadow-sm transition-all hover:border-accent/40 hover:shadow-md',
        dragging && 'rotate-2 shadow-xl ring-2 ring-accent/30',
        className,
      )}
    >
      <div className="flex items-start gap-2.5">
        <Avatar name={app.company} size="sm" square />
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-medium text-muted">{app.company}</p>
          <p className="mt-0.5 line-clamp-2 text-sm font-semibold leading-snug text-ink">
            {app.roleTitle}
          </p>
        </div>
        {dragHandleProps && (
          <button
            type="button"
            {...dragHandleProps}
            onClick={(e) => e.stopPropagation()}
            className="cursor-grab rounded p-1 text-muted/50 opacity-0 transition hover:bg-surface-2 hover:text-ink active:cursor-grabbing group-hover:opacity-100"
            aria-label="Drag to move"
          >
            <GripVertical className="size-3.5" />
          </button>
        )}
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted">
        {app.location && (
          <span className="inline-flex items-center gap-1">
            <MapPin className="size-3" />
            {app.workMode === 'Remote' ? 'Remote' : app.location}
          </span>
        )}
        {!app.location && app.workMode && (
          <span className="inline-flex items-center gap-1">
            <MapPin className="size-3" />
            {app.workMode}
          </span>
        )}
        <span className="tnum">{salaryRange(app.salaryMin, app.salaryMax)}</span>
      </div>

      {app.tags.length > 0 && (
        <div className="mt-2.5 flex flex-wrap gap-1">
          {app.tags.slice(0, 3).map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
          {app.tags.length > 3 && <Chip>+{app.tags.length - 3}</Chip>}
        </div>
      )}

      <div className="mt-3 flex items-center justify-between gap-2">
        <StatusBadge status={app.status} />
        {action && (
          <span className={cn('inline-flex items-center gap-1 text-[11px] font-medium', TONE[action.tone])}>
            <CalendarClock className="size-3" />
            {action.text}
          </span>
        )}
      </div>
    </div>
  )
}
