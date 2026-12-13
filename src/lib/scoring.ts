import { multipleChoiceQuestions } from '@/content/assessment'
import type {
  AssessmentAnswers,
  Essay1Grade,
  Essay2Grade,
  MultipleChoiceQuestion,
  OptionKey,
} from '@/types'

export const MC_POINTS_PER_QUESTION = 8
export const MC_MAX_SCORE = 80
export const ESSAY_1_MAX_SCORE = 10
export const ESSAY_2_MAX_SCORE = 10
export const ESSAY_MAX_SCORE = 20
export const TOTAL_MAX_SCORE = 100

/** 10/3 ≈ 3.33 points per correct difference, capped at 10. */
export const ESSAY_1_POINTS_PER_DIFFERENCE = 10 / 3

/**
 * Rounding rule (documented in README):
 * - essay points are kept with at most 2 decimals (half-up)
 * - the final total is rounded half-up to an integer
 */
export function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

export function countCorrectAnswers(
  answers: AssessmentAnswers['multipleChoice'],
  questions: MultipleChoiceQuestion[] = multipleChoiceQuestions,
): number {
  return questions.reduce((count, question) => {
    return answers[String(question.id)] === question.answer ? count + 1 : count
  }, 0)
}

export function scoreMultipleChoice(
  answers: AssessmentAnswers['multipleChoice'],
  questions: MultipleChoiceQuestion[] = multipleChoiceQuestions,
): number {
  return countCorrectAnswers(answers, questions) * MC_POINTS_PER_QUESTION
}

export function scoreEssay1(grade?: Essay1Grade): number {
  if (!grade) return 0
  const correct = [grade.fisik, grade.pekerjaan, grade.sosial].filter(Boolean).length
  return round2(clamp(correct * ESSAY_1_POINTS_PER_DIFFERENCE, 0, ESSAY_1_MAX_SCORE))
}

export function scoreEssay2(grade?: Essay2Grade): number {
  if (!grade) return 0
  const explanation = clamp(Math.round(grade.explanation), 0, 5)
  const example = clamp(Math.round(grade.example), 0, 5)
  return clamp(explanation + example, 0, ESSAY_2_MAX_SCORE)
}

export function computeEssayScore(essay1: number, essay2: number): number {
  return round2(clamp(essay1 + essay2, 0, ESSAY_MAX_SCORE))
}

export function computeTotalScore(mcScore: number, essayScore: number): number {
  const raw = clamp(mcScore, 0, MC_MAX_SCORE) + clamp(essayScore, 0, ESSAY_MAX_SCORE)
  return clamp(Math.round(raw), 0, TOTAL_MAX_SCORE)
}

export interface AttemptGrade {
  mcCorrect: number
  mcScore: number
  essay1Score: number
  essay2Score: number
  essayScore: number
  totalScore: number
}

export function gradeAttempt(
  answers: AssessmentAnswers,
  essay1Grade?: Essay1Grade,
  essay2Grade?: Essay2Grade,
): AttemptGrade {
  const mcCorrect = countCorrectAnswers(answers.multipleChoice)
  const mcScore = mcCorrect * MC_POINTS_PER_QUESTION
  const essay1Score = scoreEssay1(essay1Grade)
  const essay2Score = scoreEssay2(essay2Grade)
  const essayScore = computeEssayScore(essay1Score, essay2Score)
  const totalScore = computeTotalScore(mcScore, essayScore)
  return { mcCorrect, mcScore, essay1Score, essay2Score, essayScore, totalScore }
}

export function isMultipleChoiceComplete(
  answers: Record<string, OptionKey | null>,
  questions: MultipleChoiceQuestion[] = multipleChoiceQuestions,
): boolean {
  return questions.every((question) => Boolean(answers[String(question.id)]))
}

export function feedbackForScore(total: number): { title: string; message: string } {
  if (total >= 85) {
    return {
      title: 'Luar biasa!',
      message: 'Kamu sudah sangat memahami perbedaan dan ketergantungan desa-kota.',
    }
  }
  if (total >= 70) {
    return {
      title: 'Bagus!',
      message: 'Pemahamanmu sudah baik. Baca ulang bagian yang masih sulit, ya.',
    }
  }
  if (total >= 55) {
    return {
      title: 'Terus semangat!',
      message: 'Kamu sudah di jalur yang tepat. Latihan lagi dengan materi dan glosarium.',
    }
  }
  return {
    title: 'Jangan menyerah!',
    message: 'Coba baca materi sekali lagi dan kerjakan ulang evaluasi. Kamu pasti bisa!',
  }
}
