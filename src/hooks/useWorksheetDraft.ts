import { useCallback, useEffect, useState } from 'react'
import { useProfile } from '@/app/profile-context'
import { getWorksheetSubmission, saveWorksheetDraft, submitWorksheet } from '@/db/repositories/worksheets'
import { markContentCompleted } from '@/db/repositories/progress'
import { useAutosave } from '@/hooks/useAutosave'
import type { WorksheetAnswerValue, WorksheetAnswers, WorksheetSubmission } from '@/types'

export function useWorksheetDraft(worksheetKey: string) {
  const { profile } = useProfile()
  const [answers, setAnswers] = useState<WorksheetAnswers>({})
  const [submission, setSubmission] = useState<WorksheetSubmission | null>(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!profile) return
    let cancelled = false
    getWorksheetSubmission(profile.id, worksheetKey)
      .then((existing) => {
        if (cancelled) return
        setSubmission(existing ?? null)
        setAnswers(existing?.answers ?? {})
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setLoadError(error instanceof Error ? error.message : 'Gagal memuat LKPD.')
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [profile, worksheetKey])

  const locked = submission?.status === 'submitted' || submission?.status === 'reviewed'

  const autosave = useAutosave(
    answers,
    async (value) => {
      if (!profile) return
      const saved = await saveWorksheetDraft({
        profileId: profile.id,
        worksheetKey,
        answers: value,
      })
      setSubmission(saved)
    },
    { enabled: !loading && Boolean(profile) && !locked },
  )

  const setAnswer = useCallback((key: string, value: WorksheetAnswerValue) => {
    setAnswers((current) => ({ ...current, [key]: value }))
  }, [])

  const submit = useCallback(async () => {
    if (!profile) return
    setSubmitting(true)
    try {
      const saved = await submitWorksheet(profile.id, worksheetKey, answers)
      setSubmission(saved)
      await markContentCompleted(profile.id, worksheetKey.replace('lkpd-', 'lkpd:'))
    } finally {
      setSubmitting(false)
    }
  }, [profile, worksheetKey, answers])

  return {
    profile,
    answers,
    setAnswer,
    submission,
    locked,
    loading,
    loadError,
    autosave,
    submit,
    submitting,
  }
}
