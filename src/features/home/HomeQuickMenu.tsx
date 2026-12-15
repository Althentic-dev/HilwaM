import { Link } from 'react-router-dom'
import { AppIcon, type AppIconName } from '@/components/ui/AppIcon'
import { SoundToggle } from '@/components/media/SoundToggle'

const quickLinks: { to: string; label: string; icon: AppIconName }[] = [
  { to: '/', label: 'Beranda', icon: 'home' },
  { to: '/materi/pengantar', label: 'Materi', icon: 'book-open' },
  { to: '/media', label: 'Petualangan Game', icon: 'gamepad' },
  { to: '/media/kuis', label: 'Kuis Tantangan', icon: 'brain' },
  { to: '/media/bintang', label: 'Koleksi Bintang', icon: 'star' },
  { to: '/media/sertifikat', label: 'Sertifikat', icon: 'award' },
]

export function HomeQuickMenu() {
  return (
    <nav
      aria-label="Menu utama"
      className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-2"
    >
      {quickLinks.map((link) => (
        <Link
          key={link.to}
          to={link.to}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-primary/15 bg-surface px-3.5 text-xs font-extrabold text-primary shadow-[0_3px_0_var(--color-border)] transition hover:-translate-y-px hover:border-primary/40 hover:bg-primary-soft/50 hover:shadow-[0_4px_0_var(--color-border)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] sm:text-sm"
        >
          <AppIcon name={link.icon} size={16} className="text-[var(--color-warning)]" />
          {link.label}
        </Link>
      ))}
      <SoundToggle className="rounded-full border-2 border-primary/15 shadow-[0_3px_0_var(--color-border)]" />
    </nav>
  )
}
