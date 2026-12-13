import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

export function Brand({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <Link
      to="/"
      className={cn(
        'inline-flex min-h-11 min-w-0 items-center gap-2.5 rounded-[var(--radius-sm)] px-1 py-1 transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]',
        className,
      )}
      aria-label="Petualangan Interaksi Sosial — beranda"
    >
      <span className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-primary text-accent shadow-sm">
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
          <path
            d="M6 24c3-6 6-9 10-9 3 0 5 1.5 7 4 1-5 2-8 3-10-5 .5-9 2-12 5-3 2.5-5 6-6 10h-2Z"
            fill="currentColor"
          />
          <circle cx="23" cy="7" r="3" fill="var(--color-accent)" stroke="var(--color-primary-strong)" strokeWidth="1.2" />
          <path d="M8 26h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </span>
      {!compact && (
        <span className="min-w-0 leading-tight">
          <span className="block truncate text-sm font-extrabold text-primary">Petualangan</span>
          <span className="block truncate text-xs font-bold text-text-muted">Interaksi Sosial</span>
        </span>
      )}
    </Link>
  )
}
