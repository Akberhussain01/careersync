import type { ReactNode } from 'react'
import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import LoginPage from './pages/login'
import DashboardPage from './pages/dashboard'
import ApplicationsPage from './pages/applications'
import AIToolsPage from './pages/ai-tools'
import MockInterviewPage from './pages/mock-interview'
import AnalyticsPage from './pages/analytics'
import SettingsPage from './pages/settings'
import LandingPage from './pages/landing'
import GuidesPage from './pages/guides'
import PrivacyPage from './pages/privacy'
import TermsPage from './pages/terms'
import { AppShell } from './components/layout/app-shell'
import { useAuth } from './providers/auth'
import { ApplicationDrawerProvider } from './providers/application-drawer'
import { LogoMark } from './components/brand'

function Splash() {
  return (
    <div className="grid min-h-screen place-items-center bg-canvas">
      <div className="flex flex-col items-center gap-3">
        <LogoMark className="size-10 animate-pulse" />
        <p className="text-sm text-muted">Loading CareerSync…</p>
      </div>
    </div>
  )
}

function ProtectedShell({ children }: { children?: ReactNode }) {
  const { user, loading } = useAuth()
  if (loading) return <Splash />
  if (!user) return <Navigate to="/login" replace />
  return (
    <ApplicationDrawerProvider>
      <AppShell>{children ?? <Outlet />}</AppShell>
    </ApplicationDrawerProvider>
  )
}

function HomeRoute() {
  const { user, loading } = useAuth()
  if (loading) return <Splash />
  if (!user) return <LandingPage />
  return (
    <ProtectedShell>
      <DashboardPage />
    </ProtectedShell>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<HomeRoute />} />
      <Route path="/guides" element={<GuidesPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route element={<ProtectedShell />}>
        <Route path="/applications" element={<ApplicationsPage />} />
        <Route path="/ai-tools" element={<AIToolsPage />} />
        <Route path="/mock-interview" element={<MockInterviewPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
