import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SaveStatus } from '@/components/ui/SaveStatus'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/Dialog'

describe('SaveStatus', () => {
  it('menampilkan status menyimpan dan tersimpan', () => {
    const { rerender } = render(<SaveStatus state="saving" />)
    expect(screen.getByText(/menyimpan/i)).toBeInTheDocument()
    rerender(<SaveStatus state="saved" />)
    expect(screen.getByText(/tersimpan di perangkat ini/i)).toBeInTheDocument()
  })

  it('menampilkan error dan aksi coba lagi', async () => {
    const user = userEvent.setup()
    const onRetry = vi.fn()
    render(<SaveStatus state="error" error="Kuota penuh" onRetry={onRetry} />)
    expect(screen.getByText(/kuota penuh/i)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /coba lagi/i }))
    expect(onRetry).toHaveBeenCalledTimes(1)
  })
})

describe('Dialog', () => {
  it('membuka dialog dan dapat ditutup dengan Escape', async () => {
    const user = userEvent.setup()
    render(
      <Dialog>
        <DialogTrigger asChild>
          <button type="button">Buka</button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Judul Dialog</DialogTitle>
          <DialogDescription>Keterangan dialog.</DialogDescription>
          <p>Isi dialog</p>
        </DialogContent>
      </Dialog>,
    )

    await user.click(screen.getByRole('button', { name: 'Buka' }))
    expect(await screen.findByRole('dialog')).toBeInTheDocument()
    expect(screen.getByText('Judul Dialog')).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
