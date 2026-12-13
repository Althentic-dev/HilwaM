import { useEffect, useMemo, useRef, useState } from 'react'
import { GameShell } from '@/components/media/GameShell'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { AppIcon } from '@/components/ui/AppIcon'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { matchingPairs, type MatchingPair } from '@/content/games'
import { useGameResult } from '@/hooks/useGameResult'
import { useGameSound } from '@/hooks/useGameSound'
import { shuffle, starsForMistakes } from '@/lib/games'
import { cn } from '@/lib/utils'

const PAIR_COUNT = 6

function buildRound(): MatchingPair[] {
  return shuffle(matchingPairs).slice(0, PAIR_COUNT)
}

export function MatchingGame() {
  const [pairs, setPairs] = useState<MatchingPair[]>(buildRound)
  const [selectedTerm, setSelectedTerm] = useState<string | null>(null)
  const [matched, setMatched] = useState<string[]>([])
  const [mistakes, setMistakes] = useState(0)
  const [wrongDefinition, setWrongDefinition] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const timeoutRef = useRef<number | undefined>(undefined)
  const { result, saving, finish, reset } = useGameResult('matching')
  const { play } = useGameSound()

  const definitions = useMemo(() => shuffle(pairs), [pairs])

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    }
  }, [])

  const chooseDefinition = (pairId: string) => {
    if (matched.includes(pairId)) return
    if (!selectedTerm) {
      setNotice('Pilih salah satu istilah di kolom kiri dulu, ya.')
      return
    }
    if (selectedTerm === pairId) {
      const nextMatched = [...matched, pairId]
      setMatched(nextMatched)
      setSelectedTerm(null)
      setNotice(null)
      play('correct')
      if (nextMatched.length === pairs.length) {
        void finish({
          stars: starsForMistakes(mistakes),
          score: Math.max(0, 100 - mistakes * 10),
          correct: Math.max(0, pairs.length - mistakes),
          total: pairs.length,
        })
        play('win')
      }
    } else {
      setMistakes((value) => value + 1)
      setWrongDefinition(pairId)
      setNotice('Belum cocok. Coba baca arti lainnya dengan teliti.')
      play('wrong')
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
      timeoutRef.current = window.setTimeout(() => setWrongDefinition(null), 900)
    }
  }

  const replay = () => {
    setPairs(buildRound())
    setSelectedTerm(null)
    setMatched([])
    setMistakes(0)
    setWrongDefinition(null)
    setNotice(null)
    reset()
  }

  return (
    <GameShell
      gameKey="matching"
      title="Cocokkan Pasangan"
      description="Pasangkan istilah dengan artinya. Pilih istilah dulu, lalu pilih arti yang cocok."
      result={result}
      saving={saving}
      onReplay={replay}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <Badge variant="primary">
          {matched.length}/{pairs.length} pasangan
        </Badge>
        <Badge variant={mistakes > 3 ? 'warning' : 'success'}>{mistakes} kesalahan</Badge>
      </div>
      <ProgressBar value={(matched.length / pairs.length) * 100} className="mb-3" tone="accent" />

      <p className="mb-2 text-sm text-text-muted" aria-live="polite">
        {notice ?? (selectedTerm ? 'Sekarang pilih arti yang cocok di kolom kanan.' : 'Pilih satu istilah di kolom kiri.')}
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        <section aria-labelledby="matching-terms" className="rounded-[var(--radius-lg)] border border-border/70 bg-surface p-3 shadow-card">
          <h2 id="matching-terms" className="mb-2 flex items-center gap-1.5 text-sm font-extrabold text-primary">
            <AppIcon name="book-marked" size={16} /> Istilah
          </h2>
          <ul className="space-y-1.5">
            {pairs.map((pair) => {
              const isMatched = matched.includes(pair.id)
              const isSelected = selectedTerm === pair.id
              return (
                <li key={pair.id}>
                  <button
                    type="button"
                    onClick={() => {
                      if (isMatched) return
                      setSelectedTerm(pair.id)
                      setNotice(null)
                    }}
                    disabled={isMatched}
                    aria-pressed={isSelected}
                    className={cn(
                      'flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--radius-sm)] border-2 px-3 py-2 text-left text-sm font-bold transition disabled:cursor-default',
                      isMatched && 'border-success/40 bg-success-soft/60 text-success',
                      !isMatched && isSelected && 'border-primary bg-primary-soft/70 text-primary',
                      !isMatched && !isSelected && 'border-border bg-surface text-text hover:border-primary/40',
                    )}
                  >
                    <span className="min-w-0">{pair.term}</span>
                    <AppIcon name={isMatched ? 'check' : isSelected ? 'arrow-right' : 'chevron-right'} size={15} className="shrink-0" />
                  </button>
                </li>
              )
            })}
          </ul>
        </section>

        <section aria-labelledby="matching-definitions" className="rounded-[var(--radius-lg)] border border-border/70 bg-surface p-3 shadow-card">
          <h2 id="matching-definitions" className="mb-2 flex items-center gap-1.5 text-sm font-extrabold text-primary">
            <AppIcon name="message" size={16} /> Arti
          </h2>
          <ul className="space-y-1.5">
            {definitions.map((pair) => {
              const isMatched = matched.includes(pair.id)
              const isWrong = wrongDefinition === pair.id
              return (
                <li key={pair.id}>
                  <button
                    type="button"
                    onClick={() => chooseDefinition(pair.id)}
                    disabled={isMatched}
                    className={cn(
                      'flex min-h-11 w-full cursor-pointer items-start gap-2 rounded-[var(--radius-sm)] border-2 px-3 py-2 text-left text-xs leading-relaxed transition disabled:cursor-default',
                      isMatched && 'border-success/40 bg-success-soft/60 text-success',
                      isWrong && 'border-danger bg-danger-soft/60 text-danger',
                      !isMatched && !isWrong && 'border-border bg-surface text-text hover:border-primary/40',
                    )}
                  >
                    <AppIcon name={isMatched ? 'check' : isWrong ? 'x' : 'chevron-right'} size={14} className="mt-0.5 shrink-0" />
                    <span className="min-w-0">{pair.definition}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
      </div>

      <div className="mt-3 flex justify-end">
        <Button variant="ghost" size="sm" onClick={replay} leftIcon={<AppIcon name="rotate-ccw" size={15} />}>
          Ulangi permainan
        </Button>
      </div>
    </GameShell>
  )
}
