import { AppIcon } from '@/components/ui/AppIcon'
import { cn } from '@/lib/utils'

interface NumberStepperProps {
  id?: string
  label: string
  value: string
  onChange: (value: string) => void
  min?: number
  max?: number
  step?: number
  disabled?: boolean
  className?: string
}

export function NumberStepper({
  id,
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  className,
}: NumberStepperProps) {
  const numeric = Number(value)
  const safeValue = Number.isFinite(numeric) ? numeric : min

  const setClamped = (next: number) => {
    onChange(String(Math.min(max, Math.max(min, next))))
  }

  return (
    <div
      className={cn(
        'inline-flex min-h-11 items-stretch overflow-hidden rounded-[var(--radius-sm)] border-2 border-border bg-surface focus-within:border-primary',
        disabled && 'opacity-60',
        className,
      )}
    >
      <button
        type="button"
        onClick={() => setClamped(safeValue - step)}
        disabled={disabled || safeValue <= min}
        aria-label={`Kurangi ${label}`}
        className="inline-flex w-10 cursor-pointer items-center justify-center text-primary transition hover:bg-primary-soft disabled:cursor-not-allowed disabled:opacity-40"
      >
        <AppIcon name="minus" size={16} />
      </button>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        aria-label={label}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value.replace(/[^0-9]/g, ''))}
        className="w-14 min-w-0 border-x border-border bg-transparent text-center text-sm font-extrabold text-text outline-none"
      />
      <button
        type="button"
        onClick={() => setClamped(safeValue + step)}
        disabled={disabled || safeValue >= max}
        aria-label={`Tambah ${label}`}
        className="inline-flex w-10 cursor-pointer items-center justify-center text-primary transition hover:bg-primary-soft disabled:cursor-not-allowed disabled:opacity-40"
      >
        <AppIcon name="plus" size={16} />
      </button>
    </div>
  )
}
