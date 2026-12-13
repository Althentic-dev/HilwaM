import { z } from 'zod'
import { db, type LearningAppDatabase } from '@/db/database'
import { guardDb } from '@/db/repositories/common'
import { ACTIVE_PROFILE_KEY } from '@/db/repositories/profiles'
import { formatFileStamp } from '@/lib/dates'
import { nowIso } from '@/lib/ids'
import type { BackupFile } from '@/types'

export const BACKUP_SCHEMA_VERSION = 2
export const MAX_BACKUP_BYTES = 5 * 1024 * 1024
export const BACKUP_APP_ID = 'petualangan-interaksi-sosial' as const

export class BackupValidationError extends Error {
  readonly issues: string[]

  constructor(message: string, issues: string[] = []) {
    super(message)
    this.name = 'BackupValidationError'
    this.issues = issues
  }
}

const idString = z.string().min(1).max(200)
const isoString = z.string().min(1).max(60)

const answerValueSchema = z.union([
  z.string().max(3_000_000),
  z.number(),
  z.boolean(),
  z.null(),
  z.array(z.string().max(1000)).max(200),
  z.record(z.string().max(200), z.string().max(5000)),
])

const profileSchema = z
  .object({
    id: idString,
    displayName: z.string().min(1).max(100),
    classLabel: z.string().max(100).optional(),
    createdAt: isoString,
    updatedAt: isoString,
  })
  .strict()

const progressSchema = z
  .object({
    id: idString,
    profileId: idString,
    contentKey: z.string().min(1).max(200),
    status: z.enum(['not_started', 'in_progress', 'completed']),
    progressPercent: z.number().min(0).max(100),
    updatedAt: isoString,
  })
  .strict()

const worksheetSchema = z
  .object({
    id: idString,
    profileId: idString,
    worksheetKey: z.string().min(1).max(100),
    answers: z.record(z.string().max(200), answerValueSchema),
    status: z.enum(['draft', 'submitted', 'reviewed']),
    submittedAt: isoString.optional(),
    updatedAt: isoString,
    teacherScore: z.number().min(0).max(100).optional(),
    teacherNotes: z.string().max(5000).optional(),
  })
  .strict()

const essay1GradeSchema = z
  .object({ fisik: z.boolean(), pekerjaan: z.boolean(), sosial: z.boolean() })
  .strict()
const essay2GradeSchema = z
  .object({ explanation: z.number().min(0).max(5), example: z.number().min(0).max(5) })
  .strict()

const attemptSchema = z
  .object({
    id: idString,
    profileId: idString,
    answers: z
      .object({
        multipleChoice: z.record(
          z.string().max(10),
          z.enum(['A', 'B', 'C', 'D']).nullable(),
        ),
        essays: z.record(z.string().max(10), z.string().max(5000)),
      })
      .strict(),
    mcScore: z.number().min(0).max(80).optional(),
    essayScore: z.number().min(0).max(20).optional(),
    totalScore: z.number().min(0).max(100).optional(),
    essay1Grade: essay1GradeSchema.optional(),
    essay2Grade: essay2GradeSchema.optional(),
    status: z.enum(['in_progress', 'submitted', 'graded']),
    submittedAt: isoString.optional(),
    createdAt: isoString,
    gradedAt: isoString.optional(),
  })
  .strict()

const reflectionSchema = z
  .object({
    id: idString,
    profileId: idString,
    reflectionKey: z.string().min(1).max(100),
    answers: z.record(z.string().max(200), z.string().max(5000)),
    updatedAt: isoString,
  })
  .strict()

const settingSchema = z
  .object({
    key: z.string().min(1).max(100),
    value: z.unknown(),
    updatedAt: isoString,
  })
  .strict()

const gameProgressSchema = z
  .object({
    id: idString,
    profileId: idString,
    gameKey: z.enum(['wheel', 'detective', 'matching', 'quiz']),
    bestStars: z.number().min(0).max(3),
    bestScore: z.number().min(0).max(100),
    plays: z.number().int().min(1),
    lastPlayedAt: isoString,
    updatedAt: isoString,
  })
  .strict()

const backupSchema = z
  .object({
    app: z.literal(BACKUP_APP_ID),
    schemaVersion: z.union([z.literal(1), z.literal(BACKUP_SCHEMA_VERSION)]),
    exportedAt: isoString,
    data: z
      .object({
        localProfiles: z.array(profileSchema).max(5000),
        learningProgress: z.array(progressSchema).max(50000),
        worksheetSubmissions: z.array(worksheetSchema).max(50000),
        assessmentAttempts: z.array(attemptSchema).max(50000),
        reflections: z.array(reflectionSchema).max(50000),
        appSettings: z.array(settingSchema).max(5000),
        gameProgress: z.array(gameProgressSchema).max(50000).default([]),
      })
      .strict(),
  })
  .strict()

export async function buildBackup(database: LearningAppDatabase = db): Promise<BackupFile> {
  return guardDb(async () => {
    const [localProfiles, learningProgress, worksheetSubmissions, assessmentAttempts, reflections, appSettings, gameProgress] =
      await Promise.all([
        database.localProfiles.toArray(),
        database.learningProgress.toArray(),
        database.worksheetSubmissions.toArray(),
        database.assessmentAttempts.toArray(),
        database.reflections.toArray(),
        database.appSettings.toArray(),
        database.gameProgress.toArray(),
      ])
    return {
      app: BACKUP_APP_ID,
      schemaVersion: BACKUP_SCHEMA_VERSION,
      exportedAt: nowIso(),
      data: {
        localProfiles,
        learningProgress,
        worksheetSubmissions,
        assessmentAttempts,
        reflections,
        appSettings,
        gameProgress,
      },
    }
  })
}

export function downloadBackupFile(backup: BackupFile): void {
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `hilwam-backup-${formatFileStamp()}.json`
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  URL.revokeObjectURL(url)
}

export async function exportBackup(database: LearningAppDatabase = db): Promise<BackupFile> {
  const backup = await buildBackup(database)
  downloadBackupFile(backup)
  return backup
}

export function parseBackupText(text: string): BackupFile {
  if (new Blob([text]).size > MAX_BACKUP_BYTES) {
    throw new BackupValidationError('Ukuran file melebihi batas 5 MB.')
  }

  let raw: unknown
  try {
    raw = JSON.parse(text)
  } catch {
    throw new BackupValidationError('File bukan JSON yang valid.')
  }

  const parsed = backupSchema.safeParse(raw)
  if (!parsed.success) {
    const issues = parsed.error.issues.slice(0, 8).map((issue) => {
      const path = issue.path.length ? issue.path.join('.') : 'root'
      return `${path}: ${issue.message}`
    })
    throw new BackupValidationError(
      'Struktur file cadangan tidak cocok dengan versi aplikasi ini.',
      issues,
    )
  }

  return {
    ...parsed.data,
    schemaVersion: BACKUP_SCHEMA_VERSION,
    data: { ...parsed.data.data, gameProgress: parsed.data.data.gameProgress ?? [] },
  } as BackupFile
}

export async function readBackupFile(file: File): Promise<BackupFile> {
  if (file.size > MAX_BACKUP_BYTES) {
    throw new BackupValidationError('Ukuran file melebihi batas 5 MB.')
  }
  const text = await file.text()
  return parseBackupText(text)
}

export type ImportMode = 'merge' | 'replace'

export interface ImportSummary {
  mode: ImportMode
  added: number
  updated: number
  skipped: number
  profiles: number
}

type StoreName = keyof BackupFile['data']

const STORE_NAMES: StoreName[] = [
  'localProfiles',
  'learningProgress',
  'worksheetSubmissions',
  'assessmentAttempts',
  'reflections',
  'appSettings',
  'gameProgress',
]

interface Timestamped {
  updatedAt?: string
  submittedAt?: string
  createdAt?: string
  exportedAt?: string
}

function recordTimestamp(record: Timestamped): string {
  return record.updatedAt ?? record.submittedAt ?? record.createdAt ?? ''
}

function recordKey(store: StoreName, record: object): string {
  if (store === 'appSettings') return String((record as { key: string }).key)
  return String((record as { id: string }).id)
}

export async function importBackup(
  backup: BackupFile,
  mode: ImportMode,
  database: LearningAppDatabase = db,
): Promise<ImportSummary> {
  return guardDb(() =>
    database.transaction(
      'rw',
      [
        database.localProfiles,
        database.learningProgress,
        database.worksheetSubmissions,
        database.assessmentAttempts,
        database.reflections,
        database.appSettings,
        database.gameProgress,
      ],
      async () => {
        const summary: ImportSummary = {
          mode,
          added: 0,
          updated: 0,
          skipped: 0,
          profiles: backup.data.localProfiles.length,
        }

        if (mode === 'replace') {
          for (const store of STORE_NAMES) {
            const table = database.table(store)
            await table.clear()
            const rows = backup.data[store]
            if (rows.length) await table.bulkPut(rows)
            summary.added += rows.length
          }
        } else {
          for (const store of STORE_NAMES) {
            const table = database.table(store)
            for (const record of backup.data[store] as object[]) {
              const key = recordKey(store, record)
              const existing = (await table.get(key)) as Timestamped | undefined
              if (!existing) {
                await table.add(record)
                summary.added += 1
              } else if (recordTimestamp(record as Timestamped) > recordTimestamp(existing)) {
                await table.put(record)
                summary.updated += 1
              } else {
                summary.skipped += 1
              }
            }
          }
        }

        const active = await database.appSettings.get(ACTIVE_PROFILE_KEY)
        const profiles = await database.localProfiles.toArray()
        if (!active || !profiles.some((profile) => profile.id === active.value)) {
          if (profiles.length) {
            await database.appSettings.put({
              key: ACTIVE_PROFILE_KEY,
              value: profiles[0].id,
              updatedAt: nowIso(),
            })
          }
        }

        return summary
      },
    ),
  )
}
