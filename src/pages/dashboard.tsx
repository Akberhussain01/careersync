import { Link } from 'react-router-dom'
import { useMemo } from 'react'
import {
  ArrowRight,
  Award,
  Briefcase,
  CalendarClock,
  Plus,
  Sparkles,
  Target,
  Video,
} from 'lucide-react'
import {
  computeKpis,
  recentApplications,
  sourceBreakdown,
  stageCounts,
  upcomingActions,
  weeklySeries,
} from '../lib/analytics'
import { actionLabel, cn, fmtDate, greeting } from '../lib/utils'
import { useApplications, useApplicationActions } from '../hooks/use-applications'
import { useApplicationDrawer } from '../providers/application-drawer'
import { useAuth } from '../providers/auth'
import { useToast } from '../providers/toast'
import { Button } from '../components/ui/button'
import { Card, CardHeader } from '../components/ui/card'
import { Avatar } from '../components/ui/avatar'
import { Skeleton } from '../components/ui/skeleton'
import { EmptyState } from '../components/ui/empty-state'
import {
  ApplicationsAreaChart,
  DonutChart,
  Sparkline,
  StageBarChart,
} from '../components/charts'
import { StatusBadge } from '../components/applications/status-badge'
import { CHART_COLORS } from '../lib/constants'

const TONE: Record<string, string> = {
  overdue: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
  today: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  soon: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
  later: 'bg-surface-2 text-muted',
}

function KpiCard({
  label,
  value,
  sub,
  icon: Icon,
  spark,
  color,
}: {
  label: string
  value: number | string
  sub: string
  icon: typeof Briefcase
  spark: { label: string; count: number; cumulative: number }[]
  color: string
}) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted">{label}</p>
        <div
          className="grid size-8 place-items-center rounded-lg"
          style={{ background: `${color}1a`, color }}
        >
          <Icon className="size-4" />
        </div>
      </div>
      <div className="mt-2 flex items-end justify-between gap-2">
        <p className="text-3xl font-semibold tracking-tight text-ink tnum">{value}</p>
        <Sparkline data={spark} color={color} />
      </div>
      <p className="mt-1 text-xs text-muted">{sub}</p>
    </Card>
  )
}

export default function DashboardPage() {
  const { data: apps = [], isLoading } = useApplications()
  const { seed } = useApplicationActions()
  const { openNew, openEdit } = useApplicationDrawer()
  const { user, demo } = useAuth()
  const { toast } = useToast()

  const analytics = useMemo(() => {
    const kpis = computeKpis(apps)
    const weekly = weeklySeries(apps, 8)
    const stages = stageCounts(apps)
    const sources = sourceBreakdown(apps)
    const upcoming = upcomingActions(apps)
    const recent = recentApplications(apps, 5)
    return { kpis, weekly, stages, sources, upcoming, recent }
  }, [apps])

  const { kpis, weekly, stages, sources, upcoming, recent } = analytics
  const firstName = (user?.name || 'there').split(' ')[0]
  const today = fmtDate(new Date().toISOString().slice(0, 10))
  const totalSource = sources.reduce((s, x) => s + x.total, 0)
  const donutData = sources.slice(0, 5).map((s, i) => ({
    name: s.source,
    value: s.total,
    color: CHART_COLORS[i % CHART_COLORS.length],
  }))

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-9 w-64" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <Skeleton className="h-80" />
      </div>
    )
  }

  if (apps.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <p className="text-sm text-muted">{today}</p>
          <h1 className="mt-0.5 text-2xl font-semibold tracking-tight text-ink">
            {greeting()}, {firstName}
          </h1>
        </div>
        <Card>
          <EmptyState
            icon={Briefcase}
            title="Your pipeline is empty"
            description="Add your first application, or load a realistic sample dataset to explore the dashboard."
            action={
              <div className="flex flex-wrap justify-center gap-2">
                <Button onClick={() => openNew()}>
                  <Plus className="size-4" />
                  Add application
                </Button>
                <Button
                  variant="outline"
                  loading={seed.isPending}
                  onClick={() =>
                    seed.mutate(undefined, {
                      onSuccess: () => toast('Sample data loaded', 'success'),
                      onError: () => toast('Could not load sample data', 'error'),
                    })
                  }
                >
                  Load sample data
                </Button>
              </div>
            }
          />
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm text-muted">{today}</p>
          <h1 className="mt-0.5 text-2xl font-semibold tracking-tight text-ink">
            {greeting()}, {firstName}
          </h1>
          {demo && (
            <p className="mt-1 text-xs text-muted">
              You&apos;re in the demo workspace — connect Supabase in{' '}
              <Link to="/settings" className="text-accent hover:underline">
                Settings
              </Link>{' '}
              to use your own account.
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => openNew()}>
            <Plus className="size-4" />
            Add application
          </Button>
          <Link
            to="/ai-tools"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-medium text-accent-ink shadow-sm transition-colors hover:bg-accent/90"
          >
            <Sparkles className="size-4" />
            Analyze a JD
          </Link>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Total applications"
          value={kpis.total}
          sub={`${kpis.thisMonth} added this month`}
          icon={Briefcase}
          spark={weekly}
          color="#6366f1"
        />
        <KpiCard
          label="In progress"
          value={kpis.active}
          sub="Active pipeline right now"
          icon={Target}
          spark={weekly}
          color="#0ea5e9"
        />
        <KpiCard
          label="Interviews"
          value={kpis.interviews}
          sub={`${kpis.offers} offer${kpis.offers === 1 ? '' : 's'} on the table`}
          icon={Video}
          spark={weekly}
          color="#f59e0b"
        />
        <KpiCard
          label="Response rate"
          value={`${kpis.responseRate}%`}
          sub={`Across ${kpis.applied} submitted applications`}
          icon={Award}
          spark={weekly}
          color="#10b981"
        />
      </div>

      {/* Charts row */}
      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader
            title="Applications over time"
            subtitle="Submissions per week, last 8 weeks"
          />
          <div className="px-4 pb-4 pt-2">
            <ApplicationsAreaChart data={weekly} />
          </div>
        </Card>

        <Card>
          <CardHeader title="Pipeline by stage" subtitle="Where every application sits today" />
          <div className="px-4 pb-4 pt-2">
            <StageBarChart data={stages.filter((s) => s.count > 0)} />
            {stages.every((s) => s.count === 0) && (
              <p className="px-4 py-10 text-center text-sm text-muted">No stages to show yet.</p>
            )}
          </div>
        </Card>
      </div>

      {/* Second row */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader title="Where applications come from" subtitle="By source" />
          <div className="px-5 pb-5 pt-3">
            <DonutChart data={donutData} total={totalSource} centerLabel="total" size={180} />
            <div className="mt-4 space-y-2">
              {sources.slice(0, 5).map((s, i) => (
                <div key={s.source} className="flex items-center gap-2 text-xs">
                  <span
                    className="size-2 rounded-full"
                    style={{ background: CHART_COLORS[i % CHART_COLORS.length] }}
                  />
                  <span className="flex-1 text-muted">{s.source}</span>
                  <span className="font-medium text-ink tnum">{s.total}</span>
                  <span className="w-10 text-right text-muted tnum">{s.rate}%</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="Upcoming actions" subtitle="Don't let anything slip" />
          <div className="px-3 pb-3 pt-2">
            {upcoming.length === 0 ? (
              <p className="px-3 py-10 text-center text-sm text-muted">
                Nothing scheduled. Add a next action to an application.
              </p>
            ) : (
              <div className="space-y-0.5">
                {upcoming.slice(0, 6).map(({ app, label }) => (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => openEdit(app)}
                    className="flex w-full items-center gap-3 rounded-lg px-2.5 py-2.5 text-left transition-colors hover:bg-surface-2"
                  >
                    <Avatar name={app.company} size="sm" square />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-ink">{app.company}</p>
                      <p className="truncate text-xs text-muted">
                        {app.nextActionNote || app.roleTitle}
                      </p>
                    </div>
                    <span
                      className={cn(
                        'shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium',
                        TONE[label.tone],
                      )}
                    >
                      {label.text}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </Card>

        <Card>
          <CardHeader title="Momentum" subtitle="Response rate and outcomes" />
          <div className="px-5 pb-5 pt-4">
            <div className="flex items-center gap-4">
              <div
                className="grid size-28 shrink-0 place-items-center rounded-full"
                style={{
                  background: `conic-gradient(#10b981 ${kpis.responseRate * 3.6}deg, var(--surface-2) 0deg)`,
                }}
              >
                <div className="grid size-[88px] place-items-center rounded-full bg-surface">
                  <div className="text-center">
                    <p className="text-xl font-semibold text-ink tnum">{kpis.responseRate}%</p>
                    <p className="text-[10px] text-muted">response rate</p>
                  </div>
                </div>
              </div>
              <div className="space-y-2 text-xs">
                <p className="text-muted">
                  <span className="block text-lg font-semibold text-ink tnum">{kpis.interviews}</span>
                  reached interview
                </p>
                <p className="text-muted">
                  <span className="block text-lg font-semibold text-ink tnum">{kpis.offers}</span>
                  offers received
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between rounded-lg bg-surface-2 px-3 py-2.5 text-xs">
              <span className="text-muted">Best source</span>
              <span className="font-medium text-ink">
                {sources.length
                  ? [...sources].sort((a, b) => b.rate - a.rate)[0].source
                  : '—'}
              </span>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent applications */}
      <Card>
        <CardHeader
          title="Recent applications"
          subtitle="Most recently updated"
          right={
            <Link
              to="/applications"
              className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
            >
              View all <ArrowRight className="size-3.5" />
            </Link>
          }
        />
        <div className="mt-3 divide-y divide-line">
          {recent.map((app) => {
            const action = actionLabel(app.nextActionAt)
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => openEdit(app)}
                className="flex w-full items-center gap-3 px-5 py-3 text-left transition-colors hover:bg-surface-2/60"
              >
                <Avatar name={app.company} size="sm" square />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">
                    {app.roleTitle} <span className="font-normal text-muted">· {app.company}</span>
                  </p>
                  <p className="truncate text-xs text-muted">
                    {app.appliedAt ? `Applied ${fmtDate(app.appliedAt)}` : 'Not applied yet'}
                  </p>
                </div>
                <div className="hidden sm:block">
                  <StatusBadge status={app.status} />
                </div>
                {action && (
                  <span className="hidden items-center gap-1 text-xs text-muted md:inline-flex">
                    <CalendarClock className="size-3.5" />
                    {action.text}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
