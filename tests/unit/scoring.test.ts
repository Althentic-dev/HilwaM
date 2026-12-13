import { describe, expect, it } from 'vitest'
import {
  computeEssayScore,
  computeTotalScore,
  countCorrectAnswers,
  feedbackForScore,
  gradeAttempt,
  isMultipleChoiceComplete,
  scoreEssay1,
  scoreEssay2,
  scoreMultipleChoice,
} from '@/lib/scoring'
import { multipleChoiceQuestions } from '@/content/assessment'
import type { AssessmentAnswers } from '@/types'

const allCorrect = Object.fromEntries(
  multipleChoiceQuestions.map((question) => [String(question.id), question.answer]),
)

const fourCorrect = Object.fromEntries(
  multipleChoiceQuestions.slice(0, 4).map((question) => [String(question.id), question.answer]),
)

const answersWith = (multipleChoice: AssessmentAnswers['multipleChoice']): AssessmentAnswers => ({
  multipleChoice,
  essays: {},
})

describe('scoring pilihan ganda', () => {
  it('memberi 8 poin per jawaban benar', () => {
    expect(scoreMultipleChoice(allCorrect)).toBe(80)
    expect(scoreMultipleChoice(fourCorrect)).toBe(32)
  })

  it('memberi 0 untuk jawaban kosong atau salah', () => {
    expect(scoreMultipleChoice({})).toBe(0)
    expect(scoreMultipleChoice({ '1': 'A' })).toBe(0)
  })

  it('menghitung jumlah benar dan melengkapi semua jawaban', () => {
    expect(countCorrectAnswers(allCorrect)).toBe(10)
    expect(isMultipleChoiceComplete(allCorrect)).toBe(true)
    expect(isMultipleChoiceComplete({ '1': 'B' })).toBe(false)
  })
})

describe('scoring uraian', () => {
  it('uraian 1: 3,33 per perbedaan, maksimal 10', () => {
    expect(scoreEssay1(undefined)).toBe(0)
    expect(scoreEssay1({ fisik: true, pekerjaan: false, sosial: false })).toBe(3.33)
    expect(scoreEssay1({ fisik: true, pekerjaan: true, sosial: false })).toBe(6.67)
    expect(scoreEssay1({ fisik: true, pekerjaan: true, sosial: true })).toBe(10)
  })

  it('uraian 2: penjelasan + contoh, dibatasi 0–10', () => {
    expect(scoreEssay2(undefined)).toBe(0)
    expect(scoreEssay2({ explanation: 3, example: 2 })).toBe(5)
    expect(scoreEssay2({ explanation: 5, example: 5 })).toBe(10)
    expect(scoreEssay2({ explanation: 9, example: 9 })).toBe(10)
    expect(scoreEssay2({ explanation: -4, example: 2 })).toBe(2)
  })

  it('menjaga total uraian maksimal 20', () => {
    expect(computeEssayScore(10, 10)).toBe(20)
    expect(computeEssayScore(12, 12)).toBe(20)
  })
})

describe('total nilai', () => {
  it('menghasilkan maksimal 100', () => {
    expect(computeTotalScore(80, 20)).toBe(100)
    expect(computeTotalScore(80, 20.5)).toBe(100)
    expect(computeTotalScore(0, 0)).toBe(0)
  })

  it('membulatkan half-up ke integer', () => {
    expect(computeTotalScore(8, 8.33)).toBe(16)
    expect(computeTotalScore(80, 19.5)).toBe(100)
    expect(computeTotalScore(72, 6.67)).toBe(79)
  })

  it('menghitung rincian satu percobaan', () => {
    const grade = gradeAttempt(
      answersWith(allCorrect),
      { fisik: true, pekerjaan: true, sosial: true },
      { explanation: 5, example: 5 },
    )
    expect(grade).toMatchObject({
      mcCorrect: 10,
      mcScore: 80,
      essay1Score: 10,
      essay2Score: 10,
      essayScore: 20,
      totalScore: 100,
    })
  })
})

describe('umpan balik nilai', () => {
  it('memberi pesan suportif pada setiap rentang', () => {
    expect(feedbackForScore(100).title).toBe('Luar biasa!')
    expect(feedbackForScore(70).title).toBe('Bagus!')
    expect(feedbackForScore(55).title).toBe('Terus semangat!')
    expect(feedbackForScore(20).title).toBe('Jangan menyerah!')
  })
})
