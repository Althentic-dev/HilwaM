import { createContext, useContext } from 'react'
import type { LocalProfile } from '@/types'

export interface ProfileContextValue {
  profile: LocalProfile | null
  profiles: LocalProfile[]
  loading: boolean
  error: string | null
  refresh: () => Promise<void>
  switchProfile: (id: string) => Promise<void>
  saveProfile: (changes: { displayName: string; classLabel?: string }) => Promise<void>
  addProfile: (displayName: string, classLabel?: string) => Promise<LocalProfile>
}

export const ProfileContext = createContext<ProfileContextValue | null>(null)

export function useProfile(): ProfileContextValue {
  const context = useContext(ProfileContext)
  if (!context) throw new Error('useProfile harus dipakai di dalam ProfileProvider')
  return context
}
