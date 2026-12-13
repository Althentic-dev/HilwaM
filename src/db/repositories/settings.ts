import { db, type LearningAppDatabase } from '@/db/database'
import { guardDb } from '@/db/repositories/common'
import { nowIso } from '@/lib/ids'

export async function getSetting<T>(
  key: string,
  database: LearningAppDatabase = db,
): Promise<T | undefined> {
  return guardDb(async () => {
    const setting = await database.appSettings.get(key)
    return setting?.value as T | undefined
  })
}

export async function setSetting(
  key: string,
  value: unknown,
  database: LearningAppDatabase = db,
): Promise<void> {
  return guardDb(async () => {
    await database.appSettings.put({ key, value, updatedAt: nowIso() })
  })
}

export async function getAllSettings(
  database: LearningAppDatabase = db,
): Promise<Record<string, unknown>> {
  return guardDb(async () => {
    const rows = await database.appSettings.toArray()
    return Object.fromEntries(rows.map((row) => [row.key, row.value]))
  })
}
