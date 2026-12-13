import { db, type LearningAppDatabase } from '@/db/database'
import { guardDb } from '@/db/repositories/common'
import { nowIso } from '@/lib/ids'
import type { LearningProgress, LearningStatus } from '@/types'

function progressId(profileId: string, contentKey: string): string {
  return `progress:${profileId}:${contentKey}`
}

export async function listProgress(
  profileId: string,
  database: LearningAppDatabase = db,
): Promise<LearningProgress[]> {
  return guardDb(() => database.learningProgress.where('profileId').equals(profileId).toArray())
}

export async function getProgress(
  profileId: string,
  contentKey: string,
  database: LearningAppDatabase = db,
): Promise<LearningProgress | undefined> {
  return guardDb(() => database.learningProgress.get(progressId(profileId, contentKey)))
}

export async function saveProgress(
  input: {
    profileId: string
    contentKey: string
    status: LearningStatus
    progressPercent: number
  },
  database: LearningAppDatabase = db,
): Promise<LearningProgress> {
  return guardDb(async () => {
    const record: LearningProgress = {
      id: progressId(input.profileId, input.contentKey),
      profileId: input.profileId,
      contentKey: input.contentKey,
      status: input.status,
      progressPercent: Math.min(100, Math.max(0, Math.round(input.progressPercent))),
      updatedAt: nowIso(),
    }
    await database.learningProgress.put(record)
    return record
  })
}

export async function markContentVisited(
  profileId: string,
  contentKey: string,
  database: LearningAppDatabase = db,
): Promise<LearningProgress> {
  const existing = await getProgress(profileId, contentKey, database)
  if (existing?.status === 'completed') return existing
  return saveProgress(
    {
      profileId,
      contentKey,
      status: 'in_progress',
      progressPercent: Math.max(existing?.progressPercent ?? 0, 10),
    },
    database,
  )
}

export async function markContentCompleted(
  profileId: string,
  contentKey: string,
  database: LearningAppDatabase = db,
): Promise<LearningProgress> {
  return saveProgress(
    { profileId, contentKey, status: 'completed', progressPercent: 100 },
    database,
  )
}

export async function clearProgress(
  profileId: string,
  database: LearningAppDatabase = db,
): Promise<void> {
  return guardDb(async () => {
    await database.learningProgress.where('profileId').equals(profileId).delete()
  })
}
