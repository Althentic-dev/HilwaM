import { afterEach, describe, expect, it } from 'vitest'
import { LearningAppDatabase } from '@/db/database'
import {
  ensureActiveProfile,
  listProfiles,
  updateProfile,
} from '@/db/repositories/profiles'
import { getProgress, markContentCompleted, saveProgress } from '@/db/repositories/progress'
import {
  getWorksheetSubmission,
  saveWorksheetDraft,
  submitWorksheet,
} from '@/db/repositories/worksheets'
import {
  getOrCreateAttempt,
  gradeEssays,
  saveAttemptAnswers,
  submitAttempt,
} from '@/db/repositories/assessments'
import { getReflection, saveReflection } from '@/db/repositories/reflections'
import { getSetting, setSetting } from '@/db/repositories/settings'
import { recordGameResult } from '@/db/repositories/games'
import { buildBackup, importBackup, parseBackupText } from '@/db/backup'
import { multipleChoiceQuestions } from '@/content/assessment'
import type { AssessmentAnswers } from '@/types'

let counter = 0
const openDatabases: LearningAppDatabase[] = []

function makeDb(): LearningAppDatabase {
  const database = new LearningAppDatabase(`hilwam-test-${Date.now()}-${counter++}`)
  openDatabases.push(database)
  return database
}

afterEach(async () => {
  await Promise.all(openDatabases.splice(0).map((database) => database.delete()))
})

const correctAnswers: AssessmentAnswers = {
  multipleChoice: Object.fromEntries(
    multipleChoiceQuestions.map((question) => [String(question.id), question.answer]),
  ),
  essays: { '1': 'Jawaban uraian satu', '2': 'Jawaban uraian dua' },
}

describe('repository profil dan progres', () => {
  it('membuat profil awal dan menyimpan progres', async () => {
    const database = makeDb()
    const profile = await ensureActiveProfile(database)
    expect(profile.displayName).toBe('Siswa')
    expect(await listProfiles(database)).toHaveLength(1)

    await updateProfile(profile.id, { displayName: 'Dika', classLabel: 'IV A' }, database)
    const [updated] = await listProfiles(database)
    expect(updated.displayName).toBe('Dika')
    expect(updated.classLabel).toBe('IV A')

    await saveProgress(
      { profileId: profile.id, contentKey: 'materi:pengantar', status: 'in_progress', progressPercent: 40 },
      database,
    )
    await markContentCompleted(profile.id, 'materi:pengantar', database)
    const progress = await getProgress(profile.id, 'materi:pengantar', database)
    expect(progress?.status).toBe('completed')
    expect(progress?.progressPercent).toBe(100)
  })
})

describe('repository LKPD', () => {
  it('menyimpan draft, mengirim, dan tidak kembali ke draft setelah terkirim', async () => {
    const database = makeDb()
    const profile = await ensureActiveProfile(database)

    const draft = await saveWorksheetDraft(
      { profileId: profile.id, worksheetKey: 'lkpd-1', answers: { 'a.a1': 'desa' } },
      database,
    )
    expect(draft.status).toBe('draft')

    const submitted = await submitWorksheet(
      profile.id,
      'lkpd-1',
      { 'a.a1': 'desa' },
      database,
    )
    expect(submitted.status).toBe('submitted')
    expect(submitted.submittedAt).toBeTruthy()

    const afterEdit = await saveWorksheetDraft(
      { profileId: profile.id, worksheetKey: 'lkpd-1', answers: { 'a.a1': 'kota' } },
      database,
    )
    expect(afterEdit.status).toBe('submitted')
    expect((await getWorksheetSubmission(profile.id, 'lkpd-1', database))?.answers['a.a1']).toBe('kota')
  })
})

describe('repository evaluasi', () => {
  it('menghitung PG, menyimpan, lalu menilai uraian secara manual', async () => {
    const database = makeDb()
    const profile = await ensureActiveProfile(database)
    const attempt = await getOrCreateAttempt(profile.id, database)

    await saveAttemptAnswers(attempt.id, correctAnswers, database)
    const submitted = await submitAttempt(attempt.id, database)
    expect(submitted?.mcScore).toBe(80)
    expect(submitted?.status).toBe('submitted')

    const graded = await gradeEssays(
      attempt.id,
      { fisik: true, pekerjaan: true, sosial: true },
      { explanation: 5, example: 5 },
      database,
    )
    expect(graded?.status).toBe('graded')
    expect(graded?.essayScore).toBe(20)
    expect(graded?.totalScore).toBe(100)
  })
})

describe('repository refleksi dan pengaturan', () => {
  it('menyimpan refleksi dan pengaturan', async () => {
    const database = makeDb()
    const profile = await ensureActiveProfile(database)

    await saveReflection(
      { profileId: profile.id, reflectionKey: 'student', answers: { q0: 'Seru' } },
      database,
    )
    expect((await getReflection(profile.id, 'student', database))?.answers.q0).toBe('Seru')

    await setSetting('theme', { mode: 'warm' }, database)
    expect(await getSetting('theme', database)).toEqual({ mode: 'warm' })
  })
})

describe('backup export → import', () => {
  it('melakukan round-trip replace ke database baru', async () => {
    const source = makeDb()
    const profile = await ensureActiveProfile(source)
    await markContentCompleted(profile.id, 'materi:pengantar', source)
    await saveWorksheetDraft(
      { profileId: profile.id, worksheetKey: 'lkpd-1', answers: { 'a.a1': 'desa' } },
      source,
    )
    const attempt = await getOrCreateAttempt(profile.id, source)
    await saveAttemptAnswers(attempt.id, correctAnswers, source)
    await recordGameResult(
      { profileId: profile.id, gameKey: 'quiz', stars: 2, score: 70 },
      source,
    )

    const backup = await buildBackup(source)
    const parsed = parseBackupText(JSON.stringify(backup))
    const target = makeDb()
    const summary = await importBackup(parsed, 'replace', target)

    expect(summary.mode).toBe('replace')
    expect(await target.localProfiles.count()).toBe(1)
    expect(await target.learningProgress.count()).toBe(1)
    expect(await target.worksheetSubmissions.count()).toBe(1)
    expect(await target.assessmentAttempts.count()).toBe(1)
    expect(await target.gameProgress.count()).toBe(1)
    expect((await listProfiles(target))[0].displayName).toBe('Siswa')
  })

  it('merge tidak menimpa record yang lebih baru dan idempoten', async () => {
    const source = makeDb()
    const profile = await ensureActiveProfile(source)
    const backup = parseBackupText(JSON.stringify(await buildBackup(source)))

    const target = makeDb()
    await importBackup(backup, 'merge', target)
    await new Promise((resolve) => setTimeout(resolve, 5))
    await updateProfile(profile.id, { displayName: 'Nama Lebih Baru' }, target)

    const second = await importBackup(backup, 'merge', target)
    expect(second.skipped).toBeGreaterThanOrEqual(1)
    expect((await listProfiles(target))[0].displayName).toBe('Nama Lebih Baru')

    const third = await importBackup(backup, 'merge', target)
    expect(third.added).toBe(0)
  })
})
