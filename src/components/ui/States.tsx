import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { AppIcon, type AppIconName } from '@/components/ui/AppIcon'
import { Button } from '@/components/ui/Button'

export function LoadingSkeleton({ lines = 3, className }: { lines?: number; className?: string }) {
  return (
    <div className={cn('animate-pulse space-y-3', className)} aria-label="Memuat" role="status">
      {Array.from({ length: lines }).map((_, index) => (
        <div
          key={index}
          className={cn('h-4 rounded-full bg-surface-muted', index === lines - 1 ? 'w-2/3' : 'w-full')}
        />
      ))}
      <span className="sr-only">Memuat…</span>
    </div>
  )
}

interface EmptyStateProps {
  icon?: AppIconName
  title: string
  description?: string
  action?: ReactNode
  className?: string
}

export function EmptyState({ icon = 'book-open', title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-[var(--radius-lg)] border-2 border-dashed border-border bg-surface/60 px-5 py-10 text-center',
        className,
      )}
    >
      <span className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary-soft text-primary">
        <AppIcon name={icon} size={28} />
      </span>
      <h3 className="text-base font-extrabold text-primary">{title}</h3>
      {description && <p className="mt-1 max-w-md text-sm text-text-muted">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

interface ErrorStateProps {
  title?: string
  description?: string
  onRetry?: () => void
  className?: string
}

export function ErrorState({
  title = 'Terjadi kesalahan',
  description = 'Coba lagi. Jika masih gagal, muat ulang halaman.',
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        'flex flex-col items-center rounded-[var(--radius-lg)] border border-danger/30 bg-danger-soft/60 px-5 py-8 text-center',
        className,
      )}
    >
      <span className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-danger/10 text-danger">
        <AppIcon name="circle-alert" size={26} />
      </span>
      <h3 className="text-base font-extrabold text-danger">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-text-muted">{description}</p>
      {onRetry && (
        <Button variant="outline" size="sm" className="mt-4" onClick={onRetry} leftIcon={<AppIcon name="refresh" size={16} />}>
          Coba lagi
        </Button>
      )}
    </div>
  )
}
