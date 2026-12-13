import { describe, expect, it } from 'vitest'
import {
  GAME_KEYS,
  MAX_STARS_PER_GAME,
  MAX_TOTAL_STARS,
  pointsForStars,
  starsForCorrect,
  starsForMistakes,
  sumStars,
} from '@/lib/games'
import {
  detectiveCases,
  matchingPairs,
  quizPool,
  wheelSegments,
} from '@/content/games'

describe('aturan bintang', () => {
  it('memberi 3/2/1/0 bintang untuk jawaban benar', () => {
    expect(starsForCorrect(3, 3)).toBe(3)
    expect(starsForCorrect(2, 3)).toBe(2)
    expect(starsForCorrect(1, 3)).toBe(1)
    expect(starsForCorrect(0, 3)).toBe(0)
    expect(starsForCorrect(8, 8)).toBe(3)
    expect(starsForCorrect(5, 8)).toBe(2)
    expect(starsForCorrect(1, 8)).toBe(1)
    expect(starsForCorrect(0, 0)).toBe(0)
  })

  it('menilai pencocokan berdasarkan kesalahan', () => {
    expect(starsForMistakes(0)).toBe(3)
    expect(starsForMistakes(1)).toBe(3)
    expect(starsForMistakes(2)).toBe(2)
    expect(starsForMistakes(3)).toBe(2)
    expect(starsForMistakes(4)).toBe(1)
    expect(starsForMistakes(5)).toBe(1)
    expect(starsForMistakes(6)).toBe(0)
  })

  it('menghitung poin dan total bintang', () => {
    expect(pointsForStars(0)).toBe(0)
    expect(pointsForStars(2)).toBe(20)
    expect(pointsForStars(3)).toBe(30)
    expect(MAX_TOTAL_STARS).toBe(GAME_KEYS.length * MAX_STARS_PER_GAME)
    expect(sumStars([{ bestStars: 3 }, { bestStars: 1 }])).toBe(4)
  })
})

describe('integritas konten media', () => {
  it('roda memiliki 8 aspek unik dengan soal dan kunci valid', () => {
    expect(wheelSegments).toHaveLength(8)
    expect(new Set(wheelSegments.map((segment) => segment.id)).size).toBe(8)
    for (const segment of wheelSegments) {
      const question = segment.question
      expect(question.options).toHaveLength(4)
      expect(question.options.map((option) => option.key)).toEqual(['A', 'B', 'C', 'D'])
      expect(question.options.some((option) => option.key === question.answer)).toBe(true)
    }
  })

  it('kasus detektif memiliki petunjuk dan jawaban wilayah yang valid', () => {
    expect(detectiveCases).toHaveLength(8)
    expect(new Set(detectiveCases.map((item) => item.id)).size).toBe(8)
    for (const item of detectiveCases) {
      expect(item.clues.length).toBeGreaterThanOrEqual(2)
      expect(['desa', 'kota']).toContain(item.answer)
      expect(item.explanation.length).toBeGreaterThan(10)
    }
  })

  it('pasangan pencocokan unik dan memuat istilah glosarium', () => {
    expect(matchingPairs).toHaveLength(8)
    expect(new Set(matchingPairs.map((pair) => pair.id)).size).toBe(8)
    expect(new Set(matchingPairs.map((pair) => pair.term)).size).toBe(8)
    for (const pair of matchingPairs) {
      expect(pair.definition.length).toBeGreaterThan(20)
    }
  })

  it('bank kuis cukup untuk satu babak dan semua kunci ada di opsi', () => {
    expect(quizPool.length).toBeGreaterThanOrEqual(8)
    for (const question of quizPool) {
      expect(question.options.some((option) => option.key === question.answer)).toBe(true)
    }
  })
})
