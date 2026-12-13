import { NavLink, useLocation } from 'react-router-dom'
import { AppIcon } from '@/components/ui/AppIcon'
import { bottomNav } from '@/components/navigation/nav-items'
import { cn } from '@/lib/utils'

export function BottomNav({ onOpenMore }: { onOpenMore: () => void }) {
  const location = useLocation()
  const isMoreActive =
    location.pathname.startsWith('/refleksi') ||
    location.pathname.startsWith('/glosarium') ||
    location.pathname.startsWith('/guru') ||
    location.pathname.startsWith('/pengaturan') ||
    location.pathname.startsWith('/hasil') ||
    location.pathname.startsWith('/aktivitas')

  return (
    <nav
      aria-label="Navigasi bawah"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border/70 bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden print:hidden"
    >
      <ul className="mx-auto flex h-16 max-w-lg items-stretch justify-around px-1">
        {bottomNav.map((item) => (
          <li key={item.to} className="flex-1">
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'flex h-full min-h-11 flex-col items-center justify-center gap-0.5 rounded-[var(--radius-sm)] px-1 text-[10px] font-bold transition',
                  isActive ? 'text-primary' : 'text-text-muted hover:text-primary',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={cn(
                      'inline-flex h-7 w-11 items-center justify-center rounded-full transition',
                      isActive ? 'bg-primary-soft' : 'bg-transparent',
                    )}
                  >
                    <AppIcon name={item.icon} size={19} />
                  </span>
                  {item.label}
                </>
              )}
            </NavLink>
          </li>
        ))}
        <li className="flex-1">
          <button
            type="button"
            onClick={onOpenMore}
            className={cn(
              'flex h-full min-h-11 w-full cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[var(--radius-sm)] px-1 text-[10px] font-bold transition',
              isMoreActive ? 'text-primary' : 'text-text-muted hover:text-primary',
            )}
            aria-label="Buka menu lainnya"
          >
            <span
              className={cn(
                'inline-flex h-7 w-11 items-center justify-center rounded-full',
                isMoreActive ? 'bg-primary-soft' : 'bg-transparent',
              )}
            >
              <AppIcon name="menu" size={19} />
            </span>
            Lainnya
          </button>
        </li>
      </ul>
    </nav>
  )
}
