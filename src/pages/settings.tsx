import { useEffect, useState, type KeyboardEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Check,
  Database,
  KeyRound,
  LogOut,
  Monitor,
  Moon,
  Palette,
  ShieldCheck,
  Sun,
  Trash2,
  UserRound,
  X,
} from 'lucide-react'
import { emptyProfile } from '../lib/types'
import type { Profile } from '../lib/types'
import { loadSettings, saveSettings } from '../lib/settings'
import { cn, errMessage } from '../lib/utils'
import { useProfile, useSaveProfile } from '../hooks/use-profile'
import { useApplications, useApplicationActions } from '../hooks/use-applications'
import { useAuth } from '../providers/auth'
import { useToast } from '../providers/toast'
import { useTheme } from '../providers/theme'
import { Button } from '../components/ui/button'
import { Card, CardBody, CardHeader } from '../components/ui/card'
import { Field, Input, Textarea } from '../components/ui/input'
import { Avatar } from '../components/ui/avatar'
import { ConfirmDialog } from '../components/ui/dialog'

function SkillsEditor({
  skills,
  onChange,
}: {
  skills: string[]
  onChange: (skills: string[]) => void
}) {
  const [draft, setDraft] = useState('')

  function commit() {
    const parts = draft
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    if (!parts.length) return
    const next = [...skills]
    for (const p of parts) {
      if (!next.some((s) => s.toLowerCase() === p.toLowerCase())) next.push(p)
    }
    onChange(next)
    setDraft('')
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      commit()
    } else if (e.key === 'Backspace' && !draft && skills.length) {
      onChange(skills.slice(0, -1))
    }
  }

  return (
    <div className="flex min-h-10 flex-wrap items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-2 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/15">
      {skills.map((s) => (
        <span
          key={s}
          className="inline-flex items-center gap-1 rounded-md bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent"
        >
          {s}
          <button
            type="button"
            onClick={() => onChange(skills.filter((x) => x !== s))}
            className="rounded-sm opacity-70 transition-opacity hover:opacity-100"
            aria-label={`Remove ${s}`}
          >
            <X className="size-3" />
          </button>
        </span>
      ))}
      <input
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={onKeyDown}
        onBlur={commit}
        placeholder={skills.length ? 'Add skill…' : 'e.g. React, TypeScript, SQL'}
        className="min-w-[120px] flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted/60"
      />
    </div>
  )
}

export default function SettingsPage() {
  const { data: saved } = useProfile()
  const { data: apps = [] } = useApplications()
  const saveProfile = useSaveProfile()
  const { seed, clearAll } = useApplicationActions()
  const { toast } = useToast()
  const { user, demo, signOut, configured } = useAuth()
  const { theme, setTheme } = useTheme()
  const navigate = useNavigate()

  const [form, setForm] = useState<Profile>(emptyProfile)
  const [dirty, setDirty] = useState(false)
  const [apiKey, setApiKey] = useState(() => loadSettings().openaiKey)
  const [keySaved, setKeySaved] = useState(false)
  const [confirmClear, setConfirmClear] = useState(false)

  useEffect(() => {
    if (saved) {
      setForm(saved)
      setDirty(false)
    }
  }, [saved])

  function patch<K extends keyof Profile>(key: K, value: Profile[K]) {
    setForm((f) => ({ ...f, [key]: value }))
    setDirty(true)
  }

  function submitProfile() {
    saveProfile.mutate(form, {
      onSuccess: () => {
        toast('Profile saved', 'success')
        setDirty(false)
      },
      onError: (e) => toast(errMessage(e), 'error'),
    })
  }

  function submitKey() {
    saveSettings({ openaiKey: apiKey.trim() })
    setKeySaved(true)
    toast(apiKey.trim() ? 'OpenAI key saved locally' : 'OpenAI key removed', 'success')
    window.setTimeout(() => setKeySaved(false), 2000)
  }

  const themes: { value: 'light' | 'dark'; label: string; icon: typeof Sun }[] = [
    { value: 'light', label: 'Light', icon: Sun },
    { value: 'dark', label: 'Dark', icon: Moon },
  ]

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">Settings</h1>
        <p className="mt-0.5 text-sm text-muted">
          Your profile powers AI matching — keep it sharp.
        </p>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {/* Profile */}
        <Card className="xl:col-span-2">
          <CardHeader
            title={
              <span className="flex items-center gap-2">
                <UserRound className="size-4 text-accent" /> Profile
              </span>
            }
            subtitle="Used for match scoring, suggestions and interview prep"
            right={
              <Button size="sm" onClick={submitProfile} loading={saveProfile.isPending} disabled={!dirty}>
                Save profile
              </Button>
            }
          />
          <CardBody className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" htmlFor="fullName">
              <Input
                id="fullName"
                value={form.fullName}
                onChange={(e) => patch('fullName', e.target.value)}
                placeholder="Aarav Sharma"
              />
            </Field>
            <Field label="Headline" htmlFor="headline">
              <Input
                id="headline"
                value={form.headline}
                onChange={(e) => patch('headline', e.target.value)}
                placeholder="Senior Frontend Engineer"
              />
            </Field>
            <Field
              label="Skills"
              className="sm:col-span-2"
              hint="Press Enter or comma to add — these are matched against job descriptions"
            >
              <SkillsEditor skills={form.skills} onChange={(s) => patch('skills', s)} />
            </Field>
            <Field
              label="Resume text"
              htmlFor="resume"
              className="sm:col-span-2"
              hint="Paste your resume — used for keyword coverage and ATS matching"
            >
              <Textarea
                id="resume"
                rows={8}
                value={form.resumeText}
                onChange={(e) => patch('resumeText', e.target.value)}
                placeholder="Paste your resume or a strong summary of your experience…"
              />
            </Field>
          </CardBody>
        </Card>

        {/* AI settings */}
        <Card>
          <CardHeader
            title={
              <span className="flex items-center gap-2">
                <KeyRound className="size-4 text-accent" /> AI engine
              </span>
            }
            subtitle="Optional OpenAI key for deeper analysis"
            right={
              <span
                className={cn(
                  'rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ring-1',
                  loadSettings().openaiKey
                    ? 'bg-emerald-500/10 text-emerald-600 ring-emerald-500/25 dark:text-emerald-400'
                    : 'bg-surface-2 text-muted ring-line',
                )}
              >
                {loadSettings().openaiKey ? 'Enabled' : 'Heuristic only'}
              </span>
            }
          />
          <CardBody className="space-y-4">
            <Field
              label="OpenAI API key"
              htmlFor="openaiKey"
              hint="Stored in this browser only. Requests go directly from your browser to OpenAI."
            >
              <Input
                id="openaiKey"
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="sk-…"
                autoComplete="off"
              />
            </Field>
            <div className="flex items-center gap-2">
              <Button size="sm" onClick={submitKey}>
                {keySaved ? <Check className="size-3.5" /> : null}
                Save key
              </Button>
              <span className="flex items-center gap-1 text-[11px] text-muted">
                <ShieldCheck className="size-3.5" />
                Personal use only — keys are never sent to our servers.
              </span>
            </div>
          </CardBody>
        </Card>

        {/* Appearance */}
        <Card>
          <CardHeader
            title={
              <span className="flex items-center gap-2">
                <Palette className="size-4 text-accent" /> Appearance
              </span>
            }
            subtitle="Switch between light and dark"
          />
          <CardBody>
            <div className="grid grid-cols-2 gap-3">
              {themes.map(({ value, label, icon: Icon }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setTheme(value)}
                  className={cn(
                    'group relative rounded-xl border p-3 text-left transition-colors',
                    theme === value
                      ? 'border-accent ring-2 ring-accent/20'
                      : 'border-line hover:border-muted/40',
                  )}
                >
                  <div
                    className={cn(
                      'mb-3 h-16 overflow-hidden rounded-lg border border-black/5',
                      value === 'light' ? 'bg-[#f5f6f8]' : 'bg-[#0a0d14]',
                    )}
                  >
                    <div className="flex h-full">
                      <div className={cn('w-1/4', value === 'light' ? 'bg-[#0b0e16]' : 'bg-[#070a11]')} />
                      <div className="flex-1 space-y-1.5 p-2">
                        <div className={cn('h-2 w-3/4 rounded-full', value === 'light' ? 'bg-[#dfe3ea]' : 'bg-[#232b3b]')} />
                        <div className={cn('h-2 w-1/2 rounded-full', value === 'light' ? 'bg-[#e8ebf1]' : 'bg-[#1c2433]')} />
                        <div className={cn('h-2 w-2/3 rounded-full', value === 'light' ? 'bg-[#e8ebf1]' : 'bg-[#1c2433]')} />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon className="size-4 text-muted" />
                    <span className="text-sm font-medium text-ink">{label}</span>
                    {theme === value && (
                      <span className="ml-auto grid size-5 place-items-center rounded-full bg-accent text-accent-ink">
                        <Check className="size-3" />
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-[11px] text-muted">
              <Monitor className="size-3.5" />
              Follows your system preference by default.
            </p>
          </CardBody>
        </Card>

        {/* Data */}
        <Card>
          <CardHeader
            title={
              <span className="flex items-center gap-2">
                <Database className="size-4 text-accent" /> Data
              </span>
            }
            subtitle={`${apps.length} application${apps.length === 1 ? '' : 's'} in your workspace`}
          />
          <CardBody className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-surface-2/40 p-3.5">
              <div>
                <p className="text-sm font-medium text-ink">Load sample data</p>
                <p className="text-xs text-muted">Add 16 realistic applications to explore the app.</p>
              </div>
              <Button
                size="sm"
                variant="outline"
                loading={seed.isPending}
                onClick={() =>
                  seed.mutate(undefined, {
                    onSuccess: () => toast('Sample data loaded', 'success'),
                    onError: (e) => toast(errMessage(e), 'error'),
                  })
                }
              >
                Load
              </Button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-rose-500/20 bg-rose-500/5 p-3.5">
              <div>
                <p className="text-sm font-medium text-ink">Clear all applications</p>
                <p className="text-xs text-muted">Permanently deletes every application.</p>
              </div>
              <Button
                size="sm"
                variant="danger"
                onClick={() => setConfirmClear(true)}
                disabled={apps.length === 0}
              >
                <Trash2 className="size-3.5" />
                Clear
              </Button>
            </div>
          </CardBody>
        </Card>

        {/* Account */}
        <Card className="xl:col-span-2">
          <CardHeader
            title="Account"
            subtitle={
              demo
                ? 'You are exploring the demo workspace'
                : configured
                  ? 'Connected via Supabase'
                  : 'Free local account — data saved in this browser'
            }
          />
          <CardBody className="flex flex-wrap items-center gap-4">
            <Avatar name={user?.name || user?.email || 'You'} size="lg" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-ink">{user?.name || 'Your account'}</p>
              <p className="truncate text-xs text-muted">{user?.email}</p>
            </div>
            <Button
              variant="outline"
              onClick={async () => {
                await signOut()
                navigate('/login')
              }}
            >
              <LogOut className="size-4" />
              Sign out
            </Button>
          </CardBody>
        </Card>
      </div>

      <ConfirmDialog
        open={confirmClear}
        title="Clear all applications?"
        description={`This permanently deletes all ${apps.length} applications in this workspace. This action cannot be undone.`}
        confirmLabel="Delete everything"
        danger
        loading={clearAll.isPending}
        onConfirm={() =>
          clearAll.mutate(undefined, {
            onSuccess: () => {
              setConfirmClear(false)
              toast('All applications cleared', 'success')
            },
            onError: (e) => {
              setConfirmClear(false)
              toast(errMessage(e), 'error')
            },
          })
        }
        onClose={() => setConfirmClear(false)}
      />
    </div>
  )
}
