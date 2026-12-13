import { useMemo, useState, type ReactNode } from 'react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { AppIcon } from '@/components/ui/AppIcon'
import { SaveStatus } from '@/components/ui/SaveStatus'
import { LoadingSkeleton, ErrorState } from '@/components/ui/States'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { useToast } from '@/components/ui/Toast'
import { IdentityFields } from '@/components/worksheets/IdentityFields'
import { useWorksheetDraft } from '@/hooks/useWorksheetDraft'
import { formatDateTime } from '@/lib/dates'
import type { WorksheetAnswerValue, WorksheetAnswers } from '@/types'

export interface WorksheetRenderContext {
  answers: WorksheetAnswers
  setAnswer: (key: string, value: WorksheetAnswerValue) => void
  disabled: boolean
}

interface WorksheetPageLayoutProps {
  worksheetKey: string
  title: string
  subtitle?: string
  badge?: string
  identityFields: readonly string[]
  validate?: (answers: WorksheetAnswers) => string[]
  children: (context: WorksheetRenderContext) => ReactNode
  answerKeys?: ReactNode
  footerNote?: string
}

export function WorksheetPageLayout({
  worksheetKey,
  title,
  subtitle,
  badge,
  identityFields,
  validate,
  children,
  answerKeys,
  footerNote,
}: WorksheetPageLayoutProps) {
  const {
    answers,
    setAnswer,
    submission,
    locked,
    loading,
    loadError,
    autosave,
    submit,
    submitting,
  } = useWorksheetDraft(worksheetKey)
  const { toast } = useToast()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [showErrors, setShowErrors] = useState(false)

  const errors = useMemo(() => (validate ? validate(answers) : []), [validate, answers])

  const identityValues = useMemo(() => {
    const values: Record<string, string> = {}
    for (const [key, value] of Object.entries(answers)) {
      if (key.startsWith('identity.') && typeof value === 'string') values[key] = value
    }
    return values
  }, [answers])

  const handleSubmit = async () => {
    if (errors.length > 0) {
      setShowErrors(true)
      setConfirmOpen(false)
      return
    }
    await submit()
    setConfirmOpen(false)
    toast({
      title: 'LKPD terkirim',
      description: 'Jawabanmu sudah tersimpan di perangkat ini.',
      variant: 'success',
    })
  }

  return (
    <div>
      <PageHeader
        eyebrow={`LKPD ${worksheetKey.replace('lkpd-', '')}`}
        title={title}
        description={subtitle}
        breadcrumbs={[
          { label: 'Beranda', to: '/belajar' },
          { label: 'LKPD', to: '/lkpd/1' },
          { label: title },
        ]}
        actions={
          <>
            {badge && <Badge variant="accent">{badge}</Badge>}
            {submission?.status === 'submitted' && <Badge variant="info">Terkirim</Badge>}
            {submission?.status === 'reviewed' && <Badge variant="success">Sudah dinilai</Badge>}
          </>
        }
      />

      {loading ? (
        <Card>
          <LoadingSkeleton lines={6} />
        </Card>
      ) : loadError ? (
        <ErrorState title="LKPD tidak dapat dibuka" description={loadError} />
      ) : (
        <div className="space-y-3">
          {locked && (
            <div className="flex flex-wrap items-center gap-2 rounded-[var(--radius-md)] border border-success/30 bg-success-soft px-3.5 py-2.5 text-sm font-semibold text-success">
              <AppIcon name="check-circle" size={18} />
              <p className="min-w-0 flex-1">
                LKPD sudah dikirim{submission?.submittedAt ? ` pada ${formatDateTime(submission.submittedAt)}` : ''}. Jawaban tidak dapat diubah lagi.
              </p>
              {submission?.teacherScore !== undefined && (
                <Badge variant="success">Nilai guru: {submission.teacherScore}</Badge>
              )}
            </div>
          )}

          <Card variant="lesson">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-extrabold text-primary">
              <AppIcon name="user" size={17} /> Identitas
            </h2>
            <IdentityFields
              fields={identityFields}
              values={identityValues}
              onChange={setAnswer}
              disabled={locked}
            />
          </Card>

          {children({ answers, setAnswer, disabled: locked })}

          {showErrors && errors.length > 0 && (
            <div role="alert" className="rounded-[var(--radius-md)] border border-danger/30 bg-danger-soft p-3 text-sm text-danger">
              <p className="font-extrabold">Masih ada yang perlu dilengkapi:</p>
              <ul className="mt-1 list-disc space-y-0.5 pl-5">
                {errors.map((error) => (
                  <li key={error}>{error}</li>
                ))}
              </ul>
            </div>
          )}

          <Card className="sticky bottom-20 z-10 border-2 border-primary/15 bg-surface/95 backdrop-blur lg:bottom-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <SaveStatus state={autosave.state} error={autosave.error} onRetry={autosave.retry} />
                <p className="mt-0.5 text-[11px] text-text-muted">
                  {footerNote ?? 'Jawaban disimpan di browser perangkat ini, bukan di server.'}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                {!locked ? (
                  <Button
                    onClick={() => setConfirmOpen(true)}
                    disabled={submitting}
                    loading={submitting}
                    leftIcon={<AppIcon name="check-check" size={17} />}
                  >
                    Kirim LKPD
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    onClick={() =>
                      document.getElementById('kunci-jawaban')?.scrollIntoView({ behavior: 'smooth' })
                    }
                  >
                    <AppIcon name="key" size={16} /> Lihat kunci
                  </Button>
                )}
              </div>
            </div>
          </Card>

          {locked && answerKeys && (
            <div id="kunci-jawaban">
              <Card variant="muted">
                <h2 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-primary">
                  <AppIcon name="key" size={17} /> Kunci jawaban & contoh jawaban
                </h2>
                {answerKeys}
              </Card>
            </div>
          )}
        </div>
      )}

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Kirim LKPD sekarang?"
        description={
          <div className="space-y-1.5">
            <p>Periksa kembali jawabanmu. Setelah dikirim, jawaban tidak dapat diubah lagi.</p>
            {errors.length > 0 && (
              <p className="font-bold text-danger">
                {errors.length} bagian masih perlu dilengkapi. Kamu bisa mengirim setelah semuanya terisi.
              </p>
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
