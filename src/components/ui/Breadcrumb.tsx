import { Link } from 'react-router-dom'
import { AppIcon } from '@/components/ui/AppIcon'
import { cn } from '@/lib/utils'

export interface BreadcrumbItem {
  label: string
  to?: string
}

export function Breadcrumb({ items, className }: { items: BreadcrumbItem[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cn('min-w-0', className)}>
      <ol className="flex flex-wrap items-center gap-1 text-xs font-semibold text-text-muted">
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={`${item.label}-${index}`} className="flex min-w-0 items-center gap-1">
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className="rounded px-1 py-0.5 transition hover:bg-primary-soft hover:text-primary"
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? 'page' : undefined} className="truncate px-1 py-0.5">
                  {item.label}
                </span>
              )}
              {!isLast && <AppIcon name="chevron-right" size={12} className="shrink-0 opacity-60" />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
