import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { AppIcon } from '@/components/ui/AppIcon'
import { Button } from '@/components/ui/Button'
import { InterdependenceDiagram } from '@/components/learning/InterdependenceDiagram'
import { LessonFooter } from '@/components/learning/LessonFooter'
import { interdependensi, rangkuman, sikapMenghargai } from '@/content/lessons'

export function MaterialInterdependencePage() {
  return (
    <div>
      <PageHeader
        eyebrow="Materi 3"
        title="Interaksi dan Saling Ketergantungan"
        description="Desa dan kota tidak bisa berdiri sendiri. Keduanya saling membutuhkan dalam kehidupan sehari-hari."
        breadcrumbs={[
          { label: 'Beranda', to: '/belajar' },
          { label: 'Materi', to: '/materi/pengantar' },
          { label: 'Interdependensi' },
        ]}
      />

      <Card className="mb-4" variant="lesson">
        <p className="text-sm leading-relaxed text-text sm:text-[15px]">{interdependensi.introduction}</p>
      </Card>

      <InterdependenceDiagram />

      <Card className="mt-4" variant="muted">
        <h2 className="flex items-center gap-2 text-base font-extrabold text-primary">
          <AppIcon name="heart-handshake" size={19} /> Sikap menghargai keragaman
        </h2>
        <ul className="mt-2 space-y-2.5">
          {sikapMenghargai.map((item) => (
            <li key={item.title} className="flex gap-2.5">
              <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-primary-strong">
                <AppIcon name="check" size={13} />
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-primary">{item.title}</h3>
                <p className="text-sm leading-relaxed text-text-muted">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="mt-3" variant="highlighted">
        <h2 className="text-base font-extrabold text-surface">Rangkuman</h2>
        <p className="mt-1 text-sm leading-relaxed text-surface/85">{rangkuman}</p>
        <Button asChild variant="secondary" size="sm" className="mt-3">
          <Link to="/glosarium">
            <AppIcon name="library" size={16} /> Buka glosarium
          </Link>
        </Button>
      </Card>

      <LessonFooter contentKey="materi:interdependensi" nextTo="/aktivitas/pertemuan-1" nextLabel="Aktivitas pertemuan 1" />
    </div>
  )
}
