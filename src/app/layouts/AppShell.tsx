import { useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from '@/components/navigation/Sidebar'
import { TopBar } from '@/components/navigation/TopBar'
import { BottomNav } from '@/components/navigation/BottomNav'
import { Drawer, DrawerContent } from '@/components/ui/Drawer'
import { AppIcon } from '@/components/ui/AppIcon'
import {
  primaryNav,
  secondaryNav,
  toolNav,
  type NavItem,
} from '@/components/navigation/nav-items'
import { useOnlineStatus } from '@/hooks/useOnlineStatus'
import { cn } from '@/lib/utils'

function DrawerLink({ item }: { item: NavItem }) {
  return (
    <NavLink
      to={item.to}
      className={({ isActive }) =>
        cn(
          'flex min-h-11 items-center gap-3 rounded-[var(--radius-sm)] px-3 text-sm font-bold transition',
          isActive
            ? 'bg-primary text-surface'
            : 'text-text hover:bg-primary-soft/60 hover:text-primary',
        )
      }
    >
      <AppIcon name={item.icon} size={19} />
      {item.label}
    </NavLink>
  )
}

function DrawerGroup({ title, items }: { title: string; items: NavItem[] }) {
  return (
    <div className="space-y-1">
      <p className="px-3 text-[11px] font-extrabold tracking-[0.14em] text-text-muted uppercase">{title}</p>
      {items.map((item) => (
        <DrawerLink key={item.to} item={item} />
      ))}
    </div>
  )
}

export function AppShell() {
  const [navOpenAt, setNavOpenAt] = useState<string | null>(null)
  const [moreOpenAt, setMoreOpenAt] = useState<string | null>(null)
  const online = useOnlineStatus()
  const location = useLocation()

  // Drawers are tied to the path they were opened on, so navigation closes them
  // without an effect that sets state after render.
  const navOpen = navOpenAt === location.pathname
  const moreOpen = moreOpenAt === location.pathname

  const setNavOpen = (open: boolean) => setNavOpenAt(open ? location.pathname : null)
  const setMoreOpen = (open: boolean) => setMoreOpenAt(open ? location.pathname : null)

  return (
    <div className="min-h-dvh bg-bg print:bg-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-[var(--radius-sm)] focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-surface"
      >
        Lewati ke konten utama
      </a>

      <Sidebar />

      <div className="min-w-0 lg:pl-72 print:pl-0">
        <TopBar onOpenMenu={() => setNavOpen(true)} />

        <main
          id="main-content"
          className="mx-auto w-full max-w-[1200px] px-4 pt-5 pb-nav sm:px-6 lg:px-8 lg:pb-12 print:max-w-none print:p-0"
        >
          {!online && (
            <div className="mb-4 flex items-start gap-2 rounded-[var(--radius-md)] border border-accent/50 bg-accent-soft px-3.5 py-2.5 text-sm font-semibold text-warning">
              <AppIcon name="wifi-off" size={18} className="mt-0.5 shrink-0" />
              <p>
                Kamu sedang offline. Materi yang sudah tersimpan tetap bisa dibuka, dan jawaban
                tetap tersimpan di perangkat ini.
              </p>
            </div>
          )}
          <Outlet />
        </main>
      </div>

      <BottomNav onOpenMore={() => setMoreOpenAt(location.pathname)} />

      <Drawer open={navOpen} onOpenChange={setNavOpen}>
        <DrawerContent title="Navigasi" side="left">
          <nav className="space-y-5" aria-label="Navigasi lengkap">
            <DrawerGroup title="Perjalanan" items={primaryNav} />
            <DrawerGroup title="Lihat lagi" items={secondaryNav} />
            <DrawerGroup title="Perangkat" items={toolNav} />
          </nav>
          <p className="mt-6 rounded-[var(--radius-md)] bg-bg/70 p-3 text-xs leading-relaxed text-text-muted">
            Semua jawaban dan progres disimpan di browser perangkat ini. Tidak ada akun online atau
            sinkronisasi antarperangkat.
          </p>
        </DrawerContent>
      </Drawer>

      <Drawer open={moreOpen} onOpenChange={setMoreOpen}>
        <DrawerContent title="Lainnya" side="bottom">
          <nav className="space-y-5" aria-label="Menu lainnya">
            <DrawerGroup title="Lihat lagi" items={secondaryNav} />
            <DrawerGroup title="Perangkat" items={toolNav} />
          </nav>
        </DrawerContent>
      </Drawer>
    </div>
  )
}
