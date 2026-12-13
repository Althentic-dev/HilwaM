import { AppIcon } from '@/components/ui/AppIcon'
import { Field, Textarea } from '@/components/ui/FormControls'
import { WorksheetSection } from '@/components/worksheets/WorksheetSection'
import { RegionChoice } from '@/components/worksheets/RegionChoice'
import { WorksheetPageLayout } from '@/components/worksheets/WorksheetPageLayout'
import { lkpd1 } from '@/content/worksheets'
import type { Region, WorksheetAnswers } from '@/types'

function validate(answers: WorksheetAnswers): string[] {
  const errors: string[] = []
  if (!String(answers['identity.nama'] ?? '').trim()) errors.push('Isi nama.')
  if (!String(answers['identity.kelas-tanggal'] ?? '').trim()) errors.push('Isi kelas/tanggal.')
  const missingA = lkpd1.activityA.items.filter((item) => !answers[`a.${item.id}`])
  if (missingA.length) errors.push(`Kegiatan A: ${missingA.length} ciri belum dikelompokkan.`)
  const missingB = lkpd1.activityB.items.filter((item) => !answers[`b.${item.id}`])
  if (missingB.length) errors.push(`Kegiatan B: ${missingB.length} pekerjaan belum dikelompokkan.`)
  if (String(answers['c.c1'] ?? '').trim().length < 10) errors.push('Kegiatan C nomor 1: jawab minimal 10 karakter.')
  if (String(answers['c.c2'] ?? '').trim().length < 10) errors.push('Kegiatan C nomor 2: jawab minimal 10 karakter.')
  return errors
}

export function Worksheet1Page() {
  return (
    <WorksheetPageLayout
      worksheetKey={lkpd1.key}
      title={lkpd1.title}
      subtitle="Kelompokkan ciri lingkungan dan jenis pekerjaan, lalu jawab dua pertanyaan analisis."
      badge="Pertemuan 1"
      identityFields={lkpd1.identityFields}
      validate={validate}
      answerKeys={
        <div className="space-y-2 text-sm text-text">
          <p>
            <strong>Kegiatan A:</strong> 1. Desa; 2. Kota; 3. Kota; 4. Desa; 5. Desa.
          </p>
          <p>
            <strong>Kegiatan B:</strong> 1. Desa; 2. Kota; 3. Desa; 4. Kota; 5. Desa.
          </p>
          <div>
            <strong>Kegiatan C:</strong>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              {lkpd1.activityC.questions.map((question) => (
                <li key={question.id}>{question.answerKey}</li>
              ))}
            </ul>
          </div>
        </div>
      }
    >
      {({ answers, setAnswer, disabled }) => (
        <div className="space-y-3">
          <WorksheetSection
            number="A"
            title={lkpd1.activityA.title}
            instruction={lkpd1.activityA.instruction}
            aside={<span className="text-xs font-bold text-text-muted">{lkpd1.activityA.items.length} ciri</span>}
          >
            <ul className="space-y-2">
              {lkpd1.activityA.items.map((item, index) => (
                <li
                  key={item.id}
                  className="flex flex-col gap-2 rounded-[var(--radius-md)] border border-border/70 bg-bg/40 p-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <p className="flex min-w-0 gap-2 text-sm leading-relaxed text-text">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface-muted text-[11px] font-extrabold text-text-muted">
                      {index + 1}
                    </span>
                    {item.statement}
                  </p>
                  <RegionChoice
                    name={item.statement}
                    testId={`region-a-${item.id}`}
                    value={answers[`a.${item.id}`] as Region | undefined}
                    onChange={(region) => setAnswer(`a.${item.id}`, region)}
                    disabled={disabled}
                  />
                </li>
              ))}
            </ul>
          </WorksheetSection>

          <WorksheetSection
            number="B"
            title={lkpd1.activityB.title}
            instruction={lkpd1.activityB.instruction}
          >
            <ul className="space-y-2">
              {lkpd1.activityB.items.map((item, index) => (
                <li
                  key={item.id}
                  className="flex flex-col gap-2 rounded-[var(--radius-md)] border border-border/70 bg-bg/40 p-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <p className="flex min-w-0 gap-2 text-sm leading-relaxed text-text">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface-muted text-[11px] font-extrabold text-text-muted">
                      {index + 1}
                    </span>
                    {item.job}
                  </p>
                  <RegionChoice
                    name={item.job}
                    testId={`region-b-${item.id}`}
                    value={answers[`b.${item.id}`] as Region | undefined}
                    onChange={(region) => setAnswer(`b.${item.id}`, region)}
                    disabled={disabled}
                  />
                </li>
              ))}
            </ul>
          </WorksheetSection>

          <WorksheetSection
            number="C"
            title={lkpd1.activityC.title}
            instruction="Tulis jawabanmu dengan kalimat sendiri. Panjang maksimal 2000 karakter per jawaban."
          >
            <div className="space-y-3">
              {lkpd1.activityC.questions.map((question, index) => {
                const value = String(answers[`c.${question.id}`] ?? '')
                return (
                  <Field
                    key={question.id}
                    label={`${index + 1}. ${question.prompt}`}
                    hint={`${value.length}/2000 karakter`}
                  >
                    {({ id, describedBy }) => (
                      <Textarea
                        id={id}
                        aria-describedby={describedBy}
                        value={value}
                        onChange={(event) => setAnswer(`c.${question.id}`, event.target.value)}
                        disabled={disabled}
                        maxLength={2000}
                        placeholder="Tulis jawabanmu di sini…"
                      />
                    )}
                  </Field>
                )
              })}
            </div>
            <p className="mt-2 flex items-start gap-1.5 text-[11px] leading-snug text-text-muted">
              <AppIcon name="lightbulb" size={13} className="mt-0.5 shrink-0" />
              Petunjuk: hubungkan jawabanmu dengan kondisi lingkungan, fasilitas, dan kebiasaan sosial.
            </p>
          </WorksheetSection>
        </div>
      )}
    </WorksheetPageLayout>
  )
}
