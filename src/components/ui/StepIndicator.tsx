import { cn } from '@/lib/utils'
import { AppIcon } from '@/components/ui/AppIcon'

export interface Step {
  id: string
  label: string
}

interface StepIndicatorProps {
  steps: Step[]
  current: number
  onStepClick?: (index: number) => void
  className?: string
}

export function StepIndicator({ steps, current, onStepClick, className }: StepIndicatorProps) {
  return (
    <ol
      className={cn(
        'scrollbar-thin flex items-center gap-1 overflow-x-auto pb-1',
        className,
      )}
      aria-label="Langkah pengerjaan"
    >
      {steps.map((step, index) => {
        const state = index < current ? 'done' : index === current ? 'current' : 'upcoming'
        const canClick = onStepClick && index <= current
        return (
          <li key={step.id} className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              disabled={!canClick}
              onClick={() => canClick && onStepClick(index)}
              aria-current={state === 'current' ? 'step' : undefined}
              className={cn(
                'flex min-h-9 items-center gap-1.5 rounded-full px-2.5 text-xs font-bold transition',
                canClick && 'cursor-pointer',
                state === 'current' && 'bg-primary text-surface',
                state === 'done' && 'bg-primary-soft text-primary',
                state === 'upcoming' && 'bg-surface-muted/70 text-text-muted',
                canClick && state !== 'current' && 'hover:bg-primary-soft',
              )}
            >
              <span
                className={cn(
                  'inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px]',
                  state === 'current' ? 'bg-accent text-primary-strong' : 'bg-surface/70',
                )}
              >
                {state === 'done' ? <AppIcon name="check" size={12} /> : index + 1}
              </span>
              <span className="whitespace-nowrap">{step.label}</span>
            </button>
            {index < steps.length - 1 && <span className="h-px w-3 bg-border" aria-hidden />}
          </li>
        )
      })}
    </ol>
  )
}
