import type { Application, ApplicationInput, Profile } from '../types'

export interface Backend {
  kind: 'supabase' | 'demo' | 'local'
  applications: {
    list(): Promise<Application[]>
    create(input: ApplicationInput): Promise<Application>
    update(id: string, patch: Partial<ApplicationInput>): Promise<Application>
    remove(id: string): Promise<void>
    removeAll(): Promise<void>
    seed(): Promise<void>
  }
  getProfile(): Promise<Profile>
  saveProfile(profile: Profile): Promise<Profile>
}
