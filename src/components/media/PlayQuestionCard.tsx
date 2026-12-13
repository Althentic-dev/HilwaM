import { Button } from '@/components/ui/Button'
import { AppIcon } from '@/components/ui/AppIcon'
import { cn } from '@/lib/utils'
import type { GameQuestion } from '@/content/games'
import type { OptionKey } from '@/types'

interface PlayQuestionCardProps {
  question: GameQuestion
  selected?: OptionKey
  onSelect: (key: OptionKey) => void
  checked: boolean
  onCheck: () => void
  onNext?: () => void
  nextLabel?: string
}

export function PlayQuestionCard({
  question,
  selected,
  onSelect,
  checked,
  onCheck,
  onNext,
  nextLabel = 'Lanjut',
}: PlayQuestionCardProps) {
  const correct = selected === question.answer

  return (
    <div className="rounded-[var(--radius-lg)] border border-border/70 bg-surface p-4 shadow-card sm:p-5">
      <h3 className="text-base leading-snug font-extrabold text-primary sm:text-lg">{question.prompt}</h3>

      <div
        role="radiogroup"
        aria-label="Pilihan jawaban"
        className={cn('mt-3 grid gap-2', question.options.length > 2 && 'sm:grid-cols-2')}
      >
        {question.options.map((option) => {
          const isSelected = selected === option.key
          const isAnswer = checked && option.key === question.answer
          const isWrongPick = checked && isSelected && option.key !== question.answer
          return (
            <button
              key={option.key}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={`${option.key}. ${option.text}`}
              onClick={() => !checked && onSelect(option.key)}
              disabled={checked}
              className={cn(
                'flex min-h-12 cursor-pointer items-start gap-2.5 rounded-[var(--radius-md)] border-2 px-3 py-2.5 text-left text-sm transition disabled:cursor-default',
                isAnswer && 'border-success bg-success-soft/60 text-success',
                isWrongPick && 'border-danger bg-danger-soft/60 text-danger',
                !checked && isSelected && 'border-primary bg-primary-soft/70 text-primary',
                !checked && !isSelected && 'border-border bg-surface text-text hover:border-primary/40',
                checked && !isAnswer && !isWrongPick && 'border-border/60 bg-surface text-text-muted opacity-70',
              )}
            >
              <span
                className={cn(
                  'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold',
                  isAnswer
                    ? 'bg-success text-white'
                    : isWrongPick
                      ? 'bg-danger text-white'
                      : isSelected
                        ? 'bg-primary text-surface'
                        : 'bg-surface-muted text-text-muted',
                )}
              >
                {option.key}
              </span>
              <span className="leading-relaxed">{option.text}</span>
            </button>
          )
        })}
      </div>

      {checked && (
        <div
          role="status"
          className={cn(
            'mt-3 rounded-[var(--radius-md)] border px-3 py-2 text-sm',
            correct
              ? 'border-success/30 bg-success-soft/60 text-success'
              : 'border-danger/30 bg-danger-soft/60 text-danger',
          )}
        >
          <p className="flex items-center gap-1.5 font-extrabold">
            <AppIcon name={correct ? 'circle-check' : 'circle-x'} size={16} />
            {correct ? 'Tepat sekali!' : `Belum tepat. Jawaban benar: ${question.answer}.`}
          </p>
          {question.explanation && (
            <p className="mt-1 text-xs leading-relaxed text-text-muted">
              <strong className="text-text">Pembahasan tambahan:</strong> {question.explanation}
            </p>
          )}
        </div>
      )}

      <div className="mt-3 flex justify-end gap-2">
        {!checked ? (
          <Button onClick={onCheck} disabled={!selected} leftIcon={<AppIcon name="check" size={16} />}>
            Periksa
          </Button>
        ) : (
          onNext && (
            <Button onClick={onNext} rightIcon={<AppIcon name="arrow-right" size={16} />}>
              {nextLabel}
            </Button>
          )
        )}
      </div>
    </div>
  )
}
