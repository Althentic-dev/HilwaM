import { AppIcon, type AppIconName } from '@/components/ui/AppIcon'

export interface FlowStep {
  icon: AppIconName
  title: string
  description?: string
}

export function FlowChain({ steps, label = 'Alur distribusi' }: { steps: FlowStep[]; label?: string }) {
  return (
    <ol className="flex flex-col gap-1.5 sm:flex-row sm:items-stretch" aria-label={label}>
      {steps.map((step, index) => (
        <li key={step.title} className="flex min-w-0 flex-1 items-center gap-1.5 sm:flex-col sm:items-stretch">
          <div className="flex min-w-0 flex-1 flex-col items-start gap-1 rounded-[var(--radius-md)] border border-border/70 bg-surface p-3 sm:h-full">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary-soft text-primary">
              <AppIcon name={step.icon} size={16} />
            </span>
            <span className="text-xs font-extrabold text-primary">{step.title}</span>
            {step.description && <span className="text-[11px] leading-snug text-text-muted">{step.description}</span>}
          </div>
          {index < steps.length - 1 && (
            <AppIcon
              name="arrow-right"
              size={16}
              className="mx-1 shrink-0 rotate-90 text-[var(--color-warning)] sm:mx-auto sm:rotate-0"
            />
          )}
        </li>
      ))}
    </ol>
  )
}
