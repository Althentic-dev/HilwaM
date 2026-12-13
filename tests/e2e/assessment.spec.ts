import { test, expect } from '@playwright/test'

const keys = ['B', 'B', 'B', 'C', 'B', 'B', 'B', 'B', 'B', 'B'] as const

test('menyelesaikan evaluasi, lalu guru menilai uraian hingga nilai 100', async ({ page }) => {
  await page.goto('/HilwaM/#/evaluasi')
  await page.getByRole('button', { name: /mulai mengerjakan/i }).click()

  for (const [index, key] of keys.entries()) {
    await page.getByRole('radio', { name: new RegExp(`^${key} `) }).click()
    if (index < keys.length - 1) {
      await page.getByRole('button', { name: /^berikutnya/i }).click()
    }
  }
  await page.getByRole('button', { name: /ke uraian/i }).click()

  await page.getByLabel('Jawabanmu').nth(0).fill('Fisik: desa asri, kota gedung. Pekerjaan: desa petani, kota jasa. Sosial: desa gotong royong, kota individualistis.')
  await page.getByLabel('Jawabanmu').nth(1).fill('Karena desa menyuplai pangan dan kota menyuplai teknologi, contohnya beras dan traktor.')

  await page.getByRole('button', { name: /periksa jawaban/i }).click()
  await page.getByRole('button', { name: /kirim evaluasi/i }).click()
  await page.getByRole('button', { name: /ya, kirim/i }).click()

  await expect(page).toHaveURL(/#\/hasil/)
  await expect(page.getByTestId('total-score')).toContainText('80')

  await page.goto('/HilwaM/#/guru')
  await page.getByRole('tab', { name: 'Evaluasi' }).click()
  await page.getByRole('button', { name: /lihat jawaban & nilai uraian/i }).first().click()

  const essay1Checkboxes = page.getByRole('checkbox')
  for (let index = 0; index < 3; index += 1) {
    await essay1Checkboxes.nth(index).click()
    await expect(essay1Checkboxes.nth(index)).toHaveAttribute('aria-checked', 'true')
  }

  await page.getByRole('combobox', { name: 'Penjelasan logis' }).click()
  await page.getByRole('option', { name: '5 poin' }).click()
  await page.getByRole('combobox', { name: 'Contoh tepat' }).click()
  await page.getByRole('option', { name: '5 poin' }).click()

  await page.getByRole('button', { name: /simpan nilai uraian/i }).click()
  await expect(page.getByText('Nilai uraian tersimpan', { exact: true })).toBeVisible()

  await page.goto('/HilwaM/#/hasil')
  await expect(page.getByTestId('total-score')).toContainText('100')
})
