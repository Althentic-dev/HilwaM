import { useCallback, useEffect, useMemo, useState } from 'react'
import { useProfile } from '@/app/profile-context'
import { listGameProgress } from '@/db/repositories/games'
import { sumStars, pointsForStars } from '@/lib/games'
import type { GameKey, GameProgress } from '@/types'

export function useGameProgress() {
  const { profile } = useProfile()
  const [items, setItems] = useState<GameProgress[]>([])
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    if (!profile) return
    const rows = await listGameProgress(profile.id)
    setItems(rows)
    setLoading(false)
  }, [profile])

  useEffect(() => {
    // Loading from IndexedDB is an external-system read; state is set in the async callback.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refresh()
  }, [refresh])

  const byGame = useMemo(() => {
    const map = new Map<GameKey, GameProgress>()
    for (const item of items) map.set(item.gameKey, item)
    return map
  }, [items])

  const totalStars = sumStars(items)

  return {
    items,
    byGame,
    totalStars,
    points: pointsForStars(totalStars),
    loading,
    refresh,
  }
}
