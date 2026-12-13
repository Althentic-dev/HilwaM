import { useCallback, useEffect, useMemo, useState } from 'react'
import { useProfile } from '@/app/profile-context'
import { listProgress } from '@/db/repositories/progress'
import type { LearningProgress } from '@/types'

export function useLearningProgress() {
  const { profile } = useProfile()
  const [items, setItems] = useState<LearningProgress[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    if (!profile) return
    try {
      setItems(await listProgress(profile.id))
      setError(null)
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Gagal memuat progres.')
    } finally {
      setLoading(false)
    }
  }, [profile])

  useEffect(() => {
    // Loading from IndexedDB is an external-system read; state is set in the async callback.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refresh()
  }, [refresh])

  const byKey = useMemo(() => {
    const map = new Map<string, LearningProgress>()
    for (const item of items) map.set(item.contentKey, item)
    return map
  }, [items])

  return { items, byKey, loading, error, refresh }
}
