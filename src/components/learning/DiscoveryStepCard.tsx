import type { ReactNode } from 'react'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'

interface DiscoveryStepCardProps {
  step: number
  phase: string
  durationMinutes?: number
  children: ReactNode
  isLast?: boolean
  className?: string
}

export function DiscoveryStepCard({
  step,
  phase,
  durationMinutes,
  children,
  isLast = false,
  className,
}: DiscoveryStepCardProps) {
  return (
    <li className={cn('relative pl-11', !isLast && 'pb-5', className)}>
      {!isLast && (
        <span className="absolute top-9 bottom-0 left-[17px] w-0.5 bg-border" aria-hidden />
      )}
      <span className="absolute top-0 left-0 inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-extrabold text-accent shadow-sm">
        {step}
      </span>
      <div className="rounded-[var(--radius-lg)] border border-border/70 bg-surface p-4 shadow-card sm:p-5">
        <div className="mb-2 flex flex-wrap items-center gap-1.5">
          <h2 className="text-sm font-extrabold text-primary sm:text-base">{phase}</h2>
          {durationMinutes !== undefined && (
            <Badge variant="neutral">{durationMinutes} menit</Badge>
          )}
        </div>
        {children}
      </div>
    </li>
  )
}
