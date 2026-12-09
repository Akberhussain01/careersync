import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import type { Application, ApplicationInput } from '../lib/types'
import { ApplicationDrawer } from '../components/applications/application-drawer'

interface DrawerState {
  mode: 'new' | 'edit'
  app?: Application
  prefill?: Partial<ApplicationInput>
}

interface ApplicationDrawerContextValue {
  openNew: (prefill?: Partial<ApplicationInput>) => void
  openEdit: (app: Application) => void
}

const ApplicationDrawerContext = createContext<ApplicationDrawerContextValue | null>(null)

export function ApplicationDrawerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DrawerState | null>(null)

  const openNew = useCallback((prefill?: Partial<ApplicationInput>) => {
    setState({ mode: 'new', prefill })
  }, [])

  const openEdit = useCallback((app: Application) => {
    setState({ mode: 'edit', app })
  }, [])

  return (
    <ApplicationDrawerContext.Provider value={{ openNew, openEdit }}>
      {children}
      <ApplicationDrawer
        open={state !== null}
        app={state?.app}
        prefill={state?.prefill}
        onClose={() => setState(null)}
      />
    </ApplicationDrawerContext.Provider>
  )
}

export function useApplicationDrawer() {
  const ctx = useContext(ApplicationDrawerContext)
  if (!ctx) throw new Error('useApplicationDrawer must be used within ApplicationDrawerProvider')
  return ctx
}
