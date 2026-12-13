import { db, type LearningAppDatabase } from '@/db/database'
import { guardDb } from '@/db/repositories/common'
import { nowIso } from '@/lib/ids'
import type { WorksheetAnswers, WorksheetStatus, WorksheetSubmission } from '@/types'

function worksheetId(profileId: string, worksheetKey: string): string {
  return `worksheet:${profileId}:${worksheetKey}`
}

export async function getWorksheetSubmission(
  profileId: string,
  worksheetKey: string,
  database: LearningAppDatabase = db,
): Promise<WorksheetSubmission | undefined> {
  return guardDb(() =>
    database.worksheetSubmissions
      .where('[profileId+worksheetKey]')
      .equals([profileId, worksheetKey])
      .first(),
  )
}

export async function saveWorksheetDraft(
  input: {
    profileId: string
    worksheetKey: string
    answers: WorksheetAnswers
  },
  database: LearningAppDatabase = db,
): Promise<WorksheetSubmission> {
  return guardDb(async () => {
    const existing = await database.worksheetSubmissions.get(
      worksheetId(input.profileId, input.worksheetKey),
    )
    const status: WorksheetStatus =
      existing?.status === 'submitted' || existing?.status === 'reviewed'
        ? existing.status
        : 'draft'
    const record: WorksheetSubmission = {
      id: worksheetId(input.profileId, input.worksheetKey),
      profileId: input.profileId,
      worksheetKey: input.worksheetKey,
      answers: input.answers,
      status,
      ...(existing?.submittedAt ? { submittedAt: existing.submittedAt } : {}),
      ...(existing?.teacherScore !== undefined ? { teacherScore: existing.teacherScore } : {}),
      ...(existing?.teacherNotes ? { teacherNotes: existing.teacherNotes } : {}),
      updatedAt: nowIso(),
    }
    await database.worksheetSubmissions.put(record)
    return record
  })
}

export async function submitWorksheet(
  profileId: string,
  worksheetKey: string,
  answers: WorksheetAnswers,
  database: LearningAppDatabase = db,
): Promise<WorksheetSubmission> {
  return guardDb(() =>
    database.transaction('rw', database.worksheetSubmissions, async () => {
      const now = nowIso()
      const record: WorksheetSubmission = {
        id: worksheetId(profileId, worksheetKey),
        profileId,
        worksheetKey,
        answers,
        status: 'submitted',
        submittedAt: now,
        updatedAt: now,
      }
      await database.worksheetSubmissions.put(record)
      return record
    }),
  )
}

export async function reviewWorksheet(
  id: string,
  teacherScore: number,
  teacherNotes: string,
  database: LearningAppDatabase = db,
): Promise<void> {
  return guardDb(async () => {
    await database.worksheetSubmissions.update(id, {
      teacherScore: Math.max(0, teacherScore),
      teacherNotes,
      status: 'reviewed',
      updatedAt: nowIso(),
    })
  })
}

export async function listWorksheetSubmissions(
  profileId?: string,
  database: LearningAppDatabase = db,
): Promise<WorksheetSubmission[]> {
  return guardDb(async () => {
    const rows = profileId
      ? await database.worksheetSubmissions.where('profileId').equals(profileId).toArray()
      : await database.worksheetSubmissions.toArray()
    return rows.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
  })
}
