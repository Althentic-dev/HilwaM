import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { AppIcon, type AppIconName } from '@/components/ui/AppIcon'
import { Badge } from '@/components/ui/Badge'
import { LessonFooter } from '@/components/learning/LessonFooter'
import { aspekPerbandingan, rangkuman } from '@/content/lessons'

const aspectIcons: Record<string, AppIconName> = {
  environment: 'trees',
  livelihood: 'briefcase',
  social: 'heart-handshake',
  facilities: 'hospital',
  rhythm: 'clock',
}

export function MaterialComparisonPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Materi 2"
        title="Perbandingan Kehidupan Desa dan Kota"
        description="Lima aspek utama: lingkungan fisik, mata pencaharian, hubungan sosial, fasilitas umum, dan ritme kehidupan."
        breadcrumbs={[
          { label: 'Beranda', to: '/belajar' },
          { label: 'Materi', to: '/materi/pengantar' },
          { label: 'Perbandingan' },
        ]}
      />

      {/* Mobile & tablet: one card per aspect */}
      <div className="space-y-3 md:hidden">
        {aspekPerbandingan.map((aspect) => (
          <Card key={aspect.key} variant="lesson" className="p-4">
            <div className="mb-2 flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-primary-soft text-primary">
                <AppIcon name={aspectIcons[aspect.key]} size={18} />
              </span>
              <h2 className="text-sm font-extrabold text-primary">{aspect.title}</h2>
            </div>
            <div className="grid gap-2">
              <div className="rounded-[var(--radius-sm)] bg-success-soft/50 p-2.5">
                <p className="mb-0.5 flex items-center gap-1 text-[11px] font-extrabold tracking-wide text-success uppercase">
                  <AppIcon name="trees" size={12} /> Desa
                </p>
                <p className="text-sm leading-relaxed text-text">{aspect.village}</p>
              </div>
              <div className="rounded-[var(--radius-sm)] bg-accent-soft/60 p-2.5">
                <p className="mb-0.5 flex items-center gap-1 text-[11px] font-extrabold tracking-wide text-[var(--color-warning)] uppercase">
                  <AppIcon name="building" size={12} /> Kota
                </p>
                <p className="text-sm leading-relaxed text-text">{aspect.city}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Desktop table */}
      <Card className="hidden overflow-hidden p-0 md:block" padded={false}>
        <table className="w-full table-fixed border-collapse text-left">
          <caption className="sr-only">Perbandingan karakteristik masyarakat desa dan kota</caption>
          <thead>
            <tr className="bg-primary text-surface">
              <th scope="col" className="w-[22%] px-4 py-3 text-sm font-extrabold">
                Aspek
              </th>
              <th scope="col" className="w-[39%] px-4 py-3 text-sm font-extrabold">
                <span className="inline-flex items-center gap-1.5">
                  <AppIcon name="trees" size={15} /> Masyarakat Desa
                </span>
              </th>
              <th scope="col" className="w-[39%] px-4 py-3 text-sm font-extrabold">
                <span className="inline-flex items-center gap-1.5">
                  <AppIcon name="building" size={15} /> Masyarakat Kota
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {aspekPerbandingan.map((aspect, index) => (
              <tr key={aspect.key} className={index % 2 ? 'bg-bg/50' : 'bg-surface'}>
                <th scope="row" className="px-4 py-3 align-top text-sm font-extrabold text-primary">
                  <span className="flex items-center gap-2">
                    <AppIcon name={aspectIcons[aspect.key]} size={17} className="shrink-0 text-[var(--color-warning)]" />
                    {aspect.title}
                  </span>
                </th>
                <td className="px-4 py-3 align-top text-sm leading-relaxed text-text">{aspect.village}</td>
                <td className="px-4 py-3 align-top text-sm leading-relaxed text-text">{aspect.city}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card className="mt-4" variant="highlighted">
        <div className="flex items-start gap-2.5">
          <AppIcon name="book-marked" size={20} className="mt-0.5 shrink-0 text-accent" />
          <div>
            <h2 className="text-base font-extrabold text-surface">Rangkuman</h2>
            <p className="mt-1 text-sm leading-relaxed text-surface/85">{rangkuman}</p>
          </div>
        </div>
      </Card>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {['Paguyuban', 'Patembayan', 'Agraris', 'Heterogen'].map((term) => (
          <Badge key={term} variant="neutral">
            {term}
          </Badge>
        ))}
      </div>

      <LessonFooter contentKey="materi:perbandingan" nextTo="/materi/interdependensi" nextLabel="Saling ketergantungan" />
    </div>
  )
}
