import { useMemo } from 'react'
import { BarChart3, GraduationCap } from 'lucide-react'
import {
  computeKpis,
  skillsDemand,
  sourceBreakdown,
  stageCounts,
  weeklySeries,
  workModeBreakdown,
} from '../lib/analytics'
import { useApplications } from '../hooks/use-applications'
import { Card, CardHeader } from '../components/ui/card'
import { Skeleton } from '../components/ui/skeleton'
import { EmptyState } from '../components/ui/empty-state'
import { Button } from '../components/ui/button'
import { useApplicationDrawer } from '../providers/application-drawer'
import {
  CumulativeAreaChart,
  DonutChart,
  WeeklyBarChart,
} from '../components/charts'
import { STATUS_META } from '../lib/constants'

function Stat({ label, value, sub }: { label: string; value: string | number; sub: string }) {
  return (
    <Card className="p-5">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 text-2xl font-semibold tracking-tight text-ink tnum">{value}</p>
      <p className="mt-0.5 text-xs text-muted">{sub}</p>
    </Card>
  )
}

export default function AnalyticsPage() {
  const { data: apps = [], isLoading } = useApplications()
  const { openNew } = useApplicationDrawer()

  const data = useMemo(() => {
    return {
      kpis: computeKpis(apps),
      weekly: weeklySeries(apps, 12),
      stages: stageCounts(apps),
      sources: sourceBreakdown(apps),
      modes: workModeBreakdown(apps),
      skills: skillsDemand(apps),
    }
  }, [apps])

  if (isLoading) {
    return (
      <div className="space-y-5">
        <Skeleton className="h-9 w-64" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-28" />
          ))}
        </div>
        <Skeleton className="h-80" />
      </div>
    )
  }

  if (apps.length === 0) {
    return (
      <Card>
        <EmptyState
          icon={BarChart3}
          title="No data to analyze yet"
          description="Add applications and your analytics will build up automatically."
          action={<Button onClick={() => openNew()}>Add application</Button>}
        />
      </Card>
    )
  }

  const { kpis, weekly, stages, sources, modes, skills } = data
  const maxSkill = skills.length ? skills[0].count : 0
  const totalReachedInterview = kpis.interviews
  const interviewRate = kpis.applied
    ? Math.round((totalReachedInterview / kpis.applied) * 100)
    : 0
  const bestSource = sources.length ? [...sources].sort((a, b) => b.rate - a.rate)[0] : null

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">Analytics</h1>
        <p className="mt-0.5 text-sm text-muted">
          How your pipeline is performing, and where to focus next.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          label="Response rate"
          value={`${kpis.responseRate}%`}
          sub={`${kpis.applied} submitted applications`}
        />
        <Stat
          label="Interview rate"
          value={`${interviewRate}%`}
          sub={`${kpis.interviews} reached interview stage`}
        />
        <Stat label="Applications this month" value={kpis.thisMonth} sub="Added in the current month" />
        <Stat
          label="Best source"
          value={bestSource ? bestSource.source : '—'}
          sub={bestSource ? `${bestSource.rate}% advance to screening or beyond` : 'No data yet'}
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title="Weekly submissions" subtitle="Last 12 weeks" />
          <div className="px-4 pb-4 pt-2">
            <WeeklyBarChart data={weekly} />
          </div>
        </Card>

        <Card>
          <CardHeader title="Cumulative pipeline" subtitle="Total applications tracked over time" />
          <div className="px-4 pb-4 pt-2">
            <CumulativeAreaChart data={weekly} />
          </div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Source effectiveness */}
        <Card>
          <CardHeader title="Source effectiveness" subtitle="Applications vs. advance rate" />
          <div className="space-y-3.5 p-5 pt-4">
            {sources.slice(0, 6).map((s) => {
              const max = sources[0]?.total || 1
              return (
                <div key={s.source}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-ink">{s.source}</span>
                    <span className="text-muted tnum">
                      {s.total} app{s.total === 1 ? '' : 's'} · {s.rate}% advance
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-surface-2">
                    <div
                      className="h-full rounded-full bg-accent transition-all"
                      style={{ width: `${Math.round((s.total / max) * 100)}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </Card>

        {/* Work mode */}
        <Card>
          <CardHeader title="Work mode mix" subtitle="Where the roles you target sit" />
          <div className="p-5 pt-4">
            <DonutChart
              data={modes.map((m) => ({ name: m.name, value: m.value, color: m.color }))}
              total={modes.reduce((s, m) => s + m.value, 0)}
              centerLabel="applications"
              size={170}
            />
            <div className="mt-4 space-y-2">
              {modes.map((m) => (
                <div key={m.name} className="flex items-center gap-2 text-xs">
                  <span className="size-2 rounded-full" style={{ background: m.color }} />
                  <span className="flex-1 text-muted">{m.name}</span>
                  <span className="font-medium text-ink tnum">{m.value}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Skill demand */}
        <Card>
          <CardHeader
            title="Skill demand in your pipeline"
            subtitle="Most requested skills across JDs you saved"
          />
          <div className="p-5 pt-4">
            {skills.length === 0 ? (
              <div className="flex flex-col items-center py-8 text-center">
                <GraduationCap className="size-6 text-muted/50" />
                <p className="mt-2 max-w-[220px] text-xs leading-relaxed text-muted">
                  Paste job descriptions into applications and the most-requested skills will show
                  up here.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {skills.map((s) => (
                  <div key={s.skill}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="text-ink">{s.skill}</span>
                      <span className="text-muted tnum">{s.count}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-surface-2">
                      <div
                        className="h-full rounded-full bg-linear-to-r from-indigo-500 to-violet-500"
                        style={{ width: `${Math.round((s.count / maxSkill) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Stage breakdown */}
      <Card>
        <CardHeader
          title="Pipeline breakdown"
          subtitle="Current stage of every application — rejected roles still count toward learning"
        />
        <div className="grid gap-3 p-5 pt-4 sm:grid-cols-2 xl:grid-cols-4">
          {stages.map((s) => {
            const max = Math.max(1, ...stages.map((x) => x.count))
            return (
              <div
                key={s.status}
                className="rounded-lg border border-line bg-surface-2/40 p-3.5"
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-muted">
                    <span
                      className="size-2 rounded-full"
                      style={{ background: STATUS_META[s.status].color }}
                    />
                    {s.label}
                  </span>
                  <span className="text-lg font-semibold text-ink tnum">{s.count}</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.round((s.count / max) * 100)}%`,
                      background: STATUS_META[s.status].color,
                    }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
