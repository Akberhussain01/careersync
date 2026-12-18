import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Moon, Sun } from 'lucide-react'
import { Logo } from '../brand'
import { Button } from '../ui/button'
import { useTheme } from '../../providers/theme'

export function PublicShell({ children }: { children: ReactNode }) {
  const { theme, toggle } = useTheme()
  return (
    <div className="min-h-screen bg-canvas">
      <header className="sticky top-0 z-40 border-b border-line bg-surface/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" aria-label="CareerSync home">
            <Logo />
          </Link>
          <nav className="flex items-center gap-4 text-sm text-muted sm:gap-5" aria-label="Main">
            <Link to="/guides" className="transition-colors hover:text-ink">
              Guides
            </Link>
            <Link to="/privacy" className="transition-colors hover:text-ink">
              Privacy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-ink">
              Terms
            </Link>
            <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme">
              {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </Button>
            <Link
              to="/"
              className="hidden items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-ink sm:inline-flex"
            >
              <ArrowLeft className="size-3.5" />
              Home
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">{children}</main>

      <footer className="border-t border-line bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
          <div className="flex flex-col items-center gap-1.5 sm:items-start">
            <Logo />
            <p className="text-xs text-muted">Built for job seekers across India.</p>
          </div>
          <nav className="flex items-center gap-5 text-xs text-muted" aria-label="Footer">
            <Link to="/guides" className="transition-colors hover:text-ink">
              Guides
            </Link>
            <Link to="/privacy" className="transition-colors hover:text-ink">
              Privacy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-ink">
              Terms
            </Link>
            <Link to="/" className="transition-colors hover:text-ink">
              Home
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}
