export type DatabaseErrorKind =
  | 'quota'
  | 'blocked'
  | 'version'
  | 'transaction'
  | 'corrupt'
  | 'unknown'

export class AppDatabaseError extends Error {
  readonly kind: DatabaseErrorKind

  constructor(kind: DatabaseErrorKind, message: string, options?: ErrorOptions) {
    super(message, options)
    this.name = 'AppDatabaseError'
    this.kind = kind
  }
}

function isQuotaError(error: unknown): boolean {
  if (!(error instanceof Error)) return false
  return (
    error.name === 'QuotaExceededError' ||
    error.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
    /quota/i.test(error.message)
  )
}

export function toAppDatabaseError(error: unknown): AppDatabaseError {
  if (error instanceof AppDatabaseError) return error

  const name = error instanceof Error ? error.name : ''
  const message = error instanceof Error ? error.message : String(error)

  if (isQuotaError(error)) {
    return new AppDatabaseError(
      'quota',
      'Penyimpanan perangkat penuh. Hapus data lama atau ekspor cadangan terlebih dahulu.',
      { cause: error },
    )
  }
  if (name === 'BlockedError' || /blocked/i.test(message)) {
    return new AppDatabaseError(
      'blocked',
      'Database sedang dipakai tab lain. Tutup tab aplikasi lain lalu coba lagi.',
      { cause: error },
    )
  }
  if (name === 'VersionError' || name === 'SchemaError') {
    return new AppDatabaseError(
      'version',
      'Versi database tidak cocok. Muat ulang halaman untuk memperbarui aplikasi.',
      { cause: error },
    )
  }
  if (name === 'DatabaseClosedError' || name === 'InvalidStateError') {
    return new AppDatabaseError(
      'corrupt',
      'Database tidak dapat dibuka. Coba muat ulang, atau pulihkan dari file cadangan.',
      { cause: error },
    )
  }
  if (name === 'AbortError' || name === 'TransactionInactiveError') {
    return new AppDatabaseError(
      'transaction',
      'Penyimpanan gagal diselesaikan. Perubahan terakhir belum tersimpan.',
      { cause: error },
    )
  }
  return new AppDatabaseError('unknown', 'Terjadi kesalahan penyimpanan lokal.', {
    cause: error,
  })
}
