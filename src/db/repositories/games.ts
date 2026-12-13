import { db, type LearningAppDatabase } from '@/db/database'
import { guardDb } from '@/db/repositories/common'
import { nowIso } from '@/lib/ids'
import type { GameKey, GameProgress } from '@/types'

function gameProgressId(profileId: string, gameKey: GameKey): string {
  return `game:${profileId}:${gameKey}`
}

export async function listGameProgress(
  profileId: string,
  database: LearningAppDatabase = db,
): Promise<GameProgress[]> {
  return guardDb(() => database.gameProgress.where('profileId').equals(profileId).toArray())
}

export async function getGameProgress(
  profileId: string,
  gameKey: GameKey,
  database: LearningAppDatabase = db,
): Promise<GameProgress | undefined> {
  return guardDb(() => database.gameProgress.get(gameProgressId(profileId, gameKey)))
}

export interface GameResultInput {
  profileId: string
  gameKey: GameKey
  stars: number
  score: number
}

/**
 * Records one play. Best stars/score are kept; play count always increments.
 */
export async function recordGameResult(
  input: GameResultInput,
  database: LearningAppDatabase = db,
): Promise<GameProgress> {
  return guardDb(() =>
    database.transaction('rw', database.gameProgress, async () => {
      const id = gameProgressId(input.profileId, input.gameKey)
      const existing = await database.gameProgress.get(id)
      const now = nowIso()
      const stars = Math.min(3, Math.max(0, Math.round(input.stars)))
      const score = Math.min(100, Math.max(0, Math.round(input.score)))
      const record: GameProgress = {
        id,
        profileId: input.profileId,
        gameKey: input.gameKey,
        bestStars: Math.max(existing?.bestStars ?? 0, stars),
        bestScore: Math.max(existing?.bestScore ?? 0, score),
        plays: (existing?.plays ?? 0) + 1,
        lastPlayedAt: now,
        updatedAt: now,
      }
      await database.gameProgress.put(record)
      return record
    }),
  )
}

export async function clearGameProgress(
  profileId: string,
  database: LearningAppDatabase = db,
): Promise<void> {
  return guardDb(async () => {
    await database.gameProgress.where('profileId').equals(profileId).delete()
  })
}
