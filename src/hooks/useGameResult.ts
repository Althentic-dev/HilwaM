import { useCallback, useState } from 'react'
import { useProfile } from '@/app/profile-context'
import { recordGameResult } from '@/db/repositories/games'
import { useToast } from '@/components/ui/Toast'
import type { GameKey } from '@/types'

export interface GameRunResult {
  stars: number
  score: number
  correct: number
  total: number
}

export function useGameResult(gameKey: GameKey) {
  const { profile } = useProfile()
  const { toast } = useToast()
  const [result, setResult] = useState<GameRunResult | null>(null)
  const [saving, setSaving] = useState(false)

  const finish = useCallback(
    async (run: GameRunResult) => {
      setResult(run)
      if (!profile) return
      setSaving(true)
      try {
        await recordGameResult({
          profileId: profile.id,
          gameKey,
          stars: run.stars,
          score: run.score,
        })
      } catch (error) {
        toast({
          title: 'Bintang belum tersimpan',
          description: error instanceof Error ? error.message : 'Coba lagi nanti.',
          variant: 'error',
        })
      } finally {
        setSaving(false)
      }
    },
    [profile, gameKey, toast],
  )

  const reset = useCallback(() => setResult(null), [])

  return { result, saving, finish, reset }
}
