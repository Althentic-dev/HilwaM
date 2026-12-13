import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ClassifyCards, type ClassifyItem } from '@/components/learning/ClassifyCards'

const items: ClassifyItem[] = [
  { id: '1', text: 'Sawah hijau dan sungai bersih', answer: 'desa' },
  { id: '2', text: 'Gedung pencakar langit dan halte bus', answer: 'kota' },
]

describe('ClassifyCards', () => {
  it('baru bisa diperiksa setelah semua kartu dijawab', async () => {
    const user = userEvent.setup()
    render(<ClassifyCards items={items} />)

    const checkButton = screen.getByRole('button', { name: /periksa jawaban/i })
    expect(checkButton).toBeDisabled()

    await user.click(screen.getAllByRole('button', { name: /^desa$/i })[0])
    await user.click(screen.getAllByRole('button', { name: /^kota$/i })[1])
    expect(checkButton).toBeEnabled()
  })

  it('memberi umpan balik saat semua jawaban tepat', async () => {
    const user = userEvent.setup()
    const onAllCorrect = vi.fn()
    render(<ClassifyCards items={items} onAllCorrect={onAllCorrect} />)

    const desaButtons = screen.getAllByRole('button', { name: /^desa$/i })
    const kotaButtons = screen.getAllByRole('button', { name: /^kota$/i })
    await user.click(desaButtons[0])
    await user.click(kotaButtons[1])
    await user.click(screen.getByRole('button', { name: /periksa jawaban/i }))

    expect(screen.getByText(/semua 2 kartu tepat/i)).toBeInTheDocument()
    expect(onAllCorrect).toHaveBeenCalledTimes(1)
  })

  it('menunjukkan jawaban yang seharusnya jika salah', async () => {
    const user = userEvent.setup()
    render(<ClassifyCards items={items} />)

    await user.click(screen.getAllByRole('button', { name: /^kota$/i })[0])
    await user.click(screen.getAllByRole('button', { name: /^kota$/i })[1])
    await user.click(screen.getByRole('button', { name: /periksa jawaban/i }))

    expect(screen.getByText(/1 dari 2 tepat/i)).toBeInTheDocument()
    expect(screen.getByText(/seharusnya: desa/i)).toBeInTheDocument()
  })

  it('dapat diulang kembali', async () => {
    const user = userEvent.setup()
    render(<ClassifyCards items={items} />)
    await user.click(screen.getAllByRole('button', { name: /^desa$/i })[0])
    await user.click(screen.getByRole('button', { name: /ulangi/i }))

    expect(screen.getByText('0/2 dijawab')).toBeInTheDocument()
  })
})
