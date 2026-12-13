import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { AppIcon, type AppIconName } from '@/components/ui/AppIcon'
import { LoadingSkeleton } from '@/components/ui/States'
import { useProfile } from '@/app/profile-context'
import { useLearningProgress } from '@/hooks/useLearningProgress'
import { useGameProgress } from '@/hooks/useGameProgress'
import { moduleInfo } from '@/content/module'
import { MAX_TOTAL_STARS } from '@/lib/games'
import type { LearningStatus } from '@/types'

interface JourneyItem {
  key: string
  title: string
  description: string
  to: string
  icon: AppIconName
  group: string
}

const journey: JourneyItem[] = [
  {
    key: 'materi:pengantar',
    title: 'Pengantar Desa & Kota',
    description: 'Kenali dua suasana kehidupan yang berbeda.',
    to: '/materi/pengantar',
    icon: 'book-open',
    group: 'Materi',
  },
  {
    key: 'materi:perbandingan',
    title: 'Perbandingan 5 Aspek',
    description: 'Lingkungan, pekerjaan, sosial, fasilitas, ritme.',
    to: '/materi/perbandingan',
    icon: 'map-pin',
    group: 'Materi',
  },
  {
    key: 'materi:interdependensi',
    title: 'Saling Ketergantungan',
    description: 'Bagaimana desa dan kota saling melengkapi.',
    to: '/materi/interdependensi',
    icon: 'arrow-left-right',
    group: 'Materi',
  },
  {
    key: 'aktivitas:pertemuan-1',
    title: 'Aktivitas Pertemuan 1',
    description: 'Klasifikasi kartu ciri dan pekerjaan desa-kota.',
    to: '/aktivitas/pertemuan-1',
    icon: 'puzzle',
    group: 'Aktivitas',
  },
  {
    key: 'aktivitas:pertemuan-2',
    title: 'Aktivitas Pertemuan 2',
    description: 'Studi kasus pasokan pangan dan gallery walk.',
    to: '/aktivitas/pertemuan-2',
    icon: 'route',
    group: 'Aktivitas',
  },
  {
    key: 'lkpd:1',
    title: 'LKPD 1',
    description: 'Ciri lingkungan dan mata pencaharian.',
    to: '/lkpd/1',
    icon: 'clipboard-list',
    group: 'LKPD',
  },
  {
    key: 'lkpd:2',
    title: 'LKPD 2',
    description: 'Interaksi dan ketergantungan desa-kota.',
    to: '/lkpd/2',
    icon: 'clipboard-list',
    group: 'LKPD',
  },
  {
    key: 'lkpd:3',
    title: 'LKPD 3 (Pengayaan)',
    description: 'Gambar miniatur desa-kota dan alur barang.',
    to: '/lkpd/3',
    icon: 'palette',
    group: 'LKPD',
  },
  {
    key: 'evaluasi',
    title: 'Evaluasi Sumatif',
    description: '10 pilihan ganda dan 2 uraian.',
    to: '/evaluasi',
    icon: 'target',
    group: 'Evaluasi',
  },
  {
    key: 'refleksi',
    title: 'Refleksi',
    description: 'Tuliskan apa yang sudah kamu pelajari.',
    to: '/refleksi',
    icon: 'notebook',
    group: 'Evaluasi',
  },
]

const statusMeta: Record<LearningStatus, { label: string; variant: 'neutral' | 'accent' | 'success' }> = {
  not_started: { label: 'Belum dimulai', variant: 'neutral' },
  in_progress: { label: 'Sedang dikerjakan', variant: 'accent' },
  completed: { label: 'Selesai', variant: 'success' },
}

export function LearnDashboardPage() {
  const { profile } = useProfile()
  const { byKey, loading, error } = useLearningProgress()
  const { totalStars } = useGameProgress()

  const completedCount = journey.filter((item) => byKey.get(item.key)?.status === 'completed').length
  const inProgress = journey.filter((item) => byKey.get(item.key)?.status === 'in_progress').length
  const overallPercent = Math.round(
    journey.reduce((sum, item) => sum + (byKey.get(item.key)?.progressPercent ?? 0), 0) / journey.length,
  )
  const nextItem = journey.find((item) => byKey.get(item.key)?.status !== 'completed') ?? journey[journey.length - 1]

  const groups = [...new Set(journey.map((item) => item.group))]

  return (
    <div>
      <PageHeader
        eyebrow="Peta perjalanan"
        title={`Halo, ${profile?.displayName ?? 'Siswa'}!`}
        description="Lanjutkan petualanganmu mengenal kehidupan desa dan kota. Semua progres tersimpan di perangkat ini."
      />

      <Card variant="highlighted" className="mb-5 overflow-hidden">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-extrabold tracking-[0.14em] text-accent uppercase">Progres keseluruhan</p>
            <p className="mt-0.5 text-2xl font-extrabold text-surface">{overallPercent}%</p>
            <p className="mt-1 text-xs text-surface/75">
              {completedCount} dari {journey.length} bagian selesai
              {inProgress > 0 ? ` • ${inProgress} sedang dikerjakan` : ''}
            </p>
          </div>
          <Button asChild variant="secondary" size="md" className="shrink-0">
            <Link to={nextItem.to}>
              Lanjutkan: {nextItem.title}
              <AppIcon name="arrow-right" size={16} />
            </Link>
          </Button>
        </div>
        <ProgressBar
          value={overallPercent}
          tone="accent"
          className="mt-4 [&_.bg-surface-muted]:bg-white/20"
          label=""
        />
      </Card>

      {error && (
        <p className="mb-4 rounded-[var(--radius-md)] border border-danger/30 bg-danger-soft px-3 py-2 text-sm font-semibold text-danger">
          {error}
        </p>
      )}

      {loading ? (
        <Card>
          <LoadingSkeleton lines={5} />
        </Card>
      ) : (
        <div className="space-y-6">
          {groups.map((group) => (
            <section key={group} aria-labelledby={`group-${group}`}>
              <h2 id={`group-${group}`} className="mb-2 text-sm font-extrabold tracking-[0.12em] text-text-muted uppercase">
                {group}
              </h2>
              <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
                {journey
                  .filter((item) => item.group === group)
                  .map((item) => {
                    const progress = byKey.get(item.key)
                    const status = progress?.status ?? 'not_started'
                    const meta = statusMeta[status]
                    return (
                      <Link
                        key={item.key}
                        to={item.to}
                        className="group flex min-w-0 flex-col rounded-[var(--radius-md)] border border-border/70 bg-surface p-3.5 shadow-card transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-popover"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-primary-soft text-primary">
                            <AppIcon name={item.icon} size={18} />
                          </span>
                          <Badge variant={meta.variant} dot>
                            {meta.label}
                          </Badge>
                        </div>
                        <h3 className="mt-2 text-sm font-extrabold text-primary group-hover:underline">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-text-muted">{item.description}</p>
                        <div className="mt-3 flex items-center justify-between gap-2">
                          <ProgressBar value={progress?.progressPercent ?? 0} className="flex-1" />
                          <span className="text-[11px] font-bold text-text-muted">
                            {progress?.progressPercent ?? 0}%
                          </span>
                        </div>
                      </Link>
                    )
                  })}
              </div>
            </section>
          ))}
        </div>
      )}

      <Card className="mt-6" variant="lesson">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-start gap-2.5">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-accent-soft text-[var(--color-warning)]">
              <AppIcon name="gamepad" size={22} />
            </span>
            <div className="min-w-0">
              <h2 className="text-base font-extrabold text-primary">Media Digital</h2>
              <p className="text-xs leading-relaxed text-text-muted">
                Mini-game, kuis tantangan, dan koleksi bintang. Sudah punya {totalStars}/{MAX_TOTAL_STARS} bintang.
              </p>
            </div>
          </div>
          <Button asChild size="sm" variant="secondary" className="shrink-0">
            <Link to="/media">
              <AppIcon name="play-circle" size={16} /> Buka Media Digital
            </Link>
          </Button>
        </div>
      </Card>

      <Card className="mt-3" variant="muted">
        <div className="flex items-start gap-2.5">
          <AppIcon name="shield" size={18} className="mt-0.5 shrink-0 text-success" />
          <div>
            <h2 className="text-sm font-extrabold text-primary">Tentang penyimpanan di perangkat ini</h2>
            <p className="mt-0.5 text-xs leading-relaxed text-text-muted">
              {moduleInfo.title} tidak memakai akun online. Jawaban dan progres disimpan di browser
              ini (IndexedDB). Jika data situs dihapus, browser diganti, atau perangkat berganti, data
              bisa hilang. Buat cadangan lewat menu <strong>Pengaturan</strong>.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
