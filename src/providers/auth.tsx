import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { isSupabaseConfigured } from '../lib/config'
import { getSupabase } from '../lib/supabase'
import { createLocalBackend, demoBackend, supabaseBackend, type Backend } from '../lib/backend'
import { clearLocalSession, currentLocalUser, signInLocal, signUpLocal } from '../lib/local-accounts'
import type { AuthUser } from '../lib/types'

const DEMO_SESSION_KEY = 'careersync.demo.session'

export const DEMO_USER: AuthUser = {
  id: 'demo-user',
  email: 'demo@careersync.app',
  name: 'Aarav Sharma',
}

function mapUser(session: Session | null): AuthUser | null {
  const u = session?.user
  if (!u) return null
  return {
    id: u.id,
    email: u.email ?? '',
    name: (u.user_metadata?.full_name ?? u.user_metadata?.name ?? '') as string,
  }
}

interface AuthContextValue {
  user: AuthUser | null
  loading: boolean
  demo: boolean
  configured: boolean
  backend: Backend
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, name: string) => Promise<{ needsConfirmation: boolean }>
  signInWithGoogle: () => Promise<void>
  signOut: () => Promise<void>
  enterDemo: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [demo, setDemo] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (localStorage.getItem(DEMO_SESSION_KEY) === '1') {
      setDemo(true)
      setUser(DEMO_USER)
      setLoading(false)
      return
    }
    const sb = getSupabase()
    if (!sb) {
      setUser(currentLocalUser())
      setLoading(false)
      return
    }
    sb.auth.getSession().then(({ data }) => {
      setUser(mapUser(data.session))
      setLoading(false)
    })
    const { data: sub } = sb.auth.onAuthStateChange((_event, session) => {
      setUser(mapUser(session))
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  const backend = useMemo<Backend>(() => {
    if (demo) return demoBackend
    if (!isSupabaseConfigured) {
      return user
        ? createLocalBackend(`user.${user.id}`, { fullName: user.name })
        : demoBackend
    }
    return supabaseBackend
  }, [demo, user])

  const value: AuthContextValue = {
    user,
    loading,
    demo,
    configured: isSupabaseConfigured,
    backend,

    async signIn(email, password) {
      if (!isSupabaseConfigured) {
        setUser(await signInLocal(email, password))
        setDemo(false)
        return
      }
      const sb = getSupabase()
      if (!sb) throw new Error('Supabase is not configured yet.')
      const { error } = await sb.auth.signInWithPassword({ email, password })
      if (error) throw new Error(error.message)
    },

    async signUp(email, password, name) {
      if (!isSupabaseConfigured) {
        setUser(await signUpLocal(name, email, password))
        setDemo(false)
        return { needsConfirmation: false }
      }
      const sb = getSupabase()
      if (!sb) throw new Error('Supabase is not configured yet.')
      const { data, error } = await sb.auth.signUp({
        email,
        password,
        options: { data: { full_name: name } },
      })
      if (error) throw new Error(error.message)
      return { needsConfirmation: !data.session }
    },

    async signInWithGoogle() {
      const sb = getSupabase()
      if (!sb) throw new Error('Supabase is not configured yet.')
      const { error } = await sb.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin },
      })
      if (error) throw new Error(error.message)
    },

    async signOut() {
      if (demo) {
        localStorage.removeItem(DEMO_SESSION_KEY)
        setDemo(false)
        setUser(isSupabaseConfigured ? null : currentLocalUser())
        return
      }
      if (!isSupabaseConfigured) {
        clearLocalSession()
        setUser(null)
        return
      }
      const sb = getSupabase()
      if (sb) await sb.auth.signOut()
      setUser(null)
    },

    enterDemo() {
      localStorage.setItem(DEMO_SESSION_KEY, '1')
      setDemo(true)
      setUser(DEMO_USER)
    },
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
