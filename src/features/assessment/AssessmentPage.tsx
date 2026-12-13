import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { AppIcon } from '@/components/ui/AppIcon'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { SaveStatus } from '@/components/ui/SaveStatus'
import { StepIndicator } from '@/components/ui/StepIndicator'
import { LoadingSkeleton, ErrorState } from '@/components/ui/States'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { Field, Textarea } from '@/components/ui/FormControls'
import { useToast } from '@/components/ui/Toast'
import { useProfile } from '@/app/profile-context'
import { useAutofocusHeading } from '@/hooks/useAutofocusHeading'
import { useAutosave } from '@/hooks/useAutosave'
import {
  emptyAssessmentAnswers,
  getOrCreateAttempt,
  saveAttemptAnswers,
  submitAttempt,
} from '@/db/repositories/assessments'
import { markContentCompleted } from '@/db/repositories/progress'
import { essayQuestions, multipleChoiceQuestions } from '@/content/assessment'
import { isMultipleChoiceComplete } from '@/lib/scoring'
import type { AssessmentAnswers, AssessmentAttempt, OptionKey } from '@/types'

const phases = [
  { id: 'mc', label: 'Pilihan ganda' },
  { id: 'essay', label: 'Uraian' },
  { id: 'review', label: 'Periksa & kirim' },
] as const

type Phase = (typeof phases)[number]['id']

export function AssessmentPage() {
  const { profile } = useProfile()
  const navigate = useNavigate()
  const { toast } = useToast()
  const headingRef = useAutofocusHeading<HTMLHeadingElement>()

  const [attempt, setAttempt] = useState<AssessmentAttempt | null>(null)
  const [answers, setAnswers] = useState<AssessmentAnswers>(emptyAssessmentAnswers())
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [started, setStarted] = useState(false)
  const [phase, setPhase] = useState<Phase>('mc')
  const [mcIndex, setMcIndex] = useState(0)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [showValidation, setShowValidation] = useState(false)

  useEffect(() => {
    if (!profile) return
    let cancelled = false
    getOrCreateAttempt(profile.id)
      .then((loaded) => {
        if (cancelled) return
        setAttempt(loaded)
        setAnswers(loaded.answers)
        setStarted(
          Object.keys(loaded.answers.multipleChoice).length > 0 ||
            Object.keys(loaded.answers.essays).length > 0,
        )
      })
      .catch((error: unknown) => {
        if (!cancelled) setLoadError(error instanceof Error ? error.message : 'Gagal membuka evaluasi.')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [profile])

  const autosave = useAutosave(
    answers,
    async (value) => {
      if (!attempt) return
      await saveAttemptAnswers(attempt.id, value)
    },
    { enabled: started && Boolean(attempt) && !loading },
  )

  const answeredMc = useMemo(
    () => multipleChoiceQuestions.filter((question) => answers.multipleChoice[String(question.id)]).length,
    [answers.multipleChoice],
  )
  const answeredEssays = essayQuestions.filter((question) => (answers.essays[String(question.id)] ?? '').trim()).length
  const overallAnswered = answeredMc + answeredEssays

  const setMcAnswer = useCallback((questionId: number, option: OptionKey) => {
    setAnswers((current) => ({
      ...current,
      multipleChoice: { ...current.multipleChoice, [String(questionId)]: option },
    }))
  }, [])

  const setEssayAnswer = useCallback((questionId: number, value: string) => {
    setAnswers((current) => ({
      ...current,
      essays: { ...current.essays, [String(questionId)]: value },
    }))
  }, [])

  const goToPhase = (next: Phase) => {
    setPhase(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = async () => {
    if (!attempt || !profile) return
    if (!isMultipleChoiceComplete(answers.multipleChoice)) {
      setShowValidation(true)
      setConfirmOpen(false)
      goToPhase('mc')
      setMcIndex(
        Math.max(
          0,
          multipleChoiceQuestions.findIndex((question) => !answers.multipleChoice[String(question.id)]),
        ),
      )
      toast({
        title: 'Masih ada pilihan ganda kosong',
        description: 'Semua 10 soal pilihan ganda wajib dijawab sebelum mengirim.',
        variant: 'warning',
      })
      return
    }
    setSubmitting(true)
    try {
      await saveAttemptAnswers(attempt.id, answers)
      await submitAttempt(attempt.id)
      await markContentCompleted(profile.id, 'evaluasi')
      setConfirmOpen(false)
      toast({
        title: 'Evaluasi terkirim',
        description: 'Skor pilihan ganda langsung dihitung. Uraian menunggu penilaian guru.',
        variant: 'success',
      })
      navigate('/hasil')
    } catch (error) {
      toast({
        title: 'Gagal mengirim evaluasi',
        description: error instanceof Error ? error.message : 'Coba lagi.',
        variant: 'error',
      })
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <Card>
        <LoadingSkeleton lines={8} />
      </Card>
    )
  }

  if (loadError || !attempt) {
    return <ErrorState title="Evaluasi tidak dapat dibuka" description={loadError ?? 'Data percobaan tidak ditemukan.'} />
  }

  const currentQuestion = multipleChoiceQuestions[mcIndex]
  const phaseIndex = phases.findIndex((entry) => entry.id === phase)

  return (
    <div>
      <PageHeader
        eyebrow="Evaluasi sumatif"
        title="Uji Pemahaman Desa & Kota"
        description="10 pilihan ganda (8 poin/soal) dan 2 uraian (maks. 20 poin). Total maksimal 100."
        breadcrumbs={[
          { label: 'Beranda', to: '/belajar' },
          { label: 'Evaluasi' },
        ]}
        actions={<Badge variant="accent">12 soal</Badge>}
      />

      {!started ? (
        <Card variant="lesson">
          <h2 ref={headingRef} tabIndex={-1} className="text-xl font-extrabold text-primary outline-none">
            Siap mengerjakan?
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-text">
            {[
              'Ada 10 soal pilihan ganda dan 2 soal uraian.',
              'Semua pilihan ganda wajib dijawab sebelum mengirim.',
              'Jawaban tersimpan otomatis di perangkat ini. Kamu boleh istirahat lalu melanjutkan.',
              'Uraian dinilai guru secara manual sesuai pedoman modul.',
              'Nilai akhir maksimal 100: PG 80 + uraian 20.',
            ].map((rule) => (
              <li key={rule} className="flex gap-2">
                <AppIcon name="check-circle" size={16} className="mt-0.5 shrink-0 text-success" />
                {rule}
              </li>
            ))}
          </ul>
          <Button className="mt-4" onClick={() => setStarted(true)} leftIcon={<AppIcon name="play-circle" size={18} />}>
            Mulai mengerjakan
          </Button>
        </Card>
      ) : (
        <div className="space-y-3">
          <Card className="p-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <StepIndicator
                steps={phases.map((entry) => ({ id: entry.id, label: entry.label }))}
                current={phaseIndex}
                onStepClick={(index) => goToPhase(phases[index].id)}
              />
              <Badge variant="neutral" className="shrink-0 self-start sm:self-auto">
                {overallAnswered}/12 dijawab
              </Badge>
            </div>
            <ProgressBar
              value={(overallAnswered / 12) * 100}
              className="mt-2"
              tone="accent"
            />
          </Card>

          {phase === 'mc' && (
            <Card variant="lesson">
              <div className="mb-1 flex items-center justify-between gap-2">
                <Badge variant="primary">Soal {mcIndex + 1} dari 10</Badge>
                <span className="text-xs font-bold text-text-muted">8 poin</span>
              </div>
              <h2 className="mt-2 text-base leading-snug font-extrabold text-primary sm:text-lg">
                {currentQuestion.prompt}
              </h2>
              <div role="radiogroup" aria-label={`Pilihan jawaban soal ${currentQuestion.id}`} className="mt-3 space-y-2">
                {currentQuestion.options.map((option) => {
                  const selected = answers.multipleChoice[String(currentQuestion.id)] === option.key
                  return (
                    <button
                      key={option.key}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setMcAnswer(currentQuestion.id, option.key)}
                      className={`flex min-h-12 w-full cursor-pointer items-start gap-3 rounded-[var(--radius-md)] border-2 px-3 py-2.5 text-left text-sm transition ${
                        selected
                          ? 'border-primary bg-primary-soft/70 text-primary'
                          : 'border-border bg-surface text-text hover:border-primary/40'
                      }`}
                    >
                      <span
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                          selected ? 'bg-primary text-surface' : 'bg-surface-muted text-text-muted'
                        }`}
                      >
                        {option.key}
                      </span>
                      <span className="leading-relaxed">{option.text}</span>
                    </button>
                  )
                })}
              </div>

              {showValidation && !answers.multipleChoice[String(currentQuestion.id)] && (
                <p className="mt-2 flex items-center gap-1 text-xs font-bold text-danger" role="alert">
                  <AppIcon name="circle-alert" size={14} /> Pilih salah satu jawaban.
                </p>
              )}

              <div className="mt-4 flex items-center justify-between gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setMcIndex((index) => Math.max(0, index - 1))}
                  disabled={mcIndex === 0}
                  leftIcon={<AppIcon name="arrow-left" size={15} />}
                >
                  Sebelumnya
                </Button>
                {mcIndex < multipleChoiceQuestions.length - 1 ? (
                  <Button size="sm" onClick={() => setMcIndex((index) => index + 1)}>
                    Berikutnya <AppIcon name="arrow-right" size={15} />
                  </Button>
                ) : (
                  <Button size="sm" variant="secondary" onClick={() => goToPhase('essay')}>
                    Ke uraian <AppIcon name="arrow-right" size={15} />
                  </Button>
                )}
              </div>

              <nav className="mt-4 flex flex-wrap gap-1" aria-label="Nomor soal">
                {multipleChoiceQuestions.map((question, index) => {
                  const answered = Boolean(answers.multipleChoice[String(question.id)])
                  return (
                    <button
                      key={question.id}
                      type="button"
                      onClick={() => setMcIndex(index)}
                      aria-current={index === mcIndex ? 'step' : undefined}
                      aria-label={`Soal ${index + 1}${answered ? ', sudah dijawab' : ', belum dijawab'}`}
                      className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-xs font-extrabold transition ${
                        index === mcIndex
                          ? 'bg-primary text-surface'
                          : answered
                            ? 'bg-success-soft text-success'
                            : 'bg-surface-muted text-text-muted hover:bg-accent-soft'
                      }`}
                    >
                      {index + 1}
                    </button>
                  )
                })}
              </nav>
            </Card>
          )}

          {phase === 'essay' && (
            <div className="space-y-3">
              {essayQuestions.map((question, index) => {
                const value = answers.essays[String(question.id)] ?? ''
                return (
                  <Card key={question.id} variant="lesson">
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <Badge variant="primary">Uraian {index + 1}</Badge>
                      <span className="text-xs font-bold text-text-muted">
                        {index === 0 ? 'Maks. 10 poin' : 'Maks. 10 poin'}
                      </span>
                    </div>
                    <h2 className="mt-2 text-base leading-snug font-extrabold text-primary">
                      {question.prompt}
                    </h2>
                    <Field label="Jawabanmu" hint={`${value.length}/${question.maxLength} karakter`} className="mt-2">
                      {({ id, describedBy }) => (
                        <Textarea
                          id={id}
                          aria-describedby={describedBy}
                          value={value}
                          onChange={(event) => setEssayAnswer(question.id, event.target.value)}
                          maxLength={question.maxLength}
                          placeholder="Tulis jawaban singkat dan jelas…"
                        />
                      )}
                    </Field>
                  </Card>
                )
              })}
              <div className="flex justify-between gap-2">
                <Button variant="outline" size="sm" onClick={() => goToPhase('mc')} leftIcon={<AppIcon name="arrow-left" size={15} />}>
                  Kembali ke pilihan ganda
                </Button>
                <Button size="sm" variant="secondary" onClick={() => goToPhase('review')}>
                  Periksa jawaban <AppIcon name="arrow-right" size={15} />
                </Button>
              </div>
            </div>
          )}

          {phase === 'review' && (
            <Card variant="lesson">
              <h2 className="text-lg font-extrabold text-primary">Periksa sebelum mengirim</h2>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                <div className="rounded-[var(--radius-md)] bg-primary-soft/60 p-3">
                  <p className="text-xs font-bold text-text-muted">Pilihan ganda</p>
                  <p className="text-xl font-extrabold text-primary">{answeredMc}/10</p>
                </div>
                <div className="rounded-[var(--radius-md)] bg-accent-soft/60 p-3">
                  <p className="text-xs font-bold text-text-muted">Uraian</p>
                  <p className="text-xl font-extrabold text-primary">{answeredEssays}/2</p>
                </div>
                <div className="rounded-[var(--radius-md)] bg-surface-muted/60 p-3">
                  <p className="text-xs font-bold text-text-muted">Total dijawab</p>
                  <p className="text-xl font-extrabold text-primary">{overallAnswered}/12</p>
                </div>
              </div>

              {answeredMc < 10 ? (
                <p className="mt-3 flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-danger-soft px-3 py-2 text-xs font-bold text-danger">
                  <AppIcon name="circle-alert" size={15} /> Masih ada {10 - answeredMc} pilihan ganda yang kosong.
                </p>
              ) : (
                <p className="mt-3 flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-success-soft px-3 py-2 text-xs font-bold text-success">
                  <AppIcon name="circle-check" size={15} /> Semua pilihan ganda sudah dijawab.
                </p>
              )}
              {answeredEssays < 2 && (
                <p className="mt-2 text-xs text-text-muted">
                  Uraian yang kosong akan mendapat nilai 0. Kamu masih bisa mengisinya sekarang.
                </p>
              )}

              <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="outline" size="sm" onClick={() => goToPhase('essay')} leftIcon={<AppIcon name="arrow-left" size={15} />}>
                  Perbaiki uraian
                </Button>
                <Button size="sm" onClick={() => setConfirmOpen(true)} leftIcon={<AppIcon name="check-check" size={16} />}>
                  Kirim evaluasi
                </Button>
              </div>
            </Card>
          )}

          <Card className="sticky bottom-20 z-10 bg-surface/95 p-3 backdrop-blur lg:bottom-4">
            <SaveStatus state={autosave.state} error={autosave.error} onRetry={autosave.retry} />
          </Card>
        </div>
      )}

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Kirim jawaban evaluasi?"
        description={
          <div className="space-y-1.5">
            <p>Setelah dikirim, jawaban tidak dapat diubah. Skor pilihan ganda langsung dihitung dan uraian menunggu penilaian guru.</p>
            {answeredEssays < 2 && (
              <p className="font-bold text-warning">{2 - answeredEssays} uraian masih kosong.</p>
            )}
          </div>
        }
        confirmLabel="Ya, kirim"
        loading={submitting}
        onConfirm={() => void handleSubmit()}
      />
    </div>
  )
}
