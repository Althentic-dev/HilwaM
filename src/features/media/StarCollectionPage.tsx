import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { AppIcon, type AppIconName } from '@/components/ui/AppIcon'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { StarRating } from '@/components/media/StarRating'
import { useGameProgress } from '@/hooks/useGameProgress'
import { gameMeta, gameOrder } from '@/features/media/game-meta'
import {
  CERTIFICATE_STAR_THRESHOLD,
  MAX_TOTAL_STARS,
  pointsForStars,
} from '@/lib/games'
import { formatDateTime } from '@/lib/dates'

interface Achievement {
  id: string
  title: string
  description: string
  icon: AppIconName
  unlocked: boolean
}

export function StarCollectionPage() {
  const { byGame, totalStars, points, loading } = useGameProgress()
  const played = [...byGame.values()].filter((entry) => entry.plays > 0).length

  const achievements: Achievement[] = [
    {
      id: 'first-step',
      title: 'Langkah Pertama',
      description: 'Mainkan satu tantangan Media Digital.',
      icon: 'flag',
      unlocked: played > 0,
    },
    {
      id: 'collector',
      title: 'Kolektor Bintang',
      description: 'Kumpulkan 6 bintang.',
      icon: 'star',
      unlocked: totalStars >= 6,
    },
    {
      id: 'full-stars',
      title: 'Bintang Penuh',
      description: `Kumpulkan ${MAX_TOTAL_STARS} bintang dari semua tantangan.`,
      icon: 'crown',
      unlocked: totalStars >= MAX_TOTAL_STARS,
    },
    {
      id: 'wheel-master',
      title: 'Pemutar Roda',
      description: 'Dapatkan 3 bintang di Roda Putar Interaksi.',
      icon: 'compass',
      unlocked: (byGame.get('wheel')?.bestStars ?? 0) === 3,
    },
    {
      id: 'detective-master',
      title: 'Detektif Ulung',
      description: 'Dapatkan 3 bintang di Detektif Interaksi.',
      icon: 'search',
      unlocked: (byGame.get('detective')?.bestStars ?? 0) === 3,
    },
    {
      id: 'matching-master',
      title: 'Pencocok Hebat',
      description: 'Dapatkan 3 bintang di Cocokkan Pasangan.',
      icon: 'puzzle',
      unlocked: (byGame.get('matching')?.bestStars ?? 0) === 3,
    },
    {
      id: 'quiz-master',
      title: 'Juara Kuis',
      description: 'Dapatkan 3 bintang di Kuis Tantangan.',
      icon: 'brain',
      unlocked: (byGame.get('quiz')?.bestStars ?? 0) === 3,
    },
    {
      id: 'certificate-ready',
      title: 'Siap Sertifikat',
      description: `Kumpulkan ${CERTIFICATE_STAR_THRESHOLD} bintang untuk membuka sertifikat.`,
      icon: 'award',
      unlocked: totalStars >= CERTIFICATE_STAR_THRESHOLD,
    },
  ]

  const unlockedCount = achievements.filter((item) => item.unlocked).length

  return (
    <div>
      <PageHeader
        eyebrow="Media Digital"
        title="Koleksi Bintang"
        description="Semua bintang dan lencana yang kamu kumpulkan dari mini-game, tersimpan di perangkat ini."
        breadcrumbs={[
          { label: 'Beranda', to: '/belajar' },
          { label: 'Media Digital', to: '/media' },
          { label: 'Koleksi Bintang' },
        ]}
        actions={<Badge variant="accent">{unlockedCount}/{achievements.length} lencana</Badge>}
      />

      <Card variant="highlighted" className="mb-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-extrabold tracking-[0.14em] text-accent uppercase">Total koleksi</p>
            <p className="mt-1 flex flex-wrap items-center gap-2 text-3xl font-extrabold text-surface">
              <AppIcon name="star" size={28} className="fill-accent text-accent" />
              {totalStars}
              <span className="text-base text-surface/70">/ {MAX_TOTAL_STARS} bintang</span>
            </p>
            <p className="mt-1 text-xs text-surface/75">{points} poin • {played}/4 tantangan dimainkan</p>
          </div>
          <Button asChild variant="secondary" size="sm">
            <Link to="/media/sertifikat">
              <AppIcon name="award" size={16} /> Sertifikat
            </Link>
          </Button>
        </div>
        <div className="mt-3">
          <ProgressBar value={(totalStars / MAX_TOTAL_STARS) * 100} tone="accent" />
        </div>
      </Card>

      <section aria-labelledby="per-game" className="mb-4">
        <h2 id="per-game" className="mb-2 flex items-center gap-2 text-lg font-extrabold text-primary">
          <AppIcon name="gamepad" size={19} /> Bintang per tantangan
        </h2>
        <div className="space-y-2">
          {gameOrder.map((key) => {
            const meta = gameMeta[key]
            const progress = byGame.get(key)
            const stars = progress?.bestStars ?? 0
            return (
              <Card key={key} className="flex flex-wrap items-center gap-3 p-3.5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-primary-soft text-primary">
                  <AppIcon name={meta.icon} size={22} />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-extrabold text-primary">{meta.title}</h3>
                  <p className="text-[11px] text-text-muted">
                    {progress?.plays
                      ? `${progress.plays}× dimainkan • skor terbaik ${progress.bestScore} • ${formatDateTime(progress.lastPlayedAt)}`
                      : 'Belum dimainkan'}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <StarRating stars={stars} />
                  <span className="text-xs font-bold text-text-muted">{pointsForStars(stars)} poin</span>
                  <Button asChild size="sm" variant="outline">
                    <Link to={meta.to}>Main</Link>
                  </Button>
                </div>
              </Card>
            )
          })}
        </div>
      </section>

      <section aria-labelledby="achievements">
        <h2 id="achievements" className="mb-2 flex items-center gap-2 text-lg font-extrabold text-primary">
          <AppIcon name="medal" size={19} /> Lencana pencapaian
        </h2>
        <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
          {achievements.map((achievement) => (
            <Card
              key={achievement.id}
              className={achievement.unlocked ? 'border-accent/50 bg-accent-soft/30' : 'opacity-80'}
            >
              <div className="flex items-start gap-2">
                <span
                  className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                    achievement.unlocked
                      ? 'bg-accent text-primary-strong'
                      : 'bg-surface-muted text-text-muted'
                  }`}
                >
                  <AppIcon name={achievement.unlocked ? achievement.icon : 'lock'} size={19} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-extrabold text-primary">{achievement.title}</h3>
                  <p className="text-[11px] leading-snug text-text-muted">{achievement.description}</p>
                  <p className={`mt-1 text-[10px] font-extrabold uppercase ${achievement.unlocked ? 'text-success' : 'text-text-muted'}`}>
                    {achievement.unlocked ? 'Terbuka' : 'Terkunci'}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {loading && <p className="mt-3 text-xs text-text-muted">Memuat koleksi bintang…</p>}
    </div>
  )
}
