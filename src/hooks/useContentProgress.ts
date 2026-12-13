import { useCallback, useEffect, useState } from 'react'
import { useProfile } from '@/app/profile-context'
import { markContentCompleted, markContentVisited } from '@/db/repositories/progress'
import type { LearningStatus } from '@/types'

export function useContentProgress(contentKey: string) {
  const { profile } = useProfile()
  const [status, setStatus] = useState<LearningStatus>('not_started')
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!profile) return
    let cancelled = false
    markContentVisited(profile.id, contentKey)
      .then((progress) => {
        if (!cancelled) setStatus(progress.status)
      })
      .catch((markError: unknown) => {
        if (!cancelled) setError(markError instanceof Error ? markError.message : 'Gagal menyimpan progres.')
      })
    return () => {
      cancelled = true
    }
  }, [profile, contentKey])

  const complete = useCallback(async () => {
    if (!profile) return
    setSaving(true)
    try {
      const progress = await markContentCompleted(profile.id, contentKey)
      setStatus(progress.status)
      setError(null)
    } catch (markError) {
      setError(markError instanceof Error ? markError.message : 'Gagal menyimpan progres.')
    } finally {
      setSaving(false)
    }
  }, [profile, contentKey])

  return { status, complete, saving, error }
}
