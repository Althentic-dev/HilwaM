import { useMemo, useState } from 'react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { AppIcon } from '@/components/ui/AppIcon'
import { cn } from '@/lib/utils'
import type { Region } from '@/types'

export interface ClassifyItem {
  id: string
  text: string
  answer: Region
}

interface ClassifyCardsProps {
  items: ClassifyItem[]
  title?: string
  onAllCorrect?: () => void
}

const regionLabel: Record<Region, string> = { desa: 'Desa', kota: 'Kota' }

export function ClassifyCards({ items, title = 'Klasifikasi kartu', onAllCorrect }: ClassifyCardsProps) {
  const [choices, setChoices] = useState<Record<string, Region>>({})
  const [checked, setChecked] = useState(false)

  const correctCount = useMemo(
    () => items.filter((item) => choices[item.id] === item.answer).length,
    [items, choices],
  )
  const allAnswered = items.every((item) => Boolean(choices[item.id]))

  const choose = (itemId: string, region: Region) => {
    setChecked(false)
    setChoices((current) => ({ ...current, [itemId]: region }))
  }

  const check = () => {
    setChecked(true)
    if (correctCount === items.length) onAllCorrect?.()
  }

  const reset = () => {
    setChoices({})
    setChecked(false)
  }

  return (
    <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-extrabold text-primary sm:text-base">{title}</h3>
        <Badge variant="neutral">
          {Object.keys(choices).length}/{items.length} dijawab
        </Badge>
      </div>

      {checked && (
        <div
          role="status"
          className={cn(
            'mb-3 flex items-start gap-2 rounded-[var(--radius-sm)] border px-3 py-2 text-sm font-semibold',
            correctCount === items.length
              ? 'border-success/30 bg-success-soft text-success'
              : 'border-accent/40 bg-accent-soft text-warning',
          )}
        >
          <AppIcon name={correctCount === items.length ? 'party-popper' : 'lightbulb'} size={17} className="mt-0.5 shrink-0" />
          <p>
            {correctCount === items.length
              ? `Hebat! Semua ${items.length} kartu tepat.`
              : `${correctCount} dari ${items.length} tepat. Periksa tanda merah, lalu coba lagi.`}
          </p>
        </div>
      )}

      <ul className="space-y-2">
        {items.map((item) => {
          const choice = choices[item.id]
          const isCorrect = checked && choice === item.answer
          const isWrong = checked && choice && choice !== item.answer
          return (
            <li
              key={item.id}
              className={cn(
                'rounded-[var(--radius-md)] border-2 p-3 transition',
                isCorrect && 'border-success/50 bg-success-soft/40',
                isWrong && 'border-danger/50 bg-danger-soft/40',
                !checked && 'border-border/70 bg-bg/40',
              )}
            >
              <p className="text-sm leading-relaxed font-semibold text-text">{item.text}</p>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                {(['desa', 'kota'] as const).map((region) => (
                  <button
                    key={region}
                    type="button"
                    aria-pressed={choice === region}
                    onClick={() => choose(item.id, region)}
                    className={cn(
                      'inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border-2 px-3.5 text-xs font-extrabold transition',
                      choice === region
                        ? 'border-primary bg-primary text-surface'
                        : 'border-border bg-surface text-text-muted hover:border-primary/40 hover:text-primary',
                    )}
                  >
                    <AppIcon name={region === 'desa' ? 'trees' : 'building'} size={14} />
                    {regionLabel[region]}
                  </button>
                ))}
                {checked && (
                  <span className={cn('ml-auto inline-flex items-center gap-1 text-xs font-bold', isCorrect ? 'text-success' : 'text-danger')}>
                    <AppIcon name={isCorrect ? 'circle-check' : 'circle-x'} size={15} />
                    {isCorrect ? 'Tepat' : `Seharusnya: ${regionLabel[item.answer]}`}
                  </span>
                )}
              </div>
            </li>
          )
        })}
      </ul>

      <div className="mt-3 flex flex-wrap gap-2">
        <Button size="sm" onClick={check} disabled={!allAnswered} leftIcon={<AppIcon name="check-check" size={16} />}>
          Periksa jawaban
        </Button>
        <Button size="sm" variant="ghost" onClick={reset} leftIcon={<AppIcon name="rotate-ccw" size={15} />}>
          Ulangi
        </Button>
      </div>
    </div>
  )
}
