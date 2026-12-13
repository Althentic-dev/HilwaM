import { useState } from 'react'
import { GameShell } from '@/components/media/GameShell'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { AppIcon } from '@/components/ui/AppIcon'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { detectiveCases, type DetectiveCase } from '@/content/games'
import { useGameResult } from '@/hooks/useGameResult'
import { useGameSound } from '@/hooks/useGameSound'
import { shuffle, starsForCorrect } from '@/lib/games'
import { cn } from '@/lib/utils'
import type { Region } from '@/types'

const CASE_COUNT = 5

function buildRound(): DetectiveCase[] {
  return shuffle(detectiveCases).slice(0, CASE_COUNT)
}

export function DetectiveGame() {
  const [cases, setCases] = useState<DetectiveCase[]>(buildRound)
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<Region | undefined>()
  const [answered, setAnswered] = useState(false)
  const [correct, setCorrect] = useState(0)
  const { result, saving, finish, reset } = useGameResult('detective')
  const { play } = useGameSound()

  const current = cases[index]
  const isLast = index === cases.length - 1
  const wasCorrect = selected === current.answer

  const choose = (region: Region) => {
    if (answered) return
    setSelected(region)
    setAnswered(true)
    if (region === current.answer) {
      setCorrect((value) => value + 1)
      play('correct')
    } else {
      play('wrong')
    }
  }

  const next = () => {
    if (isLast) {
      void finish({
        stars: starsForCorrect(correct, cases.length),
        score: Math.round((correct / cases.length) * 100),
        correct,
        total: cases.length,
      })
      play('win')
      return
    }
    setIndex((value) => value + 1)
    setSelected(undefined)
    setAnswered(false)
  }

  const replay = () => {
    setCases(buildRound())
    setIndex(0)
    setSelected(undefined)
    setAnswered(false)
    setCorrect(0)
    reset()
  }

  return (
    <GameShell
      gameKey="detective"
      title="Detektif Interaksi"
      description="Baca petunjuknya, lalu tentukan apakah kasus ini terjadi di desa atau kota."
      result={result}
      saving={saving}
      onReplay={replay}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <Badge variant="primary">
          Kasus {index + 1} dari {cases.length}
        </Badge>
        <Badge variant="success">{correct} tepat</Badge>
      </div>
      <ProgressBar value={((index + (answered ? 1 : 0)) / cases.length) * 100} className="mb-3" tone="accent" />

      <div className="rounded-[var(--radius-lg)] border border-border/70 bg-surface p-4 shadow-card sm:p-5">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary-soft text-primary">
            <AppIcon name="search" size={22} />
          </span>
          <div>
            <p className="text-[11px] font-extrabold tracking-[0.14em] text-text-muted uppercase">
              Laporan detektif
            </p>
            <h2 className="text-base font-extrabold text-primary">Di wilayah mana kasus ini?</h2>
          </div>
        </div>

        <ul className="mt-3 space-y-2" aria-label="Petunjuk kasus">
          {current.clues.map((clue) => (
            <li
              key={clue}
              className="flex gap-2 rounded-[var(--radius-sm)] bg-bg/70 px-3 py-2 text-sm text-text"
            >
              <AppIcon name="chevron-right" size={15} className="mt-0.5 shrink-0 text-[var(--color-warning)]" />
              {clue}
            </li>
          ))}
        </ul>

        <div className="mt-3 grid grid-cols-2 gap-2">
          {(['desa', 'kota'] as const).map((region) => {
            const isSelected = selected === region
            const isAnswer = answered && region === current.answer
            const isWrong = answered && isSelected && region !== current.answer
            return (
              <button
                key={region}
                type="button"
                onClick={() => choose(region)}
                disabled={answered}
                aria-pressed={isSelected}
                className={cn(
                  'flex min-h-14 cursor-pointer items-center justify-center gap-2 rounded-[var(--radius-md)] border-2 text-sm font-extrabold transition disabled:cursor-default',
                  isAnswer && 'border-success bg-success-soft text-success',
                  isWrong && 'border-danger bg-danger-soft text-danger',
                  !answered && 'border-border bg-surface text-text hover:border-primary/40 hover:bg-primary-soft/40',
                  answered && !isAnswer && !isWrong && 'border-border/60 text-text-muted opacity-60',
                )}
              >
                <AppIcon name={region === 'desa' ? 'trees' : 'building'} size={20} />
                {region === 'desa' ? 'Desa' : 'Kota'}
              </button>
            )
          })}
        </div>

        {answered && (
          <div
            role="status"
            className={cn(
              'mt-3 rounded-[var(--radius-md)] border px-3 py-2 text-sm',
              wasCorrect
                ? 'border-success/30 bg-success-soft/60 text-success'
                : 'border-danger/30 bg-danger-soft/60 text-danger',
            )}
          >
            <p className="flex items-center gap-1.5 font-extrabold">
              <AppIcon name={wasCorrect ? 'circle-check' : 'circle-x'} size={16} />
              {wasCorrect ? 'Detektif tepat!' : `Belum tepat. Jawaban: ${current.answer === 'desa' ? 'Desa' : 'Kota'}.`}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-text-muted">
              <strong className="text-text">Pembahasan tambahan:</strong> {current.explanation}
            </p>
          </div>
        )}

        {answered && (
          <div className="mt-3 flex justify-end">
            <Button onClick={next} rightIcon={<AppIcon name="arrow-right" size={16} />}>
              {isLast ? 'Selesai' : 'Kasus berikutnya'}
            </Button>
          </div>
        )}
      </div>
    </GameShell>
  )
}
