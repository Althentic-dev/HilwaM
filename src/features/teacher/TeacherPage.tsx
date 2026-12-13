import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { AppIcon } from '@/components/ui/AppIcon'
import { Label, Textarea } from '@/components/ui/FormControls'
import { Checkbox } from '@/components/ui/Checkbox'
import { NumberStepper } from '@/components/ui/NumberStepper'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/Accordion'
import { SimpleSelect } from '@/components/ui/Select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs'
import { LoadingSkeleton, EmptyState } from '@/components/ui/States'
import { useToast } from '@/components/ui/Toast'
import { useProfile } from '@/app/profile-context'
import { listWorksheetSubmissions, reviewWorksheet } from '@/db/repositories/worksheets'
import { gradeEssays, listAttempts } from '@/db/repositories/assessments'
import { essayQuestions, multipleChoiceQuestions } from '@/content/assessment'
import { lkpd1, lkpd2, lkpd3 } from '@/content/worksheets'
import { karyaRubric } from '@/content/rubrics'
import { formatDateTime } from '@/lib/dates'
import type { AssessmentAttempt, WorksheetSubmission } from '@/types'

const worksheetTitles: Record<string, string> = {
  [lkpd1.key]: `LKPD 1 • ${lkpd1.shortTitle}`,
  [lkpd2.key]: `LKPD 2 • ${lkpd2.shortTitle}`,
  [lkpd3.key]: `LKPD 3 • ${lkpd3.shortTitle}`,
}

function answerLabel(key: string): string {
  if (key.startsWith('identity.')) return `Identitas (${key.replace('identity.', '')})`
  if (key.startsWith('a.')) return `Kegiatan A • ${key.slice(2)}`
  if (key.startsWith('b.')) return `Kegiatan B • ${key.slice(2)}`
  if (key.startsWith('c.')) return `Kegiatan C • ${key.slice(2)}`
  if (key === 'drawing.image') return 'Gambar miniatur'
  if (key.startsWith('drawing.')) return `Karya • ${key.replace('drawing.', '')}`
  return key
}

function renderAnswer(key: string, value: unknown) {
  if (key === 'drawing.image' && typeof value === 'string' && value.startsWith('data:image/')) {
    return (
      <div className="mt-1">
        <p className="text-xs text-text-muted">Gambar tersimpan (data tersimpan lokal)</p>
        <img
          src={value}
          alt="Karya gambar miniatur desa dan kota"
          className="mt-1 max-h-56 w-auto rounded-[var(--radius-sm)] border border-border bg-surface"
        />
      </div>
    )
  }
  const text = Array.isArray(value) ? value.join(', ') : typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')
  return <p className="mt-0.5 text-sm whitespace-pre-wrap text-text">{text || <span className="text-text-muted">(kosong)</span>}</p>
}

function WorksheetReviewCard({
  submission,
  profileName,
  onSaved,
}: {
  submission: WorksheetSubmission
  profileName: string
  onSaved: () => Promise<void>
}) {
  const [open, setOpen] = useState(false)
  const [score, setScore] = useState(String(submission.teacherScore ?? ''))
  const [notes, setNotes] = useState(submission.teacherNotes ?? '')
  const [saving, setSaving] = useState(false)
  const { toast } = useToast()

  const save = async () => {
    const numeric = Number(score)
    if (!Number.isFinite(numeric) || numeric < 0 || numeric > 100) {
      toast({ title: 'Skor tidak valid', description: 'Isi angka 0–100.', variant: 'error' })
      return
    }
    setSaving(true)
    try {
      await reviewWorksheet(submission.id, numeric, notes.trim())
      await onSaved()
      toast({ title: 'Penilaian LKPD tersimpan', variant: 'success' })
      setOpen(false)
    } catch (error) {
      toast({
        title: 'Gagal menyimpan penilaian',
        description: error instanceof Error ? error.message : 'Coba lagi.',
        variant: 'error',
      })
    } finally {
      setSaving(false)
    }
  }

  const entries = Object.entries(submission.answers)

  return (
    <Card className="p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm font-extrabold text-primary">
            {worksheetTitles[submission.worksheetKey] ?? submission.worksheetKey}
          </h3>
          <p className="mt-0.5 text-xs text-text-muted">
            {profileName} • diperbarui {formatDateTime(submission.updatedAt)}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-1">
          <Badge
            variant={
              submission.status === 'reviewed' ? 'success' : submission.status === 'submitted' ? 'info' : 'neutral'
            }
          >
            {submission.status === 'reviewed' ? 'Dinilai' : submission.status === 'submitted' ? 'Terkirim' : 'Draft'}
          </Badge>
          {submission.teacherScore !== undefined && (
            <Badge variant="accent">Skor {submission.teacherScore}</Badge>
          )}
        </div>
      </div>

      <Button
        size="sm"
        variant="ghost"
        className="mt-2"
        onClick={() => setOpen((value) => !value)}
        leftIcon={<AppIcon name={open ? 'chevron-up' : 'chevron-down'} size={15} />}
      >
        {open ? 'Sembunyikan jawaban' : `Lihat ${entries.length} jawaban`}
      </Button>

      {open && (
        <div className="mt-2 space-y-2 border-t border-border/70 pt-2">
          <dl className="space-y-1.5">
            {entries.length === 0 && <p className="text-sm text-text-muted">Belum ada jawaban.</p>}
            {entries.map(([key, value]) => (
              <div key={key} className="rounded-[var(--radius-sm)] bg-bg/60 px-2.5 py-1.5">
                <dt className="text-[11px] font-extrabold tracking-wide text-text-muted uppercase">
                  {answerLabel(key)}
                </dt>
                <dd>{renderAnswer(key, value)}</dd>
              </div>
            ))}
          </dl>

          {submission.worksheetKey === lkpd3.key && (
            <Accordion type="single" collapsible>
              <AccordionItem value="rubric" className="border-0 bg-accent-soft/50">
                <AccordionTrigger className="px-2.5 py-2 text-xs">Rubrik karya LKPD 3</AccordionTrigger>
                <AccordionContent className="text-xs">
                  <ul className="space-y-1 text-text-muted">
                    {karyaRubric.map((row) => (
                      <li key={row.aspect}>
                        <strong className="text-text">{row.aspect}:</strong>{' '}
                        {row.levels.map((level) => `${level.score} = ${level.description}`).join('; ')}
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          )}

          <div className="grid gap-2 sm:grid-cols-[130px_1fr]">
            <div>
              <Label htmlFor={`score-${submission.id}`} className="mb-1 block text-xs">
                Skor guru (0–100)
              </Label>
              <NumberStepper
                id={`score-${submission.id}`}
                label="Skor guru"
                value={score}
                onChange={setScore}
                min={0}
                max={100}
              />
            </div>
            <div>
              <Label htmlFor={`notes-${submission.id}`} className="mb-1 block text-xs">
                Umpan balik untuk siswa
              </Label>
              <Textarea
                id={`notes-${submission.id}`}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                maxLength={2000}
                className="min-h-20"
                placeholder="Tulis apresiasi dan saran…"
              />
            </div>
          </div>
          <Button size="sm" onClick={() => void save()} loading={saving} leftIcon={<AppIcon name="save" size={15} />}>
            Simpan penilaian
          </Button>
        </div>
      )}
    </Card>
  )
}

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
  const [submissions, setSubmissions] = useState<WorksheetSubmission[]>([])
  const [attempts, setAttempts] = useState<AssessmentAttempt[]>([])
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    try {
      const [worksheetRows, attemptRows] = await Promise.all([
        listWorksheetSubmissions(),
        listAttempts(),
      ])
      setSubmissions(worksheetRows)
      setAttempts(attemptRows)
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

  return (
    <div>
      <PageHeader
        eyebrow="Untuk guru"
        title="Mode Guru lokal"
        description="Meninjau hasil, memberi umpan balik, dan menilai uraian pada perangkat yang sama. Tidak ada dashboard lintas perangkat."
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
          ['clipboard-list', 'LKPD', submissions.length],
          ['target', 'Evaluasi', finishedAttempts.length],
          ['clock', 'Uraian menunggu', pendingEssays],
        ].map(([icon, label, value]) => (
          <Card key={String(label)} className="p-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-primary-soft text-primary">
              <AppIcon name={icon as 'users' | 'clipboard-list' | 'target' | 'clock'} size={16} />
            </span>
            <p className="mt-1 text-xl font-extrabold text-primary">{value}</p>
            <p className="text-[11px] font-bold text-text-muted">{label}</p>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="lkpd">
        <TabsList aria-label="Bagian mode guru">
          <TabsTrigger value="lkpd">
            <AppIcon name="clipboard-list" size={15} /> LKPD
          </TabsTrigger>
          <TabsTrigger value="evaluasi">
            <AppIcon name="target" size={15} /> Evaluasi
          </TabsTrigger>
        </TabsList>

        <TabsContent value="lkpd">
          {loading ? (
            <LoadingSkeleton lines={4} />
          ) : submissions.length === 0 ? (
            <EmptyState
              icon="clipboard-list"
              title="Belum ada LKPD"
              description="Setelah siswa mengerjakan LKPD pada perangkat ini, hasilnya muncul di sini."
            />
          ) : (
            <div className="space-y-2.5">
              {submissions.map((submission) => (
                <WorksheetReviewCard
                  key={submission.id}
                  submission={submission}
                  profileName={profileName(submission.profileId)}
                  onSaved={load}
                />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="evaluasi">
          {loading ? (
            <LoadingSkeleton lines={4} />
          ) : finishedAttempts.length === 0 ? (
            <EmptyState
              icon="target"
              title="Belum ada evaluasi"
              description="Hasil evaluasi yang dikirim pada perangkat ini akan tampil di sini."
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
        </TabsContent>
      </Tabs>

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
