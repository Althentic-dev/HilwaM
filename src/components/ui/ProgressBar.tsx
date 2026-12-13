import * as ProgressPrimitive from '@radix-ui/react-progress'
import { cn } from '@/lib/utils'

export interface ProgressBarProps {
  value: number
  max?: number
  label?: string
  showValue?: boolean
  className?: string
  tone?: 'primary' | 'accent' | 'success'
}

const toneClasses = {
  primary: 'bg-primary',
  accent: 'bg-accent',
  success: 'bg-success',
}

export function ProgressBar({
  value,
  max = 100,
  label,
  showValue = false,
  className,
  tone = 'primary',
}: ProgressBarProps) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100))
  return (
    <div className={cn('min-w-0', className)}>
      {(label || showValue) && (
        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs font-bold text-text-muted">
          {label && <span>{label}</span>}
          {showValue && <span>{Math.round(percent)}%</span>}
        </div>
      )}
      <ProgressPrimitive.Root
        value={percent}
        max={100}
        aria-label={label ?? 'Progres'}
        className="h-2.5 w-full overflow-hidden rounded-full bg-surface-muted"
      >
        <ProgressPrimitive.Indicator
          className={cn('h-full rounded-full transition-[width] duration-300', toneClasses[tone])}
          style={{ width: `${percent}%` }}
        />
      </ProgressPrimitive.Root>
    </div>
  )
}
