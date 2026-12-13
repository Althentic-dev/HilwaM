import { useEffect, useRef, useState } from 'react'
import { GameShell } from '@/components/media/GameShell'
import { PlayQuestionCard } from '@/components/media/PlayQuestionCard'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { AppIcon } from '@/components/ui/AppIcon'
import { wheelSegments, type WheelSegment } from '@/content/games'
import { useGameResult } from '@/hooks/useGameResult'
import { useGameSound } from '@/hooks/useGameSound'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { starsForCorrect } from '@/lib/games'
import type { OptionKey } from '@/types'

const SEGMENTS = wheelSegments.length
const SEGMENT_ANGLE = 360 / SEGMENTS
const ROUNDS = 3

const segmentColors = ['#DCE9DF', '#F6E7BD', '#DCE9DF', '#F6E7BD', '#DCE9DF', '#F6E7BD', '#DCE9DF', '#E9B949']
const shortLabels: Record<string, string> = {
  environment: 'Lingkungan',
  livelihood: 'Pekerjaan',
  social: 'Sosial',
  facilities: 'Fasilitas',
  rhythm: 'Ritme',
  interdependence: 'Interaksi',
  attitude: 'Sikap',
  glossary: 'Istilah',
}

function polar(angleDeg: number, radius: number): [number, number] {
  const angle = ((angleDeg - 90) * Math.PI) / 180
  return [160 + radius * Math.cos(angle), 160 + radius * Math.sin(angle)]
}

function segmentPath(index: number): string {
  const start = index * SEGMENT_ANGLE
  const end = start + SEGMENT_ANGLE
  const [x1, y1] = polar(start, 148)
  const [x2, y2] = polar(end, 148)
  return `M160 160 L${x1.toFixed(2)} ${y1.toFixed(2)} A148 148 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`
}

export function WheelGame() {
  const [rotation, setRotation] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [round, setRound] = useState(0)
  const [segment, setSegment] = useState<WheelSegment | null>(null)
  const [selected, setSelected] = useState<OptionKey | undefined>()
  const [checked, setChecked] = useState(false)
  const [correct, setCorrect] = useState(0)
  const [lastIndex, setLastIndex] = useState(-1)
  const timeoutRef = useRef<number | undefined>(undefined)
  const reducedMotion = useReducedMotion()
  const { result, saving, finish, reset } = useGameResult('wheel')
  const { play } = useGameSound()

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    }
  }, [])

  const spin = () => {
    if (spinning || segment) return
    let index = Math.floor(Math.random() * SEGMENTS)
    if (index === lastIndex) index = (index + 1) % SEGMENTS

    const center = index * SEGMENT_ANGLE + SEGMENT_ANGLE / 2
    const desiredMod = (360 - center + 360) % 360
    const currentMod = ((rotation % 360) + 360) % 360
    const delta = (desiredMod - currentMod + 360) % 360
    const turns = 4 + Math.floor(Math.random() * 2)

    setSpinning(true)
    setLastIndex(index)
    setRotation((value) => value + turns * 360 + delta)
    timeoutRef.current = window.setTimeout(
      () => {
        setSegment(wheelSegments[index])
        setSpinning(false)
      },
      reducedMotion ? 0 : 2650,
    )
  }

  const check = () => {
    if (!segment) return
    setChecked(true)
    if (selected === segment.question.answer) {
      setCorrect((value) => value + 1)
      play('correct')
    } else {
      play('wrong')
    }
  }

  const next = () => {
    if (round === ROUNDS - 1) {
      void finish({
        stars: starsForCorrect(correct, ROUNDS),
        score: Math.round((correct / ROUNDS) * 100),
        correct,
        total: ROUNDS,
      })
      play('win')
      return
    }
    setRound((value) => value + 1)
    setSegment(null)
    setSelected(undefined)
    setChecked(false)
  }

  const replay = () => {
    setRotation(0)
    setSpinning(false)
    setRound(0)
    setSegment(null)
    setSelected(undefined)
    setChecked(false)
    setCorrect(0)
    setLastIndex(-1)
    reset()
  }

  return (
    <GameShell
      gameKey="wheel"
      title="Roda Putar Interaksi"
      description="Putar roda, jawab tantangan dari aspek yang didapat, dan kumpulkan bintang."
      result={result}
      saving={saving}
      onReplay={replay}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <Badge variant="primary">
          Putaran {round + 1} dari {ROUNDS}
        </Badge>
        <Badge variant="success">{correct} benar</Badge>
      </div>

      <div className="grid items-start gap-4 rounded-[var(--radius-lg)] border border-border/70 bg-surface p-4 shadow-card sm:p-5 lg:grid-cols-[320px_1fr]">
        <div className="mx-auto w-full max-w-[320px]">
          <div className="relative mx-auto aspect-square w-full">
            <div
              className="absolute top-0 left-1/2 z-10 -translate-x-1/2 -translate-y-1"
              aria-hidden
            >
              <span className="block h-0 w-0 border-x-[12px] border-t-[20px] border-x-transparent border-t-primary" />
            </div>
            <div
              className="h-full w-full"
              style={{
                transform: `rotate(${rotation}deg)`,
                transition: reducedMotion ? 'none' : 'transform 2600ms cubic-bezier(0.15, 0.75, 0.15, 1)',
              }}
            >
              <svg viewBox="0 0 320 320" className="h-full w-full drop-shadow-sm" role="img" aria-label="Roda putar interaksi berisi 8 aspek pembelajaran">
                <circle cx="160" cy="160" r="156" fill="#104C3B" />
                {wheelSegments.map((entry, index) => {
                  const [labelX, labelY] = polar(index * SEGMENT_ANGLE + SEGMENT_ANGLE / 2, 100)
                  return (
                    <g key={entry.id}>
                      <path
                        d={segmentPath(index)}
                        fill={segmentColors[index % segmentColors.length]}
                        stroke="#FFFCF5"
                        strokeWidth="2"
                      />
                      <text
                        x={labelX}
                        y={labelY}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fontSize="11"
                        fontWeight="800"
                        fill="#083B2E"
                        fontFamily="Nunito Sans, sans-serif"
                      >
                        {shortLabels[entry.id] ?? entry.label}
                      </text>
                    </g>
                  )
                })}
                <circle cx="160" cy="160" r="34" fill="#FFFCF5" stroke="#104C3B" strokeWidth="4" />
                <circle cx="160" cy="160" r="24" fill="#E9B949" />
              </svg>
            </div>
            <span className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden>
              <AppIcon name="sparkles" size={20} className="text-primary-strong" />
            </span>
          </div>

          <Button
            className="mt-3 w-full"
            onClick={spin}
            disabled={spinning || Boolean(segment)}
            loading={spinning}
            leftIcon={<AppIcon name="rotate-ccw" size={17} />}
          >
            {spinning ? 'Roda berputar…' : segment ? 'Jawab dulu tantangannya' : 'Putar roda'}
          </Button>
          <p className="mt-1.5 text-center text-[11px] text-text-muted" aria-live="polite">
            {segment ? `Aspek: ${segment.label}` : spinning ? 'Menunggu roda berhenti…' : 'Tekan putar untuk mendapat tantangan.'}
          </p>
        </div>

        <div className="min-w-0">
          {segment ? (
            <PlayQuestionCard
              question={segment.question}
              selected={selected}
              onSelect={setSelected}
              checked={checked}
              onCheck={check}
              onNext={next}
              nextLabel={round === ROUNDS - 1 ? 'Selesai' : 'Putar lagi'}
            />
          ) : (
            <div className="flex h-full min-h-40 flex-col items-center justify-center rounded-[var(--radius-md)] border-2 border-dashed border-border bg-bg/40 p-5 text-center">
              <AppIcon name="compass" size={34} className="text-primary/60" />
              <p className="mt-2 text-sm font-extrabold text-primary">Roda menunggu diputar</p>
              <p className="mt-0.5 max-w-xs text-xs leading-relaxed text-text-muted">
                Setiap putaran memberi satu pertanyaan dari materi desa-kota. Jawab dengan tepat untuk
                mendapat bintang.
              </p>
            </div>
          )}
        </div>
      </div>
    </GameShell>
  )
}
