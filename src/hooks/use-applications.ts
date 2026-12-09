import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../providers/auth'
import type { Application, ApplicationInput } from '../lib/types'

export function useApplications() {
  const { backend, user } = useAuth()
  return useQuery({
    queryKey: ['applications', backend.kind, user?.id],
    queryFn: () => backend.applications.list(),
    enabled: !!user,
  })
}

export function useApplicationActions() {
  const { backend, user } = useAuth()
  const qc = useQueryClient()
  const key = ['applications', backend.kind, user?.id]
  const invalidate = () => qc.invalidateQueries({ queryKey: ['applications'] })

  const create = useMutation({
    mutationFn: (input: ApplicationInput) => backend.applications.create(input),
    onSuccess: invalidate,
  })

  const update = useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Partial<ApplicationInput> }) =>
      backend.applications.update(id, patch),
    onMutate: async ({ id, patch }) => {
      await qc.cancelQueries({ queryKey: key })
      const previous = qc.getQueryData<Application[]>(key)
      if (previous) {
        qc.setQueryData<Application[]>(
          key,
          previous.map((a) =>
            a.id === id
              ? ({ ...a, ...patch, updatedAt: new Date().toISOString() } as Application)
              : a,
          ),
        )
      }
      return { previous }
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) qc.setQueryData(key, ctx.previous)
    },
    onSettled: invalidate,
  })

  const remove = useMutation({
    mutationFn: (id: string) => backend.applications.remove(id),
    onSuccess: invalidate,
  })

  const seed = useMutation({
    mutationFn: () => backend.applications.seed(),
    onSuccess: invalidate,
  })

  const clearAll = useMutation({
    mutationFn: () => backend.applications.removeAll(),
    onSuccess: invalidate,
  })

  return { create, update, remove, seed, clearAll }
}
