import { describe, expect, it } from 'vitest'
import { multipleChoiceQuestions, essayQuestions } from '@/content/assessment'
import { lkpd1, lkpd2, lkpd3 } from '@/content/worksheets'
import { aspekPerbandingan } from '@/content/lessons'
import { glossary } from '@/content/glossary'

describe('konten evaluasi', () => {
  it('berisi tepat 10 pilihan ganda dan 2 uraian', () => {
    expect(multipleChoiceQuestions).toHaveLength(10)
    expect(essayQuestions).toHaveLength(2)
  })

  it('setiap soal memiliki 4 opsi unik dan kunci yang valid', () => {
    for (const question of multipleChoiceQuestions) {
      expect(question.options).toHaveLength(4)
      expect(question.options.map((option) => option.key)).toEqual(['A', 'B', 'C', 'D'])
      expect(question.options.some((option) => option.key === question.answer)).toBe(true)
    }
  })

  it('memakai kunci sesuai modul: B,B,B,C,B,B,B,B,B,B', () => {
    expect(multipleChoiceQuestions.map((question) => question.answer)).toEqual([
      'B', 'B', 'B', 'C', 'B', 'B', 'B', 'B', 'B', 'B',
    ])
  })
})

describe('konten LKPD', () => {
  it('LKPD 1 memiliki 5 ciri lingkungan dan 5 pekerjaan dengan kunci modul', () => {
    expect(lkpd1.activityA.items.map((item) => item.answer)).toEqual([
      'desa', 'kota', 'kota', 'desa', 'desa',
    ])
    expect(lkpd1.activityB.items.map((item) => item.answer)).toEqual([
      'desa', 'kota', 'desa', 'kota', 'desa',
    ])
    expect(lkpd1.activityC.questions).toHaveLength(2)
  })

  it('LKPD 2 memiliki studi kasus, 3 pasangan, dan 3 kesimpulan', () => {
    expect(lkpd2.caseStudy).toContain('Kota Permata')
    expect(lkpd2.activityA.questions).toHaveLength(2)
    expect(lkpd2.activityB.pairs.map((pair) => pair.rightKey)).toEqual(['b', 'a', 'c'])
    expect(lkpd2.activityC.conclusions).toHaveLength(3)
  })

  it('LKPD 3 menyediakan instruksi pengayaan', () => {
    expect(lkpd3.subtitle).toBe('Pengayaan')
    expect(lkpd3.instruction.length).toBeGreaterThan(20)
  })
})

describe('materi dan glosarium', () => {
  it('menyajikan 5 aspek perbandingan lengkap', () => {
    expect(aspekPerbandingan).toHaveLength(5)
    for (const aspect of aspekPerbandingan) {
      expect(aspect.village.length).toBeGreaterThan(10)
      expect(aspect.city.length).toBeGreaterThan(10)
    }
  })

  it('memuat 8 istilah glosarium unik', () => {
    expect(glossary).toHaveLength(8)
    expect(new Set(glossary.map((entry) => entry.term)).size).toBe(8)
  })
})
