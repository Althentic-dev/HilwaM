import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { AppIcon } from '@/components/ui/AppIcon'
import { StarRating } from '@/components/media/StarRating'
import { pointsForStars } from '@/lib/games'
import type { GameRunResult } from '@/hooks/useGameResult'

const messages: Record<number, { title: string; body: string }> = {
  3: { title: 'Sempurna! 3 bintang!', body: 'Kamu menguasai tantangan ini dengan sangat baik.' },
  2: { title: 'Hebat! 2 bintang!', body: 'Hampir sempurna. Coba lagi untuk meraih 3 bintang.' },
  1: { title: 'Kamu dapat 1 bintang!', body: 'Terus berlatih, kamu pasti makin paham.' },
  0: { title: 'Belum dapat bintang', body: 'Jangan menyerah! Baca materi sebentar lalu coba lagi.' },
}

interface GameResultPanelProps {
  result: GameRunResult
  saving: boolean
  onReplay: () => void
}

export function GameResultPanel({ result, saving, onReplay }: GameResultPanelProps) {
  const message = messages[result.stars] ?? messages[0]
  return (
    <div
      className="rounded-[var(--radius-xl)] border-2 border-accent/50 bg-surface p-5 text-center shadow-card sm:p-8"
      role="status"
      aria-live="polite"
    >
      <span className="mx-auto mb-2 inline-flex h-16 w-16 items-center justify-center rounded-full bg-accent-soft text-[var(--color-warning)]">
        <AppIcon name="trophy" size={32} />
      </span>
      <h2 className="text-xl font-extrabold text-primary sm:text-2xl">{message.title}</h2>
      <p className="mt-1 text-sm text-text-muted">{message.body}</p>

      <StarRating stars={result.stars} size={38} className="mt-3 justify-center" />

      <div className="mx-auto mt-3 grid max-w-sm grid-cols-3 gap-2 text-center">
        <div className="rounded-[var(--radius-md)] bg-bg/70 p-2.5">
          <p className="text-lg font-extrabold text-primary">
            {result.correct}/{result.total}
          </p>
          <p className="text-[11px] font-bold text-text-muted">Benar</p>
        </div>
        <div className="rounded-[var(--radius-md)] bg-bg/70 p-2.5">
          <p className="text-lg font-extrabold text-primary">{result.score}</p>
          <p className="text-[11px] font-bold text-text-muted">Skor</p>
        </div>
        <div className="rounded-[var(--radius-md)] bg-bg/70 p-2.5">
          <p className="text-lg font-extrabold text-primary">{pointsForStars(result.stars)}</p>
          <p className="text-[11px] font-bold text-text-muted">Poin</p>
        </div>
      </div>

      <p className="mt-3 flex items-center justify-center gap-1 text-xs font-semibold text-text-muted">
        <AppIcon name="save" size={13} />
        {saving ? 'Menyimpan bintang…' : 'Bintang terbaik tersimpan di perangkat ini.'}
      </p>

      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <Button onClick={onReplay} leftIcon={<AppIcon name="rotate-ccw" size={16} />}>
          Main lagi
        </Button>
        <Button asChild variant="outline">
          <Link to="/media">
            <AppIcon name="grid" size={16} /> Semua game
          </Link>
        </Button>
        <Button asChild variant="ghost">
          <Link to="/media/sertifikat">
            <AppIcon name="award" size={16} /> Sertifikat
          </Link>
        </Button>
      </div>
    </div>
  )
}
