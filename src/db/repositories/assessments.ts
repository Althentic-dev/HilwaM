import { db, type LearningAppDatabase } from '@/db/database'
import { guardDb } from '@/db/repositories/common'
import { createId, nowIso } from '@/lib/ids'
import {
  computeEssayScore,
  computeTotalScore,
  gradeAttempt,
  scoreEssay1,
  scoreEssay2,
  scoreMultipleChoice,
} from '@/lib/scoring'
import type {
  AssessmentAnswers,
  AssessmentAttempt,
  Essay1Grade,
  Essay2Grade,
} from '@/types'

export const emptyAssessmentAnswers = (): AssessmentAnswers => ({
  multipleChoice: {},
  essays: {},
})

export async function getInProgressAttempt(
  profileId: string,
  database: LearningAppDatabase = db,
): Promise<AssessmentAttempt | undefined> {
  return guardDb(async () => {
    const attempts = await database.assessmentAttempts
      .where('profileId')
      .equals(profileId)
      .filter((attempt) => attempt.status === 'in_progress')
      .toArray()
    attempts.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    return attempts[0]
  })
}

export async function getOrCreateAttempt(
  profileId: string,
  database: LearningAppDatabase = db,
): Promise<AssessmentAttempt> {
  const existing = await getInProgressAttempt(profileId, database)
  if (existing) return existing
  return guardDb(async () => {
    const attempt: AssessmentAttempt = {
      id: createId('attempt'),
      profileId,
      answers: emptyAssessmentAnswers(),
      status: 'in_progress',
      createdAt: nowIso(),
    }
    await database.assessmentAttempts.add(attempt)
    return attempt
  })
}

export async function getAttempt(
  id: string,
  database: LearningAppDatabase = db,
): Promise<AssessmentAttempt | undefined> {
  return guardDb(() => database.assessmentAttempts.get(id))
}

export async function saveAttemptAnswers(
  id: string,
  answers: AssessmentAnswers,
  database: LearningAppDatabase = db,
): Promise<void> {
  return guardDb(async () => {
    const attempt = await database.assessmentAttempts.get(id)
    if (!attempt || attempt.status !== 'in_progress') return
    await database.assessmentAttempts.update(id, { answers })
  })
}

export async function submitAttempt(
  id: string,
  database: LearningAppDatabase = db,
): Promise<AssessmentAttempt | undefined> {
  return guardDb(() =>
    database.transaction('rw', database.assessmentAttempts, async () => {
      const attempt = await database.assessmentAttempts.get(id)
      if (!attempt) return undefined
      if (attempt.status !== 'in_progress') return attempt
      const mcScore = scoreMultipleChoice(attempt.answers.multipleChoice)
      const updated: AssessmentAttempt = {
        ...attempt,
        mcScore,
        essayScore: 0,
        totalScore: mcScore,
        status: 'submitted',
        submittedAt: nowIso(),
      }
      await database.assessmentAttempts.put(updated)
      return updated
    }),
  )
}

export async function gradeEssays(
  id: string,
  essay1Grade: Essay1Grade,
  essay2Grade: Essay2Grade,
  database: LearningAppDatabase = db,
): Promise<AssessmentAttempt | undefined> {
  return guardDb(() =>
    database.transaction('rw', database.assessmentAttempts, async () => {
      const attempt = await database.assessmentAttempts.get(id)
      if (!attempt) return undefined
      const grade = gradeAttempt(attempt.answers, essay1Grade, essay2Grade)
      const updated: AssessmentAttempt = {
        ...attempt,
        essay1Grade,
        essay2Grade,
        mcScore: grade.mcScore,
        essayScore: grade.essayScore,
        totalScore: grade.totalScore,
        status: 'graded',
        gradedAt: nowIso(),
      }
      await database.assessmentAttempts.put(updated)
      return updated
    }),
  )
}

export async function listAttempts(
  profileId?: string,
  database: LearningAppDatabase = db,
): Promise<AssessmentAttempt[]> {
  return guardDb(async () => {
    const rows = profileId
      ? await database.assessmentAttempts.where('profileId').equals(profileId).toArray()
      : await database.assessmentAttempts.toArray()
    return rows.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  })
}

export async function getLatestFinishedAttempt(
  profileId: string,
  database: LearningAppDatabase = db,
): Promise<AssessmentAttempt | undefined> {
  const attempts = await listAttempts(profileId, database)
  return attempts.find((attempt) => attempt.status !== 'in_progress')
}

export { computeEssayScore, computeTotalScore, scoreEssay1, scoreEssay2 }
