import { AppIcon } from '@/components/ui/AppIcon'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import type { SaveState } from '@/hooks/useAutosave'

interface SaveStatusProps {
  state: SaveState
  error?: string | null
  onRetry?: () => void
  className?: string
}

export function SaveStatus({ state, error, onRetry, className }: SaveStatusProps) {
  return (
    <div
      className={cn(
        'flex min-w-0 items-center gap-1.5 text-xs font-semibold',
        state === 'error' ? 'text-danger' : 'text-text-muted',
        className,
      )}
      role="status"
      aria-live="polite"
    >
      {state === 'saving' && (
        <>
          <AppIcon name="loader" size={14} className="animate-spin" />
          <span>Menyimpan…</span>
        </>
      )}
      {(state === 'saved' || state === 'idle') && (
        <>
          <AppIcon name="check-circle" size={14} className={state === 'saved' ? 'text-success' : undefined} />
          <span>{state === 'saved' ? 'Tersimpan di perangkat ini' : 'Tersimpan otomatis di perangkat ini'}</span>
        </>
      )}
      {state === 'error' && (
        <>
          <AppIcon name="circle-alert" size={14} />
          <span className="min-w-0 truncate">{error ?? 'Gagal menyimpan'}</span>
          {onRetry && (
            <Button
              variant="ghost"
              size="sm"
              className="min-h-7 px-2 text-xs text-danger"
              onClick={onRetry}
              leftIcon={<AppIcon name="refresh" size={13} />}
            >
              Coba lagi
            </Button>
          )}
        </>
      )}
    </div>
  )
}
