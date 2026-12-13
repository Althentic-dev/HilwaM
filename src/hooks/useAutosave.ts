import { useCallback, useEffect, useRef, useState } from 'react'

export type SaveState = 'idle' | 'saving' | 'saved' | 'error'

interface UseAutosaveOptions {
  delay?: number
  enabled?: boolean
}

interface UseAutosaveResult {
  state: SaveState
  error: string | null
  retry: () => void
}

/**
 * Debounced autosave. `value` is compared by JSON serialization so callers can
 * pass a fresh object each render without triggering a save loop.
 */
export function useAutosave<T>(
  value: T,
  save: (value: T) => Promise<void>,
  { delay = 600, enabled = true }: UseAutosaveOptions = {},
): UseAutosaveResult {
  const [state, setState] = useState<SaveState>('idle')
  const [error, setError] = useState<string | null>(null)
  const [retryToken, setRetryToken] = useState(0)
  const firstRun = useRef(true)
  const latestValue = useRef(value)
  const saveRef = useRef(save)
  const lastSaved = useRef<string>('')

  useEffect(() => {
    latestValue.current = value
  }, [value])

  useEffect(() => {
    saveRef.current = save
  }, [save])

  const serialized = JSON.stringify(value)

  useEffect(() => {
    if (!enabled) return
    if (firstRun.current) {
      firstRun.current = false
      lastSaved.current = serialized
      return
    }
    if (serialized === lastSaved.current) return

    setState('saving')
    const timer = window.setTimeout(async () => {
      try {
        await saveRef.current(latestValue.current)
        lastSaved.current = serialized
        setError(null)
        setState('saved')
      } catch (saveError) {
        setError(saveError instanceof Error ? saveError.message : 'Gagal menyimpan')
        setState('error')
      }
    }, delay)

    return () => window.clearTimeout(timer)
  }, [serialized, delay, enabled, retryToken])

  const retry = useCallback(() => {
    lastSaved.current = ''
    setRetryToken((token) => token + 1)
  }, [])

  return { state, error, retry }
}
