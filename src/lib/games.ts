import type { GameKey, GameProgress } from '@/types'

export const GAME_KEYS: GameKey[] = ['wheel', 'detective', 'matching', 'quiz']
export const MAX_STARS_PER_GAME = 3
export const MAX_TOTAL_STARS = GAME_KEYS.length * MAX_STARS_PER_GAME
export const CERTIFICATE_STAR_THRESHOLD = 9
export const POINTS_PER_STAR = 10

/** 3 stars for a perfect run, 2 for >=60%, 1 for any correct answer. */
export function starsForCorrect(correct: number, total: number): number {
  if (total <= 0) return 0
  if (correct >= total) return 3
  if (correct >= Math.ceil(total * 0.6)) return 2
  if (correct >= 1) return 1
  return 0
}

/** Matching is scored by mistakes: 0-1 → 3, 2-3 → 2, 4-5 → 1. */
export function starsForMistakes(mistakes: number): number {
  if (mistakes <= 1) return 3
  if (mistakes <= 3) return 2
  if (mistakes <= 5) return 1
  return 0
}

export function pointsForStars(stars: number): number {
  return Math.max(0, stars) * POINTS_PER_STAR
}

export function sumStars(progress: Pick<GameProgress, 'bestStars'>[]): number {
  return progress.reduce((total, entry) => total + entry.bestStars, 0)
}

export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const result = [...items]
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1))
    ;[result[index], result[swapIndex]] = [result[swapIndex], result[index]]
  }
  return result
}

export function pickRandom<T>(items: readonly T[], random: () => number = Math.random): T {
  return items[Math.floor(random() * items.length)]
}
