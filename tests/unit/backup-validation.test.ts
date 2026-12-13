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
  it('menerima struktur cadangan yang valid', () => {
    const parsed = parseBackupText(JSON.stringify(validBackup))
    expect(parsed.app).toBe('petualangan-interaksi-sosial')
    expect(parsed.schemaVersion).toBe(1)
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
