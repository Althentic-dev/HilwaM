import { cn } from '@/lib/utils'
import { AppIcon } from '@/components/ui/AppIcon'
import type { Region } from '@/types'

interface RegionChoiceProps {
  value?: Region
  onChange: (region: Region) => void
  disabled?: boolean
  name: string
  testId?: string
}

export function RegionChoice({ value, onChange, disabled, name, testId }: RegionChoiceProps) {
  return (
    <div
      className="flex shrink-0 gap-1"
      role="radiogroup"
      aria-label={`Wilayah untuk ${name}`}
      data-testid={testId}
    >
      {(['desa', 'kota'] as const).map((region) => (
        <button
          key={region}
          type="button"
          role="radio"
          aria-checked={value === region}
          disabled={disabled}
          onClick={() => onChange(region)}
          className={cn(
            'inline-flex min-h-11 min-w-20 cursor-pointer items-center justify-center gap-1 rounded-full border-2 px-3 text-xs font-extrabold transition disabled:cursor-not-allowed disabled:opacity-60',
            value === region
              ? 'border-primary bg-primary text-surface'
              : 'border-border bg-surface text-text-muted hover:border-primary/40 hover:text-primary',
          )}
        >
          <AppIcon name={region === 'desa' ? 'trees' : 'building'} size={14} />
          {region === 'desa' ? 'Desa' : 'Kota'}
        </button>
      ))}
    </div>
  )
}
