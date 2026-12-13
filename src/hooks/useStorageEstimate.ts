import { useCallback, useEffect, useState } from 'react'

export interface StorageEstimate {
  usage: number
  quota: number
  persisted: boolean
}

export interface StorageEstimateResult extends StorageEstimate {
  refresh: () => void
}

export function useStorageEstimate(): StorageEstimateResult {
  const [estimate, setEstimate] = useState<StorageEstimate>({
    usage: 0,
    quota: 0,
    persisted: false,
  })
  const [tick, setTick] = useState(0)

  useEffect(() => {
    let cancelled = false
    async function load() {
      if (!navigator.storage?.estimate) return
      const [result, persisted] = await Promise.all([
        navigator.storage.estimate(),
        navigator.storage.persisted?.() ?? Promise.resolve(false),
      ])
      if (!cancelled) {
        setEstimate({
          usage: result.usage ?? 0,
          quota: result.quota ?? 0,
          persisted,
        })
      }
    }
    void load()
    return () => {
      cancelled = true
    }
  }, [tick])

  const refresh = useCallback(() => setTick((value) => value + 1), [])

  return { ...estimate, refresh }
}

export function formatBytes(bytes: number): string {
  if (!bytes) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB']
  const index = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)))
  const value = bytes / 1024 ** index
  return `${value.toFixed(index === 0 ? 0 : 1)} ${units[index]}`
}
