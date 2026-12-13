import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface WorksheetSectionProps {
  number?: string
  title: string
  instruction?: string
  children: ReactNode
  className?: string
  aside?: ReactNode
}

export function WorksheetSection({
  number,
  title,
  instruction,
  children,
  className,
  aside,
}: WorksheetSectionProps) {
  return (
    <section
      className={cn(
        'rounded-[var(--radius-lg)] border border-border/70 bg-surface p-4 shadow-card sm:p-5',
        className,
      )}
    >
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h2 className="flex items-start gap-2 text-sm font-extrabold text-primary sm:text-base">
            {number && (
              <span className="mt-0.5 inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-full bg-accent px-1 text-xs text-primary-strong">
                {number}
              </span>
            )}
            {title}
          </h2>
          {instruction && <p className="mt-1 text-xs leading-relaxed text-text-muted sm:text-sm">{instruction}</p>}
        </div>
        {aside}
      </div>
      {children}
    </section>
  )
}
