import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { AppIcon } from '@/components/ui/AppIcon'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { LoadingSkeleton, EmptyState } from '@/components/ui/States'
import { useProfile } from '@/app/profile-context'
import { getLatestFinishedAttempt } from '@/db/repositories/assessments'
import { multipleChoiceQuestions, essayQuestions } from '@/content/assessment'
import { feedbackForScore, scoreEssay1, scoreEssay2 } from '@/lib/scoring'
import { formatDateTime } from '@/lib/dates'
import type { AssessmentAttempt } from '@/types'

export function ResultsPage() {
  const { profile } = useProfile()
  const [attempt, setAttempt] = useState<AssessmentAttempt | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!profile) return
    let cancelled = false
    getLatestFinishedAttempt(profile.id)
      .then((result) => {
        if (!cancelled) setAttempt(result ?? null)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [profile])

  if (loading) {
    return (
      <Card>
        <LoadingSkeleton lines={6} />
      </Card>
    )
  }

  if (!attempt) {
    return (
      <div>
        <PageHeader
          title="Hasil belajar"
          description="Belum ada evaluasi yang dikirim pada perangkat ini."
          breadcrumbs={[{ label: 'Beranda', to: '/belajar' }, { label: 'Hasil' }]}
        />
        <EmptyState
          icon="target"
          title="Belum ada hasil"
          description="Kerjakan evaluasi sumatif terlebih dahulu untuk melihat skor dan pembahasan."
          action={
            <Button asChild>
              <Link to="/evaluasi">Buka evaluasi</Link>
            </Button>
          }
        />
      </div>
    )
  }

  const graded = attempt.status === 'graded'
  const total = attempt.totalScore ?? attempt.mcScore ?? 0
  const feedback = feedbackForScore(total)
  const correctCount = multipleChoiceQuestions.filter(
    (question) => attempt.answers.multipleChoice[String(question.id)] === question.answer,
  ).length

  return (
    <div>
      <PageHeader
        eyebrow="Hasil evaluasi"
        title={graded ? 'Hasil lengkap' : 'Hasil sementara'}
        description={`Dikirim ${formatDateTime(attempt.submittedAt)} • ${profile?.displayName ?? 'Siswa'}`}
        breadcrumbs={[
          { label: 'Beranda', to: '/belajar' },
          { label: 'Evaluasi', to: '/evaluasi' },
          { label: 'Hasil' },
        ]}
        actions={
          graded ? <Badge variant="success">Sudah dinilai</Badge> : <Badge variant="warning">Uraian menunggu guru</Badge>
        }
      />

      <Card variant="highlighted" className="mb-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-extrabold tracking-[0.14em] text-accent uppercase">
              {graded ? 'Nilai akhir' : 'Skor sementara'}
            </p>
            <p className="mt-1 text-5xl font-extrabold text-surface" data-testid="total-score">
              {total}
              <span className="ml-1 text-lg text-surface/60">/100</span>
            </p>
            <p className="mt-1 text-sm font-bold text-surface">
              {feedback.title} <span className="font-normal text-surface/80">{feedback.message}</span>
            </p>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="secondary" size="sm">
              <Link to="/belajar">Kembali belajar</Link>
            </Button>
            <Button asChild variant="outline" size="sm" className="border-white/30 bg-transparent text-surface hover:bg-white/10">
              <Link to="/evaluasi">Kerjakan lagi</Link>
            </Button>
          </div>
        </div>
      </Card>

      <div className="mb-4 grid gap-2.5 sm:grid-cols-3">
        <Card className="p-4">
          <p className="text-xs font-bold text-text-muted">Pilihan ganda</p>
          <p className="text-2xl font-extrabold text-primary">
            {attempt.mcScore ?? 0}
            <span className="text-sm text-text-muted">/80</span>
          </p>
          <ProgressBar value={((attempt.mcScore ?? 0) / 80) * 100} className="mt-1.5" />
          <p className="mt-1 text-xs text-text-muted">{correctCount}/10 jawaban tepat</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs font-bold text-text-muted">Uraian</p>
          <p className="text-2xl font-extrabold text-primary">
            {graded ? (attempt.essayScore ?? 0) : '—'}
            <span className="text-sm text-text-muted">/20</span>
          </p>
          <ProgressBar value={graded ? ((attempt.essayScore ?? 0) / 20) * 100 : 0} className="mt-1.5" tone="accent" />
          <p className="mt-1 text-xs text-text-muted">
            {graded ? 'Dinilai guru' : 'Menunggu penilaian guru'}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-xs font-bold text-text-muted">Status</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm font-extrabold text-primary">
            <AppIcon name={graded ? 'check-circle' : 'clock'} size={17} />
            {graded ? 'Lengkap' : 'Sementara'}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-text-muted">
            {graded
              ? 'Semua bagian sudah dinilai.'
              : 'Nilai akhir akan diperbarui setelah guru menilai uraian.'}
          </p>
          {!graded && (
            <Button asChild size="sm" variant="outline" className="mt-2">
              <Link to="/guru">
                <AppIcon name="graduation" size={14} /> Mode Guru
              </Link>
            </Button>
          )}
        </Card>
      </div>

      <section aria-labelledby="review-mc" className="mb-4">
        <h2 id="review-mc" className="mb-2 flex items-center gap-2 text-base font-extrabold text-primary">
          <AppIcon name="list-checks" size={18} /> Pembahasan pilihan ganda
        </h2>
        <div className="space-y-2">
          {multipleChoiceQuestions.map((question, index) => {
            const chosen = attempt.answers.multipleChoice[String(question.id)]
            const chosenOption = question.options.find((option) => option.key === chosen)
            const answerOption = question.options.find((option) => option.key === question.answer)
            const correct = chosen === question.answer
            return (
              <Card key={question.id} className="p-3.5">
                <div className="flex items-start gap-2">
                  <span
                    className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                      correct ? 'bg-success-soft text-success' : 'bg-danger-soft text-danger'
                    }`}
                  >
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm leading-relaxed font-bold text-text">{question.prompt}</p>
                    <div className="mt-1.5 grid gap-1 text-xs sm:grid-cols-2">
                      <p className={`flex gap-1 rounded-[var(--radius-sm)] px-2 py-1 ${correct ? 'bg-success-soft/60 text-success' : 'bg-danger-soft/60 text-danger'}`}>
                        <AppIcon name={correct ? 'circle-check' : 'circle-x'} size={14} className="mt-0.5 shrink-0" />
                        <span>
                          Jawabanmu: <strong>{chosen ?? 'Kosong'}</strong>
                          {chosenOption ? ` — ${chosenOption.text}` : ''}
                        </span>
                      </p>
                      <p className="flex gap-1 rounded-[var(--radius-sm)] bg-primary-soft/50 px-2 py-1 text-primary">
                        <AppIcon name="check" size={14} className="mt-0.5 shrink-0" />
                        <span>
                          Kunci: <strong>{question.answer}</strong> — {answerOption?.text}
                        </span>
                      </p>
                    </div>
                    {question.explanation && (
                      <p className="mt-1.5 text-[11px] leading-relaxed text-text-muted">{question.explanation}</p>
                    )}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </section>

      <section aria-labelledby="review-essay">
        <h2 id="review-essay" className="mb-2 flex items-center gap-2 text-base font-extrabold text-primary">
          <AppIcon name="notebook" size={18} /> Jawaban uraian
        </h2>
        <div className="space-y-2">
          {essayQuestions.map((question, index) => {
            const answer = attempt.answers.essays[String(question.id)] ?? ''
            const grade1 = attempt.essay1Grade
            const grade2 = attempt.essay2Grade
            return (
              <Card key={question.id} className="p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="primary">Uraian {index + 1}</Badge>
                  {graded ? (
                    <Badge variant="success">
                      {index === 0 ? `${scoreEssay1(grade1)} poin` : `${scoreEssay2(grade2)} poin`}
                    </Badge>
                  ) : (
                    <Badge variant="warning">Belum dinilai</Badge>
                  )}
                </div>
                <p className="mt-1.5 text-sm font-bold text-text">{question.prompt}</p>
                <p className="mt-1 rounded-[var(--radius-sm)] bg-bg/70 p-2.5 text-sm leading-relaxed whitespace-pre-wrap text-text-muted">
                  {answer.trim() || 'Tidak dijawab.'}
                </p>

                {graded && index === 0 && grade1 && (
                  <ul className="mt-2 grid gap-1 text-xs sm:grid-cols-3">
                    {[
                      ['Lingkungan fisik', grade1.fisik],
                      ['Pekerjaan', grade1.pekerjaan],
                      ['Hubungan sosial', grade1.sosial],
                    ].map(([label, ok]) => (
                      <li
                        key={String(label)}
                        className={`flex items-center gap-1 rounded-[var(--radius-sm)] px-2 py-1 font-semibold ${ok ? 'bg-success-soft text-success' : 'bg-danger-soft text-danger'}`}
                      >
                        <AppIcon name={ok ? 'check' : 'x'} size={13} /> {label}
                      </li>
                    ))}
                  </ul>
                )}
                {graded && index === 1 && grade2 && (
                  <p className="mt-2 text-xs text-text-muted">
                    Penjelasan logis: <strong>{grade2.explanation}/5</strong> • Contoh tepat:{' '}
                    <strong>{grade2.example}/5</strong>
                  </p>
                )}
                {graded && (
                  <p className="mt-2 text-[11px] leading-relaxed text-text-muted">
                    <strong>Pedoman:</strong> {question.scoring}
                  </p>
                )}
              </Card>
            )
          })}
        </div>
      </section>

      <p className="mt-5 flex items-start gap-1.5 text-[11px] leading-relaxed text-text-muted">
        <AppIcon name="info" size={13} className="mt-0.5 shrink-0" />
        Nilai uraian diberikan guru secara manual pada perangkat yang sama. Aplikasi tidak memakai
        penilaian AI otomatis.
      </p>
    </div>
  )
}
