import { AppIcon } from '@/components/ui/AppIcon'
import { Field, Input, Textarea } from '@/components/ui/FormControls'
import { WorksheetSection } from '@/components/worksheets/WorksheetSection'
import { WorksheetPageLayout } from '@/components/worksheets/WorksheetPageLayout'
import { DrawingCanvas } from '@/components/worksheets/DrawingCanvas'
import { lkpd3 } from '@/content/worksheets'
import { karyaRubric } from '@/content/rubrics'
import type { WorksheetAnswers } from '@/types'

function validate(answers: WorksheetAnswers): string[] {
  const errors: string[] = []
  if (!String(answers['identity.nama-siswa'] ?? '').trim()) errors.push('Isi nama siswa.')
  if (!String(answers['identity.kelas-tanggal'] ?? '').trim()) errors.push('Isi kelas/tanggal.')
  if (!String(answers['drawing.village'] ?? '').trim()) errors.push('Tulis ciri utama desa.')
  if (!String(answers['drawing.city'] ?? '').trim()) errors.push('Tulis ciri utama kota.')
  const hasDrawing = String(answers['drawing.image'] ?? '').startsWith('data:image/')
  const description = String(answers['drawing.description'] ?? '').trim()
  if (!hasDrawing && description.length < 20) {
    errors.push('Gambar miniatur atau tulis deskripsi karya minimal 20 karakter.')
  }
  return errors
}

export function Worksheet3Page() {
  return (
    <WorksheetPageLayout
      worksheetKey={lkpd3.key}
      title={lkpd3.title}
      subtitle="Pengayaan: gambar suasana desa dan kota beserta alur perdagangan barang, lalu beri label ciri utamanya."
      badge="Pengayaan"
      identityFields={lkpd3.identityFields}
      validate={validate}
      answerKeys={
        <div className="space-y-3 text-sm text-text">
          {karyaRubric.map((row) => (
            <div key={row.aspect}>
              <p className="font-extrabold text-primary">{row.aspect}</p>
              <ul className="mt-1 space-y-1 text-xs text-text-muted">
                {row.levels.map((level) => (
                  <li key={level.score}>
                    <strong className="text-text">Skor {level.score}:</strong> {level.description}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="text-xs text-text-muted">
            Guru menilai karya secara manual pada perangkat yang sama melalui Mode Guru.
          </p>
        </div>
      }
      footerNote="Gambar dan catatanmu disimpan di browser perangkat ini."
    >
      {({ answers, setAnswer, disabled }) => (
        <div className="space-y-3">
          <WorksheetSection
            title="Lembar Karya Ilustrasi Desa dan Kota"
            instruction={lkpd3.instruction}
            aside={<span className="text-xs font-bold text-text-muted">Maks. 1000 × 620 px</span>}
          >
            <DrawingCanvas
              value={String(answers['drawing.image'] ?? '')}
              onChange={(dataUrl) => setAnswer('drawing.image', dataUrl)}
              disabled={disabled}
            />
          </WorksheetSection>

          <WorksheetSection number="1" title="Label & catatan karya">
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label={`${lkpd3.labels.village} (contoh: sawah, rumah panggung, petani)`}>
                {({ id }) => (
                  <Textarea
                    id={id}
                    value={String(answers['drawing.village'] ?? '')}
                    onChange={(event) => setAnswer('drawing.village', event.target.value)}
                    disabled={disabled}
                    maxLength={500}
                    className="min-h-20"
                    placeholder="Sawah hijau, petani, ternak, sungai…"
                  />
                )}
              </Field>
              <Field label={`${lkpd3.labels.city} (contoh: gedung, pabrik, transportasi)`}>
                {({ id }) => (
                  <Textarea
                    id={id}
                    value={String(answers['drawing.city'] ?? '')}
                    onChange={(event) => setAnswer('drawing.city', event.target.value)}
                    disabled={disabled}
                    maxLength={500}
                    className="min-h-20"
                    placeholder="Gedung bertingkat, pabrik, bus, mall…"
                  />
                )}
              </Field>
            </div>

            <div className="mt-3 space-y-3">
              <Field
                label="Alur perdagangan barang"
                hint="Contoh: beras dari desa → pasar induk kota → truk membawa pupuk dan pakaian ke desa."
              >
                {({ id }) => (
                  <Input
                    id={id}
                    value={String(answers['drawing.tradeFlow'] ?? '')}
                    onChange={(event) => setAnswer('drawing.tradeFlow', event.target.value)}
                    disabled={disabled}
                    maxLength={500}
                    placeholder="Tulis alur barang dua arah…"
                  />
                )}
              </Field>
              <Field
                label="Deskripsi karya (alternatif teks)"
                hint="Boleh diisi jika kamu lebih nyaman menjelaskan dengan tulisan."
              >
                {({ id }) => (
                  <Textarea
                    id={id}
                    value={String(answers['drawing.description'] ?? '')}
                    onChange={(event) => setAnswer('drawing.description', event.target.value)}
                    disabled={disabled}
                    maxLength={2000}
                    placeholder="Jelaskan apa yang kamu gambar…"
                  />
                )}
              </Field>
            </div>

            <div className="mt-3 flex items-start gap-2 rounded-[var(--radius-md)] bg-primary-soft/60 p-3 text-xs leading-relaxed text-primary">
              <AppIcon name="palette" size={16} className="mt-0.5 shrink-0" />
              Gunakan warna berbeda untuk desa dan kota. Tambahkan panah alur barang agar karyamu mudah
              dipahami.
            </div>
          </WorksheetSection>
        </div>
      )}
    </WorksheetPageLayout>
  )
}
