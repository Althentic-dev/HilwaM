import { NavLink } from 'react-router-dom'
import { AppIcon } from '@/components/ui/AppIcon'
import { Brand } from '@/components/navigation/Brand'
import { primaryNav, secondaryNav, toolNav, type NavItem } from '@/components/navigation/nav-items'
import { useProfile } from '@/app/profile-context'
import { cn } from '@/lib/utils'

function SidebarLink({ item }: { item: NavItem }) {
  return (
    <NavLink
      to={item.to}
      className={({ isActive }) =>
        cn(
          'group flex min-h-11 items-center gap-3 rounded-[var(--radius-sm)] px-3 text-sm font-bold transition',
          isActive
            ? 'bg-primary text-surface shadow-sm'
            : 'text-text-muted hover:bg-primary-soft/60 hover:text-primary',
        )
      }
    >
      {({ isActive }) => (
        <>
          <AppIcon
            name={item.icon}
            size={19}
            className={isActive ? 'text-accent' : 'text-current'}
          />
          <span className="min-w-0 truncate">{item.label}</span>
        </>
      )}
    </NavLink>
  )
}

function NavGroup({ title, items }: { title: string; items: NavItem[] }) {
  return (
    <div>
      <p className="mb-1.5 px-3 text-[11px] font-extrabold tracking-[0.14em] text-text-muted/80 uppercase">
        {title}
      </p>
      <div className="space-y-0.5">
        {items.map((item) => (
          <SidebarLink key={item.to} item={item} />
        ))}
      </div>
    </div>
  )
}

export function Sidebar() {
  const { profile } = useProfile()
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 flex-col border-r border-border/70 bg-surface px-4 py-5 lg:flex print:hidden">
      <Brand className="mb-6 px-2" />
      <nav className="scrollbar-thin flex-1 space-y-5 overflow-y-auto pr-1" aria-label="Navigasi utama">
        <NavGroup title="Perjalanan" items={primaryNav} />
        <NavGroup title="Lihat lagi" items={secondaryNav} />
        <NavGroup title="Perangkat" items={toolNav} />
      </nav>
      <div className="mt-4 rounded-[var(--radius-md)] border border-border/70 bg-bg/60 p-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft text-primary">
            <AppIcon name="user" size={18} />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-extrabold text-primary">{profile?.displayName ?? 'Siswa'}</p>
            <p className="truncate text-xs text-text-muted">{profile?.classLabel ?? 'Profil lokal'}</p>
          </div>
        </div>
        <p className="mt-2 flex items-center gap-1 text-[11px] leading-snug font-semibold text-text-muted">
          <AppIcon name="shield" size={13} className="shrink-0 text-success" />
          Data tersimpan di perangkat ini
        </p>
      </div>
      <p className="mt-3 px-1 text-[11px] leading-snug text-text-muted">
        Tidak ada akun online. Data terikat pada browser ini.
      </p>
    </aside>
  )
}
