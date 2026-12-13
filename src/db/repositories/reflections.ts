import { db, type LearningAppDatabase } from '@/db/database'
import { guardDb } from '@/db/repositories/common'
import { nowIso } from '@/lib/ids'
import type { ReflectionRecord } from '@/types'

function reflectionId(profileId: string, reflectionKey: string): string {
  return `reflection:${profileId}:${reflectionKey}`
}

export async function getReflection(
  profileId: string,
  reflectionKey: string,
  database: LearningAppDatabase = db,
): Promise<ReflectionRecord | undefined> {
  return guardDb(() => database.reflections.get(reflectionId(profileId, reflectionKey)))
}

export async function saveReflection(
  input: {
    profileId: string
    reflectionKey: string
    answers: Record<string, string>
  },
  database: LearningAppDatabase = db,
): Promise<ReflectionRecord> {
  return guardDb(async () => {
    const record: ReflectionRecord = {
      id: reflectionId(input.profileId, input.reflectionKey),
      profileId: input.profileId,
      reflectionKey: input.reflectionKey,
      answers: input.answers,
      updatedAt: nowIso(),
    }
    await database.reflections.put(record)
    return record
  })
}

export async function listReflections(
  profileId?: string,
  database: LearningAppDatabase = db,
): Promise<ReflectionRecord[]> {
  return guardDb(async () => {
    const rows = profileId
      ? await database.reflections.where('profileId').equals(profileId).toArray()
      : await database.reflections.toArray()
    return rows.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
  })
}
