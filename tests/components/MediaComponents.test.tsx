import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { StarRating } from '@/components/media/StarRating'
import { PlayQuestionCard } from '@/components/media/PlayQuestionCard'
import type { GameQuestion } from '@/content/games'

const question: GameQuestion = {
  id: 'test-question',
  prompt: 'Ibu kota provinsi tempat sawah luas berada?',
  options: [
    { key: 'A', text: 'Desa' },
    { key: 'B', text: 'Kota' },
  ],
  answer: 'B',
  explanation: 'Kota memiliki fasilitas lebih lengkap.',
}

describe('StarRating', () => {
  it('mengumumkan jumlah bintang secara aksesibel', () => {
    render(<StarRating stars={2} />)
    expect(screen.getByRole('img', { name: '2 dari 3 bintang' })).toBeInTheDocument()
  })

  it('membatasi nilai pada rentang valid', () => {
    render(<StarRating stars={9} max={3} />)
    expect(screen.getByRole('img', { name: '3 dari 3 bintang' })).toBeInTheDocument()
  })
})

describe('PlayQuestionCard', () => {
  it('memilih opsi dan memeriksa jawaban salah dengan pembahasan', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const onCheck = vi.fn()
    const { rerender } = render(
      <PlayQuestionCard
        question={question}
        selected="A"
        onSelect={onSelect}
        checked={false}
        onCheck={onCheck}
      />,
    )

    await user.click(screen.getByRole('radio', { name: /^A\. / }))
    expect(onSelect).toHaveBeenCalledWith('A')
    await user.click(screen.getByRole('button', { name: /periksa/i }))
    expect(onCheck).toHaveBeenCalledTimes(1)

    rerender(
      <PlayQuestionCard
        question={question}
        selected="A"
        onSelect={onSelect}
        checked
        onCheck={onCheck}
        onNext={vi.fn()}
      />,
    )
    expect(screen.getByText(/belum tepat\. jawaban benar: B/i)).toBeInTheDocument()
    expect(screen.getByText(/pembahasan tambahan/i)).toBeInTheDocument()
  })

  it('menonaktifkan opsi setelah diperiksa dan menampilkan tombol lanjut', async () => {
    const user = userEvent.setup()
    const onNext = vi.fn()
    render(
      <PlayQuestionCard
        question={question}
        selected="B"
        onSelect={vi.fn()}
        checked
        onCheck={vi.fn()}
        onNext={onNext}
      />,
    )
    expect(screen.getByRole('radio', { name: /^A\. / })).toBeDisabled()
    expect(screen.getByText(/tepat sekali/i)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /lanjut/i }))
    expect(onNext).toHaveBeenCalledTimes(1)
  })
})
