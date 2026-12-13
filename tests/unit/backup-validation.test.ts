import { describe, expect, it } from 'vitest'
import { BackupValidationError, parseBackupText } from '@/db/backup'

const validBackup = {
  app: 'petualangan-interaksi-sosial',
  schemaVersion: 1,
  exportedAt: '2026-12-13T08:00:00.000Z',
  data: {
    localProfiles: [],
    learningProgress: [],
    worksheetSubmissions: [],
    assessmentAttempts: [],
    reflections: [],
    appSettings: [],
  },
}

describe('validasi file cadangan', () => {
  it('menerima cadangan v1 lama, menormalkan versi, dan membuang data LKPD', () => {
    const parsed = parseBackupText(JSON.stringify(validBackup))
    expect(parsed.app).toBe('petualangan-interaksi-sosial')
    expect(parsed.schemaVersion).toBe(3)
    expect(parsed.data.gameProgress).toEqual([])
    expect('worksheetSubmissions' in parsed.data).toBe(false)
  })

  it('menerima cadangan v2 dengan data game', () => {
    const withGame = {
      ...validBackup,
      schemaVersion: 2,
      data: {
        ...validBackup.data,
        gameProgress: [
          {
            id: 'game:p1:quiz',
            profileId: 'p1',
            gameKey: 'quiz',
            bestStars: 3,
            bestScore: 100,
            plays: 2,
            lastPlayedAt: '2026-12-13T08:00:00.000Z',
            updatedAt: '2026-12-13T08:00:00.000Z',
          },
        ],
      },
    }
    const parsed = parseBackupText(JSON.stringify(withGame))
    expect(parsed.schemaVersion).toBe(3)
    expect(parsed.data.gameProgress).toHaveLength(1)
    expect(parsed.data.gameProgress[0].bestStars).toBe(3)
  })

  it('menerima cadangan v3 tanpa worksheetSubmissions', () => {
    const v3 = {
      ...validBackup,
      schemaVersion: 3,
      data: {
        localProfiles: [],
        learningProgress: [],
        assessmentAttempts: [],
        reflections: [],
        appSettings: [],
        gameProgress: [],
      },
    }
    const parsed = parseBackupText(JSON.stringify(v3))
    expect(parsed.schemaVersion).toBe(3)
    expect(parsed.data.gameProgress).toEqual([])
  })

  it('mengabaikan isi LKPD lama apa pun tanpa mengeksekusinya', () => {
    const legacy = {
      ...validBackup,
      data: {
        ...validBackup.data,
        worksheetSubmissions: [{ id: 'w1', answers: { x: '<script>alert(1)</script>' } }],
      },
    }
    const parsed = parseBackupText(JSON.stringify(legacy))
    expect('worksheetSubmissions' in parsed.data).toBe(false)
  })

  it('menolak data game dengan bentuk salah', () => {
    const broken = {
      ...validBackup,
      schemaVersion: 2,
      data: {
        ...validBackup.data,
        gameProgress: [{ id: 'x', gameKey: 'quiz', bestStars: 99 }],
      },
    }
    expect(() => parseBackupText(JSON.stringify(broken))).toThrowError(BackupValidationError)
  })

  it('menolak JSON rusak', () => {
    expect(() => parseBackupText('{bukan json')).toThrowError(BackupValidationError)
    expect(() => parseBackupText('{bukan json')).toThrowError(/JSON/)
  })

  it('menolak aplikasi lain dan versi skema yang tidak dikenal', () => {
    expect(() =>
      parseBackupText(JSON.stringify({ ...validBackup, app: 'aplikasi-lain' })),
    ).toThrowError(BackupValidationError)
    expect(() =>
      parseBackupText(JSON.stringify({ ...validBackup, schemaVersion: 99 })),
    ).toThrowError(BackupValidationError)
  })

  it('menolak field yang tidak dikenal (strict schema)', () => {
    const withExtra = { ...validBackup, perintah: 'alert(1)' }
    expect(() => parseBackupText(JSON.stringify(withExtra))).toThrowError(BackupValidationError)
  })

  it('menolak record dengan bentuk salah', () => {
    const broken = {
      ...validBackup,
      data: {
        ...validBackup.data,
        localProfiles: [{ id: 1, displayName: 'x' }],
      },
    }
    expect(() => parseBackupText(JSON.stringify(broken))).toThrowError(BackupValidationError)
  })

  it('menolak file melebihi 5 MB', () => {
    const huge = JSON.stringify({ ...validBackup, padding: 'x'.repeat(5 * 1024 * 1024) })
    expect(() => parseBackupText(huge)).toThrowError(/5 MB/)
  })
})
