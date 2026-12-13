import type { ReactNode } from 'react'
import { PageHeader } from '@/components/ui/PageHeader'
import { SoundToggle } from '@/components/media/SoundToggle'
import { StarRating } from '@/components/media/StarRating'
import { GameResultPanel } from '@/components/media/GameResultPanel'
import { useGameProgress } from '@/hooks/useGameProgress'
import type { GameRunResult } from '@/hooks/useGameResult'
import type { GameKey } from '@/types'

interface GameShellProps {
  gameKey: GameKey
  title: string
  description: string
  children: ReactNode
  result: GameRunResult | null
  saving: boolean
  onReplay: () => void
}

export function GameShell({
  gameKey,
  title,
  description,
  children,
  result,
  saving,
  onReplay,
}: GameShellProps) {
  const { byGame } = useGameProgress()
  const best = byGame.get(gameKey)?.bestStars ?? 0

  return (
    <div>
      <PageHeader
        eyebrow="Media Digital"
        title={title}
        description={description}
        breadcrumbs={[
          { label: 'Beranda', to: '/belajar' },
          { label: 'Media Digital', to: '/media' },
          { label: title },
        ]}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <SoundToggle />
            <span className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-surface px-3 text-xs font-bold text-text-muted">
              Terbaik <StarRating stars={best} size={14} />
            </span>
          </div>
        }
      />
      {result ? (
        <GameResultPanel result={result} saving={saving} onReplay={onReplay} />
      ) : (
        children
      )}
    </div>
  )
}
