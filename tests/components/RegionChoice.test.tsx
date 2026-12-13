import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { RegionChoice } from '@/components/worksheets/RegionChoice'

describe('RegionChoice', () => {
  it('menampilkan dua pilihan wilayah dan menandai pilihan aktif', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    const { rerender } = render(<RegionChoice name="Ciri 1" onChange={onChange} />)

    const desa = screen.getByRole('radio', { name: /desa/i })
    const kota = screen.getByRole('radio', { name: /kota/i })
    expect(desa).toHaveAttribute('aria-checked', 'false')
    expect(kota).toHaveAttribute('aria-checked', 'false')

    await user.click(desa)
    expect(onChange).toHaveBeenCalledWith('desa')

    rerender(<RegionChoice name="Ciri 1" value="desa" onChange={onChange} />)
    expect(screen.getByRole('radio', { name: /desa/i })).toHaveAttribute('aria-checked', 'true')
  })

  it('dapat dinonaktifkan setelah LKPD dikirim', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<RegionChoice name="Ciri 1" disabled onChange={onChange} />)
    const desa = screen.getByRole('radio', { name: /desa/i })
    expect(desa).toBeDisabled()
    await user.click(desa)
    expect(onChange).not.toHaveBeenCalled()
  })
})
