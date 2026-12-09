import { useState } from 'react'
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  pointerWithin,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core'
import { Plus } from 'lucide-react'
import { BOARD_STATUSES, STATUS_META } from '../../lib/constants'
import type { Application, Status } from '../../lib/types'
import { cn } from '../../lib/utils'
import { useApplicationActions } from '../../hooks/use-applications'
import { useApplicationDrawer } from '../../providers/application-drawer'
import { useToast } from '../../providers/toast'
import { ApplicationCard } from './application-card'

function DraggableCard({ app, onEdit }: { app: Application; onEdit: (a: Application) => void }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: app.id,
    data: { app },
  })
  return (
    <div
      ref={setNodeRef}
      style={
        transform && !isDragging
          ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
          : undefined
      }
      className={cn('touch-manipulation', isDragging && 'opacity-40')}
    >
      <ApplicationCard
        app={app}
        onClick={() => onEdit(app)}
        dragHandleProps={{ ...listeners, ...attributes }}
      />
    </div>
  )
}

function Column({
  status,
  apps,
  onEdit,
}: {
  status: Status
  apps: Application[]
  onEdit: (a: Application) => void
}) {
  const { setNodeRef, isOver } = useDroppable({ id: status })
  const { openNew } = useApplicationDrawer()
  const meta = STATUS_META[status]

  return (
    <div className="flex w-[286px] shrink-0 flex-col">
      <div className="mb-2.5 flex items-center gap-2 px-1">
        <span className={cn('size-2 rounded-full', meta.dot)} />
        <p className="text-sm font-semibold text-ink">{meta.label}</p>
        <span className="rounded-full bg-surface-2 px-1.5 py-0.5 text-[11px] font-semibold text-muted tnum">
          {apps.length}
        </span>
        <button
          type="button"
          onClick={() => openNew({ status })}
          className="ml-auto rounded-md p-1 text-muted transition-colors hover:bg-surface-2 hover:text-ink"
          aria-label={`Add application to ${meta.label}`}
          title={`Add to ${meta.label}`}
        >
          <Plus className="size-4" />
        </button>
      </div>
      <div
        ref={setNodeRef}
        className={cn(
          'flex min-h-[160px] flex-1 flex-col gap-2.5 rounded-xl border border-transparent p-1.5 transition-colors',
          isOver && 'border-accent/30 bg-accent/5',
        )}
      >
        {apps.map((app) => (
          <DraggableCard key={app.id} app={app} onEdit={onEdit} />
        ))}
        {apps.length === 0 && (
          <div className="grid flex-1 place-items-center rounded-lg border border-dashed border-line py-8 text-xs text-muted/60">
            Drop here
          </div>
        )}
      </div>
    </div>
  )
}

export function KanbanBoard({
  apps,
  onEdit,
}: {
  apps: Application[]
  onEdit: (app: Application) => void
}) {
  const { update } = useApplicationActions()
  const { toast } = useToast()
  const [activeApp, setActiveApp] = useState<Application | null>(null)
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }))

  function handleDragStart(event: DragStartEvent) {
    const app = event.active.data.current?.app as Application | undefined
    setActiveApp(app ?? null)
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveApp(null)
    const app = event.active.data.current?.app as Application | undefined
    const overId = event.over?.id
    if (!app || !overId) return
    const next = overId as Status
    if (!BOARD_STATUSES.includes(next) || next === app.status) return
    update.mutate(
      { id: app.id, patch: { status: next } },
      {
        onSuccess: () => toast(`${app.company} moved to ${STATUS_META[next].label}`, 'success'),
        onError: () => toast('Could not move the application. Try again.', 'error'),
      },
    )
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={pointerWithin}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveApp(null)}
    >
      <div className="-mx-1 flex gap-3 overflow-x-auto px-1 pb-3">
        {BOARD_STATUSES.map((status) => (
          <Column
            key={status}
            status={status}
            apps={apps.filter((a) => a.status === status)}
            onEdit={onEdit}
          />
        ))}
      </div>
      <DragOverlay dropAnimation={null}>
        {activeApp ? (
          <div className="w-[280px]">
            <ApplicationCard app={activeApp} dragging />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}
