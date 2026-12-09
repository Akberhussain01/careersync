import { emptyProfile, type Application, type Profile } from '../types'
import { seedApplications, seedProfile } from '../seed-data'
import { sleep } from '../utils'
import type { Backend } from './types'

const LATENCY = 120

function storageKeys(scope: string) {
  return scope === 'demo'
    ? { apps: 'careersync.demo.apps', profile: 'careersync.demo.profile' }
    : { apps: `careersync.data.${scope}.apps`, profile: `careersync.data.${scope}.profile` }
}

// The original demo dataset was US-based; swap it out once for the India-first sample.
function isLegacySeed(apps: Application[]) {
  return (
    apps.some((a) => a.company === 'Ramp' && a.roleTitle === 'Software Engineer, Frontend') &&
    apps.some((a) => a.company === 'Linear')
  )
}

export function createLocalBackend(
  scope: string,
  options: { sampleData?: boolean; fullName?: string } = {},
): Backend {
  const keys = storageKeys(scope)
  const sampleData = options.sampleData ?? false

  function readApps(): Application[] | null {
    try {
      const raw = localStorage.getItem(keys.apps)
      return raw ? (JSON.parse(raw) as Application[]) : null
    } catch {
      return null
    }
  }

  function writeApps(apps: Application[]) {
    localStorage.setItem(keys.apps, JSON.stringify(apps))
  }

  function ensureApps(): Application[] {
    const stored = readApps()
    if (stored && (scope !== 'demo' || !isLegacySeed(stored))) return stored
    if (!sampleData) {
      writeApps([])
      return []
    }
    const now = new Date().toISOString()
    const seeded: Application[] = seedApplications().map((input) => ({
      ...input,
      id: crypto.randomUUID(),
      createdAt: input.appliedAt ? `${input.appliedAt}T09:00:00.000Z` : now,
      updatedAt: now,
    }))
    writeApps(seeded)
    return seeded
  }

  function readProfile(): Profile {
    try {
      const raw = localStorage.getItem(keys.profile)
      if (raw) {
        const stored = JSON.parse(raw) as Profile
        if (scope !== 'demo' || stored.fullName !== 'Alex Morgan') return stored
      }
    } catch {
      // fall through to default
    }
    const profile: Profile = sampleData
      ? seedProfile()
      : { ...emptyProfile, fullName: options.fullName?.trim() ?? '' }
    localStorage.setItem(keys.profile, JSON.stringify(profile))
    return profile
  }

  return {
    kind: scope === 'demo' ? 'demo' : 'local',

    applications: {
      async list() {
        await sleep(LATENCY)
        return ensureApps()
      },

      async create(input) {
        await sleep(LATENCY)
        const apps = ensureApps()
        const now = new Date().toISOString()
        const app: Application = {
          ...input,
          id: crypto.randomUUID(),
          createdAt: now,
          updatedAt: now,
        }
        writeApps([app, ...apps])
        return app
      },

      async update(id, patch) {
        await sleep(LATENCY)
        const apps = ensureApps()
        const idx = apps.findIndex((a) => a.id === id)
        if (idx === -1) throw new Error('Application not found')
        const updated: Application = {
          ...apps[idx],
          ...patch,
          updatedAt: new Date().toISOString(),
        }
        apps[idx] = updated
        writeApps(apps)
        return updated
      },

      async remove(id) {
        await sleep(LATENCY)
        writeApps(ensureApps().filter((a) => a.id !== id))
      },

      async removeAll() {
        await sleep(LATENCY)
        writeApps([])
      },

      async seed() {
        await sleep(LATENCY)
        const now = new Date().toISOString()
        const existing = readApps() ?? []
        const seeded: Application[] = seedApplications().map((input) => ({
          ...input,
          id: crypto.randomUUID(),
          createdAt: input.appliedAt ? `${input.appliedAt}T09:00:00.000Z` : now,
          updatedAt: now,
        }))
        writeApps([...seeded, ...existing])
      },
    },

    async getProfile() {
      await sleep(60)
      return readProfile()
    },

    async saveProfile(profile) {
      await sleep(60)
      localStorage.setItem(keys.profile, JSON.stringify(profile))
      return profile
    },
  }
}

export const demoBackend: Backend = createLocalBackend('demo', { sampleData: true })
