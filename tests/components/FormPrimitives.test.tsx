import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Checkbox } from '@/components/ui/Checkbox'
import { NumberStepper } from '@/components/ui/NumberStepper'

function StepperHarness() {
  const [value, setValue] = useState('0')
  return <NumberStepper label="Skor" value={value} onChange={setValue} min={0} max={100} />
}

describe('Checkbox kustom', () => {
  it('dapat dicentang dan mengumumkan state aksesibel', async () => {
    const user = userEvent.setup()
    const onCheckedChange = vi.fn()
    render(
      <>
        <Checkbox id="agree" onCheckedChange={onCheckedChange} />
        <label htmlFor="agree">Setuju</label>
      </>,
    )

    const checkbox = screen.getByRole('checkbox', { name: 'Setuju' })
    expect(checkbox).toHaveAttribute('aria-checked', 'false')
    await user.click(checkbox)
    expect(onCheckedChange).toHaveBeenCalledWith(true)
    expect(checkbox).toHaveAttribute('aria-checked', 'true')
  })

  it('dapat dioperasikan dengan keyboard', async () => {
    const user = userEvent.setup()
    render(<Checkbox aria-label="Pilih" />)
    const checkbox = screen.getByRole('checkbox', { name: 'Pilih' })
    await user.tab()
    expect(checkbox).toHaveFocus()
    await user.keyboard(' ')
    expect(checkbox).toHaveAttribute('aria-checked', 'true')
  })
})

describe('NumberStepper kustom', () => {
  it('menambah dan mengurangi nilai dengan tombol', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<NumberStepper label="Skor" value="50" onChange={onChange} min={0} max={100} />)

    await user.click(screen.getByRole('button', { name: 'Tambah Skor' }))
    expect(onChange).toHaveBeenCalledWith('51')
    await user.click(screen.getByRole('button', { name: 'Kurangi Skor' }))
    expect(onChange).toHaveBeenCalledWith('49')
  })

  it('menonaktifkan tombol pada batas dan menyaring input non-angka', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    const { rerender } = render(
      <NumberStepper label="Skor" value="100" onChange={onChange} min={0} max={100} />,
    )
    expect(screen.getByRole('button', { name: 'Tambah Skor' })).toBeDisabled()

    rerender(<NumberStepper label="Skor" value="0" onChange={onChange} min={0} max={100} />)
    expect(screen.getByRole('button', { name: 'Kurangi Skor' })).toBeDisabled()

    render(<StepperHarness />)
    const input = screen.getAllByRole('textbox', { name: 'Skor' }).at(-1)!
    await user.clear(input)
    await user.type(input, '7a')
    expect(input).toHaveValue('7')
  })
})
