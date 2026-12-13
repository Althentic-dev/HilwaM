import Dexie, { type Table } from 'dexie'
import type {
  AppSetting,
  AssessmentAttempt,
  GameProgress,
  LearningProgress,
  LocalProfile,
  ReflectionRecord,
} from '@/types'

export const DATABASE_NAME = 'petualangan-interaksi-sosial'

interface LegacyWorksheetRow {
  status?: string
  updatedAt?: string
  submittedAt?: string
  answers?: unknown
}

/**
 * Schema history
 * v1: initial stores from SPEC.md
 * v2: adds useful indexes (submittedAt) and normalizes legacy rows that were
 *     missing status/updatedAt/answers fields.
 * v3: adds gameProgress for Media Digital star collection.
 * v4: removes worksheetSubmissions after the LKPD feature was retired.
 */
export class LearningAppDatabase extends Dexie {
  localProfiles!: Table<LocalProfile, string>
  learningProgress!: Table<LearningProgress, string>
  assessmentAttempts!: Table<AssessmentAttempt, string>
  reflections!: Table<ReflectionRecord, string>
  appSettings!: Table<AppSetting, string>
  gameProgress!: Table<GameProgress, string>

  constructor(name: string = DATABASE_NAME) {
    super(name)

    this.version(1).stores({
      localProfiles: 'id, displayName, createdAt',
      learningProgress: 'id, profileId, contentKey, [profileId+contentKey], status, updatedAt',
      worksheetSubmissions: 'id, profileId, worksheetKey, [profileId+worksheetKey], status, updatedAt',
      assessmentAttempts: 'id, profileId, status, createdAt',
      reflections: 'id, profileId, reflectionKey, [profileId+reflectionKey], updatedAt',
      appSettings: 'key',
    })

    this.version(2)
      .stores({
        localProfiles: 'id, displayName, createdAt',
        learningProgress: 'id, profileId, contentKey, [profileId+contentKey], status, updatedAt',
        worksheetSubmissions:
          'id, profileId, worksheetKey, [profileId+worksheetKey], status, updatedAt, submittedAt',
        assessmentAttempts: 'id, profileId, status, createdAt, submittedAt',
        reflections: 'id, profileId, reflectionKey, [profileId+reflectionKey], updatedAt',
        appSettings: 'key',
      })
      .upgrade(async (transaction) => {
        const fallbackNow = new Date().toISOString()
        await transaction
          .table('worksheetSubmissions')
          .toCollection()
          .modify((row: LegacyWorksheetRow) => {
            if (!row.status) row.status = 'draft'
            if (!row.updatedAt) row.updatedAt = row.submittedAt ?? fallbackNow
            if (!row.answers) row.answers = {}
          })
        await transaction
          .table('assessmentAttempts')
          .toCollection()
          .modify((row: Partial<AssessmentAttempt>) => {
            if (!row.answers) row.answers = { multipleChoice: {}, essays: {} }
            if (!row.status) row.status = 'in_progress'
            if (!row.createdAt) row.createdAt = fallbackNow
          })
      })

    this.version(3).stores({
      gameProgress: 'id, profileId, gameKey, [profileId+gameKey], bestStars, updatedAt',
    })

    this.version(4).stores({
      worksheetSubmissions: null,
    })
  }
}

let database: LearningAppDatabase | undefined

export function getDatabase(): LearningAppDatabase {
  database ??= new LearningAppDatabase()
  return database
}

export function setDatabaseForTests(instance: LearningAppDatabase | undefined): void {
  database = instance
}

export const db = getDatabase()

export interface DatabaseEventHandlers {
  onBlocked?: () => void
  onVersionChange?: () => void
}

/** Registers Dexie lifecycle events. Returns a cleanup function. */
export function registerDatabaseEvents(handlers: DatabaseEventHandlers): () => void {
  const blockedHandler = () => handlers.onBlocked?.()
  const versionChangeHandler = () => {
    handlers.onVersionChange?.()
    db.close()
  }

  db.on('blocked', blockedHandler)
  db.on('versionchange', versionChangeHandler)

  return () => {
    db.on.blocked.unsubscribe(blockedHandler)
    db.on.versionchange.unsubscribe(versionChangeHandler)
  }
}
