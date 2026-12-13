import { AppIcon } from '@/components/ui/AppIcon'
import { Field, Textarea } from '@/components/ui/FormControls'
import { SimpleSelect } from '@/components/ui/Select'
import { WorksheetSection } from '@/components/worksheets/WorksheetSection'
import { WorksheetPageLayout } from '@/components/worksheets/WorksheetPageLayout'
import { lkpd2 } from '@/content/worksheets'
import type { WorksheetAnswers } from '@/types'

function validate(answers: WorksheetAnswers): string[] {
  const errors: string[] = []
  if (!String(answers['identity.nama-kelompok'] ?? '').trim()) errors.push('Isi nama kelompok.')
  if (!String(answers['identity.kelas-tanggal'] ?? '').trim()) errors.push('Isi kelas/tanggal.')
  for (const question of lkpd2.activityA.questions) {
    if (String(answers[`a.${question.id}`] ?? '').trim().length < 5) {
      errors.push(`Kegiatan A: jawab pertanyaan ${question.id.replace('a', '')} minimal 5 karakter.`)
    }
  }
  const missingMatch = lkpd2.activityB.pairs.filter((pair) => !answers[`b.${pair.id}`])
  if (missingMatch.length) errors.push(`Kegiatan B: ${missingMatch.length} pasangan belum dicocokkan.`)
  const missingConclusion = lkpd2.activityC.conclusions.filter(
    (item) => String(answers[`c.${item.id}`] ?? '').trim().length < 3,
  )
  if (missingConclusion.length) errors.push(`Kegiatan C: ${missingConclusion.length} kesimpulan belum dilengkapi.`)
  return errors
}

export function Worksheet2Page() {
  return (
    <WorksheetPageLayout
      worksheetKey={lkpd2.key}
      title={lkpd2.title}
      subtitle="Baca studi kasus, analisis aliran barang, cocokkan kebutuhan, lalu simpulkan interdependensi desa-kota."
      badge="Pertemuan 2"
      identityFields={lkpd2.identityFields}
      validate={validate}
      answerKeys={
        <div className="space-y-2 text-sm text-text">
          <p>
            <strong>Kegiatan A:</strong> Beras, cabai, dan sayuran segar disuplai desa; pupuk buatan
            pabrik, pakaian jadi, dan alat elektronik disuplai kota.
          </p>
          <p>
            <strong>Kegiatan B:</strong> 1-b, 2-a, 3-c.
          </p>
          <p>
            <strong>Kegiatan C:</strong> bahan pangan; barang olahan/industri, teknologi, dan
            fasilitas; saling membutuhkan/melengkapi (interdependensi).
          </p>
        </div>
      }
    >
      {({ answers, setAnswer, disabled }) => (
        <div className="space-y-3">
          <section className="rounded-[var(--radius-lg)] border-2 border-accent/50 bg-accent-soft/40 p-4 sm:p-5">
            <h2 className="flex items-center gap-2 text-sm font-extrabold text-primary sm:text-base">
              <AppIcon name="store" size={18} /> {lkpd2.caseStudyTitle}
            </h2>
            <blockquote className="mt-2 border-l-4 border-accent pl-3 text-sm leading-relaxed text-text italic">
              “{lkpd2.caseStudy}”
            </blockquote>
          </section>

          <WorksheetSection number="A" title={lkpd2.activityA.title} instruction="Jawab berdasarkan studi kasus di atas.">
            <div className="space-y-3">
              {lkpd2.activityA.questions.map((question, index) => {
                const value = String(answers[`a.${question.id}`] ?? '')
                return (
                  <Field key={question.id} label={`${index + 1}. ${question.prompt}`} hint={`${value.length}/1000 karakter`}>
                    {({ id, describedBy }) => (
                      <Textarea
                        id={id}
                        aria-describedby={describedBy}
                        value={value}
                        onChange={(event) => setAnswer(`a.${question.id}`, event.target.value)}
                        disabled={disabled}
                        maxLength={1000}
                        className="min-h-24"
                        placeholder="Tulis jawabanmu…"
                      />
                    )}
                  </Field>
                )
              })}
            </div>
          </WorksheetSection>

          <WorksheetSection
            number="B"
            title={lkpd2.activityB.title}
            instruction={lkpd2.activityB.instruction}
          >
            <ul className="space-y-2">
              {lkpd2.activityB.pairs.map((pair, index) => (
                <li
                  key={pair.id}
                  className="grid gap-2 rounded-[var(--radius-md)] border border-border/70 bg-bg/40 p-3 sm:grid-cols-[1fr_220px] sm:items-center"
                >
                  <p className="flex min-w-0 gap-2 text-sm leading-relaxed text-text">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface-muted text-[11px] font-extrabold text-text-muted">
                      {index + 1}
                    </span>
                    {pair.left}
                  </p>
                  <SimpleSelect
                    label={`Pasangan untuk ${pair.left}`}
                    value={String(answers[`b.${pair.id}`] ?? '')}
                    onValueChange={(value) => setAnswer(`b.${pair.id}`, value)}
                    options={lkpd2.activityB.options.map((option) => ({
                      value: option.key,
                      label: `${option.key}. ${option.text}`,
                    }))}
                    placeholder="Pilih pasangan…"
                    disabled={disabled}
                  />
                </li>
              ))}
            </ul>
            <p className="mt-2 flex items-start gap-1.5 text-[11px] leading-snug text-text-muted">
              <AppIcon name="info" size={13} className="mt-0.5 shrink-0" />
              Alternatif tarik garis: gunakan pilihan dropdown ini dengan tombol atau layar sentuh.
            </p>
          </WorksheetSection>

          <WorksheetSection
            number="C"
            title={lkpd2.activityC.title}
            instruction={lkpd2.activityC.instruction}
          >
            <div className="space-y-3">
              {lkpd2.activityC.conclusions.map((item) => (
                <Field key={item.id} label={item.prompt}>
                  {({ id }) => (
                    <Textarea
                      id={id}
                      value={String(answers[`c.${item.id}`] ?? '')}
                      onChange={(event) => setAnswer(`c.${item.id}`, event.target.value)}
                      disabled={disabled}
                      maxLength={500}
                      className="min-h-20"
                      placeholder="Lengkapi kalimat…"
                    />
                  )}
                </Field>
              ))}
            </div>
            <div className="mt-3 rounded-[var(--radius-md)] bg-primary-soft/50 p-3">
              <p className="flex items-center gap-1.5 text-xs font-extrabold text-primary">
                <AppIcon name="arrow-left-right" size={14} /> Alur ketergantungan
              </p>
              <p className="mt-1 text-xs text-text-muted">
                Desa → pangan & bahan baku → Kota → barang industri, teknologi & fasilitas → Desa
              </p>
            </div>
          </WorksheetSection>
        </div>
      )}
    </WorksheetPageLayout>
  )
}
