import { toAppDatabaseError } from '@/db/errors'

export async function guardDb<T>(operation: () => Promise<T>): Promise<T> {
  try {
    return await operation()
  } catch (error) {
    throw toAppDatabaseError(error)
  }
}
