import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { AppIcon, type AppIconName } from '@/components/ui/AppIcon'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { StarRating } from '@/components/media/StarRating'
import { SoundToggle } from '@/components/media/SoundToggle'
import { useGameProgress } from '@/hooks/useGameProgress'
import { gameMeta, gameOrder } from '@/features/media/game-meta'
import {
  CERTIFICATE_STAR_THRESHOLD,
  MAX_STARS_PER_GAME,
  MAX_TOTAL_STARS,
  pointsForStars,
} from '@/lib/games'
import type { GameKey } from '@/types'

const quickLinks: { to: string; label: string; icon: AppIconName }[] = [
  { to: '/belajar', label: 'Beranda', icon: 'home' },
  { to: '/materi/pengantar', label: 'Materi', icon: 'book-open' },
  { to: '/media', label: 'Petualangan Game', icon: 'gamepad' },
  { to: '/media/kuis', label: 'Kuis Tantangan', icon: 'brain' },
  { to: '/media/bintang', label: 'Koleksi Bintang', icon: 'star' },
  { to: '/media/sertifikat', label: 'Sertifikat', icon: 'award' },
]

export function MediaHubPage() {
  const { byGame, totalStars, points, loading } = useGameProgress()
  const played = [...byGame.values()].filter((entry) => entry.plays > 0).length
  const certificatePercent = Math.min(
    100,
    Math.round((totalStars / CERTIFICATE_STAR_THRESHOLD) * 100),
  )

  return (
    <div>
      <PageHeader
        eyebrow="Media Digital"
        title="Ruang Bermain & Tantangan"
        description="Kumpulkan bintang lewat mini-game, kuis, dan tantangan interaksi desa-kota. Semua tersimpan di perangkat ini."
        breadcrumbs={[{ label: 'Beranda', to: '/belajar' }, { label: 'Media Digital' }]}
        actions={<Badge variant="accent">4 tantangan</Badge>}
      />

      <Card className="mb-4" variant="lesson">
        <div className="flex flex-wrap items-center gap-1.5" role="navigation" aria-label="Menu media digital">
          {quickLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-primary/15 bg-surface px-3.5 text-xs font-extrabold text-primary transition hover:border-primary/40 hover:bg-primary-soft/60"
            >
              <AppIcon name={link.icon} size={15} />
              {link.label}
            </Link>
          ))}
          <SoundToggle />
        </div>
      </Card>

      <Card variant="highlighted" className="mb-4 overflow-hidden">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-extrabold tracking-[0.14em] text-accent uppercase">Koleksi bintang</p>
            <p
              className="mt-0.5 flex flex-wrap items-center gap-2 text-2xl font-extrabold text-surface"
              data-testid="star-total"
            >
              <StarRating stars={3} size={22} className="shrink-0" label="Tiga bintang" />
              {totalStars}/{MAX_TOTAL_STARS}
              <span className="text-sm font-bold text-surface/70">| {points} poin</span>
            </p>
            <p className="mt-1 text-xs text-surface/75">
              {played} dari 4 tantangan pernah dimainkan. Bintang terbaik per game disimpan untuk profil ini.
            </p>
          </div>
          <Button asChild variant="secondary" size="sm" className="shrink-0">
            <Link to="/media/bintang">
              <AppIcon name="star" size={16} /> Lihat koleksi
            </Link>
          </Button>
        </div>
        <div className="mt-4 rounded-[var(--radius-md)] bg-white/10 p-2.5">
          <div className="mb-1 flex items-center justify-between gap-2 text-[11px] font-bold text-surface/80">
            <span>Menuju sertifikat</span>
            <span>
              {Math.min(totalStars, CERTIFICATE_STAR_THRESHOLD)}/{CERTIFICATE_STAR_THRESHOLD} bintang
            </span>
          </div>
          <ProgressBar value={certificatePercent} tone="accent" className="[&_.bg-surface-muted]:bg-white/20" />
        </div>
      </Card>

      <section aria-labelledby="game-list">
        <div className="mb-2 flex items-end justify-between gap-2">
          <h2 id="game-list" className="flex items-center gap-2 text-lg font-extrabold text-primary">
            <AppIcon name="gamepad" size={20} /> Petualangan Game
          </h2>
          <Link to="/media/kuis" className="text-xs font-bold text-primary underline">
            Langsung ke kuis
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {(gameOrder as GameKey[]).map((key) => {
            const meta = gameMeta[key]
            const progress = byGame.get(key)
            const stars = progress?.bestStars ?? 0
            return (
              <Card key={key} variant="interactive" className="flex flex-col">
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] bg-primary-soft text-primary">
                    <AppIcon name={meta.icon} size={24} />
                  </span>
                  <StarRating stars={stars} max={MAX_STARS_PER_GAME} label={`Bintang terbaik ${stars} dari 3`} />
                </div>
                <h3 className="mt-2 text-sm font-extrabold text-primary">{meta.title}</h3>
                <p className="mt-0.5 flex-1 text-xs leading-relaxed text-text-muted">{meta.description}</p>
                <p className="mt-2 text-[11px] font-bold text-text-muted">
                  {progress?.plays
                    ? `Dimainkan ${progress.plays}× • ${pointsForStars(stars)} poin`
                    : 'Belum dimainkan'}
                </p>
                <Button asChild size="sm" className="mt-2 w-full" variant={stars > 0 ? 'outline' : 'primary'}>
                  <Link to={meta.to}>
                    {stars > 0 ? 'Main lagi' : 'Mainkan'}
                    <AppIcon name="arrow-right" size={15} />
                  </Link>
                </Button>
              </Card>
            )
          })}
        </div>
      </section>

      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        <Card variant="muted">
          <h2 className="flex items-center gap-2 text-sm font-extrabold text-primary">
            <AppIcon name="lightbulb" size={17} /> Cara mendapat bintang
          </h2>
          <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-text-muted">
            <li className="flex gap-1.5"><AppIcon name="star" size={13} className="mt-0.5 shrink-0 text-[var(--color-warning)]" /> Setiap tantangan memberi maksimal 3 bintang.</li>
            <li className="flex gap-1.5"><AppIcon name="star" size={13} className="mt-0.5 shrink-0 text-[var(--color-warning)]" /> Bintang terbaik disimpan; bermain lagi tidak menurunkan koleksimu.</li>
            <li className="flex gap-1.5"><AppIcon name="award" size={13} className="mt-0.5 shrink-0 text-[var(--color-warning)]" /> Kumpulkan {CERTIFICATE_STAR_THRESHOLD} bintang untuk membuka sertifikat.</li>
          </ul>
        </Card>
        <Card variant="muted">
          <h2 className="flex items-center gap-2 text-sm font-extrabold text-primary">
            <AppIcon name="shield" size={17} /> Tanpa akun, tetap tersimpan
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-text-muted">
            Bintang disimpan di IndexedDB browser ini bersama data profil lokal. Tidak ada leaderboard online
            atau pengiriman data siswa. Hapus data situs = koleksi bintang ikut hilang; buat backup dari
            Pengaturan.
          </p>
          {loading && <p className="mt-1 text-[11px] text-text-muted">Memuat koleksi bintang…</p>}
        </Card>
      </div>
    </div>
  )
}
