import { db, type LearningAppDatabase } from '@/db/database'
import { guardDb } from '@/db/repositories/common'

export async function deleteAllLocalData(database: LearningAppDatabase = db): Promise<void> {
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
        await Promise.all([
          database.localProfiles.clear(),
          database.learningProgress.clear(),
          database.worksheetSubmissions.clear(),
          database.assessmentAttempts.clear(),
          database.reflections.clear(),
          database.appSettings.clear(),
          database.gameProgress.clear(),
        ])
      },
    ),
  )
}
