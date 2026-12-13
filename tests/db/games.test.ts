import { afterEach, describe, expect, it } from 'vitest'
import { LearningAppDatabase } from '@/db/database'
import { ensureActiveProfile } from '@/db/repositories/profiles'
import { getGameProgress, listGameProgress, recordGameResult } from '@/db/repositories/games'

let counter = 0
const openDatabases: LearningAppDatabase[] = []

function makeDb(): LearningAppDatabase {
  const database = new LearningAppDatabase(`hilwam-games-${Date.now()}-${counter++}`)
  openDatabases.push(database)
  return database
}

afterEach(async () => {
  await Promise.all(openDatabases.splice(0).map((database) => database.delete()))
})

describe('repository game', () => {
  it('menyimpan bintang dan skor terbaik serta menghitung jumlah main', async () => {
    const database = makeDb()
    const profile = await ensureActiveProfile(database)

    const first = await recordGameResult(
      { profileId: profile.id, gameKey: 'quiz', stars: 2, score: 70 },
      database,
    )
    expect(first).toMatchObject({ bestStars: 2, bestScore: 70, plays: 1 })

    const second = await recordGameResult(
      { profileId: profile.id, gameKey: 'quiz', stars: 1, score: 90 },
      database,
    )
    expect(second).toMatchObject({ bestStars: 2, bestScore: 90, plays: 2 })

    const third = await recordGameResult(
      { profileId: profile.id, gameKey: 'quiz', stars: 3, score: 60 },
      database,
    )
    expect(third).toMatchObject({ bestStars: 3, bestScore: 90, plays: 3 })

    expect(await listGameProgress(profile.id, database)).toHaveLength(1)
    expect((await getGameProgress(profile.id, 'quiz', database))?.bestStars).toBe(3)
  })

  it('membatasi bintang 0–3 dan skor 0–100', async () => {
    const database = makeDb()
    const profile = await ensureActiveProfile(database)
    const record = await recordGameResult(
      { profileId: profile.id, gameKey: 'wheel', stars: 9, score: -20 },
      database,
    )
    expect(record.bestStars).toBe(3)
    expect(record.bestScore).toBe(0)
  })

  it('menyimpan progres per profil secara terpisah', async () => {
    const database = makeDb()
    const first = await ensureActiveProfile(database)
    const second = await database.localProfiles.add({
      id: 'profile-second',
      displayName: 'Nadia',
      createdAt: '2026-12-13T08:00:00.000Z',
      updatedAt: '2026-12-13T08:00:00.000Z',
    })
    expect(second).toBeTruthy()

    await recordGameResult({ profileId: first.id, gameKey: 'quiz', stars: 1, score: 30 }, database)
    await recordGameResult(
      { profileId: 'profile-second', gameKey: 'quiz', stars: 3, score: 100 },
      database,
    )

    expect((await getGameProgress(first.id, 'quiz', database))?.bestStars).toBe(1)
    expect((await getGameProgress('profile-second', 'quiz', database))?.bestStars).toBe(3)
  })
})
