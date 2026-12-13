import { AppIcon } from '@/components/ui/AppIcon'
import { cn } from '@/lib/utils'

interface StarRatingProps {
  stars: number
  max?: number
  size?: number
  className?: string
  label?: string
}

export function StarRating({ stars, max = 3, size = 16, className, label }: StarRatingProps) {
  const safeStars = Math.min(max, Math.max(0, stars))
  return (
    <span
      className={cn('inline-flex items-center gap-0.5', className)}
      role="img"
      aria-label={label ?? `${safeStars} dari ${max} bintang`}
    >
      {Array.from({ length: max }).map((_, index) => (
        <AppIcon
          key={index}
          name="star"
          size={size}
          className={
            index < safeStars
              ? 'fill-[var(--color-accent)] text-[var(--color-accent)]'
              : 'text-border'
          }
        />
      ))}
    </span>
  )
}
