import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { AppIcon } from '@/components/ui/AppIcon'
import { Field, Input, Label } from '@/components/ui/FormControls'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/Dialog'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { useToast } from '@/components/ui/Toast'
import { useProfile } from '@/app/profile-context'
import { useStorageEstimate, formatBytes } from '@/hooks/useStorageEstimate'
import { useInstallPrompt } from '@/hooks/useInstallPrompt'
import {
  BackupValidationError,
  exportBackup,
  importBackup,
  readBackupFile,
  type ImportMode,
} from '@/db/backup'
import { deleteAllLocalData } from '@/db/repositories/maintenance'
import { formatDateTime } from '@/lib/dates'
import type { BackupFile } from '@/types'

const profileSchema = z.object({
  displayName: z.string().trim().min(1, 'Nama panggilan wajib diisi.').max(40, 'Maksimal 40 karakter.'),
  classLabel: z.string().trim().max(30, 'Maksimal 30 karakter.').optional(),
})

type ProfileFormValues = z.infer<typeof profileSchema>

export function SettingsPage() {
  const { profile, profiles, refresh, saveProfile, addProfile, switchProfile } = useProfile()
  const storage = useStorageEstimate()
  const { canInstall, installed, promptInstall } = useInstallPrompt()
  const { toast } = useToast()

  const [addOpen, setAddOpen] = useState(false)
  const [newName, setNewName] = useState('')
  const [newClass, setNewClass] = useState('')
  const [adding, setAdding] = useState(false)

  const fileInputRef = useRef<HTMLInputElement>(null)
  const [pendingBackup, setPendingBackup] = useState<BackupFile | null>(null)
  const [pendingFileName, setPendingFileName] = useState('')
  const [importMode, setImportMode] = useState<ImportMode>('merge')
  const [importError, setImportError] = useState<{ message: string; issues: string[] } | null>(null)
  const [confirmImportOpen, setConfirmImportOpen] = useState(false)
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false)
  const [importing, setImporting] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { displayName: '', classLabel: '' },
  })

  useEffect(() => {
    reset({ displayName: profile?.displayName ?? '', classLabel: profile?.classLabel ?? '' })
  }, [profile, reset])

  const onSubmitProfile = async (values: ProfileFormValues) => {
    try {
      await saveProfile(values)
      toast({ title: 'Profil tersimpan', variant: 'success' })
      reset(values)
    } catch (error) {
      toast({
        title: 'Gagal menyimpan profil',
        description: error instanceof Error ? error.message : 'Coba lagi.',
        variant: 'error',
      })
    }
  }

  const handleAddProfile = async () => {
    if (!newName.trim()) return
    setAdding(true)
    try {
      await addProfile(newName, newClass)
      toast({ title: 'Profil baru dibuat', description: 'Profil langsung aktif.', variant: 'success' })
      setAddOpen(false)
      setNewName('')
      setNewClass('')
    } catch (error) {
      toast({
        title: 'Gagal membuat profil',
        description: error instanceof Error ? error.message : 'Coba lagi.',
        variant: 'error',
      })
    } finally {
      setAdding(false)
    }
  }

  const handleExport = async () => {
    try {
      await exportBackup()
      toast({
        title: 'Cadangan diunduh',
        description: 'Simpan file JSON di tempat aman. File berisi data belajar di perangkat ini.',
        variant: 'success',
      })
    } catch (error) {
      toast({
        title: 'Gagal membuat cadangan',
        description: error instanceof Error ? error.message : 'Coba lagi.',
        variant: 'error',
      })
    }
  }

  const handleFile = async (file: File | undefined) => {
    if (!file) return
    setImportError(null)
    try {
      const backup = await readBackupFile(file)
      setPendingBackup(backup)
      setPendingFileName(file.name)
    } catch (error) {
      setPendingBackup(null)
      if (error instanceof BackupValidationError) {
        setImportError({ message: error.message, issues: error.issues })
      } else {
        setImportError({
          message: error instanceof Error ? error.message : 'File tidak dapat dibaca.',
          issues: [],
        })
      }
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const handleImport = async () => {
    if (!pendingBackup) return
    setImporting(true)
    try {
      const summary = await importBackup(pendingBackup, importMode)
      await refresh()
      storage.refresh()
      setConfirmImportOpen(false)
      setPendingBackup(null)
      setPendingFileName('')
      toast({
        title: 'Cadangan dipulihkan',
        description: `${summary.added} data ditambahkan, ${summary.updated} diperbarui, ${summary.skipped} dilewati (${summary.mode === 'replace' ? 'ganti total' : 'gabung'}).`,
        variant: 'success',
      })
    } catch (error) {
      setConfirmImportOpen(false)
      toast({
        title: 'Gagal memulihkan cadangan',
        description: error instanceof Error ? error.message : 'Coba lagi.',
        variant: 'error',
      })
    } finally {
      setImporting(false)
    }
  }

  const handleDeleteAll = async () => {
    setDeleting(true)
    try {
      await deleteAllLocalData()
      await refresh()
      storage.refresh()
      setConfirmDeleteOpen(false)
      toast({
        title: 'Semua data lokal dihapus',
        description: 'Profil baru akan dibuat saat aplikasi digunakan lagi.',
        variant: 'success',
      })
    } catch (error) {
      toast({
        title: 'Gagal menghapus data',
        description: error instanceof Error ? error.message : 'Coba lagi.',
        variant: 'error',
      })
    } finally {
      setDeleting(false)
    }
  }

  const requestPersistentStorage = async () => {
    if (!navigator.storage?.persist) {
      toast({ title: 'Browser tidak mendukung penyimpanan permanen', variant: 'warning' })
      return
    }
    try {
      const granted = await navigator.storage.persist()
      storage.refresh()
      toast({
        title: granted ? 'Penyimpanan permanen aktif' : 'Penyimpanan permanen ditolak browser',
        description: granted
          ? 'Browser diminta tidak menghapus data situs ini secara otomatis.'
          : 'Tetap buat cadangan JSON secara berkala.',
        variant: granted ? 'success' : 'warning',
      })
    } catch (error) {
      toast({
        title: 'Gagal meminta penyimpanan permanen',
        description: error instanceof Error ? error.message : 'Coba lagi.',
        variant: 'error',
      })
    }
  }

  return (
    <div>
      <PageHeader
        eyebrow="Perangkat & data"
        title="Pengaturan"
        description="Atur profil lokal, cadangan data, dan penyimpanan. Tidak ada akun online atau pengaturan cloud."
        breadcrumbs={[{ label: 'Beranda', to: '/belajar' }, { label: 'Pengaturan' }]}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card variant="lesson" className="min-w-0">
          <h2 className="mb-1 flex items-center gap-2 text-base font-extrabold text-primary">
            <AppIcon name="user" size={18} /> Profil lokal
          </h2>
          <p className="mb-3 text-xs leading-relaxed text-text-muted">
            Profil hanya membedakan data di browser ini. Ini bukan akun aman.
          </p>
          <form onSubmit={handleSubmit(onSubmitProfile)} className="space-y-3" noValidate>
            <Field label="Nama panggilan" error={errors.displayName?.message} required>
              {({ id, describedBy }) => (
                <Input
                  id={id}
                  aria-describedby={describedBy}
                  aria-invalid={Boolean(errors.displayName) || undefined}
                  maxLength={40}
                  placeholder="Contoh: Dika"
                  {...register('displayName')}
                />
              )}
            </Field>
            <Field label="Kelas (opsional)" error={errors.classLabel?.message} hint="Contoh: IV A">
              {({ id, describedBy }) => (
                <Input
                  id={id}
                  aria-describedby={describedBy}
                  maxLength={30}
                  placeholder="IV A"
                  {...register('classLabel')}
                />
              )}
            </Field>
            <div className="flex flex-wrap gap-2">
              <Button type="submit" size="sm" loading={isSubmitting} disabled={!isDirty}>
                Simpan profil
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setAddOpen(true)}
                leftIcon={<AppIcon name="plus" size={15} />}
              >
                Tambah profil
              </Button>
            </div>
          </form>

          {profiles.length > 0 && (
            <div className="mt-4 border-t border-border/70 pt-3">
              <p className="mb-1.5 text-xs font-extrabold tracking-wide text-text-muted uppercase">
                Pilih profil aktif
              </p>
              <ul className="space-y-1.5">
                {profiles.map((entry) => (
                  <li key={entry.id} className="flex items-center justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-2 text-sm">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                        <AppIcon name="user" size={15} />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-bold text-text">{entry.displayName}</span>
                        <span className="block truncate text-[11px] text-text-muted">
                          {entry.classLabel ?? 'Tanpa kelas'}
                        </span>
                      </span>
                    </span>
                    {entry.id === profile?.id ? (
                      <Badge variant="success">Aktif</Badge>
                    ) : (
                      <Button size="sm" variant="ghost" onClick={() => void switchProfile(entry.id)}>
                        Pilih
                      </Button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Card>

        <Card variant="lesson" className="min-w-0">
          <h2 className="mb-1 flex items-center gap-2 text-base font-extrabold text-primary">
            <AppIcon name="hard-drive" size={18} /> Penyimpanan perangkat
          </h2>
          <p className="text-xs leading-relaxed text-text-muted">
            Data belajar disimpan di IndexedDB browser ini. Menghapus data situs, berganti browser,
            atau berganti perangkat membuat data tidak tersedia.
          </p>
          <div className="mt-3 rounded-[var(--radius-md)] bg-bg/70 p-3">
            <div className="flex items-center justify-between gap-2 text-xs font-bold text-text">
              <span>Terpakai {formatBytes(storage.usage)}</span>
              <span className="text-text-muted">Kuota ± {formatBytes(storage.quota)}</span>
            </div>
            <ProgressBar
              value={storage.quota ? (storage.usage / storage.quota) * 100 : 0}
              className="mt-1.5"
              tone="success"
            />
            <p className="mt-1.5 flex items-center gap-1 text-[11px] text-text-muted">
              <AppIcon name={storage.persisted ? 'shield' : 'info'} size={12} />
              {storage.persisted
                ? 'Penyimpanan permanen aktif.'
                : 'Penyimpanan permanen belum aktif; browser dapat menghapus data saat ruang menipis.'}
            </p>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button size="sm" variant="outline" onClick={() => void requestPersistentStorage()} leftIcon={<AppIcon name="shield" size={15} />}>
              Minta penyimpanan permanen
            </Button>
            <Button size="sm" variant="ghost" onClick={storage.refresh} leftIcon={<AppIcon name="refresh" size={15} />}>
              Perbarui
            </Button>
          </div>
          {canInstall && !installed && (
            <div className="mt-3 rounded-[var(--radius-md)] border border-border p-2.5">
              <p className="text-xs font-bold text-primary">Pasang sebagai aplikasi</p>
              <p className="text-[11px] text-text-muted">Akses lebih cepat dan bisa dibuka offline setelah cache awal.</p>
              <Button size="sm" variant="secondary" className="mt-1.5" onClick={() => void promptInstall()} leftIcon={<AppIcon name="download" size={15} />}>
                Pasang aplikasi
              </Button>
            </div>
          )}
        </Card>

        <Card variant="lesson" className="min-w-0">
          <h2 className="mb-1 flex items-center gap-2 text-base font-extrabold text-primary">
            <AppIcon name="file-json" size={18} /> Cadangan data (JSON)
          </h2>
          <p className="text-xs leading-relaxed text-text-muted">
            Ekspor file JSON lalu simpan sendiri di tempat aman. Untuk memindahkan data ke perangkat
            lain, impor file tersebut di perangkat tujuan. Tidak ada backup otomatis.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button size="sm" onClick={() => void handleExport()} leftIcon={<AppIcon name="download" size={15} />}>
              Ekspor cadangan
            </Button>
            <label className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-[var(--radius-sm)] border-2 border-primary/25 bg-surface px-3.5 text-sm font-bold text-primary transition hover:border-primary hover:bg-primary-soft/60">
              <AppIcon name="upload" size={15} />
              Pilih file impor
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                className="sr-only"
                onChange={(event) => void handleFile(event.target.files?.[0])}
              />
            </label>
          </div>

          {importError && (
            <div role="alert" className="mt-3 rounded-[var(--radius-md)] border border-danger/30 bg-danger-soft p-3 text-xs text-danger">
              <p className="font-extrabold">{importError.message}</p>
              {importError.issues.length > 0 && (
                <ul className="mt-1 list-disc space-y-0.5 pl-4">
                  {importError.issues.map((issue) => (
                    <li key={issue}>{issue}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {pendingBackup && (
            <div className="mt-3 rounded-[var(--radius-md)] border border-accent/40 bg-accent-soft/40 p-3">
              <p className="text-xs font-extrabold text-primary">File siap diimpor: {pendingFileName}</p>
              <p className="mt-0.5 text-[11px] text-text-muted">
                Dibuat {formatDateTime(pendingBackup.exportedAt)} • {pendingBackup.data.localProfiles.length} profil •{' '}
                {pendingBackup.data.worksheetSubmissions.length} LKPD • {pendingBackup.data.assessmentAttempts.length} evaluasi •{' '}
                {pendingBackup.data.gameProgress.length} progres game
              </p>
              <fieldset className="mt-2">
                <legend className="mb-1 text-xs font-bold text-text">Cara impor</legend>
                <div className="grid gap-1.5 sm:grid-cols-2">
                  {[
                    {
                      value: 'merge' as const,
                      title: 'Gabung (merge)',
                      description: 'Tambahkan data baru; data yang lebih baru dipertahankan.',
                    },
                    {
                      value: 'replace' as const,
                      title: 'Ganti total (replace)',
                      description: 'Hapus semua data saat ini lalu pulihkan isi file.',
                    },
                  ].map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={importMode === option.value}
                      onClick={() => setImportMode(option.value)}
                      className={`cursor-pointer rounded-[var(--radius-sm)] border-2 p-2.5 text-left transition ${
                        importMode === option.value
                          ? 'border-primary bg-primary-soft/60'
                          : 'border-border bg-surface hover:border-primary/40'
                      }`}
                    >
                      <span className="text-xs font-extrabold text-primary">{option.title}</span>
                      <span className="mt-0.5 block text-[11px] leading-snug text-text-muted">{option.description}</span>
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="mt-2 flex flex-wrap gap-2">
                <Button size="sm" onClick={() => setConfirmImportOpen(true)} leftIcon={<AppIcon name="upload" size={15} />}>
                  Impor sekarang
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setPendingBackup(null)}>
                  Batal
                </Button>
              </div>
            </div>
          )}
        </Card>

        <Card variant="muted" className="min-w-0 border-danger/30">
          <h2 className="mb-1 flex items-center gap-2 text-base font-extrabold text-danger">
            <AppIcon name="alert-triangle" size={18} /> Hapus semua data lokal
          </h2>
          <p className="text-xs leading-relaxed text-text-muted">
            Menghapus profil, progres, LKPD, evaluasi, dan refleksi pada browser ini. Tindakan ini
            tidak dapat dibatalkan. Ekspor cadangan terlebih dahulu jika data masih dibutuhkan.
          </p>
          <Button size="sm" variant="destructive" className="mt-3" onClick={() => setConfirmDeleteOpen(true)} leftIcon={<AppIcon name="trash" size={15} />}>
            Hapus semua data
          </Button>
        </Card>
      </div>

      <p className="mt-5 flex items-start gap-1.5 text-[11px] leading-relaxed text-text-muted">
        <AppIcon name="info" size={13} className="mt-0.5 shrink-0" />
        Petualangan Interaksi Sosial v1.1.0 • Tanpa server, tanpa analitik, tanpa akun. Data hanya
        berada di perangkat ini.
      </p>

      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Tambah profil lokal</DialogTitle>
            <DialogDescription>
              Gunakan nama panggilan. Jangan isi data pribadi yang tidak diperlukan.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label htmlFor="new-profile-name" className="mb-1 block">
                Nama panggilan
              </Label>
              <Input
                id="new-profile-name"
                value={newName}
                onChange={(event) => setNewName(event.target.value)}
                maxLength={40}
                placeholder="Contoh: Nadia"
              />
            </div>
            <div>
              <Label htmlFor="new-profile-class" className="mb-1 block">
                Kelas (opsional)
              </Label>
              <Input
                id="new-profile-class"
                value={newClass}
                onChange={(event) => setNewClass(event.target.value)}
                maxLength={30}
                placeholder="IV B"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddOpen(false)}>
              Batal
            </Button>
            <Button onClick={() => void handleAddProfile()} loading={adding} disabled={!newName.trim()}>
              Buat profil
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={confirmImportOpen}
        onOpenChange={setConfirmImportOpen}
        title={importMode === 'replace' ? 'Ganti seluruh data dengan file ini?' : 'Gabungkan data dari file ini?'}
        description={
          <div className="space-y-1.5">
            <p>
              {importMode === 'replace'
                ? 'Semua data saat ini dihapus lalu diganti dengan isi file cadangan.'
                : 'Data baru ditambahkan. Data lama yang lebih baru tidak akan ditimpa.'}
            </p>
            <p className="font-bold">Pastikan file berasal dari sumber yang kamu percaya.</p>
          </div>
        }
        confirmLabel={importMode === 'replace' ? 'Ya, ganti total' : 'Ya, gabungkan'}
        destructive={importMode === 'replace'}
        loading={importing}
        onConfirm={() => void handleImport()}
      />

      <ConfirmDialog
        open={confirmDeleteOpen}
        onOpenChange={setConfirmDeleteOpen}
        title="Hapus semua data lokal?"
        description={
          <div className="space-y-1.5">
            <p>
              Seluruh profil, progres, jawaban LKPD, evaluasi, dan refleksi pada browser ini akan
              dihapus permanen. Tindakan ini tidak dapat dibatalkan.
            </p>
            <p className="font-bold text-danger">Sudah membuat cadangan? Jika belum, batalkan dan ekspor terlebih dahulu.</p>
          </div>
        }
        confirmLabel="Ya, hapus permanen"
        destructive
        loading={deleting}
        onConfirm={() => void handleDeleteAll()}
      />
    </div>
  )
}
