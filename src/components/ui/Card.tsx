import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type CardVariant = 'default' | 'interactive' | 'highlighted' | 'lesson' | 'muted'

const variantClasses: Record<CardVariant, string> = {
  default: 'bg-surface border border-border/70 shadow-card',
  interactive:
    'bg-surface border border-border/70 shadow-card transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-popover',
  highlighted: 'bg-primary text-surface border border-primary-strong shadow-card',
  lesson: 'bg-surface border-2 border-primary/15 shadow-card',
  muted: 'bg-surface-muted/60 border border-border/60',
}

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant
  padded?: boolean
}

export function Card({
  className,
  variant = 'default',
  padded = true,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'min-w-0 rounded-[var(--radius-lg)]',
        padded && 'p-5 sm:p-6',
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  )
}

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('mb-3 flex min-w-0 items-start justify-between gap-3', className)} {...props} />
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn('text-lg font-extrabold text-primary sm:text-xl', className)} {...props} />
}

export function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-sm leading-relaxed text-text-muted sm:text-[15px]', className)} {...props} />
}
