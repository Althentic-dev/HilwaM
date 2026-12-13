import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { AppIcon } from '@/components/ui/AppIcon'
import { RubricTable } from '@/components/learning/RubricTable'
import {
  capaianPembelajaran,
  kompetensiAwal,
  moduleInfo,
  pemahamanBermakna,
  pertanyaanPemantik,
  profilPancasila,
  rencanaAsesmen,
  saranaPrasarana,
  tujuanPembelajaran,
} from '@/content/module'
import { karyaRubric, presentasiRubric, sikapRubric } from '@/content/rubrics'

const identity: [string, string][] = [
  ['Penyusun', `${moduleInfo.author} (NPM ${moduleInfo.npm})`],
  ['Institusi', moduleInfo.institution],
  ['Sekolah', moduleInfo.school],
  ['Tahun ajaran', moduleInfo.academicYear],
  ['Mata pelajaran', moduleInfo.subject],
  ['Fase / Kelas', moduleInfo.phase],
  ['Topik', moduleInfo.topic],
  ['Alokasi', moduleInfo.allocation],
  ['Model / Moda', `${moduleInfo.model} • ${moduleInfo.mode}`],
  ['Target peserta', moduleInfo.targetStudents],
]

export function ModuleOverviewPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Dokumen kurikulum"
        title="Modul Ajar"
        description="Ringkasan informasi umum, komponen inti, asesmen, dan rubrik dari modul sumber IPAS kelas IV."
        breadcrumbs={[{ label: 'Beranda', to: '/belajar' }, { label: 'Modul Ajar' }]}
        actions={<Badge variant="primary">Fase B • Kelas IV</Badge>}
      />

      <Card className="mb-4" variant="lesson">
        <h2 className="mb-2 flex items-center gap-2 text-base font-extrabold text-primary">
          <AppIcon name="file-text" size={18} /> Informasi umum
        </h2>
        <dl className="grid gap-x-4 gap-y-1.5 text-sm sm:grid-cols-2">
          {identity.map(([label, value]) => (
            <div key={label} className="flex min-w-0 flex-col border-b border-border/50 pb-1.5 last:border-0 sm:flex-row sm:gap-2">
              <dt className="shrink-0 text-xs font-bold text-text-muted sm:w-32">{label}</dt>
              <dd className="min-w-0 font-semibold text-text">{value}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <div className="grid gap-3 lg:grid-cols-2">
        <Card variant="lesson">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-primary">
            <AppIcon name="target" size={18} /> Capaian Pembelajaran
          </h2>
          <p className="mt-1 text-[11px] font-extrabold tracking-wide text-[var(--color-warning)] uppercase">
            {capaianPembelajaran.element}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-text">{capaianPembelajaran.text}</p>
        </Card>

        <Card variant="lesson">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-primary">
            <AppIcon name="layers" size={18} /> Kompetensi awal
          </h2>
          <ul className="mt-2 space-y-1.5">
            {kompetensiAwal.map((item) => (
              <li key={item} className="flex gap-1.5 text-sm text-text-muted">
                <AppIcon name="check" size={14} className="mt-1 shrink-0 text-success" />
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <section className="mt-4" aria-labelledby="profil-pancasila">
        <h2 id="profil-pancasila" className="mb-2 flex items-center gap-2 text-base font-extrabold text-primary">
          <AppIcon name="heart-handshake" size={18} /> Profil Pelajar Pancasila
        </h2>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {profilPancasila.map((item) => (
            <Card key={item.dimension} className="p-4">
              <Badge variant="accent">{item.dimension}</Badge>
              <p className="mt-1.5 text-sm leading-relaxed text-text-muted">{item.practice}</p>
            </Card>
          ))}
        </div>
      </section>

      <Card className="mt-4" variant="lesson">
        <h2 className="flex items-center gap-2 text-base font-extrabold text-primary">
          <AppIcon name="list-checks" size={18} /> Tujuan pembelajaran
        </h2>
        <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-text">
          {tujuanPembelajaran.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </Card>

      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        <Card variant="highlighted">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-surface">
            <AppIcon name="lightbulb" size={18} className="text-accent" /> Pemahaman bermakna
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-surface/85">{pemahamanBermakna}</p>
        </Card>
        <Card variant="muted">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-primary">
            <AppIcon name="help-circle" size={18} /> Pertanyaan pemantik
          </h2>
          <ol className="mt-2 space-y-2">
            {pertanyaanPemantik.map((question, index) => (
              <li key={question} className="flex gap-2 text-sm leading-relaxed text-text">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-extrabold text-primary-strong">
                  {index + 1}
                </span>
                <span className="italic">“{question}”</span>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      <Card className="mt-4" variant="lesson">
        <h2 className="flex items-center gap-2 text-base font-extrabold text-primary">
          <AppIcon name="layers" size={18} /> Sarana & prasarana
        </h2>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          <div className="rounded-[var(--radius-sm)] bg-bg/60 p-2.5">
            <p className="text-xs font-extrabold text-primary">Media pembelajaran</p>
            <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-text-muted">
              {saranaPrasarana.media.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-[var(--radius-sm)] bg-bg/60 p-2.5">
            <p className="text-xs font-extrabold text-primary">Alat & bahan</p>
            <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-text-muted">
              {saranaPrasarana.tools.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      <Card className="mt-3" variant="lesson">
        <h2 className="flex items-center gap-2 text-base font-extrabold text-primary">
          <AppIcon name="clipboard-list" size={18} /> Rencana asesmen & tindak lanjut
        </h2>
        <ul className="mt-2 space-y-2">
          {rencanaAsesmen.map((item) => (
            <li key={item.title} className="rounded-[var(--radius-sm)] bg-bg/60 p-2.5">
              <p className="flex flex-wrap items-center gap-1.5 text-sm font-extrabold text-primary">
                {item.title}
                <Badge variant="neutral">{item.timing}</Badge>
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-text-muted">{item.description}</p>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button asChild size="sm" variant="outline">
            <Link to="/aktivitas/pertemuan-1">
              <AppIcon name="puzzle" size={15} /> Skenario Pertemuan 1
            </Link>
          </Button>
          <Button asChild size="sm" variant="outline">
            <Link to="/aktivitas/pertemuan-2">
              <AppIcon name="route" size={15} /> Skenario Pertemuan 2
            </Link>
          </Button>
        </div>
      </Card>

      <section className="mt-5 space-y-2.5" aria-labelledby="rubrik">
        <h2 id="rubrik" className="flex items-center gap-2 text-base font-extrabold text-primary">
          <AppIcon name="award" size={18} /> Rubrik penilaian
        </h2>
        <RubricTable title="Rubrik Penilaian Sikap (Profil Pelajar Pancasila)" rows={sikapRubric} />
        <RubricTable title="Rubrik Penilaian Kinerja Presentasi & Gallery Walk" rows={presentasiRubric} />
        <RubricTable title="Rubrik Penilaian Karya Gambar Pengayaan (LKPD 3)" rows={karyaRubric} />
        <p className="text-[11px] leading-relaxed text-text-muted">
          Rubrik dipakai guru untuk penilaian formatif dan karya pada perangkat yang sama melalui{' '}
          <Link to="/guru" className="font-bold text-primary underline">
            Mode Guru
          </Link>
          .
        </p>
      </section>
    </div>
  )
}
