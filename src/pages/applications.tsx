import { useMemo, useState } from 'react'
import { Columns3, Inbox, List, Plus, SearchX } from 'lucide-react'
import type { Application } from '../lib/types'
import { errMessage } from '../lib/utils'
import { useApplications, useApplicationActions } from '../hooks/use-applications'
import { useApplicationDrawer } from '../providers/application-drawer'
import { useToast } from '../providers/toast'
import { Button } from '../components/ui/button'
import { Card } from '../components/ui/card'
import { Skeleton } from '../components/ui/skeleton'
import { EmptyState } from '../components/ui/empty-state'
import { ConfirmDialog } from '../components/ui/dialog'
import {
  FiltersBar,
  defaultFilters,
  filterAndSort,
  type AppFilters,
} from '../components/applications/filters'
import { ApplicationsTable } from '../components/applications/applications-table'
import { KanbanBoard } from '../components/applications/kanban-board'
import { ApplicationCard } from '../components/applications/application-card'
import { cn } from '../lib/utils'

type View = 'list' | 'board'

export default function ApplicationsPage() {
  const { data: apps = [], isLoading } = useApplications()
  const { remove } = useApplicationActions()
  const { openNew, openEdit } = useApplicationDrawer()
  const { toast } = useToast()

  const [filters, setFilters] = useState<AppFilters>(defaultFilters)
  const [view, setView] = useState<View>('list')
  const [deleting, setDeleting] = useState<Application | null>(null)
  const [searched, setSearched] = useState(false)

  const filtered = useMemo(() => filterAndSort(apps, filters), [apps, filters])
  const hasFilters =
    filters.q !== '' ||
    filters.status !== 'all' ||
    filters.source !== 'all' ||
    filters.workMode !== 'all'

  function confirmDelete() {
    if (!deleting) return
    remove.mutate(deleting.id, {
      onSuccess: () => {
        toast('Application deleted', 'success')
        setDeleting(null)
      },
      onError: (e) => {
        toast(errMessage(e), 'error')
        setDeleting(null)
      },
    })
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink">
            Applications
            <span className="ml-2 rounded-full bg-surface-2 px-2.5 py-0.5 align-middle text-sm font-medium text-muted tnum">
              {apps.length}
            </span>
          </h1>
          <p className="mt-0.5 text-sm text-muted">
            Every role in your pipeline — search, filter and move them forward.
          </p>
        </div>
        <Button onClick={() => openNew()}>
          <Plus className="size-4" />
          New application
        </Button>
      </div>

      <FiltersBar
        filters={filters}
        onChange={(f) => {
          setFilters(f)
          setSearched(true)
        }}
        count={filtered.length}
        right={
          <div className="flex rounded-lg border border-line bg-surface p-0.5">
            <button
              type="button"
              onClick={() => setView('list')}
              className={cn(
                'flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors',
                view === 'list' ? 'bg-surface-2 text-ink shadow-sm' : 'text-muted hover:text-ink',
              )}
              aria-label="List view"
            >
              <List className="size-3.5" />
              <span className="hidden sm:inline">List</span>
            </button>
            <button
              type="button"
              onClick={() => setView('board')}
              className={cn(
                'flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors',
                view === 'board' ? 'bg-surface-2 text-ink shadow-sm' : 'text-muted hover:text-ink',
              )}
              aria-label="Board view"
            >
              <Columns3 className="size-3.5" />
              <span className="hidden sm:inline">Board</span>
            </button>
          </div>
        }
      />

      {isLoading ? (
        <Card className="p-4">
          <div className="space-y-3">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-14" />
            ))}
          </div>
        </Card>
      ) : apps.length === 0 ? (
        <Card>
          <EmptyState
            icon={Inbox}
            title="No applications yet"
            description="Track your first role and CareerSync will start building your pipeline dashboard."
            action={
              <Button onClick={() => openNew()}>
                <Plus className="size-4" />
                Add application
              </Button>
            }
          />
        </Card>
      ) : filtered.length === 0 ? (
        <Card>
          <EmptyState
            icon={SearchX}
            title="No matches"
            description="No applications match the current filters. Try broadening your search."
            action={
              <Button variant="outline" onClick={() => setFilters(defaultFilters)}>
                Clear filters
              </Button>
            }
          />
        </Card>
      ) : view === 'list' ? (
        <>
          <Card className="hidden md:block">
            <ApplicationsTable
              apps={filtered}
              sort={filters.sort}
              onSort={(s) => setFilters({ ...filters, sort: s })}
              onEdit={openEdit}
              onDelete={setDeleting}
            />
          </Card>
          <div className="space-y-2.5 md:hidden">
            {filtered.map((app) => (
              <ApplicationCard key={app.id} app={app} onClick={() => openEdit(app)} />
            ))}
          </div>
        </>
      ) : (
        <KanbanBoard apps={filtered} onEdit={openEdit} />
      )}

      {hasFilters && searched && !isLoading && filtered.length > 0 && (
        <p className="text-xs text-muted">
          Showing {filtered.length} of {apps.length} applications
        </p>
      )}

      <ConfirmDialog
        open={deleting !== null}
        title="Delete application"
        description={
          deleting
            ? `“${deleting.roleTitle}” at ${deleting.company} will be permanently removed. This can't be undone.`
            : ''
        }
        confirmLabel="Delete"
        danger
        loading={remove.isPending}
        onConfirm={confirmDelete}
        onClose={() => setDeleting(null)}
      />
    </div>
  )
}
