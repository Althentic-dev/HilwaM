import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { AppIcon } from '@/components/ui/AppIcon'
import { useContentProgress } from '@/hooks/useContentProgress'

interface LessonFooterProps {
  contentKey: string
  nextTo?: string
  nextLabel?: string
}

export function LessonFooter({ contentKey, nextTo, nextLabel = 'Lanjut' }: LessonFooterProps) {
  const { status, complete, saving, error } = useContentProgress(contentKey)

  return (
    <div className="mt-6 flex flex-col gap-2 rounded-[var(--radius-lg)] border border-border/70 bg-surface px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 text-xs font-semibold">
        {error ? (
          <p className="flex items-center gap-1.5 text-danger">
            <AppIcon name="circle-alert" size={14} /> {error}
          </p>
        ) : status === 'completed' ? (
          <p className="flex items-center gap-1.5 text-success">
            <AppIcon name="check-circle" size={14} /> Bagian ini sudah selesai dan tersimpan di perangkat ini.
          </p>
        ) : (
          <p className="flex items-center gap-1.5 text-text-muted">
            <AppIcon name="save" size={14} /> Progres tersimpan otomatis di perangkat ini.
          </p>
        )}
      </div>
      <div className="flex shrink-0 gap-2">
        {status !== 'completed' && (
          <Button onClick={complete} loading={saving} variant="outline" size="sm">
            Tandai selesai
          </Button>
        )}
        {nextTo && (
          <Button asChild size="sm">
            <Link to={nextTo}>
              {nextLabel}
              <AppIcon name="arrow-right" size={15} />
            </Link>
          </Button>
        )}
      </div>
    </div>
  )
}
