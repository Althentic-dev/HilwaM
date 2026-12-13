import { afterEach, describe, expect, it } from 'vitest'
import Dexie from 'dexie'
import { LearningAppDatabase } from '@/db/database'

const databaseNames: string[] = []

function uniqueName(): string {
  const name = `hilwam-migration-${Date.now()}-${Math.floor(Math.random() * 10000)}`
  databaseNames.push(name)
  return name
}

afterEach(async () => {
  for (const name of databaseNames.splice(0)) {
    await Dexie.delete(name)
  }
})

describe('migrasi skema IndexedDB', () => {
  it('mempertahankan data v1 dan menormalkan record lama saat naik ke v2', async () => {
    const name = uniqueName()

    const legacy = new Dexie(name)
    legacy.version(1).stores({
      localProfiles: 'id, displayName, createdAt',
      learningProgress: 'id, profileId, contentKey, [profileId+contentKey], status, updatedAt',
      worksheetSubmissions: 'id, profileId, worksheetKey, [profileId+worksheetKey], status, updatedAt',
      assessmentAttempts: 'id, profileId, status, createdAt',
      reflections: 'id, profileId, reflectionKey, [profileId+reflectionKey], updatedAt',
      appSettings: 'key',
    })
    await legacy.open()
    await legacy.table('localProfiles').add({
      id: 'p1',
      displayName: 'Siswa Lama',
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    })
    // Legacy rows intentionally miss fields added by the v2 migration.
    await legacy.table('worksheetSubmissions').add({
      id: 'w1',
      profileId: 'p1',
      worksheetKey: 'lkpd-1',
      answers: { 'a.a1': 'desa' },
    })
    await legacy.table('assessmentAttempts').add({
      id: 'a1',
      profileId: 'p1',
      status: 'submitted',
      createdAt: '2026-01-02T00:00:00.000Z',
    })
    legacy.close()

    const upgraded = new LearningAppDatabase(name)
    await upgraded.open()
    expect(upgraded.verno).toBe(3)

    const profile = await upgraded.localProfiles.get('p1')
    expect(profile?.displayName).toBe('Siswa Lama')

    const worksheet = await upgraded.worksheetSubmissions.get('w1')
    expect(worksheet?.answers).toEqual({ 'a.a1': 'desa' })
    expect(worksheet?.status).toBe('draft')
    expect(worksheet?.updatedAt).toBeTruthy()

    const attempt = await upgraded.assessmentAttempts.get('a1')
    expect(attempt?.answers).toEqual({ multipleChoice: {}, essays: {} })
    expect(attempt?.status).toBe('submitted')

    // The new compound index is usable after the migration.
    const byCompound = await upgraded.worksheetSubmissions
      .where('[profileId+worksheetKey]')
      .equals(['p1', 'lkpd-1'])
      .first()
    expect(byCompound?.id).toBe('w1')

    // v3 adds the Media Digital store without disturbing older rows.
    await upgraded.gameProgress.add({
      id: 'g1',
      profileId: 'p1',
      gameKey: 'quiz',
      bestStars: 2,
      bestScore: 75,
      plays: 1,
      lastPlayedAt: '2026-01-03T00:00:00.000Z',
      updatedAt: '2026-01-03T00:00:00.000Z',
    })
    expect((await upgraded.gameProgress.get('g1'))?.bestStars).toBe(2)

    upgraded.close()
  })
})
