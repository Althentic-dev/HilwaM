import { Link, useLocation } from 'react-router-dom'
import { AppIcon } from '@/components/ui/AppIcon'
import { Badge } from '@/components/ui/Badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/DropdownMenu'
import { Brand } from '@/components/navigation/Brand'
import { useProfile } from '@/app/profile-context'
import { useOnlineStatus } from '@/hooks/useOnlineStatus'

export function TopBar({ onOpenMenu }: { onOpenMenu: () => void }) {
  const { profile } = useProfile()
  const online = useOnlineStatus()
  const location = useLocation()

  return (
    <header className="sticky top-0 z-20 border-b border-border/60 bg-bg/90 backdrop-blur-md print:hidden">
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenMenu}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-primary transition hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)] lg:hidden"
            aria-label="Buka menu navigasi"
          >
            <AppIcon name="menu" size={22} />
          </button>
          <Brand compact className="lg:hidden" />
          <div className="hidden min-w-0 lg:block">
            <p className="text-[11px] font-extrabold tracking-[0.14em] text-text-muted uppercase">
              Petualangan Interaksi Sosial
            </p>
            <p className="truncate text-sm font-bold text-primary">
              {pathTitle(location.pathname)}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {!online ? (
            <Badge variant="warning" dot>
              Mode offline
            </Badge>
          ) : (
            <Badge variant="success" dot className="hidden sm:inline-flex">
              Siap belajar
            </Badge>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-border bg-surface py-1 pr-3 pl-1 text-left transition hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
                aria-label="Menu profil lokal"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-accent">
                  <AppIcon name="user" size={18} />
                </span>
                <span className="hidden max-w-28 truncate text-xs font-extrabold text-primary sm:block">
                  {profile?.displayName ?? 'Siswa'}
                </span>
                <AppIcon name="chevron-down" size={14} className="text-text-muted" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Profil lokal</DropdownMenuLabel>
              <div className="px-3 pb-2">
                <p className="text-sm font-extrabold text-primary">{profile?.displayName ?? 'Siswa'}</p>
                <p className="text-xs text-text-muted">{profile?.classLabel ?? 'Tanpa kelas'}</p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to="/pengaturan">
                  <AppIcon name="settings" size={16} />
                  Pengaturan & profil
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/guru">
                  <AppIcon name="graduation" size={16} />
                  Mode Guru
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/glosarium">
                  <AppIcon name="library" size={16} />
                  Glosarium
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}

function pathTitle(pathname: string): string {
  if (pathname.startsWith('/media')) return 'Media Digital'
  if (pathname.startsWith('/materi')) return 'Materi belajar'
  if (pathname.startsWith('/modul')) return 'Modul Ajar'
  if (pathname.startsWith('/aktivitas')) return 'Aktivitas Discovery Learning'
  if (pathname.startsWith('/lkpd')) return 'Lembar Kerja Peserta Didik'
  if (pathname.startsWith('/evaluasi')) return 'Evaluasi sumatif'
  if (pathname.startsWith('/hasil')) return 'Hasil belajar'
  if (pathname.startsWith('/refleksi')) return 'Refleksi'
  if (pathname.startsWith('/glosarium')) return 'Glosarium'
  if (pathname.startsWith('/guru')) return 'Mode Guru lokal'
  if (pathname.startsWith('/pengaturan')) return 'Pengaturan perangkat'
  if (pathname.startsWith('/belajar')) return 'Peta perjalanan belajar'
  return 'Petualangan Interaksi Sosial'
}
