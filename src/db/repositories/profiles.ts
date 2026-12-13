import { db, type LearningAppDatabase } from '@/db/database'
import { guardDb } from '@/db/repositories/common'
import { createId, nowIso } from '@/lib/ids'
import type { LocalProfile } from '@/types'

export const ACTIVE_PROFILE_KEY = 'activeProfileId'

export async function listProfiles(database: LearningAppDatabase = db): Promise<LocalProfile[]> {
  return guardDb(async () => {
    const profiles = await database.localProfiles.toArray()
    return profiles.sort((a, b) => a.createdAt.localeCompare(b.createdAt))
  })
}

export async function ensureActiveProfile(
  database: LearningAppDatabase = db,
): Promise<LocalProfile> {
  return guardDb(() =>
    database.transaction('rw', database.appSettings, database.localProfiles, async () => {
      const setting = await database.appSettings.get(ACTIVE_PROFILE_KEY)
      const activeId = typeof setting?.value === 'string' ? setting.value : undefined
      if (activeId) {
        const existing = await database.localProfiles.get(activeId)
        if (existing) return existing
      }

      const profiles = await database.localProfiles.toArray()
      profiles.sort((a, b) => a.createdAt.localeCompare(b.createdAt))
      let profile = profiles[0]

      if (!profile) {
        const now = nowIso()
        profile = {
          id: createId('profile'),
          displayName: 'Siswa',
          createdAt: now,
          updatedAt: now,
        }
        await database.localProfiles.add(profile)
      }

      await database.appSettings.put({
        key: ACTIVE_PROFILE_KEY,
        value: profile.id,
        updatedAt: nowIso(),
      })
      return profile
    }),
  )
}

export async function createProfile(
  displayName: string,
  classLabel?: string,
  database: LearningAppDatabase = db,
): Promise<LocalProfile> {
  return guardDb(async () => {
    const now = nowIso()
    const profile: LocalProfile = {
      id: createId('profile'),
      displayName: displayName.trim() || 'Siswa',
      ...(classLabel?.trim() ? { classLabel: classLabel.trim() } : {}),
      createdAt: now,
      updatedAt: now,
    }
    await database.localProfiles.add(profile)
    return profile
  })
}

export async function updateProfile(
  id: string,
  changes: Pick<LocalProfile, 'displayName'> & Partial<Pick<LocalProfile, 'classLabel'>>,
  database: LearningAppDatabase = db,
): Promise<void> {
  return guardDb(async () => {
    await database.localProfiles.update(id, {
      displayName: changes.displayName.trim() || 'Siswa',
      classLabel: changes.classLabel?.trim() || undefined,
      updatedAt: nowIso(),
    })
  })
}

export async function setActiveProfile(
  profileId: string,
  database: LearningAppDatabase = db,
): Promise<void> {
  return guardDb(async () => {
    await database.appSettings.put({
      key: ACTIVE_PROFILE_KEY,
      value: profileId,
      updatedAt: nowIso(),
    })
  })
}
