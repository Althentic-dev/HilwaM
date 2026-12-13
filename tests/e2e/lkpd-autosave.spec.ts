import { test, expect } from '@playwright/test'

const lkpd1RegionAnswers = [
  'desa',
  'kota',
  'kota',
  'desa',
  'desa',
  'desa',
  'kota',
  'desa',
  'kota',
  'desa',
] as const

test('LKPD 1 menyimpan jawaban otomatis dan bertahan setelah reload', async ({ page }) => {
  await page.goto('/HilwaM/#/lkpd/1')

  await page.getByLabel('Nama', { exact: true }).fill('Dika')
  await page.getByLabel('Kelas / Tanggal', { exact: true }).fill('IV A / 13 Desember 2026')

  const ids = ['a1', 'a2', 'a3', 'a4', 'a5', 'b1', 'b2', 'b3', 'b4', 'b5']
  for (const [index, id] of ids.entries()) {
    const group = page.getByTestId(id.startsWith('a') ? `region-a-${id}` : `region-b-${id}`)
    await group
      .getByRole('radio', { name: lkpd1RegionAnswers[index] === 'desa' ? 'Desa' : 'Kota' })
      .click()
  }

  await page.getByLabel(/Mengapa masyarakat di perkotaan/i).fill('Karena kota punya banyak fasilitas dan industri.')
  await page.getByLabel(/Jelaskan perbedaan kebiasaan gotong royong/i).fill('Desa lebih erat, kota lebih individualistis.')

  await expect(page.getByText('Tersimpan di perangkat ini', { exact: true }).first()).toBeVisible()

  await page.reload()

  await expect(page.getByLabel('Nama', { exact: true })).toHaveValue('Dika')
  await expect(
    page.getByTestId('region-a-a1').getByRole('radio', { name: 'Desa' }),
  ).toBeChecked()
  await expect(
    page.getByTestId('region-b-b2').getByRole('radio', { name: 'Kota' }),
  ).toBeChecked()
  await expect(page.getByLabel(/Mengapa masyarakat di perkotaan/i)).toHaveValue(
    'Karena kota punya banyak fasilitas dan industri.',
  )
})

test('LKPD 1 memvalidasi isian sebelum dikirim', async ({ page }) => {
  await page.goto('/HilwaM/#/lkpd/1')
  await page.getByRole('button', { name: /kirim lkpd/i }).click()
  await page.getByRole('button', { name: /ya, kirim/i }).click()
  await expect(page.getByText(/masih ada yang perlu dilengkapi/i)).toBeVisible()
})
