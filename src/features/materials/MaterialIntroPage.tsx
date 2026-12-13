import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { AppIcon } from '@/components/ui/AppIcon'
import { VillageCityIllustration } from '@/components/learning/VillageCityIllustration'
import { LessonFooter } from '@/components/learning/LessonFooter'
import { pengantar } from '@/content/lessons'
import { pertanyaanPemantik } from '@/content/module'

const quickFacts = [
  {
    title: 'Masyarakat Desa',
    badge: 'Desa',
    icon: 'trees' as const,
    points: [
      'Lingkungan asri dengan sawah, ladang, dan pepohonan.',
      'Banyak bekerja di sektor agraris.',
      'Hubungan sosial erat dan gotong royong tinggi.',
    ],
  },
  {
    title: 'Masyarakat Kota',
    badge: 'Kota',
    icon: 'building' as const,
    points: [
      'Bangunan tinggi, jalan aspal, dan kendaraan padat.',
      'Pekerjaan heterogen di bidang industri dan jasa.',
      'Hubungan sosial cenderung individualistis.',
    ],
  },
]

export function MaterialIntroPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Materi 1"
        title={pengantar.title}
        description="Dua bentuk komunitas pemukiman manusia dengan suasana dan pola kehidupan yang berbeda."
        breadcrumbs={[
          { label: 'Beranda', to: '/belajar' },
          { label: 'Materi', to: '/materi/pengantar' },
          { label: 'Pengantar' },
        ]}
      />

      <Card className="mb-4 overflow-hidden" padded={false}>
        <div className="grid items-center gap-2 p-4 sm:p-5 md:grid-cols-[1.15fr_0.85fr]">
          <div className="min-w-0 px-1">
            {pengantar.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mb-2 text-sm leading-relaxed text-text sm:text-[15px]">
                {paragraph}
              </p>
            ))}
            <p className="mt-2 flex items-start gap-1.5 rounded-[var(--radius-sm)] bg-primary-soft/60 px-3 py-2 text-xs leading-relaxed font-semibold text-primary">
              <AppIcon name="lightbulb" size={15} className="mt-0.5 shrink-0" />
              Istilah “cenderung” dipakai untuk sifat sosial, karena tidak semua orang atau daerah
              sama persis.
            </p>
          </div>
          <VillageCityIllustration className="max-h-56" />
        </div>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2">
        {quickFacts.map((fact) => (
          <Card key={fact.title} variant="lesson">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] bg-primary-soft text-primary">
                <AppIcon name={fact.icon} size={20} />
              </span>
              <Badge variant={fact.badge === 'Desa' ? 'success' : 'accent'}>{fact.badge}</Badge>
            </div>
            <h2 className="text-base font-extrabold text-primary">{fact.title}</h2>
            <ul className="mt-1.5 space-y-1 text-sm text-text-muted">
              {fact.points.map((point) => (
                <li key={point} className="flex gap-1.5">
                  <AppIcon name="check" size={14} className="mt-1 shrink-0 text-success" />
                  {point}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <Card className="mt-4" variant="muted">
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

      <LessonFooter contentKey="materi:pengantar" nextTo="/materi/perbandingan" nextLabel="Perbandingan desa-kota" />
    </div>
  )
}
