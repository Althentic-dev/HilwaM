import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { AppIcon } from '@/components/ui/AppIcon'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { StarRating } from '@/components/media/StarRating'
import { useGameProgress } from '@/hooks/useGameProgress'
import { useProfile } from '@/app/profile-context'
import { gameMeta, gameOrder } from '@/features/media/game-meta'
import { CERTIFICATE_STAR_THRESHOLD, MAX_TOTAL_STARS } from '@/lib/games'
import { formatDate } from '@/lib/dates'

export function CertificatePage() {
  const { profile } = useProfile()
  const { byGame, totalStars, points } = useGameProgress()
  const eligible = totalStars >= CERTIFICATE_STAR_THRESHOLD

  return (
    <div>
      <PageHeader
        eyebrow="Media Digital"
        title="Sertifikat Pencapaian"
        description={`Kumpulkan minimal ${CERTIFICATE_STAR_THRESHOLD} dari ${MAX_TOTAL_STARS} bintang untuk membuka sertifikat belajar.`}
        className="print:hidden"
        breadcrumbs={[
          { label: 'Beranda', to: '/belajar' },
          { label: 'Media Digital', to: '/media' },
          { label: 'Sertifikat' },
        ]}
        actions={
          eligible ? (
            <Button onClick={() => window.print()} leftIcon={<AppIcon name="printer" size={16} />} className="print:hidden">
              Cetak / simpan PDF
            </Button>
          ) : (
            <Badge variant="warning">Belum terbuka</Badge>
          )
        }
      />

      {!eligible ? (
        <Card variant="lesson" className="mx-auto max-w-2xl text-center">
          <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-surface-muted text-text-muted">
            <AppIcon name="lock-keyhole" size={30} />
          </span>
          <h2 className="mt-2 text-xl font-extrabold text-primary">Sertifikat masih terkunci</h2>
          <p className="mt-1 text-sm text-text-muted">
            Kamu punya <strong>{totalStars}</strong> bintang. Butuh {CERTIFICATE_STAR_THRESHOLD} bintang untuk membukanya.
            Mainkan tantangan berikut untuk menambah bintang.
          </p>
          <ProgressBar
            value={(totalStars / CERTIFICATE_STAR_THRESHOLD) * 100}
            className="mx-auto mt-3 max-w-sm"
            label="Menuju sertifikat"
            showValue
            tone="accent"
          />
          <ul className="mx-auto mt-4 max-w-md space-y-1.5 text-left">
            {gameOrder.map((key) => (
              <li key={key} className="flex items-center gap-2 rounded-[var(--radius-sm)] bg-bg/60 px-3 py-2">
                <AppIcon name={gameMeta[key].icon} size={17} className="shrink-0 text-primary" />
                <span className="min-w-0 flex-1 text-sm font-bold text-text">{gameMeta[key].title}</span>
                <StarRating stars={byGame.get(key)?.bestStars ?? 0} size={13} />
                <Button asChild size="sm" variant="ghost">
                  <Link to={gameMeta[key].to}>Main</Link>
                </Button>
              </li>
            ))}
          </ul>
          <Button asChild variant="outline" className="mt-4">
            <Link to="/media">
              <AppIcon name="arrow-left" size={16} /> Kembali ke Media Digital
            </Link>
          </Button>
        </Card>
      ) : (
        <div>
          <article
            data-testid="certificate"
            className="relative mx-auto max-w-3xl overflow-hidden rounded-[var(--radius-xl)] border-[10px] border-double border-primary bg-surface p-5 text-center shadow-card sm:p-10 print:max-w-none print:border-4 print:shadow-none"
          >
            <div className="pointer-events-none absolute inset-3 rounded-[var(--radius-lg)] border border-accent/60" aria-hidden />
            <div className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-accent/15" aria-hidden />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-primary-soft" aria-hidden />

            <div className="relative">
              <div className="mx-auto mb-2 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-accent">
                <AppIcon name="award" size={30} />
              </div>
              <p className="text-[11px] font-extrabold tracking-[0.28em] text-[var(--color-warning)] uppercase">
                Petualangan Interaksi Sosial
              </p>
              <h2 className="mt-1 font-serif text-3xl font-extrabold text-primary sm:text-4xl">
                Sertifikat Pencapaian
              </h2>
              <p className="mt-3 text-xs text-text-muted">Diberikan dengan bangga kepada</p>
              <p className="mt-1 text-2xl font-extrabold text-primary sm:text-3xl">
                {profile?.displayName ?? 'Siswa'}
              </p>
              {profile?.classLabel && (
                <p className="text-sm font-bold text-text-muted">Kelas {profile.classLabel}</p>
              )}
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-text">
                atas keberhasilan menyelesaikan rangkaian <strong>Media Digital</strong> pembelajaran
                “Mengenal Perbedaan Kehidupan Masyarakat Desa dan Kota” dengan koleksi{' '}
                <strong>{totalStars} dari {MAX_TOTAL_STARS} bintang</strong> ({points} poin).
              </p>

              <div className="mx-auto mt-4 flex max-w-md flex-wrap items-center justify-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1.5 text-xs font-extrabold text-[var(--color-warning)]">
                  <AppIcon name="star" size={15} /> {totalStars} bintang
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1.5 text-xs font-extrabold text-primary">
                  <AppIcon name="trophy" size={15} /> {points} poin
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-success-soft px-3 py-1.5 text-xs font-extrabold text-success">
                  <AppIcon name="check-circle" size={15} /> 4 tantangan
                </span>
              </div>

              <div className="mt-8 flex flex-col items-center justify-between gap-5 text-xs sm:flex-row sm:items-end">
                <div className="text-center sm:text-left">
                  <p className="font-bold text-text-muted">Tanggal</p>
                  <p className="font-extrabold text-primary">{formatDate(new Date().toISOString())}</p>
                </div>
                <div className="text-center">
                  <p className="font-serif text-lg text-primary italic">Petualangan Interaksi Sosial</p>
                  <div className="mx-auto mt-0.5 h-px w-44 bg-border" />
                  <p className="mt-0.5 font-bold text-text-muted">Sertifikat belajar digital</p>
                </div>
              </div>
            </div>
          </article>

          <p className="mx-auto mt-3 flex max-w-3xl items-start gap-1.5 text-[11px] leading-relaxed text-text-muted print:hidden">
            <AppIcon name="info" size={13} className="mt-0.5 shrink-0" />
            Ini adalah sertifikat pencapaian belajar dari aplikasi, bukan sertifikat resmi sekolah. Data
            bintang tersimpan di perangkat ini; gunakan tombol cetak untuk menyimpan sebagai PDF.
          </p>

          <div className="mx-auto mt-4 flex max-w-3xl flex-wrap justify-center gap-2 print:hidden">
            <Button onClick={() => window.print()} leftIcon={<AppIcon name="printer" size={16} />}>
              Cetak / simpan PDF
            </Button>
            <Button asChild variant="outline">
              <Link to="/media/bintang">
                <AppIcon name="star" size={16} /> Koleksi bintang
              </Link>
            </Button>
            <Button asChild variant="ghost">
              <Link to="/media">Kembali ke Media Digital</Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
