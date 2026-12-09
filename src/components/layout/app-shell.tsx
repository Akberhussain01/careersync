import { useState, type ReactNode } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  Briefcase,
  LayoutDashboard,
  LogOut,
  Menu as MenuIcon,
  Mic,
  Moon,
  Plus,
  Settings,
  Sparkles,
  Sun,
  TrendingUp,
  X,
} from 'lucide-react'
import { cn } from '../../lib/utils'
import { LogoMark } from '../brand'
import { Avatar } from '../ui/avatar'
import { Menu } from '../ui/menu'
import { Button } from '../ui/button'
import { useAuth } from '../../providers/auth'
import { useTheme } from '../../providers/theme'
import { useApplicationDrawer } from '../../providers/application-drawer'

const NAV = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/applications', label: 'Applications', icon: Briefcase },
  { to: '/mock-interview', label: 'Mock interview', icon: Mic },
  { to: '/ai-tools', label: 'AI Tools', icon: Sparkles },
  { to: '/analytics', label: 'Analytics', icon: TrendingUp },
  { to: '/settings', label: 'Settings', icon: Settings },
]

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const { user, demo, signOut } = useAuth()
  const navigate = useNavigate()

  return (
    <>
      <div className="flex items-center justify-between px-5 pb-6 pt-5">
        <div className="flex items-center gap-2.5">
          <LogoMark />
          <span className="text-[17px] font-bold tracking-tight text-white">
            Career<span className="text-indigo-400">Sync</span>
          </span>
          {demo && (
            <span className="rounded-full bg-amber-400/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-300">
              Demo
            </span>
          )}
        </div>
        {onNavigate && (
          <button
            type="button"
            onClick={onNavigate}
            className="rounded-md p-1.5 text-white/50 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close menu"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      <p className="px-5 pb-2 text-[10px] font-semibold uppercase tracking-widest text-white/30">
        Workspace
      </p>
      <nav className="flex flex-col gap-0.5 px-3">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-white/[0.08] text-white shadow-sm'
                  : 'text-white/55 hover:bg-white/[0.05] hover:text-white/90',
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={cn(
                    'size-[18px] shrink-0 transition-colors',
                    isActive ? 'text-indigo-400' : 'text-white/40 group-hover:text-white/70',
                  )}
                />
                {label}
                {isActive && <span className="ml-auto size-1.5 rounded-full bg-indigo-400" />}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto space-y-3 px-3 pb-4">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-white/90">
            <Sparkles className="size-3.5 text-indigo-400" />
            Pro tip
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-white/45">
            Paste the job description into the analyzer before you apply — tailored beats
            generic, every time.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-lg px-2 py-2">
          <Avatar name={user?.name || user?.email || 'You'} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-white/90">
              {user?.name || 'Your account'}
            </p>
            <p className="truncate text-[11px] text-white/40">{user?.email}</p>
          </div>
          <button
            type="button"
            onClick={async () => {
              await signOut()
              navigate('/login')
            }}
            className="rounded-md p-1.5 text-white/40 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Sign out"
            title="Sign out"
          >
            <LogOut className="size-4" />
          </button>
        </div>
      </div>
    </>
  )
}

export function AppShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { theme, toggle } = useTheme()
  const { openNew } = useApplicationDrawer()
  const { user, signOut } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const current = NAV.find((n) =>
    n.end ? location.pathname === n.to : location.pathname.startsWith(n.to),
  )

  return (
    <div className="flex min-h-screen bg-canvas">
      <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 flex-col bg-sidebar lg:flex">
        <SidebarContent />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-[2px] animate-fade-in"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute left-0 top-0 flex h-full w-[280px] flex-col bg-sidebar shadow-2xl animate-drawer-left">
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line bg-canvas/85 px-4 backdrop-blur sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="rounded-md p-2 text-muted transition-colors hover:bg-surface-2 hover:text-ink lg:hidden"
            aria-label="Open menu"
          >
            <MenuIcon className="size-5" />
          </button>
          <div className="hidden items-center gap-2 text-sm sm:flex">
            <span className="text-muted">Workspace</span>
            <span className="text-muted/40">/</span>
            <span className="font-medium text-ink">{current?.label ?? 'Dashboard'}</span>
          </div>

          <div className="ml-auto flex items-center gap-1.5">
            <Button
              size="icon"
              variant="ghost"
              onClick={toggle}
              aria-label="Toggle theme"
              title="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </Button>
            <div className="mx-1 hidden h-5 w-px bg-line sm:block" />
            <Button className="hidden sm:inline-flex" onClick={() => openNew()}>
              <Plus className="size-4" />
              New application
            </Button>
            <Button
              size="icon"
              className="sm:hidden"
              onClick={() => openNew()}
              aria-label="New application"
            >
              <Plus className="size-4" />
            </Button>
            <Menu
              className="ml-1"
              trigger={
                <button type="button" aria-label="Account menu" className="rounded-full">
                  <Avatar name={user?.name || user?.email || 'You'} size="sm" />
                </button>
              }
              header={
                <div>
                  <p className="truncate text-sm font-medium text-ink">{user?.name || 'Account'}</p>
                  <p className="truncate text-xs text-muted">{user?.email}</p>
                </div>
              }
              items={[
                { label: 'Settings', icon: Settings, onClick: () => navigate('/settings') },
                {
                  label: 'Sign out',
                  icon: LogOut,
                  danger: true,
                  onClick: async () => {
                    await signOut()
                    navigate('/login')
                  },
                },
              ]}
            />
          </div>
        </header>

        <main className="flex-1">
          <div className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
