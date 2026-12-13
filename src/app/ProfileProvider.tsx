import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { ProfileContext, type ProfileContextValue } from '@/app/profile-context'
import { registerDatabaseEvents } from '@/db/database'
import {
  createProfile,
  ensureActiveProfile,
  listProfiles,
  setActiveProfile,
  updateProfile,
} from '@/db/repositories/profiles'
import { useToast } from '@/components/ui/Toast'
import type { LocalProfile } from '@/types'

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<LocalProfile | null>(null)
  const [profiles, setProfiles] = useState<LocalProfile[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { toast } = useToast()

  const refresh = useCallback(async () => {
    try {
      const active = await ensureActiveProfile()
      const all = await listProfiles()
      setProfile(active)
      setProfiles(all)
      setError(null)
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Gagal membuka profil lokal.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    // Loading from IndexedDB is an external-system read; state is set in the async callback.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refresh()
  }, [refresh])

  useEffect(() => {
    return registerDatabaseEvents({
      onBlocked: () => {
        toast({
          title: 'Database sedang dipakai tab lain',
          description: 'Tutup tab aplikasi lain, lalu muat ulang halaman ini.',
          variant: 'warning',
        })
      },
      onVersionChange: () => {
        toast({
          title: 'Aplikasi diperbarui',
          description: 'Halaman perlu dimuat ulang untuk memakai versi terbaru.',
          variant: 'warning',
        })
      },
    })
  }, [toast])

  const switchProfile = useCallback(
    async (id: string) => {
      await setActiveProfile(id)
      await refresh()
    },
    [refresh],
  )

  const saveProfile = useCallback(
    async (changes: { displayName: string; classLabel?: string }) => {
      if (!profile) return
      await updateProfile(profile.id, changes)
      await refresh()
    },
    [profile, refresh],
  )

  const addProfile = useCallback(
    async (displayName: string, classLabel?: string) => {
      const created = await createProfile(displayName, classLabel)
      await setActiveProfile(created.id)
      await refresh()
      return created
    },
    [refresh],
  )

  const value = useMemo<ProfileContextValue>(
    () => ({ profile, profiles, loading, error, refresh, switchProfile, saveProfile, addProfile }),
    [profile, profiles, loading, error, refresh, switchProfile, saveProfile, addProfile],
  )

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
}
