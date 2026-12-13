import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { AppIcon } from '@/components/ui/AppIcon'
import { Breadcrumb, type BreadcrumbItem } from '@/components/ui/Breadcrumb'
import { cn } from '@/lib/utils'

interface PageHeaderProps {
  title: string
  description?: string
  eyebrow?: string
  breadcrumbs?: BreadcrumbItem[]
  backTo?: string
  backLabel?: string
  actions?: ReactNode
  className?: string
}

export function PageHeader({
  title,
  description,
  eyebrow,
  breadcrumbs,
  backTo,
  backLabel = 'Kembali',
  actions,
  className,
}: PageHeaderProps) {
  return (
    <header className={cn('mb-6 min-w-0', className)}>
      {breadcrumbs && <Breadcrumb items={breadcrumbs} className="mb-2" />}
      {backTo && (
        <Link
          to={backTo}
          className="mb-2 inline-flex min-h-9 items-center gap-1 rounded px-1 text-xs font-bold text-text-muted transition hover:text-primary"
        >
          <AppIcon name="arrow-left" size={14} />
          {backLabel}
        </Link>
      )}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          {eyebrow && (
            <p className="mb-1 text-xs font-extrabold tracking-[0.14em] text-[var(--color-warning)] uppercase">
              {eyebrow}
            </p>
          )}
          <h1 className="text-2xl leading-tight font-extrabold text-primary sm:text-3xl">{title}</h1>
          {description && (
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-text-muted sm:text-[15px]">
              {description}
            </p>
          )}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
      </div>
    </header>
  )
}
