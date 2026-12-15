import { Link } from 'react-router-dom'
import { moduleInfo, tujuanPembelajaran } from '@/content/module'
import { VillageCityIllustration } from '@/components/learning/VillageCityIllustration'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { AppIcon, type AppIconName } from '@/components/ui/AppIcon'
import { HomeQuickMenu } from '@/features/home/HomeQuickMenu'
import { HomeStartCard } from '@/features/home/HomeStartCard'
import { useGameProgress } from '@/hooks/useGameProgress'
import { useInstallPrompt } from '@/hooks/useInstallPrompt'
import { useToast } from '@/components/ui/Toast'
import { MAX_TOTAL_STARS } from '@/lib/games'

const highlights: { icon: AppIconName; title: string; description: string }[] = [
  {
    icon: 'map-pin',
    title: '5 aspek perbandingan',
    description: 'Lingkungan, pekerjaan, hubungan sosial, fasilitas, dan ritme kehidupan.',
  },
  {
    icon: 'gamepad',
    title: 'Media Digital',
    description: 'Mini-game, kuis tantangan, koleksi bintang, dan sertifikat.',
  },
  {
    icon: 'target',
    title: '10 PG + 2 uraian',
    description: 'Evaluasi dengan skor maksimal 100 sesuai pedoman modul.',
  },
  {
    icon: 'shield',
    title: 'Tanpa akun',
    description: 'Semua progres disimpan di perangkatmu melalui IndexedDB.',
  },
]

export function LandingPage() {
  const { canInstall, installed, promptInstall } = useInstallPrompt()
  const { totalStars, points } = useGameProgress()
  const { toast } = useToast()

  const handleInstall = async () => {
    const result = await promptInstall()
    if (result === 'unavailable') {
      toast({
        title: 'Belum bisa dipasang',
        description: 'Buka menu browser lalu pilih “Instal aplikasi” atau “Tambahkan ke layar utama”.',
        variant: 'warning',
      })
    }
  }

  return (
    <div className="min-h-dvh bg-bg">
      <header className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-2 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex min-h-11 items-center gap-2 rounded px-1" aria-label="Beranda">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-[12px] bg-primary text-accent">
            <AppIcon name="book-open" size={18} />
          </span>
          <span className="text-sm font-extrabold text-primary">Petualangan Interaksi Sosial</span>
        </Link>
        {canInstall && (
          <Button size="sm" variant="outline" onClick={handleInstall} leftIcon={<AppIcon name="download" size={16} />}>
            <span className="hidden sm:inline">Pasang aplikasi</span>
            <span className="sm:hidden">Pasang</span>
          </Button>
        )}
      </header>

      <main className="mx-auto w-full max-w-[1200px] px-4 pb-12 sm:px-6 lg:px-8">
        <h1 className="sr-only">
          Petualangan Interaksi Sosial: mengenal perbedaan kehidupan masyarakat desa dan kota
        </h1>

        <section aria-label="Menu utama dan koleksi bintang" className="pt-1">
          <HomeQuickMenu />

          <div className="mt-4 text-center">
            <p className="inline-flex flex-wrap items-center justify-center gap-1.5 text-lg font-extrabold text-primary sm:text-xl">
              <AppIcon name="star" size={22} className="fill-accent text-accent" />
              {totalStars}/{MAX_TOTAL_STARS}
              <span className="text-sm font-bold text-text-muted sm:text-base">| {points} poin</span>
            </p>
            <ProgressBar
              value={(totalStars / MAX_TOTAL_STARS) * 100}
              tone="accent"
              className="mx-auto mt-1.5 max-w-md"
              label="Koleksi bintang"
            />
          </div>
        </section>

        <section className="mt-5" aria-label="Mulai belajar">
          <HomeStartCard />
          {installed && (
            <p className="mt-2 flex items-center justify-center gap-1.5 text-xs font-bold text-success">
              <AppIcon name="circle-check" size={14} /> Aplikasi sudah terpasang di perangkat ini.
            </p>
          )}
        </section>

        <Card className="mx-auto mt-4 max-w-2xl" variant="default">
          <h2 className="text-center text-lg font-extrabold text-primary">Tujuan petualanganmu</h2>
          <ul className="mt-3 space-y-2.5">
            {tujuanPembelajaran.map((item, index) => (
              <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-text">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-extrabold text-primary-strong">
                  {index + 1}
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Card>

        <Card className="mt-4 overflow-hidden" padded={false}>
          <div className="grid items-center gap-2 p-4 sm:p-5 md:grid-cols-[1fr_1fr]">
            <div className="min-w-0 px-1">
              <div className="mb-2 flex flex-wrap gap-1.5">
                <Badge variant="primary">IPAS Kelas IV</Badge>
                <Badge variant="accent">Fase B</Badge>
                <Badge variant="neutral">Discovery Learning</Badge>
              </div>
              <h2 className="text-2xl leading-tight font-extrabold text-primary sm:text-3xl">
                Petualangan Interaksi Sosial
              </h2>
              <p className="mt-1.5 text-sm font-bold text-[var(--color-warning)] sm:text-base">
                Mengenal perbedaan kehidupan masyarakat desa dan kota
              </p>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-text-muted">
                Belajar sambil menjelajah! Bandingkan suasana desa dan kota, temukan mengapa keduanya
                saling membutuhkan, lalu uji pemahamanmu lewat media digital dan evaluasi yang seru.
              </p>
              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <Button asChild size="sm" variant="outline">
                  <Link to="/materi/pengantar">
                    <AppIcon name="book-open" size={16} />
                    Baca materi
                  </Link>
                </Button>
                <Button asChild size="sm" variant="ghost">
                  <Link to="/media">
                    <AppIcon name="gamepad" size={16} />
                    Media Digital
                  </Link>
                </Button>
              </div>
            </div>
            <VillageCityIllustration className="max-h-60" />
          </div>
        </Card>

        <section className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Ringkasan isi">
          {highlights.map((item) => (
            <Card key={item.title} className="p-4" variant="default">
              <span className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] bg-primary-soft text-primary">
                <AppIcon name={item.icon} size={20} />
              </span>
              <h2 className="text-sm font-extrabold text-primary">{item.title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-text-muted">{item.description}</p>
            </Card>
          ))}
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <Card variant="lesson">
            <h2 className="text-lg font-extrabold text-primary">Jelajahi materi dan tantangan</h2>
            <p className="mt-1 text-sm leading-relaxed text-text-muted">
              Mulai dari pengantar desa-kota, bandingkan lima aspek kehidupan, lalu pelajari bagaimana
              keduanya saling melengkapi.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button asChild size="sm">
                <Link to="/materi/pengantar">
                  <AppIcon name="book-open" size={15} /> Materi pengantar
                </Link>
              </Button>
              <Button asChild size="sm" variant="outline">
                <Link to="/media">
                  <AppIcon name="gamepad" size={15} /> Mainkan game
                </Link>
              </Button>
              <Button asChild size="sm" variant="ghost">
                <Link to="/evaluasi">
                  <AppIcon name="target" size={15} /> Evaluasi
                </Link>
              </Button>
            </div>
          </Card>
          <div className="space-y-4">
            <Card variant="highlighted">
              <h2 className="text-lg font-extrabold text-surface">Belajar di mana saja</h2>
              <p className="mt-1 text-sm leading-relaxed text-surface/80">
                Aplikasi ini bisa dipasang seperti aplikasi biasa. Setelah dibuka sekali, materi inti
                tetap tersedia saat offline.
              </p>
              <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed font-semibold text-accent">
                <AppIcon name="wifi-off" size={15} className="mt-0.5 shrink-0" />
                Data tetap di perangkat ini. Tidak ada akun, iklan, atau pengiriman data siswa.
              </p>
            </Card>
            <Card>
              <h2 className="text-sm font-extrabold text-primary">Tentang modul</h2>
              <dl className="mt-2 space-y-1 text-xs text-text-muted">
                <div className="flex justify-between gap-2">
                  <dt>Penyusun</dt>
                  <dd className="text-right font-bold text-text">{moduleInfo.author}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt>Institusi</dt>
                  <dd className="text-right font-bold text-text">PGSD</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt>Tahun ajaran</dt>
                  <dd className="text-right font-bold text-text">{moduleInfo.academicYear}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt>Alokasi</dt>
                  <dd className="text-right font-bold text-text">2 × 70 menit</dd>
                </div>
              </dl>
            </Card>
          </div>
        </section>

        <footer className="mt-10 border-t border-border pt-4 text-center text-xs leading-relaxed text-text-muted">
          <p className="font-bold text-primary">Modul Ajar IPAS Kelas IV SD, Kurikulum Merdeka</p>
          <p>
            Disusun oleh {moduleInfo.author} ({moduleInfo.npm}), {moduleInfo.institution}
          </p>
        </footer>
      </main>
    </div>
  )
}
