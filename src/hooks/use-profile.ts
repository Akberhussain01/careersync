import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../providers/auth'
import type { Profile } from '../lib/types'

export function useProfile() {
  const { backend, user } = useAuth()
  return useQuery({
    queryKey: ['profile', backend.kind, user?.id],
    queryFn: () => backend.getProfile(),
    enabled: !!user,
  })
}

export function useSaveProfile() {
  const { backend, user } = useAuth()
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (profile: Profile) => backend.saveProfile(profile),
    onSuccess: (profile) => {
      qc.setQueryData(['profile', backend.kind, user?.id], profile)
    },
  })
}
