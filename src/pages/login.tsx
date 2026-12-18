import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Mic,
  Sparkles,
  User,
} from 'lucide-react'
import { Logo, LogoMark } from '../components/brand'
import { Button } from '../components/ui/button'
import { useAuth } from '../providers/auth'
import { cn, errMessage } from '../lib/utils'

const FEATURES = [
  { icon: Mic, text: 'Virtual AI mock interviews that speak, listen and score you' },
  { icon: Sparkles, text: 'AI match scoring plus a resume builder with PDF export' },
  { icon: CheckCircle2, text: 'Kanban board, pipeline analytics and interview tracking in one place' },
]

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
      <path
        fill="#4285F4"
        d="M23.5 12.27c0-.85-.08-1.66-.22-2.45H12v4.64h6.45a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.1 3.57-5.17 3.57-8.81Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.88-3c-1.08.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.96H1.29v3.1A12 12 0 0 0 12 24Z"
      />
      <path fill="#FBBC05" d="M5.29 14.28a7.2 7.2 0 0 1 0-4.56v-3.1H1.29a12 12 0 0 0 0 10.76l4-3.1Z" />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44A11.97 11.97 0 0 0 12 0 12 12 0 0 0 1.29 6.62l4 3.1C6.23 6.87 8.88 4.76 12 4.76Z"
      />
    </svg>
  )
}

export default function LoginPage() {
  const { user, loading, configured, signIn, signUp, signInWithGoogle, enterDemo } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [mode, setMode] = useState<'signin' | 'signup'>(
    params.get('mode') === 'signup' ? 'signup' : 'signin',
  )
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (!loading && user) navigate('/', { replace: true })
  }, [user, loading, navigate])

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-canvas">
        <LogoMark className="size-10 animate-pulse" />
      </div>
    )
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setNotice('')
    setBusy(true)
    try {
      if (mode === 'signup') {
        const { needsConfirmation } = await signUp(email, password, name)
        if (needsConfirmation) {
          setNotice('Account created. Check your email to confirm before signing in.')
        }
      } else {
        await signIn(email, password)
      }
    } catch (err) {
      setError(errMessage(err))
    } finally {
      setBusy(false)
    }
  }

  async function handleGoogle() {
    setError('')
    try {
      await signInWithGoogle()
    } catch (err) {
      setError(errMessage(err))
    }
  }

  return (
    <div className="grid min-h-screen bg-canvas lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden overflow-hidden bg-[#0b0e16] lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div className="absolute inset-0 bg-grid" />
        <div
          className="absolute -left-32 -top-32 size-[480px] rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #6366f1, transparent 65%)' }}
        />
        <div
          className="absolute -bottom-40 -right-24 size-[520px] rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #8b5cf6, transparent 65%)' }}
        />

        <div className="relative flex items-center gap-2.5">
          <LogoMark />
          <span className="text-[17px] font-bold tracking-tight text-white">
            Career<span className="text-indigo-400">Sync</span>
          </span>
        </div>

        <div className="relative">
          <p className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/70">
            <Sparkles className="size-3.5 text-indigo-400" />
            AI-powered job search
          </p>
          <h1 className="mt-5 max-w-md text-4xl font-bold leading-tight tracking-tight text-white">
            Track every application.
            <br />
            Land the offer.
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/50">
            Built for Indian job seekers. Practise with a virtual AI interviewer, then manage
            applications, interviews, AI match analysis and your resume in one dashboard.
          </p>

          <ul className="mt-8 space-y-3.5">
            {FEATURES.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-white/70">
                <span className="grid size-7 shrink-0 place-items-center rounded-md bg-white/[0.06]">
                  <Icon className="size-3.5 text-indigo-400" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex gap-3">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur">
            <p className="text-2xl font-semibold text-white tnum">42%</p>
            <p className="mt-0.5 text-xs text-white/40">faster to first interview</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur">
            <p className="text-2xl font-semibold text-white tnum">3.2×</p>
            <p className="mt-0.5 text-xs text-white/40">more follow-ups completed</p>
          </div>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <Logo />
          </div>
          <Link
            to="/"
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3.5" />
            Back to home
          </Link>

          <h2 className="text-2xl font-semibold tracking-tight text-ink">
            {mode === 'signin' ? 'Welcome back' : 'Create your account'}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {mode === 'signin'
              ? 'Sign in to continue tracking your pipeline.'
              : 'Start organising your Indian job search in minutes.'}
          </p>

          {!configured && (
            <div className="mt-6 rounded-lg border border-line bg-surface-2/60 p-3.5 text-xs leading-relaxed text-muted">
              <p className="font-semibold text-ink">Free — no setup needed</p>
              <p className="mt-1">
                Create an account to start tracking your applications. This deployment runs
                entirely in your browser, so your account and data stay on this device.
              </p>
            </div>
          )}

          {error && (
            <div className="mt-5 rounded-lg border border-rose-500/25 bg-rose-500/10 p-3 text-xs text-rose-600 dark:text-rose-400">
              {error}
            </div>
          )}
          {notice && (
            <div className="mt-5 rounded-lg border border-emerald-500/25 bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-400">
              {notice}
            </div>
          )}

          <div className="mt-6 grid grid-cols-2 rounded-lg border border-line bg-surface-2 p-1">
            {(['signin', 'signup'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMode(m)
                  setError('')
                  setNotice('')
                }}
                className={cn(
                  'rounded-md py-1.5 text-sm font-medium transition-colors',
                  mode === m ? 'bg-surface text-ink shadow-sm' : 'text-muted hover:text-ink',
                )}
              >
                {m === 'signin' ? 'Sign in' : 'Sign up'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
            {mode === 'signup' && (
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  required
                  className="h-11 w-full rounded-lg border border-line bg-surface pl-9 pr-3 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-accent focus:ring-2 focus:ring-accent/15"
                />
              </div>
            )}
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-11 w-full rounded-lg border border-line bg-surface pl-9 pr-3 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-accent focus:ring-2 focus:ring-accent/15"
              />
            </div>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password (6+ characters)"
                className="h-11 w-full rounded-lg border border-line bg-surface pl-9 pr-10 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-accent focus:ring-2 focus:ring-accent/15"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-muted hover:text-ink"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>

            <Button type="submit" className="h-11 w-full" loading={busy}>
              {mode === 'signin' ? 'Sign in' : 'Create account'}
              <ArrowRight className="size-4" />
            </Button>
          </form>

          {configured && (
            <>
              <div className="my-5 flex items-center gap-3">
                <div className="h-px flex-1 bg-line" />
                <span className="text-[11px] font-medium uppercase tracking-wider text-muted">or</span>
                <div className="h-px flex-1 bg-line" />
              </div>

              <Button variant="outline" className="h-11 w-full" onClick={handleGoogle}>
                <GoogleIcon />
                Continue with Google
              </Button>
            </>
          )}

          <Button
            variant={configured ? 'ghost' : 'primary'}
            className="mt-5 h-11 w-full"
            onClick={enterDemo}
          >
            <Sparkles className="size-4" />
            Explore the demo workspace
          </Button>
          <p className="mt-2 text-center text-[11px] text-muted">
            No account needed — comes with sample data.
          </p>

          <p className="mt-4 text-center text-xs">
            <Link to="/mock-interview" className="font-medium text-indigo-500 hover:underline">
              Try an AI mock interview →
            </Link>
          </p>

          <p className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[11px] text-muted">
            <Link to="/guides" className="transition-colors hover:text-ink">
              Career guides
            </Link>
            <Link to="/privacy" className="transition-colors hover:text-ink">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-ink">
              Terms of Service
            </Link>
          </p>

          {!configured && (
            <p className="mt-8 text-center text-xs text-muted">
              CareerSync · Free to use · Your data stays on your device
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
