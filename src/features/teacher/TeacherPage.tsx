import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { AppIcon } from '@/components/ui/AppIcon'
import { Label } from '@/components/ui/FormControls'
import { Checkbox } from '@/components/ui/Checkbox'
import { SimpleSelect } from '@/components/ui/Select'
import { LoadingSkeleton, EmptyState } from '@/components/ui/States'
import { useToast } from '@/components/ui/Toast'
import { useProfile } from '@/app/profile-context'
import { gradeEssays, listAttempts } from '@/db/repositories/assessments'
import { essayQuestions, multipleChoiceQuestions } from '@/content/assessment'
import { formatDateTime } from '@/lib/dates'
import type { AssessmentAttempt } from '@/types'

function AttemptReviewCard({
  attempt,
  profileName,
  onGraded,
}: {
  attempt: AssessmentAttempt
  profileName: string
  onGraded: () => Promise<void>
}) {
  const [open, setOpen] = useState(false)
  const [fisik, setFisik] = useState(attempt.essay1Grade?.fisik ?? false)
  const [pekerjaan, setPekerjaan] = useState(attempt.essay1Grade?.pekerjaan ?? false)
  const [sosial, setSosial] = useState(attempt.essay1Grade?.sosial ?? false)
  const [explanation, setExplanation] = useState(String(attempt.essay2Grade?.explanation ?? 0))
  const [example, setExample] = useState(String(attempt.essay2Grade?.example ?? 0))
  const [saving, setSaving] = useState(false)
  const { toast } = useToast()

  const save = async () => {
    setSaving(true)
    try {
      await gradeEssays(
        attempt.id,
        { fisik, pekerjaan, sosial },
        { explanation: Number(explanation), example: Number(example) },
      )
      await onGraded()
      toast({ title: 'Nilai uraian tersimpan', variant: 'success' })
      setOpen(false)
    } catch (error) {
      toast({
        title: 'Gagal menilai uraian',
        description: error instanceof Error ? error.message : 'Coba lagi.',
        variant: 'error',
      })
    } finally {
      setSaving(false)
    }
  }

  const correctCount = multipleChoiceQuestions.filter(
    (question) => attempt.answers.multipleChoice[String(question.id)] === question.answer,
  ).length

  return (
    <Card className="p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm font-extrabold text-primary">Evaluasi Sumatif</h3>
          <p className="mt-0.5 text-xs text-text-muted">
            {profileName} • {formatDateTime(attempt.submittedAt ?? attempt.createdAt)}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-1">
          <Badge variant={attempt.status === 'graded' ? 'success' : attempt.status === 'submitted' ? 'warning' : 'neutral'}>
            {attempt.status === 'graded' ? 'Sudah dinilai' : attempt.status === 'submitted' ? 'Menunggu uraian' : 'Dikerjakan'}
          </Badge>
          <Badge variant="primary">Total {attempt.totalScore ?? attempt.mcScore ?? 0}/100</Badge>
        </div>
      </div>

      <p className="mt-1.5 text-xs text-text-muted">
        PG benar {correctCount}/10 → {attempt.mcScore ?? 0}/80 • Uraian {attempt.essayScore ?? 0}/20
      </p>

      <Button
        size="sm"
        variant="ghost"
        className="mt-1.5"
        onClick={() => setOpen((value) => !value)}
        leftIcon={<AppIcon name={open ? 'chevron-up' : 'chevron-down'} size={15} />}
      >
        {open ? 'Sembunyikan' : 'Lihat jawaban & nilai uraian'}
      </Button>

      {open && (
        <div className="mt-2 space-y-2 border-t border-border/70 pt-2">
          {essayQuestions.map((question, index) => (
            <div key={question.id} className="rounded-[var(--radius-sm)] bg-bg/60 p-2.5">
              <p className="text-xs font-extrabold text-primary">
                Uraian {index + 1}: {question.prompt}
              </p>
              <p className="mt-1 text-sm whitespace-pre-wrap text-text">
                {attempt.answers.essays[String(question.id)]?.trim() || (
                  <span className="text-text-muted">Tidak dijawab.</span>
                )}
              </p>
              <p className="mt-1 text-[11px] text-text-muted">
                <strong>Kunci/pedoman:</strong> {question.guidance} ({question.scoring})
              </p>
            </div>
          ))}

          <fieldset className="rounded-[var(--radius-sm)] border border-border p-2.5">
            <legend className="px-1 text-xs font-extrabold text-primary">
              Uraian 1: perbedaan yang tepat (3,33 poin masing-masing, maks. 10)
            </legend>
            <div className="mt-1 grid gap-1.5 sm:grid-cols-3">
              {[
                { label: 'Lingkungan fisik', value: fisik, set: setFisik },
                { label: 'Pekerjaan', value: pekerjaan, set: setPekerjaan },
                { label: 'Hubungan sosial', value: sosial, set: setSosial },
              ].map((criterion) => {
                const criterionId = `essay1-${attempt.id}-${criterion.label}`
                return (
                  <div
                    key={criterion.label}
                    className="flex min-h-11 items-center gap-2 rounded-[var(--radius-sm)] bg-surface px-2.5 text-sm"
                  >
                    <Checkbox
                      id={criterionId}
                      checked={criterion.value}
                      onCheckedChange={(checked) => criterion.set(checked === true)}
                    />
                    <label htmlFor={criterionId} className="cursor-pointer">
                      {criterion.label}
                    </label>
                  </div>
                )
              })}
            </div>
          </fieldset>

          <div className="rounded-[var(--radius-sm)] border border-border p-2.5">
            <p className="text-xs font-extrabold text-primary">Uraian 2: penjelasan & contoh</p>
            <div className="mt-1 grid gap-2 sm:grid-cols-2">
              <div>
                <Label className="mb-1 block text-[11px]">Penjelasan logis (0–5)</Label>
                <SimpleSelect
                  label="Penjelasan logis"
                  value={explanation}
                  onValueChange={setExplanation}
                  options={[0, 1, 2, 3, 4, 5].map((n) => ({ value: String(n), label: `${n} poin` }))}
                />
              </div>
              <div>
                <Label className="mb-1 block text-[11px]">Contoh tepat (0–5)</Label>
                <SimpleSelect
                  label="Contoh tepat"
                  value={example}
                  onValueChange={setExample}
                  options={[0, 1, 2, 3, 4, 5].map((n) => ({ value: String(n), label: `${n} poin` }))}
                />
              </div>
            </div>
          </div>

          <Button size="sm" onClick={() => void save()} loading={saving} leftIcon={<AppIcon name="award" size={15} />}>
            Simpan nilai uraian
          </Button>
        </div>
      )}
    </Card>
  )
}

export function TeacherPage() {
  const { profile, profiles, switchProfile } = useProfile()
  const [attempts, setAttempts] = useState<AssessmentAttempt[]>([])
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    try {
      setAttempts(await listAttempts())
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const profileName = useMemo(() => {
    const map = new Map(profiles.map((entry) => [entry.id, entry.displayName]))
    return (id: string) => map.get(id) ?? 'Profil lokal'
  }, [profiles])

  const finishedAttempts = attempts.filter((attempt) => attempt.status !== 'in_progress')
  const pendingEssays = finishedAttempts.filter((attempt) => attempt.status === 'submitted').length
  const gradedAttempts = finishedAttempts.filter((attempt) => attempt.status === 'graded').length

  return (
    <div>
      <PageHeader
        eyebrow="Untuk guru"
        title="Mode Guru lokal"
        description="Meninjau hasil evaluasi, memberi umpan balik, dan menilai uraian pada perangkat yang sama. Tidak ada dashboard lintas perangkat."
        breadcrumbs={[{ label: 'Beranda', to: '/belajar' }, { label: 'Mode Guru' }]}
        actions={<Badge variant="warning" dot>Hanya perangkat ini</Badge>}
      />

      <Card className="mb-4" variant="muted">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-extrabold tracking-wide text-text-muted uppercase">Profil aktif di perangkat ini</p>
            <p className="truncate text-base font-extrabold text-primary">
              {profile?.displayName ?? 'Siswa'} {profile?.classLabel ? `• ${profile.classLabel}` : ''}
            </p>
          </div>
          <div className="w-full sm:w-64">
            <SimpleSelect
              label="Pilih profil"
              value={profile?.id ?? ''}
              onValueChange={(id) => void switchProfile(id)}
              options={profiles.map((entry) => ({
                value: entry.id,
                label: `${entry.displayName}${entry.classLabel ? ` • ${entry.classLabel}` : ''}`,
              }))}
              placeholder="Pilih profil…"
            />
          </div>
        </div>
        <p className="mt-2 flex items-start gap-1.5 text-[11px] leading-relaxed text-text-muted">
          <AppIcon name="shield" size={13} className="mt-0.5 shrink-0" />
          Profil lokal bukan akun aman. Siapa pun yang memakai browser ini dapat membuka data. Gunakan
          perangkat yang kamu percaya.
        </p>
      </Card>

      <div className="mb-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {[
          ['users', 'Profil', profiles.length],
          ['target', 'Evaluasi selesai', finishedAttempts.length],
          ['clock', 'Uraian menunggu', pendingEssays],
          ['award', 'Sudah dinilai', gradedAttempts],
        ].map(([icon, label, value]) => (
          <Card key={String(label)} className="p-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-primary-soft text-primary">
              <AppIcon name={icon as 'users' | 'target' | 'clock' | 'award'} size={16} />
            </span>
            <p className="mt-1 text-xl font-extrabold text-primary">{value}</p>
            <p className="text-[11px] font-bold text-text-muted">{label}</p>
          </Card>
        ))}
      </div>

      <section aria-labelledby="attempt-list">
        <h2 id="attempt-list" className="mb-2 flex items-center gap-2 text-lg font-extrabold text-primary">
          <AppIcon name="target" size={19} /> Evaluasi sumatif
        </h2>

        {loading ? (
          <LoadingSkeleton lines={4} />
        ) : finishedAttempts.length === 0 ? (
          <EmptyState
            icon="target"
            title="Belum ada evaluasi"
            description="Hasil evaluasi yang dikirim pada perangkat ini akan tampil di sini."
            action={
              <Button asChild>
                <Link to="/evaluasi">Buka evaluasi</Link>
              </Button>
            }
          />
        ) : (
          <div className="space-y-2.5">
            {finishedAttempts.map((attempt) => (
              <AttemptReviewCard
                key={attempt.id}
                attempt={attempt}
                profileName={profileName(attempt.profileId)}
                onGraded={load}
              />
            ))}
          </div>
        )}
      </section>

      <Card className="mt-4" variant="muted">
        <h2 className="flex items-center gap-2 text-sm font-extrabold text-primary">
          <AppIcon name="hard-drive" size={17} /> Data & cadangan
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-text-muted">
          Semua data tersimpan di IndexedDB browser ini. Buat cadangan JSON secara berkala melalui
          halaman Pengaturan agar data tidak hilang jika data situs dihapus.
        </p>
        <Button asChild size="sm" variant="outline" className="mt-2">
          <Link to="/pengaturan">
            <AppIcon name="settings" size={15} /> Buka Pengaturan
          </Link>
        </Button>
      </Card>
    </div>
  )
}
