import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { blankApplication, emptyProfile, inputFromApplication } from '../../lib/types'
import type { AIAnalysis, Application, ApplicationInput } from '../../lib/types'
import {
  PRIORITY_OPTIONS,
  SOURCE_OPTIONS,
  STATUS_META,
  STATUS_ORDER,
  WORK_MODE_OPTIONS,
} from '../../lib/constants'
import { cn, errMessage } from '../../lib/utils'
import { loadSettings } from '../../lib/settings'
import { runAnalysis } from '../../lib/ai/openai'
import { useApplicationActions } from '../../hooks/use-applications'
import { useProfile } from '../../hooks/use-profile'
import { useToast } from '../../providers/toast'
import { Button } from '../ui/button'
import { Drawer } from '../ui/dialog'
import { Field, Input, Select, Textarea } from '../ui/input'
import { StatusBadge } from './status-badge'

interface ApplicationDrawerProps {
  open: boolean
  app?: Application
  prefill?: Partial<ApplicationInput>
  onClose: () => void
}

export function ApplicationDrawer({ open, app, prefill, onClose }: ApplicationDrawerProps) {
  const { create, update } = useApplicationActions()
  const { data: profile } = useProfile()
  const { toast } = useToast()
  const navigate = useNavigate()

  const [form, setForm] = useState<ApplicationInput>(blankApplication)
  const [tagsText, setTagsText] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [match, setMatch] = useState<AIAnalysis | null>(null)
  const [analyzing, setAnalyzing] = useState(false)

  useEffect(() => {
    if (!open) return
    if (app) {
      setForm(inputFromApplication(app))
      setTagsText(app.tags.join(', '))
    } else {
      setForm({ ...blankApplication(), ...prefill })
      setTagsText((prefill?.tags ?? []).join(', '))
    }
    setErrors({})
    setMatch(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, app?.id])

  const set = <K extends keyof ApplicationInput>(key: K, value: ApplicationInput[K]) =>
    setForm((f) => ({ ...f, [key]: value }))

  const busy = create.isPending || update.isPending

  function save() {
    const nextErrors: Record<string, string> = {}
    if (!form.company.trim()) nextErrors.company = 'Company is required'
    if (!form.roleTitle.trim()) nextErrors.roleTitle = 'Role title is required'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    const payload: ApplicationInput = {
      ...form,
      company: form.company.trim(),
      roleTitle: form.roleTitle.trim(),
      tags: tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      salaryMin: form.salaryMin ?? null,
      salaryMax: form.salaryMax ?? null,
    }

    if (app) {
      update.mutate(
        { id: app.id, patch: payload },
        {
          onSuccess: () => {
            toast('Application updated', 'success')
            onClose()
          },
          onError: (e) => toast(errMessage(e), 'error'),
        },
      )
    } else {
      create.mutate(payload, {
        onSuccess: () => {
          toast('Application added', 'success')
          onClose()
        },
        onError: (e) => toast(errMessage(e), 'error'),
      })
    }
  }

  async function runMatch() {
    if (form.jdText.trim().length < 40) {
      toast('Paste a fuller job description first', 'error')
      return
    }
    setAnalyzing(true)
    try {
      const { analysis } = await runAnalysis(
        form.jdText,
        profile ?? emptyProfile,
        loadSettings().openaiKey || undefined,
      )
      setMatch(analysis)
      if (analysis.note) toast(analysis.note, 'info')
    } catch (e) {
      toast(errMessage(e), 'error')
    } finally {
      setAnalyzing(false)
    }
  }

  function openFullAnalyzer() {
    sessionStorage.setItem('careersync.jd-draft', form.jdText)
    onClose()
    navigate('/ai-tools')
  }

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={app ? app.roleTitle : 'New application'}
      subtitle={
        app ? (
          <span className="flex items-center gap-2">
            {app.company}
            <StatusBadge status={app.status} />
          </span>
        ) : (
          'Track a role you saved or applied to'
        )
      }
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={busy}>
            Cancel
          </Button>
          <Button onClick={save} loading={busy}>
            {app ? 'Save changes' : 'Add application'}
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Company *" htmlFor="company" error={errors.company}>
          <Input
            id="company"
            value={form.company}
            onChange={(e) => set('company', e.target.value)}
            placeholder="e.g. Stripe"
          />
        </Field>

        <Field label="Role title *" htmlFor="roleTitle" error={errors.roleTitle}>
          <Input
            id="roleTitle"
            value={form.roleTitle}
            onChange={(e) => set('roleTitle', e.target.value)}
            placeholder="e.g. Senior Frontend Engineer"
          />
        </Field>

        <Field label="Location" htmlFor="location">
          <Input
            id="location"
            value={form.location}
            onChange={(e) => set('location', e.target.value)}
            placeholder="e.g. Bengaluru, Karnataka"
          />
        </Field>

        <Field label="Work mode" htmlFor="workMode">
          <Select
            id="workMode"
            value={form.workMode}
            onChange={(e) => set('workMode', e.target.value as ApplicationInput['workMode'])}
          >
            {WORK_MODE_OPTIONS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Source" htmlFor="source">
          <Select
            id="source"
            value={form.source}
            onChange={(e) => set('source', e.target.value)}
          >
            {SOURCE_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Priority" htmlFor="priority">
          <Select
            id="priority"
            value={form.priority}
            onChange={(e) => set('priority', e.target.value as ApplicationInput['priority'])}
          >
            {PRIORITY_OPTIONS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Status" htmlFor="status">
          <Select
            id="status"
            value={form.status}
            onChange={(e) => set('status', e.target.value as ApplicationInput['status'])}
          >
            {STATUS_ORDER.map((s) => (
              <option key={s} value={s}>
                {STATUS_META[s].label}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Applied on" htmlFor="appliedAt" hint="Leave empty if not applied yet">
          <Input
            id="appliedAt"
            type="date"
            value={form.appliedAt ?? ''}
            onChange={(e) => set('appliedAt', e.target.value || null)}
          />
        </Field>

        <Field label="Salary min (₹/yr)" htmlFor="salaryMin">
          <Input
            id="salaryMin"
            type="number"
            min={0}
            step={100000}
            value={form.salaryMin ?? ''}
            onChange={(e) => set('salaryMin', e.target.value ? Number(e.target.value) : null)}
            placeholder="2400000"
          />
        </Field>

        <Field label="Salary max (₹/yr)" htmlFor="salaryMax">
          <Input
            id="salaryMax"
            type="number"
            min={0}
            step={100000}
            value={form.salaryMax ?? ''}
            onChange={(e) => set('salaryMax', e.target.value ? Number(e.target.value) : null)}
            placeholder="3600000"
          />
        </Field>

        <Field label="Job posting URL" htmlFor="jobUrl" className="sm:col-span-2">
          <Input
            id="jobUrl"
            type="url"
            value={form.jobUrl}
            onChange={(e) => set('jobUrl', e.target.value)}
            placeholder="https://…"
          />
        </Field>

        <Field label="Next action date" htmlFor="nextActionAt">
          <Input
            id="nextActionAt"
            type="date"
            value={form.nextActionAt ?? ''}
            onChange={(e) => set('nextActionAt', e.target.value || null)}
          />
        </Field>

        <Field label="Next action" htmlFor="nextActionNote">
          <Input
            id="nextActionNote"
            value={form.nextActionNote}
            onChange={(e) => set('nextActionNote', e.target.value)}
            placeholder="e.g. Follow up with recruiter"
          />
        </Field>

        <Field
          label="Tags"
          htmlFor="tags"
          hint="Comma separated — e.g. React, Fintech, Remote"
          className="sm:col-span-2"
        >
          <Input
            id="tags"
            value={tagsText}
            onChange={(e) => setTagsText(e.target.value)}
            placeholder="React, TypeScript, Fintech"
          />
        </Field>

        <Field
          label="Job description"
          htmlFor="jdText"
          hint="Paste the JD to unlock match scoring and interview prep"
          className="sm:col-span-2"
        >
          <Textarea
            id="jdText"
            rows={5}
            value={form.jdText}
            onChange={(e) => set('jdText', e.target.value)}
            placeholder="Paste the full job description here…"
          />
        </Field>

        <Field label="Notes" htmlFor="notes" className="sm:col-span-2">
          <Textarea
            id="notes"
            rows={3}
            value={form.notes}
            onChange={(e) => set('notes', e.target.value)}
            placeholder="Recruiter names, interview feedback, reminders…"
          />
        </Field>
      </div>

      {form.jdText.trim().length >= 40 && (
        <div className="mt-5 rounded-xl border border-line bg-surface-2/60 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Sparkles className="size-4 text-accent" />
              AI match
            </div>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="outline" onClick={openFullAnalyzer}>
                Full analysis
                <ArrowUpRight className="size-3.5" />
              </Button>
              <Button size="sm" onClick={runMatch} loading={analyzing}>
                {match ? 'Re-run match' : 'Run match'}
              </Button>
            </div>
          </div>

          {match ? (
            <div className="mt-3 space-y-2.5">
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    'grid size-11 place-items-center rounded-lg text-base font-bold tnum',
                    match.score >= 70
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                      : match.score >= 45
                        ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                        : 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
                  )}
                >
                  {match.score}
                </span>
                <div className="text-xs text-muted">
                  <p className="font-medium text-ink">
                    {match.matchedSkills.length} matched · {match.missingSkills.length} gaps
                  </p>
                  <p>Against your profile skills</p>
                </div>
              </div>
              {match.missingSkills.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {match.missingSkills.slice(0, 6).map((s) => (
                    <span
                      key={s}
                      className="rounded-md bg-rose-500/10 px-2 py-0.5 text-[11px] font-medium text-rose-600 dark:text-rose-400"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <p className="mt-2 text-xs leading-relaxed text-muted">
              Compare this JD against your skills and resume to see matched skills, gaps and
              suggested next steps.
            </p>
          )}
        </div>
      )}
    </Drawer>
  )
}
